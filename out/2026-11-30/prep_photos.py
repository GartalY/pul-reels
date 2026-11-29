# Pre-compose 1080x1920 frames per photo for the 30 Nov 13:00 static reel («Əli və Nino»).
# Hook: 1937 cover placed LOW (hook text at the top stays clear). Beats: sharp image in the upper area (y 180..),
# above the beat text box (y 960+), on a dark blurred copy. Portraits full-bleed. No statue photo (Georgia FoP).
import sys; sys.path.insert(0, '.')
from PIL import Image, ImageFilter, ImageEnhance
from factgen import load, cover
W, H = 1080, 1920; D = 'out/2026-11-30/'; S = 'fetch/img/2026-11-30_1_'
def blurbg(im): return ImageEnhance.Brightness(cover(im, W, H).filter(ImageFilter.GaussianBlur(40))).enhance(0.45)
def place(src, out, y0, box_w, box_h):
    im = load(src); bg = blurbg(im)
    s = min(box_w / im.width, box_h / im.height); fg = im.resize((int(im.width * s), int(im.height * s)), Image.LANCZOS)
    bg.paste(fg, ((W - fg.width) // 2, y0 + max(0, (box_h - fg.height) // 2))); bg.save(out, quality=94)
place(S + 'cover1937.jpg', D + 'p0_hook.jpg', 640, 1000, 1280)          # hook: cover low, title around y 900
place(S + 'cover1937.jpg', D + 'p1_cover.jpg', 170, 1000, 770)           # beat 0: whole cover above the text box
place(S + 'alinino_cs1939.jpg', D + 'p2_cs1939.jpg', 170, 1000, 770)     # beat 1: 'KURBAN SAID' title page
place(S + 'alinino1.jpg', D + 'p3_street.jpg', 230, 1020, 700)           # beat 2: Baku street, period costume (2016 shoot)
place(S + 'alinino4.jpg', D + 'p4_phaeton.jpg', 230, 1020, 700)          # beat 3
place(S + 'filming.jpg', D + 'p5_filming.jpg', 230, 1020, 700)           # beat 4: 2016 film shoot, İçərişəhər
place(S + 'nussimbaum.jpg', D + 'p6_nussimbaum.jpg', 230, 560, 700)      # beat 5: tiny PD image, kept small
c = load(S + 'chamanzaminli1911.jpg'); cover(c, W, H, cy=0.2).save(D + 'p7_chamanzaminli.jpg', quality=94)   # beat 6
c = load(S + 'chamanzaminli3.jpg'); cover(c, W, H, cy=0.15).save(D + 'p8_chamanzaminli3.jpg', quality=94)     # beat 7
