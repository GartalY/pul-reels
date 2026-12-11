# soft headroom above photos whose head sits near the top, so the 120-seat tally never crosses a face
import numpy as np
from PIL import Image, ImageFilter
SRC, DST = '/home/claude/reels/orig/', 'img/'
for k, e in {'n1': .16, 'n3': .10, 'e1': .14, 'e2': .14, 'e6': .16, 'e3': .12, 'mor': .0}.items():
    if not e: continue
    im = Image.open(f'{SRC}{k}.jpg').convert('RGB'); w, h = im.size; E = int(h * e); F = int(h * .03)
    band = im.crop((0, 0, w, max(4, int(h * .012)))).resize((w, E + F)).filter(ImageFilter.GaussianBlur(w * .03))
    out = Image.new('RGB', (w, h + E)); out.paste(im, (0, E))
    a = np.full((E + F, w), 255, np.uint8); a[E:] = np.linspace(255, 0, F)[:, None]
    out.paste(band, (0, 0), Image.fromarray(a)); out.save(f'{DST}{k}.jpg', quality=92); print(k, out.size)
