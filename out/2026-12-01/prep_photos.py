# Pre-compose 1080x1920 frames for the 1 Dec 13:00 static GUESS reel (Turan pələngi).
# Full-bleed crops (FULL-SCREEN PHOTOS 30 Nov); subject kept above the beat text box (y 1040+).
# Hook: the 1899 zoo photo is only 714 px tall -> whole tiger sharp, low (y ~880), on its own blurred copy, so the
# hook text at the top stays clear. Leopard stamps (tiny sheet) also on blur.
import sys; sys.path.insert(0, '.')
from PIL import Image, ImageFilter, ImageEnhance
from factgen import load, cover
W, H = 1080, 1920; D = 'out/2026-12-01/'; S = 'fetch/img/2026-12-01_1_'
def blurbg(im): return ImageEnhance.Brightness(cover(im, W, H).filter(ImageFilter.GaussianBlur(40))).enhance(0.45)
def place(im, out, y0, box_w, box_h):
    bg = blurbg(im); s = min(box_w / im.width, box_h / im.height)
    fg = im.resize((int(im.width * s), int(im.height * s)), Image.LANCZOS)
    bg.paste(fg, ((W - fg.width) // 2, y0 + max(0, (box_h - fg.height) // 2))); bg.save(out, quality=94)
def focus(im, out, fx, fy, zoom=1.0, ty=600):
    s = max(W / im.width, H / im.height) * zoom; w, h = int(im.width * s), int(im.height * s)
    big = im.resize((w, h), Image.LANCZOS)
    x0 = min(max(0, int(fx * w - W / 2)), w - W); y0 = min(max(0, int(fy * h - ty)), h - H)
    big.crop((x0, y0, x0 + W, y0 + H)).save(out, quality=94)
place(load(S + 'tiger_a.jpg'), D + 'p0_hook.jpg', 860, 1080, 700)             # hook: whole tiger, low
focus(load(S + 'sciam.jpg'), D + 'p1_engraving.jpg', 0.42, 0.3)               # SUAL: 1897 engraving
focus(load(S + 'hirkan2.jpg'), D + 'p2_hirkan_mist.jpg', 0.45, 0.4)           # Talış meşələri
focus(load(S + 'hirkan11.jpg'), D + 'p3_hirkan_autumn.jpg', 0.5, 0.4)         # Lənkəran ətrafı
focus(load(S + 'stamp2.jpg'), D + 'p4_stamp_cub.jpg', 0.42, 0.3, 1.0, 560)    # countdown: 1994 stamp, mother + cub
focus(load(S + 'jalilabad.jpg'), D + 'p5_jalilabad.jpg', 0.58, 0.45)          # CAVAB: Cəlilabad rayonu sign
focus(load(S + 'map.png'), D + 'p6_map.jpg', 0.58, 0.68, 2.0, 640)            # map, Jalilabad district red
lp = load(S + 'leopard_stamp.jpg'); lp = lp.crop((int(.06 * lp.width), int(.09 * lp.height), int(.94 * lp.width), int(.50 * lp.height)))
place(lp, D + 'p7_leopards.jpg', 180, 1000, 820)                              # bəbirlər: 2005 WWF leopard stamps
focus(load(S + 'tiger_stamp.jpg'), D + 'p8_stamp_face.jpg', 0.66, 0.5, 1.0, 640)  # payoff: 1994 stamp face
