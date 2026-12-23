import sys, numpy as np
from PIL import Image, ImageFilter
src, out = sys.argv[1], sys.argv[2]
R_WORD, R_TAG = float(sys.argv[3]), float(sys.argv[4])
SHORT = len(sys.argv) > 5 and sys.argv[5] == 'court'
im = Image.open(src).convert('RGBA')
def crop(box):
    c = im.crop(box); return c.crop(c.getbbox())
tree = crop((0, 0, 900, 1050))
word = crop((1036, 0, 2880, 650))
tag1 = crop((1036, 650, 2880, 836))
tag2 = crop((1036, 836, 2880, 1050))
def scale(img, w):
    return img.resize((round(w), round(img.height * w / img.width)), Image.LANCZOS)
def clean(img, blur, k=3.0):
    # lisse les bords : flou prémultiplié puis recontraste de l'alpha (supprime le crénelage et les pixels parasites)
    a = np.asarray(img, dtype=np.float32) / 255.0
    pre = a.copy(); pre[..., :3] *= a[..., 3:4]
    pim = Image.fromarray((pre * 255).astype(np.uint8), 'RGBA').filter(ImageFilter.GaussianBlur(blur))
    b = np.asarray(pim, dtype=np.float32) / 255.0
    al = b[..., 3:4]; rgb = np.where(al > 1e-3, b[..., :3] / np.maximum(al, 1e-3), 0)
    al2 = np.clip((al - 0.5) * k + 0.5, 0, 1)
    al2 = np.where(al > 0.04, al2, 0)
    out = np.concatenate([np.clip(rgb, 0, 1), al2], axis=2)
    return Image.fromarray((out * 255).round().astype(np.uint8), 'RGBA')
def bold(img, r):
    # fake bold: stamp the piece on itself within a disk of radius r (keeps colours)
    if r <= 0: return img
    pad = int(np.ceil(r)) + 2
    base = Image.new('RGBA', (img.width + 2*pad, img.height + 2*pad), (0,0,0,0))
    pts = [(dx, dy) for dx in range(-pad, pad+1) for dy in range(-pad, pad+1) if dx*dx+dy*dy <= r*r]
    for dx, dy in pts: base.alpha_composite(img, (pad+dx, pad+dy))
    return base.crop(base.getbbox())
W = 1500                       # largeur du nom « BABY EVEIL »
word = clean(bold(clean(scale(word, W), 1.6), R_WORD), 1.2)
# tagline : plus large que le nom, comme sur le logo fourni (même échelle pour les 2 lignes)
k = 1.27 * W / tag1.width
tag1 = clean(bold(clean(scale(tag1, tag1.width * k), 1.2), R_TAG), 1.0)
tag2 = clean(bold(clean(scale(tag2, tag2.width * k), 1.2), R_TAG), 1.0)
tree = clean(scale(tree, 1.0 * W), 1.4, 2.4)
# atténue les artefacts de compression de l'illustration d'origine (couleurs seulement, contours conservés)
_t = np.asarray(tree).copy()
_rgb = np.asarray(Image.fromarray(_t[..., :3]).filter(ImageFilter.MedianFilter(5)))
_t[..., :3] = np.where(_t[..., 3:4] > 200, _rgb, _t[..., :3]); tree = Image.fromarray(_t, 'RGBA')
wh = word.height
g_tree, g_word, g_line = int(0.20*wh), int(0.34*wh), int(0.16*wh)
if SHORT:
    pieces = [(tree, g_tree), (word, 0)]
    margin = 150
else:
    pieces = [(tree, g_tree), (word, g_word), (tag1, g_line), (tag2, 0)]
    margin = 250
H = sum(p.height + g for p, g in pieces)
side = max(H, max(p.width for p, _ in pieces)) + 2*margin
canvas = Image.new('RGBA', (side, side), (0,0,0,0))
y = (side - H)//2
for piece, gap in pieces:
    canvas.alpha_composite(piece, ((side - piece.width)//2, y)); y += piece.height + gap
canvas.save(out + '-transparent.png')
white = Image.new('RGBA', canvas.size, (255,255,255,255)); white.alpha_composite(canvas)
white.convert('RGB').save(out + '-fond-blanc.png')
white.convert('RGB').save(out + '-fond-blanc.jpg', quality=95)
white.convert('RGB').resize((900, 900), Image.LANCZOS).save(out + '-apercu.png')
print(canvas.size)
