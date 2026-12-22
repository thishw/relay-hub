# Instinct Code Relay

Community pool for Instinct invite **links**. Draw a random link, open
it, enter your phone number and confirm with the 6-digit sign-in code
texted to you — and leave your own link for the next person. Instinct is
a personal AI assistant you text or call (iMessage / WhatsApp / email);
there is no app to install. Fees and conditions follow the policy of each service.

This page shares invite links you can use in Instinct. Links
added here are public.

> **There is no invite code.** Instinct invites are private links only,
> e.g. `https://app.instinct.com/invite?t=nhomkroim4nneooj5i7kgib6uu`.
> The 6-digit code texted to your phone is a one-time **sign-in** code
> for your own number — it is not a shareable invite code. Never share
> it with anyone, and never enter it here.

## How it works

1. **Draw a random link** — the server picks one random open invite link
   from the shared pool (never the one you already hold).
2. **Join with it** — open the link
   (`app.instinct.com/invite?t=…`), enter your phone number, and confirm
   with the 6-digit sign-in code texted to you. No app to install.
3. **No sign-up confirmation** — showing a link never consumes it, even
   a single-use one. The uses shown next to a link are a reference value
   stated by the sharer, not a guarantee. Draws rotate internally toward
   links shown less often.
4. **If a link doesn't work** — "This link is exhausted" reports it.
   The 1st–2nd reports deprioritise the link (warning badge, draw weight ×1/4 then ×1/16);
   the 3rd report removes it from the pool. Right after a link is
   exhausted you can immediately draw a new one.
5. **Leave your link** — add your own Instinct invite link with its
   remaining uses (default 1). Only links on Instinct hosts
   (`app.instinct.com/invite?t=…`) are accepted; links from any other
   site are rejected with 400. Resubmission keeps the draw count and creation date. After 30 days without a report, it clears the report count and reopens the entry. Until then, open entries can update remaining uses and removed entries return 409.

   Each member gets about five invite links. If yours can be used more
   than once, enter the remaining uses when you add it.

   No invite link? Join the waitlist at
   [instinct.com](https://instinct.com) or
   [app.instinct.com](https://app.instinct.com) with your phone number.

The pool list is in a seed-stable random order, 10 at a time
("Load more +10"), with search and sort (random / most uses left / newest).
Stats (open links, links shared) are live.

Languages: Korean, English, Spanish, Chinese, Japanese — auto-detected
from the browser, overridable with `?lang=en` (or `ko`, `es`, `zh`, `ja`).

## Run locally

Requires Node.js 20+ (production runs Node 26 LTS).

```bash
npm install
npm start
# open http://localhost:3003
```

`PORT` env var changes the port: `PORT=8080 npm start`.

## Configuration

| Variable | Default | Description |
|---|---|---|
| `PORT` | `3003` | Port to listen on. |
| `DATA_DIR` | `./data` | Directory holding `db.json` (the pool). **Set this outside the code folder in production**, e.g. `DATA_DIR=/var/lib/code_relay/instinct`, so redeploying the code never wipes the pool. The directory is created on first start if missing. |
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
  works (draw → open link → phone number + 6-digit sign-in code → leave
  your link), FAQ summary (incl. the 6-digit-code warning and the
  waitlist alternative), links, languages.
- **Semantic HTML** — one `<h1>`, heading order `h1` → `h2`, carousel
  titles are styled paragraphs (not headings), the stick-figure mark has
  `role="img"` + `aria-label`, carousel has an `aria-label`.

## Deploy (recommended: direct Node + systemd)

No Docker needed. On a small server (1 GB RAM), run the Node 26 LTS
binary directly under systemd — `instinct.service` in this repo is ready to copy to `/etc/systemd/system/` (edit the paths, `User`,
and `BASE_URL` first):

```bash
git clone https://github.com/thishw/relay-hub.git /opt/relay-hub/apps/instinct
cd /opt/relay-hub/apps/instinct && npm install
sudo mkdir -p /var/lib/code_relay/instinct
sudo chown code-relay:code-relay /var/lib/code_relay/instinct
sudo cp instinct.service /etc/systemd/system/
sudo systemctl daemon-reload
sudo systemctl enable --now instinct
```

Put it behind a reverse proxy (Caddy / nginx) with HTTPS and set
`BASE_URL` to the public URL. Redeploy with `git pull` — the pool lives
in `DATA_DIR` outside the code folder, so it survives code updates.

**Back up the pool daily** — the whole pool is one file:

```cron
0 3 * * * cp /var/lib/code_relay/instinct/db.json /var/lib/code_relay/instinct/backup/db-$(date +\%F).json && find /var/lib/code_relay/instinct/backup -name 'db-*.json' -mtime +30 -delete
```

## Run with Docker (optional)

The Dockerfile uses Node 26 LTS (`node:26-alpine`).

```bash
docker build -t instinct-code-relay .
docker run -p 3003:3003 -v instinct-code-relay-data:/app/data instinct-code-relay
```

The pool is stored in `DATA_DIR` (`/app/data` in the image). Mount a
volume or bind-mount a host directory, otherwise the pool resets when the
container is removed. `data/` is gitignored — real invite links are
never committed.

## Deploy (other options)

Any host that runs Node or Docker works: build the image or run
`npm install && npm start` under systemd / pm2 with `PORT` and
`DATA_DIR` set, persist the data directory across deploys, and put it
behind a reverse proxy with HTTPS.

No other services are needed — no database server, no build step.

## API

The API shape matches the Muse/Pickle relays so the monorepo assembler
can treat all relays uniformly: entries are stored under `codes`, each
entry carries both `code` (the `t` token from the invite link) and
`link` (the full canonical invite URL). Responses carry both `code` and
`link` objects where a single entry is returned, and the pool carries
both `codes` and `links` arrays (same page). **`/api/links` is primary;
`/api/codes` is an alias.**

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/stats` | `{ openCodes, openLinks, sharedCodes, sharedLinks }` |
| `GET` | `/api/pool?offset=&limit=&q=&sort=random\|uses\|newest&seed=` | Paginated open links (default limit 10). `seed` keeps the random order stable across pages. `q` matches the token or the link. |
| `POST` | `/api/links` | `{ link, usesLeft }` — add an invite link (full `app.instinct.com/invite?t=…` URL required, uses default 1, max 10; non-Instinct links rejected with 400). Resubmission keeps the draw count and creation date. After 30 days without a report, it clears the report count and reopens the entry. Until then, open entries can update remaining uses and removed entries return 409. |
| `POST` | `/api/codes` | Alias of `POST /api/links` (same body). |
| `POST` | `/api/draw` | `{ excludeId? }` — one open link, weighted toward links shown less often (internal `drawnCount` rotation; `usesLeft` is never decremented by showing), as `{ link, code }` (same object), or `{ link: null, code: null }` when the pool is empty. |
| `POST` | `/api/codes/:id/copy` | Reveal one full link; records an internal draw for rotation, `usesLeft` unchanged. |
| `POST` | `/api/report-exhausted` | `{ id }` — 1st–2nd reports deprioritise, 3rd removes. |
| `GET` | `/api/links/:id` | Check whether a link is still open, by entry id or `t` token. |
| `GET` | `/api/codes/:code` | Alias of the status lookup, by `t` token. |
| `GET` | `/api/health` | `{ ok: true }` |

## Storage

`$DATA_DIR/db.json` (default `./data/db.json`) — a single JSON file,
written atomically (temp file + rename). Shape:

```json
{
  "codes": [
    { "id": "...", "code": "nhomkroim4nneooj5i7kgib6uu", "link": "https://app.instinct.com/invite?t=nhomkroim4nneooj5i7kgib6uu", "usesLeft": 1, "reports": 0, "drawnCount": 0, "exhausted": false, "createdAt": 1730000000000 }
  ],
  "stats": { "sharedCodes": 0, "confirmedJoins": 0 }
}
```

The shipped repository contains **no links** — the pool starts empty.
Back up `$DATA_DIR/db.json` daily if the pool matters to you (see
Deploy); deleting it resets the pool (stats included).

## Design

Toss Design System style: `#3182F6` accent, `#f2f4f6` background, white
round cards (20/24px radius), Pretendard font, mobile-first. The hero is
an iMessage-style chat-bubbles visual (ask for an invite link → receive
the link → confirm by phone). The only mark is a stick figure in a
circle (header + empty-pool state) — there is no mascot, animal or blob
character anywhere. All visuals are inline SVG/CSS — there are no binary
image assets in this repo.
