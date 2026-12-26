# Full-bleed 1080x1920 frames for the 27 Dec 13:00 static reel (1 yanvar / yolka): subject ABOVE the beat text box (y 960+).
from PIL import Image, ImageFilter, ImageOps
W, H = 1080, 1920; D = 'out/2026-12-27/'; S = 'fetch/img/1227_1_'
def load(n): return ImageOps.exif_transpose(Image.open(S + n)).convert('RGB')
def place(name, out, sx, sy, zoom, ty=0.36):
    im = load(name)
    s = max(W / im.width, H / im.height) * zoom; w, h = round(im.width * s), round(im.height * s)
    big = im.resize((w, h), Image.LANCZOS)
    x0 = min(max(0, int(sx * w - W / 2)), w - W); y0 = min(max(0, int(sy * h - ty * H)), h - H)
    big.crop((x0, y0, x0 + W, y0 + H)).save(D + out, quality=94)
place('tins.jpg', 'p0_hook.jpg', 0.45, 0.50, 1.0, 0.55)
place('baku2013.jpg', 'p1_lights.jpg', 0.42, 0.28, 1.15, 0.33)
place('tins.jpg', 'p2_toys.jpg', 0.45, 0.36, 1.7, 0.34)
# Pravda: a 9:16 crop would cut the headline -> whole article sharp on a darkened blurred copy of itself
im = load('pravda.jpg'); s = H / im.height
bg = im.resize((round(im.width * s), H)); x = (bg.width - W) // 2
bg = bg.crop((x, 0, x + W, H)).filter(ImageFilter.GaussianBlur(40)); bg = Image.blend(bg, Image.new('RGB', (W, H), (14, 17, 28)), 0.55)
fg = im.resize((960, round(im.height * 960 / im.width)), Image.LANCZOS); bg.paste(fg, (60, 175)); bg.save(D + 'p3_pravda.jpg', quality=94)
place('baku2013.jpg', 'p4_ball.jpg', 0.72, 0.62, 1.5, 0.33)
place('bakucc0.jpg', 'p5_icheri.jpg', 0.485, 0.42, 1.12, 0.33)
place('baku.jpg', 'p6_baku.jpg', 0.47, 0.42, 1.0, 0.36)
