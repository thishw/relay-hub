// Vooy Code Relay — standalone server.
// Node + Express, JSON-file store with atomic writes (tmp file + rename).
// No database server required. The store lives in DATA_DIR (default
// ./data/db.json) and is created empty on first start. It is gitignored:
// never commit real codes. Point DATA_DIR outside the code folder in
// production (e.g. /var/lib/code_relay/vooy) so redeploys never wipe the
// pool: DATA_DIR=/var/lib/code_relay/vooy node server.js
//
// Vooy is an invite-gated AI assistant at vooy.com (global web & mobile,
// messenger-based, learns your tastes, search / compare / book). Redeem a
// code DURING onboarding / sign-up on vooy.com to bypass the waitlist.
// No token reward is confirmed for Vooy — none is claimed anywhere here.
const express = require('express');
const crypto = require('crypto');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3002;
const DATA_DIR = process.env.DATA_DIR
  ? path.resolve(process.env.DATA_DIR)
  : path.join(__dirname, 'data');
const DATA_FILE = path.join(DATA_DIR, 'db.json');

app.use(express.json({ limit: '64kb' }));

// ---- SEO / crawler support ---------------------------------------------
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

function seoTags(req) {
  if (!VALID_BASE_URL) return '';
  const lang = SEO_LANGS.includes(req.query.lang) ? req.query.lang : null;
  const canonical = VALID_BASE_URL + (lang ? `/?lang=${lang}` : '/');
  const tags = [
    `<link rel="canonical" href="${escAttr(canonical)}">`,
    `<meta property="og:url" content="${escAttr(canonical)}">`,
    `<meta property="og:image" content="${escAttr(VALID_BASE_URL + '/og-image.png')}">`,
  ];
  for (const l of SEO_LANGS) {
    tags.push(`<link rel="alternate" hreflang="${l}" href="${escAttr(`${VALID_BASE_URL}/?lang=${l}`)}">`);
  }
  tags.push(`<link rel="alternate" hreflang="x-default" href="${escAttr(`${VALID_BASE_URL}/?lang=ko`)}">`);
  return tags.join('\n');
}

// ---- analytics (Google Tag Manager) ------------------------------------
// GTM_ID is a GTM container id, e.g. GTM-XXXXXXX. Only when it is set does
// the page load GTM; without it the page has no tracking scripts. The client
// pushes UI events to window.dataLayer (see track() in public/app.js).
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

// Asset version: a hash of app.js + style.css, appended as ?v= to their URLs
// so browsers and CDNs fetch the new files right after a deploy instead of
// serving a cached copy of the previous release.
const ASSET_VERSION = crypto
  .createHash('sha256')
  .update(fs.readFileSync(path.join(__dirname, 'public', 'app.js')))
  .update(fs.readFileSync(path.join(__dirname, 'public', 'style.css')))
  .digest('hex')
  .slice(0, 10);


// Hub tabs: cross-links to the sibling relay pages. Default is the
// thishw.com subdomains; when BASE_URL is set, sibling hosts are derived
// from it (e.g. muse-code-relay.thishw.com -> pickle-code-relay.thishw.com).
const HUB_DEFAULTS = {
  muse: 'https://muse-code-relay.thishw.com',
  pickle: 'https://pickle-code-relay.thishw.com',
  vooy: 'https://vooy-code-relay.thishw.com',
  instinct: 'https://instinct-code-relay.thishw.com',
};
function hubTabUrls() {
  if (!VALID_BASE_URL) return HUB_DEFAULTS;
  try {
    const u = new URL(VALID_BASE_URL);
    const parts = u.hostname.split('.');
    if (parts.length < 3 || !parts[0].endsWith('-code-relay')) return HUB_DEFAULTS;
    const domain = parts.slice(1).join('.');
    const out = {};
    for (const k of Object.keys(HUB_DEFAULTS)) out[k] = `${u.protocol}//${k}-code-relay.${domain}`;
    return out;
  } catch (e) { return HUB_DEFAULTS; }
}
function hubTabsHtml(active) {
  const urls = hubTabUrls();
  return Object.entries(urls).map(([k, v]) => `<a href="${escAttr(v)}"${k === active ? ' class="active"' : ''}>${k}</a>`).join('');
}

app.get('/', (req, res) => {
  let html = fs.readFileSync(path.join(__dirname, 'public', 'index.html'), 'utf8');
  if (GTM_ID) html = html.replace('<head>', `<head>\n${GTM_HEAD}`).replace('<body>', `<body>\n${GTM_BODY}`);
  html = html
    .replace('<!--SEO-INJECT-->', seoTags(req))
    .replace('<!--HUB-TABS-->', hubTabsHtml('vooy'))
    .replace('href="/style.css"', `href="/style.css?v=${ASSET_VERSION}"`)
    .replace('src="/app.js"', `src="/app.js?v=${ASSET_VERSION}"`);
  res.type('html').send(html);
});

app.get('/robots.txt', (req, res) => {
  const lines = [
    'User-agent: *',
    'Allow: /',
    'Disallow: /api/',
    '',
    'User-agent: GPTBot',
    'User-agent: ClaudeBot',
    'User-agent: PerplexityBot',
    'User-agent: Google-Extended',
    'User-agent: CCBot',
    'Allow: /',
    'Disallow: /api/',
    '',
    `Sitemap: ${siteBase(req)}/sitemap.xml`,
    '',
  ];
  res.type('text/plain').send(lines.join('\n'));
});

app.get('/sitemap.xml', (req, res) => {
  const base = siteBase(req);
  const today = new Date().toISOString().slice(0, 10);
  const alternates = SEO_LANGS.map(
    (l) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${escXml(`${base}/?lang=${l}`)}" />`
  ).join('\n');
  const xml =
    '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n' +
    '  <url>\n' +
    `    <loc>${escXml(`${base}/`)}</loc>\n` +
    `    <lastmod>${today}</lastmod>\n` +
    `${alternates}\n` +
    `    <xhtml:link rel="alternate" hreflang="x-default" href="${escXml(`${base}/?lang=ko`)}" />\n` +
    '  </url>\n' +
    '</urlset>\n';
  res.type('application/xml').send(xml);
});

app.get('/llms.txt', (req, res) => {
  const base = siteBase(req);
  const txt = `# Vooy Code Relay

> Community pool for Vooy invite codes. Not an official Vooy product.
> Draw a random code, redeem it DURING onboarding / sign-up on vooy.com
> to bypass the waitlist. Vooy is an invite-gated AI assistant (global
> web & mobile, messenger-based like KakaoTalk / Telegram, learns your
> tastes, search / compare / book). No token reward is confirmed.

## How it works

- Draw a random code: the server picks one random open hyphenated alphanumeric code from the shared pool (never the one you already hold).
- Redeem it: go to https://vooy.com and enter the code during onboarding / sign-up, to bypass the waitlist. Entering it later does not work.
- Confirm: after signing up, press "I finished signing up" - the code's remaining uses drop by 1. At 0 uses it leaves the pool.
- Report exhausted codes: the 1st report deprioritises the code (warning badge, drawn last); the 2nd report removes it from the pool. Then draw a new code immediately.
- Leave your code: add your own code with its remaining uses (default 30). Code format: 8-12 alphanumeric characters, hyphenated, e.g. VY-XXXX-XXXX. You can also paste a whole invite link (link.vooy.com/invite?...). Codes in the pool are public. Re-adding an existing code refreshes it.
- Pool list: seed-stable random order, 10 at a time ("Load more +10"), with search and sort (random / most uses left / newest).
- Stats: open codes, remaining uses, codes shared, confirmed joins - all live.

## FAQ

- What is Vooy? An invite-gated AI assistant at vooy.com - global web & mobile, messenger-based, learns your tastes, and helps you search, compare and book.
- Where do I enter the code? During onboarding / sign-up on vooy.com, to bypass the waitlist.
- What is the code format? 8-12 alphanumeric characters, hyphenated, e.g. VY-XXXX-XXXX. It is not case-sensitive. You can also paste the whole invite link.
- Is there a reward? No token reward is confirmed for Vooy invite codes.
- What if a code does not work? Report it as exhausted and draw a new one. One report deprioritises it; two remove it from the pool.
- What happens when I leave my code? It becomes public in the pool. Each confirmed sign-up decreases its remaining uses by 1. At 0 it leaves the pool.

## Links

- Service: ${base}/
- Vooy: https://vooy.com

## Languages

Korean, English, Spanish, Chinese, Japanese - auto-detected from the browser, overridable with ?lang= (ko, en, es, zh, ja).
`;
  res.type('text/plain').send(txt);
});

app.use(express.static(path.join(__dirname, 'public')));

// ---- store -------------------------------------------------------------
function emptyDb() {
  return { codes: [], stats: { sharedCodes: 0, confirmedJoins: 0 } };
}

function loadDb() {
  try {
    if (!fs.existsSync(DATA_FILE)) return emptyDb();
    const raw = fs.readFileSync(DATA_FILE, 'utf8');
    const db = JSON.parse(raw);
    if (!Array.isArray(db.codes)) db.codes = [];
    if (!db.stats) db.stats = { sharedCodes: 0, confirmedJoins: 0 };
    return db;
  } catch (e) {
    console.error('Failed to load db, starting empty:', e.message);
    return emptyDb();
  }
}

function saveDb(db) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  const tmp = DATA_FILE + '.tmp-' + process.pid;
  fs.writeFileSync(tmp, JSON.stringify(db, null, 2), 'utf8');
  fs.renameSync(tmp, DATA_FILE); // atomic on POSIX
}

function openCodes(db) {
  return db.codes.filter((c) => !c.exhausted && c.usesLeft > 0);
}

function hashStr(s) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function publicCode(c) {
  return {
    id: c.id,
    code: c.code,
    usesLeft: c.usesLeft,
    reports: c.reports || 0,
    deprioritised: (c.reports || 0) >= 1,
    createdAt: c.createdAt,
  };
}

function parsePagination(req) {
  const offset = Math.max(0, parseInt(req.query.offset, 10) || 0);
  const limit = Math.min(50, Math.max(1, parseInt(req.query.limit, 10) || 10));
  return { offset, limit };
}

// ---- Vooy code handling ------------------------------------------------
// Canonical form is hyphenated, e.g. VY-XXXX-XXXX (2-4-4 when the bare
// code is 10 chars starting with VY), otherwise grouped in 4s.
// Identity is the bare alphanumeric string (hyphens ignored).
function bareCode(s) {
  return String(s || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
}

function formatCode(bare) {
  if (bare.length === 10 && bare.startsWith('VY')) {
    return `VY-${bare.slice(2, 6)}-${bare.slice(6)}`;
  }
  const groups = [];
  for (let i = 0; i < bare.length; i += 4) groups.push(bare.slice(i, i + 4));
  return groups.join('-');
}

// Accept a bare code, a hyphenated code, or a full invite link such as
// link.vooy.com/invite?code=VY-XXXX-XXXX (also vooy.com/invite/<CODE>,
// ?invite=..., ?code=...). Returns the bare code, or '' if none found.
function extractBareCode(raw) {
  const u = String(raw || '').trim().toUpperCase();
  if (/VOOY/.test(u)) {
    const m = u.match(/(?:CODE|INVITE)[=\/]([A-Z0-9][A-Z0-9-]{7,19})/);
    if (m) return bareCode(m[1]);
    const m2 = u.match(/VOOY\.COM\/[^\s]*?([A-Z0-9]{8,12})/);
    if (m2) return bareCode(m2[1]);
  }
  return bareCode(u);
}

// ---- API ---------------------------------------------------------------
app.get('/api/stats', (req, res) => {
  const db = loadDb();
  const open = openCodes(db);
  res.json({
    openCodes: open.length,
    remainingUses: open.reduce((s, c) => s + c.usesLeft, 0),
    sharedCodes: db.stats.sharedCodes,
    confirmedJoins: db.stats.confirmedJoins,
  });
});

app.get('/api/pool', (req, res) => {
  const db = loadDb();
  const { offset, limit } = parsePagination(req);
  const q = bareCode(req.query.q || '');
  const sort = req.query.sort || 'random';
  const seed = req.query.seed || 'default';

  let list = openCodes(db);
  if (q) list = list.filter((c) => bareCode(c.code).includes(q));

  if (sort === 'uses') {
    list = [...list].sort((a, b) => b.usesLeft - a.usesLeft || b.createdAt - a.createdAt);
  } else if (sort === 'newest') {
    list = [...list].sort((a, b) => b.createdAt - a.createdAt);
  } else {
    list = [...list].sort((a, b) => {
      const da = a.reports >= 1 ? 1 : 0;
      const dbp = b.reports >= 1 ? 1 : 0;
      if (da !== dbp) return da - dbp;
      return hashStr(seed + a.id) - hashStr(seed + b.id);
    });
  }

  const total = list.length;
  const page = list.slice(offset, offset + limit).map(publicCode);
  res.json({ total, offset, limit, codes: page, hasMore: offset + page.length < total });
});

// POST /api/codes { code, usesLeft } — add a code (default 30 uses).
// `code` may also be a full invite link (link.vooy.com/invite?...); the
// code is extracted. Hyphens are accepted and normalised to VY-XXXX-XXXX form.
app.post('/api/codes', (req, res) => {
  const bare = extractBareCode(req.body.code || req.body.link || '');
  let usesLeft = parseInt(req.body.usesLeft, 10);
  if (!/^[A-Z0-9]{8,12}$/.test(bare)) {
    return res.status(400).json({ error: 'Code must be 8-12 alphanumeric characters (hyphens allowed, e.g. VY-XXXX-XXXX).' });
  }
  if (!Number.isFinite(usesLeft) || usesLeft < 1) usesLeft = 30;
  usesLeft = Math.min(usesLeft, 100);
  const code = formatCode(bare);

  const db = loadDb();
  const existing = db.codes.find((c) => bareCode(c.code) === bare);
  if (existing) {
    existing.code = code;
    existing.usesLeft = usesLeft;
    existing.exhausted = false;
    existing.reports = 0;
    saveDb(db);
    return res.json({ code: publicCode(existing), restored: true });
  }
  const entry = {
    id: Date.now().toString(36) + Math.random().toString(36).slice(2, 8),
    code,
    usesLeft,
    reports: 0,
    exhausted: false,
    createdAt: Date.now(),
  };
  db.codes.push(entry);
  db.stats.sharedCodes += 1;
  saveDb(db);
  res.status(201).json({ code: publicCode(entry), restored: false });
});

app.post('/api/draw', (req, res) => {
  const db = loadDb();
  let pool = openCodes(db);
  const excludeId = req.body && req.body.excludeId;
  if (excludeId) pool = pool.filter((c) => c.id !== excludeId);
  const clean = pool.filter((c) => (c.reports || 0) === 0);
  const pickFrom = clean.length ? clean : pool;
  if (!pickFrom.length) return res.json({ code: null });
  const picked = pickFrom[Math.floor(Math.random() * pickFrom.length)];
  res.json({ code: publicCode(picked) });
});

app.post('/api/confirm-used', (req, res) => {
  const db = loadDb();
  const entry = db.codes.find((c) => c.id === req.body.id);
  if (!entry || entry.exhausted) return res.status(404).json({ error: 'Code not found.' });
  if (entry.usesLeft <= 0) return res.status(410).json({ error: 'Code already exhausted.' });
  entry.usesLeft -= 1;
  db.stats.confirmedJoins += 1;
  if (entry.usesLeft <= 0) entry.exhausted = true;
  saveDb(db);
  res.json({ code: publicCode(entry), exhausted: entry.exhausted });
});

app.post('/api/report-exhausted', (req, res) => {
  const db = loadDb();
  const entry = db.codes.find((c) => c.id === req.body.id);
  if (!entry || entry.exhausted) return res.status(404).json({ error: 'Code not found.' });
  entry.reports = (entry.reports || 0) + 1;
  if (entry.reports >= 2) entry.exhausted = true;
  saveDb(db);
  res.json({ code: publicCode(entry), exhausted: entry.exhausted, reports: entry.reports });
});

app.get('/api/codes/:code', (req, res) => {
  const db = loadDb();
  const bare = bareCode(req.params.code);
  const entry = db.codes.find((c) => bareCode(c.code) === bare);
  if (!entry) return res.json({ found: false });
  res.json({ found: true, code: publicCode(entry), exhausted: !!entry.exhausted });
});

app.get('/api/health', (req, res) => res.json({ ok: true }));

app.listen(PORT, () => {
  console.log(`Vooy Code Relay listening on port ${PORT}`);
  console.log(`Store: ${DATA_FILE}`);
});
