# Pre-compose full-bleed 1080x1920 frames for the 21 Dec 13:00 static reel (Çillə gecəsi): subject placed ABOVE the
# beat text box (y 1040-1400), so the fruit is visible while the text reads.
from PIL import Image, ImageFilter
W, H = 1080, 1920; D = 'out/2026-12-21/'; S = 'fetch/img/1221_1_'
def place(name, out, sx, sy, zoom, ty=0.33):
    """sx, sy: subject centre in the source (0-1); placed at x=0.5*W-ish, y=ty*H of the output."""
    im = Image.open(S + name).convert('RGB')
    s = max(W / im.width, H / im.height) * zoom; w, h = int(im.width * s) + 1, int(im.height * s) + 1
    big = im.resize((w, h), Image.LANCZOS).filter(ImageFilter.UnsharpMask(2, 60, 2))
    x0 = min(max(0, int(sx * w - W / 2)), w - W); y0 = min(max(0, int(sy * h - ty * H)), h - H)
    big.crop((x0, y0, x0 + W, y0 + H)).save(D + out, quality=94)
place('cille_nar.jpg', 'p2_nar.jpg', 0.36, 0.58, 1.7)      # pomegranates on the plate (Milada Vigerova)
place('cille_qarpiz.jpg', 'p3_qarpiz.jpg', 0.5, 0.74, 1.35)  # watermelon (Tanalee Youngblood)
