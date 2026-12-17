# Pre-compose 1080x1920 full-bleed frames for the 18 Dec 13:00 static reel (1 əsrdə 4 əlifba).
import sys; sys.path.insert(0, '.')
from PIL import Image, ImageFilter, ImageEnhance, ImageDraw
from factgen import F, GOLD, WHITE
W, H = 1080, 1920; D = 'out/2026-12-18/'; S = 'fetch/img/1218_1_'
def load(p, box=None):
    im = Image.open(p).convert('RGB')
    return im.crop(box) if box else im
def focus(im, out, fx, fy=0.5, zoom=1.0, sharp=120):
    s = max(W / im.width, H / im.height) * zoom; w, h = int(im.width * s) + 1, int(im.height * s) + 1
    big = im.resize((w, h), Image.LANCZOS).filter(ImageFilter.UnsharpMask(3, sharp, 2))
    x0 = min(max(0, int(fx * w - W / 2)), w - W); y0 = min(max(0, int(fy * h - H / 2)), h - H)
    big.crop((x0, y0, x0 + W, y0 + H)).save(out, quality=94)
def bg_of(im, dark=0.45):
    s = max(W / im.width, H / im.height); bg = im.resize((int(im.width * s) + 1, int(im.height * s) + 1), Image.LANCZOS)
    bg = bg.crop(((bg.width - W) // 2, (bg.height - H) // 2, (bg.width - W) // 2 + W, (bg.height - H) // 2 + H))
    return ImageEnhance.Brightness(bg.filter(ImageFilter.GaussianBlur(40))).enhance(dark)
def blurfill(im, out, y=0, width=W):
    bg = bg_of(im)
    fg = im.resize((width, int(im.height * width / im.width)), Image.LANCZOS)
    m = Image.new('L', fg.size, 255)
    for i in range(120): m.paste(int(255 * i / 120), (0, fg.height - 1 - i, fg.width, fg.height - i))
    bg.paste(fg, ((W - width) // 2, y), m); bg.save(out, quality=94)

mn   = load(S + 'mollanesreddin1929.jpg')                   # Molla Nəsrəddin 1929 No.1, public domain
mnf  = load(S + 'mollanesreddin1929.jpg', (0, 0, 3305, 2850))  # portrait without the printed caption
gq   = load(S + 'gizilgalam1924.jpg')                        # Qızıl qələm 1924 (Arabic script), public domain
a22  = load(S + 'alphabet1922.jpg')                          # Yeni türk əlifbası (1922), public domain
tur  = load(S + 'turkology1926.jpg')                         # Turkological Congress 1926, public domain
du   = load(S + 'aghamali.jpg')                              # Dan ulduzu (Latin script), public domain
sign = load(S + 'baku_signpost.jpg')                         # Zulfugar Karimov / Unsplash

focus(mnf, D + 'p0_hook.jpg', 0.5, 0.42)                     # hook: Ağamalıoğlu face
focus(gq, D + 'p1_arabic.jpg', 0.76, 0.5)                    # 4 alphabets: Arabic-script magazine page
blurfill(a22, D + 'p2_1922.jpg', y=40, width=700)            # 1922 committee: the 1922 alphabet chart
blurfill(tur, D + 'p3_1926.jpg', y=200)                      # 1926 congress: whole group photo
focus(du, D + 'p4_latin.jpg', 0.62, 0.45)                    # 1929 Latin: Latin-script magazine + his portrait
# 1939 Cyrillic: typographic card (no clean Cyrillic-era AZ print found on Commons today)
c = bg_of(gq, 0.28); d = ImageDraw.Draw(c)
for k, (txt, sz, col) in enumerate([("ƏLİFBA", 70, WHITE), ("ӘЛИФБА", 150, GOLD), ("1939–1991", 80, WHITE)]):
    f = F('Black', sz); y = [330, 440, 650][k]
    d.text(((W - d.textlength(txt, font=f)) / 2, y), txt, font=f, fill=col)
c.save(D + 'p5_cyrillic.jpg', quality=94)
focus(sign, D + 'p6_latin_today.jpg', 0.5, 0.45)            # 1991: today's Latin street signs in Baku
blurfill(mn, D + 'p7_caption1929.jpg', y=60, width=860)      # twist: whole 1929 page with the Latin caption
