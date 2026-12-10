// Muse Code Relay — client. All pool state lives on the server (/api/*);
// only the language choice and the pagination seed live in the browser.
const I18N = window.I18N;
const LANGS = [['en', 'EN'], ['ko', '한국어'], ['zh', '中文'], ['ja', '日本語'], ['es', 'ES']];
let lang = 'en';
let t = I18N.en;
let current = null; // drawn code object
let poolOffset = 0;
let poolTotal = 0;
let poolSeed = sessionStorage.getItem('relay-seed') || (Math.random().toString(36).slice(2) + Date.now().toString(36));
sessionStorage.setItem('relay-seed', poolSeed);
let searchTimer = null;
let poolSort = 'random';
let slideIdx = 0;
let slideTimer = null;

const $ = (id) => document.getElementById(id);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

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

// ---- carousel (inline SVG character, no image files) ----
// Jolly-inspired character: cream furry blob, rosy cheeks, blue 'M' on chest.
// Original SVG drawn for this page — inspired by, not a copy of, official artwork.
function characterSVG(pose) {
  const prop = pose === 0
    ? '<g><rect x="118" y="118" width="52" height="34" rx="8" fill="#fff" stroke="#3182f6" stroke-width="3"/><text x="144" y="141" text-anchor="middle" font-size="14" font-weight="800" fill="#3182f6" font-family="sans-serif">CODE</text></g>'
    : pose === 1
    ? '<g><rect x="122" y="104" width="40" height="62" rx="8" fill="#191f28"/><rect x="127" y="110" width="30" height="44" rx="4" fill="#e8f3ff"/><text x="142" y="134" text-anchor="middle" font-size="16" font-weight="800" fill="#3182f6" font-family="sans-serif">M</text></g>'
    : '<g><circle cx="152" cy="118" r="16" fill="#ffd666" stroke="#f0a500" stroke-width="2"/><text x="152" y="123" text-anchor="middle" font-size="13" font-weight="800" fill="#7a5200" font-family="sans-serif">1B</text></g>';
  const arm = pose === 2 ? '<path d="M138 118 Q158 108 162 92" stroke="#f3e3c2" stroke-width="12" fill="none" stroke-linecap="round"/>' : '<path d="M138 118 Q152 132 148 148" stroke="#f3e3c2" stroke-width="12" fill="none" stroke-linecap="round"/>';
  return `<svg viewBox="0 0 200 200" role="img" aria-label="Jolly-inspired Muse character"><circle cx="100" cy="100" r="88" fill="#e8f3ff"/><path d="M62 118 Q48 96 62 74" stroke="#f3e3c2" stroke-width="12" fill="none" stroke-linecap="round"/>${arm}<ellipse cx="100" cy="104" rx="52" ry="56" fill="#f7ead0"/><ellipse cx="100" cy="104" rx="52" ry="56" fill="none" stroke="#ecd9ae" stroke-width="2" stroke-dasharray="3 5"/><circle cx="82" cy="92" r="7" fill="#191f28"/><circle cx="118" cy="92" r="7" fill="#191f28"/><circle cx="84" cy="90" r="2.5" fill="#fff"/><circle cx="120" cy="90" r="2.5" fill="#fff"/><circle cx="70" cy="106" r="7" fill="#ffb3b3" opacity="0.8"/><circle cx="130" cy="106" r="7" fill="#ffb3b3" opacity="0.8"/><path d="M88 108 Q100 120 112 108" stroke="#191f28" stroke-width="4" fill="none" stroke-linecap="round"/><text x="100" y="152" text-anchor="middle" font-size="34" font-weight="800" fill="#3182f6" font-family="sans-serif">M</text>${prop}<circle cx="150" cy="52" r="10" fill="#ffd666"/><circle cx="52" cy="52" r="6" fill="#7ee2a8"/></svg>`;
}
const HERO_IMGS = ['hero-draw.png', 'hero-redeem.png', 'hero-relay.png'];
function renderCarousel() {
  const slides = $('slides');
  slides.innerHTML = t.slides.map((s, i) => `<div class="slide" role="group" aria-roledescription="slide" aria-label="${i + 1} / 3"><img class="hero-img" src="/${HERO_IMGS[i]}" alt="" width="720" height="450"><div class="slide-text"><p class="slide-title">${esc(s.title)}</p><p>${esc(s.body)}</p><button class="btn car-cta" data-cta="${i}">${esc(s.cta)}</button></div></div>`).join('');
  $('dots').innerHTML = t.slides.map((_, i) => `<button data-dot="${i}" aria-label="Slide ${i + 1}"></button>`).join('');
  slides.querySelectorAll('[data-cta]').forEach((b) => b.addEventListener('click', () => {
    const i = +b.dataset.cta;
    if (i === 0) { $('drawCard').scrollIntoView({ behavior: 'smooth' }); drawCode(); }
    if (i === 1) { track('join_click', { location: 'carousel' }); window.open('https://muse.ai/join', '_blank', 'noopener'); }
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

// ---- stats / pool ----
async function loadStats() {
  try {
    const s = await api('/api/stats');
    $('stOpen').textContent = s.openCodes; $('stUses').textContent = s.remainingUses;
    $('stShared').textContent = s.sharedCodes; $('stJoins').textContent = s.confirmedJoins;
  } catch (e) { /* stats are best-effort */ }
}
function poolRow(c) {
  return `<div class="pool-item"><div class="pool-row1"><code>${esc(c.code)}</code>${c.deprioritised ? ` <span class="badge">${esc(t.reported)}</span>` : ''}<span class="uses">${esc(t.usesLeft(c.usesLeft))}</span></div><div class="pool-row2"><span class="meta">${new Date(c.createdAt).toLocaleDateString(lang)}</span><span class="pool-actions"><button class="copy-btn" data-copy="${esc(c.code)}">${esc(t.copyBtn)}</button><button class="report-btn" data-report="${c.id}">${esc(t.reportBtn)}</button></span></div></div>`;
}
async function loadPool(reset) {
  if (reset) { poolOffset = 0; $('poolList').innerHTML = '<div class="skeleton"></div><div class="skeleton"></div>'; }
  const q = $('poolSearch').value.trim();
  const sort = poolSort;
  try {
    const d = await api(`/api/pool?offset=${poolOffset}&limit=10&q=${encodeURIComponent(q)}&sort=${sort}&seed=${poolSeed}`);
    poolTotal = d.total;
    $('poolTotal').textContent = `${d.total} · ${t.statUses}`;
    if (reset) $('poolList').innerHTML = '';
    if (!d.codes.length && reset) $('poolList').innerHTML = `<p class="muted">${esc(t.emptyPool)}</p>`;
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
      track('code_report', { location: 'pool', exhausted: !!d.exhausted });
      toast(d.exhausted ? t.reported2 : t.reported1);
      loadStats(); loadPool(true);
    } catch (e) { toast(e.message); }
  }));
}

// ---- draw flow ----
function updateDrawnBox() {
  $('drawnBox').hidden = !current;
  if (!current) return;
  $('drawnCode').textContent = current.code;
  $('drawnUses').textContent = t.usesLeft(current.usesLeft);
  $('drawnWarn').innerHTML = current.deprioritised ? `<span class="warn-badge">${esc(t.reported)}</span>` : '';
}
async function drawCode(excludeId) {
  try {
    const d = await api('/api/draw', { method: 'POST', body: JSON.stringify({ excludeId: excludeId || (current && current.id) || null }) });
    if (!d.code) { track('code_draw', { result: 'empty' }); toast(t.noCode); return; }
    track('code_draw', { result: 'ok' });
    current = d.code; updateDrawnBox();
    $('drawnBox').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  } catch (e) { toast(e.message); }
}
async function refreshStatsAndPool() { await loadStats(); await loadPool(true); }

// ---- events ----
$('drawBtn').addEventListener('click', () => drawCode());
$('newCodeBtn').addEventListener('click', () => drawCode(current && current.id));
$('copyBtn').addEventListener('click', async () => {
  if (!current) return;
  track('code_copy');
  try { await navigator.clipboard.writeText(current.code); toast(t.copied); }
  catch (e) { const ta = document.createElement('textarea'); ta.value = current.code; document.body.appendChild(ta); ta.select(); document.execCommand('copy'); ta.remove(); toast(t.copied); }
});
$('joinBtn').addEventListener('click', () => { track('join_click', { location: 'drawn_box' }); window.open('https://muse.ai/join', '_blank', 'noopener'); });
$('confirmBtn').addEventListener('click', async () => {
  if (!current || !confirm(t.confirmUse)) return;
  try {
    const d = await api('/api/confirm-used', { method: 'POST', body: JSON.stringify({ id: current.id }) });
    track('code_confirm', { exhausted: !!d.exhausted });
    toast(d.exhausted ? t.exhaustedNow : t.confirmed);
    if (d.exhausted) { current = null; updateDrawnBox(); } else { current = d.code; updateDrawnBox(); }
    refreshStatsAndPool();
  } catch (e) { toast(e.message); }
});
$('reportBtn').addEventListener('click', async () => {
  if (!current || !confirm(t.confirmReport)) return;
  try {
    const d = await api('/api/report-exhausted', { method: 'POST', body: JSON.stringify({ id: current.id }) });
    track('code_report', { location: 'drawn_box', exhausted: !!d.exhausted });
    toast(d.exhausted ? t.reported2 : t.reported1);
    if (d.exhausted) { current = null; updateDrawnBox(); } else { current = d.code; updateDrawnBox(); }
    refreshStatsAndPool();
  } catch (e) { toast(e.message); }
});
$('addForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const code = $('newCode').value.trim().toUpperCase();
  if (!/^[A-Z0-9]{6}$/.test(code)) { toast(t.invalidCode); return; }
  try {
    const d = await api('/api/codes', { method: 'POST', body: JSON.stringify({ code, usesLeft: +$('newUses').value || 30 }) });
    track('code_add', { restored: !!d.restored });
    toast(t.added); $('newCode').value = '';
    refreshStatsAndPool();
  } catch (err) { toast(err.message); }
});
$('checkBtn').addEventListener('click', async () => {
  const code = $('checkCode').value.trim().toUpperCase();
  if (!/^[A-Z0-9]{6}$/.test(code)) { $('checkResult').textContent = t.invalidCode; return; }
  try {
    const d = await api('/api/codes/' + code);
    $('checkResult').textContent = !d.found ? t.codeNotFound : (d.exhausted ? t.codeExhausted : t.codeOpen(d.code.usesLeft));
  } catch (e) { $('checkResult').textContent = t.serverError; }
});
$('loadMoreBtn').addEventListener('click', () => loadPool(false));
$('poolSearch').addEventListener('input', () => { clearTimeout(searchTimer); searchTimer = setTimeout(() => loadPool(true), 300); });
document.querySelectorAll('.sort-btn').forEach((b) => b.addEventListener('click', () => { poolSort = b.dataset.sort; document.querySelectorAll('.sort-btn').forEach((x) => x.classList.toggle('active', x === b)); loadPool(true); }));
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
