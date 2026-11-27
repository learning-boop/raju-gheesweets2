"""Generates public/images/marble.webp: a soft ivory marble texture for the hero.

Run:  python tools/make-marble.py
Pure maths (fractal noise + sine veins), so no photo licence is involved.
"""
import numpy as np
from PIL import Image

W, H = 1800, 1200
rng = np.random.default_rng(7)


def noise(scale):
    g = rng.random((max(2, H // scale), max(2, W // scale))).astype(np.float32)
    img = Image.fromarray((g * 255).astype(np.uint8)).resize((W, H), Image.BICUBIC)
    return np.asarray(img, dtype=np.float32) / 255


def fbm(scales, weights):
    n = sum(w * noise(s) for s, w in zip(scales, weights))
    return n / sum(weights)


y, x = np.mgrid[0:H, 0:W].astype(np.float32)

# domain-warped fractal noise; veins trace where it crosses a level
wx = fbm([500, 220, 90], [1, 0.5, 0.25])
wy = fbm([500, 220, 90], [1, 0.5, 0.25])
n = fbm([700, 330, 150, 60, 25], [1, 0.55, 0.3, 0.16, 0.08])
# sample n at warped coordinates (cheap warp via index shift)
ix = np.clip((x + (wx - 0.5) * 520).astype(np.int32), 0, W - 1)
iy = np.clip((y + (wy - 0.5) * 520 + x * 0.35).astype(np.int32) % H, 0, H - 1)
nw = n[iy, ix]
m = fbm([260, 110, 45], [1, 0.5, 0.25])

ridge = 1 - np.abs(nw - 0.5) * 2            # 1 on the vein line
fine = ridge ** 90                           # crisp main veins
soft = ridge ** 14 * 0.25                    # soft halo
ridge2 = 1 - np.abs(nw - 0.38) * 2
faint = ridge2 ** 160 * 0.55                 # thin secondary veins
cloud = (m - 0.5) * 0.06

vein = np.clip((fine * 0.8 + soft + faint) * (0.55 + m * 0.7), 0, 1)
turb2 = m

base = np.array([0xFB, 0xF8, 0xF1], np.float32)       # between pearl and ivory
grey = np.array([0xB9, 0xB0, 0xA3], np.float32)       # taupe-grey vein
gold = np.array([0xD8, 0xBD, 0x82], np.float32)       # soft gold glint

goldmask = np.clip((turb2 - 0.55) * 4, 0, 1)[..., None]
vein_col = grey * (1 - goldmask * 0.6) + gold * goldmask * 0.6
img = base * (1 - vein[..., None] * 0.55) + vein_col * vein[..., None] * 0.55
img = img * (1 + cloud[..., None])
img = np.clip(img, 0, 255).astype(np.uint8)

out = Image.fromarray(img)
out.save('public/images/marble.webp', quality=82, method=6)
out.resize((900, 600), Image.LANCZOS).save('public/images/marble-900.webp', quality=80, method=6)
print('saved')
