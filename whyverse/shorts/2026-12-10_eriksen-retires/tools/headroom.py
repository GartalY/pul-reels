# add soft headroom above photos whose head sits at the very top, so the pulse line never crosses a face
import numpy as np
from PIL import Image, ImageFilter
SRC, DST = '/tmp/orig/', 'img/'
for k, e in {'2014': .085, 'ars': .06, 'fab': .15, 'soldado': .09, 'bre': .12, 'mu': .05}.items():
    im = Image.open(f'{SRC}{k}.jpg').convert('RGB'); w, h = im.size; E = int(h * e); F = int(h * .02)
    band = im.crop((0, 0, w, max(4, int(h * .012)))).resize((w, E + F)).filter(ImageFilter.GaussianBlur(w * .03))
    out = Image.new('RGB', (w, h + E)); out.paste(im, (0, E))
    a = np.full((E + F, w), 255, np.uint8); a[E:] = np.linspace(255, 0, F)[:, None]
    out.paste(band, (0, 0), Image.fromarray(a)); out.save(f'{DST}{k}.jpg', quality=92); print(k, out.size)
