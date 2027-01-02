# thumbnail without Gartal's face (if he films: his cut-out goes on the left third)
import numpy as np,cv2
from PIL import Image,ImageDraw,ImageFont
im=cv2.imread('/home/claude/fq/fetch/img/p15.jpg'); h,w=im.shape[:2]; cw=int(w*.62); ch=cw*9//16; x,y=int(w*.10),int(h*.27); im=cv2.resize(im[y:y+ch,x:x+cw],(1280,720),interpolation=cv2.INTER_AREA).astype(np.float32)
g=im.mean(2,keepdims=True); im=g+(im-g)*1.25; im=(im-118)*1.18+112
yy,xx=np.mgrid[0:720,0:1280]; k=np.clip(1-yy/330,0,1)**1.1*.62; im=im*(1-k[...,None])+np.array([24,12,5.])*k[...,None]
I=Image.fromarray(np.clip(im,0,255).astype(np.uint8)[...,::-1]); d=ImageDraw.Draw(I); F=lambda s:ImageFont.truetype('/usr/share/fonts/opentype/inter/InterDisplay-Black.otf',s)
d.text((46,22),'SOYUQ',font=F(168),fill='white',stroke_width=9,stroke_fill=(8,14,24)); d.text((46,182),'VULKAN?',font=F(168),fill=(255,205,40),stroke_width=9,stroke_fill=(8,14,24))
I.save('thumb_place.jpg',quality=92)
