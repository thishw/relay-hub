# relay-hub — Community Invite Relays

One monorepo, five community invite relays plus a hub landing page. Each app is a self-contained
Node + Express server with a shared server-side pool (JSON-file store).
Draw a random invite, redeem it, confirm you used it, report exhausted
ones, and leave your own code/link for the next person.

All open invites remain eligible for draws. Each gets a weight of
`1 / (1 + drawnCount)`, multiplied by 1/4 after one report or 1/16 after
two or more. Three reports remove an invite. After 30 days without a
report, resubmitting an invite clears its reports and reopens it while
keeping its draw count and creation date. Bird rejects duplicates.
Pickle still reopens entries at midnight Korea time and keeps their reports.

> Pages for sharing invite codes and links for Muse, Pickle, Vooy,
> Instinct and Naver Bird. Codes/links added here are public. Rewards and deadlines
> follow each service's own policy.

| App | Service | What you draw | Default port | Reward |
|---|---|---|---|---|
| [`apps/muse/`](apps/muse/) | Muse (Meta) | 6-char code | 3000 | Both sides get 1B Muse tokens (redeem within 48h of joining at muse.ai/join) |
| [`apps/pickle/`](apps/pickle/) | Pickle | 8–12-char code / invite link | 3001 | Both sides get one full reset ticket (after phone verification) |
| [`apps/vooy/`](apps/vooy/) | Vooy | `VY-XXXX-XXXX` code | 3002 | Bypasses the waitlist (enter during onboarding at vooy.com; no token reward confirmed) |
| [`apps/instinct/`](apps/instinct/) | Instinct | Invite **link** (no codes exist) | 3003 | Private invite link (1 use by default); waitlist is the alternative |
| [`apps/bird/`](apps/bird/) | Naver Bird | Invite **link** `BIRD-XXXXXXXX` (1 person, 7-day expiry) | 3005 | Invitee skips the waitlist; inviter gets a usage-reset coupon per join |
| [`apps/hub/`](apps/hub/) | Relay Hub (landing) | — (links only) | 3004 | Links all five relays; no pool of its own |

All five share the same mechanics: random draw, confirm-used decrements
remaining uses (0 = leaves the pool; Bird links are 1 use and expire
about 7 days after registration, undrawn links drawn first), cumulative
exhausted reports (1st = deprioritised + warning badge, then removed —
2nd report for Bird, 3rd for the others), get-a-new-code right after
exhaustion, masked pool list in seed-stable random order, 10 per page
with numbered pagination and sort, live stats, 5 languages
(ko/en/zh/ja/es, `?lang=`, browser language only shows a banner), Toss-style
UI, favicon set + manifest, OG/Twitter cards, JSON-LD
(WebSite/WebApplication/HowTo/FAQPage), robots.txt, sitemap.xml, llms.txt.

Full product spec: [`docs/PRD.md`](docs/PRD.md) — Muse is the flagship
and its section is the most detailed.

## Run one app locally

```bash
cd apps/muse        # or apps/pickle, apps/vooy, apps/instinct, apps/bird, apps/hub
npm install
npm start           # http://localhost:3000 (pickle 3001, vooy 3002, instinct 3003, hub 3004, bird 3005)
```

After CI passes on `main`, `scripts/indexnow.py` tells IndexNow about the changed apps' sitemap URLs, once each live sitemap `lastmod` has reached that commit.

`PORT` changes the port; `DATA_DIR` sets where `db.json` (the pool) lives
(default `./data`); `BASE_URL` sets the public URL used for canonical /
hreflang / sitemap (e.g. `BASE_URL=https://muse-code-relay.example.com`).

`GTM_ID` (optional) enables Google Tag Manager: only when set does the page load GTM and push UI events (`code_draw`, `code_copy`, `join_click`, `code_confirm`, `code_report`, `code_add`, `language_change`; Instinct uses `link_*` equivalents) to `window.dataLayer`. Invite codes and links are never included. It also turns on `?v=<hash>` asset versioning for `app.js`/`style.css` so deploys are picked up immediately.
