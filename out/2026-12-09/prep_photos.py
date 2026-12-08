# Pre-compose 1080x1920 full-bleed frames for the 9 Dec 13:00 static reel (Mirzə Fətəli Axundov).
# FULL-SCREEN PHOTOS (30 Nov): crop to 9:16; small/landscape photos -> blurred fill + large sharp copy (no frame).
import sys; sys.path.insert(0, '.')
from factgen import load
from PIL import Image, ImageFilter, ImageEnhance
W, H = 1080, 1920; D = 'out/2026-12-09/'; S = 'fetch/img/2026-12-09_1_'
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
blurfill(load(S + 'axundov2.jpg'), D + 'p0_hook.jpg', y=560, width=W)        # hook: seated portrait (PD) under the hook text
blurfill(load(S + 'sheki_house.jpg'), D + 'p1_sheki.jpg', y=260, width=W)    # beat 0: Axundov house-museum in Şəki (Turalhemidli, CC BY 3.0)
focus(load(S + 'pen.jpg'), D + 'p2_pen.jpg', 0.5, 0.45, ty=900)              # beat 1: his pen + inkwell, Tbilisi house-museum (Interfase, CC BY-SA 4.0)
focus(load(S + 'rotter1911.jpg'), D + 'p3_rotter.jpg', 0.5, 0.25, ty=520)    # beat 2: 1911 portrait by Josef Rotter (PD)
blurfill(load(S + 'tbilisi_house.jpg'), D + 'p4_tbilisi.jpg', y=230, width=W)  # beat 3: Akhundov House, Tbilisi (Interfase, CC BY-SA 4.0)
blurfill(load(S + 'reform.jpg'), D + 'p5_reform.jpg', y=130, width=560)      # twist: his alphabet project (PD), small file -> blur fill
focus(load(S + 'axundov.jpg'), D + 'p6_papakha.jpg', 0.5, 0.28, ty=520)      # payoff: standing portrait in papakha (PD)
