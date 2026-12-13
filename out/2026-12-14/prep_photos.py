# Pre-compose 1080x1920 full-bleed frames for the 14 Dec 13:00 static reel (ADR women's suffrage, 1919).
import sys; sys.path.insert(0, '.')
from PIL import Image, ImageFilter, ImageEnhance
W, H = 1080, 1920; D = 'out/2026-12-14/'; S = 'fetch/img/2026-12-14_1_'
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
ses = load(S + 'adr_session.jpg')                                  # ADR parliament session 1918-20, PD
focus(ses, D + 'p0_hook.jpg', 0.72)                                 # deputies in papakhas, right rows
focus(ses, D + 'p1_hall.jpg', 0.47)                                 # centre rows + the woman in front (staff, not a deputy)
focus(ses, D + 'p6_left.jpg', 0.14)                                 # left rows by the window
mem = load(S + 'adr_members1920.jpg')                               # ADR deputies outside the building, 1920, PD
focus(mem, D + 'p2_members.jpg', 0.5)
focus(load(S + 'tagiyev_girls.jpg'), D + 'p3_tagiyev.jpg', 0.535)   # Tağıyev with pupils of the girls' school, PD
focus(load(S + 'manuscripts_bldg.jpg'), D + 'p4_bldg.jpg', 0.56)    # the building today (Institute of Manuscripts), CC0
blurfill(ses, D + 'p5_whole.jpg', y=360)                            # payoff: the whole hall
