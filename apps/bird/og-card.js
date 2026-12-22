// Share cards (og:image), one per language: public/og-image-<lang>.png.
// The text below is what is drawn on them (scripts/og-cards/build.js reads it)
// and what og:image:alt says. Rebuild the cards after editing it.
const crypto = require('crypto');
const fs = require('fs');
const path = require('path');

const TITLE = 'Bird Code Relay';
const LINES = {
  ko: ['네이버 버드 초대 링크 공유', '더 빨리 입장, 대기할 수도 있습니다', '네이버의 개인형 AI 에이전트'],
  en: ['Share Naver Bird invite links', 'Get in sooner, though you may wait', 'Naver’s personal AI agent'],
  zh: ['分享 Naver Bird 邀请链接', '可更早进入，也可能需要等待', 'Naver 的个人 AI 智能体'],
  ja: ['Naver Birdの招待リンクを共有', '早めに参加、待つ場合もあります', 'Naverのパーソナル AI エージェント'],
  es: ['Comparte enlaces de Naver Bird', 'Entra antes, aunque quizá esperes', 'El agente de IA personal de Naver'],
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
