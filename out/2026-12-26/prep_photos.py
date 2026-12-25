# Full-bleed 1080x1920 frames for the 26 Dec 13:00 static reel (Göyçay narı): subject ABOVE the beat text box (y 1040+).
from PIL import Image, ImageFilter, ImageOps
W, H = 1080, 1920; D = 'out/2026-12-26/'; S = 'fetch/img/1226_1_'
def place(name, out, sx, sy, zoom, ty=0.36):
    im = ImageOps.exif_transpose(Image.open(S + name)).convert('RGB')
    s = max(W / im.width, H / im.height) * zoom; w, h = round(im.width * s), round(im.height * s)
    big = im.resize((w, h), Image.LANCZOS).filter(ImageFilter.UnsharpMask(2, 60, 2))
    x0 = min(max(0, int(sx * w - W / 2)), w - W); y0 = min(max(0, int(sy * h - ty * H)), h - H)
    big.crop((x0, y0, x0 + W, y0 + H)).save(D + out, quality=94)
place('market.jpg', 'p0_hook.jpg', 0.60, 0.68, 1.0, 0.62)
place('pompeii.jpg', 'p1_branch.jpg', 0.32, 0.55, 1.3, 0.34)
place('deux.jpg', 'p2_two.jpg', 0.52, 0.65, 1.45, 0.36)
place('tree.jpg', 'p3_one.jpg', 0.42, 0.62, 1.25, 0.36)
place('athens.jpg', 'p4_hang.jpg', 0.5, 0.52, 1.35, 0.36)
place('seed.jpg', 'p5_seed.jpg', 0.52, 0.45, 1.0, 0.36)
place('arils.jpg', 'p6_arils.jpg', 0.52, 0.5, 1.0, 0.36)
