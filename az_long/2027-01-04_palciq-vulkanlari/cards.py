# chapter cards 1920x1080 (work/card_N.jpg) + the NASA triple cut into three equal views (work/kumani_*.jpg)
import cv2,numpy as np
from PIL import Image,ImageDraw,ImageFont
from script import LONG
B='/home/claude/fq/fetch/img/'; F=lambda s,k='Black':ImageFont.truetype(f'/usr/share/fonts/opentype/inter/InterDisplay-{k}.otf',s)
BG=['p05','p28','p02','p52','p06','nasa_kumanibank_oli_20230214_lrg','p47']
for i,((t,_),b) in enumerate(zip(LONG,BG)):
    im=cv2.imread(B+b+'.jpg'); h,w=im.shape[:2]; cw=min(w,h*16//9); ch=cw*9//16; im=cv2.resize(im[(h-ch)//2:(h-ch)//2+ch,(w-cw)//2:(w-cw)//2+cw],(1920,1080),interpolation=cv2.INTER_AREA); im=cv2.GaussianBlur(im,(0,0),7).astype(np.float32)*.42+np.array([16,8,3.])
    I=Image.fromarray(np.clip(im,0,255).astype(np.uint8)[...,::-1]); d=ImageDraw.Draw(I); d.text((960,390),str(i+1),font=F(170),fill=(255,197,51),anchor='mm'); s=100
    while d.textlength(t,font=F(s,'Bold'))>1640: s-=2
    d.text((960,570),t,font=F(s,'Bold'),fill='white',anchor='mm'); d.rounded_rectangle((750,672,1170,678),3,fill=(255,197,51)); I.save(f'work/card_{i+1}.jpg',quality=92)
n=Image.open(B+'nasa_kumanibank_oli2_20241225_lrg.jpg').convert('RGB'); w,h=n.size; a=np.asarray(n.convert('L')).mean(0); print(w,h,[i for i in range(5,w-5) if a[i]>a[max(0,i-4)]+60][:12])
n.save('work/kumani_triple.jpg',quality=95)
