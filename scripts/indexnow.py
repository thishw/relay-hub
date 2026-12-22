#!/usr/bin/env python3
"""Tell IndexNow about the live sitemap URLs of the apps a commit changed.

A host is submitted only after its live sitemap ``lastmod`` has reached the
commit's time, so engines are not sent to a page that still shows the old
version. A host that does not get there in time is skipped and reported.

The key is the public file ``apps/<app>/public/<key>.txt``. Nothing here is secret.

Usage (inside the checked-out commit, which needs its first parent):
  scripts/indexnow.py              # wait, then submit
  scripts/indexnow.py --dry-run    # wait, then print the payloads; send nothing
Exit status: 1 if a host was skipped or a submission was refused, otherwise 0.
"""

from __future__ import annotations

import argparse
import http.client
import json
import os
import subprocess
import sys
import time
import urllib.error
import urllib.parse
import urllib.request
import xml.etree.ElementTree as ET
from datetime import datetime

ENDPOINT = "https://api.indexnow.org/indexnow"
KEY = "7a0701c32643ffc7ba042ba30e8dd65d"
NS = "{http://www.sitemaps.org/schemas/sitemap/0.9}"
USER_AGENT = "relay-hub-indexnow"
HOSTS = {
    "hub": "code-relay.thishw.com",
    "muse": "muse-code-relay.thishw.com",
    "pickle": "pickle-code-relay.thishw.com",
    "vooy": "vooy-code-relay.thishw.com",
    "instinct": "instinct-code-relay.thishw.com",
    "bird": "bird-code-relay.thishw.com",
}
WAIT_SECONDS = 15 * 60
POLL_SECONDS = 30


def changed_apps(paths: list[str]) -> list[str]:
    """Apps with a non-Markdown change under apps/<app>/."""
    found = set()
    for path in paths:
        parts = path.split("/")
        if len(parts) > 2 and parts[0] == "apps" and parts[1] in HOSTS and not path.endswith(".md"):
            found.add(parts[1])
    return [app for app in HOSTS if app in found]


def git(*args: str) -> str:
    return subprocess.run(["git", *args], check=True, capture_output=True, text=True).stdout


def parse_time(value: str) -> datetime:
    return datetime.fromisoformat(value.strip().replace("Z", "+00:00"))


def read_sitemap(xml: bytes) -> tuple[list[str], datetime | None]:
    """The <loc> URLs and the newest <lastmod> (None when there is none)."""
    root = ET.fromstring(xml)
    urls = [e.text.strip() for e in root.iter(f"{NS}loc") if e.text]
    times = [parse_time(e.text) for e in root.iter(f"{NS}lastmod") if e.text]
    return urls, max(times, default=None)


def fetch(url: str) -> bytes:
    req = urllib.request.Request(url, headers={"User-Agent": USER_AGENT})
    with urllib.request.urlopen(req, timeout=30) as r:
        return r.read()


def check_host(host: str, since: datetime) -> tuple[list[str], str]:
    """(URLs to submit, "") once the host is current, else ([], why not)."""
    try:
        urls, lastmod = read_sitemap(fetch(f"https://{host}/sitemap.xml"))
        if lastmod is None:
            return [], "sitemap has no lastmod"
        if lastmod < since:
            return [], f"sitemap lastmod {lastmod.isoformat()} is older than the commit"
    except (OSError, http.client.HTTPException, ET.ParseError, ValueError, TypeError) as e:
        return [], f"sitemap not readable ({type(e).__name__}: {e})"
    own = [u for u in dict.fromkeys(urls) if urllib.parse.urlparse(u).netloc == host]
    return (own, "") if own else ([], "sitemap lists no URL on this host")


def submit(host: str, urls: list[str]) -> int:
    body = {"host": host, "key": KEY, "keyLocation": f"https://{host}/{KEY}.txt", "urlList": urls}
    req = urllib.request.Request(
        ENDPOINT,
        data=json.dumps(body).encode("utf-8"),
        method="POST",
        headers={"Content-Type": "application/json; charset=utf-8", "User-Agent": USER_AGENT},
    )
    try:
        with urllib.request.urlopen(req, timeout=30) as r:
            return r.status
    except urllib.error.HTTPError as e:
        return e.code


def report(line: str, ok: bool) -> None:
    """One result line: log, run annotation when it went wrong, and job summary."""
    print(f"indexnow: {line}", flush=True)
    if not ok:
        print(f"::warning title=IndexNow::{line}", flush=True)
    summary = os.environ.get("GITHUB_STEP_SUMMARY")
    if summary:
        with open(summary, "a", encoding="utf-8") as f:
            f.write(f"- {'OK' if ok else 'FAILED'}: {line}\n")


def notify(apps: list[str], since: datetime, dry_run: bool) -> int:
    pending = {HOSTS[app]: "not checked" for app in apps}
    deadline = time.monotonic() + WAIT_SECONDS
    rc = 0
    while pending:
        for host in list(pending):
            urls, why = check_host(host, since)
            if not urls:
                pending[host] = why
                continue
            del pending[host]
            if dry_run:
                report(f"{host}: would submit {len(urls)} URLs (dry run): {' '.join(urls)}", True)
                continue
            try:
                status = submit(host, urls)
            except (OSError, http.client.HTTPException) as e:
                status = f"no answer ({type(e).__name__}: {e})"
            ok = status in (200, 202)
            report(f"{host}: {len(urls)} URLs, HTTP {status}", ok)
            rc = rc if ok else 1
        if not pending or time.monotonic() >= deadline:
            break
        print(f"indexnow: waiting for {', '.join(pending)}", flush=True)
        time.sleep(POLL_SECONDS)
    for host, why in pending.items():
        report(f"{host}: skipped, not submitted: {why}", False)
        rc = 1
    return rc


def main(argv: list[str] | None = None) -> int:
    ap = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    ap.add_argument("--dry-run", action="store_true", help="print what would be sent, send nothing")
    args = ap.parse_args(argv)

    paths = git("diff", "--name-only", "--no-renames", "-z", "HEAD^1", "HEAD").split("\0")
    apps = changed_apps(paths)
    if not apps:
        report("no app changed, nothing to submit", True)
        return 0
    return notify(apps, parse_time(git("show", "-s", "--format=%cI", "HEAD")), args.dry_run)


if __name__ == "__main__":
    sys.exit(main())
