# Pre-compose 1080x1920 full-bleed frames for the 15 Dec 13:00 static reel (Bazardüzü).
import sys; sys.path.insert(0, '.')
from PIL import Image, ImageFilter, ImageEnhance
W, H = 1080, 1920; D = 'out/2026-12-15/'; S = 'fetch/img/2026-12-15_1_'
def load(p, box=None):
    im = Image.open(p).convert('RGB')
    return im.crop(box) if box else im
def focus(im, out, fx, fy=0.5, zoom=1.0, sharp=120):
    s = max(W / im.width, H / im.height) * zoom; w, h = int(im.width * s) + 1, int(im.height * s) + 1
    big = im.resize((w, h), Image.LANCZOS).filter(ImageFilter.UnsharpMask(3, sharp, 2))
    x0 = min(max(0, int(fx * w - W / 2)), w - W); y0 = min(max(0, int(fy * h - H / 2)), h - H)
    big.crop((x0, y0, x0 + W, y0 + H)).save(out, quality=94)
def blurfill(im, out, y=0, width=W):
    s = max(W / im.width, H / im.height); bg = im.resize((int(im.width * s) + 1, int(im.height * s) + 1), Image.LANCZOS)
    bg = bg.crop(((bg.width - W) // 2, (bg.height - H) // 2, (bg.width - W) // 2 + W, (bg.height - H) // 2 + H))
    bg = ImageEnhance.Brightness(bg.filter(ImageFilter.GaussianBlur(40))).enhance(0.45)
    fg = im.resize((width, int(im.height * width / im.width)), Image.LANCZOS)
    m = Image.new('L', fg.size, 255)
    for i in range(200): m.paste(int(255 * i / 200), (0, fg.height - 1 - i, fg.width, fg.height - i))
    bg.paste(fg, ((W - width) // 2, y), m); bg.save(out, quality=94)
det = load(S + 'bazarduzu_detail.jpg')                    # Freieck, CC BY-SA 3.0
aer = load(S + 'bazarduzu_aerial.jpg')                    # Atlasouranospiscium, CC BY 4.0
yar = load(S + 'bazarduzu_yarudag.jpg')                   # Kupr31, CC BY-SA 4.0 (text mark bottom-left -> cropped away)
yar = yar.crop((0, 0, yar.width, int(yar.height * 0.90)))
focus(det, D + 'p0_hook.jpg', 0.62)                       # main summit face
focus(yar, D + 'p1_yarudag.jpg', 0.62)                    # summit from Yarudag pass
focus(aer, D + 'p2_aerial.jpg', 0.50)                     # aerial, snowy top
focus(det, D + 'p3_ridge.jpg', 0.22)                      # left ridge
focus(aer, D + 'p4_clouds.jpg', 0.78, zoom=1.05)          # clouds on the right
blurfill(aer, D + 'p5_aerial_whole.jpg', y=380)           # twist: whole aerial view
blurfill(yar, D + 'p6_yarudag_whole.jpg', y=380)          # payoff: whole massif
