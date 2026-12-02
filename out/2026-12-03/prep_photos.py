# Pre-compose 1080x1920 full-bleed frames for the 3 Dec 13:00 static reel (Müslüm Maqomayev / asteroid 4980).
# FULL-SCREEN PHOTOS (30 Nov): crop to 9:16 around the subject; photos < ~700 px -> blurred dark copy + sharp photo as large as possible.
import sys; sys.path.insert(0, '.')
from factgen import load
from PIL import Image, ImageFilter, ImageEnhance
W, H = 1080, 1920; D = 'out/2026-12-03/'; S = 'fetch/img/2026-12-03_1_'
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
blurfill(load(S + 'magomayev.jpg'), D + 'p0_hook.jpg', y=560)            # hook: on stage, face below the hook text
focus(load(S + 'orbit.png'), D + 'p1_orbit.jpg', 0.5, 0.5, ty=960)        # orbit of 4980 Magomaev (NASA/JPL)
blurfill(load(S + 'singer.jpg'), D + 'p2_portrait.jpg', y=60)             # portrait (Azermarka 2012, 517 px -> blur fill)
focus(load(S + 'scala2.jpg'), D + 'p3_scala.jpg', 0.55, 0.45)             # Teatro alla Scala
focus(load(S + 'olympia2.jpg'), D + 'p4_olympia.jpg', 0.47, 0.35)         # Olympia sign, Paris
focus(load(S + 'maq_a.jpg'), D + 'p5_jubilee.jpg', 0.56, 0.4)             # Baku 2017 jubilee concert screen
blurfill(load(S + 'stamp2012.jpg'), D + 'p6_stamp.jpg', y=40)             # AZ stamp 2012
blurfill(load(S + 'shape.png'), D + 'p7_shape.jpg', y=40)        # 3D shape model of 4980
focus(load(S + 'sinyavskaya.jpg'), D + 'p8_sinyavskaya.jpg', 0.5, 0.3, ty=400)  # Tamara Sinyavskaya 2017
# shape model: on pure black (blur fill left a grey seam)
bg = Image.new('RGB', (W, H), (0, 0, 0)); sh = load(S + 'shape.png').resize((1000, 1000), Image.LANCZOS)
bg.paste(sh, (40, 60)); bg.save(D + 'p7_shape.jpg', quality=94)
# v2 fixes after the phone sheet: jubilee screen + orchestra above the text box; stamp lower (handle overlapped "AZƏRBAYCAN")
j = load(S + 'maq_a.jpg'); j = j.crop((int(0.28 * j.width), int(0.25 * j.height), int(0.82 * j.width), int(0.95 * j.height)))
blurfill(j, D + 'p5_jubilee.jpg', y=170)
blurfill(load(S + 'stamp2012.jpg'), D + 'p6_stamp.jpg', y=190)
