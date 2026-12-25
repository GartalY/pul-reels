# 9:16 plates (1200x2133) from the 630 px high photos: wide crop kept sharp, plain sky extended upwards, ground continued below (dark, under the UI).
# Only empty sky / bare ground is extended; panels, building and sign are untouched photo pixels (x2 ESRGAN where available, else Lanczos).
import os, numpy as np
from PIL import Image, ImageFilter
I = '/home/claude/pul-reels/fetch/img/'; U = '/home/claude/up/'; PW, PH = 1200, 2133
def plate(src, x0, cw, top, out, up=None):
    im = Image.open(I + src).convert('RGB'); big = im.resize((im.width * 2, im.height * 2), Image.LANCZOS)
    if up and os.path.exists(U + src[:-4] + '_x2.png'):
        x, y, w, h = up; u = Image.open(U + src[:-4] + '_x2.png').convert('RGB')
        if u.size == (w * 2, h * 2):
            m = Image.new('L', u.size, 0); m.paste(255, (24, 24 if y > 0 else 0, u.width - 24, u.height if y + h >= im.height else u.height - 24)); big.paste(u, (x * 2, y * 2), m.filter(ImageFilter.GaussianBlur(10))); print('esrgan', src)
    big = big.crop((x0 * 2, 0, (x0 + cw) * 2, big.height)); s = PW / big.width; big = big.resize((PW, round(big.height * s)), Image.LANCZOS).filter(ImageFilter.UnsharpMask(1.6, 45, 2)); a = np.asarray(big).astype(np.float32)
    P = np.zeros((PH, PW, 3), np.float32); bh = a.shape[0]
    blur = lambda q: np.asarray(Image.fromarray(q.clip(0, 255).astype(np.uint8)).resize((40, 1), Image.BOX).resize((PW, 1), Image.BICUBIC)).astype(np.float32)
    X = np.linspace(-1, 1, PW); fit = lambda q: np.stack([np.polyval(np.polyfit(X[m], q[0][m, c], 2), X) for c in range(3)], 1)[None].astype(np.float32) if (m := q[0].mean(1) > np.median(q[0].mean(1)) - 9).any() else q
    r0, r1 = fit(blur(a[2:12])), fit(blur(a[90:110])); d = (r0 - r1) / 95
    for y in range(top): P[y] = r0[0] + d[0].mean(0) * min(top - y, 260) * 0.5
    n = min(bh, PH - top); P[top:top + n] = a[:n]
    k = 40; w = np.linspace(0, 1, k)[:, None, None]; sky = (np.abs(P[top:top + k] - r0).max(2, keepdims=True) < 25); P[top:top + k] = np.where(sky, P[top:top + k] * w + r0 * (1 - w), P[top:top + k])
    rest = PH - top - n
    if rest > 0:
        u = 130; tile = np.concatenate([a[bh - u:][::-1], a[bh - u:]]); strip = np.concatenate([tile] * 6)[:rest]; P[top + n:] = strip * np.linspace(1, .3, rest)[:, None, None]
        b = 30; w = np.linspace(0, 1, b)[:, None, None]; P[top + n - b:top + n] = P[top + n - b:top + n] * (1 - w * .0)
    rng = np.random.default_rng(1); P += rng.normal(0, 1.6, (PH, PW, 1))
    Image.fromarray(P.clip(0, 255).astype(np.uint8)).save(out, quality=93); print(out, 'scale', round(PW / cw, 2), 'photo rows', top, top + n)
plate('1226_t_az29.jpg', 330, 620, 330, 'assets/P1.jpg', (300, 370, 700, 260))
plate('1226_t_az25.jpg', 28, 590, 560, 'assets/P2.jpg', (20, 90, 620, 440))
plate('1226_u_az1.jpg', 555, 470, 330, 'assets/P3.jpg')
