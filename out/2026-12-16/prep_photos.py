# Pre-compose 1080x1920 full-bleed frames for the 16 Dec 13:00 static reel (Bakı Opera Teatrı).
import sys; sys.path.insert(0, '.')
from PIL import Image, ImageFilter, ImageEnhance
W, H = 1080, 1920; D = 'out/2026-12-16/'; S = 'fetch/img/2026-12-16_1_opera_'
def load(p, box=None):
    im = Image.open(p).convert('RGB')
    return im.crop(box) if box else im
def focus(im, out, fx, fy=0.5, zoom=1.0, sharp=120):
    s = max(W / im.width, H / im.height) * zoom; w, h = int(im.width * s) + 1, int(im.height * s) + 1
    big = im.resize((w, h), Image.LANCZOS).filter(ImageFilter.UnsharpMask(3, sharp, 2))
    x0 = min(max(0, int(fx * w - W / 2)), w - W); y0 = min(max(0, int(fy * h - H / 2)), h - H)
    big.crop((x0, y0, x0 + W, y0 + H)).save(out, quality=94)
def blurfill(im, out, y=0, width=W):
    s = max(W / im.width, H / im.height); bg = im.resize((int(im.width * s) + 1, int(im.height * s) + 1), Image.LANCZOS)
    bg = bg.crop(((bg.width - W) // 2, (bg.height - H) // 2, (bg.width - W) // 2 + W, (bg.height - H) // 2 + H))
    bg = ImageEnhance.Brightness(bg.filter(ImageFilter.GaussianBlur(40))).enhance(0.45)
    fg = im.resize((width, int(im.height * width / im.width)), Image.LANCZOS)
    m = Image.new('L', fg.size, 255)
    for i in range(200): m.paste(int(255 * i / 200), (0, fg.height - 1 - i, fg.width, fg.height - i))
    bg.paste(fg, ((W - width) // 2, y), m); bg.save(out, quality=94)
fac = load(S + 'facade.jpg')        # Sefer azeri, CC BY-SA 4.0
old = load(S + 'old_alpert.jpg')    # M. Alpert 1954, public domain
inn = load(S + 'interior.jpg')      # Sefer azeri, CC BY-SA 4.0
msk = load(S + 'portrait6.jpg')     # Interfase, CC BY-SA 4.0
put = load(S + 'portrait8.jpg')     # Interfase, CC BY-SA 4.0
focus(fac, D + 'p0_hook.jpg', 0.47)                 # central towers + entrance
focus(old, D + 'p1_old.jpg', 0.55, sharp=80)        # 1954 street view
focus(msk, D + 'p2_mask.jpg', 0.45)                 # façade mask relief
focus(fac, D + 'p3_tower.jpg', 0.31, zoom=1.15)     # left tower
focus(put, D + 'p4_putto.jpg', 0.5, 0.42)           # putto sculpture
blurfill(inn, D + 'p5_hall.jpg', y=420)             # gold hall, whole
blurfill(fac, D + 'p6_facade_whole.jpg', y=420)     # payoff: whole façade
