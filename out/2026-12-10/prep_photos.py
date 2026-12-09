# Pre-compose 1080x1920 full-bleed frames for the 10 Dec 13:00 static reel (Bakı–Sabunçu electric railway, 1926).
import sys; sys.path.insert(0, '.')
from factgen import load
from PIL import Image, ImageFilter, ImageEnhance
W, H = 1080, 1920; D = 'out/2026-12-10/'; S = 'fetch/img/2026-12-10_1_'
def focus(im, out, fx, fy, zoom=1.0, ty=600, sharp=0):
    s = max(W / im.width, H / im.height) * zoom; w, h = int(im.width * s) + 1, int(im.height * s) + 1
    big = im.resize((w, h), Image.LANCZOS)
    if sharp: big = big.filter(ImageFilter.UnsharpMask(5, sharp, 2))
    x0 = min(max(0, int(fx * w - W / 2)), w - W); y0 = min(max(0, int(fy * h - ty)), h - H)
    big.crop((x0, y0, x0 + W, y0 + H)).save(out, quality=94)
def blurfill(im, out, y=0, width=W):
    s = max(W / im.width, H / im.height); bg = im.resize((int(im.width * s) + 1, int(im.height * s) + 1), Image.LANCZOS)
    bg = bg.crop(((bg.width - W) // 2, (bg.height - H) // 2, (bg.width - W) // 2 + W, (bg.height - H) // 2 + H))
    bg = ImageEnhance.Brightness(bg.filter(ImageFilter.GaussianBlur(40))).enhance(0.45)
    fg = im.resize((width, int(im.height * width / im.width)), Image.LANCZOS)
    bg.paste(fg, ((W - width) // 2, y)); bg.save(out, quality=94)
focus(load(S + 'emu1930.jpg').crop((3, 3, 311, 466)), D + 'p0_hook.jpg', 0.47, 0.5, ty=960, sharp=60)  # hook: the Baku–Sabunçu electric train, 1930 (PD)
focus(load(S + 'vokzal1930.jpg').crop((6, 6, 500, 674)), D + 'p1_1930.jpg', 0.72, 0.45, ty=800, sharp=40)  # station c. 1930 (PD)
focus(load(S + 'station2.jpg'), D + 'p2_tower.jpg', 0.55, 0.4, ty=600)        # clock tower (Interfase, CC BY-SA 4.0)
focus(load(S + 'station_wide.jpg'), D + 'p3_wide.jpg', 0.30, 0.4, ty=600)      # the building today (Ludvig14, CC BY-SA 4.0)
focus(load(S + 'sabunchu_st.jpg'), D + 'p4_sabunchu.jpg', 0.62, 0.4, ty=600)   # Sabunçu settlement station (Interfase, CC BY-SA 4.0)
focus(load(S + 'museum.jpg'), D + 'p5_1926.jpg', 0.53, 0.4, ty=600)            # facade with the year 1926 (Simplellali, CC0)
blurfill(load(S + 'firstrail.jpg').crop((70, 75, 850, 730)), D + 'p6_oil.jpg', y=170)  # train + oil derricks, "USSR in Construction" 7/1938 (via Artem Svetlov, CC BY 2.0)
focus(load(S + 'es2b.jpg'), D + 'p7_today.jpg', 0.68, 0.5, ty=800)             # today's Stadler train in Baku (shankar s., CC BY 2.0)
