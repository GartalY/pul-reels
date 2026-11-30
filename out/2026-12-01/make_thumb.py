# YouTube Shorts thumbnail (GARTAL 2026-11-29 rule 1): number + name inside the centre 1080x1080 (y 420..1500).
import sys; sys.path.insert(0, '.')
from PIL import Image, ImageDraw
from factgen import load, F, GOLD, WHITE
exec(open('out/2026-12-01/prep_photos.py').read().split("place(load(S + 'tiger_a.jpg')")[0])
im = load(S + 'tiger_a.jpg'); bg = blurbg(im)
s = 1080 / im.width; fg = im.resize((1080, int(im.height * s)), Image.LANCZOS); bg.paste(fg, (0, 1000))
d = ImageDraw.Draw(bg, 'RGBA'); d.rectangle([0, 450, W, 980], fill=(12, 14, 22, 200))
def ctr(y, t, f, c): d.text(((W - d.textlength(t, font=f)) / 2, y), t, font=f, fill=c)
ctr(480, '1832, 1932, 1992?', F('Black', 110), GOLD)
ctr(640, 'AZƏRBAYCANDA', F('Black', 92), WHITE); ctr(760, 'SON PƏLƏNG', F('Black', 92), WHITE)
ctr(880, 'HANSI İLDƏ OVLANIB?', F('Black', 64), GOLD)
bg.save('out/2026-12-01/thumb_yt.jpg', quality=90)
