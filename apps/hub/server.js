// Relay Hub — landing page for the four invite relays.
// Node + Express, static page only (no pool, no store).
// BASE_URL is the public URL, e.g. https://relay.thishw.com
// (subdomain not yet assigned — see README). Sibling relay links default
// to the thishw.com subdomains and are derived from BASE_URL when set.
const express = require('express');
const crypto = require('crypto');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3004;
const BASE_URL = (process.env.BASE_URL || '').trim().replace(/\/+$/, '');
const VALID_BASE_URL = /^https?:\/\/\S+$/.test(BASE_URL) ? BASE_URL : '';
const SEO_LANGS = ['ko', 'en', 'zh', 'ja', 'es'];

const escAttr = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const escXml = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&apos;');

function siteBase(req) {
  if (VALID_BASE_URL) return VALID_BASE_URL;
  return `${req.protocol}://${req.get('host')}`;
}

const HUB_DEFAULTS = {
  muse: 'https://muse-code-relay.thishw.com',
  pickle: 'https://pickle-code-relay.thishw.com',
  vooy: 'https://vooy-code-relay.thishw.com',
  instinct: 'https://instinct-code-relay.thishw.com',
};
function relayUrls() {
  if (!VALID_BASE_URL) return HUB_DEFAULTS;
  try {
    const u = new URL(VALID_BASE_URL);
    const parts = u.hostname.split('.');
    if (parts.length < 3) return HUB_DEFAULTS;
    const domain = parts.slice(1).join('.');
    const out = {};
    for (const k of Object.keys(HUB_DEFAULTS)) out[k] = `${u.protocol}//${k}-code-relay.${domain}`;
    return out;
  } catch (e) { return HUB_DEFAULTS; }
}

const GTM_ID = /^GTM-[A-Z0-9]+$/.test((process.env.GTM_ID || '').trim()) ? process.env.GTM_ID.trim() : '';
const GTM_HEAD = GTM_ID
  ? `<!-- Google Tag Manager -->
<script>(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${GTM_ID}');</script>
<!-- End Google Tag Manager -->`
  : '';
const GTM_BODY = GTM_ID
  ? `<!-- Google Tag Manager (noscript) -->
<noscript><iframe src="https://www.googletagmanager.com/ns.html?id=${GTM_ID}"
height="0" width="0" style="display:none;visibility:hidden"></iframe></noscript>
<!-- End Google Tag Manager (noscript) -->`
  : '';

const ASSET_VERSION = crypto
  .createHash('sha256')
  .update(fs.readFileSync(path.join(__dirname, 'public', 'app.js')))
  .update(fs.readFileSync(path.join(__dirname, 'public', 'style.css')))
  .digest('hex')
  .slice(0, 10);

function seoTags(req) {
  if (!VALID_BASE_URL) return '';
  const lang = SEO_LANGS.includes(req.query.lang) ? req.query.lang : null;
  const canonical = VALID_BASE_URL + (lang ? `/?lang=${lang}` : '/');
  const tags = [
    `<link rel="canonical" href="${escAttr(canonical)}">`,
    `<meta property="og:url" content="${escAttr(canonical)}">`,
    `<meta property="og:image" content="${escAttr(VALID_BASE_URL + '/og-image.png')}">`,
  ];
  for (const l of SEO_LANGS) tags.push(`<link rel="alternate" hreflang="${l}" href="${escAttr(`${VALID_BASE_URL}/?lang=${l}`)}">`);
  tags.push(`<link rel="alternate" hreflang="x-default" href="${escAttr(`${VALID_BASE_URL}/?lang=en`)}">`);
  return tags.join('\n');
}

app.get('/', (req, res) => {
  let html = fs.readFileSync(path.join(__dirname, 'public', 'index.html'), 'utf8');
  if (GTM_ID) html = html.replace('<head>', `<head>\n${GTM_HEAD}`).replace('<body>', `<body>\n${GTM_BODY}`);
  const urls = relayUrls();
  for (const [k, v] of Object.entries(urls)) html = html.split(`{{${k.toUpperCase()}_URL}}`).join(escAttr(v));
  html = html
    .replace('<!--SEO-INJECT-->', seoTags(req))
    .replace('href="/style.css"', `href="/style.css?v=${ASSET_VERSION}"`)
    .replace('src="/app.js"', `src="/app.js?v=${ASSET_VERSION}"`);
  res.type('html').send(html);
});

app.get('/robots.txt', (req, res) => {
  res.type('text/plain').send([
    'User-agent: *', 'Allow: /', '',
    'User-agent: GPTBot', 'User-agent: ClaudeBot', 'User-agent: PerplexityBot',
    'User-agent: Google-Extended', 'User-agent: CCBot', 'Allow: /', '',
    `Sitemap: ${siteBase(req)}/sitemap.xml`, '',
  ].join('\n'));
});

app.get('/sitemap.xml', (req, res) => {
  const base = siteBase(req);
  const today = new Date().toISOString().slice(0, 10);
  const alternates = SEO_LANGS.map((l) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${escXml(`${base}/?lang=${l}`)}" />`).join('\n');
  res.type('application/xml').send(
    '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n  <url>\n' +
    `    <loc>${escXml(`${base}/`)}</loc>\n    <lastmod>${today}</lastmod>\n${alternates}\n` +
    `    <xhtml:link rel="alternate" hreflang="x-default" href="${escXml(`${base}/?lang=en`)}" />\n  </url>\n</urlset>\n`);
});

app.get('/llms.txt', (req, res) => {
  const base = siteBase(req);
  const urls = relayUrls();
  res.type('text/plain').send(`# Relay Hub

> One landing page for four community invite relays: Muse, Pickle, Vooy and Instinct.
> Each relay is a page for sharing that service's invite codes or links. Draw one at random,
> redeem it on the real service, and share your own with the next person.

## Relays

- Muse — ${urls.muse}/ — 6-char code; both sides get 1 billion Muse tokens when redeemed within 48 hours of joining at muse.ai/join.
- Pickle — ${urls.pickle}/ — 8-12-char code / invite link; both sides get one full reset ticket for the daily usage limit, after app install and Korean phone verification.
- Vooy — ${urls.vooy}/ — VY-XXXX-XXXX code; enter during onboarding to bypass the waitlist.
- Instinct — ${urls.instinct}/ — invite links only (no codes); usually 1 use.

## Links

- Hub: ${base}/
- Muse: ${urls.muse}/
- Pickle: ${urls.pickle}/
- Vooy: ${urls.vooy}/
- Instinct: ${urls.instinct}/

## Languages

Korean, English, Spanish, Chinese, Japanese — auto-detected, overridable with ?lang= (ko, en, es, zh, ja).
`);
});

// Serve app.js with relay URLs injected so card links follow BASE_URL.
app.get('/app.js', (req, res) => {
  let js = fs.readFileSync(path.join(__dirname, 'public', 'app.js'), 'utf8');
  const urls = relayUrls();
  for (const [k, v] of Object.entries(urls)) js = js.split(`{{${k.toUpperCase()}_URL}}`).join(v);
  res.type('application/javascript').send(js);
});

app.use(express.static(path.join(__dirname, 'public')));
app.get('/api/health', (req, res) => res.json({ ok: true }));

app.listen(PORT, () => console.log(`Relay Hub listening on port ${PORT}`));
