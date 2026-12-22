# Pickle Code Relay

Community pool for Pickle invite codes. Draw a random code, open the
invite link, install the Pickle app and finish phone verification, and
leave your own code for the next person. Both sides get one full reset
ticket for the daily usage limit on a successful sign-up.

This page shares referral codes you can use in Pickle. Codes added
here are public. Rewards and conditions follow Pickle.

## How it works

1. **Draw a random code** — the server picks one random open code from the
   shared pool (never the one you already hold).
2. **Redeem it** — open the invite link at https://pickle.com/i/<CODE>,
   install the Pickle app, and sign up with a Korean mobile number, finishing
   phone verification. Codes are 8–12 alphanumeric characters; you can also
   paste the whole invite link.
3. **No confirmation step** — merely showing a code deducts nothing. The
   remaining uses shown next to a code are a reference value stated by the
   sharer; a code leaves the pool only after three exhausted reports.
   Draws rotate internally by how often each code has been shown
   (`drawnCount`, never exposed).
4. **If a code doesn't work** — "This code is exhausted" reports it.
   The 1st–2nd reports deprioritise the code (warning badge, draw weight ×1/4 then ×1/16);
   the 3rd report removes it from the pool. Right after a code is
   exhausted you can immediately draw a new one.
5. **Leave your code** — add your own code with its remaining uses
   (default 30). You can paste the whole invite link instead of just the code. Resubmission keeps the draw count and creation date. After 30 days without a report, it clears the report count and reopens the entry. Until then, open entries can update remaining uses and removed entries return 409.

## Daily reset

Pickle invite codes reset their remaining uses periodically. The exact
period is unconfirmed; this server assumes a **daily reset at midnight
Korea time (Asia/Seoul)**.

- Each code stores `maxUses` (its original allowance). New codes get
  `maxUses` = the entered remaining uses (default 30). Codes added before
  this logic get `maxUses` = 30 (the Pickle default), never their current
  partly-used count.
- On server start and on every `/api/*` request (except `/api/health`),
  if today (KST) differs from the stored `lastResetDay`, every code's
  `usesLeft` is restored to `maxUses` and `exhausted` is cleared.
  Reports / deprioritisation are kept. `lastResetDay` is saved in `db.json`.
- `RESET_PERIOD` env var: only `daily` is supported (default `daily`).
  Any other value logs a warning and behaves as daily.

The pool list is in a seed-stable random order, 10 at a time
("Load more +10"), with search and sort (random / most uses left / newest).
Stats (open codes, codes shared) are live.

Languages: Korean, English, Spanish, Chinese, Japanese — auto-detected
from the browser, overridable with `?lang=en` (or `ko`, `es`, `zh`, `ja`).

## Run locally

Requires Node.js 20+ (production runs Node 26 LTS).

```bash
npm install
npm start
# open http://localhost:3001
```

`PORT` env var changes the port: `PORT=8080 npm start`.

## Configuration

| Variable | Default | Description |
|---|---|---|
| `PORT` | `3001` | Port to listen on. |
| `DATA_DIR` | `./data` | Directory holding `db.json` (the pool). **Set this outside the code folder in production**, e.g. `DATA_DIR=/var/lib/code_relay/pickle`, so redeploying the code never wipes the pool. The directory is created on first start if missing. |
| `BASE_URL` | _(unset)_ | Public URL of the deployment, e.g. `BASE_URL=https://relay.example.com`. Only when set does the server emit `<link rel="canonical">`, `og:url` and `hreflang` tags (5 languages via `?lang=`, `x-default` is Korean). Without it those tags are omitted — relative canonical/hreflang URLs are invalid — and `sitemap.xml` falls back to the request Host. Behind a reverse proxy, always set `BASE_URL` so sitemap and canonical URLs are the public ones. |
| `GTM_ID` | _(unset)_ | Google Tag Manager container id, e.g. `GTM-XXXXXXX`. Only when set does the page load GTM (head snippet + `noscript` iframe) and the client push UI events to `window.dataLayer` (draw/copy/join/report/add/language — invite codes and links are never included). Unset means no tracking scripts at all. |

## SEO & AI search (GEO)

The page is built to be found by search engines and AI crawlers:

- **Server-rendered FAQ** — the Korean FAQ is in the HTML itself, so
  crawlers that don't run JavaScript can still read it. The client
  re-renders it in the active language on load. The FAQ text in the HTML
  is identical to the `FAQPage` JSON-LD below.
- **Structured data** — `WebSite` + `FAQPage` + `WebApplication`
  JSON-LD in `<head>` (`public/index.html`).
- **Open Graph / Twitter Card** — `og:*` and `twitter:*` meta tags in
  `<head>`; `og:url` is added only when `BASE_URL` is set.
- **hreflang** — `ko` / `en` / `zh` / `ja` / `es` plus `x-default`
  (Korean), as `?lang=` URLs, emitted only when `BASE_URL` is set.
- **`/robots.txt`** — public pages open to search and AI crawlers
  (GPTBot, ClaudeBot, PerplexityBot, Google-Extended, CCBot); `/api/`
  disallowed. Includes a `Sitemap:` line.
- **`/sitemap.xml`** — the single page URL plus its five language
  variants (`?lang=`), with `lastmod` of the request day.
- **`/llms.txt`** — plain-text service summary for AI crawlers: how it
  works (draw → open invite link → install + phone verification → leave your
  code), FAQ summary, links, languages.
- **Semantic HTML** — one `<h1>`, heading order `h1` → `h2`, carousel
  titles are styled paragraphs (not headings), inline-SVG character has
  `role="img"` + `aria-label`, carousel has an `aria-label`.

## Deploy (recommended: direct Node + systemd)

No Docker needed. On a small server (1 GB RAM), run the Node 26 LTS
binary directly under systemd — `pickle.service` in this repo is
ready to copy to `/etc/systemd/system/` (edit the paths, `User`, and
`BASE_URL` first):

```bash
git clone https://github.com/thishw/relay-hub.git /opt/relay-hub/apps/pickle
cd /opt/relay-hub/apps/pickle && npm install
sudo mkdir -p /var/lib/code_relay/pickle
sudo chown code-relay:code-relay /var/lib/code_relay/pickle
sudo cp pickle.service /etc/systemd/system/
sudo systemctl daemon-reload
sudo systemctl enable --now pickle
```

Put it behind a reverse proxy (Caddy / nginx) with HTTPS and set
`BASE_URL` to the public URL. Redeploy with `git pull` — the pool lives
in `DATA_DIR` outside the code folder, so it survives code updates.

**Back up the pool daily** — the whole pool is one file:

```cron
0 3 * * * cp /var/lib/code_relay/pickle/db.json /var/lib/code_relay/pickle/backup/db-$(date +\%F).json && find /var/lib/code_relay/pickle/backup -name 'db-*.json' -mtime +30 -delete
```

## Run with Docker (optional)

The Dockerfile uses Node 26 LTS (`node:26-alpine`).

```bash
docker build -t pickle-code-relay .
docker run -p 3001:3001 -v pickle-code-relay-data:/app/data pickle-code-relay
```

The pool is stored in `DATA_DIR` (`/app/data` in the image). Mount a
volume or bind-mount a host directory, otherwise the pool resets when the
container is removed. `data/` is gitignored — real invite codes are
never committed.

## Deploy (other options)

Any host that runs Node or Docker works: build the image or run
`npm install && npm start` under systemd / pm2 with `PORT` and
`DATA_DIR` set, persist the data directory across deploys, and put it
behind a reverse proxy with HTTPS.

No other services are needed — no database server, no build step.

## API

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/stats` | `{ openCodes, sharedCodes }` |
| `GET` | `/api/pool?offset=&limit=&q=&sort=random\|uses\|newest&seed=` | Paginated open codes (default limit 10). `seed` keeps the random order stable across pages. |
| `POST` | `/api/codes` | `{ code, usesLeft }` — add a code (8–12 alphanumeric chars, uses default 30, max 30; a full pickle.com/i/ link is also accepted). Resubmission keeps the draw count and creation date. After 30 days without a report, it clears the report count and reopens the entry. Until then, open entries can update remaining uses and removed entries return 409. |
| `POST` | `/api/draw` | `{ excludeId? }` — one random open code, or `{ code: null }` when the pool is empty. |
| `POST` | `/api/report-exhausted` | `{ id }` — 1st–2nd reports deprioritise, 3rd removes. |
| `GET` | `/api/codes/:code` | Check whether a code is still open. |
| `GET` | `/api/health` | `{ ok: true }` |

## Storage

`$DATA_DIR/db.json` (default `./data/db.json`) — a single JSON file,
written atomically (temp file + rename). Shape:

```json
{
  "codes": [
    { "id": "...", "code": "HJ2PL9QPDJL5", "usesLeft": 30, "reports": 0, "drawnCount": 0, "exhausted": false, "createdAt": 1730000000000 }
  ],
  "stats": { "sharedCodes": 0, "confirmedJoins": 0 }
}
```

The shipped repository contains **no codes** — the pool starts empty.
Back up `$DATA_DIR/db.json` daily if the pool matters to you (see
Deploy); deleting it resets the pool (stats included).

## Design

Toss Design System style: Pickle green `#1C6B3A` accent, `#FBFBF7` background, white
round cards (20/24px radius), Pretendard font, mobile-first. The hero
is logo-centred (hollow black oval + "Pickle" wordmark, recreated — not a
copy of the official logo file) with a small plain four-leaf character
accent (green blob, two black oval eyes only, no mouth/limbs). All visuals
are inline SVG — there are no binary image assets in this repo.
