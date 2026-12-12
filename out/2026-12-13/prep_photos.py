# Pre-compose 1080x1920 full-bleed frames for the 13 Dec 13:00 static reel (Baku oil in WWII).
import sys; sys.path.insert(0, '.')
from PIL import Image, ImageFilter, ImageEnhance
W, H = 1080, 1920; D = 'out/2026-12-13/'; S = 'fetch/img/2026-12-13_1_'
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
import cv2, numpy as np
def descratch(im):                                                  # remove the dark scratch in the sky (orig x 1190-1262, y 340-412)
    a = np.array(im); g = cv2.cvtColor(a, cv2.COLOR_RGB2GRAY); m = np.zeros(g.shape, np.uint8)
    box = g[338:416, 1196:1266]; m[338:416, 1196:1266] = (box < 190).astype(np.uint8) * 255
    m = cv2.dilate(m, np.ones((5, 5), np.uint8)); m[416:, :] = 0      # keep the derrick top below y≈416
    return Image.fromarray(cv2.inpaint(a, m, 6, cv2.INPAINT_TELEA))
oil = descratch(load(S + 'kaganovich1940.jpg')).crop((30, 22, 1592, 990))   # RAF 1940, PD — trim the cream print border
focus(oil, D + 'p0_hook.jpg', 0.57)                                 # central derrick cluster
focus(oil, D + 'p1_left.jpg', 0.11)                                 # the big derrick, left
focus(oil, D + 'p4_right.jpg', 0.86)                                # road, houses, steam, workers
blurfill(oil, D + 'p7_whole.jpg', y=300)                             # payoff: the whole oilfield, untouched
blurfill(load(S + 'mamedaliyev.jpg'), D + 'p3_mamed.jpg', y=170, width=900)   # Yusif Məmmədəliyev, PD
blurfill(load(S + 'gko1941.jpg'), D + 'p2_gko.jpg', y=120, width=1000)        # GKO order 14 Dec 1941 (Baku port), PD
mp = load(S + 'caucasus1942map.jpg')                                # Battle of the Caucasus 1942 map, RU MoD, CC BY 4.0
focus(mp.crop((380, 60, 1110, 760)), D + 'p5_map_n.jpg', 0.5)       # German arrows driving south
focus(mp.crop((900, 420, 1480, 990)), D + 'p6_map_e.jpg', 0.5)      # front stops at Mozdok/Ordzhonikidze, Caspian, AZ SSR
