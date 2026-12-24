# Full-bleed 1080x1920 frames for the 25 Dec 13:00 static reel (dəmirağac): subject ABOVE the beat text box (y 1040+).
from PIL import Image, ImageFilter, ImageOps, ImageDraw, ImageFont
W, H = 1080, 1920; D = 'out/2026-12-25/'; S = 'fetch/img/1225_1_'
def place(name, out, sx, sy, zoom, ty=0.33, label=None):
    im = ImageOps.exif_transpose(Image.open(S + name)).convert('RGB')
    s = max(W / im.width, H / im.height) * zoom; w, h = round(im.width * s), round(im.height * s)
    big = im.resize((w, h), Image.LANCZOS).filter(ImageFilter.UnsharpMask(2, 60, 2))
    x0 = min(max(0, int(sx * w - W / 2)), w - W); y0 = min(max(0, int(sy * h - ty * H)), h - H)
    o = big.crop((x0, y0, x0 + W, y0 + H))
    if label:   # place label so a photo is never mistaken for another place
        d = ImageDraw.Draw(o, 'RGBA'); f = ImageFont.truetype('/usr/share/fonts/opentype/inter/InterDisplay-SemiBold.otf', 36)
        tw = d.textlength(label, font=f); d.rounded_rectangle([130, 850, 130 + tw + 40, 910], 14, fill=(12, 14, 22, 170))
        d.text((150, 858), label, font=f, fill=(255, 255, 255))
    o.save(D + out, quality=94)
place('iran.jpg', 'p0_hook.jpg', 0.56, 0.5, 1.0, 0.5)
place('hirkan.jpg', 'p1_hirkan.jpg', 0.62, 0.5, 1.0, 0.4, 'Hirkan Milli Parkı, Azərbaycan')
place('bark.jpg', 'p2_bark.jpg', 0.5, 0.45, 1.0, 0.36)
place('ljub.jpg', 'p3_branches.jpg', 0.72, 0.36, 1.0, 0.36)
place('flower2.jpg', 'p4_flowers.jpg', 0.52, 0.33, 1.05, 0.34)
place('flower.jpg', 'p5_stamens.jpg', 0.45, 0.47, 1.55, 0.36)
place('rouen.jpg', 'p6_old.jpg', 0.45, 0.4, 1.0, 0.36, 'Botanika bağında qoca dəmirağac, Fransa')
