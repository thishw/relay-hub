// Relay Hub — client. Static landing page; only the language choice lives here.
const I18N = {
  en: { tagline: 'Four invite relays, one hub', heroTitle: 'Pick a relay, draw a random invite', heroSub: 'Four community invite relays in one place. Draw a code or link at random, redeem it on the real service, and share your own so the next person can join.', howTitle: 'How it works', howBody: 'Every relay works the same way: draw at random, copy, redeem on the real service, confirm you used it, and share your own invite with the next person. Exhausted invites are reported and leave the pool.', footer: 'Pages for sharing invite codes and links for Meta’s Muse, Pickle, Vooy and Instinct. Invites you add are public. Rewards and conditions follow each service’s own policy.', goBtn: 'Get a code →', cards: [
    ['Muse', 'muse', '6-char invite code', 'Both sides get 1 billion Muse tokens — redeem within 48 hours of joining at muse.ai/join.'],
    ['Pickle', 'pickle', '8–12-char code / invite link', 'Both sides get one full reset ticket for the daily usage limit, after app install and Korean phone verification.'],
    ['Vooy', 'vooy', 'VY-XXXX-XXXX code', 'Enter the code during onboarding to bypass the waitlist.'],
    ['Instinct', 'instinct', 'Invite link only', 'Private invite links, usually 1 use. No invite codes exist.'],
  ]},
  ko: { tagline: '네 개 초대 릴레이, 하나의 허브', heroTitle: '릴레이를 고르고 초대 코드를 랜덤으로 받으세요', heroSub: '네 개의 커뮤니티 초대 릴레이를 한곳에 모았습니다. 코드나 링크를 랜덤으로 받아 실제 서비스에서 사용하고, 내 초대도 공유해 다음 사람을 이어 주세요.', howTitle: '이용 방법', howBody: '모든 릴레이는 같은 방식입니다. 랜덤으로 받고, 복사해 실제 서비스에서 사용하고, 사용을 확인한 뒤 내 초대를 공유하세요. 소진된 초대는 신고하면 풀에서 빠집니다.', footer: 'Meta의 Muse, Pickle, Vooy, Instinct 초대 코드와 링크를 공유하는 페이지입니다. 추가한 초대는 공개됩니다. 보상과 조건은 각 서비스 정책을 따릅니다.', goBtn: '코드 받으러 가기 →', cards: [
    ['Muse', 'muse', '6자 초대 코드', '가입 후 48시간 안에 사용하면 양쪽 모두 10억 Muse 토큰을 받습니다.'],
    ['Pickle', 'pickle', '8~12자 코드 / 초대 링크', '앱 설치와 한국 휴대폰 인증 후 양쪽 모두 일일 사용량 리셋 티켓 1장을 받습니다.'],
    ['Vooy', 'vooy', 'VY-XXXX-XXXX 코드', '가입 중 코드를 입력하면 대기자 명단을 우회합니다.'],
    ['Instinct', 'instinct', '초대 링크만', '비공개 초대 링크, 보통 1회 사용. 초대 코드는 없습니다.'],
  ]},
  es: { tagline: 'Cuatro relevos de invitación, un hub', heroTitle: 'Elige un relevo y obtén una invitación al azar', heroSub: 'Cuatro relevos comunitarios en un solo lugar. Obtén un código o enlace al azar, canjéalo en el servicio real y comparte el tuyo con la siguiente persona.', howTitle: 'Cómo funciona', howBody: 'Todos los relevos funcionan igual: obtén uno al azar, cópialo, canjéalo en el servicio real, confirma que lo usaste y comparte tu propia invitación. Las invitaciones agotadas se reportan y salen del fondo.', footer: 'Páginas para compartir códigos y enlaces de invitación de Muse de Meta, Pickle, Vooy e Instinct. Las invitaciones que añades son públicas. Las recompensas y condiciones siguen las normas de cada servicio.', goBtn: 'Obtener un código →', cards: [
    ['Muse', 'muse', 'Código de 6 caracteres', 'Tú y el dueño del código recibiréis mil millones de tokens de Muse si canjeas en 48 horas.'],
    ['Pickle', 'pickle', 'Código de 8–12 caracteres / enlace', 'Ambos lados reciben un ticket de reinicio completo, tras instalar la app y verificar el teléfono coreano.'],
    ['Vooy', 'vooy', 'Código VY-XXXX-XXXX', 'Introduce el código durante el registro para saltar la lista de espera.'],
    ['Instinct', 'instinct', 'Solo enlaces de invitación', 'Enlaces privados, normalmente 1 uso. No hay códigos.'],
  ]},
  zh: { tagline: '四个邀请接力，一个中心', heroTitle: '选择一个接力，随机领取邀请', heroSub: '四个社区邀请接力汇聚一处。随机领取代码或链接，在真实服务中使用，并分享你自己的邀请，让下一个人继续。', howTitle: '使用方法', howBody: '每个接力都一样：随机领取、复制、在真实服务中兑换、确认使用，再分享你自己的邀请。已用完的邀请会被举报并移出代码池。', footer: '分享 Meta Muse、Pickle、Vooy 和 Instinct 邀请代码与链接的页面。你添加的邀请是公开的。奖励与条件以各服务规定为准。', goBtn: '去领取代码 →', cards: [
    ['Muse', 'muse', '6 位邀请码', '加入后 48 小时内兑换，你和码主都可获得 10 亿 Muse 代币。'],
    ['Pickle', 'pickle', '8–12 位代码 / 邀请链接', '安装应用并完成韩国手机号验证后，双方各得一张每日用量重置券。'],
    ['Vooy', 'vooy', 'VY-XXXX-XXXX 代码', '注册时输入代码即可跳过等待名单。'],
    ['Instinct', 'instinct', '仅邀请链接', '非公开邀请链接，通常 1 次使用。没有邀请码。'],
  ]},
  ja: { tagline: '4つの招待リレー、1つのハブ', heroTitle: 'リレーを選んで招待をランダムで受け取る', heroSub: '4つのコミュニティ招待リレーを1か所に。コードやリンクをランダムで受け取り、実際のサービスで使い、自分の招待もシェアして次の人へつなげましょう。', howTitle: '使い方', howBody: 'どのリレーも同じ仕組みです。ランダムで受け取り、コピーして実際のサービスで使い、使ったことを確認して、自分の招待をシェアします。使い切れた招待は報告されてプールから外れます。', footer: 'MetaのMuse、Pickle、Vooy、Instinctの招待コードとリンクを共有するページです。追加した招待は公開されます。報酬と条件は各サービスの規定に従います。', goBtn: 'コードを受け取りに行く →', cards: [
    ['Muse', 'muse', '6文字の招待コード', '参加から48時間以内に使うと、あなたとコードの持ち主の両方が10億Museトークンを受け取れます。'],
    ['Pickle', 'pickle', '8〜12文字のコード / 招待リンク', 'アプリのインストールと韓国の電話番号認証後、双方が1日利用制限のリセットチケットを1枚受け取れます。'],
    ['Vooy', 'vooy', 'VY-XXXX-XXXXコード', '登録時にコードを入力すると待機リストをスキップできます。'],
    ['Instinct', 'instinct', '招待リンクのみ', '非公開の招待リンク、通常1回使用。招待コードはありません。'],
  ]},
};
const LANGS = [['en', 'EN'], ['ko', '한국어'], ['zh', '中文'], ['ja', '日本語'], ['es', 'ES']];
const LINKS = { muse: '{{MUSE_URL}}/', pickle: '{{PICKLE_URL}}/', vooy: '{{VOOY_URL}}/', instinct: '{{INSTINCT_URL}}/' };
// Server replaces {{*_URL}} placeholders before serving; if this file is
// opened statically, fall back to the thishw.com subdomains.
const FALLBACK = { muse: 'https://muse-code-relay.thishw.com/', pickle: 'https://pickle-code-relay.thishw.com/', vooy: 'https://vooy-code-relay.thishw.com/', instinct: 'https://instinct-code-relay.thishw.com/' };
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
  document.querySelectorAll('.hubtabs a').forEach((a) => { const k = a.textContent.trim().toLowerCase(); if (FALLBACK[k]) a.href = linkFor(k); });
  $('cards').innerHTML = t.cards.map(([name, key, kind, desc]) => `<article class="card relay-card"><h2>${esc(name)}</h2><p class="kind">${esc(kind)}</p><p>${esc(desc)}</p><a class="btn" href="${esc(linkFor(key))}">${esc(t.goBtn)}</a></article>`).join('');
}
$('langs').innerHTML = LANGS.map(([l, label]) => `<button data-lang="${l}">${label}</button>`).join('');
document.querySelectorAll('#langs button').forEach((b) => b.addEventListener('click', () => setLang(b.dataset.lang)));
setLang(detectLang());
