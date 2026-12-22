// Share cards (og:image), one per language: public/og-image-<lang>.png.
// The text below is what is drawn on them (scripts/og-cards/build.js reads it)
// and what og:image:alt says. Rebuild the cards after editing it.
const crypto = require('crypto');
const fs = require('fs');
const path = require('path');

const TITLE = 'Instinct Invite Relay';
const LINES = {
  ko: ['인스팅트 초대 링크 공유'],
  en: ['Share Instinct invite links'],
  zh: ['分享 Instinct 邀请链接'],
  ja: ['Instinct招待リンクを共有'],
  es: ['Comparte enlaces de Instinct'],
};
// Chat bubbles in the artwork: decoration, so not part of the alt text.
const BUBBLES = {
  ko: ['너도 들어왔어?', '네 링크로 방금 가입했어', '고마워. 내 것도 보냈어'],
  en: ['Hey, you in?', 'Just joined via your link', 'Thanks! Sent mine too'],
  zh: ['你也加入了吗？', '刚用你的链接注册了', '谢谢，我的也发过去了'],
  ja: ['もう入った？', 'そっちのリンクで登録したよ', 'ありがとう、私のも送ったよ'],
  es: ['¿Ya entraste?', 'Me uní con tu enlace', 'Gracias, te paso el mío'],
};

// Reads the card files once at startup. A missing language card falls back to
// og-image.png. ?v= is a hash of the file actually served, so messengers fetch
// a fresh preview when it changes.
function load(publicDir, noFileVersion) {
  const read = (file) => {
    try {
      const v = crypto.createHash('sha256').update(fs.readFileSync(path.join(publicDir, file))).digest('hex').slice(0, 10);
      return { url: `/${file}?v=${v}` };
    } catch (e) { return null; }
  };
  const fallback = read('og-image.png') || { url: `/og-image.png?v=${noFileVersion}` };
  const cards = {};
  for (const lang of Object.keys(LINES)) {
    const own = read(`og-image-${lang}.png`);
    cards[lang] = own ? { url: own.url, alt: `${TITLE}: ${LINES[lang].join(' · ')}` } : { url: fallback.url, alt: TITLE };
  }
  return (lang) => cards[lang];
}

module.exports = { LINES, BUBBLES, load };
