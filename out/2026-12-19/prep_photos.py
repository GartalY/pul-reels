# Pre-compose 1080x1920 full-bleed frames for the 19 Dec 13:00 static reel (Kəlağayı).
import sys; sys.path.insert(0, '.')
from PIL import Image, ImageFilter
W, H = 1080, 1920; D = 'out/2026-12-19/'; S = 'fetch/img/1219_1_'
def focus(name, out, fx, fy=0.5, zoom=1.0):
    im = Image.open(S + name).convert('RGB')
    s = max(W / im.width, H / im.height) * zoom; w, h = int(im.width * s) + 1, int(im.height * s) + 1
    big = im.resize((w, h), Image.LANCZOS).filter(ImageFilter.UnsharpMask(2, 80, 2))
    x0 = min(max(0, int(fx * w - W / 2)), w - W); y0 = min(max(0, int(fy * h - H / 2)), h - H)
    big.crop((x0, y0, x0 + W, y0 + H)).save(D + out, quality=94)
focus('kel_scarves.jpg', 'p0_hook.jpg', 0.55)        # hook: rack of silk kəlağayılar (Urmen19)
focus('basgal_village.jpg', 'p1_basqal.jpg', 0.42)   # Basqal village (Asif Masimov)
focus('kel_museum.jpg', 'p2_silk.jpg', 0.6)          # plain silk cloths, museum (Interfase)
focus('kel_cc0_2.jpg', 'p3_dyes.jpg', 0.45, 0.8, 1.3)      # dyed scarves (Moses, CC0)
focus('kel_stamps7.jpg', 'p4_stamp.jpg', 0.5, 0.55)  # wooden stamp in hand (Rəcəb Yaxşı)
focus('kel_stamps1.jpg', 'p5_stamps.jpg', 0.5)       # shelf of stamps (Rəcəb Yaxşı)
focus('kel_cc0.jpg', 'p6_colours.jpg', 0.42, 0.8, 1.3)    # blue/white/red/orange scarves (CC0)
focus('kel_making7.jpg', 'p7_red.jpg', 0.5)          # red patterned kəlağayı (Urmen19)
