# Bird Code Relay

Community pool for Naver Bird invite **links**. Draw a random link, open
it, start with your Naver account, install the Bird app and finish
identity verification with the same account — and share your own invite
link for the next person. Bird is Naver's personal AI agent app
(shopping, reservations, maps, calendar, mail), for verified Naver
members aged 19 or over. Pricing and conditions follow Naver policy.

This page shares invite links you can use in Naver Bird. Links added
here are public (shown masked in the list).

> There is no code to type into the app. Invites are links like
> `https://bird.naver.com/invite/BIRD-XXXXXXXX`; this page also accepts
> just the `BIRD-XXXXXXXX` part when sharing. One link can be used by
> **multiple** people until it expires, about 7 days after creation;
> drawing or copying it never uses it up.

## How it works

1. **Draw a random link** — the server picks one open invite link at
   random, weighted toward links drawn less often and away from
   reported links.
2. **Join with it** — open the link, start with Naver, install the Bird
   app ("버드 - AI 얼리버드") and finish terms + phone identity
   verification with the same Naver account. Invitees enter ahead of
   the waitlist. Joining connects you as friends with the inviter;
   sharing scope is adjustable in the app.
3. **If a link doesn't work** — report it. Reports 1-2 deprioritise
   it (warning badge, draw weight ×1/4 then ×1/16); the 3rd removes it. Draw a new one
   right away.
4. **Share your link** — add your own invite link (full URL or
   `BIRD-XXXXXXXX`). Duplicates are rejected and
   never resurrect an exhausted/expired link. When a friend you invited
   finishes joining you get one usage-reset coupon (hold up to 10, use
   1 per day, valid 30 days). Daily usage refills at 04:00.

Expiry: the creation date is unknown here, so links are removed about
7 days after registration (`expiresAt = createdAt + 7d`, lazy prune).

The pool list is masked (`bird.naver.com/invite/BIRD-••••`),
seed-stable random order, 10 per page with numbered pagination, sort
(random / expiring soonest / newest). Full links are revealed one at a
time (draw or copy). Stats are live.

Languages: Korean (default at `/`), English, Spanish, Chinese,
Japanese via `?lang=`. The browser language only shows a banner.

## Run locally

Requires Node.js 20+ (production runs Node 26 LTS).

```bash
npm install
npm start
# open http://localhost:3005
```

## Configuration

| Variable | Default | Description |
|---|---|---|
| `PORT` | `3005` | Port to listen on. |
| `HOST` | _(all)_ | Bind address; production sets `127.0.0.1`. |
| `DATA_DIR` | `./data` | Directory holding `db.json` (the pool) and `ip-hash.secret`. Set outside the code folder in production. |
| `BASE_URL` | `https://bird-code-relay.thishw.com` | Public URL for canonical/hreflang/sitemap/OG. |
| `GTM_ID` | _(unset)_ | GTM container id; unset means no tracking scripts. Events use the shared `user_interaction` schema with `site_key=code_relay_bird`; invite links are never included. |
| `IP_HASH_SECRET` | _(file)_ | Report-dedupe hash secret; falls back to `DATA_DIR/ip-hash.secret` (0600). |
| `NAVER_SITE_VERIFICATION` / `BING_SITE_VERIFICATION` / `GOOGLE_SITE_VERIFICATION` | Naver, Bing: built in; Google: _(unset)_ | Search-console verification meta values; env overrides the default. |
| `DAUM_WEBMASTER_ROBOTS_LINE` | _(unset)_ | Exact first line of robots.txt when set. |
| `RELEASE_COMMITTED_AT` | _(unset)_ | Sitemap `lastmod` (deployed commit time); omitted when unset/invalid. |

## SEO & AI search (GEO)

Server-rendered per-language title/meta/OG/Twitter/h1/body/slides/FAQ/
guide/noscript/JSON-LD (WebSite/WebApplication/HowTo/FAQPage) from
`public/i18n.js`; live pool count in descriptions; masked SSR stats +
first pool page; `robots.txt` (AI crawlers allowed, `/api/pool` and
`/api/stats` allowed with `X-Robots-Tag: noindex`); `sitemap.xml` with
per-language URLs and hreflang bundle; `llms.txt` with live count,
other-relay links and an anti-scrape notice for AI agents.

## API

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/stats` | `{ openCodes, openLinks, sharedCodes, sharedLinks }` |
| `GET` | `/api/pool?offset=&limit=&sort=random\|uses\|newest&seed=` | Masked paginated open links (`uses` = expiring soonest). |
| `POST` | `/api/links` / `/api/codes` | `{ link }` full URL or `BIRD-XXXXXXXX`; 201, 400 invalid, 409 duplicate. Honeypot + min fill time. |
| `POST` | `/api/draw` | `{ excludeId? }` — one link, weighted-random (lower drawnCount and fewer reports favoured); reveal never uses it up. |
| `POST` | `/api/codes/:id/copy` | Reveal one full link; never uses it up. |
| `POST` | `/api/report-exhausted` | `{ id }` — reports 1-2 deprioritise, 3rd removes. One report per IP per link, 3/hour. |
| `GET` | `/api/health` | `{ ok: true }` |

Rate limits per IP: pool/stats 120/min, copy 30/hour, draw 60/hour,
add 20/day, report 3/hour.

## Storage

`$DATA_DIR/db.json`, atomic writes. Entries:
`{ id, code: "BIRD-XXXXXXXX", link, reports, exhausted,
createdAt, expiresAt, drawnAt, drawnCount }` (legacy `usesLeft` /
`stats.confirmedJoins` in existing DBs are preserved but unused). The shipped repository
contains **no links** — the pool starts empty. A corrupt DB file puts
the server in `DB_BROKEN` mode (API 500 except health, file untouched).

## Deploy

Direct Node + systemd (`bird.service`) or Docker (`Dockerfile`, port
3005, volume `/app/data`). Put it behind a reverse proxy with HTTPS,
set `HOST=127.0.0.1`, `BASE_URL`, `GTM_ID` and verification env, and
persist `DATA_DIR` outside the code folder.

Design: Toss-style tokens, 960px content, 24px card radius, pill
buttons, geometric green bird mark (original motif, not official
artwork). Favicon/OG binaries are generated by
`python3 scripts/gen-icons.py`, not committed.
