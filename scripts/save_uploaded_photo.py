"""
save_uploaded_photo.py
Copies the uploaded photograph from the user's Downloads or Desktop
into public/photo_original.jpg for use by gen_branding_assets.py.

The uploaded file is the selfie portrait (black blazer, light shirt,
teal/glass background) provided by the user in the chat.
"""
import os, shutil, sys
from PIL import Image

ROOT   = os.path.join(os.path.dirname(__file__), '..')
PUBLIC = os.path.join(ROOT, 'public')
DEST   = os.path.join(PUBLIC, 'photo_original.jpg')

# Common locations the browser might have saved the file
CANDIDATES = [
    os.path.join(os.path.expanduser('~'), 'Downloads', 'image.jpg'),
    os.path.join(os.path.expanduser('~'), 'Downloads', 'photo.jpg'),
    os.path.join(os.path.expanduser('~'), 'Desktop', 'image.jpg'),
    os.path.join(os.path.expanduser('~'), 'Desktop', 'photo.jpg'),
    os.path.join(os.path.expanduser('~'), 'OneDrive', 'Desktop', 'image.jpg'),
    os.path.join(os.path.expanduser('~'), 'OneDrive', 'Desktop', 'photo.jpg'),
    os.path.join(os.path.expanduser('~'), 'Pictures', 'image.jpg'),
]

# Also check the project root
CANDIDATES += [
    os.path.join(ROOT, 'image.jpg'),
    os.path.join(ROOT, 'photo.jpg'),
    os.path.join(ROOT, 'photo_original.jpg'),
]

for c in CANDIDATES:
    if os.path.exists(c):
        try:
            img = Image.open(c)
            img.verify()
        except Exception:
            continue
        shutil.copy2(c, DEST)
        img2 = Image.open(DEST)
        print(f'Saved photo from: {c}')
        print(f'  -> {DEST}')
        print(f'  size: {img2.size}, mode: {img2.mode}')
        sys.exit(0)

print('Could not auto-locate the uploaded photo.')
print('Please copy it manually to:')
print(f'  {DEST}')
print('Then re-run gen_branding_assets.py')
sys.exit(1)
