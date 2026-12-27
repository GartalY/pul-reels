# extend a photo above/below with a blurred mirror of itself (feathered seam) so it fills 9:16; rewrites the y fractions in film.js
from PIL import Image, ImageFilter, ImageOps
import numpy as np, re
f='/home/claude/reels/noreaster/film.js'; s=open(f).read(); D='/home/claude/reels/noreaster/img/'
def ext(k,top,bot):
    im=Image.open(f'{D}{k}.jpg').convert('RGB'); w,h=im.size; H=h+top+bot
    a=np.asarray(im); idx=np.abs(np.arange(-top,h+bot)); idx=np.where(idx>=h,2*(h-1)-idx,idx); m=Image.fromarray(a[idx])
    bl=m.resize((w//8,H//8)).filter(ImageFilter.GaussianBlur(14)).resize((w,H),3)
    y=np.arange(H); F=140; al=np.clip(np.minimum((y-top)/F if top else np.ones(H),(top+h-y)/F if bot else np.ones(H)),0,1)
    mk=Image.fromarray((np.repeat(al[:,None],w,1)*255).astype('uint8')); bl.paste(m,(0,0),mk); bl.save(f'{D}{k}.jpg',quality=91)
    return lambda v: round((v*h+top)/H,4)
for k,t,b in [('p1',150,560),('p2',480,1050),('p3',0,150),('p4',0,320)]:
    g=ext(k,t,b); s=re.sub(r"(k: '%s'.*)"%k,lambda m:re.sub(r"y: ([\d.]+)",lambda n:f"y: {g(float(n[1]))}",m[1]),s,count=1)
    if k=='p1':
        i=s.index('const TR = ');j=s.index(';\n',i); s=s[:i]+re.sub(r"\[([\d.]+), ([\d.]+)\]",lambda n:f"[{n[1]}, {g(float(n[2]))}]",s[i:j])+s[j:]
        i=s.index('const CITIES = ');j=s.index(';\n',i); s=s[:i]+re.sub(r"(', [\d.]+), ([\d.]+)",lambda n:f"{n[1]}, {g(float(n[2]))}",s[i:j])+s[j:]
    if k=='p2': assert 'v.Y(0.487)' in s; s=s.replace('v.Y(0.487)',f'v.Y({g(.487)})')
    if k=='p3': assert 'v.Y(0.413)' in s; s=s.replace('v.Y(0.413)',f'v.Y({g(.413)})')
s=s.replace("g.addColorStop(0.62, `rgba(${c},1)`); g.addColorStop(1, `rgba(${c},1)`)","g.addColorStop(0.62, `rgba(${c},0.86)`); g.addColorStop(1, `rgba(${c},0.80)`)")
s=s.replace("ctx.createLinearGradient(0, 0, 0, 520)","ctx.createLinearGradient(0, 0, 0, 430)").replace("ctx.fillRect(0, 0, W, 520)","ctx.fillRect(0, 0, W, 430)").replace("g2.addColorStop(0, `rgba(${c},0.92)`); g2.addColorStop(0.65, `rgba(${c},0.6)`)","g2.addColorStop(0, `rgba(${c},0.8)`); g2.addColorStop(0.65, `rgba(${c},0.45)`)")
open(f,'w').write(s)
