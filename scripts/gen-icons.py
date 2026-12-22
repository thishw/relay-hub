#!/usr/bin/env python3
"""Generate favicon sets (SVG + PNG + ICO + manifest + OG image) for the 5 relay apps + hub.
Designs are original re-draws inspired by each service's look — no official
artwork is copied. PIL + DejaVu fonts only."""
import os, json, math
from PIL import Image, ImageDraw, ImageFont

APPS = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'apps')
BOLD = '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'
REG = '/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf'

_FONT_PATHS = [
    '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',
    '/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf',
    '/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf',
    '/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf',
]

def font(size, bold=True):
    for p in _FONT_PATHS:
        try:
            return ImageFont.truetype(p, size)
        except OSError:
            continue
    return ImageFont.load_default(size)

def draw_muse(d, s):
    """Jolly-like: cream furry blob + blue M. s = canvas size."""
    cx, cy, r = s * 0.5, s * 0.54, s * 0.40
    # fur bumps
    for ang in (200, 250, 290, 340, 20, 70, 110, 160):
        bx = cx + math.cos(math.radians(ang)) * r * 0.92
        by = cy + math.sin(math.radians(ang)) * r * 0.92
        br = r * 0.22
        d.ellipse([bx - br, by - br, bx + br, by + br], fill='#EFDDB6')
    d.ellipse([cx - r, cy - r, cx + r, cy + r], fill='#F5E6C4')
    d.ellipse([cx - r, cy - r, cx + r, cy + r], outline='#E3CFA0', width=max(2, s // 64))
    # rosy cheeks
    cr = r * 0.14
    d.ellipse([cx - r * 0.62 - cr, cy + r * 0.12 - cr, cx - r * 0.62 + cr, cy + r * 0.12 + cr], fill='#F2B8A0')
    d.ellipse([cx + r * 0.62 - cr, cy + r * 0.12 - cr, cx + r * 0.62 + cr, cy + r * 0.12 + cr], fill='#F2B8A0')
    if s >= 48:
        # eyes + smile (only visible at larger sizes)
        er = r * 0.09
        d.ellipse([cx - r * 0.34 - er, cy - r * 0.28 - er, cx - r * 0.34 + er, cy - r * 0.28 + er], fill='#191F28')
        d.ellipse([cx + r * 0.34 - er, cy - r * 0.28 - er, cx + r * 0.34 + er, cy - r * 0.28 + er], fill='#191F28')
        d.arc([cx - r * 0.28, cy - r * 0.12, cx + r * 0.28, cy + r * 0.28], 10, 170, fill='#191F28', width=max(2, s // 48))
    # blue M on chest — small enough and low enough to clear the smile
    f = font(int(r * 0.72))
    d.text((cx, cy + r * 0.58), 'M', font=f, fill='#3182F6', anchor='mm')

def draw_pickle(d, s):
    """Hollow black bean oval + bright-green four-leaf blob (eyes only)."""
    # bean outline: thick ellipse, tilted
    layer = Image.new('RGBA', (s, s), (0, 0, 0, 0))
    ld = ImageDraw.Draw(layer)
    ld.ellipse([s * 0.10, s * 0.16, s * 0.90, s * 0.84], outline='#191F28', width=max(3, s // 16))
    layer = layer.rotate(18, resample=Image.BICUBIC, center=(s / 2, s / 2))
    d._image.paste(layer, (0, 0), layer)
    # four-leaf blob in the middle
    cx, cy, r = s * 0.5, s * 0.5, s * 0.30
    for dx, dy in ((-0.55, -0.55), (0.55, -0.55), (-0.55, 0.55), (0.55, 0.55)):
        bx, by, br = cx + dx * r, cy + dy * r, r * 0.62
        d.ellipse([bx - br, by - br, bx + br, by + br], fill='#58B368')
    d.ellipse([cx - r, cy - r, cx + r, cy + r], fill='#58B368')
    # two large black vertical oval eyes + white highlights
    for ex in (-0.32, 0.32):
        exx = cx + ex * r
        d.ellipse([exx - r * 0.16, cy - r * 0.42, exx + r * 0.16, cy + r * 0.42], fill='#191F28')
        d.ellipse([exx - r * 0.10, cy - r * 0.38, exx + r * 0.02, cy - r * 0.26], fill='#FFFFFF')

def draw_vooy(d, s):
    """Mint circle + white 'vooy' (large) / 'v' (small)."""
    d.ellipse([s * 0.04, s * 0.04, s * 0.96, s * 0.96], fill='#14B8A6')
    if s >= 96:
        f = font(int(s * 0.34))
        d.text((s * 0.5, s * 0.52), 'vooy', font=f, fill='#FFFFFF', anchor='mm')
    else:
        f = font(int(s * 0.62))
        d.text((s * 0.5, s * 0.54), 'v', font=f, fill='#FFFFFF', anchor='mm')

def draw_hub(d, s):
    """Neutral hub mark: four coloured dots around a centre."""
    d.ellipse([s*0.06, s*0.06, s*0.94, s*0.94], fill='#F2F4F6')
    cols = ['#3182F6', '#58B368', '#14B8A6', '#191F28']
    for (dx, dy), c in zip(((-0.28,-0.28),(0.28,-0.28),(-0.28,0.28),(0.28,0.28)), cols):
        cx, cy, r = s*0.5+dx*s, s*0.5+dy*s, s*0.13
        d.ellipse([cx-r, cy-r, cx+r, cy+r], fill=c)
    d.ellipse([s*0.5-s*0.07, s*0.5-s*0.07, s*0.5+s*0.07, s*0.5+s*0.07], fill='#FFFFFF')

def draw_instinct(d, s):
    """Black circle + stick figure + green underline."""
    w = max(3, s // 14)
    d.ellipse([s * 0.08, s * 0.06, s * 0.92, s * 0.90], outline='#191F28', width=w)
    cx = s * 0.5
    hr = s * 0.10
    d.ellipse([cx - hr, s * 0.24 - hr, cx + hr, s * 0.24 + hr], fill='#191F28')
    d.line([cx, s * 0.36, cx, s * 0.62], fill='#191F28', width=w)
    d.line([cx - s * 0.16, s * 0.46, cx + s * 0.16, s * 0.46], fill='#191F28', width=w)
    d.line([cx, s * 0.62, cx - s * 0.14, s * 0.80], fill='#191F28', width=w)
    d.line([cx, s * 0.62, cx + s * 0.14, s * 0.80], fill='#191F28', width=w)
    d.line([s * 0.30, s * 0.94, s * 0.70, s * 0.94], fill='#5A9E6F', width=max(3, s // 24))

def draw_bird(d, s):
    """Geometric bird in Naver green — original motif, not official artwork."""
    d.ellipse([s*0.04, s*0.04, s*0.96, s*0.96], fill='#03C75A')
    # tail
    d.polygon([(s*0.26, s*0.66), (s*0.12, s*0.80), (s*0.30, s*0.76)], fill='#FFFFFF')
    # body (tilted ellipse via polygon approximation is overkill; plain ellipse)
    d.ellipse([s*0.24, s*0.44, s*0.72, s*0.80], fill='#FFFFFF')
    # head
    d.ellipse([s*0.52, s*0.24, s*0.80, s*0.52], fill='#FFFFFF')
    # beak
    d.polygon([(s*0.76, s*0.34), (s*0.92, s*0.42), (s*0.76, s*0.48)], fill='#FFB020')
    # eye
    r = max(1.5, s*0.028)
    cx, cy = s*0.68, s*0.37
    d.ellipse([cx-r, cy-r, cx+r, cy+r], fill='#191F28')
    # wing
    d.ellipse([s*0.34, s*0.52, s*0.60, s*0.70], fill='#B9EACB')

DRAW = {'muse': draw_muse, 'pickle': draw_pickle, 'vooy': draw_vooy, 'instinct': draw_instinct, 'bird': draw_bird, 'hub': draw_hub}
BG = {'muse': '#FFF8EC', 'pickle': '#FBFBF7', 'vooy': '#FFFFFF', 'instinct': '#FFFFFF', 'bird': '#FFFFFF', 'hub': '#F2F4F6'}
THEME = {'muse': '#3182F6', 'pickle': '#1C6B3A', 'vooy': '#14B8A6', 'instinct': '#191F28', 'bird': '#03C75A', 'hub': '#3182F6'}
NAME = {
    'muse': ('Muse Code Relay', 'Muse Relay', 'Muse invite code pool — draw a random Muse invite code.'),
    'pickle': ('Pickle Code Relay', 'Pickle Relay', 'Pickle invite code pool — draw a random Pickle invite code.'),
    'vooy': ('Vooy Code Relay', 'Vooy Relay', 'Vooy invite code pool — draw a random Vooy invite code.'),
    'instinct': ('Instinct Invite Relay', 'Instinct Relay', 'Instinct invite link pool — draw a random Instinct invite link.'),
    'bird': ('Bird Code Relay', 'Bird Relay', 'Naver Bird invite link pool — draw a random Bird invite link.'),
    'hub': ('Relay Hub', 'Relay Hub', 'One hub for five invite relays — Muse, Pickle, Vooy, Instinct and Bird.'),
}

SVG = {
'muse': '''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#FFF8EC"/><ellipse cx="32" cy="34" rx="25" ry="24" fill="#F5E6C4" stroke="#E3CFA0" stroke-width="1.5"/><circle cx="21" cy="28" r="2.4" fill="#191F28"/><circle cx="43" cy="28" r="2.4" fill="#191F28"/><circle cx="15" cy="38" r="3" fill="#F2B8A0"/><circle cx="49" cy="38" r="3" fill="#F2B8A0"/><path d="M26 36 Q32 42 38 36" stroke="#191F28" stroke-width="2" fill="none" stroke-linecap="round"/><text x="32" y="54" font-family="sans-serif" font-size="22" font-weight="bold" fill="#3182F6" text-anchor="middle">M</text></svg>''',
'pickle': '''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#FBFBF7"/><ellipse cx="32" cy="32" rx="26" ry="22" fill="none" stroke="#191F28" stroke-width="4" transform="rotate(18 32 32)"/><g fill="#58B368"><circle cx="24" cy="24" r="9"/><circle cx="40" cy="24" r="9"/><circle cx="24" cy="40" r="9"/><circle cx="40" cy="40" r="9"/><circle cx="32" cy="32" r="11"/></g><ellipse cx="26" cy="31" rx="2.6" ry="6" fill="#191F28"/><ellipse cx="38" cy="31" rx="2.6" ry="6" fill="#191F28"/><circle cx="25" cy="27" r="1.1" fill="#fff"/><circle cx="37" cy="27" r="1.1" fill="#fff"/></svg>''',
'vooy': '''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#FFFFFF"/><circle cx="32" cy="32" r="28" fill="#14B8A6"/><text x="32" y="41" font-family="sans-serif" font-size="20" font-weight="bold" fill="#FFFFFF" text-anchor="middle">vooy</text></svg>''',
'hub': '''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#F2F4F6"/><circle cx="20" cy="20" r="8" fill="#3182F6"/><circle cx="44" cy="20" r="8" fill="#58B368"/><circle cx="20" cy="44" r="8" fill="#14B8A6"/><circle cx="44" cy="44" r="8" fill="#191F28"/><circle cx="32" cy="32" r="5" fill="#FFFFFF"/></svg>''',
'bird': '''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#FFFFFF"/><circle cx="32" cy="32" r="28" fill="#03C75A"/><path d="M17 42 L8 51 L19 49 Z" fill="#FFFFFF"/><ellipse cx="30" cy="40" rx="15" ry="11" fill="#FFFFFF" transform="rotate(-18 30 40)"/><circle cx="42" cy="24" r="9" fill="#FFFFFF"/><path d="M49 22 L59 26 L49 30 Z" fill="#FFB020"/><circle cx="44" cy="23" r="2" fill="#191F28"/><path d="M20 36 Q28 29 36 35 Q28 41 20 36 Z" fill="#03C75A" opacity="0.5"/></svg>''',
'instinct': '''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#FFFFFF"/><circle cx="32" cy="30" r="25" fill="none" stroke="#191F28" stroke-width="3.5"/><circle cx="32" cy="20" r="4" fill="#191F28"/><line x1="32" y1="25" x2="32" y2="40" stroke="#191F28" stroke-width="3.5" stroke-linecap="round"/><line x1="22" y1="31" x2="42" y2="31" stroke="#191F28" stroke-width="3.5" stroke-linecap="round"/><line x1="32" y1="40" x2="24" y2="51" stroke="#191F28" stroke-width="3.5" stroke-linecap="round"/><line x1="32" y1="40" x2="40" y2="51" stroke="#191F28" stroke-width="3.5" stroke-linecap="round"/><line x1="20" y1="58" x2="44" y2="58" stroke="#5A9E6F" stroke-width="3" stroke-linecap="round"/></svg>''',
}

def make(app):
    pub = os.path.join(APPS, app, 'public')
    os.makedirs(pub, exist_ok=True)
    name, short, desc = NAME[app]
    # SVG favicon
    open(os.path.join(pub, 'favicon.svg'), 'w').write(SVG[app])
    # PNGs
    for size in (16, 32, 180, 192, 512):
        img = Image.new('RGBA', (size, size), BG[app])
        d = ImageDraw.Draw(img)
        DRAW[app](d, size)
        img = img.convert('RGB')
        fn = {16: 'favicon-16x16.png', 32: 'favicon-32x32.png', 180: 'apple-touch-icon.png',
              192: 'android-chrome-192x192.png', 512: 'android-chrome-512x512.png'}[size]
        img.save(os.path.join(pub, fn))
    # favicon.ico (16/32/48)
    ico = Image.new('RGBA', (48, 48), BG[app])
    d = ImageDraw.Draw(ico)
    DRAW[app](d, 48)
    ico.convert('RGB').save(os.path.join(pub, 'favicon.ico'),
                            sizes=[(16, 16), (32, 32), (48, 48)])
    # OG image 1200x630 — mark on the left, text on the right, never overlapping.
    # Icon zone x 70..430, text zone x 480..1130 (650px wide); text is wrapped
    # and font sizes shrink until every line fits the zone.
    og = Image.new('RGB', (1200, 630), BG[app])
    od = ImageDraw.Draw(og)
    icon = Image.new('RGBA', (360, 360), BG[app])
    idd = ImageDraw.Draw(icon)
    DRAW[app](idd, 360)
    og.paste(icon.convert('RGB'), (70, 135))
    def fit_font(text, max_w, start, bold=True):
        size = start
        while size > 20:
            f = font(size, bold=bold)
            if od.textlength(text, font=f) <= max_w:
                return f
            size -= 2
        return font(20, bold=bold)
    def wrap(text, f, max_w):
        lines, cur = [], ''
        for word in text.split(' '):
            trial = (cur + ' ' + word).strip()
            if od.textlength(trial, font=f) <= max_w:
                cur = trial
            else:
                if cur:
                    lines.append(cur)
                cur = word
        if cur:
            lines.append(cur)
        return lines
    TX, TW = 480, 650
    if app == 'hub':
        # Preserve the horizontal five-service wordmark on the share card.
        od.rectangle((0, 0, 1200, 630), fill='#FFFFFF')
        for i, color in enumerate(('#2066D4', '#39A760', '#008F88', '#454545', THEME['bird'])):
            x = 100 + i * 76
            od.ellipse((x - 23, 302, x + 23, 348), fill=color)
        for label, y, size, color in (
            (name, 342, 136, '#393939'),
            ('Muse · Pickle · Vooy · Instinct · Bird', 416, 48, '#393939'),
            ('Share invite codes and links', 512, 34, '#2066D4'),
        ):
            od.text((TX, y), label, anchor='ls', font=fit_font(label, TW, size), fill=color)
        od.line((TX, 456, TX + 70, 456), fill='#2066D4', width=4)
    else:
        tf = fit_font(name, TW, 64)
        od.text((TX, 190), name, font=tf, fill='#191F28')
        df = font(32, bold=False)
        lines = wrap(desc, df, TW)
        y = 290
        for ln in lines:
            od.text((TX, y), ln, font=df, fill='#4E5968')
            y += 44
        od.text((TX, y + 22), 'Random draw · 10 at a time · 5 languages', font=font(28, bold=False), fill='#8B95A1')
    og.save(os.path.join(pub, 'og-image.png'))
    # manifest
    manifest = {
        'name': name, 'short_name': short,
        'description': desc, 'lang': 'en' if app in ('muse', 'hub') else 'ko', 'dir': 'ltr',
        'start_url': '/', 'display': 'standalone',
        'background_color': BG[app], 'theme_color': THEME[app],
        'icons': [
            {'src': '/android-chrome-192x192.png', 'sizes': '192x192', 'type': 'image/png'},
            {'src': '/android-chrome-512x512.png', 'sizes': '512x512', 'type': 'image/png'},
            {'src': '/favicon.svg', 'sizes': 'any', 'type': 'image/svg+xml'},
        ],
    }
    open(os.path.join(pub, 'site.webmanifest'), 'w').write(json.dumps(manifest, indent=2, ensure_ascii=False))
    print(app, 'icons done:', sorted(os.listdir(pub)))

for app in ('muse', 'pickle', 'vooy', 'instinct', 'bird', 'hub'):
    make(app)
