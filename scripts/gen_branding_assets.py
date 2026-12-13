"""
gen_branding_assets.py
======================
Generates all optimised branding assets from two official sources:

  SOURCE A: public/Logo_AT.png     — metallic AT logo  (1536x1024, RGBA)
  SOURCE B: public/image000.jpg    — official portrait  (489x510,  RGB)

Non-destructive rules for the photograph:
  - Crop, resize, convert format, compress ONLY
  - No colour grading, no filters, no face enhancement, no AI processing
  - Face and expression preserved exactly as in the original

Outputs
-------
  public/logo-at.webp        Navbar logo, transparent bg, h=36px
  public/logo-at-2x.webp     @2x for high-DPI, h=72px
  public/favicon.svg         SVG favicon wrapping embedded raster logo
  public/favicon.ico         ICO with 16/32/48px frames
  public/favicon-192.png     192px PNG for apple-touch-icon / PWA
  public/profile.webp        Full portrait (900px tall max), quality 90
  public/profile-420.webp    420x420 square crop, face centred
  public/profile-280.webp    280x280 square crop
  public/profile-140.webp    140x140 square crop
  public/og-image.webp       1200x630 social preview
"""

import os, sys, io, base64
from PIL import Image, ImageDraw, ImageFont, ImageFilter

ROOT   = os.path.join(os.path.dirname(__file__), '..')
PUBLIC = os.path.join(ROOT, 'public')

def p(name):  return os.path.join(PUBLIC, name)
def kb(path): return round(os.path.getsize(path) / 1024)

def save_webp(img, path, quality=88):
    img.save(path, 'WEBP', quality=quality, method=6)
    print(f'  wrote  {os.path.basename(path):<25}  {img.size[0]}x{img.size[1]}  {kb(path)} KB')

# ── Validate sources ─────────────────────────────────────────────────────────
logo_src  = p('Logo_AT.png')
photo_src = p('image000.jpg')

for src in (logo_src, photo_src):
    if not os.path.exists(src):
        sys.exit(f'ERROR: {src} not found')

logo_orig  = Image.open(logo_src).convert('RGBA')
photo_orig = Image.open(photo_src).convert('RGB')

print(f'\nSource A — Logo  : {logo_orig.size}  {logo_orig.mode}  {kb(logo_src)} KB')
print(f'Source B — Photo : {photo_orig.size}  {photo_orig.mode}  {kb(photo_src)} KB\n')

# ════════════════════════════════════════════════════════════════════════════
# 1.  AT LOGO ASSETS
# ════════════════════════════════════════════════════════════════════════════
print('[1] Logo assets')

def remove_dark_bg(img, threshold=50):
    """
    Make near-black pixels (the logo's dark navy background) transparent.
    Threshold is applied per-channel: R < t, G < t, B < t+20.
    Metallic highlight pixels (bright greys/whites) are preserved.
    """
    out  = img.copy().convert('RGBA')
    data = out.load()
    w, h = out.size
    for y in range(h):
        for x in range(w):
            r, g, b, a = data[x, y]
            if r < threshold and g < threshold and b < threshold + 20:
                data[x, y] = (r, g, b, 0)
    return out

logo_nobg = remove_dark_bg(logo_orig, threshold=50)

# Tight-crop to non-transparent bounding box
bbox = logo_nobg.getbbox()
if bbox:
    logo_nobg = logo_nobg.crop(bbox)
print(f'  logo after bg-removal + crop: {logo_nobg.size}')

# --- Navbar logo: height 36 px, width proportional ---
NAV_H = 36
nav_w = round(logo_nobg.width * NAV_H / logo_nobg.height)
save_webp(logo_nobg.resize((nav_w, NAV_H), Image.LANCZOS),   p('logo-at.webp'),    quality=90)
save_webp(logo_nobg.resize((nav_w*2, NAV_H*2), Image.LANCZOS), p('logo-at-2x.webp'), quality=90)

# --- Favicon square: crop to centre square ---
sq = min(logo_nobg.size)
cx = logo_nobg.width  // 2
cy = logo_nobg.height // 2
half = sq // 2
logo_sq = logo_nobg.crop((cx - half, cy - half, cx + half, cy + half))

# ICO: 16/32/48
frames = [logo_sq.resize((s, s), Image.LANCZOS) for s in (48, 32, 16)]
ico_path = p('favicon.ico')
frames[0].save(ico_path, format='ICO', sizes=[(48,48),(32,32),(16,16)],
               append_images=frames[1:])
print(f'  wrote  favicon.ico             16/32/48 px  {kb(ico_path)} KB')

# favicon-192.png (PWA / apple-touch-icon)
logo_192     = logo_sq.resize((192, 192), Image.LANCZOS)
path_192     = p('favicon-192.png')
logo_192.save(path_192, 'PNG', optimize=True)
print(f'  wrote  favicon-192.png         192x192  {kb(path_192)} KB')

# favicon.svg: embed 64px PNG data-URI inside SVG
# This preserves the metallic raster design at every display size
buf = io.BytesIO()
logo_sq.resize((64, 64), Image.LANCZOS).save(buf, 'PNG')
b64 = base64.b64encode(buf.getvalue()).decode()
svg = (
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">'
    '<rect width="64" height="64" rx="12" fill="#080B14"/>'
    f'<image href="data:image/png;base64,{b64}" x="2" y="2" width="60" height="60"/>'
    '</svg>'
)
with open(p('favicon.svg'), 'w', encoding='utf-8') as f:
    f.write(svg)
print(f'  wrote  favicon.svg             embedded-raster  {kb(p("favicon.svg"))} KB')

# ════════════════════════════════════════════════════════════════════════════
# 2.  PROFILE PHOTOGRAPH ASSETS  —  NON-DESTRUCTIVE ONLY
#
# image000.jpg is 489x510: portrait, face centred, marble background.
# The face occupies roughly the top 80% of the image.
# Square crop strategy:
#   - Side = width of original (489px) — the narrower dimension
#   - Anchored at x=0 (image is already well-centred horizontally)
#   - y anchored at 0 (top) so the full head is included in the crop
# No colour adjustment, no background removal, no face modification.
# ════════════════════════════════════════════════════════════════════════════
print('\n[2] Profile photo assets  (crop / resize / compress ONLY — no face changes)')

pw, ph = photo_orig.size
print(f'  original: {pw}x{ph}')

# --- profile.webp: full portrait, longest edge capped at 900px ---
scale = min(1.0, 900 / max(pw, ph))
full_w = round(pw * scale)
full_h = round(ph * scale)
prof_full = photo_orig.resize((full_w, full_h), Image.LANCZOS)
save_webp(prof_full, p('profile.webp'), quality=90)

# --- Square crop for profile-NNN sizes ---
# Side = min(width, height) so we don't go outside the image
sq_side = min(pw, ph)          # 489 px
sq_x    = (pw - sq_side) // 2  # 0 — already centred
sq_y    = 0                    # start from top to include full head
sq_crop = photo_orig.crop((sq_x, sq_y, sq_x + sq_side, sq_y + sq_side))
print(f'  square crop: {sq_crop.size} at offset ({sq_x}, {sq_y})')

for size, fname in [(420, 'profile-420.webp'), (280, 'profile-280.webp'), (140, 'profile-140.webp')]:
    r = sq_crop.resize((size, size), Image.LANCZOS).convert('RGBA')
    save_webp(r, p(fname), quality=88)

# ════════════════════════════════════════════════════════════════════════════
# 3.  OG IMAGE  1200 × 630
# ════════════════════════════════════════════════════════════════════════════
print('\n[3] OG image (1200x630)')

OG_W, OG_H  = 1200, 630
BG          = (8, 11, 20, 255)
CYAN        = (0, 217, 255)
PURP        = (139, 92, 246)
WHITE       = (248, 250, 252, 255)
GREY        = (148, 163, 184, 255)

og = Image.new('RGBA', (OG_W, OG_H), BG)
draw = ImageDraw.Draw(og)

# Subtle grid
for x in range(0, OG_W, 80):
    draw.line([(x, 0), (x, OG_H)], fill=(0, 217, 255, 10), width=1)
for y in range(0, OG_H, 80):
    draw.line([(0, y), (OG_W, y)], fill=(0, 217, 255, 10), width=1)

# Glow blobs
def glow_blob(canvas, xy, color_rgb, alpha, radius):
    g = Image.new('RGBA', canvas.size, (0,0,0,0))
    ImageDraw.Draw(g).ellipse(xy, fill=(*color_rgb, alpha))
    return Image.alpha_composite(canvas, g.filter(ImageFilter.GaussianBlur(radius)))

og = glow_blob(og, [(-120,-120),(500,500)], CYAN, 15, 80)
og = glow_blob(og, [(820,180),(1500,900)],  PURP, 15, 80)
draw = ImageDraw.Draw(og)

# --- Photo: right side ---
PROF_D   = 330
prof_og  = sq_crop.resize((PROF_D, PROF_D), Image.LANCZOS).convert('RGBA')

# Circular mask — no face modification, purely a shape mask
circ = Image.new('L', (PROF_D, PROF_D), 0)
ImageDraw.Draw(circ).ellipse([0, 0, PROF_D-1, PROF_D-1], fill=255)
prof_og.putalpha(circ)

# Cyan ring behind photo
ring_d = PROF_D + 14
ring   = Image.new('RGBA', (ring_d, ring_d), (0,0,0,0))
ImageDraw.Draw(ring).ellipse([0, 0, ring_d-1, ring_d-1],
                              outline=(*CYAN, 120), width=3)
rx = OG_W - ring_d - 85
ry = (OG_H - ring_d) // 2
og.paste(ring,    (rx, ry),     ring)
og.paste(prof_og, (rx+7, ry+7), prof_og)

# AT logo above photo
LOGO_H_OG = 50
lw = round(logo_nobg.width * LOGO_H_OG / logo_nobg.height)
logo_og = logo_nobg.resize((lw, LOGO_H_OG), Image.LANCZOS)
lx = rx + (ring_d - lw) // 2
ly = ry - LOGO_H_OG - 16
if ly < 8: ly = 8
og.paste(logo_og, (lx, ly), logo_og)

# --- Typography: left side ---
TX = 80
try:
    fn_name  = ImageFont.truetype('C:/Windows/Fonts/arialbd.ttf', 70)
    fn_title = ImageFont.truetype('C:/Windows/Fonts/arial.ttf',   32)
    fn_sub   = ImageFont.truetype('C:/Windows/Fonts/arial.ttf',   24)
    fn_url   = ImageFont.truetype('C:/Windows/Fonts/arial.ttf',   20)
except Exception:
    fn_name = fn_title = fn_sub = fn_url = ImageFont.load_default()

NAME_Y = 165
draw.text((TX, NAME_Y), 'Ankit ',  font=fn_name, fill=CYAN)
ab = draw.textbbox((TX, NAME_Y), 'Ankit ', font=fn_name)
draw.text((ab[2], NAME_Y), 'Thakur', font=fn_name, fill=PURP)

TITLE_Y = NAME_Y + 88
draw.text((TX, TITLE_Y), 'Full Stack Developer', font=fn_title, fill=WHITE)

DIV_Y = TITLE_Y + 52
draw.line([(TX, DIV_Y), (TX + 300, DIV_Y)], fill=(*CYAN, 90), width=2)

SUB_Y = DIV_Y + 20
draw.text((TX, SUB_Y), 'React  •  Node.js  •  PostgreSQL  •  AI / RAG',
          font=fn_sub, fill=GREY)

URL_Y   = SUB_Y + 58
url_txt = 'ankit5.netlify.app'
ub      = draw.textbbox((0, 0), url_txt, font=fn_url)
bw2     = ub[2] - ub[0] + 28
bh2     = ub[3] - ub[1] + 14
draw.rounded_rectangle([TX, URL_Y, TX+bw2, URL_Y+bh2],
                        radius=7, fill=(*CYAN, 20), outline=(*CYAN, 70), width=1)
draw.text((TX+14, URL_Y+7-ub[1]), url_txt, font=fn_url, fill=(*CYAN, 210))

og_path = p('og-image.webp')
og.convert('RGB').save(og_path, 'WEBP', quality=88, method=6)
print(f'  wrote  og-image.webp            1200x630  {kb(og_path)} KB')

# ════════════════════════════════════════════════════════════════════════════
# Summary
# ════════════════════════════════════════════════════════════════════════════
print('\n' + '─'*55)
print('Asset generation complete. Files in public/:')
outputs = [
    'logo-at.webp','logo-at-2x.webp','favicon.svg','favicon.ico',
    'favicon-192.png','profile.webp','profile-420.webp',
    'profile-280.webp','profile-140.webp','og-image.webp',
]
for name in outputs:
    fp = p(name)
    status = f'{kb(fp)} KB' if os.path.exists(fp) else 'MISSING'
    print(f'  {name:<25}  {status}')
print('─'*55)
