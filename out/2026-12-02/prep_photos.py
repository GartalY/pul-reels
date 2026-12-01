# Pre-compose 1080x1920 full-bleed frames for the 2 Dec 13:00 static reel («Brilyant əl» in Baku).
# FULL-SCREEN PHOTOS (30 Nov): crops to 9:16 around the subject; subject kept above the beat text box (y 1040+).
import sys; sys.path.insert(0, '.')
from factgen import load
from PIL import Image
W, H = 1080, 1920; D = 'out/2026-12-02/'; S = 'fetch/img/2026-12-02_1_'
def focus(im, out, fx, fy, zoom=1.0, ty=600):
    s = max(W / im.width, H / im.height) * zoom; w, h = int(im.width * s), int(im.height * s)
    big = im.resize((w, h), Image.LANCZOS)
    x0 = min(max(0, int(fx * w - W / 2)), w - W); y0 = min(max(0, int(fy * h - ty)), h - H)
    big.crop((x0, y0, x0 + W, y0 + H)).save(out, quality=94)
focus(load(S + 'kichikgala_b.jpg'), D + 'p0_hook.jpg', 0.36, 0.5)        # hook: Kiçik Qala street + fortress wall
focus(load(S + 'gaidai1974.jpg'), D + 'p1_gaidai.jpg', 0.40, 0.4)        # Leonid Qayday 1974
focus(load(S + 'nikulin.jpg'), D + 'p2_nikulin.jpg', 0.5, 0.35)          # Yuri Nikulin 1960s
focus(load(S + 'icheri_streets.jpg'), D + 'p3_icheri.jpg', 0.5, 0.45)    # İçərişəhər street
focus(load(S + 'pharmacy.jpg'), D + 'p4_kq8.jpg', 0.86, 0.3, 1.15, 500)             # Kiçik Qala 8, «Brilyant əl» cafe sign
focus(load(S + 'kichikgala_c.jpg'), D + 'p5_kq16.jpg', 0.45, 0.4)        # Kiçik Qala 16
focus(load(S + 'fountains.jpg'), D + 'p6_fountains.jpg', 0.5, 0.45)      # Fəvvarələr meydanı (Amfibiya adamı)
focus(load(S + 'kq14.jpg'), D + 'p7_kq14.jpg', 0.5, 0.4)                 # payoff: Kiçik Qala 14
