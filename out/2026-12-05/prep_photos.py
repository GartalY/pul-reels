# Pre-compose 1080x1920 full-bleed frames for the 5 Dec 13:00 static reel (Vladimir Menshov, born in Baku; Oscar 1981).
# FULL-SCREEN PHOTOS (30 Nov): crop to 9:16 around the face/subject, kept above the text box (y 960+).
import sys; sys.path.insert(0, '.')
from factgen import load
from PIL import Image, ImageFilter, ImageEnhance
W, H = 1080, 1920; D = 'out/2026-12-05/'; S = 'fetch/img/2026-12-05_1_'
def focus(im, out, fx, fy, zoom=1.0, ty=600):
    s = max(W / im.width, H / im.height) * zoom; w, h = int(im.width * s), int(im.height * s)
    big = im.resize((w, h), Image.LANCZOS)
    x0 = min(max(0, int(fx * w - W / 2)), w - W); y0 = min(max(0, int(fy * h - ty)), h - H)
    big.crop((x0, y0, x0 + W, y0 + H)).save(out, quality=94)
def blurfill(im, out, y=0, width=W):
    s = max(W / im.width, H / im.height); bg = im.resize((int(im.width * s), int(im.height * s)), Image.LANCZOS)
    bg = bg.crop(((bg.width - W) // 2, (bg.height - H) // 2, (bg.width - W) // 2 + W, (bg.height - H) // 2 + H))
    bg = ImageEnhance.Brightness(bg.filter(ImageFilter.GaussianBlur(40))).enhance(0.45)
    fg = im.resize((width, int(im.height * width / im.width)), Image.LANCZOS)
    bg.paste(fg, ((W - width) // 2, y)); bg.save(out, quality=94)
blurfill(load(S + 'mdnbit07.jpg'), D + 'p0_hook.jpg', y=560, width=W)          # hook: Menshov at the French "OSCAR" poster
blurfill(load(S + 'baku1930s_embankment.jpg'), D + 'p1_baku.jpg', y=170, width=W) # Baku embankment, 1930s (PD, small -> blur fill)
focus(load(S + 'mdnbit01.jpg'), D + 'p2_filming.jpg', 0.55, 0.35, ty=480)       # filming the movie (mos.ru)
focus(load(S + 'prodstill.jpg'), D + 'p3_still.jpg', 0.5, 0.25, ty=300)         # production still 1980 (Igor Gnevashev)
blurfill(load(S + 'menshov_alentova.jpg'), D + 'p4_alentova.jpg', y=170, width=W)  # Menshov + Vera Alentova, 1992 (both faces)
focus(load(S + 'dcp_cc0.jpg'), D + 'p5_dcp.jpg', 0.5, 0.45, ty=560)              # Dorothy Chandler Pavilion, LA (1981 ceremony venue)
focus(load(S + 'menshov2014.jpg'), D + 'p6_2014.jpg', 0.25, 0.4, ty=560)         # Menshov 2014
focus(load(S + 'menshov2018.jpg'), D + 'p7_2018.jpg', 0.5, 0.35, ty=520)         # portrait 2018
focus(load(S + 'mdnbit07.jpg'), D + 'p8_poster.jpg', 0.45, 0.3, ty=560)          # payoff: poster again (loop to hook)
