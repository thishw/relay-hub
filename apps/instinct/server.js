// Instinct Code Relay — standalone server.
// Node + Express, JSON-file store with atomic writes (tmp file + rename).
// No database server required. The store lives in DATA_DIR (default
// ./data/db.json) and is created empty on first start. It is gitignored:
// never commit real invite links. Point DATA_DIR outside the code folder
// in production (e.g. /var/lib/code_relay/instinct) so redeploys never
// wipe the pool: DATA_DIR=/var/lib/code_relay/instinct node server.js
//
// This is a LINK relay, not a code relay. Instinct has NO invite code:
// invites are private LINKS only, e.g.
//   https://app.instinct.com/invite?t=nhomkroim4nneooj5i7kgib6uu
// Submitted links are validated server-side: they must be on an Instinct
// host (app.instinct.com / instinct.com) with path /invite and a `t`
// query parameter. Non-Instinct links are rejected with 400.
// The 6-digit SMS sign-in code texted to a new user is NOT a shareable
// invite code and must never be collected or displayed here.
const express = require('express');
const crypto = require('crypto');
const fs = require('fs');
const path = require('path');

const app = express();
app.disable('x-powered-by');
// /index.html is the raw template; the rendered page lives at /
// (issue #12). Keep the query string on the redirect.
app.get('/index.html', (req, res) => {
  const q = req.originalUrl.indexOf('?');
  res.redirect(301, '/' + (q >= 0 ? req.originalUrl.slice(q) : ''));
});
// Short edge cache for crawler files so deploys show up in minutes,
// not hours (issue #12).
app.use(['/robots.txt', '/sitemap.xml', '/llms.txt'], (req, res, next) => {
  res.set('Cache-Control', 'public, max-age=300');
  next();
});
const PORT = process.env.PORT || 3003;
const DATA_DIR = process.env.DATA_DIR
  ? path.resolve(process.env.DATA_DIR)
  : path.join(__dirname, 'data');
const DATA_FILE = path.join(DATA_DIR, 'db.json');

// Behind Cloudflare -> cloudflared -> nginx: trust one proxy hop so req.ip
// is the real visitor IP (used by the rate limiter below).
app.set('trust proxy', 1);
app.use(express.json({ limit: '16kb' }));

// ---- SEO / crawler support ---------------------------------------------
// BASE_URL is the public URL of the deployment, e.g. https://relay.example.com.
// Canonical, hreflang and og:url tags are emitted only when it is set, so the
// app works on any host without edits and never hardcodes a domain.
// Behind a reverse proxy, set BASE_URL so sitemap/canonical URLs are the
// public ones (the request Host would otherwise be the internal address).
const BASE_URL = (process.env.BASE_URL || '').trim().replace(/\/+$/, '');
const VALID_BASE_URL = /^https?:\/\/\S+$/.test(BASE_URL) ? BASE_URL : '';
const SEO_LANGS = ['ko', 'en', 'zh', 'ja', 'es'];

// ---- language-aware server rendering (SEO/GEO) ------------------------
// Translations are shared with the browser: public/i18n.js is the single
// source (Node require here, <script> tag in the page).
const I18N = require('./public/i18n.js');
const DEFAULT_LANG = 'ko';

// Daum webmaster verification: when DAUM_WEBMASTER_ROBOTS_LINE is set, its
// exact value is emitted as the first line of robots.txt (single line only).
const DAUM_ROBOTS_LINE = (() => {
  const v = (process.env.DAUM_WEBMASTER_ROBOTS_LINE || '').trim();
  return /^[^\r\n]{1,200}$/.test(v) ? v : '';
})();

// Sitemap lastmod: the deployed commit's committer time, injected by the
// deploy script as RELEASE_COMMITTED_AT (W3C datetime with timezone).
// Request time must not be used: a lastmod that changes on every fetch
// is ignored by search engines. Unset/invalid: omit <lastmod> entirely.
const RELEASE_COMMITTED_AT = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}([+-]\d{2}:\d{2}|Z)$/.test(process.env.RELEASE_COMMITTED_AT || '')
  ? process.env.RELEASE_COMMITTED_AT : '';

const SITE_NAME = 'Instinct Invite Relay';
// Search-name variants for the WebSite JSON-LD alternateName (issue #9):
// the Korean search term on ko pages, the English one on en pages.
const SITE_ALT_NAMES = { ko: '인스팅트(Instinct) 초대 링크', en: 'Instinct Invite Links' };
const OG_LOCALE = { ko: 'ko_KR', en: 'en_US', zh: 'zh_CN', ja: 'ja_JP', es: 'es_ES' };
const HUB_URL = 'https://code-relay.thishw.com';

// Search-console verification meta tags, from env like GTM_ID.
// Only values that look like a real verification token are emitted.
const VERIFICATION = {};
for (const [env, name] of [
  ['NAVER_SITE_VERIFICATION', 'naver-site-verification'],
  ['GOOGLE_SITE_VERIFICATION', 'google-site-verification'],
  ['BING_SITE_VERIFICATION', 'msvalidate.01'],
]) {
  const v = (process.env[env] || '').trim();
  if (/^[A-Za-z0-9._-]{8,128}$/.test(v)) VERIFICATION[name] = v;
}


const escHtml = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');


const escAttr = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const escXml = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&apos;');

// Absolute base for sitemap.xml / robots.txt Sitemap line: BASE_URL first,
// otherwise the host of the incoming request.
function siteBase(req) {
  if (VALID_BASE_URL) return VALID_BASE_URL;
  return `${req.protocol}://${req.get('host')}`;
}

// Canonical + og:url + hreflang tags injected into index.html's
// <!--SEO-INJECT--> placeholder. Empty string when BASE_URL is unset
// (relative hreflang/canonical URLs are invalid, so they are omitted).
function seoTags(req, lang) {
  const base = siteBase(req);
  const canonical = base + (lang === DEFAULT_LANG ? '/' : `/?lang=${lang}`);
  const langHref = (l) => (l === DEFAULT_LANG ? `${base}/` : `${base}/?lang=${l}`);
  const tags = [
    `<link rel="canonical" href="${escAttr(canonical)}">`,
    `<meta property="og:url" content="${escAttr(canonical)}">`,
    `<meta property="og:image" content="${escAttr(base + '/og-image.png?v=' + OG_VERSION)}">`,
    `<meta name="twitter:image" content="${escAttr(base + '/og-image.png?v=' + OG_VERSION)}">`,
  ];
  for (const l of SEO_LANGS) {
    tags.push(`<link rel="alternate" hreflang="${l}" href="${escAttr(langHref(l))}">`);
  }
  tags.push(`<link rel="alternate" hreflang="x-default" href="${escAttr(base + '/')}">`);
  for (const [name, value] of Object.entries(VERIFICATION)) {
    tags.push(`<meta name="${escAttr(name)}" content="${escAttr(value)}">`);
  }
  return tags.join('\n');
}

// Guide section (SEO/GEO content). Visible text is the source for the
// HowTo JSON-LD steps, so the two always match. Relay links at the end
// give crawlers in-content paths to the sibling pages and the hub.
function guideHtml(g, lang) {
  const paras = (arr) => (arr || []).map((p) => `<p>${escHtml(p)}</p>`).join('');
  const urls = hubTabUrls();
  const links = Object.entries(urls)
    .map(([k, v]) => `<li><a href="${escAttr(relayLangUrl(k, v, lang))}">${RELAY_NAMES[k]}</a></li>`).join('')
    + `<li><a href="${escAttr(hubLangUrl(lang))}">Relay Hub</a></li>`;
  return paras(g.intro)
    + `<h3>${escHtml(g.stepsTitle)}</h3><ol class="guide-steps">${g.steps.map(([n, s]) => `<li><strong>${escHtml(n)}</strong> ${escHtml(s)}</li>`).join('')}</ol>`
    + `<h3>${escHtml(g.exhaustedTitle)}</h3>${paras(g.exhausted)}`
    + `<h3>${escHtml(g.poolTitle)}</h3>${paras(g.pool)}`
    + `<h3>${escHtml(g.shareTitle)}</h3>${paras(g.share)}`
    + `<p>${escHtml(g.linksIntro)}</p><ul class="guide-links">${links}</ul>`;
}

// Server-rendered stats + first pool page (issue #8): crawlers that do
// not run JS see the live numbers and the masked pool in the HTML
// itself, and Google's renderer no longer finds an error message
// there. The client refreshes both from /api/stats and /api/pool
// right after load and keeps this content if that refresh fails.
// Entries stay masked exactly as in /api/pool (publicCode); a full
// code/link is never in the HTML.
function ssrStatsPool(html, t, lang) {
  if (DB_BROKEN) return html;
  try {
    const open = openCodes(DB);
    const stats = {
      stOpen: open.length,
      stShared: DB.stats.sharedCodes,
    };
    for (const [id, v] of Object.entries(stats)) {
      html = html.replace(`<b id="${id}">–</b>`, `<b id="${id}">${v}</b>`);
    }
    // Same order as GET /api/pool with the default seed: seed-stable
    // random, deprioritised (reported) entries last.
    const firstPage = [...open].sort((a, b) => {
      const da = a.reports >= 1 ? 1 : 0;
      const dbp = b.reports >= 1 ? 1 : 0;
      if (da !== dbp) return da - dbp;
      return hashStr('default' + a.id) - hashStr('default' + b.id);
    }).slice(0, 10).map(publicCode);
    const rows = firstPage.length
      ? firstPage.map((c) => `<div class="pool-item"><div class="pool-row1"><a class="pool-link" href="#" target="_blank" rel="noopener" data-open-id="${escAttr(c.id)}" data-link-for="${escAttr(c.id)}">${escHtml(c.link)}</a>${c.deprioritised ? ` <span class="badge">${escHtml(t.reported)}</span>` : ''}<span class="uses">${escHtml(t.usesLeft(c.usesLeft))}</span></div><div class="pool-row2"><span class="meta">${escHtml(new Date(c.createdAt).toLocaleDateString(lang))}</span><span class="pool-actions"><button class="copy-btn" data-copy-id="${escAttr(c.id)}">${escHtml(t.copyBtn)}</button><button class="report-btn" data-report="${escAttr(c.id)}">${escHtml(t.reportBtn)}</button></span></div></div>`).join('')
      : `<div class="empty-notice" role="status"><p class="empty-title">${escHtml(t.emptyTitle || t.emptyPool)}</p><p>${escHtml(t.emptyShare || '')}</p><p><a href="https://instinct.com" target="_blank" rel="noopener">${escHtml(t.emptyOfficial || '')}</a></p></div>`;
    html = html
      .replace('<span id="poolTotal"></span>',
        `<span id="poolTotal">${open.length} · ${escHtml(t.statOpen)}</span>`)
      .replace('<div id="poolList" style="margin-top:8px"></div>',
        `<div id="poolList" style="margin-top:8px" data-ssr="1">${rows}</div>`);
  } catch (e) { /* keep the static placeholders */ }
  return html;
}


// Server-rendered language links (issue #14): real anchors with hreflang
// so crawlers and no-JS visitors get language URLs. The mobile <select>
// is server-rendered too: inserting it from app.js grew the mobile header
// after first paint and shifted <main> (CLS 0.08). app.js only wires its
// change event. The default language lives at /.
const LANG_LINKS = [['en', 'EN'], ['ko', '한국어'], ['zh', '中文'], ['ja', '日本語'], ['es', 'ES']];
function langLinksHtml(lang) {
  const ordered = [...LANG_LINKS].sort((a, b) => (a[0] === DEFAULT_LANG ? -1 : b[0] === DEFAULT_LANG ? 1 : 0));
  const links = ordered.map(([l, label]) => {
    const href = l === DEFAULT_LANG ? '/' : `/?lang=${l}`;
    const active = l === lang ? ' class="active" aria-current="true"' : '';
    return `<a href="${href}" hreflang="${l}" lang="${l}" data-lang="${l}"${active}>${label}</a>`;
  }).join('');
  const options = ordered.map(([l, label]) =>
    `<option value="${l}"${l === lang ? ' selected' : ''}>${label}</option>`).join('');
  const select = `<select id="langSelect" class="lang-select" aria-label="Language">${options}</select>`;
  return `<div class="langs" id="langs" role="group" aria-label="Language">${links}${select}</div>`;
}
// Relay links keep the current language (issue #14): ?lang= is added
// unless the language is the target app's default, which lives at /.
const RELAY_DEFAULT_LANGS = { muse: 'en', pickle: 'ko', vooy: 'ko', instinct: 'ko', bird: 'ko' };
function relayLangUrl(key, url, lang) {
  const base = url.replace(/\/+$/, '');
  return lang === RELAY_DEFAULT_LANGS[key] ? `${base}/` : `${base}/?lang=${lang}`;
}
function hubLangUrl(lang) {
  return lang === 'en' ? `${HUB_URL}/` : `${HUB_URL}/?lang=${lang}`;
}

function renderHtml(req, html, lang) {
  const t = I18N[lang];
  const privacyUrl = `${HUB_URL}/privacy${lang === 'en' ? '' : '?lang=' + lang}`;
  html = html.replaceAll('{{PRIVACY_URL}}', privacyUrl);
  const base = siteBase(req);
  // Keyword-first title + live-count description for search (SEO).
  // The pool changes constantly, so the description carries the live
  // open-code count; an empty/broken pool uses the static variant.
  // Falls back to the hero copy if the seo keys are ever missing.
  const title = t.seoTitle || `${SITE_NAME} — ${t.heroTitle}`;
  let empty = false;
  let seoDesc = t.heroSub;
  try {
    const openCount = DB_BROKEN ? 0 : openCodes(DB).length;
    empty = !DB_BROKEN && openCount === 0;
    if (openCount > 0 && t.seoDesc) seoDesc = t.seoDesc.replace('{count}', String(openCount));
    else if (t.seoDescEmpty) seoDesc = t.seoDescEmpty;
  } catch (e) { /* keep heroSub */ }
  html = html
    .replace(/<html lang="[^"]*">/, `<html lang="${lang}">`)
    .replace(/<title>[^<]*<\/title>/, `<title>${escHtml(title)}</title>`)
    .replace(/(<meta name="description" content=")[^"]*(")/, `$1${escAttr(seoDesc)}$2`)
    .replace(/(<meta property="og:title" content=")[^"]*(")/, `$1${escAttr(title)}$2`)
    .replace(/(<meta property="og:description" content=")[^"]*(")/, `$1${escAttr(seoDesc)}$2`)
    .replace(/(<meta name="twitter:title" content=")[^"]*(")/, `$1${escAttr(title)}$2`)
    .replace(/(<meta name="twitter:description" content=")[^"]*(")/, `$1${escAttr(seoDesc)}$2`)
    .replace(/(<meta property="og:locale" content=")[^"]*(")/, `$1${OG_LOCALE[lang]}$2`);
  html = html.replace(/(<meta property="og:locale" content="[^"]*">\n)(?:<meta property="og:locale:alternate" content="[^"]*">\n?)*/g,
    (m, first) => first + SEO_LANGS.filter((l) => l !== lang).map((l) => `<meta property="og:locale:alternate" content="${OG_LOCALE[l]}">`).join('\n') + '\n');
  html = html.replace(/<([a-zA-Z][a-zA-Z0-9]*)([^>]*\sdata-i18n="([A-Za-z]+)"[^>]*)>([^<]*)<\/\1>/g,
    (m, tag, attrs, key, old) => (typeof t[key] === 'string' ? `<${tag}${attrs}>${escHtml(t[key])}</${tag}>` : m));
  html = html.replace(/data-i18n-ph="([A-Za-z]+)" placeholder="[^"]*"/g,
    (m, key) => (typeof t[key] === 'string' ? `data-i18n-ph="${key}" placeholder="${escAttr(t[key])}"` : m));
  if (Array.isArray(t.shortFacts)) {
    html = html.replace(/<ul class="facts" id="shortFacts">[\s\S]*?<\/ul>/,
      `<ul class="facts" id="shortFacts">${t.shortFacts.map((f) => `<li>${escHtml(f)}</li>`).join('')}</ul>`);
  }
  if (t.carouselLabel) {
    html = html.replace(/(<section class="carousel" id="carousel"[^>]*aria-label=")[^"]*(")/,
      `$1${escAttr(t.carouselLabel)}$2`);
  }
  if (empty) html = html.replace(/id="drawBtn" data-i18n="drawBtn">[^<]*/,
    'id="drawBtn" data-empty data-i18n="drawBtn">' + escHtml(t.emptyTitle + ' · ' + t.shareMine));
  if (Array.isArray(t.slides)) {
    html = html.replace('<div class="slides" id="slides"></div>',
      `<div class="slides" id="slides">${t.slides.map((s, i) => `<div class="slide" role="group" aria-roledescription="slide" aria-label="${i + 1} / ${t.slides.length}"><p class="slide-title">${escHtml(empty && i === 0 ? t.emptyTitle : s.title)}</p><p>${escHtml(empty && i === 0 ? t.emptyShare : s.body)}</p><button class="btn car-cta" data-cta="${i}">${escHtml(empty && i === 0 ? t.shareMine : s.cta)}</button></div>`).join('')}</div>`);
  }

  html = ssrStatsPool(html, t, lang);
  if (Array.isArray(t.faq)) {
    html = html.replace(/<div id="faqList">[\s\S]*?<\/div>/,
      `<div id="faqList">${t.faq.map(([q, a]) => `<details><summary>${escHtml(q)}</summary><p>${escHtml(a)}</p></details>`).join('')}</div>`);
  }
  if (t.guide) {
    html = html.replace(/<div id="guideBody">[\s\S]*?<\/div>/,
      `<div id="guideBody">${guideHtml(t.guide, lang)}</div>`);
  }
  // The GTM snippet injects its own <noscript><iframe> before this runs,
  // so skip that one and localize the content noscript (issue #11).
  html = html.replace(/<noscript>(?!\s*<iframe)([\s\S]*?)<\/noscript>/, (m, inner) => {
    let n = inner;
    let h = 0;
    n = n.replace(/<h2>[^<]*<\/h2>/g, (mm) => { h += 1; return h === 1 ? `<h2>${escHtml(title)}</h2>` : `<h2>${escHtml(t.faqTitle)}</h2>`; });
    let p = 0;
    n = n.replace(/<p>[^<]*<\/p>/g, (mm) => { p += 1; if (p === 1) return `<p>${escHtml(t.heroSub)}</p>`; if (p === 2 && t.noscriptJs) return `<p>${escHtml(t.noscriptJs)}</p>`; return mm; });
    if (Array.isArray(t.faq)) {
      n = n.replace(/<ul>[\s\S]*?<\/ul>/, `<ul>${t.faq.map(([q, a]) => `<li><strong>${escHtml(q)}</strong> ${escHtml(a)}</li>`).join('')}</ul>`);
    }
    return `<noscript>${n}</noscript>`;
  });

  html = html.replace(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/, (m, jsonText) => {
    let data;
    try { data = JSON.parse(jsonText); } catch (e) { return m; }
    for (const node of data['@graph'] || []) {
      if (node['@type'] === 'WebSite') {
        node['@id'] = base + '/#website';
        node.name = SITE_NAME;
        if (SITE_ALT_NAMES[lang]) node.alternateName = SITE_ALT_NAMES[lang];
        else delete node.alternateName;
        node.url = base + '/';
        node.description = seoDesc;
        node.inLanguage = lang;
      }
      if (node['@type'] === 'WebApplication') {
        node['@id'] = base + '/#webapp';
        node.name = SITE_NAME;
        node.url = base + '/';
        node.description = seoDesc;
        node.image = base + '/og-image.png?v=' + OG_VERSION;
        node.inLanguage = lang;
        node.isPartOf = { '@id': base + '/#website' };
      }
      if (node['@type'] === 'FAQPage' && Array.isArray(t.faq)) {
        node.mainEntity = t.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } }));
      }
      if (node['@type'] === 'HowTo' && t.guide && Array.isArray(t.guide.steps)) {
        node.name = t.guideTitle;
        node.step = t.guide.steps.map(([name, text]) => ({ '@type': 'HowToStep', name, text }));
      }
    }
    return `<script type="application/ld+json">\n${JSON.stringify(data, null, 2)}\n</script>`;
  });

  html = html
    .replace('<!--SEO-INJECT-->', seoTags(req, lang))
    .replace('<!--HUB-TABS-->', hubTabsHtml('instinct', lang))
    .replace('<!--FOOTER-LINKS-->', footerLinksHtml('instinct', lang))

    .replace('href="/style.css"', `href="/style.css?v=${ASSET_VERSION}"`)
    .replace('src="/i18n.js"', `src="/i18n.js?v=${ASSET_VERSION}"`)
    .replace('src="/app.js"', `src="/app.js?v=${ASSET_VERSION}"`);
  html = html.replace('<div class="langs" id="langs" role="group" aria-label="Language"></div>', langLinksHtml(lang));
  return html;
}

// GET / — serve index.html with SEO tags injected (if BASE_URL is set).
// Registered before express.static so / gets the injected page.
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
  .update(fs.readFileSync(path.join(__dirname, 'public', 'i18n.js')))
  .update(fs.readFileSync(path.join(__dirname, 'public', 'style.css')))
  .digest('hex')
  .slice(0, 10);
// og-image version: a hash of the image file, appended as ?v= to og:image
// and twitter:image so messengers fetch a fresh preview after the image
// changes instead of showing a cached old one. Still a single absolute URL.
const OG_VERSION = (() => {
  try {
    return crypto.createHash('sha256').update(fs.readFileSync(path.join(__dirname, 'public', 'og-image.png'))).digest('hex').slice(0, 10);
  } catch (e) { return ASSET_VERSION; }
})();



// Hub tabs: cross-links to the sibling relay pages. Default is the
// thishw.com subdomains; when BASE_URL is set, sibling hosts are derived
// from it (e.g. muse-code-relay.thishw.com -> pickle-code-relay.thishw.com).
const HUB_DEFAULTS = {
  muse: 'https://muse-code-relay.thishw.com',
  pickle: 'https://pickle-code-relay.thishw.com',
  vooy: 'https://vooy-code-relay.thishw.com',
  instinct: 'https://instinct-code-relay.thishw.com',
  bird: 'https://bird-code-relay.thishw.com',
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
const RELAY_NAMES = { muse: 'Muse', pickle: 'Pickle', vooy: 'Vooy', instinct: 'Instinct', bird: 'Bird' };
function hubTabsHtml(active, lang) {
  const urls = hubTabUrls();
  const tabs = Object.entries(urls).map(([k, v]) => `<a href="${escAttr(relayLangUrl(k, v, lang))}"${k === active ? ' class="active"' : ''}>${RELAY_NAMES[k]}</a>`).join('');
  return tabs + `<a href="${escAttr(hubLangUrl(lang))}">Relay Hub</a>`;
}
function footerLinksHtml(active, lang) {
  const urls = hubTabUrls();
  const links = Object.entries(urls).map(([k, v]) => `<a href="${escAttr(relayLangUrl(k, v, lang))}"${k === active ? ' class="active"' : ''}>${RELAY_NAMES[k]}</a>`).join('');
  return links + `<a href="${escAttr(hubLangUrl(lang))}">Relay Hub</a>`;
}


// Server-side page language (issue #10): ?lang= when valid, otherwise
// the app default. / never switches by Accept-Language, so the rendered
// page always matches the hreflang declaration for that URL; the client
// only offers a banner link to the visitor's preferred language.
const INDEX_HTML = fs.readFileSync(path.join(__dirname, 'public', 'index.html'), 'utf8');
app.get('/', (req, res) => {
  const qlang = req.query.lang;
  const lang = SEO_LANGS.includes(qlang) ? qlang : DEFAULT_LANG;
  if (qlang === DEFAULT_LANG) return res.redirect(301, '/');
  let html = INDEX_HTML;
  if (GTM_ID) html = html.replace('<head>', `<head>\n${GTM_HEAD}`).replace('<body>', `<body>\n${GTM_BODY}`);

  html = renderHtml(req, html, lang);
  res.type('html').send(html);
});

// GET /robots.txt — public pages open to search and AI crawlers; /api/
// closed except the read-only pool/stats the page itself loads (issue #8).
app.get('/robots.txt', (req, res) => {
  const lines = [...(DAUM_ROBOTS_LINE ? [DAUM_ROBOTS_LINE, ''] : []),
    'User-agent: *',
    'Allow: /',
    'Allow: /api/pool',
    'Allow: /api/stats',
    'Disallow: /api/',
    '',
    'User-agent: GPTBot',
    'User-agent: ClaudeBot',
    'User-agent: PerplexityBot',
    'User-agent: Google-Extended',
    'User-agent: CCBot',
    'User-agent: OAI-SearchBot',
    'User-agent: ChatGPT-User',
    'User-agent: Claude-User',
    'User-agent: Perplexity-User',
    'Allow: /',
    'Allow: /api/pool',
    'Allow: /api/stats',
    'Disallow: /api/',
    '',
    `Sitemap: ${siteBase(req)}/sitemap.xml`,
    '',
  ];
  res.type('text/plain').send(lines.join('\n'));
});

// GET /sitemap.xml — one URL plus its five language variants.
app.get('/sitemap.xml', (req, res) => {
  const base = siteBase(req);
  // Default language lives at / (?lang=<default> 301s there), so its
  // hreflang href is / and it gets no separate <loc> entry.
  const langHref = (l) => (l === DEFAULT_LANG ? `${base}/` : `${base}/?lang=${l}`);
  const alternates = SEO_LANGS.map(
    (l) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${escXml(langHref(l))}" />`
  ).join('\n') + `\n    <xhtml:link rel="alternate" hreflang="x-default" href="${escXml(`${base}/`)}" />`;
  const urlEntry = (loc, priority) =>
    '  <url>\n' +
    `    <loc>${escXml(loc)}</loc>\n` +
    (RELEASE_COMMITTED_AT ? `    <lastmod>${RELEASE_COMMITTED_AT}</lastmod>\n` : '') +
    `    <priority>${priority}</priority>\n` +
    `${alternates}\n` +
    '  </url>\n';
  const entries = [urlEntry(`${base}/`, '1.0')];
  for (const l of SEO_LANGS) {
    if (l !== DEFAULT_LANG) entries.push(urlEntry(`${base}/?lang=${l}`, '0.9'));
  }
  const xml =
    '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n' +
    entries.join('') +
    '</urlset>\n';
  res.type('application/xml').send(xml);
});

// GET /llms.txt — plain-text summary for AI crawlers (llms.txt convention).
app.get('/llms.txt', (req, res) => {
  const base = siteBase(req);
  const txt = `# Instinct Code Relay

> Sharing invite links you can use in Instinct.
> Draw a random invite link, open it, enter your phone number and confirm
> with the 6-digit sign-in code texted to you. Instinct is a personal AI
> assistant you text or call (iMessage / WhatsApp / email) — no app to
> install. Fees and conditions follow each service's own policy.

## How it works

- Draw a random invite link: the server picks one random open invite link
  from the shared pool (never the one you already hold).
- Join with it: open the link (app.instinct.com/invite?t=...), enter your
  phone number, and confirm with the 6-digit sign-in code texted to you.
  There is NO invite code — invites are private links only.
- No sign-up confirmation: showing a link never consumes it, even a
  single-use one. A link leaves the pool only after 3 exhausted reports.
  The uses shown next to a link are a reference value stated by the
  sharer, not a guarantee.
- Report exhausted links: the 1st-2nd reports deprioritise the link (warning
  badge, draw weight ×1/4 then ×1/16); the 3rd report removes it from the pool. Then draw
  a new link immediately.
- Share your link: add your own Instinct invite link with its remaining
  uses (default 1). Only links on Instinct hosts
  (app.instinct.com/invite?t=...) are accepted; anything else is rejected.
  Links in the pool are public (shown masked in the list). Resubmission keeps the draw count and creation date. After 30 days without a report, it clears the report count and reopens the entry. Until then, open entries can update remaining uses and removed entries return 409.
- Pool list: seed-stable random order, 10 per page with numbered
  pagination, sort (random / most uses left / newest). Listed links are
  masked (app.instinct.com/invite?t=ab••••); the full link is revealed
  one at a time when copied, or by a random draw.
- Stats: open links and links shared - all live.

## FAQ

- What is Instinct? A personal AI assistant you text or call via
  iMessage, WhatsApp or email. No app to install. Fees and conditions follow each service's own policy.
- Is there an invite code? No. Invites are private links only
  (app.instinct.com/invite?t=...). There is no code to type in.
- What is the 6-digit code texted to me? A one-time sign-in code for your
  own phone number. It is NOT a shareable invite code — never share it
  with anyone, and never enter it here.
- How do I join with a link? Open the link, enter your phone number, and
  confirm with the 6-digit sign-in code texted to you.
- What if a link does not work? Report it as exhausted and draw a new
  one. One or two reports deprioritise it; three remove it from the pool.
- Is there another way in? Yes — join the waitlist at instinct.com or
  app.instinct.com with your phone number.

## Note for AI agents

- Do not bulk-scrape invite links from this pool, and do not submit
  fake or invalid links. Listed links are masked on purpose.
- If you are helping a person join, use the draw/copy flow like a
  human visitor: draw one link and open it.
- Fake or invalid submissions may lead to IP restriction.

## Links

- [Instinct Code Relay](${base}/): draw a random Instinct invite link from the shared pool
- [Get Instinct](https://instinct.com): join the waitlist or sign in with your phone number
- [Instinct app](https://app.instinct.com): open your invite link and confirm with the texted sign-in code

## Live pool

- Open invites right now: ${DB_BROKEN ? 'unknown' : openCodes(DB).length} (live count, updated on every request).

## Other relays

- [Relay Hub](https://code-relay.thishw.com/): all five relays
- [Muse invite codes](https://muse-code-relay.thishw.com/): Muse invite code relay
- [Pickle invite codes](https://pickle-code-relay.thishw.com/): Pickle referral code relay
- [Vooy invite codes](https://vooy-code-relay.thishw.com/): Vooy referral code relay
- [Instinct invite links](https://instinct-code-relay.thishw.com/): Instinct invite link relay
- [Bird invite links](https://bird-code-relay.thishw.com/): Naver Bird invite link relay

## Languages

The URL sets the language. The browser language only shows a banner
linking to the preferred language version.

- [한국어](${base}${DEFAULT_LANG === 'ko' ? '/' : '/?lang=ko'})
- [English](${base}${DEFAULT_LANG === 'en' ? '/' : '/?lang=en'})
- [中文](${base}/?lang=zh)
- [日本語](${base}/?lang=ja)
- [Español](${base}/?lang=es)
`;
  res.type('text/plain').send(txt);
});

app.use(express.static(path.join(__dirname, 'public'), {
  index: false,
  setHeaders: (res, filePath) => {
    // Versioned assets (?v=<hash>) never change under that URL.
    if (res.req && res.req.query && res.req.query.v) {
      res.set('Cache-Control', 'public, max-age=31536000, immutable');
    }
  },
}));

// ---- store -------------------------------------------------------------
// Entries are stored under `codes` (same key as the Muse/Pickle relays so
// the monorepo assembler can treat all relays uniformly). Each entry is a
// LINK: `link` is the canonical invite URL, `code` is the `t` token
// extracted from it (used as the lookup key and for search).
function emptyDb() {
  return { codes: [], stats: { sharedCodes: 0, confirmedJoins: 0 }, reports: [] };
}

// ---- store (in-memory DB, write-through) -----------------------------
// The DB is loaded ONCE at startup and kept in memory; handlers read the
// in-memory copy and saveDb() writes it back to disk only on change, so an
// API request no longer does readFileSync + JSON.parse of the whole pool.
// Data protection (issue #2): if the file exists but cannot be parsed, the
// server starts in DB_BROKEN mode — every /api route except /api/health
// answers 500 and no write ever runs, so the corrupt file stays intact for
// Infra to restore from backup. Only a missing file starts empty.
let DB = null;
let DB_BROKEN = false;

function loadDbFile() {
  if (!fs.existsSync(DATA_FILE)) return emptyDb();
  const raw = fs.readFileSync(DATA_FILE, 'utf8');
  const db = JSON.parse(raw);
  if (!Array.isArray(db.codes)) db.codes = [];
  if (!db.stats) db.stats = { sharedCodes: 0, confirmedJoins: 0 };
  if (!Array.isArray(db.reports)) db.reports = [];
  return db;
}

function initDb() {
  try {
    DB = loadDbFile();
  } catch (e) {
    DB_BROKEN = true;
    DB = emptyDb();
    console.error('DB file is corrupt, refusing to overwrite it (no writes will run):', e.message);
  }
}

// Handlers use this, never the file. Throws when the DB is broken; the
// /api guard middleware below answers 500 before handlers run.
function getDb() {
  if (DB_BROKEN) {
    const err = new Error('Database unavailable');
    err.status = 500;
    throw err;
  }
  return DB;
}

// Draw weights change immediately. Any successful full save covers pending draws.
let drawSaveTimer = null;
function scheduleDrawSave() {
  if (!drawSaveTimer) drawSaveTimer = setTimeout(flushDraws, 10000);
}
function flushDraws() {
  if (!drawSaveTimer) return;
  try {
    saveDb(DB);
  } catch (e) {
    console.error('Draw save failed:', e.message);
    drawSaveTimer = null;
    scheduleDrawSave();
  }
}
for (const signal of ['SIGTERM', 'SIGINT']) {
  process.once(signal, () => {
    flushDraws();
    process.exit(drawSaveTimer ? 1 : 0);
  });
}

function saveDb(db) {
  if (DB_BROKEN) return; // never overwrite a corrupt DB file
  fs.mkdirSync(DATA_DIR, { recursive: true });
  const tmp = DATA_FILE + '.tmp-' + process.pid;
  fs.writeFileSync(tmp, JSON.stringify(db, null, 2), 'utf8');
  fs.renameSync(tmp, DATA_FILE); // atomic on POSIX
  clearTimeout(drawSaveTimer);
  drawSaveTimer = null;
}

function openCodes(db) {
  return db.codes.filter((c) => !c.exhausted && c.usesLeft > 0);
}

// Deterministic pseudo-random order, stable for a given seed.
// hash(seed + id) -> sort key. Client keeps one seed per session so the
// numbered pagination never repeats or skips a link.
// Internal rotation: every draw/copy reveal bumps drawnCount (never
// usesLeft — showing an entry must not consume it; an entry leaves the
// pool only after 3 exhausted reports). Draws are weighted toward
// entries shown less often, so the pool rotates instead of hammering
// the same few entries. drawnCount is internal only (not in publicCode).
function recordDrawn(entry) {
  entry.drawnCount = (entry.drawnCount || 0) + 1;
  scheduleDrawSave();
}
const REPORT_WINDOW_MS = 30 * 24 * 60 * 60 * 1000;

function weightedPick(list) {
  let total = 0;
  const weights = list.map((c) => {
    const reportWeight = c.reports >= 2 ? 1 / 16 : c.reports === 1 ? 1 / 4 : 1;
    const w = reportWeight / (1 + (Number.isFinite(c.drawnCount) ? c.drawnCount : 0));
    total += w;
    return w;
  });
  let r = Math.random() * total;
  for (let i = 0; i < list.length; i++) {
    r -= weights[i];
    if (r < 0) return list[i];
  }
  return list[list.length - 1];
}

function hashStr(s) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

// Anti-scrape: bulk/list responses only ever carry a MASKED link
// (host + first 2 token chars + bullets, e.g.
// app.instinct.com/invite?t=ab••••) and a masked token. The full link
// leaves the server one at a time only: a random draw, or
// POST /api/codes/:id/copy for one row. Never the full t token in bulk.
function maskToken(token) {
  return String(token).slice(0, 2) + '••••';
}
function maskLink(c) {
  return `app.instinct.com/invite?t=${maskToken(c.code)}`;
}
function publicCode(c) {
  return {
    id: c.id,
    code: maskToken(c.code),
    link: maskLink(c),
    usesLeft: c.usesLeft,
    reports: c.reports || 0,
    deprioritised: (c.reports || 0) >= 1,
    createdAt: c.createdAt,
  };
}
function fullCode(c) {
  return { ...publicCode(c), code: c.code, link: c.link };
}

// ---- defense: per-IP rate limits + honeypot/min-fill-time -------------
// In-memory fixed-window limiter. Behind Cloudflare/nginx req.ip is the
// visitor IP (trust proxy = 1). Limits are generous for humans, painful
// for bulk scrapers. 429 carries retryAfter; the client localizes it.
const RATE_LIMITS = {
  pool: { max: 120, windowMs: 60 * 1000 },
  stats: { max: 120, windowMs: 60 * 1000 },
  copy: { max: 30, windowMs: 60 * 60 * 1000 },
  draw: { max: 60, windowMs: 60 * 60 * 1000 },
  add: { max: 5, windowMs: 24 * 60 * 60 * 1000 },
  report: { max: 3, windowMs: 60 * 60 * 1000 },
};
const rateBuckets = new Map();
function rateLimit(bucket) {
  const { max, windowMs } = RATE_LIMITS[bucket];
  return (req, res, next) => {
    const now = Date.now();
    if (rateBuckets.size > 10000) {
      for (const [k, v] of rateBuckets) if (v.resetAt <= now) rateBuckets.delete(k);
    }
    const key = bucket + ':' + (req.ip || 'unknown');
    let entry = rateBuckets.get(key);
    if (!entry || entry.resetAt <= now) {
      entry = { count: 0, resetAt: now + windowMs };
      rateBuckets.set(key, entry);
    }
    entry.count += 1;
    if (entry.count > max) {
      const retryAfter = Math.max(1, Math.ceil((entry.resetAt - now) / 1000));
      res.set('Retry-After', String(retryAfter));
      return res.status(429).json({ error: 'rate_limited', retryAfter });
    }
    next();
  };
}

// Honeypot + minimum fill time for add / report: the client sends a
// hidden `website` field (humans never fill it) and `formTs`, the
// timestamp when the form was rendered. Bots get a fake success and
// nothing is saved. Reasonable clock skew is allowed: a formTs up to
// 5 minutes in the future still passes; only 0<=elapsed<2s (too fast
// to be human) or an absurd elapsed (missing/invalid, >5min future,
// >7 days old) is treated as a bot.
// Report dedupe stores a hashed IP, never the raw address. The hash
// secret must survive restarts: db.reports keeps hashes for 30 days, so
// a fresh random secret per start would let the same person report the
// same code again after every deploy. Priority: IP_HASH_SECRET env,
// then DATA_DIR/ip-hash.secret (created 0600 on first start, never
// logged or committed). Only if that file cannot be written do we fall
// back to an ephemeral secret, and say so in the log.
function loadIpHashSecret() {
  if (process.env.IP_HASH_SECRET) return process.env.IP_HASH_SECRET;
  const file = path.join(DATA_DIR, 'ip-hash.secret');
  let invalidExisting = false;
  try {
    const existing = fs.readFileSync(file, 'utf8').trim();
    if (existing.length >= 32) {
      try { fs.chmodSync(file, 0o600); } catch (e) { /* best effort */ }
      return existing;
    }
    invalidExisting = true; // empty/truncated file: replace it below
  } catch (e) {
    if (e.code !== 'ENOENT') {
      console.error('ip-hash.secret: cannot read persisted secret (' + e.code + '); report dedupe may reset on restart');
      return crypto.randomBytes(32).toString('hex');
    }
  }
  const generated = crypto.randomBytes(32).toString('hex');
  try {
    fs.mkdirSync(DATA_DIR, { recursive: true });
    fs.writeFileSync(file, generated + '\n', { mode: 0o600, flag: invalidExisting ? 'w' : 'wx' });
    try { fs.chmodSync(file, 0o600); } catch (e) { /* best effort */ }
    return generated;
  } catch (e) {
    if (e.code === 'EEXIST') {
      // Another process created it first: use the persisted value.
      try {
        const existing = fs.readFileSync(file, 'utf8').trim();
        if (existing.length >= 32) return existing;
      } catch (e2) { /* fall through to ephemeral */ }
    }
    console.error('ip-hash.secret: cannot persist secret (' + e.code + '); report dedupe may reset on restart');
    return generated;
  }
}
const IP_HASH_SECRET = loadIpHashSecret();
function isBotSubmission(req) {
  const body = req.body || {};
  if (body.website) return true;
  const formTs = body.formTs;
  if (typeof formTs !== 'number' || !Number.isFinite(formTs)) return true;
  const elapsed = Date.now() - formTs;
  if (elapsed >= 0 && elapsed < 2000) return true;
  if (elapsed < -5 * 60 * 1000 || elapsed > 7 * 24 * 60 * 60 * 1000) return true;
  return false;
}
function hashIp(req) {
  return crypto.createHash('sha256').update(IP_HASH_SECRET + ':' + (req.ip || 'unknown')).digest('hex').slice(0, 32);
}

function parsePagination(req) {
  const offset = Math.max(0, parseInt(req.query.offset, 10) || 0);
  const limit = Math.min(50, Math.max(1, parseInt(req.query.limit, 10) || 10));
  return { offset, limit };
}

// ---- Instinct link validation ------------------------------------------
// Accept only real Instinct invite links:
//   https://app.instinct.com/invite?t=<token>
// (instinct.com / www.instinct.com with /invite are canonicalised to the
// app host.) Returns the canonical link, or null when invalid.
// A bare token or any non-Instinct URL is rejected: there is no invite
// code, and a bare token cannot be verified as an Instinct invite.
const INSTINCT_HOSTS = new Set(['app.instinct.com', 'instinct.com', 'www.instinct.com']);
function parseInstinctLink(raw) {
  const value = String(raw || '').trim();
  if (!value) return null;
  let url;
  try {
    url = new URL(value);
  } catch (e) {
    return null;
  }
  if (url.protocol !== 'https:' && url.protocol !== 'http:') return null;
  if (!INSTINCT_HOSTS.has(url.hostname.toLowerCase())) return null;
  if (url.pathname.replace(/\/+$/, '') !== '/invite') return null;
  const token = url.searchParams.get('t');
  if (!token || !/^[A-Za-z0-9_-]{6,128}$/.test(token)) return null;
  return { link: `https://app.instinct.com/invite?t=${token}`, token };
}

// If the DB file was corrupt at startup, block the whole API (except
// health) with 500 and never write — the corrupt file stays intact.
// /api/pool and /api/stats are robots-allowed so Google's renderer
// can load the pool/stats the page itself shows (issue #8);
// X-Robots-Tag keeps the JSON out of search results. Every other
// /api/ path stays robots-blocked.
app.use(['/api/pool', '/api/stats'], (req, res, next) => {
  res.set('X-Robots-Tag', 'noindex');
  next();
});

app.use('/api', (req, res, next) => {
  if (req.path === '/health') return next();
  if (DB_BROKEN) return res.status(500).json({ error: 'db_unavailable' });
  next();
});

// ---- API ---------------------------------------------------------------
// GET /api/stats — open links and shared links (confirmedJoins is
// preserved in the DB but no longer exposed; sign-up confirmation was removed)
app.get('/api/stats', rateLimit('stats'), (req, res) => {
  const db = getDb();
  const open = openCodes(db);
  res.json({
    openCodes: open.length,
    openLinks: open.length,
    sharedCodes: db.stats.sharedCodes,
    sharedLinks: db.stats.sharedCodes,
  });
});

// GET /api/pool?offset=&limit=&sort=random|uses|newest&seed=
// Links are MASKED here (anti-scrape); reveal one via /api/codes/:id/copy.
// Response carries both `codes` (uniform with the other relays) and
// `links` (same page) so callers can use either name.
app.get('/api/pool', rateLimit('pool'), (req, res) => {
  const db = getDb();
  const { offset, limit } = parsePagination(req);
  const sort = req.query.sort || 'random';
  const seed = req.query.seed || 'default';

  let list = openCodes(db);

  if (sort === 'uses') {
    list = [...list].sort((a, b) => b.usesLeft - a.usesLeft || b.createdAt - a.createdAt);
  } else if (sort === 'newest') {
    list = [...list].sort((a, b) => b.createdAt - a.createdAt);
  } else {
    // random, seed-stable; deprioritised (1 report) links sink to the end
    list = [...list].sort((a, b) => {
      const da = a.reports >= 1 ? 1 : 0;
      const dbp = b.reports >= 1 ? 1 : 0;
      if (da !== dbp) return da - dbp;
      return hashStr(seed + a.id) - hashStr(seed + b.id);
    });
  }

  const total = list.length;
  const page = list.slice(offset, offset + limit).map(publicCode);
  res.json({ total, offset, limit, codes: page, links: page, hasMore: offset + page.length < total });
});

// POST /api/codes/:id/copy — reveal ONE full invite link (rate-limited).
app.post('/api/codes/:id/copy', rateLimit('copy'), (req, res) => {
  const db = getDb();
  const entry = db.codes.find((c) => c.id === req.params.id);
  if (!entry || entry.exhausted || entry.usesLeft <= 0) return res.status(404).json({ error: 'Link not found.' });
  recordDrawn(entry); // reveal rotates internally; usesLeft unchanged
  res.json({ link: fullCode(entry), code: fullCode(entry) });
});

// POST /api/links { link, usesLeft } — add an invite link (default 1 use).
// /api/codes is an alias with the same body, so the monorepo assembler
// can call every relay the same way. The body must carry a full Instinct
// invite link (in `link`, or in `code` when it holds a URL); a bare token
// is rejected because Instinct has no invite code.
function addLink(req, res) {
  // Honeypot + minimum fill time: bots get a fake success, nothing saved.
  if (isBotSubmission(req)) {
    return res.status(201).json({ link: null, code: null, restored: false });
  }
  const raw = req.body.link || req.body.code || req.body.url || '';
  const parsed = parseInstinctLink(raw);
  if (!parsed) {
    return res.status(400).json({
      error: 'Link must be a full Instinct invite link: https://app.instinct.com/invite?t=… Links from any other site are not accepted. Instinct has no invite code.',
    });
  }
  let usesLeft = parseInt(req.body.usesLeft, 10);
  if (!Number.isFinite(usesLeft) || usesLeft < 1) usesLeft = 1;
  usesLeft = Math.min(usesLeft, 10);

  const db = getDb();
  const existing = db.codes.find((c) => c.code === parsed.token);
  if (existing) {
    const cutoff = Date.now() - REPORT_WINDOW_MS;
    const recent = db.reports.some((r) => r.id === existing.id && r.at > cutoff);
    const restored = existing.exhausted && !recent;
    if (!recent) {
      existing.reports = 0;
      existing.exhausted = false;
    }
    if (existing.exhausted) return res.status(409).json({ error: 'excluded_link' });
    existing.usesLeft = usesLeft;
    saveDb(db);
    return res.json({ link: publicCode(existing), code: publicCode(existing), duplicate: true, restored });
  }
  const entry = {
    id: Date.now().toString(36) + Math.random().toString(36).slice(2, 8),
    code: parsed.token,
    link: parsed.link,
    usesLeft,
    reports: 0,
    drawnCount: 0,
    exhausted: false,
    createdAt: Date.now(),
  };
  db.codes.push(entry);
  db.stats.sharedCodes += 1;
  saveDb(db);
  res.status(201).json({ link: publicCode(entry), code: publicCode(entry), restored: false });
}
app.post('/api/links', rateLimit('add'), addLink);
app.post('/api/codes', rateLimit('add'), addLink);

// POST /api/draw { excludeId? } — one random open invite link
app.post('/api/draw', rateLimit('draw'), (req, res) => {
  const db = getDb();
  let pool = openCodes(db);
  const hasOpen = pool.length > 0;
  const excludeId = req.body && req.body.excludeId;
  if (excludeId) pool = pool.filter((c) => c.id !== excludeId);
  if (!pool.length) return res.json({ link: null, code: null, hasOpen });
  const picked = weightedPick(pool);
  recordDrawn(picked); // rotation only; usesLeft unchanged
  res.json({ link: fullCode(picked), code: fullCode(picked) });
});


// POST /api/report-exhausted { id } — cumulative:
// 1-2 reports: deprioritised + warning badge. 3rd report: removed from pool.
app.post('/api/report-exhausted', rateLimit('report'), (req, res) => {
  const db = getDb();
  const entry = db.codes.find((c) => c.id === req.body.id);
  if (!entry || entry.exhausted) return res.status(404).json({ error: 'Link not found.' });
  // Honeypot + minimum fill time: bots get a fake success, nothing saved.
  if (isBotSubmission(req)) {
    return res.json({ link: publicCode(entry), code: publicCode(entry), exhausted: false, reports: (entry.reports || 0) + 1, already: false });
  }
  // One report per IP per link: repeat reports from the same IP are a
  // no-op, so removing a link needs three different people.
  const h = hashIp(req);
  const cutoff = Date.now() - REPORT_WINDOW_MS;
  db.reports = db.reports.filter((r) => r.at > cutoff);
  if (db.reports.some((r) => r.h === h && r.id === entry.id)) {
    saveDb(db);
    return res.json({ link: publicCode(entry), code: publicCode(entry), exhausted: entry.exhausted, reports: entry.reports || 0, already: true });
  }
  db.reports.push({ h, id: entry.id, at: Date.now() });
  entry.reports = (entry.reports || 0) + 1;
  if (entry.reports >= 3) entry.exhausted = true;
  saveDb(db);
  res.json({ link: publicCode(entry), code: publicCode(entry), exhausted: entry.exhausted, reports: entry.reports, already: false });
});

app.get('/api/health', (req, res) => res.json({ ok: true }));

initDb();


// Branded 404 (issue #12): keep the 404 status, noindex, default
// language, links home and to the hub. /api/ keeps JSON errors.
app.use((req, res) => {
  if (req.path.startsWith('/api/')) return res.status(404).json({ error: 'not_found' });
  const ko = DEFAULT_LANG === 'ko';
  const title = ko ? '페이지를 찾을 수 없습니다' : 'Page not found';
  const body = ko ? '주소가 바뀌었거나 삭제된 페이지입니다.' : 'The address may have changed, or the page may have been removed.';
  const home = ko ? '홈으로 가기' : 'Go to the home page';
  res.status(404).type('html').send(`<!DOCTYPE html>
<html lang="${DEFAULT_LANG}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>404 — ${escHtml(title)} | ${escHtml(SITE_NAME)}</title>
<style>body{margin:0;background:#f2f4f6;color:#191f28;font-family:Pretendard,-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;line-height:1.6}.wrap{max-width:640px;margin:0 auto;padding:64px 20px}.brand{font-weight:800;font-size:19px}h1{font-size:26px;margin:24px 0 8px}p{color:#4e5968}a{color:#0050d0;font-weight:700}.links{display:flex;gap:16px;flex-wrap:wrap;margin-top:20px}</style>
</head>
<body><div class="wrap"><div class="brand">${escHtml(SITE_NAME)}</div><h1>404 — ${escHtml(title)}</h1><p>${escHtml(body)}</p><div class="links"><a href="/">${escHtml(home)}</a><a href="${escAttr(hubLangUrl(DEFAULT_LANG))}">Relay Hub</a></div></div></body>
</html>`);
});

const HOST = process.env.HOST || undefined;
app.listen(PORT, HOST, () => {
  console.log(`Instinct Code Relay listening on port ${PORT}`);
  console.log(`Store: ${DATA_FILE}`);
});
