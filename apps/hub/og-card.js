// Share cards (og:image), one per language: public/og-image-<lang>.png.
// The text below is what is drawn on them (scripts/og-cards/build.js reads it)
// and what og:image:alt says. Rebuild the cards after editing it.
const crypto = require('crypto');
const fs = require('fs');
const path = require('path');

const TITLE = 'Relay Hub';
const LINES = {
  ko: ['초대 코드와 링크 공유'],
  en: ['Share invite codes and links'],
  zh: ['分享邀请码和邀请链接'],
  ja: ['招待コードと招待リンクを共有'],
  es: ['Comparte códigos y enlaces de invitación'],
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

module.exports = { LINES, load };
