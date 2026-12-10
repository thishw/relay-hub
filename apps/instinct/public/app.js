// Instinct Code Relay — client. All pool state lives on the server (/api/*);
// only the language choice and the pagination seed live in the browser.
//
// This is a LINK relay: there is no invite code. Every entry is a full
// Instinct invite link (app.instinct.com/invite?t=...). The 6-digit SMS
// sign-in code is never collected, displayed or asked for here.
const I18N = window.I18N;
const LANGS = [['ko', '한국어'], ['en', 'EN'], ['zh', '中文'], ['ja', '日本語'], ['es', 'ES']];
let lang = 'ko';
let t = I18N.ko;
let current = null; // drawn link object
let poolOffset = 0;
let poolTotal = 0;
let poolSeed = sessionStorage.getItem('relay-seed') || (Math.random().toString(36).slice(2) + Date.now().toString(36));
sessionStorage.setItem('relay-seed', poolSeed);
let searchTimer = null;
let slideIdx = 0;
let slideTimer = null;

const $ = (id) => document.getElementById(id);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

// Stick figure in a circle — the only mark used (header + empty-pool state).
// No animal/blob character anywhere in this app.
const MARK_SVG = '<svg viewBox="0 0 48 48" role="img" aria-label="Instinct Code Relay"><circle cx="24" cy="24" r="22" fill="#e8f3ff" stroke="#3182f6" stroke-width="2"/><circle cx="24" cy="15" r="4.5" fill="none" stroke="#191f28" stroke-width="2.2"/><path d="M24 21 v9 M24 24.5 L17.5 29 M24 24.5 L30.5 29 M24 30 L18.5 39 M24 30 L29.5 39" fill="none" stroke="#191f28" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';

function detectLang() {
  const url = new URLSearchParams(location.search).get('lang');
  if (url && I18N[url]) return url;
  const stored = localStorage.getItem('relay-lang');
  if (stored && I18N[stored]) return stored;
  const nav = (navigator.language || 'en').slice(0, 2).toLowerCase();
  return I18N[nav] ? nav : 'en';
}
// Analytics: push a UI event to the GTM dataLayer. Harmless without GTM.
// Never put invite codes, links, or other user input in the params.
function track(event, params) {
  (window.dataLayer = window.dataLayer || []).push(Object.assign({ event }, params || {}));
}
function setLang(l) {
  lang = l; t = I18N[l];
  localStorage.setItem('relay-lang', l);
  document.documentElement.lang = l;
  document.querySelectorAll('[data-i18n]').forEach((el) => { const k = el.dataset.i18n; if (t[k]) el.textContent = t[k]; });
  document.querySelectorAll('[data-i18n-ph]').forEach((el) => { const k = el.dataset.i18nPh; if (t[k]) el.placeholder = t[k]; });
  document.querySelectorAll('#langs button').forEach((b) => b.classList.toggle('active', b.dataset.lang === l));
  const sel = $('langSelect'); if (sel) sel.value = l;
  renderCarousel(); renderFaq(); renderShortFacts(); updateDrawnBox();
  loadPool(true);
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
  if (!res.ok) throw new Error(data.error || t.serverError);
  return data;
}

// ---- carousel: iMessage-style chat bubbles, no mascot ----
function chatHTML(chat) {
  return `<div class="chat-wrap"><div class="chat-head"><span class="mark">${MARK_SVG}</span><span>Instinct</span></div>` +
    chat.map(([side, text, kind]) => `<div class="bubble ${side}${kind === 'link' ? ' link-bubble' : ''}">${esc(text)}</div>`).join('') +
    `</div>`;
}
function renderCarousel() {
  const slides = $('slides');
  slides.innerHTML = t.slides.map((s, i) => `<div class="slide" role="group" aria-roledescription="slide" aria-label="${i + 1} / 3">${chatHTML(s.chat)}<p class="slide-title">${esc(s.title)}</p><p>${esc(s.body)}</p><button class="btn car-cta" data-cta="${i}">${esc(s.cta)}</button></div>`).join('');
  $('dots').innerHTML = t.slides.map((_, i) => `<button data-dot="${i}" aria-label="Slide ${i + 1}"></button>`).join('');
  slides.querySelectorAll('[data-cta]').forEach((b) => b.addEventListener('click', () => {
    const i = +b.dataset.cta;
    if (i === 0) { $('drawCard').scrollIntoView({ behavior: 'smooth' }); drawLink(); }
    if (i === 1) { track('join_click', { location: 'carousel' }); window.open(current ? current.link : 'https://app.instinct.com', '_blank', 'noopener'); }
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
  slideTimer = setInterval(() => goSlide(slideIdx + 1), 5000);
}
function renderShortFacts() {
  const el = $('shortFacts');
  if (!el || !t.shortFacts) return;
  el.innerHTML = t.shortFacts.map((f) => `<li>${esc(f)}</li>`).join('');
}
function renderFaq() {
  $('faqList').innerHTML = t.faq.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('');
}

// Accept only a full Instinct invite link; returns the trimmed link or ''.
function extractLink(v) {
  const u = String(v || '').trim();
  return /^(https?:\/\/)?(app\.instinct\.com|instinct\.com|www\.instinct\.com)\/invite\?t=[A-Za-z0-9_-]{6,128}/i.test(u) ? u : '';
}
// Token from a full link (for the status lookup, which also accepts a token).
function extractToken(v) {
  const u = String(v || '').trim();
  const m = u.match(/instinct\.com\/invite\?t=([A-Za-z0-9_-]{6,128})/i);
  if (m) return m[1];
  return u.replace(/[^A-Za-z0-9_-]/g, '');
}

// ---- stats / pool ----
async function loadStats() {
  try {
    const s = await api('/api/stats');
    $('stOpen').textContent = s.openLinks ?? s.openCodes; $('stUses').textContent = s.remainingUses;
    $('stShared').textContent = s.sharedLinks ?? s.sharedCodes; $('stJoins').textContent = s.confirmedJoins;
  } catch (e) { /* stats are best-effort */ }
}
function poolRow(c) {
  return `<div class="pool-item"><div class="pool-row1"><a class="pool-link" href="${esc(c.link)}" target="_blank" rel="noopener">${esc(c.link)}</a>${c.deprioritised ? ` <span class="badge">${esc(t.reported)}</span>` : ''}<span class="uses">${esc(t.usesLeft(c.usesLeft))}</span></div><div class="pool-row2"><span class="meta">${new Date(c.createdAt).toLocaleDateString(lang)}</span><span class="pool-actions"><button class="copy-btn" data-copy="${esc(c.link)}">${esc(t.copyBtn)}</button><button class="report-btn" data-report="${c.id}">${esc(t.reportBtn)}</button></span></div></div>`;
}
async function loadPool(reset) {
  if (reset) { poolOffset = 0; $('poolList').innerHTML = '<div class="skeleton"></div><div class="skeleton"></div>'; }
  const q = $('poolSearch').value.trim();
  const sort = $('poolSort').value;
  try {
    const d = await api(`/api/pool?offset=${poolOffset}&limit=10&q=${encodeURIComponent(q)}&sort=${sort}&seed=${poolSeed}`);
    poolTotal = d.total;
    $('poolTotal').textContent = `${d.total} · ${t.statUses}`;
    if (reset) $('poolList').innerHTML = '';
    if (!d.codes.length && reset) $('poolList').innerHTML = `<div class="empty-mark">${MARK_SVG}</div><p class="muted" style="text-align:center">${esc(t.emptyPool)}</p>`;
    d.codes.forEach((c) => $('poolList').insertAdjacentHTML('beforeend', poolRow(c)));
    poolOffset += d.codes.length;
    $('loadMoreBtn').style.display = d.hasMore ? '' : 'none';
    $('poolEnd').hidden = d.hasMore;
    bindReportButtons();
  } catch (e) { $('poolList').innerHTML = `<p class="muted">${esc(t.serverError)}</p>`; }
}
function bindReportButtons() {
  document.querySelectorAll('[data-report]').forEach((b) => b.addEventListener('click', async () => {
    if (!confirm(t.confirmReport)) return;
    try {
      const d = await api('/api/report-exhausted', { method: 'POST', body: JSON.stringify({ id: b.dataset.report }) });
      track('link_report', { location: 'pool', exhausted: !!d.exhausted });
      toast(d.exhausted ? t.reported2 : t.reported1);
      loadStats(); loadPool(true);
    } catch (e) { toast(e.message); }
  }));
}

// ---- draw flow ----
function updateDrawnBox() {
  $('drawnBox').hidden = !current;
  if (!current) return;
  const a = $('drawnLink');
  a.textContent = current.link;
  a.href = current.link;
  $('drawnUses').textContent = t.usesLeft(current.usesLeft);
  $('drawnWarn').innerHTML = current.deprioritised ? `<span class="warn-badge">${esc(t.reported)}</span>` : '';
}
async function drawLink(excludeId) {
  try {
    const d = await api('/api/draw', { method: 'POST', body: JSON.stringify({ excludeId: excludeId || (current && current.id) || null }) });
    const picked = d.link || d.code;
    if (!picked) { track('link_draw', { result: 'empty' }); toast(t.noCode); return; }
    track('link_draw', { result: 'ok' });
    current = picked; updateDrawnBox();
    $('drawnBox').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  } catch (e) { toast(e.message); }
}
async function refreshStatsAndPool() { await loadStats(); await loadPool(true); }

// ---- events ----
$('drawBtn').addEventListener('click', () => drawLink());
$('newCodeBtn').addEventListener('click', () => drawLink(current && current.id));
$('copyBtn').addEventListener('click', async () => {
  if (!current) return;
  track('link_copy');
  try { await navigator.clipboard.writeText(current.link); toast(t.copied); }
  catch (e) { const ta = document.createElement('textarea'); ta.value = current.link; document.body.appendChild(ta); ta.select(); document.execCommand('copy'); ta.remove(); toast(t.copied); }
});
$('joinBtn').addEventListener('click', () => { track('join_click', { location: 'drawn_box' }); window.open(current ? current.link : 'https://app.instinct.com', '_blank', 'noopener'); });
$('confirmBtn').addEventListener('click', async () => {
  if (!current || !confirm(t.confirmUse)) return;
  try {
    const d = await api('/api/confirm-used', { method: 'POST', body: JSON.stringify({ id: current.id }) });
    track('link_confirm', { exhausted: !!d.exhausted });
    toast(d.exhausted ? t.exhaustedNow : t.confirmed);
    if (d.exhausted) { current = null; updateDrawnBox(); } else { current = d.link || d.code; updateDrawnBox(); }
    refreshStatsAndPool();
  } catch (e) { toast(e.message); }
});
$('reportBtn').addEventListener('click', async () => {
  if (!current || !confirm(t.confirmReport)) return;
  try {
    const d = await api('/api/report-exhausted', { method: 'POST', body: JSON.stringify({ id: current.id }) });
    track('link_report', { location: 'drawn_box', exhausted: !!d.exhausted });
    toast(d.exhausted ? t.reported2 : t.reported1);
    if (d.exhausted) { current = null; updateDrawnBox(); } else { current = d.link || d.code; updateDrawnBox(); }
    refreshStatsAndPool();
  } catch (e) { toast(e.message); }
});
$('addForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const link = extractLink($('newCode').value);
  if (!link) { toast(t.invalidLink); return; }
  try {
    const d = await api('/api/links', { method: 'POST', body: JSON.stringify({ link, usesLeft: +$('newUses').value || 1 }) });
    track('link_add', { restored: !!d.restored });
    toast(t.added); $('newCode').value = '';
    refreshStatsAndPool();
  } catch (err) { toast(err.message); }
});
$('checkBtn').addEventListener('click', async () => {
  const token = extractToken($('checkCode').value);
  if (!token) { $('checkResult').textContent = t.invalidLink; return; }
  try {
    const d = await api('/api/links/' + encodeURIComponent(token));
    $('checkResult').textContent = !d.found ? t.linkNotFound : (d.exhausted ? t.linkExhausted : t.linkOpen((d.link || d.code).usesLeft));
  } catch (e) { $('checkResult').textContent = t.serverError; }
});
$('loadMoreBtn').addEventListener('click', () => loadPool(false));
$('poolSearch').addEventListener('input', () => { clearTimeout(searchTimer); searchTimer = setTimeout(() => loadPool(true), 300); });
$('poolSort').addEventListener('change', () => loadPool(true));
$('carPrev').addEventListener('click', () => goSlide(slideIdx - 1));
$('carNext').addEventListener('click', () => goSlide(slideIdx + 1));
// Pool-row copy buttons (event delegation: rows are re-rendered by loadPool).
document.addEventListener('click', async (e) => {
  const b = e.target.closest('[data-copy]');
  if (!b) return;
  const val = b.dataset.copy || '';
  track('code_copy', { location: 'pool' });
  try { await navigator.clipboard.writeText(val); toast(t.copied); }
  catch (err) {
    const ta = document.createElement('textarea');
    ta.value = val; document.body.appendChild(ta); ta.select();
    document.execCommand('copy'); ta.remove(); toast(t.copied);
  }
});
// swipe
let touchX = null;
$('carousel').addEventListener('touchstart', (e) => { touchX = e.touches[0].clientX; }, { passive: true });
$('carousel').addEventListener('touchend', (e) => {
  if (touchX === null) return;
  const dx = e.changedTouches[0].clientX - touchX;
  if (Math.abs(dx) > 40) goSlide(slideIdx + (dx < 0 ? 1 : -1));
  touchX = null;
}, { passive: true });

// ---- init ----
$('logoMark').innerHTML = MARK_SVG;
$('langs').innerHTML = LANGS.map(([l, label]) => `<button data-lang="${l}">${label}</button>`).join('')
  + `<select id="langSelect" class="lang-select" aria-label="Language">${LANGS.map(([l, label]) => `<option value="${l}">${label}</option>`).join('')}</select>`;
document.querySelectorAll('#langs button').forEach((b) => b.addEventListener('click', () => { setLang(b.dataset.lang); track('language_change', { language: b.dataset.lang }); }));
$('langSelect').addEventListener('change', (e) => {
  track('language_change', { language: e.target.value });
  const u = new URL(location.href);
  u.searchParams.set('lang', e.target.value);
  location.href = u.toString();
});
setLang(detectLang());
// Keep the active relay tab visible in the scrollable top bar.
document.querySelector('.topbar .hubtabs a.active')?.scrollIntoView({ inline: 'center', block: 'nearest' });
loadStats();
