# YouTube Shorts thumbnail (GARTAL 2026-11-29 rule 1): number + name inside the centre 1080x1080 (y 420..1500).
import sys; sys.path.insert(0, '.')
from PIL import Image, ImageDraw
from factgen import F, GOLD, WHITE
W = 1080
bg = Image.open('out/2026-12-03/p6_stamp.jpg').convert('RGB')
d = ImageDraw.Draw(bg, 'RGBA'); d.rectangle([0, 600, W, 1220], fill=(12, 14, 22, 215))
def ctr(y, t, f, c): d.text(((W - d.textlength(t, font=f)) / 2, y), t, font=f, fill=c)
ctr(630, 'ASTEROİD 4980', F('Black', 110), GOLD)
ctr(790, 'KOSMOSDA BİR', F('Black', 92), WHITE)
ctr(905, 'BAKILININ ADI:', F('Black', 92), WHITE)
ctr(1050, 'MÜSLÜM MAQOMAYEV', F('Black', 88), GOLD)
bg.save('out/2026-12-03/thumb_yt.jpg', quality=90)
