"""Offline tests for scripts/indexnow.py. Nothing is fetched or submitted."""

from __future__ import annotations

import http.client
import importlib.util
import os
import tempfile
import unittest
import urllib.error
from pathlib import Path
from unittest import mock

ROOT = Path(__file__).resolve().parent.parent
_spec = importlib.util.spec_from_file_location("indexnow", ROOT / "scripts" / "indexnow.py")
ix = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(ix)

BIRD, MUSE = ix.HOSTS["bird"], ix.HOSTS["muse"]
SINCE = ix.parse_time("2026-12-22T12:00:00+09:00")


def sitemap(host: str, lastmod: str | None) -> bytes:
    mod = f"<lastmod>{lastmod}</lastmod>" if lastmod else ""
    urls = "".join(f"<url><loc>https://{host}{p}</loc>{mod}</url>" for p in ("/", "/?lang=en"))
    return f'<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">{urls}</urlset>'.encode()


class Offline(unittest.TestCase):
    """Any real network call fails the test; the clock only moves when slept."""

    def setUp(self):
        self.now = 0.0
        self.lines: list[str] = []
        patches = [
            mock.patch("urllib.request.urlopen", side_effect=AssertionError("network call")),
            mock.patch.object(ix.time, "monotonic", lambda: self.now),
            mock.patch.object(ix.time, "sleep", self._sleep),
            mock.patch("builtins.print", lambda *a, **k: self.lines.append(" ".join(map(str, a)))),
            mock.patch.dict(os.environ, {"GITHUB_STEP_SUMMARY": ""}),
        ]
        for p in patches:
            p.start()
            self.addCleanup(p.stop)

    def _sleep(self, seconds: float) -> None:
        self.now += seconds

    @property
    def log(self) -> str:
        return "\n".join(self.lines)


class ChangedApps(unittest.TestCase):
    def test_only_apps_with_non_markdown_changes(self):
        paths = [
            "apps/muse/server.js",
            "apps/bird/public/i18n.js",
            "apps/muse/public/app.js",
            "apps/vooy/README.md",
            "apps/unknown/server.js",
            "docs/PRD.md",
            "scripts/indexnow.py",
            "",
        ]
        self.assertEqual(ix.changed_apps(paths), ["muse", "bird"])

    def test_docs_only_push_changes_nothing(self):
        self.assertEqual(ix.changed_apps(["README.md", "docs/PRD.md", "apps/hub/README.md"]), [])


class KeyFiles(unittest.TestCase):
    def test_every_app_serves_the_key(self):
        for app in ix.HOSTS:
            text = (ROOT / "apps" / app / "public" / f"{ix.KEY}.txt").read_text(encoding="utf-8")
            self.assertEqual(text, ix.KEY + "\n", app)


class TimeComparison(Offline):
    def check(self, lastmod):
        with mock.patch.object(ix, "fetch", return_value=sitemap(BIRD, lastmod)):
            return ix.check_host(BIRD, SINCE)

    def test_same_instant_and_newer_are_current_across_offsets(self):
        for lastmod in ("2026-12-22T12:00:00+09:00", "2026-12-22T03:00:00Z", "2026-12-22T03:00:01+00:00"):
            urls, why = self.check(lastmod)
            self.assertEqual((len(urls), why), (2, ""), lastmod)

    def test_older_or_missing_lastmod_is_not_current(self):
        for lastmod in ("2026-12-22T02:59:59Z", None):
            urls, why = self.check(lastmod)
            self.assertEqual(urls, [], lastmod)
            self.assertIn("lastmod", why)

    def test_unreadable_sitemap_is_not_current(self):
        for effect in (urllib.error.URLError("down"), http.client.IncompleteRead(b""), None):
            with mock.patch.object(ix, "fetch", side_effect=effect, return_value=b"<html>"):
                urls, why = ix.check_host(BIRD, SINCE)
            self.assertEqual(urls, [])
            self.assertIn("not readable", why)

    def test_urls_of_another_host_are_not_submitted(self):
        with mock.patch.object(ix, "fetch", return_value=sitemap("localhost:3005", "2026-12-23T00:00:00Z")):
            urls, why = ix.check_host(BIRD, SINCE)
        self.assertEqual(urls, [])
        self.assertIn("no URL on this host", why)


class Notify(Offline):
    NEW, OLD = "2026-12-22T12:00:00+09:00", "2026-12-21T00:00:00Z"

    def test_waits_until_the_sitemap_changes(self):
        answers = iter([sitemap(BIRD, self.OLD), sitemap(BIRD, self.OLD), sitemap(BIRD, self.NEW)])
        with mock.patch.object(ix, "fetch", lambda url: next(answers)), \
                mock.patch.object(ix, "submit", return_value=200) as sent:
            self.assertEqual(ix.notify(["bird"], SINCE, False), 0)
        sent.assert_called_once_with(BIRD, [f"https://{BIRD}/", f"https://{BIRD}/?lang=en"])
        self.assertEqual(self.now, 2 * ix.POLL_SECONDS)

    def test_skips_the_unchanged_host_after_the_wait_and_says_so(self):
        def fetch(url):
            host = url.split("/")[2]
            return sitemap(host, self.OLD if host == MUSE else self.NEW)

        with tempfile.TemporaryDirectory() as tmp:
            summary = Path(tmp, "summary.md")
            with mock.patch.dict(os.environ, {"GITHUB_STEP_SUMMARY": str(summary)}), \
                    mock.patch.object(ix, "fetch", fetch), \
                    mock.patch.object(ix, "submit", return_value=202) as sent:
                self.assertEqual(ix.notify(["muse", "bird"], SINCE, False), 1)
            text = summary.read_text(encoding="utf-8")
        self.assertEqual([c.args[0] for c in sent.call_args_list], [BIRD])
        self.assertEqual(self.now, ix.WAIT_SECONDS)
        self.assertIn(f"FAILED: {MUSE}: skipped, not submitted", text)
        self.assertIn(f"::warning title=IndexNow::{MUSE}: skipped", self.log)

    def test_response_codes(self):
        answers = ((200, 0), (202, 0), (403, 1), (422, 1), (429, 1),
                   (urllib.error.URLError("x"), 1), (http.client.BadStatusLine("x"), 1))
        for answer, rc in answers:
            effect = {"side_effect": answer} if isinstance(answer, Exception) else {"return_value": answer}
            with mock.patch.object(ix, "fetch", return_value=sitemap(BIRD, self.NEW)), \
                    mock.patch.object(ix, "submit", **effect):
                self.assertEqual(ix.notify(["bird"], SINCE, False), rc, answer)

    def test_one_refused_host_does_not_stop_the_others(self):
        with mock.patch.object(ix, "fetch", lambda url: sitemap(url.split("/")[2], self.NEW)), \
                mock.patch.object(ix, "submit", side_effect=[403, 200]) as sent:
            self.assertEqual(ix.notify(["muse", "bird"], SINCE, False), 1)
        self.assertEqual(sent.call_count, 2)

    def test_http_error_is_returned_as_its_status(self):
        err = urllib.error.HTTPError(ix.ENDPOINT, 422, "no", {}, None)
        with mock.patch("urllib.request.urlopen", side_effect=err):
            self.assertEqual(ix.submit(BIRD, [f"https://{BIRD}/"]), 422)

    def test_dry_run_sends_nothing(self):
        with mock.patch.object(ix, "fetch", return_value=sitemap(BIRD, self.NEW)), \
                mock.patch.object(ix, "submit") as sent:
            self.assertEqual(ix.notify(["bird"], SINCE, True), 0)
        sent.assert_not_called()


class Main(Offline):
    def test_docs_only_commit_fetches_nothing(self):
        with mock.patch.object(ix, "git", return_value="README.md\0docs/PRD.md\0"), \
                mock.patch.object(ix, "notify") as notify:
            self.assertEqual(ix.main([]), 0)
        notify.assert_not_called()

    def test_changed_app_is_checked_against_the_commit_time(self):
        with mock.patch.object(ix, "git", side_effect=["apps/bird/server.js\0", "2026-12-22T12:00:00+09:00\n"]), \
                mock.patch.object(ix, "notify", return_value=0) as notify:
            self.assertEqual(ix.main([]), 0)
        notify.assert_called_once_with(["bird"], SINCE, False)


if __name__ == "__main__":
    unittest.main()
