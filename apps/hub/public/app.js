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
function detectLang() {
  const url = new URLSearchParams(location.search).get('lang');
  if (url && I18N[url]) return url;
  const stored = localStorage.getItem('hub-lang');
  if (stored && I18N[stored]) return stored;
  const nav = (navigator.language || 'en').slice(0, 2).toLowerCase();
  return I18N[nav] ? nav : 'en';
}
function setLang(l) {
  const t = I18N[l];
  localStorage.setItem('hub-lang', l);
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
document.querySelectorAll('#langs button').forEach((b) => b.addEventListener('click', () => setLang(b.dataset.lang)));
$('langSelect').addEventListener('change', (e) => {
  const u = new URL(location.href);
  u.searchParams.set('lang', e.target.value);
  location.href = u.toString();
});
setLang(detectLang());
// Keep the active relay tab visible in the scrollable top bar.
document.querySelector('.topbar .hubtabs a.active')?.scrollIntoView({ inline: 'center', block: 'nearest' });

document.addEventListener('click', (e) => {
  const a = e.target.closest('a[data-relay]');
  if (a) track('relay_click', { target: a.dataset.relay });
});
