"""Extend plain water above/below a photo (blurred mirror) so the whales sit between the text blocks."""
import sys
from PIL import Image, ImageOps, ImageFilter
src, out, top, bot = sys.argv[1], sys.argv[2], float(sys.argv[3]), float(sys.argv[4])
im = Image.open(src).convert("RGB"); h0 = 1250; im = im.resize((round(im.width*h0/im.height), h0), Image.LANCZOS)
W, H = im.size; t, b = int(H*top), int(H*bot)
bg = Image.new("RGB", (W, H+t+b))
f = ImageOps.flip(im)
bg.paste(im.crop((0, 0, W, 60)).resize((W, t)), (0, 0)); bg.paste(im.crop((0, H-60, W, H)).resize((W, b)), (0, t+H)); bg.paste(im, (0, t))
bg = bg.filter(ImageFilter.GaussianBlur(45))
m = Image.new("L", (1, H)); e = 110
for y in range(H): m.putpixel((0, y), int(255*min(1, (y/e) if top else 1, ((H-1-y)/e) if bot else 1)))
bg.paste(im, (0, t), m.resize((W, H))); bg.save(out, quality=90)
