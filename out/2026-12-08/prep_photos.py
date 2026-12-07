# Pre-compose 1080x1920 full-bleed frames for the 8 Dec 13:00 static reel («Əkinçi», Həsən bəy Zərdabi).
# FULL-SCREEN PHOTOS (30 Nov): crop to 9:16; small/landscape photos -> blurred fill + large sharp copy (no frame).
import sys; sys.path.insert(0, '.')
from factgen import load
from PIL import Image, ImageFilter, ImageEnhance
W, H = 1080, 1920; D = 'out/2026-12-08/'; S = 'fetch/img/2026-12-08_1_'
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
z = load(S + 'zardabi.jpg')
blurfill(z, D + 'p0_hook.jpg', y=640, width=W)                          # hook: Zərdabi portrait (PD) under the hook text
focus(load(S + 'ekinchi_n1.jpg'), D + 'p1_front.jpg', 0.5, 0.22, ty=500)  # beat 0: «Əkinçi» No.1 front page (PD)
focus(z, D + 'p2_zardabi.jpg', 0.5, 0.33, ty=560)                        # beat 1: Zərdabi full-bleed on his face
blurfill(load(S + 'ekinchi_b.jpg'), D + 'p3_masthead.jpg', y=140, width=W)  # beat 2: another «Əkinçi» front page (CC BY 4.0)
focus(load(S + 'permit.jpg'), D + 'p4_permit.jpg', 0.5, 0.40, ty=760)    # beat 3: letter allowing Zərdabi to publish the paper (PD)
focus(load(S + 'museum.jpg'), D + 'p5_museum.jpg', 0.55, 0.38, ty=640)   # twist: first issue in the National History Museum (Interfase CC BY-SA 4.0)
blurfill(load(S + 'group.jpg'), D + 'p6_group.jpg', y=150, width=W)      # payoff: Qaspıralı, Zərdabi, Topçubaşov (PD)
