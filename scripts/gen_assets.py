"""
gen_assets.py
Generates:
  1. public/favicon.svg  — vector favicon (AT initials, cyan/purple brand)
  2. public/favicon.ico  — raster ICO (16/32/48 px)
  3. public/og-image.webp — 1200x630 OG social preview using profile photo
"""
from PIL import Image, ImageDraw, ImageFont, ImageFilter
import os, sys

ROOT = os.path.join(os.path.dirname(__file__), '..')
PUBLIC = os.path.join(ROOT, 'public')

# ── 1. favicon.svg ───────────────────────────────────────────────────────────
svg = (
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">'
    '<defs>'
    '<linearGradient id="g" x1="0" y1="0" x2="1" y2="1">'
    '<stop offset="0%" stop-color="#00D9FF"/>'
    '<stop offset="100%" stop-color="#8B5CF6"/>'
    '</linearGradient>'
    '</defs>'
    '<rect width="32" height="32" rx="7" fill="#0D1220"/>'
    '<rect x="0.75" y="0.75" width="30.5" height="30.5" rx="6.5"'
    '      fill="none" stroke="url(#g)" stroke-width="1.5"/>'
    '<text x="4.5" y="22.5" font-family="Arial,sans-serif" font-weight="700"'
    '      font-size="14" fill="#00D9FF">A</text>'
    '<text x="16" y="22.5" font-family="Arial,sans-serif" font-weight="700"'
    '      font-size="14" fill="#8B5CF6">T</text>'
    '</svg>'
)
svg_path = os.path.join(PUBLIC, 'favicon.svg')
with open(svg_path, 'w', encoding='utf-8') as f:
    f.write(svg)
print('favicon.svg written')

# ── 2. favicon.ico (16/32/48) ────────────────────────────────────────────────
def make_frame(size):
    img = Image.new('RGBA', (size, size), (0, 0, 0, 0))
    d   = ImageDraw.Draw(img)
    r   = max(3, size // 5)
    bw  = max(1, size // 20)
    # dark background
    d.rounded_rectangle([0, 0, size - 1, size - 1], radius=r, fill=(13, 18, 32, 255))
    # cyan border
    d.rounded_rectangle(
        [bw // 2, bw // 2, size - 1 - bw // 2, size - 1 - bw // 2],
        radius=max(2, r - bw // 2),
        outline=(0, 217, 255, 180),
        width=bw,
    )
    fs = max(6, int(size * 0.44))
    try:
        font = ImageFont.truetype('C:/Windows/Fonts/arialbd.ttf', fs)
    except Exception:
        font = ImageFont.load_default()

    ba = d.textbbox((0, 0), 'A', font=font)
    bt = d.textbbox((0, 0), 'T', font=font)
    aw = ba[2] - ba[0]
    tw = bt[2] - bt[0]
    ah = ba[3] - ba[1]
    gap = int(size * 0.05)
    total = aw + gap + tw
    x0 = (size - total) // 2
    y0 = (size - ah) // 2 - ba[1]

    d.text((x0, y0), 'A', font=font, fill=(0, 217, 255, 255))
    d.text((x0 + aw + gap, y0), 'T', font=font, fill=(139, 92, 246, 255))
    return img

frames = [make_frame(s) for s in (48, 32, 16)]
ico_path = os.path.join(PUBLIC, 'favicon.ico')
frames[0].save(ico_path, format='ICO', sizes=[(48, 48), (32, 32), (16, 16)],
               append_images=frames[1:])
print('favicon.ico written (16/32/48)')

# ── 3. og-image.webp (1200x630) ──────────────────────────────────────────────
OG_W, OG_H = 1200, 630
BG   = (8, 11, 20, 255)
CYAN = (0, 217, 255)
PURP = (139, 92, 246)

og = Image.new('RGBA', (OG_W, OG_H), BG)
draw = ImageDraw.Draw(og)

# Subtle grid lines
for x in range(0, OG_W, 80):
    draw.line([(x, 0), (x, OG_H)], fill=(0, 217, 255, 12), width=1)
for y in range(0, OG_H, 80):
    draw.line([(0, y), (OG_W, y)], fill=(0, 217, 255, 12), width=1)

# Cyan glow blob — top-left quadrant
glow_l = Image.new('RGBA', (OG_W, OG_H), (0, 0, 0, 0))
gd = ImageDraw.Draw(glow_l)
gd.ellipse([(-200, -200), (550, 550)], fill=(0, 217, 255, 18))
glow_l = glow_l.filter(ImageFilter.GaussianBlur(radius=90))
og = Image.alpha_composite(og, glow_l)

# Purple glow blob — bottom-right quadrant
glow_r = Image.new('RGBA', (OG_W, OG_H), (0, 0, 0, 0))
gr = ImageDraw.Draw(glow_r)
gr.ellipse([(750, 200), (1450, 850)], fill=(139, 92, 246, 18))
glow_r = glow_r.filter(ImageFilter.GaussianBlur(radius=90))
og = Image.alpha_composite(og, glow_r)

draw = ImageDraw.Draw(og)

# ── Profile photo — right side ───────────────────────────────────────────────
prof_src = os.path.join(PUBLIC, 'profile-420.webp')
prof = Image.open(prof_src).convert('RGBA')
PROF_D = 340  # diameter
prof = prof.resize((PROF_D, PROF_D), Image.LANCZOS)

# Circular mask
mask = Image.new('L', (PROF_D, PROF_D), 0)
ImageDraw.Draw(mask).ellipse([0, 0, PROF_D - 1, PROF_D - 1], fill=255)
prof.putalpha(mask)

# Cyan ring behind photo
ring_d = PROF_D + 16
ring   = Image.new('RGBA', (ring_d, ring_d), (0, 0, 0, 0))
ImageDraw.Draw(ring).ellipse([0, 0, ring_d - 1, ring_d - 1], outline=(0, 217, 255, 120), width=3)
ring_x = OG_W - ring_d - 100
ring_y = (OG_H - ring_d) // 2
og.paste(ring, (ring_x, ring_y), ring)

prof_x = ring_x + 8
prof_y = ring_y + 8
og.paste(prof, (prof_x, prof_y), prof)

draw = ImageDraw.Draw(og)

# ── Typography — left side ────────────────────────────────────────────────────
TEXT_X = 90

try:
    font_name_bold = ImageFont.truetype('C:/Windows/Fonts/arialbd.ttf', 72)
    font_title     = ImageFont.truetype('C:/Windows/Fonts/arial.ttf',  34)
    font_sub       = ImageFont.truetype('C:/Windows/Fonts/arial.ttf',  26)
    font_url       = ImageFont.truetype('C:/Windows/Fonts/arial.ttf',  22)
except Exception:
    font_name_bold = ImageFont.load_default()
    font_title     = font_name_bold
    font_sub       = font_name_bold
    font_url       = font_name_bold

# Name — gradient simulation: draw "Ankit" in cyan, "Thakur" in purple
name_y = 170
draw.text((TEXT_X, name_y),       'Ankit ',  font=font_name_bold, fill=CYAN)
a_bbox = draw.textbbox((TEXT_X, name_y), 'Ankit ', font=font_name_bold)
draw.text((a_bbox[2], name_y),    'Thakur',  font=font_name_bold, fill=PURP)

# Title line
title_y = name_y + 90
draw.text((TEXT_X, title_y), 'Full Stack Developer & AI Engineer',
          font=font_title, fill=(248, 250, 252, 255))

# Divider line
div_y = title_y + 54
draw.line([(TEXT_X, div_y), (TEXT_X + 320, div_y)], fill=(0, 217, 255, 100), width=2)

# Sub-line
sub_y = div_y + 22
draw.text((TEXT_X, sub_y), 'React  •  Node.js  •  PostgreSQL  •  RAG / AI',
          font=font_sub, fill=(148, 163, 184, 255))

# URL badge
url_y = sub_y + 60
badge_pad = 16
url_text  = 'ankit5.netlify.app'
url_bbox  = draw.textbbox((0, 0), url_text, font=font_url)
bw2 = url_bbox[2] - url_bbox[0] + badge_pad * 2
bh2 = url_bbox[3] - url_bbox[1] + badge_pad
draw.rounded_rectangle(
    [TEXT_X, url_y, TEXT_X + bw2, url_y + bh2],
    radius=8,
    fill=(0, 217, 255, 22),
    outline=(0, 217, 255, 80),
    width=1,
)
draw.text((TEXT_X + badge_pad, url_y + badge_pad // 2 - url_bbox[1]),
          url_text, font=font_url, fill=(0, 217, 255, 220))

# Save
og_path = os.path.join(PUBLIC, 'og-image.webp')
og.convert('RGB').save(og_path, 'WEBP', quality=88, method=6)
size_kb = os.path.getsize(og_path) // 1024
print(f'og-image.webp written — {OG_W}x{OG_H}, {size_kb} KB')

print('All assets generated successfully.')
