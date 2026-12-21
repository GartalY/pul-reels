# Full-bleed 1080x1920 frames for the 22 Dec 13:00 static reel (Miniature Book Museum): subject ABOVE the beat text box (y 1040+).
from PIL import Image, ImageFilter, ImageOps
W, H = 1080, 1920; D = 'out/2026-12-22/'; S = 'fetch/img/1222_1_'
def place(name, out, sx, sy, zoom, ty=0.33, extend=0):
    im = ImageOps.exif_transpose(Image.open(S + name)).convert('RGB')
    s = max(W / im.width, H / im.height) * zoom; w, h = round(im.width * s), round(im.height * s)
    big = im.resize((w, h), Image.LANCZOS).filter(ImageFilter.UnsharpMask(2, 60, 2))
    if extend:   # plain wall continued downwards
        b2 = Image.new('RGB', (w, h + extend)); b2.paste(big, (0, 0))
        b2.paste(big.crop((0, h - 60, w, h)).resize((w, extend)).filter(ImageFilter.GaussianBlur(6)), (0, h)); big = b2; h += extend
    x0 = min(max(0, int(sx * w - W / 2)), w - W); y0 = min(max(0, int(sy * (h - extend) - ty * H)), h - H)
    big.crop((x0, y0, x0 + W, y0 + H)).save(D + out, quality=94)
place('mini05.jpg', 'p0_hook.jpg', 0.46, 0.5, 1.0, 0.5)
place('mini05.jpg', 'p1_dial.jpg', 0.42, 0.535, 3.4, 0.33)      # micro-book in the white dial
place('mini05.jpg', 'p2_lens.jpg', 0.46, 0.60, 1.55, 0.38)      # box + magnifier
place('salahova.jpg', 'p3_salahova.jpg', 0.56, 0.36, 1.25, 0.32)  # crops out the book bottom right
place('mini03.jpg', 'p4_guinness.jpg', 0.485, 0.5, 1.0, 0.40, extend=200)
place('mini08.jpg', 'p5_shelves.jpg', 0.45, 0.39, 1.25, 0.35)
place('mini02.jpg', 'p6_hall.jpg', 0.55, 0.5, 1.0, 0.5)  # not mini01: political leaders on covers
