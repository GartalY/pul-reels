#!/bin/sh
# tsheet.sh name t1 t2 … -> out/name.png : exact times, 4 per row
cd "$(dirname "$0")/../film"; export CHROME_PATH=/home/claude/bin/chrome-nosandbox; rm -rf out/stills; N=$1; shift
node engine/render.js stills "$@" 2>&1 | grep -iE "error" | head -5; python3 - "$N" <<'PY'
import glob,sys
from PIL import Image,ImageDraw
f=sorted(glob.glob('out/stills/*.png'),key=lambda x:float(x.split('t_')[1][:-4])); w,h,c=480,270,4
im=Image.new('RGB',(w*c,h*((len(f)+c-1)//c)))
for i,x in enumerate(f):
    a=Image.open(x).convert('RGB').resize((w,h)); ImageDraw.Draw(a).text((8,h-16),x.split('t_')[1][:-4],fill=(255,0,255)); im.paste(a,((i%c)*w,(i//c)*h))
im.save(f'out/{sys.argv[1]}.png'); print(len(f))
PY
