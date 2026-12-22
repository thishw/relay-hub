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
app.set('trust proxy', 1); // behind Cloudflare/nginx, consistent with relay apps
const PORT = process.env.PORT || 3004;
const BASE_URL = (process.env.BASE_URL || '').trim().replace(/\/+$/, '');
const VALID_BASE_URL = /^https?:\/\/\S+$/.test(BASE_URL) ? BASE_URL : '';
const SEO_LANGS = ['ko', 'en', 'zh', 'ja', 'es'];

// ---- language-aware server rendering (SEO/GEO) ------------------------
// Translations are shared with the browser: public/i18n.js is the single
// source (Node require here, <script> tag in the page).
const I18N = require('./public/i18n.js');
const DEFAULT_LANG = 'en';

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

const SITE_NAME = 'Relay Hub';
// Search-name variants for the WebSite JSON-LD alternateName (issue #9):
// the Korean search term on ko pages, the English one on en pages.
const SITE_ALT_NAMES = { ko: ['초대코드 공유 허브', '뮤즈·피클·부이·인스팅트 초대코드'], en: 'Invite Code Sharing Hub' };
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

function siteBase(req) {
  if (VALID_BASE_URL) return VALID_BASE_URL;
  return `${req.protocol}://${req.get('host')}`;
}

const HUB_DEFAULTS = {
  muse: 'https://muse-code-relay.thishw.com',
  pickle: 'https://pickle-code-relay.thishw.com',
  vooy: 'https://vooy-code-relay.thishw.com',
  instinct: 'https://instinct-code-relay.thishw.com',
  bird: 'https://bird-code-relay.thishw.com',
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


function pageUrl(route, lang) {
  return lang === DEFAULT_LANG ? route : `${route}?lang=${lang}`;
}

function seoTags(req, lang, route = '/') {
  const base = siteBase(req);
  const langHref = (l) => base + pageUrl(route, l);
  const canonical = langHref(lang);
  const tags = [
    `<link rel="canonical" href="${escAttr(canonical)}">`,
    `<meta property="og:url" content="${escAttr(canonical)}">`,
    `<meta property="og:image" content="${escAttr(base + '/og-image.png?v=' + OG_VERSION)}">`,
    `<meta name="twitter:image" content="${escAttr(base + '/og-image.png?v=' + OG_VERSION)}">`,
  ];
  for (const l of SEO_LANGS) {
    tags.push(`<link rel="alternate" hreflang="${l}" href="${escAttr(langHref(l))}">`);
  }
  tags.push(`<link rel="alternate" hreflang="x-default" href="${escAttr(base + route)}">`);
  for (const [name, value] of Object.entries(VERIFICATION)) {
    tags.push(`<meta name="${escAttr(name)}" content="${escAttr(value)}">`);
  }
  return tags.join('\n');
}


// Server-rendered language links (issue #14): real anchors with hreflang
// so crawlers and no-JS visitors get language URLs. The mobile <select>
// is server-rendered too: inserting it from app.js grew the mobile header
// after first paint and shifted <main> (CLS 0.08). app.js only wires its
// change event. The default language lives at /.
const LANG_LINKS = [['en', 'EN'], ['ko', '한국어'], ['zh', '中文'], ['ja', '日本語'], ['es', 'ES']];
function langLinksHtml(lang, route = '/') {
  const ordered = [...LANG_LINKS].sort((a, b) => (a[0] === DEFAULT_LANG ? -1 : b[0] === DEFAULT_LANG ? 1 : 0));
  const links = ordered.map(([l, label]) => {
    const href = pageUrl(route, l);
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
  const privacyUrl = pageUrl('/privacy', lang);
  html = html.replaceAll('{{PRIVACY_URL}}', privacyUrl);
  const base = siteBase(req);
  // Keyword-first title + keyword-rich description for search (SEO);
  // falls back to the hero copy if the seo keys are ever missing.
  const title = t.seoTitle || `${SITE_NAME} — ${t.heroTitle}`;
  const seoDesc = t.seoDesc || t.heroSub;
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

  if (Array.isArray(t.faq)) {
    html = html.replace(/<div id="faqList">[\s\S]*?<\/div>/,
      `<div id="faqList">${t.faq.map(([q, a]) => `<details><summary>${escHtml(q)}</summary><p>${escHtml(a)}</p></details>`).join('')}</div>`);
  }
  // The GTM snippet injects its own <noscript><iframe> before this runs,
  // so skip that one and localize the content noscript (issue #11).
  html = html.replace(/<noscript>(?!\s*<iframe)([\s\S]*?)<\/noscript>/, (m, inner) => {
    let n = inner;
    n = n.replace(/<h2>[^<]*<\/h2>/, `<h2>${escHtml(title)}</h2>`);
    let p = 0;
    n = n.replace(/<p>[^<]*<\/p>/g, (mm) => { p += 1; return p === 1 ? `<p>${escHtml(t.heroSub)}</p>` : mm; });
    if (Array.isArray(t.cards)) {
      const urls = relayUrls();
      n = n.replace(/<ul>[\s\S]*?<\/ul>/, `<ul>${t.cards.map(([name, key, kind, desc]) => `<li><a href="${escAttr(relayLangUrl(key, urls[key] || '', lang))}">${escHtml(name)}</a> — ${escHtml(desc)}</li>`).join('')}</ul>`);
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
      if (node['@type'] === 'HowTo' && Array.isArray(t.slides)) {
        node.name = t.heroTitle;
        node.step = t.slides.map((s) => ({ '@type': 'HowToStep', name: s.title, text: s.body }));
      }
    }
    return `<script type="application/ld+json">\n${JSON.stringify(data, null, 2)}\n</script>`;
  });
  if (html.includes('id="cards"') && Array.isArray(t.cards)) {
    const urls = relayUrls();
    html = html.replace(/<section class="grid" id="cards"><\/section>/,
      `<section class="grid" id="cards">${t.cards.map(([name, key, kind, desc]) => `<article class="card relay-card"><h2>${escHtml(name)}</h2><p class="kind">${escHtml(kind)}</p><p>${escHtml(desc)}</p><a class="btn" href="${escAttr(relayLangUrl(key, urls[key] || '', lang))}">${escHtml(t.goBtn)}</a></article>`).join('')}</section>`);
  }

  html = html
    .replace('<!--SEO-INJECT-->', seoTags(req, lang))

    .replace('href="/style.css"', `href="/style.css?v=${ASSET_VERSION}"`)
    .replace('src="/i18n.js"', `src="/i18n.js?v=${ASSET_VERSION}"`)
    .replace('src="/app.js"', `src="/app.js?v=${ASSET_VERSION}"`);
  html = html.replace('<div class="langs" id="langs" role="group" aria-label="Language"></div>', langLinksHtml(lang));
  // Topbar/footer relay links keep the current language (issue #14).
  const urls = relayUrls();
  for (const [k, v] of Object.entries(urls)) {
    html = html.split(`href="${v}/"`).join(`href="${relayLangUrl(k, v, lang)}"`);
  }
  html = html.split(`href="${HUB_URL}/"`).join(`href="${hubLangUrl(lang)}"`);
  return html;
}


// Server-side page language (issue #10): ?lang= when valid, otherwise
// the app default. / never switches by Accept-Language, so the rendered
// page always matches the hreflang declaration for that URL; the client
// only offers a banner link to the visitor's preferred language.
app.get('/', (req, res) => {
  const qlang = req.query.lang;
  const lang = SEO_LANGS.includes(qlang) ? qlang : DEFAULT_LANG;
  if (qlang === DEFAULT_LANG) return res.redirect(301, '/');
  let html = fs.readFileSync(path.join(__dirname, 'public', 'index.html'), 'utf8');
  if (GTM_ID) html = html.replace('<head>', `<head>\n${GTM_HEAD}`).replace('<body>', `<body>\n${GTM_BODY}`);
  const urls = relayUrls();
  for (const [k, v] of Object.entries(urls)) html = html.split(`{{${k.toUpperCase()}_URL}}`).join(escAttr(v));

  html = renderHtml(req, html, lang);
  res.type('html').send(html);
});

const PRIVACY = require('./privacy');
app.get('/privacy', (req, res) => {
  const lang = SEO_LANGS.includes(req.query.lang) ? req.query.lang : DEFAULT_LANG;
  if (req.query.lang === DEFAULT_LANG) return res.redirect(301, '/privacy');
  const t = PRIVACY[lang];
  const title = I18N[lang].privacy;
  const home = pageUrl('/', lang);
  res.type('html').send(`<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title} · Relay Hub</title>
<meta name="description" content="${escAttr(t.scope)}">
${seoTags(req, lang, '/privacy')}
<link rel="icon" href="/favicon.ico">
<link rel="stylesheet" href="/style.css?v=${ASSET_VERSION}">
${GTM_ID ? GTM_HEAD : ''}
</head>
<body>
${GTM_ID ? GTM_BODY : ''}
<div class="wrap">
  <header class="top"><a class="logo" href="${home}">Relay Hub</a>${langLinksHtml(lang, '/privacy')}</header>
  <main>
    <section class="card hero"><h1>${title}</h1><p>${t.scope}</p><small>${t.date}</small></section>
    <section class="card"><h2>${t.publicTitle}</h2><p>${t.invites}</p></section>
    <section class="card"><h2>${t.ipTitle}</h2><p>${t.ip}</p><p>${t.reports}</p></section>
    <section class="card">
      <h2>${t.browserTitle}</h2><p>${t.browser}</p><p>${t.google}</p>
      <a href="https://tools.google.com/dlpage/gaoptout?hl=${lang}">${t.optout}</a>
      <p>${t.external}</p>
    </section>
    <section class="card" id="removal">
      <h2>${t.contact}</h2><p>${t.request}</p>
      <a href="https://t.me/hw_insight">${t.channel}</a>
    </section>
  </main>
</div>
<footer class="site-footer"><div class="footer-inner"><a href="${home}">Relay Hub</a></div></footer>
</body></html>`);
});

app.get('/robots.txt', (req, res) => {
  res.type('text/plain').send([...(DAUM_ROBOTS_LINE ? [DAUM_ROBOTS_LINE, ''] : []),
    'User-agent: *', 'Allow: /', '',
    'User-agent: GPTBot', 'User-agent: ClaudeBot', 'User-agent: PerplexityBot',
    'User-agent: Google-Extended', 'User-agent: CCBot',
    'User-agent: OAI-SearchBot',
    'User-agent: ChatGPT-User',
    'User-agent: Claude-User',
    'User-agent: Perplexity-User', 'Allow: /', '',
    `Sitemap: ${siteBase(req)}/sitemap.xml`, '',
  ].join('\n'));
});

app.get('/sitemap.xml', (req, res) => {
  const base = siteBase(req);
  const entries = [];
  for (const route of ['/', '/privacy']) {
    const href = (l) => escXml(base + pageUrl(route, l));
    const alternates = [...SEO_LANGS, 'x-default'].map((l) =>
      `    <xhtml:link rel="alternate" hreflang="${l}" href="${href(l === 'x-default' ? DEFAULT_LANG : l)}" />`
    ).join('\n');
    for (const l of SEO_LANGS) {
      const priority = route === '/privacy' ? '0.5' : l === DEFAULT_LANG ? '1.0' : '0.9';
      entries.push('  <url>\n' +
        `    <loc>${href(l)}</loc>\n` +
        (RELEASE_COMMITTED_AT ? `    <lastmod>${RELEASE_COMMITTED_AT}</lastmod>\n` : '') +
        `    <priority>${priority}</priority>\n${alternates}\n  </url>\n`);
    }
  }
  const xml =
    '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n' +
    entries.join('') +
    '</urlset>\n';
  res.type('application/xml').send(xml);
});

app.get('/llms.txt', (req, res) => {
  const base = siteBase(req);
  const urls = relayUrls();
  res.type('text/plain').send(`# Relay Hub

> One landing page for five community invite relays: Muse, Pickle, Vooy, Instinct and Bird.
> Each relay is a page for sharing that service's invite codes or links. Draw one at random,
> redeem it on the real service, and share your own with the next person.

- [Privacy notice and removal requests](${base}/privacy)

## Relays

- [Muse](${urls.muse}/): 6-char code; both sides get 1 billion Muse tokens when redeemed within 48 hours of joining at muse.ai/join.
- [Pickle](${urls.pickle}/): 8-12-char code / invite link; both sides get one full reset ticket for the daily usage limit, after app install and Korean phone verification.
- [Vooy](${urls.vooy}/): VY-XXXX-XXXX code; enter during onboarding to bypass the waitlist.
- [Instinct](${urls.instinct}/): invite links only (no codes); usually 1 use.
- [Bird](${urls.bird}/): Naver Bird invite links; multiple people per link until expiry, about 7 days after creation; invitee skips the waitlist, inviter gets a usage-reset coupon.

## Links

- [Relay Hub](${base}/): all five relays
- [Muse](${urls.muse}/): Muse invite codes
- [Pickle](${urls.pickle}/): Pickle invite codes
- [Vooy](${urls.vooy}/): Vooy invite codes
- [Instinct](${urls.instinct}/): Instinct invite links
- [Bird](${urls.bird}/): Naver Bird invite links

## Languages

The URL sets the language. The browser language only shows a banner
linking to the preferred language version.

- [한국어](${base}${DEFAULT_LANG === 'ko' ? '/' : '/?lang=ko'})
- [English](${base}${DEFAULT_LANG === 'en' ? '/' : '/?lang=en'})
- [中文](${base}/?lang=zh)
- [日本語](${base}/?lang=ja)
- [Español](${base}/?lang=es)
`);
});

// Serve app.js with relay URLs injected so card links follow BASE_URL.
app.get('/app.js', (req, res) => {
  let js = fs.readFileSync(path.join(__dirname, 'public', 'app.js'), 'utf8');
  const urls = relayUrls();
  for (const [k, v] of Object.entries(urls)) js = js.split(`{{${k.toUpperCase()}_URL}}`).join(v);
  if (req.query.v) res.set('Cache-Control', 'public, max-age=31536000, immutable');
  res.type('application/javascript').send(js);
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
app.get('/api/health', (req, res) => res.json({ ok: true }));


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
app.listen(PORT, HOST, () => console.log(`Relay Hub listening on port ${PORT}`));
