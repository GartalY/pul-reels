# Full-bleed 1080x1920 frames for the 24 Dec 13:00 static reel (Azərbaycan tarı): subject ABOVE the beat text box (y 1040+).
from PIL import Image, ImageFilter, ImageOps
W, H = 1080, 1920; D = 'out/2026-12-24/'; S = 'fetch/img/1224_1_'
def place(name, out, sx, sy, zoom, ty=0.33):
    im = ImageOps.exif_transpose(Image.open(S + name)).convert('RGB')
    s = max(W / im.width, H / im.height) * zoom; w, h = round(im.width * s), round(im.height * s)
    big = im.resize((w, h), Image.LANCZOS).filter(ImageFilter.UnsharpMask(2, 60, 2))
    x0 = min(max(0, int(sx * w - W / 2)), w - W); y0 = min(max(0, int(sy * h - ty * H)), h - H)
    big.crop((x0, y0, x0 + W, y0 + H)).save(D + out, quality=94)
place('tar.jpg', 'p0_hook.jpg', 0.74, 0.62, 1.0, 0.62)        # body + membrane + inlay (hook text on top)
place('hac.jpg', 'p1_whole.jpg', 0.36, 0.40, 1.0, 0.36)       # whole tar, Heydar Aliyev Center
place('tar.jpg', 'p2_membrane.jpg', 0.80, 0.58, 1.55, 0.36)   # membrane close-up
place('mansurov_tar.jpg', 'p3_old.jpg', 0.5, 0.72, 1.0, 0.36) # museum tar
place('bulbuljan2.jpg', 'p4_chest.jpg', 0.62, 0.45, 1.0, 0.35) # 19th-c. ensemble, tar held on the chest
place('trio.jpg', 'p6_trio.jpg', 0.5, 0.40, 1.0, 0.36)        # mugham trio monument (tar, kamança, qaval)
place('tar.jpg', 'p5_inlay.jpg', 0.62, 0.70, 1.25, 0.36)      # mother-of-pearl inlay = craftsmanship (UNESCO beat)
# label on the old ensemble photo so nobody takes the player for Sadıqcan himself
from PIL import ImageDraw, ImageFont
im = Image.open(D + 'p4_chest.jpg'); d = ImageDraw.Draw(im, 'RGBA')
f = ImageFont.truetype('/usr/share/fonts/opentype/inter/InterDisplay-SemiBold.otf', 38)
lab = 'XIX əsrin sonu: tar artıq sinədə çalınır'
w = d.textlength(lab, font=f); d.rounded_rectangle([120, 850, 120 + w + 40, 912], 14, fill=(12, 14, 22, 170))
d.text((140, 858), lab, font=f, fill=(255, 255, 255)); im.save(D + 'p4_chest.jpg', quality=94)
