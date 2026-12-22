# Full-bleed 1080x1920 frames for the 23 Dec 13:00 static reel (Mingəçevir su anbarı): subject ABOVE the beat text box (y 1040+).
from PIL import Image, ImageFilter, ImageOps
W, H = 1080, 1920; D = 'out/2026-12-23/'; S = 'fetch/img/1223_1_ming_'
def place(name, out, sx, sy, zoom, ty=0.33, extend=0):
    im = ImageOps.exif_transpose(Image.open(S + name)).convert('RGB')
    s = max(W / im.width, H / im.height) * zoom; w, h = round(im.width * s), round(im.height * s)
    big = im.resize((w, h), Image.LANCZOS).filter(ImageFilter.UnsharpMask(2, 60, 2))
    if extend:   # plain wall continued downwards
        b2 = Image.new('RGB', (w, h + extend)); b2.paste(big, (0, 0))
        b2.paste(big.crop((0, h - 60, w, h)).resize((w, extend)).filter(ImageFilter.GaussianBlur(6)), (0, h)); big = b2; h += extend
    x0 = min(max(0, int(sx * w - W / 2)), w - W); y0 = min(max(0, int(sy * (h - extend) - ty * H)), h - H)
    big.crop((x0, y0, x0 + W, y0 + H)).save(D + out, quality=94)
place('iss.jpg', 'p0_hook.jpg', 0.5, 0.45, 1.0, 0.5)          # whole reservoir from the ISS, dam + city below
place('nasa.jpg', 'p1_landsat.jpg', 0.45, 0.25, 1.0, 0.30)     # Landsat: reservoir tip + Kür valley
place('iss.jpg', 'p2_lake.jpg', 0.45, 0.22, 1.7, 0.30)         # the long lake between the ridges
place('pano.jpg', 'p3_dam.jpg', 0.42, 0.45, 1.0, 0.33)         # dam + SES towers
place('beach1.jpg', 'p4_shore.jpg', 0.5, 0.42, 1.0, 0.40)      # the shore today
place('museum.jpg', 'p5_museum.jpg', 0.62, 0.45, 1.0, 0.38)    # City History Museum
place('ses.jpg', 'p6_ses.jpg', 0.5, 0.45, 1.0, 0.33)           # Mingəçevir SES towers
