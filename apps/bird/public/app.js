// Bird Code Relay — client. All pool state lives on the server (/api/*);
// only the language choice and the pagination seed live in the browser.
//
// Naver Bird invites are LINKS (bird.naver.com/invite/BIRD-XXXXXXXX),
// removed from this list seven days after posting. Drawing/copying a link never uses it up. Pool links are masked in
// list responses; the full link is revealed one at a time (draw, or
// copy/open on a pool row).
const I18N = window.I18N;
const LANGS = [['ko', '한국어'], ['en', 'EN'], ['zh', '中文'], ['ja', '日本語'], ['es', 'ES']];
const DEFAULT_LANG = 'ko'; // lives at / (no ?lang=)
const PAGE_SIZE = 10;
// Third element: that app's default language (lives at /, no ?lang=).
const RELAY_LINKS = [
  ['Muse', 'https://muse-code-relay.thishw.com/', 'en'],
  ['Pickle', 'https://pickle-code-relay.thishw.com/', 'ko'],
  ['Vooy', 'https://vooy-code-relay.thishw.com/', 'ko'],
  ['Instinct', 'https://instinct-code-relay.thishw.com/', 'ko'],
  ['Bird', 'https://bird-code-relay.thishw.com/', 'ko'],
  ['Relay Hub', 'https://code-relay.thishw.com/', 'en'],
];
let lang = 'ko';
let t = I18N.ko;
let current = null; // drawn link object (full link)
let poolPage = 1;
let poolTotal = 0;
let poolSeed = sessionStorage.getItem('relay-seed') || (Math.random().toString(36).slice(2) + Date.now().toString(36));
sessionStorage.setItem('relay-seed', poolSeed);
let poolSort = 'random';
let slideIdx = 0;
let slideTimer = null;
const formTs = Date.now(); // form-render time, sent with add/report (min fill time)

const $ = (id) => document.getElementById(id);
let empty = $('drawBtn').hasAttribute('data-empty');
let touching = false;
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
function setEmpty(value) {
  if (empty === value) return;
  empty = value;
  $('drawBtn').toggleAttribute('data-empty', empty);
  $('drawBtn').textContent = empty ? (t.emptyTitle + ' · ' + t.shareMine) : t.drawBtn;
  slideIdx = 0;
  renderCarousel();
}
function showForm() {
  $('newCode').focus();
}

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

// Wing-shaped jelly blob mark in lavender-to-mint gradient, redrawn to
// match the official Bird character's colours and silhouette (original
// artwork, not the official file). Unique gradient ids per instance.
let markUid = 0;
function markSvg() {
  const u = ++markUid;
  return `<svg viewBox="0 0 120 90" role="img" aria-label="Bird Code Relay"><defs><linearGradient id="bg${u}" x1="0" y1="0.35" x2="1" y2="0.45"><stop offset="0" stop-color="#b3a1f7"/><stop offset="0.32" stop-color="#d3c6fd"/><stop offset="0.55" stop-color="#bcd9fb"/><stop offset="0.8" stop-color="#7fe8d8"/><stop offset="1" stop-color="#2fe0bd"/></linearGradient><radialGradient id="bc${u}" cx="0.45" cy="0.62" r="0.55"><stop offset="0" stop-color="#5b3df0" stop-opacity="0.78"/><stop offset="0.45" stop-color="#2f6df6" stop-opacity="0.45"/><stop offset="0.75" stop-color="#38bdf8" stop-opacity="0.28"/><stop offset="1" stop-color="#38bdf8" stop-opacity="0"/></radialGradient><radialGradient id="bh${u}"><stop offset="0" stop-color="#ffffff" stop-opacity="0.95"/><stop offset="1" stop-color="#ffffff" stop-opacity="0"/></radialGradient><clipPath id="bk${u}"><path d="M6 45 C14 26 38 12 64 9 C90 6 111 18 112 37 C113 58 97 75 75 79 C66 80.5 59 78 55 72.5 C53 79.5 48 84 42.5 83 C37 82 34 76 35.5 70 C30 73.5 22 73 19 67.5 C16 62 18 55.5 23 50.5 C16 49.5 10 47.5 6 45 Z"/></clipPath></defs><path d="M6 45 C14 26 38 12 64 9 C90 6 111 18 112 37 C113 58 97 75 75 79 C66 80.5 59 78 55 72.5 C53 79.5 48 84 42.5 83 C37 82 34 76 35.5 70 C30 73.5 22 73 19 67.5 C16 62 18 55.5 23 50.5 C16 49.5 10 47.5 6 45 Z" fill="url(#bg${u})"/><g clip-path="url(#bk${u})"><rect width="120" height="90" fill="url(#bc${u})"/><ellipse cx="58" cy="15" rx="38" ry="11" fill="url(#bh${u})" transform="rotate(-7 58 15)"/><ellipse cx="30" cy="34" rx="20" ry="14" fill="url(#bh${u})" opacity="0.55"/></g><path d="M6 45 C14 26 38 12 64 9 C90 6 111 18 112 37 C113 58 97 75 75 79 C66 80.5 59 78 55 72.5 C53 79.5 48 84 42.5 83 C37 82 34 76 35.5 70 C30 73.5 22 73 19 67.5 C16 62 18 55.5 23 50.5 C16 49.5 10 47.5 6 45 Z" fill="none" stroke="#ffffff" stroke-opacity="0.55" stroke-width="1.6"/><ellipse cx="95" cy="33" rx="3.4" ry="7" fill="#101418" transform="rotate(10 95 33)"/><ellipse cx="105.5" cy="31" rx="3" ry="6.3" fill="#101418" transform="rotate(10 105.5 31)"/><circle cx="93.8" cy="29.8" r="1.1" fill="#ffffff" opacity="0.85"/><circle cx="104.4" cy="28" r="0.95" fill="#ffffff" opacity="0.85"/></svg>`;
}
// Issue #10: the page language is fixed by the server (?lang=, or the app
// default at /). Browser language and any stored preference never
// re-render the page in another language; they only get a banner link to
// ?lang=<preferred>, so crawlers index exactly what the URL declares.
// The choice key is written only on an explicit language pick (the old
// auto-written key is ignored).
const LANG_CHOICE_KEY = 'relay-lang-choice';
function pageLang() {
  const url = new URLSearchParams(location.search).get('lang');
  if (url && I18N[url]) return url;
  const doc = (document.documentElement.lang || '').slice(0, 2).toLowerCase();
  return I18N[doc] ? doc : 'ko';
}
function goLang(l) {
  localStorage.setItem(LANG_CHOICE_KEY, l);
  const u = new URL(location.href);
  // Default language lives at / — drop the parameter instead of
  // bouncing through the server's 301 (issue #14).
  if (l === DEFAULT_LANG) u.searchParams.delete('lang');
  else u.searchParams.set('lang', l);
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
  if (preferred === DEFAULT_LANG) u.searchParams.delete('lang');
  else u.searchParams.set('lang', preferred);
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
// Analytics: GTM dataLayer, shared user_interaction schema (issue #3).
// Always push all four keys (GTM remembers previous values). Never put
// invite codes, links, or other user input in the label.
const SITE_KEY = 'code_relay_bird';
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
function setLang(l) {
  lang = l; t = I18N[l];
  document.documentElement.lang = l;
  document.querySelectorAll('[data-i18n]').forEach((el) => { const k = el.dataset.i18n; if (t[k]) el.textContent = t[k]; });
  document.querySelectorAll('[data-i18n-ph]').forEach((el) => { const k = el.dataset.i18nPh; if (t[k]) el.placeholder = t[k]; });
  document.querySelectorAll('#langs a').forEach((b) => b.classList.toggle('active', b.dataset.lang === l));
  const sel = $('langSelect'); if (sel) sel.value = l;
  if (empty) $('drawBtn').textContent = t.emptyTitle + ' · ' + t.shareMine;
  renderCarousel(); renderFaq(); renderShortFacts(); renderGuide(); updateDrawnBox();
  loadPool(1);
}
function toast(msg) {
  const el = $('toast'); el.textContent = msg; el.hidden = false;
  clearTimeout(el._t); el._t = setTimeout(() => { el.hidden = true; }, 3200);
}
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// 503 busy handling (issue #2): nginx returns 503 {"error":"busy",
// "retryAfter":10} when overloaded. Nothing was applied server-side.
// GET: retry once after retryAfter seconds. POST: never auto-retry —
// tell the user to press again. The raw English "busy" is never shown.
// 429 rate_limited gets a localized message too.
async function api(path, opts, _retried) {
  const method = (opts && opts.method) || 'GET';
  const res = await fetch(path, { headers: { 'Content-Type': 'application/json' }, ...(opts || {}) });
  const data = await res.json().catch(() => ({}));
  if (res.status === 503 && data.error === 'busy') {
    const retryAfter = Math.min(Math.max(parseInt(data.retryAfter, 10) || parseInt(res.headers.get('Retry-After'), 10) || 10, 1), 30);
    if (method === 'GET' && !_retried) {
      await sleep(retryAfter * 1000);
      return api(path, opts, true);
    }
    throw new Error(method === 'GET' ? t.busy : t.busyPressAgain);
  }
  if (!res.ok) {
    const err = new Error(
      data.error === 'rate_limited' ? t.rateLimited
      : data.error === 'duplicate_link' ? t.duplicateLink
      : data.error === 'invalid_link' ? t.invalidLink
      : (data.error || t.serverError));
    err.code = data.error;
    throw err;
  }
  return data;
}

// ---- carousel: chat bubbles with the bird mark ----
function chatHTML(chat) {
  return `<div class="chat-wrap"><div class="chat-head"><span class="mark">${markSvg()}</span><span>Bird</span></div>` +
    chat.map(([side, text, kind]) => `<div class="bubble ${side}${kind === 'link' ? ' link-bubble' : ''}">${esc(text)}</div>`).join('') +
    `</div>`;
}
function renderCarousel() {
  if (t.carouselLabel) $('carousel').setAttribute('aria-label', t.carouselLabel);
  const slides = $('slides');
  slides.innerHTML = t.slides.map((s, i) => `<div class="slide" role="group" aria-roledescription="slide" aria-label="${i + 1} / 3">${chatHTML(s.chat)}<p class="slide-title">${esc(empty && i === 0 ? t.emptyTitle : s.title)}</p><p>${esc(empty && i === 0 ? t.emptyShare : s.body)}</p><button class="btn car-cta" data-cta="${i}">${esc(empty && i === 0 ? t.shareMine : s.cta)}</button></div>`).join('');
  $('dots').innerHTML = t.slides.map((_, i) => `<button data-dot="${i}" aria-label="Slide ${i + 1}"></button>`).join('');
  slides.querySelectorAll('[data-cta]').forEach((b) => b.addEventListener('click', () => {
    const i = +b.dataset.cta;
    if (i === 0 && empty) return showForm();
    if (i === 0) { $('drawCard').scrollIntoView({ behavior: 'smooth' }); drawLink(); }
    if (i === 1) { track('join_click', { location: 'carousel' }); window.open(current ? current.link : 'https://bird.naver.com', '_blank', 'noopener'); }
    if (i === 2) $('addCard').scrollIntoView({ behavior: 'smooth' });
  }));
  $('dots').querySelectorAll('[data-dot]').forEach((b) => b.addEventListener('click', () => goSlide(+b.dataset.dot)));
  goSlide(slideIdx);
}
function goSlide(i) {
  slideIdx = (i + t.slides.length) % t.slides.length;
  $('slides').style.transform = `translateX(-${slideIdx * 100}%)`;
  document.querySelectorAll('#dots button').forEach((b, j) => b.classList.toggle('active', j === slideIdx));
  clearInterval(slideTimer);
  if (!empty && !reducedMotion.matches) {
    slideTimer = setInterval(() => {
      if (!touching && !$('carousel').matches(':hover, :focus-within, :active')) goSlide(slideIdx + 1);
    }, 5000);
  }
}
function renderShortFacts() {
  const el = $('shortFacts');
  if (!el || !t.shortFacts) return;
  el.innerHTML = t.shortFacts.map((f) => `<li>${esc(f)}</li>`).join('');
}
function renderFaq() {
  $('faqList').innerHTML = t.faq.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('');
}
let guideTimer;
window.addEventListener('pageshow', renderGuide);
document.addEventListener('visibilitychange', () => {
  if (!document.hidden) renderGuide();
});
function renderGuide() {
  const el = $('guideBody');
  if (!el || !t.guide) return;
  const g = t.guide;
  const paras = (arr) => (arr || []).map((p) => `<p>${esc(p)}</p>`).join('');
  const links = RELAY_LINKS.map(([n, u, d]) => `<li><a href="${u}${lang === d ? '' : '?lang=' + lang}">${n}</a></li>`).join('');
  clearTimeout(guideTimer);
  const now = Date.now();
  const next = g.nextChange(now);
  if (next) guideTimer = setTimeout(renderGuide, Math.min(next - now, 2147483647));
  el.innerHTML = paras([...g.intro, g.eventText(now)].filter(Boolean))
    + `<h3>${esc(g.stepsTitle)}</h3><ol class="guide-steps">${g.steps.map(([n, s]) => `<li><strong>${esc(n)}</strong> ${esc(s)}</li>`).join('')}</ol>`
    + `<h3>${esc(g.exhaustedTitle)}</h3>${paras(g.exhausted)}`
    + `<h3>${esc(g.poolTitle)}</h3>${paras(g.pool)}`
    + `<h3>${esc(g.shareTitle)}</h3>${paras(g.share)}`
    + `<p>${esc(g.linksIntro)}</p><ul class="guide-links">${links}</ul>`;
}

// Accept a full Bird invite link or just BIRD-XXXXXXXX; returns the
// trimmed value or '' (the server validates and canonicalises).
function extractLink(v) {
  const u = String(v || '').trim();
  if (/^BIRD-[A-Za-z0-9]{8}$/i.test(u)) return u.toUpperCase();
  return /^(https?:\/\/)?bird\.naver\.com\/invite\/BIRD-[A-Za-z0-9]{8}\/?(\?\S*)?$/i.test(u) ? u : '';
}

// ---- stats / pool (numbered pagination, masked links) ----
async function loadStats() {
  try {
    const s = await api('/api/stats');
    $('stOpen').textContent = s.openLinks ?? s.openCodes;
    setEmpty((s.openLinks ?? s.openCodes) === 0);
    $('stShared').textContent = s.sharedLinks ?? s.sharedCodes;
  } catch (e) { /* stats are best-effort */ }
}
// Entries under 24 hours old show a relative time, older ones the date.
// A clock that runs a few minutes behind the server still reads as "now".
const DAY_MS = 24 * 60 * 60 * 1000;
function timeLabel(ms) {
  const age = Date.now() - ms;
  if (age >= DAY_MS || age < -5 * 60 * 1000) return new Date(ms).toLocaleDateString(lang);
  const sec = Math.max(0, Math.floor(age / 1000));
  if (sec < 60) return new Intl.RelativeTimeFormat(lang, { numeric: 'auto' }).format(0, 'second');
  const rtf = new Intl.RelativeTimeFormat(lang);
  return sec < 3600 ? rtf.format(-Math.floor(sec / 60), 'minute') : rtf.format(-Math.floor(sec / 3600), 'hour');
}
function timeHtml(value) {
  const d = new Date(value ?? NaN);
  if (Number.isNaN(d.getTime())) return '';
  return `<time datetime="${d.toISOString()}">${esc(timeLabel(d.getTime()))}</time>`;
}
function refreshTimes() {
  document.querySelectorAll('#poolList time[datetime]').forEach((el) => {
    const ms = Date.parse(el.getAttribute('datetime'));
    if (!Number.isNaN(ms)) el.textContent = timeLabel(ms);
  });
}
function poolRow(c) {
  return `<div class="pool-item"><div class="pool-row1"><a class="pool-link" href="#" target="_blank" rel="noopener" data-open-id="${c.id}" data-link-for="${c.id}">${esc(c.link)}</a>${c.deprioritised ? ` <span class="badge">${esc(t.reported)}</span>` : ''}</div><div class="pool-row2"><span class="meta">${timeHtml(c.createdAt)}</span><span class="pool-actions"><button class="copy-btn" data-copy-id="${c.id}">${esc(t.copyBtn)}</button><button class="report-btn" data-report="${c.id}">${esc(t.reportBtn)}</button></span></div></div>`;
}
function pageNumbers(page, pages) {
  // Compact: 1 … p-1 p p+1 … last
  const out = [];
  for (let p = 1; p <= pages; p++) {
    if (p === 1 || p === pages || Math.abs(p - page) <= 1) out.push(p);
    else if (out[out.length - 1] !== '…') out.push('…');
  }
  return out;
}
function renderPagination() {
  const pages = Math.max(1, Math.ceil(poolTotal / PAGE_SIZE));
  const nav = $('pagination');
  if (pages <= 1) { nav.innerHTML = ''; return; }
  const btn = (label, page, opts) => {
    const o = opts || {};
    return `<button type="button" class="page-btn${o.active ? ' active' : ''}" data-page="${page}"${o.disabled ? ' disabled' : ''}${o.active ? ' aria-current="page"' : ''}>${label}</button>`;
  };
  nav.innerHTML = btn(esc(t.prevPage), poolPage - 1, { disabled: poolPage <= 1 })
    + pageNumbers(poolPage, pages).map((p) => (p === '…'
      ? '<span class="page-ellipsis" aria-hidden="true">…</span>'
      : btn(String(p), p, { active: p === poolPage }))).join('')
    + btn(esc(t.nextPage), poolPage + 1, { disabled: poolPage >= pages });
  nav.querySelectorAll('[data-page]').forEach((b) => b.addEventListener('click', () => {
    const p = +b.dataset.page;
    if (p < 1 || p > pages || p === poolPage) return;
    loadPool(p);
    $('poolCard').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }));
}
async function loadPool(page) {
  poolPage = Math.max(1, page || 1);
  const list = $('poolList');
  // Server-rendered first page (data-ssr) or a previously loaded page:
  // keep it on screen while refreshing, and keep it if the refresh
  // fails — never replace real content with a server-error message
  // (issue #8). Skeleton/error states are only for an empty list.
  const hasContent = list.dataset.ssr === '1' || !!list.querySelector('.pool-item');
  if (!hasContent) list.innerHTML = '<div class="skeleton"></div><div class="skeleton"></div>';
  else list.setAttribute('aria-busy', 'true');
  try {
    const offset = (poolPage - 1) * PAGE_SIZE;
    const d = await api(`/api/pool?offset=${offset}&limit=${PAGE_SIZE}&sort=${poolSort}&seed=${poolSeed}`);
    setEmpty(d.total === 0);
    poolTotal = d.total;
    $('poolTotal').textContent = `${d.total} · ${t.statOpen}`;
    list.innerHTML = d.codes.length
      ? d.codes.map(poolRow).join('')
      : `<div class="empty-notice" role="status"><p class="empty-title">${esc(t.emptyTitle || t.emptyPool)}</p><p>${esc(t.emptyShare || '')}</p><p><a href="https://bird.naver.com" target="_blank" rel="noopener">${esc(t.emptyOfficial || '')}</a></p></div>`;
    list.dataset.ssr = '1';
    renderPagination();
    bindPoolButtons();
  } catch (e) {
    if (!hasContent) list.innerHTML = `<p class="muted">${esc(e.message || t.serverError)}</p>`;
  } finally {
    list.removeAttribute('aria-busy');
  }
}
async function revealLink(id, showFull = true) {
  const d = await api(`/api/codes/${id}/copy`, { method: 'POST', body: '{}' });
  const full = (d.link || d.code).link;
  const a = document.querySelector(`[data-link-for="${id}"]`);
  if (a) {
    if (showFull) a.textContent = full;
    a.href = full;
    a.dataset.revealed = "1";
  }
  return full;
}
function showPoolJoin(button, url) {
  const row = button.closest('.pool-item');
  if (row.querySelector('.pool-join')) return;
  const join = document.createElement('a');
  join.className = 'btn secondary pool-join';
  join.href = url;
  join.target = '_blank';
  join.rel = 'noopener';
  join.textContent = t.joinBtn;
  join.addEventListener('click', () => track('join_click', { location: 'pool' }));
  row.append(join);
}
function bindPoolButtons() {
  document.querySelectorAll('[data-report]').forEach((b) => b.addEventListener('click', async () => {
    if (!confirm(t.confirmReport)) return;
    try {
      const d = await api('/api/report-exhausted', { method: 'POST', body: JSON.stringify({ id: b.dataset.report, website: $('hpField').value, formTs }) });
      track('link_report', { location: 'pool', exhausted: !!d.exhausted });
      toast(d.already ? t.alreadyReported : (d.exhausted ? t.reported2 : t.reported1));
      loadStats(); loadPool(poolPage);
    } catch (e) { toast(e.message); }
  }));
  document.querySelectorAll('[data-copy-id]').forEach((b) => b.addEventListener('click', async () => {
    try {
      const full = await revealLink(b.dataset.copyId, false);
      track('link_copy', { location: 'pool' });
      await copyText(full);
      showPoolJoin(b, full);
      toast(t.copied);
    } catch (e) { toast(e.message); }
  }));
  // Masked link click: reveal, then open (as before). Once revealed the
  // anchor carries the full href and opens normally.
  document.querySelectorAll('[data-open-id]').forEach((a) => a.addEventListener('click', async (e) => {
    if (a.dataset.revealed) {
      track('join_click', { location: 'pool' });
      return;
    }
    e.preventDefault();
    const win = window.open('about:blank', '_blank');
    try {
      const full = await revealLink(a.dataset.openId);
      track('join_click', { location: 'pool' });
      if (win) { win.opener = null; win.location = full; }
      else window.open(full, '_blank', 'noopener');
    } catch (err) { if (win) win.close(); toast(err.message); }
  }));
}
async function copyText(val) {
  try { await navigator.clipboard.writeText(val); }
  catch (e) {
    const ta = document.createElement('textarea');
    ta.value = val; document.body.appendChild(ta); ta.select();
    document.execCommand('copy'); ta.remove();
  }
}

// ---- draw flow ----
function updateDrawnBox() {
  $('drawnBox').hidden = !current;
  if (!current) return;
  const a = $('drawnLink');
  a.textContent = current.link;
  a.href = current.link;
  $('drawnWarn').innerHTML = current.deprioritised ? `<span class="warn-badge">${esc(t.reported)}</span>` : '';
}
async function drawLink(excludeId) {
  try {
    const d = await api('/api/draw', { method: 'POST', body: JSON.stringify({ excludeId: excludeId || (current && current.id) || null }) });
    const picked = d.link || d.code;
    if (!picked) { track('link_draw', { result: 'empty' }); setEmpty(!d.hasOpen); toast(d.hasOpen ? t.noOther : t.noCode); return; }
    track('link_draw', { result: 'ok' });
    current = picked; updateDrawnBox();
    $('drawnBox').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  } catch (e) { toast(e.message); }
}
async function refreshStatsAndPool() { await loadStats(); await loadPool(poolPage); }
// Merge a masked server response into the drawn link (keep the full link).
function mergeDrawn(d) {
  const entry = d.link || d.code;
  if (d.exhausted) { current = null; }
  else if (current && entry) {
    current = { ...current, deprioritised: entry.deprioritised, reports: entry.reports };
  }
  updateDrawnBox();
}

// ---- share this page ----
// Shares this language's canonical URL only: no tracking parameters and
// never an invite. No analytics event (the GTM container is shared).
function pageShareUrl() {
  const canonical = document.querySelector('link[rel="canonical"]');
  return canonical ? canonical.href : location.origin + location.pathname;
}
async function copyPageUrl(url) {
  try { await navigator.clipboard.writeText(url); return true; } catch (e) { /* blocked or unavailable */ }
  const ta = document.createElement('textarea');
  ta.value = url;
  ta.readOnly = true;
  ta.style.position = 'fixed';
  ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.select();
  let ok = false;
  try { ok = document.execCommand('copy'); } catch (e) { /* unsupported */ }
  ta.remove();
  return ok;
}
async function sharePage(button) {
  const url = pageShareUrl();
  const note = button.parentElement.querySelector('.share-page-url');
  note.hidden = true;
  if (navigator.share) {
    try {
      await navigator.share({ title: document.title, url });
      return;
    } catch (e) {
      // AbortError: the visitor closed the sheet. InvalidStateError: a sheet
      // is already open. Neither is a failure; anything else falls back.
      if (e.name === 'AbortError' || e.name === 'InvalidStateError') return;
    }
  }
  const copied = await copyPageUrl(url);
  button.focus({ preventScroll: true });
  if (copied) {
    toast(t.sharePageCopied);
    return;
  }
  note.textContent = url;
  note.hidden = false;
  toast(t.sharePageFailed);
}

// ---- events ----
document.querySelectorAll('[data-share-page]').forEach((b) => b.addEventListener('click', () => sharePage(b)));
$('shareAfterBtn').addEventListener('click', () => {
  track('link_share_click', { location: 'drawn_box' });
  showForm();
});
$('drawBtn').addEventListener('click', () => empty ? showForm() : drawLink());
$('newCodeBtn').addEventListener('click', () => drawLink(current && current.id));
$('copyBtn').addEventListener('click', async () => {
  if (!current) return;
  track('link_copy', { location: 'drawn_box' });
  await copyText(current.link);
  toast(t.copied);
});
$('joinBtn').addEventListener('click', () => { track('join_click', { location: 'drawn_box' }); window.open(current ? current.link : 'https://bird.naver.com', '_blank', 'noopener'); });
$('reportBtn').addEventListener('click', async () => {
  if (!current || !confirm(t.confirmReport)) return;
  try {
    const d = await api('/api/report-exhausted', { method: 'POST', body: JSON.stringify({ id: current.id, website: $('hpField').value, formTs }) });
    track('link_report', { location: 'drawn_box', exhausted: !!d.exhausted });
    toast(d.already ? t.alreadyReported : (d.exhausted ? t.reported2 : t.reported1));
    mergeDrawn(d);
    refreshStatsAndPool();
  } catch (e) { toast(e.message); }
});
$('addForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const link = extractLink($('newCode').value);
  if (!link) { toast(t.invalidLink); return; }
  try {
    const d = await api('/api/links', { method: 'POST', body: JSON.stringify({ link, website: $('hpField').value, formTs }) });
    if (!d.link) return;
    track('link_add', { result: 'ok', restored: false });
    toast(t.added); $('newCode').value = '';
    refreshStatsAndPool();
  } catch (err) {
    if (err.code === 'duplicate_link') track('link_submit', { result: 'duplicate' });
    toast(err.message);
  }
});
$('poolSort').addEventListener('change', (e) => { poolSort = e.target.value; loadPool(1); });
reducedMotion.addEventListener('change', () => goSlide(slideIdx));
$('carPrev').addEventListener('click', () => goSlide(slideIdx - 1));
$('carNext').addEventListener('click', () => goSlide(slideIdx + 1));
// swipe
let touchX = null;
$('carousel').addEventListener('touchstart', (e) => { touching = true; touchX = e.touches[0].clientX; }, { passive: true });
$('carousel').addEventListener('touchcancel', () => { touching = false; });
$('carousel').addEventListener('touchend', (e) => {
  touching = false;
  if (touchX === null) return;
  const dx = e.changedTouches[0].clientX - touchX;
  if (Math.abs(dx) > 40) goSlide(slideIdx + (dx < 0 ? 1 : -1));
  touchX = null;
}, { passive: true });

// ---- init ----
$('logoMark').innerHTML = markSvg();
// Language links are server-rendered anchors (issue #14); only add the
// mobile select here. Fallback anchors if the page was opened statically.
if (!$('langs').querySelector('a[hreflang]')) {
  $('langs').innerHTML = LANGS.map(([l, label]) => `<a href="${l === DEFAULT_LANG ? '/' : '/?lang=' + l}" hreflang="${l}" lang="${l}" data-lang="${l}">${label}</a>`).join('');
}
// The select is server-rendered inside #langs (issue #14, CLS); only
// build it here when serving the static file without the server.
if (!$('langSelect')) {
  $('langs').insertAdjacentHTML('beforeend',
    `<select id="langSelect" class="lang-select" aria-label="Language">${LANGS.map(([l, label]) => `<option value="${l}">${label}</option>`).join('')}</select>`);
}
document.querySelectorAll('#langs a').forEach((a) => a.addEventListener('click', () => {
  localStorage.setItem(LANG_CHOICE_KEY, a.dataset.lang);
  track('language_change', { language: a.dataset.lang });
}));
$('langSelect').addEventListener('change', (e) => {
  track('language_change', { language: e.target.value });
  goLang(e.target.value);
});
$('langs').classList.add('select-ready');
// Bind the server-rendered pool rows first, so copy/report work
// even if the first /api/pool refresh fails (issue #8); loadPool
// rebinds the fresh rows it renders.
bindPoolButtons();
setLang(pageLang());
refreshTimes(); // server-rendered rows, before /api/pool answers
setInterval(refreshTimes, 60000);
showLangBanner();
// Keep the active relay tab visible in the scrollable top bar.
document.querySelector('.topbar .hubtabs a.active')?.scrollIntoView({ inline: 'center', block: 'nearest' });
loadStats();
