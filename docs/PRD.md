# PRD — relay-hub (Community Invite Relays)

**Version:** 1.2 — 2026-12-10
**Repo:** `thishw/relay-hub` (private; successor to `thishw/code_relay`,
which stays live for the Muse deployment until the move is done)
**Owner:** HW
**Status:** Muse is live at `https://muse-code-relay.thishw.com/`
(`GET /api/health` → `{"ok": true}`, pool 0 at last check).
Pickle / Vooy subdomains have no DNS yet. Instinct has no subdomain yet.

## 0. Overview

One monorepo, four community invite relays plus a hub landing page.
Each relay app is a self-contained Node + Express server with a shared
server-side pool (JSON-file store). A visitor draws a random invite,
redeems it on the real service, confirms they used it, reports exhausted
ones, and leaves their own code/link for the next person. Every page is
a page for sharing that service's invite codes or links; rewards and
deadlines follow each service's own policy.

**UI canonical source (2026-12-10, HW decision): the deleted
muse-code-relay artifact's UI.** The live Muse page (apps/muse) was
rebuilt to match it: photo-style hero images (generated PNGs, not
inline SVG), pill section navigation (Get a code / Leave a code /
Pool / FAQ), a "Your code" card, a "The short answer" section, sort
as buttons (Random / Most uses / Newest), default language English
(fallback EN, x-default en). The old product-disclaimer wording was removed from apps/muse everywhere — the page is a page
for sharing Meta's Muse invite codes, not a product.

**Hub:** `apps/hub/` (port 3004) is a static landing page linking all
four relays. Every relay page has a top tab bar (Muse / Pickle / Vooy /
Instinct) linking to the sibling subdomains; links default to the
thishw.com subdomains and are derived from BASE_URL when it is set.

**Muse is the flagship and the top priority.** It is the only one live
in production. Every PRD-level item in this document is applied to Muse
first and in full; the other three get the same checklist, adapted to
their service.

| App | Service | Draws | Port | Live |
|---|---|---|---|---|
| `apps/muse/` | Muse (Meta) | 6-char code | 3000 | Yes — muse-code-relay.thishw.com |
| `apps/pickle/` | Pickle | 8–12-char code / invite link | 3001 | No (DNS not set) |
| `apps/vooy/` | Vooy | `VY-XXXX-XXXX` code | 3002 | No (DNS not set) |
| `apps/instinct/` | Instinct | Invite **link** only | 3003 | No |
| `apps/hub/` | Relay Hub | Landing (no pool) | 3004 | No (subdomain not assigned) |

## 1. Goals (per service)

### 1.1 Muse (flagship)
- **Goal:** the fastest trustworthy way for a new user to get a working
  Muse invite code, and for a code owner to get their 1B-token reward.
- **Success:** a visitor can draw → redeem in Muse Settings within 48h of joining → confirm, with
  no dead ends; exhausted codes leave the pool quickly; the pool never
  shows a code that is known-dead as if it were live.
- **Non-goals:** no accounts, no payments, no code selling, no tracking
  of who redeemed what beyond aggregate counters (open codes / remaining
  uses / shared / confirmed joins). The page shares Meta's Muse invite
  codes; it is not a Muse product and does not claim to be one.

### 1.2 Pickle
- Same relay shape, adapted: codes are 8–12 chars, the invite is a
  link (`pickle.com/i/<CODE>`), the reward is one full reset ticket for
  the daily usage limit for both sides, **after** the new user installs
  the app and finishes phone verification with a Korean mobile number.
  No 48-hour rule.
- **Daily reset (Pickle only):** Pickle resets daily app usage at 04:00 KST.
  This pool separately restores the submitted remaining uses at
  midnight Korea time (Asia/Seoul), `RESET_PERIOD=daily` (only `daily`
  is supported). Each code stores `maxUses` (new codes: the entered
  uses; pre-existing codes: 30, the pool default). On start and on
  every `/api/*` request except `/api/health`, if today (KST) differs
  from the stored `lastResetDay`, all codes are restored to `maxUses`
  and `exhausted` is cleared; reports are kept. Explained in the FAQ
  (9 items).

### 1.3 Vooy
- Same relay shape, adapted: codes look like `VY-XXXX-XXXX`, entered
  **during sign-up in the Vooy iOS or Android app**. No token
  reward is confirmed — the page must never claim one.
- Vooy is an AI agent app run by Vooy Korea Inc. (주식회사 부이코리아).
  Sign-up is in the app (email, Apple or Google account, among others;
  14 or older); the web only logs in with an app account. The
  KakaoTalk, Telegram and LINE chat channels ended on 2026-11-06.
  Reset tickets (terms art. 9) apply only from the day usage limits
  start. Invite reward terms are not published: point to the app's
  invite screen. Queue, code expiry, where codes are issued and phone
  number limits are unconfirmed and stay off the page.

### 1.4 Instinct
- Same relay shape, adapted to **links, not codes**: Instinct has no
  invite codes. The pool holds private invite links
  (`app.instinct.com/invite?t=…`, pool default 1 use). The 6-digit SMS
  sign-in code is **never** a shareable invite code and must never be
  collected or displayed. Instinct supports text, calls, RCS, Signal,
  Telegram and iOS or Android apps. Refer to instinct.com for current sign-up options.

## 2. User flows

### 2.1 Core flow (all four)
1. Land → hero carousel (3 steps) → **Draw** a random code/link.
   The draw never returns the code the visitor already holds.
2. **Copy** (one tap) and open the service's join page.
3. Redeem / sign up on the real service (per-service rules, §1).
4. **Confirm used** → remaining uses −1. At 0 the entry leaves the pool.
5. If it doesn't work → **Report exhausted** → immediately offered
   **Get a new code/link** in the same card (no dead end).
6. **Leave my code/link** → it enters the pool (public) with the
   remaining uses the contributor enters (defaults: Muse/Pickle/Vooy
   30, Instinct 1).

### 2.2 Browse flow
Pool list in seed-stable random order, **10 at a time**, "Load more +10"
per tap, with search and sort (random / most uses left / newest).
The pagination seed is per-session so Load more never repeats or skips.

Resubmitting a Muse, Pickle, Vooy or Instinct entry preserves its creation
date and draw count. With no reports in the past 30 days, resubmission
clears the report count and reopens the entry (200). Otherwise open entries
keep their reports and can update remaining uses (200), while removed entries
return 409. Pickle still reopens entries at midnight Korea time without
clearing reports. Bird rejects duplicate links.

### 2.3 Exhausted-report flow (anti-abuse)
- All five apps draw from all eligible entries, including reported ones.
  Base weight is `1 / (1 + drawnCount)`. A warning badge appears after
  one report. Multiply the weight by 1/4 for one report or 1/16 for two or more.
- 3rd report: entry is removed from the pool.
- One person can never delete someone else's code with a single report.

## 3. Features (all four, unless noted)

| # | Feature | Notes |
|---|---|---|
| F1 | Random draw | Server-side, excludes held id, weights by draw count and reports (§2.3) |
| F2 | Copy (one tap) + open join page | Muse: muse.ai/join; Pickle: pickle.com/i/&lt;code&gt;; Vooy: vooy.com; Instinct: the link itself |
| F3 | Confirm used/joined | Decrements uses by 1; 0 = removed; increments confirmed-joins |
| F4 | Exhausted report (cumulative 1→2) | §2.3 |
| F5 | Get a new code/link right after exhaustion | Same card, no dead end |
| F6 | Add my code/link | Validated server-side; resubmission clears reports and reopens entries after 30 report-free days (§2.2). Bird rejects duplicates |
| F7 | My-code status lookup | By code (Instinct: by link token) |
| F8 | Pool list, 10 + Load more +10 | Seed-stable random order; search; sort |
| F9 | Live stats | Open, remaining uses, shared, confirmed joins |
| F10 | Hero carousel, 3 steps | Auto-advance, swipe, dots, prev/next, per-step CTA |
| F11 | FAQ | Muse 12, Pickle 9, Vooy 10, Instinct 8; server-rendered + JSON-LD |
| F12 | Languages ko/en/zh/ja/es | Browser auto-detect, `?lang=` deep link, persisted choice |
| F13 | Favicon set + manifest | favicon.ico, 16/32 PNG, apple-touch 180, android 192/512, SVG favicon, site.webmanifest, theme-color |
| F14 | SEO / GEO | Title, meta description, OG + Twitter large card with og:image, canonical, robots meta, hreflang ×5 + x-default, JSON-LD (WebSite/WebApplication/HowTo/FAQPage), robots.txt, sitemap.xml, llms.txt, noscript static body |
| F15 | Write rate limiting | Burst limit on add/draw/report actions (spam prevention) |
| F16 | Empty / loading / error states | Empty pool copy, skeleton loading, server-error copy |

## 4. Non-functional requirements

- **Performance:** single-page app, no build step; first paint is the
  server-rendered HTML; pool fetch is one API call; images are inline
  SVG or generated PNG (no external assets). Target: LCP < 2.5s on a
  1 GB server behind a reverse proxy.
- **Accessibility:** `alt`/`aria-label` on icon and carousel, visible
  focus ring on all interactive elements, **44px minimum tap targets**
  (incl. carousel dots), colour contrast ≥ 4.5:1 for body text,
  semantic headings (`h1` once, then `h2`).
- **SEO/GEO:** §3 F14. Canonical/hreflang/og:url are emitted only when
  `BASE_URL` is set (relative values are invalid); sitemap falls back
  to the request Host.
- **Security:** no auth, no PII stored; codes/links are public by
  design. JSON body limit 64 KB; input validated server-side
  (code format per service; Instinct links must be on Instinct hosts).
  No user-supplied HTML is ever rendered unescaped.
- **Analytics (GTM, ported from code_relay `98fc5741`):** `GTM_ID`
  env var, e.g. `GTM-XXXXXXX`. Only when set does the page load GTM
  (head snippet + `noscript` iframe); unset means no tracking scripts
  at all. The client pushes UI events to `window.dataLayer`:
  `code_draw` (`result`: `ok`/`empty`), `code_copy` (`location`: `drawn_box`/`pool`),
  `join_click` (`location`: `drawn_box`/`pool`/`carousel`),
  `code_confirm` / `code_report` (`exhausted`), `code_add`
  (new entries only, `result:ok`, `restored:false`), `code_submit` (`result`: `duplicate` or `excluded`), `language_change` (`language`). Instinct uses the
  `link_*` equivalents (`link_draw`, `link_copy`, `link_confirm`,
  `link_report`, `link_add`, `link_submit`). Invite codes and links are never
  included in event params. `app.js`/`style.css` are served with
  `?v=<hash>` asset versioning so deploys are picked up immediately.
- **Reliability:** pool is one JSON file in `DATA_DIR`, written
  atomically (tmp + rename). `DATA_DIR` must be outside the code
  folder in production so `git pull` never wipes the pool. Daily
  backup of `db.json` (cron in each README).
- **Branding (icons are re-draws, not copies):** official artwork is
  never copied pixel-for-pixel; colour, shape and key features are
  kept. Muse: Jolly-like cream furry blob + blue M. Pickle: hollow
  black bean oval + bright-green four-leaf blob with **eyes only**
  (two large black vertical ovals + white highlights; no mouth, nose,
  limbs, stem or leaf). Vooy: mint/teal round lowercase "vooy"
  wordmark + black V/bean symbol; Mori (mint circle, dot eyes, wavy
  smile) as a small accent only. Instinct: stick figure in a circle
  only — **no mascot**.
- **i18n:** every user-facing string exists in all 5 languages; the
  active language is stored and reflected in `<html lang>`.

## 5. Acceptance criteria

### 5.1 Muse (flagship — all must pass)
- [ ] `/favicon.ico` returns 200; the icon is visible in the browser
      tab, in bookmarks, and on a mobile home screen; manifest loads.
- [ ] Title, description, OG/Twitter large card with `og:image`,
      canonical, robots meta, hreflang ×5 + x-default are present.
- [ ] JSON-LD parses: WebSite, WebApplication, HowTo (5 steps),
      FAQPage with **12** questions, byte-identical to the noscript FAQ.
- [ ] With JavaScript off, the page shows a static summary + the FAQ.
- [ ] Draw → confirm-used decrements uses by 1; at 0 the code leaves
      the pool; confirmed-joins increments.
- [ ] Report 1× deprioritises + badge; report 2× removes; a new-code
      button appears immediately after exhaustion.
- [ ] Pool shows 10, then +10 per Load more, no repeats/skips;
      search and all three sorts work.
- [ ] Empty pool shows the empty-state copy; loading shows skeletons;
      API failure shows the error copy.
- [ ] Mobile: no horizontal overflow; no console errors; all tap
      targets ≥ 44px; focus ring visible.
- [ ] Pool is empty on a fresh deploy; no real codes are committed.

### 5.2 Pickle / Vooy / Instinct
- Same checklist as §5.1, with the service-specific adaptations of
  §1.2–§1.4, and FAQ counts 9 / 5 / 8 respectively. Instinct must
  additionally reject non-Instinct links with 400 and never show an
  input for a 6-digit SMS code.

### 5.3 Monorepo
- [ ] `apps/muse`, `apps/pickle`, `apps/vooy`, `apps/instinct` each
      run alone (`npm install && npm start`) on ports 3000–3003.
- [ ] `docker compose up -d --build` starts all four with separate
      volumes; each pool survives a rebuild.
- [ ] No binary files are committed (PNG/ICO are generated by
      `scripts/gen-icons.py`); every committed file is UTF-8 text.
- [ ] Old root-level Muse files (README.md, server.js, …) no longer
      exist in the repo — they live only under `apps/muse/`. Until the
      manual `git rm` below is run, the old copies remain on GitHub
      and must be listed as a known gap, not claimed as gone.

## 6. Known gaps / manual steps

1. **Old root files on GitHub:** `push_files` cannot delete. After the
   monorepo push, run on a machine with a git checkout:
   `git rm README.md Dockerfile .dockerignore .gitignore package.json
   package-lock.json server.js code-relay.service public/index.html
   public/style.css public/app.js` (only the root copies — the
   `apps/muse/` copies stay), commit and push.
2. **Icons are generated:** PNG/ICO/OG images are not in the repo.
   Run `python3 scripts/gen-icons.py` (Pillow) before deploying, or
   the favicon/OG endpoints will 404 (SVG favicon still works).
3. **Docker images were not built** on the dev VM (no Docker daemon);
   the Dockerfiles mirror the previously used pattern but are
   unverified until the infra person builds them.
4. **No live-browser check** of tab icons / carousel swipe was done
   on the dev VM; verify on the live domains after deploy
   (Muse: muse-code-relay.thishw.com; others once DNS exists).

## SEO/GEO — language server rendering (relay-hub issue #1)

- Translations live in `apps/<app>/public/i18n.js`, shared by the Node
  server (require) and the browser (script tag before app.js).
- `?lang=xx` is rendered on the server: `<html lang>`, `<title>`, meta /
  og / twitter tags, body text, slides, FAQ, noscript fallback and the
  FAQPage/HowTo JSON-LD all use that language. Default language per site:
  muse en, pickle ko, vooy ko, instinct ko, hub en. `?lang=<default>`
  301-redirects to `/`. hreflang x-default is `/`.
- og:image / twitter:image are absolute, emitted once by the server, with
  og:image:alt. Each language has its own committed card
  (public/og-image-<lang>.png, built by scripts/og-cards/build.js); a missing
  one falls back to og-image.png.
- sitemap lastmod is the newest mtime of the page files, not the request date.
- Each page has exactly one `<h1>`. Each relay page links to the hub
  (https://code-relay.thishw.com) in its header tabs.
- Search-console verification via env: NAVER_SITE_VERIFICATION,
  GOOGLE_SITE_VERIFICATION, BING_SITE_VERIFICATION (like GTM_ID).

2026-12-22 — Preserve entry history on repeat submissions and count only newly saved entries to keep registration metrics accurate.

2026-12-22 — Keep reported entries eligible for draws and allow recovery after 30 report-free days so a single mistaken report cannot permanently suppress an entry.

2026-12-24 — Add Vooy FAQ entries (sign-up accounts, computer use, ended chat channels, reset tickets, operator) backed by official sources, so visitors’ Vooy-specific questions are answered on the page.

2026-12-29 — Add one footer line to all six sites, in five languages, saying the page is an unofficial community page that the service’s company does not run.
