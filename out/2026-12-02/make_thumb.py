# YouTube Shorts thumbnail (GARTAL 2026-11-29 rule 1): number + name inside the centre 1080x1080 (y 420..1500).
import sys; sys.path.insert(0, '.')
from PIL import Image, ImageDraw
from factgen import F, GOLD, WHITE
W = 1080
bg = Image.open('out/2026-12-02/p4_kq8.jpg').convert('RGB')
d = ImageDraw.Draw(bg, 'RGBA'); d.rectangle([0, 560, W, 1160], fill=(12, 14, 22, 205))
def ctr(y, t, f, c): d.text(((W - d.textlength(t, font=f)) / 2, y), t, font=f, fill=c)
ctr(600, '76,7 MİLYON TAMAŞAÇI', F('Black', 82), GOLD)
ctr(730, '«BRİLYANT ƏL»İN', F('Black', 96), WHITE)
ctr(860, '«İSTANBULU»', F('Black', 96), WHITE)
ctr(1000, 'ƏSLİNDƏ BAKIDIR', F('Black', 96), GOLD)
bg.save('out/2026-12-02/thumb_yt.jpg', quality=90)
