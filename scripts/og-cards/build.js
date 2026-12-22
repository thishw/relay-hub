#!/usr/bin/env node
// Builds apps/<app>/public/og-image-<lang>.png (1200x630) from the existing
// og-image.png: the artwork stays as it is, only the lines of text listed in
// SPEC are painted over and redrawn with the text from apps/<app>/og-card.js.
//
//   node scripts/og-cards/build.js [app ...]
//
// Needs Node 22+, npm and Chrome or Chromium (set CHROME=/path if it is not
// found). Fonts are OFL packages fetched into a temp folder (or OG_FONTS_DIR);
// they are not committed. The PNGs are committed: CI, Docker and the server do
// not run this script.
'use strict';
const { execFileSync, spawn } = require('child_process');
const crypto = require('crypto');
const fs = require('fs');
const os = require('os');
const path = require('path');
const { pathToFileURL } = require('url');
const zlib = require('zlib');

const ROOT = path.resolve(__dirname, '..', '..');
const W = 1200;
const H = 630;
const MAX_BYTES = 300 * 1000;
const LANGS = ['ko', 'en', 'zh', 'ja', 'es'];

const FONT_PACKAGES = {
  '@fontsource/inter': '5.3.2',
  '@fontsource/dejavu-sans': '5.3.1',
  '@fontsource/noto-sans-kr': '5.3.2',
  '@fontsource/noto-sans-sc': '5.3.2',
  '@fontsource/noto-sans-jp': '5.3.2',
};
const CJK = { ko: 'Noto Sans KR', en: 'Noto Sans KR', es: 'Noto Sans KR', zh: 'Noto Sans SC', ja: 'Noto Sans JP' };

// Per app. base: sha256 of the og-image.png the coordinates were measured on.
// copy: languages whose card is the base image itself (same wording).
// erase: [x, y, width, height, colour] boxes painted over the old text.
// text: slots filled from LINES (or BUBBLES) in order; y is the baseline,
// max the widest the line may be before it is shrunk.
const WHITE = '#FFFFFF';
const line = (x, y, size, weight, color, max) => ({ x, y, size, weight, color, max });
const SPEC = {
  muse: {
    base: 'muse', copy: ['en'],
    erase: [[505, 362, 690, 70, WHITE]],
    lines: [line(522, 413, 45, 500, '#0461C4', 630)],
  },
  pickle: {
    base: 'pickle', copy: ['en'],
    erase: [[545, 400, 640, 72, WHITE]],
    lines: [line(563, 453, 48, 500, '#499A4B', 600)],
  },
  vooy: {
    base: 'vooy', copy: ['en'],
    erase: [[670, 335, 520, 68, WHITE]],
    lines: [line(691, 381, 41, 500, '#46CBB5', 480)],
  },
  instinct: {
    base: 'instinct', copy: ['en'],
    erase: [
      [590, 360, 590, 62, WHITE],
      [55, 128, 280, 68, '#EAEAEC'],
      [48, 290, 480, 68, '#0065DC'],
      [52, 450, 478, 64, '#EAEAEC'],
    ],
    lines: [line(611, 407, 44, 500, '#0056CA', 545)],
    bubbles: [
      line(71, 175, 40, 400, '#3A4047', 265),
      line(66, 336, 38, 400, WHITE, 458),
      line(69, 500, 40, 400, '#3A4047', 455),
    ],
  },
  bird: {
    base: 'bird', copy: [], latinFirst: false,
    // The background is a diagonal gradient, repainted exactly.
    erase: [[70, 315, 530, 95, 'url(#birdBg)'], [70, 448, 530, 50, 'url(#birdBg)']],
    lines: [
      line(82, 352, 30, 700, '#4E5968', 515),
      line(82, 398, 30, 700, '#4E5968', 515),
      line(82, 482, 26, 700, '#6B5CE7', 515),
    ],
  },
  hub: {
    base: 'hub', copy: ['en'], latin: 'DejaVu Sans',
    erase: [[465, 474, 700, 60, WHITE]],
    lines: [line(480, 512, 34, 700, '#2066D4', 660)],
  },
};
const BASE_SHA = {
  muse: '2fd93a4bf5544e618ea2644510c5118b7ac745d3112b9ca14819010012b68e3d', pickle: 'ffefe9a2d319ef1e3e60da70bc1f84bcf752667aa2f8738269376a6c7eccfe6b', vooy: '0ebe4df2a3d6366effe81a1f8ef1659a098972d937eeca3df03051a67f313387', instinct: '9123461b96babeb43b872e160cbf8c295ef0313fc617f9f288097e2c4731db0b', bird: '8b5b63b1576eada31d22f2aeacf6618c5beb766042bafc0f3dec3b4970f123e4', hub: '8546914819f75cd941458115595baf62e420854969fd1a1d533fd248771e7934',
};

const sha256 = (buf) => crypto.createHash('sha256').update(buf).digest('hex');
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

// ---- fonts ---------------------------------------------------------------
function fontsDir() {
  const dir = process.env.OG_FONTS_DIR || path.join(os.tmpdir(), 'og-card-fonts');
  const missing = Object.entries(FONT_PACKAGES).filter(([name]) => !fs.existsSync(path.join(dir, 'node_modules', name)));
  if (missing.length) {
    fs.mkdirSync(dir, { recursive: true });
    execFileSync('npm', ['install', '--prefix', dir, '--no-audit', '--no-fund', '--ignore-scripts',
      ...Object.entries(FONT_PACKAGES).map(([n, v]) => `${n}@${v}`)], { stdio: 'inherit' });
  }
  return path.join(dir, 'node_modules');
}

function fontCss(modules) {
  return Object.keys(FONT_PACKAGES).flatMap((name) => ['400', '500', '700']
    .map((weight) => path.join(modules, name, `${weight}.css`))
    .filter((file) => fs.existsSync(file))
    .map((file) => `<link rel="stylesheet" href="${pathToFileURL(file).href}">`)).join('\n');
}

// ---- page ----------------------------------------------------------------
function pageHtml(app, lang, card, baseData, css) {
  const spec = SPEC[app];
  const latin = spec.latin || 'Inter';
  const stack = spec.latinFirst === false ? `'${CJK[lang]}'` : `'${latin}', '${CJK[lang]}'`;
  const draw = (slot, str) => `<text x="${slot.x}" y="${slot.y}" data-max="${slot.max}" font-size="${slot.size}" font-weight="${slot.weight}" fill="${slot.color}">${esc(str)}</text>`;
  const slots = (list, strings) => (list || []).map((slot, i) => draw(slot, strings[i])).join('\n');
  return `<!doctype html>
<html lang="${lang}"><head><meta charset="utf-8">
${css}
<style>html,body{margin:0;padding:0;overflow:hidden}svg{display:block}text{font-family:${stack};white-space:pre}</style>
</head><body>
<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
<defs>
<linearGradient id="birdGradient" x1="0" y1="0" x2="1" y2="1">
<stop offset="0" stop-color="#F4F1FF"/><stop offset="0.5" stop-color="#EFF6FF"/><stop offset="1" stop-color="#E6FBF4"/>
</linearGradient>
<pattern id="birdBg" patternUnits="userSpaceOnUse" width="${W}" height="${H}"><rect width="${W}" height="${H}" fill="url(#birdGradient)"/></pattern>
</defs>
<image href="${baseData}" width="${W}" height="${H}"/>
${spec.erase.map(([x, y, w, h, fill]) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" shape-rendering="crispEdges"/>`).join('\n')}
${slots(spec.lines, card.LINES[lang])}
${slots(spec.bubbles, card.BUBBLES ? card.BUBBLES[lang] : [])}
</svg></body></html>`;
}

// Runs in the page: load the fonts, shrink any line that is too wide.
const FIT = `(async () => {
  const texts = [...document.querySelectorAll('text')];
  texts.forEach((t) => t.getComputedTextLength());
  await document.fonts.ready;
  const failed = [...document.fonts].filter((f) => f.status === 'error').map((f) => f.family);
  const sizes = texts.map((t) => {
    const max = Number(t.dataset.max);
    const from = Number(t.getAttribute('font-size'));
    let size = from;
    while (t.getComputedTextLength() > max && size > 12) t.setAttribute('font-size', --size);
    return { text: t.textContent, from, size, width: Math.round(t.getComputedTextLength()) };
  });
  await document.fonts.ready;
  await new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)));
  return { failed, sizes };
})()`;

// ---- Chrome over the DevTools pipe ---------------------------------------
function findChrome() {
  const found = [process.env.CHROME,
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/Applications/Chromium.app/Contents/MacOS/Chromium',
    '/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser',
  ].find((p) => p && fs.existsSync(p));
  if (!found) throw new Error('Chrome not found: set CHROME=/path/to/chrome');
  return found;
}

function startChrome(profile) {
  const child = spawn(findChrome(), ['--headless=new', '--remote-debugging-pipe', `--user-data-dir=${profile}`,
    '--no-first-run', '--disable-gpu', '--hide-scrollbars', '--force-color-profile=srgb',
    '--allow-file-access-from-files', '--font-render-hinting=none', 'about:blank'],
  { stdio: ['ignore', 'ignore', 'ignore', 'pipe', 'pipe'] });
  const pending = new Map();
  const waiters = [];
  let buffer = '';
  let id = 0;
  child.stdio[4].setEncoding('utf8');
  child.stdio[4].on('data', (chunk) => {
    buffer += chunk;
    for (let end = buffer.indexOf('\0'); end >= 0; end = buffer.indexOf('\0')) {
      const msg = JSON.parse(buffer.slice(0, end));
      buffer = buffer.slice(end + 1);
      if (msg.id && pending.has(msg.id)) {
        const { resolve, reject } = pending.get(msg.id);
        pending.delete(msg.id);
        if (msg.error) reject(new Error(msg.error.message));
        else resolve(msg.result);
      } else {
        const i = waiters.findIndex((w) => w.method === msg.method);
        if (i >= 0) waiters.splice(i, 1)[0].resolve(msg.params);
      }
    }
  });
  const send = (method, params = {}, sessionId) => new Promise((resolve, reject) => {
    id += 1;
    pending.set(id, { resolve, reject });
    child.stdio[3].write(`${JSON.stringify({ id, method, params, sessionId })}\0`);
  });
  const event = (method) => new Promise((resolve) => waiters.push({ method, resolve }));
  const close = () => new Promise((done) => { child.once('exit', done); child.kill(); });
  return { send, event, close };
}

async function openPage(chrome) {
  const { targetId } = await chrome.send('Target.createTarget', { url: 'about:blank' });
  const { sessionId } = await chrome.send('Target.attachToTarget', { targetId, flatten: true });
  const send = (method, params) => chrome.send(method, params, sessionId);
  await send('Page.enable');
  await send('DOM.enable');
  await send('CSS.enable');
  await send('Emulation.setDeviceMetricsOverride', { width: W, height: H, deviceScaleFactor: 1, mobile: false });
  return { send, event: chrome.event };
}

async function render(page, file) {
  const loaded = page.event('Page.loadEventFired');
  await page.send('Page.navigate', { url: pathToFileURL(file).href });
  await loaded;
  const evaluated = await page.send('Runtime.evaluate', { expression: FIT, awaitPromise: true, returnByValue: true });
  if (evaluated.exceptionDetails) throw new Error(evaluated.exceptionDetails.text);
  const { failed, sizes } = evaluated.result.value;
  if (failed.length) throw new Error(`font failed to load: ${failed.join(', ')}`);

  // Every glyph must come from a downloaded font; a system fallback (or a
  // missing-glyph box) means the card would differ from machine to machine.
  const { root } = await page.send('DOM.getDocument', { depth: -1 });
  const { nodeIds } = await page.send('DOM.querySelectorAll', { nodeId: root.nodeId, selector: 'text' });
  const fonts = new Set();
  for (let i = 0; i < nodeIds.length; i += 1) {
    const used = (await page.send('CSS.getPlatformFontsForNode', { nodeId: nodeIds[i] })).fonts;
    const system = used.filter((f) => !f.isCustomFont);
    if (!used.length || system.length) {
      throw new Error(`"${sizes[i].text}" used a system font: ${system.map((f) => f.familyName).join(', ') || 'none reported'}`);
    }
    used.forEach((f) => fonts.add(f.familyName));
  }
  const shot = await page.send('Page.captureScreenshot', { format: 'png' });
  return { png: Buffer.from(shot.data, 'base64'), sizes, fonts: [...fonts] };
}

// ---- PNG -----------------------------------------------------------------
// Decodes 8-bit truecolour, truecolour+alpha and palette images to RGB.
function decodePng(buf) {
  let type;
  let width;
  let height;
  let palette;
  const data = [];
  for (let at = 8; at < buf.length;) {
    const length = buf.readUInt32BE(at);
    const name = buf.toString('ascii', at + 4, at + 8);
    const body = buf.subarray(at + 8, at + 8 + length);
    if (name === 'IHDR') {
      width = body.readUInt32BE(0);
      height = body.readUInt32BE(4);
      type = body[9];
      if (body[8] !== 8 || body[12] !== 0 || ![2, 3, 6].includes(type)) throw new Error('unsupported PNG');
    }
    if (name === 'PLTE') palette = body;
    if (name === 'IDAT') data.push(body);
    at += 12 + length;
  }
  const bpp = { 2: 3, 3: 1, 6: 4 }[type];
  const stride = width * bpp;
  const raw = zlib.inflateSync(Buffer.concat(data));
  const px = Buffer.alloc(stride * height);
  for (let y = 0; y < height; y += 1) {
    const filter = raw[y * (stride + 1)];
    for (let x = 0; x < stride; x += 1) {
      const at = y * stride + x;
      const a = x >= bpp ? px[at - bpp] : 0;
      const b = y ? px[at - stride] : 0;
      const c = y && x >= bpp ? px[at - stride - bpp] : 0;
      px[at] = raw[y * (stride + 1) + 1 + x] + predict(filter, a, b, c);
    }
  }
  const rgb = Buffer.alloc(width * height * 3);
  for (let i = 0; i < width * height; i += 1) {
    if (type === 3) palette.copy(rgb, i * 3, px[i] * 3, px[i] * 3 + 3);
    else px.copy(rgb, i * 3, i * bpp, i * bpp + 3);
  }
  return { width, height, rgb };
}

function predict(filter, a, b, c) {
  if (filter === 1) return a;
  if (filter === 2) return b;
  if (filter === 3) return (a + b) >> 1;
  if (filter === 4) {
    const p = a + b - c;
    const pa = Math.abs(p - a);
    const pb = Math.abs(p - b);
    const pc = Math.abs(p - c);
    if (pa <= pb && pa <= pc) return a;
    return pb <= pc ? b : c;
  }
  return 0;
}

// Lossless truecolour PNG with per-row filtering (smaller than Chrome's).
function encodePng({ width, height, rgb }) {
  const stride = width * 3;
  const raw = Buffer.alloc((stride + 1) * height);
  const row = Buffer.alloc(stride);
  for (let y = 0; y < height; y += 1) {
    let best = Infinity;
    for (let filter = 0; filter < 5; filter += 1) {
      let cost = 0;
      for (let x = 0; x < stride; x += 1) {
        const at = y * stride + x;
        const a = x >= 3 ? rgb[at - 3] : 0;
        const b = y ? rgb[at - stride] : 0;
        const c = y && x >= 3 ? rgb[at - stride - 3] : 0;
        row[x] = rgb[at] - predict(filter, a, b, c);
        cost += row[x] < 128 ? row[x] : 256 - row[x];
      }
      if (cost < best) {
        best = cost;
        raw[y * (stride + 1)] = filter;
        row.copy(raw, y * (stride + 1) + 1);
      }
    }
  }
  const chunk = (name, body) => {
    const out = Buffer.alloc(12 + body.length);
    out.writeUInt32BE(body.length, 0);
    out.write(name, 4, 'ascii');
    body.copy(out, 8);
    out.writeUInt32BE(zlib.crc32(out.subarray(4, 8 + body.length)), 8 + body.length);
    return out;
  };
  const head = Buffer.alloc(13);
  head.writeUInt32BE(width, 0);
  head.writeUInt32BE(height, 4);
  head.set([8, 2, 0, 0, 0], 8);
  return Buffer.concat([Buffer.from('89504e470d0a1a0a', 'hex'), chunk('IHDR', head),
    chunk('IDAT', zlib.deflateSync(raw, { level: 9 })), chunk('IEND', Buffer.alloc(0))]);
}

// Largest channel difference outside the painted boxes (0 = artwork untouched).
function artworkDrift(before, after, boxes) {
  let worst = 0;
  for (let y = 0; y < H; y += 1) {
    for (let x = 0; x < W; x += 1) {
      if (boxes.some(([bx, by, bw, bh]) => x >= bx && x < bx + bw && y >= by && y < by + bh)) continue;
      for (let c = 0; c < 3; c += 1) {
        const at = (y * W + x) * 3 + c;
        worst = Math.max(worst, Math.abs(before.rgb[at] - after.rgb[at]));
      }
    }
  }
  return worst;
}

// ---- build ---------------------------------------------------------------
async function main() {
  const apps = process.argv.slice(2).length ? process.argv.slice(2) : Object.keys(SPEC);
  const unknown = apps.filter((a) => !SPEC[a]);
  if (unknown.length) throw new Error(`unknown app: ${unknown.join(', ')}`);

  const css = fontCss(fontsDir());
  const work = fs.mkdtempSync(path.join(os.tmpdir(), 'og-cards-'));
  const chrome = startChrome(path.join(work, 'profile'));
  try {
    const page = await openPage(chrome);
    for (const app of apps) {
      const pub = path.join(ROOT, 'apps', app, 'public');
      const base = fs.readFileSync(path.join(pub, 'og-image.png'));
      if (sha256(base) !== BASE_SHA[app]) {
        throw new Error(`${app}/public/og-image.png is not the image the layout was measured on `
          + '(scripts/gen-icons.py overwrites it): restore it with git checkout, or re-measure SPEC');
      }
      const card = require(path.join(ROOT, 'apps', app, 'og-card.js'));
      const original = decodePng(base);
      for (const lang of LANGS) {
        const out = path.join(pub, `og-image-${lang}.png`);
        if (SPEC[app].copy.includes(lang)) {
          fs.writeFileSync(out, base);
          console.log(`${app} ${lang}: copy of og-image.png, ${base.length} bytes`);
          continue;
        }
        const html = path.join(work, `${app}-${lang}.html`);
        fs.writeFileSync(html, pageHtml(app, lang, card, `data:image/png;base64,${base.toString('base64')}`, css));
        const shot = await render(page, html);
        const image = decodePng(shot.png);
        if (image.width !== W || image.height !== H) throw new Error(`${app} ${lang}: ${image.width}x${image.height}`);
        const drift = artworkDrift(original, image, SPEC[app].erase);
        if (drift > 1) throw new Error(`${app} ${lang}: artwork changed outside the text boxes (${drift})`);
        const png = encodePng(image);
        if (png.length > MAX_BYTES) throw new Error(`${app} ${lang}: ${png.length} bytes > ${MAX_BYTES}`);
        fs.writeFileSync(out, png);
        const shrunk = shot.sizes.filter((s) => s.size < s.from).map((s) => `"${s.text}" ${s.from}->${s.size}px`);
        console.log(`${app} ${lang}: ${png.length} bytes, artwork drift ${drift}, fonts ${shot.fonts.join(' + ')}`
          + `${shrunk.length ? `, shrunk ${shrunk.join('; ')}` : ''}`);
      }
    }
  } finally {
    await chrome.close();
    fs.rmSync(work, { recursive: true, force: true });
  }
}

main().catch((e) => {
  console.error(e.message);
  process.exitCode = 1;
});
