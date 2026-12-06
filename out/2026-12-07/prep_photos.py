# Pre-compose 1080x1920 full-bleed frames for the 7 Dec 13:00 static reel (Vaqif Mustafazadə).
# FULL-SCREEN PHOTOS (30 Nov): crop to 9:16; small photos (< ~900 px) -> blurred fill + large sharp copy.
import sys; sys.path.insert(0, '.')
from factgen import load
from PIL import Image, ImageFilter, ImageEnhance
W, H = 1080, 1920; D = 'out/2026-12-07/'; S = 'fetch/img/2026-12-07_1_'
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
m = load(S + 'vagif_mansurov.jpg')
blurfill(m, D + 'p0_hook.jpg', y=700, width=W)                       # hook: Vaqif at the piano (Eldar Mansurov CC BY-SA 4.0)
focus(m, D + 'p1_piano.jpg', 0.42, 0.30, ty=560)                       # beat 0: same photo full-bleed on his face
blurfill(load(S + 'vagif_01.jpg').crop((950, 300, 2350, 2100)), D + 'p2_plaque.jpg', y=120, width=W)  # beat 1: house-museum plaque «Caz muğamının banisi»
focus(load(S + 'vagif_30.jpg'), D + 'p3_radio.jpg', 0.55, 0.40, ty=700)   # beat 2: old radio (Konover / Voice of America)
focus(load(S + 'vagif_14.jpg'), D + 'p4_awards.jpg', 0.45, 0.35, ty=600)  # beat 3: bronze relief + diplomas
focus(load(S + 'vagif_28.jpg'), D + 'p5_room.jpg', 0.45, 0.55, ty=900)    # beat 4: his room with the piano
focus(load(S + 'vagif_28.jpg'), D + 'p6_photowall.jpg', 0.42, 0.28, zoom=1.9, ty=520)  # twist: photo wall above the piano
blurfill(load(S + 'aziza_2007.jpg'), D + 'p7_aziza.jpg', y=180, width=W)  # payoff: Aziza, Baku Jazz Festival 2007 (PD)
