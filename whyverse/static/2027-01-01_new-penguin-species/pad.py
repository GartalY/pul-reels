"""Scale a photo, then extend its background above/below (blurred edge strips, soft seam) so the penguins sit between the text blocks.
python3 pad.py src out top_share bottom_share [height]"""
import sys
from PIL import Image, ImageFilter
src, out, top, bot = sys.argv[1], sys.argv[2], float(sys.argv[3]), float(sys.argv[4])
h0 = int(sys.argv[5]) if len(sys.argv) > 5 else 1700
im = Image.open(src).convert("RGB"); im = im.resize((round(im.width*h0/im.height), h0), Image.LANCZOS)
W, H = im.size; t, b = int(H*top), int(H*bot)
bg = Image.new("RGB", (W, H+t+b))
if t: bg.paste(im.crop((0, 0, W, 60)).resize((W, t)), (0, 0))
if b: bg.paste(im.crop((0, H-60, W, H)).resize((W, b)), (0, t+H))
bg.paste(im, (0, t)); bg = bg.filter(ImageFilter.GaussianBlur(45))
m = Image.new("L", (1, H)); e = 150
for y in range(H): m.putpixel((0, y), int(255*min(1, (y/e) if t else 1, ((H-1-y)/e) if b else 1)))
bg.paste(im, (0, t), m.resize((W, H))); bg.save(out, quality=90)
