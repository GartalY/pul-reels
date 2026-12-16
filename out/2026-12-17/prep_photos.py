# Pre-compose 1080x1920 full-bleed frames for the 17 Dec 13:00 static reel (Ceyms Bond Bakıda, 1999).
import sys; sys.path.insert(0, '.')
from PIL import Image, ImageFilter, ImageEnhance
W, H = 1080, 1920; D = 'out/2026-12-17/'; S = 'fetch/img/1217_1_'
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
bro = load(S + 'brosnan.jpg')                       # Sebaso, CC BY-SA 3.0
pmp = load(S + 'oilpump_baku.jpg')                  # Gulustan, CC BY-SA 3.0
fld = load(S + 'oilfields_baku.jpg')                # Adam Jones, CC BY-SA 2.0
old = load(S + 'baku_oilwells_1903.jpg', (0, 0, 1500, 900))   # public domain, printed caption cropped off
focus(bro, D + 'p0_hook.jpg', 0.5, 0.45)            # Brosnan face (hook)
blurfill(bro, D + 'p1_face.jpg', y=170, width=640)   # whole portrait, face above the text
blurfill(old, D + 'p2_old.jpg', y=380)              # old Baku oil wells (pipeline / oil story)
focus(pmp, D + 'p3_pump.jpg', 0.30)                 # pumpjack + Baku skyline
focus(fld, D + 'p4_field.jpg', 0.80)                # oil field dirt road (chase)
blurfill(fld, D + 'p5_field_whole.jpg', y=380)      # twist: whole field
blurfill(pmp, D + 'p6_pump_whole.jpg', y=380)       # payoff: whole pump + city
