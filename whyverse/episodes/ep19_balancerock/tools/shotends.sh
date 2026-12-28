#!/bin/sh
# shotends.sh c0 -> out/ends_c0.png : two frames of every shot (60 % through and the last one), 4 per row, in order
cd "$(dirname "$0")/../film"; export CHROME_PATH=/home/claude/bin/chrome-nosandbox; rm -rf out/stills
T=$(node -e "
const s=require('./score'),c='$1',C=s.CH[c];const k=Object.keys(s.ev).filter(k=>new RegExp('^'+c+'_s\\\\d').test(k)).map(k=>s.ev[k]);k.push(C.t0);if(c==='c0')k.push(s.ev.title0);const q=[...new Set(k)].sort((a,b)=>a-b).filter((t,i,a)=>i===0||t-a[i-1]>0.3);k.length=0;k.push(...q);const o=[];k.forEach((t,i)=>{const e=i+1<k.length?k[i+1]:C.t1;o.push((t+(e-t)*0.58).toFixed(2),(e-0.42).toFixed(2))});console.log(o.join(' '))")
node engine/render.js stills $T 2>&1 | grep -iE "error|warn" | head; python3 - "$1" <<'PY'
import glob,sys,re
from PIL import Image,ImageDraw
f=sorted(glob.glob('out/stills/*.png'),key=lambda x:float(x.split('t_')[1][:-4])); w,h,c=480,270,4
im=Image.new('RGB',(w*c,h*((len(f)+c-1)//c)))
for i,x in enumerate(f):
    a=Image.open(x).convert('RGB').resize((w,h)); ImageDraw.Draw(a).text((8,h-16),x.split('t_')[1][:-4],fill=(255,0,255)); im.paste(a,((i%c)*w,(i//c)*h))
im.save(f'out/ends_{sys.argv[1]}.png'); print(len(f),'frames')
PY
