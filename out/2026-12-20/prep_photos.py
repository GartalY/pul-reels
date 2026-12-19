# Pre-compose 1080x1920 full-bleed frames for the 20 Dec 13:00 static reel (Mstislav Rostropoviç).
import sys; sys.path.insert(0, '.')
from PIL import Image, ImageFilter, ImageEnhance
W, H = 1080, 1920; D = 'out/2026-12-20/'; S = 'fetch/img/1220_1_'
def focus(name, out, fx, fy=0.5, zoom=1.0):
    im = Image.open(S + name).convert('RGB')
    s = max(W / im.width, H / im.height) * zoom; w, h = int(im.width * s) + 1, int(im.height * s) + 1
    big = im.resize((w, h), Image.LANCZOS).filter(ImageFilter.UnsharpMask(2, 80, 2))
    x0 = min(max(0, int(fx * w - W / 2)), w - W); y0 = min(max(0, int(fy * h - H / 2)), h - H)
    big.crop((x0, y0, x0 + W, y0 + H)).save(D + out, quality=94)
def onblur(name, out, y=0.42):   # small photo: blurred, darkened copy fills the frame, sharp photo as large as possible
    im = Image.open(S + name).convert('RGB')
    s = max(W / im.width, H / im.height); bg = im.resize((int(im.width * s) + 1, int(im.height * s) + 1))
    bg = bg.crop(((bg.width - W) // 2, (bg.height - H) // 2, (bg.width - W) // 2 + W, (bg.height - H) // 2 + H))
    bg = ImageEnhance.Brightness(bg.filter(ImageFilter.GaussianBlur(40))).enhance(0.55)
    fg = im.resize((W, int(im.height * W / im.width)), Image.LANCZOS).filter(ImageFilter.UnsharpMask(2, 60, 2))
    bg.paste(fg, (0, int(H * y - fg.height / 2))); bg.save(D + out, quality=94)
onblur('berlinwall89.jpg', 'p0_hook.jpg', 0.64)          # hook: Brandenburg Gate, Nov 1989 (Lear 21 repro), below the hook text
focus('rostro_baku_plaque.jpg', 'p1_plaque.jpg', 0.5, 0.6)  # Baku memorial plaque (Babək Akifoğlu)
focus('rostro_richter.jpg', 'p2_young.jpg', 0.66)         # young Rostropovich (RIAN 6623, Mikhail Ozerskiy)
focus('rostro_stravinsky.jpg', 'p3_strav.jpg', 0.28)      # with Stravinsky (RIAN 597702, Mikhail Ozerskiy)
focus('rostro_rian66522.jpg', 'p4_cello.jpg', 0.64)      # playing the cello (RIAN 66522, Oleg Makarov) for the Berlin beat
focus('rostro_1997.jpg', 'p5_1997.jpg', 0.72, 0.45)       # 1997 colour, crop to him only (Khevelev)
focus('rostro_festival.jpg', 'p6_festival.jpg', 0.5, 0.6) # Rostropovich festival, Baku (Khalilov)
