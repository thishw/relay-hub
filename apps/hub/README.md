# Relay Hub

Landing page for the four community invite relays: Muse, Pickle, Vooy
and Instinct. Each card links to that relay's subdomain, where a visitor
draws a random invite code or link, redeems it on the real service, and
leaves their own for the next person.

| Relay | Default link | Reward |
|---|---|---|
| Muse | https://muse-code-relay.thishw.com | Both sides get 1B Muse tokens (redeem within 48h of joining at muse.ai/join) |
| Pickle | https://pickle-code-relay.thishw.com | Both sides get one full reset ticket (after phone verification) |
| Vooy | https://vooy-code-relay.thishw.com | Bypasses the waitlist (enter during onboarding at vooy.com) |
| Instinct | https://instinct-code-relay.thishw.com | Private invite link (1 use by default); waitlist is the alternative |

**Instinct subdomain is not yet confirmed** — `instinct-code-relay.thishw.com`
is assumed here and in the hub links; update it once DNS is assigned.

The hub itself has no pool and no `DATA_DIR` — it is a static page served
by Express (port 3004 by default).

## Run locally

```bash
npm install
npm start           # http://localhost:3004
```

`PORT` changes the port; `BASE_URL` sets the public URL used for
canonical / hreflang / sitemap, and sibling relay links are derived
from it when it is set (otherwise the thishw.com subdomains above are
used). `GTM_ID` (optional) enables Google Tag Manager.

Languages: Korean, English, Spanish, Chinese, Japanese — auto-detected,
overridable with `?lang=` (ko, en, es, zh, ja). Default language is English.

## Deploy (recommended: direct Node + systemd)

```bash
git clone https://github.com/thishw/relay-hub.git /opt/relay-hub/apps/hub
cd /opt/relay-hub/apps/hub && npm install
sudo cp hub.service /etc/systemd/system/
sudo systemctl daemon-reload
sudo systemctl enable --now hub
```

Put it behind a reverse proxy (Caddy / nginx) with HTTPS and set
`BASE_URL` to the public URL.
