// Relay Hub — client. Static landing page; only the language choice lives here.
const I18N = window.I18N;
const LANGS = [['en', 'EN'], ['ko', '한국어'], ['zh', '中文'], ['ja', '日本語'], ['es', 'ES']];
const LINKS = { muse: '{{MUSE_URL}}/', pickle: '{{PICKLE_URL}}/', vooy: '{{VOOY_URL}}/', instinct: '{{INSTINCT_URL}}/' };
// Server replaces {{*_URL}} placeholders before serving; if this file is
// opened statically, fall back to the thishw.com subdomains.
const FALLBACK = { muse: 'https://muse-code-relay.thishw.com/', pickle: 'https://pickle-code-relay.thishw.com/', vooy: 'https://vooy-code-relay.thishw.com/', instinct: 'https://instinct-code-relay.thishw.com/' };
// Analytics: GTM dataLayer, shared user_interaction schema (issue #3).
// Never put invite codes, links, or other user input in the label.
const SITE_KEY = 'code_relay_hub';
function track(action, params) {
  const p = params || {};
  const label = Object.keys(p).sort().map((k) => `${k}:${p[k]}`).join('|');
  const head = action.split('_')[0];
  (window.dataLayer = window.dataLayer || []).push({
    event: 'user_interaction',
    interaction_category: head === 'code' || head === 'link' ? head : 'nav',
    interaction_action: action,
    interaction_label: label,
    site_key: SITE_KEY,
  });
}
function linkFor(k) { const v = LINKS[k]; return v && !v.startsWith('{{') ? v : FALLBACK[k]; }
const $ = (id) => document.getElementById(id);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
// Issue #10: the page language is fixed by the server (?lang=, or the app
// default at /). Browser language and any stored preference never
// re-render the page in another language; they only get a banner link to
// ?lang=<preferred>, so crawlers index exactly what the URL declares.
// The choice key is written only on an explicit language pick (the old
// auto-written key is ignored).
const LANG_CHOICE_KEY = 'hub-lang-choice';
function pageLang() {
  const url = new URLSearchParams(location.search).get('lang');
  if (url && I18N[url]) return url;
  const doc = (document.documentElement.lang || '').slice(0, 2).toLowerCase();
  return I18N[doc] ? doc : 'en';
}
function goLang(l) {
  localStorage.setItem(LANG_CHOICE_KEY, l);
  const u = new URL(location.href);
  u.searchParams.set('lang', l);
  location.href = u.toString();
}
const LANG_BANNER = { en: 'View this page in English', ko: '한국어로 보기', zh: '用中文查看此页', ja: '日本語でこのページを見る', es: 'Ver esta página en español' };
function showLangBanner() {
  const current = pageLang();
  const stored = localStorage.getItem(LANG_CHOICE_KEY);
  const nav = (navigator.language || '').slice(0, 2).toLowerCase();
  const preferred = stored && I18N[stored] ? stored : (I18N[nav] ? nav : null);
  if (!preferred || preferred === current) return;
  if (sessionStorage.getItem('lang-banner-dismissed') === preferred) return;
  const u = new URL(location.href);
  u.searchParams.set('lang', preferred);
  const banner = document.createElement('div');
  banner.className = 'lang-banner';
  banner.setAttribute('role', 'region');
  banner.setAttribute('aria-label', 'Language');
  banner.innerHTML = `<a href="${esc(u.pathname + u.search)}" hreflang="${preferred}" lang="${preferred}">${esc(LANG_BANNER[preferred])}</a><button type="button" aria-label="Close">&times;</button>`;
  banner.querySelector('a').addEventListener('click', () => {
    localStorage.setItem(LANG_CHOICE_KEY, preferred);
    track('language_banner_click', { language: preferred });
  });
  banner.querySelector('button').addEventListener('click', () => {
    sessionStorage.setItem('lang-banner-dismissed', preferred);
    banner.remove();
  });
  const header = document.querySelector('header.top');
  if (header) header.after(banner);
}
function setLang(l) {
  const t = I18N[l];
  document.documentElement.lang = l;
  document.querySelectorAll('[data-i18n]').forEach((el) => { const k = el.dataset.i18n; if (t[k]) el.textContent = t[k]; });
  document.querySelectorAll('#langs button').forEach((b) => b.classList.toggle('active', b.dataset.lang === l));
  const sel = $('langSelect'); if (sel) sel.value = l;
  document.querySelectorAll('.hubtabs a').forEach((a) => { const k = a.textContent.trim().toLowerCase(); if (FALLBACK[k]) a.href = linkFor(k); });
  $('cards').innerHTML = t.cards.map(([name, key, kind, desc]) => `<article class="card relay-card"><h2>${esc(name)}</h2><p class="kind">${esc(kind)}</p><p>${esc(desc)}</p><a class="btn" data-relay="${esc(key)}" href="${esc(linkFor(key))}">${esc(t.goBtn)}</a></article>`).join('');
  if ($('faqList') && t.faq) $('faqList').innerHTML = t.faq.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('');
}
$('langs').innerHTML = LANGS.map(([l, label]) => `<button data-lang="${l}">${label}</button>`).join('')
  + `<select id="langSelect" class="lang-select" aria-label="Language">${LANGS.map(([l, label]) => `<option value="${l}">${label}</option>`).join('')}</select>`;
document.querySelectorAll('#langs button').forEach((b) => b.addEventListener('click', () => { track('language_change', { language: b.dataset.lang }); goLang(b.dataset.lang); }));
$('langSelect').addEventListener('change', (e) => {
  track('language_change', { language: e.target.value });
  goLang(e.target.value);
});
setLang(pageLang());
showLangBanner();
// Keep the active relay tab visible in the scrollable top bar.
document.querySelector('.topbar .hubtabs a.active')?.scrollIntoView({ inline: 'center', block: 'nearest' });

document.addEventListener('click', (e) => {
  const a = e.target.closest('a[data-relay]');
  if (a) track('relay_click', { target: a.dataset.relay });
});
