# Pre-compose 1080x1920 full-bleed frames for the 11 Dec 13:00 static reel (Siemens brothers in Gədəbəy, 1864).
import sys; sys.path.insert(0, '.')
from PIL import Image, ImageFilter, ImageEnhance
W, H = 1080, 1920; D = 'out/2026-12-11/'; S = 'fetch/img/2026-12-11_1_'
def load(p):
    im = Image.open(p)
    if im.mode == 'RGBA':
        bg = Image.new('RGBA', im.size, (60, 60, 60, 255)); bg.alpha_composite(im); im = bg
    return im.convert('RGB')
def focus(im, out, fx, fy, zoom=1.0, ty=600, bright=1.0, sharp=0):
    s = max(W / im.width, H / im.height) * zoom; w, h = int(im.width * s) + 1, int(im.height * s) + 1
    big = im.resize((w, h), Image.LANCZOS)
    if sharp: big = big.filter(ImageFilter.UnsharpMask(4, sharp, 2))
    if bright != 1: big = ImageEnhance.Brightness(big).enhance(bright)
    x0 = min(max(0, int(fx * w - W / 2)), w - W); y0 = int(fy * h - ty)
    top, bot = max(0, -y0), max(0, y0 + H - h)             # subject must sit clear of the text: extend with a blurred mirror
    if top or bot:
        ext = Image.new('RGB', (w, h + top + bot)); ext.paste(big, (0, top))
        if top: ext.paste(big.crop((0, 0, w, 12)).resize((w, top), Image.BICUBIC).filter(ImageFilter.GaussianBlur(25)), (0, 0))
        if bot: ext.paste(big.crop((0, h - bot, w, h)).transpose(Image.FLIP_TOP_BOTTOM).filter(ImageFilter.GaussianBlur(6)), (0, h + top))
        big = ext; y0 += top
    big.crop((x0, y0, x0 + W, y0 + H)).save(out, quality=94)
def blurfill(im, out, y=0, width=W):
    s = max(W / im.width, H / im.height); bg = im.resize((int(im.width * s) + 1, int(im.height * s) + 1), Image.LANCZOS)
    bg = bg.crop(((bg.width - W) // 2, (bg.height - H) // 2, (bg.width - W) // 2 + W, (bg.height - H) // 2 + H))
    bg = ImageEnhance.Brightness(bg.filter(ImageFilter.GaussianBlur(40))).enhance(0.45)
    fg = im.resize((width, int(im.height * width / im.width)), Image.LANCZOS)
    m = Image.new('L', fg.size, 255)                       # soft lower edge, no hard seam
    for i in range(260): m.paste(int(255 * i / 260), (0, fg.height - 1 - i, fg.width, fg.height - i))
    bg.paste(fg, ((W - width) // 2, y), m); bg.save(out, quality=94)
focus(load(S + 'werner.png'), D + 'p0_hook.jpg', 0.47, 0.33, ty=1010)                # Werner von Siemens (Giacomo Brogi, PD), face under the hook band
blurfill(load(S + 'carl1870.jpg'), D + 'p1_carl.jpg', y=0)                           # Carl von Siemens c. 1870 (PD)
focus(load(S + 'gedebey_view.png'), D + 'p2_view.jpg', 0.5, 0.70, ty=740, zoom=1.15) # Gədəbəy (Sefer azeri, CC0)
focus(load(S + 'qalakend.jpg'), D + 'p3_qalakend.jpg', 0.56, 0.57, ty=720, sharp=40) # Qalakənd bridge (Gani Nasirov, CC BY-SA 4.0)
focus(load(S + 'chaldash.jpg'), D + 'p4_chaldash.jpg', 0.55, 0.60, ty=700)           # bridge arches (Gani Nasirov, CC BY-SA 4.0)
focus(load(S + 'gedebey_nature.png'), D + 'p5_forest.jpg', 0.28, 0.5, ty=700)        # forest (Sefer azeri, CC0)
focus(load(S + 'qanli1879.jpg'), D + 'p6_dark.jpg', 0.45, 0.62, ty=720, bright=1.35) # bridge, dark sky (Ttabefbou98, CC BY-SA 4.0)
focus(load(S + 'qanli1872.jpg'), D + 'p7_bridge.jpg', 0.48, 0.71, ty=740)            # bridge + snowy mountain (Khalig Valizadeh, CC BY-SA 4.0)
