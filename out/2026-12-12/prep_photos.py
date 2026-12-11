# Pre-compose 1080x1920 full-bleed frames for the 12 Dec 13:00 static reel (Candy Cane Mountains / Şəkər əsası dağları, Xızı).
import sys; sys.path.insert(0, '.')
from PIL import Image, ImageFilter, ImageEnhance
W, H = 1080, 1920; D = 'out/2026-12-12/'; S = 'fetch/img/2026-12-12_1_'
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
focus(load(S + 'candy_cc0.jpg'), D + 'p0_hook.jpg', 0.30, 0.5, ty=960)              # bands (lumoplank, CC0)
focus(load(S + 'candy_red2.jpg'), D + 'p1_road.jpg', 0.86, 0.5, ty=960)            # bands + Baku-Quba road (AlexFirstov, CC BY-SA 4.0)
focus(load(S + 'candy_red3.jpg'), D + 'p2_layers.jpg', 0.35, 0.5, ty=960)          # layers (AlexFirstov, CC BY-SA 4.0)
focus(load(S + 'candy_red1.jpg'), D + 'p3_red.jpg', 0.62, 0.5, ty=960)             # red bands (AlexFirstov, CC BY-SA 4.0)
blurfill(load(S + 'belem_rostrum.jpg'), D + 'p5_belem.jpg', y=420)        # belemnite rostrum on chalk, Belgium (Géry Parent, CC BY-SA 3.0)
focus(load(S + 'candy_sefer.jpg'), D + 'p6_spring.jpg', 0.5, 0.5, ty=960)          # spring view (Sefer azeri, CC0)
blurfill(load(S + 'candy_sefer2.jpg'), D + 'p7_aerial.jpg', y=180)                  # aerial (Sefer azeri, CC0)
focus(load(S + 'candy_east.jpg'), D + 'p8_east.jpg', 0.55, 0.5, ty=960)            # eastern side (Ymblanter, CC BY-SA 4.0)
