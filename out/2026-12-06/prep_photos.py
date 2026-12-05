# Pre-compose 1080x1920 full-bleed frames for the 6 Dec 13:00 static reel (Alexandre Dumas in Baku, 1858).
# FULL-SCREEN PHOTOS (30 Nov): crop to 9:16; small engravings (< ~900 px) -> blurred fill + large sharp copy.
import sys; sys.path.insert(0, '.')
from factgen import load
from PIL import Image, ImageFilter, ImageEnhance
W, H = 1080, 1920; D = 'out/2026-12-06/'; S = 'fetch/img/2026-12-06_1_'
def focus(im, out, fx, fy, zoom=1.0, ty=600):
    s = max(W / im.width, H / im.height) * zoom; w, h = int(im.width * s), int(im.height * s)
    big = im.resize((w, h), Image.LANCZOS)
    x0 = min(max(0, int(fx * w - W / 2)), w - W); y0 = min(max(0, int(fy * h - ty)), h - H)
    big.crop((x0, y0, x0 + W, y0 + H)).save(out, quality=94)
def blurfill(im, out, y=0, width=W):
    s = max(W / im.width, H / im.height); bg = im.resize((int(im.width * s), int(im.height * s)), Image.LANCZOS)
    bg = bg.crop(((bg.width - W) // 2, (bg.height - H) // 2, (bg.width - W) // 2 + W, (bg.height - H) // 2 + H))
    bg = ImageEnhance.Brightness(bg.filter(ImageFilter.GaussianBlur(40))).enhance(0.45)
    fg = im.resize((width, int(im.height * width / im.width)), Image.LANCZOS)
    bg.paste(fg, ((W - width) // 2, y)); bg.save(out, quality=94)
blurfill(load(S + 'dumas_nadar.jpg'), D + 'p0_hook.jpg', y=640, width=W)            # hook: Dumas by Nadar (PD)
focus(load(S + 'caucase_poster.jpg'), D + 'p1_poster.jpg', 0.45, 0.55, ty=520)     # «Le Caucase» poster, Moynet (PD)
blurfill(load(S + 'moynet_baku.jpg'), D + 'p2_baku.jpg', y=120, width=1500)            # Moynet: view of Baku, 1858 (PD)
mb = load(S + 'moynet_baku.jpg'); blurfill(mb.crop((330, 230, 808, 560)), D + 'p3_sea.jpg', y=100, width=1300)  # same engraving, sea side
blurfill(load(S + 'moynet_ateshgah.jpg'), D + 'p4_ateshgah1858.jpg', y=120, width=W)  # Moynet: Ateshgah with flames (PD)
focus(load(S + 'ateshgah_delso.jpg'), D + 'p5_ateshgah.jpg', 0.5, 0.45, ty=520)    # Ateshgah today (Diego Delso CC BY-SA 4.0)
blurfill(load(S + 'natavan_pd.jpg'), D + 'p6_natavan.jpg', y=100, width=W)          # Natəvan portrait (PD)
focus(load(S + 'natavan_lexood.jpg'), D + 'p7_statue.jpg', 0.45, 0.3, ty=400)     # Natəvan statue (Lexood CC BY-SA 4.0)
blurfill(load(S + 'caucase_title.jpg'), D + 'p8_book.jpg', y=120, width=1400)          # «Le Caucase» 1859 page (PD)
