# Pre-compose 1080x1920 full-bleed frames for the 4 Dec 13:00 static reel (State Flag Square, Baku).
# FULL-SCREEN PHOTOS (30 Nov): crop to 9:16 around the subject (flag/pole kept above the text box at y 960+).
import sys; sys.path.insert(0, '.')
from factgen import load
from PIL import Image, ImageFilter, ImageEnhance
W, H = 1080, 1920; D = 'out/2026-12-04/'; S = 'fetch/img/2026-12-04_1_'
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
focus(load(S + 'flagpole2026.jpg'), D + 'p0_hook.jpg', 0.42, 0.0, ty=0)        # hook: new pole + flag (2026)
focus(load(S + 'flagpole_xiyaban.jpg'), D + 'p1_view.jpg', 0.5, 0.25, ty=500)  # view over the boulevard to the square
focus(load(S + 'ecitizen.jpg'), D + 'p2_old.jpg', 0.68, 0.2, ty=420)           # old 162 m pole (before 2017)
focus(load(S + 'dushanbe.jpg'), D + 'p3_dushanbe.jpg', 0.48, 0.3, ty=600)      # Dushanbe flagpole, 165 m (2011)
focus(load(S + 'square2017.jpg'), D + 'p4_sign.jpg', 0.2, 0.3, ty=600)         # "DÖVLƏT BAYRAĞI MEYDANI" sign (worker cropped out)
focus(load(S + 'newpole2024.jpg'), D + 'p5_newpole.jpg', 0.55, 0.3, ty=560)    # new pole, Sept 2024, with the sign
focus(load(S + 'flagpole_night.jpg'), D + 'p6_night.jpg', 0.5, 0.3, ty=560)    # night, pole + Ferris wheel
focus(load(S + 'flagpole_cc0.jpg'), D + 'p7_low.jpg', 0.4, 0.15, ty=300)       # low angle, big flag
blurfill(load(S + 'flagpole2026.jpg'), D + 'p8_whole.jpg', y=0, width=W)       # payoff: whole pole (loop back to the hook)
# v2: hook flag moved below the hook text (photo pasted lower over a blurred copy of itself)
blurfill(load(S + 'flagpole2026.jpg'), D + 'p0_hook.jpg', y=640, width=W)
# v2 (phone sheet): sign moved up so the "2017 → 2024" pill no longer covers "MEYDANI"
focus(load(S + 'square2017.jpg'), D + 'p4_sign.jpg', 0.2, 0.3, ty=330)
