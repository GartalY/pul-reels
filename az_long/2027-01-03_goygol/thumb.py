import cv2,numpy as np
from PIL import Image,ImageDraw,ImageFont,ImageFilter,ImageEnhance
FD='/home/claude/pul-reels/3d/2026-12-31_goygol/fonts/'; W,H=1280,720
def make(n,out,box,sat=1.35):
    im=Image.open(f'/home/claude/fq/fetch/img/az0103_{n}.jpg').convert('RGB'); w,h=im.size; x,y,z=box; cw=min(w,h*16/9)/z; ch=cw*9/16; X=x*w-cw/2; Y=y*h-ch/2; X=min(max(0,X),w-cw); Y=min(max(0,Y),h-ch); im=im.crop((int(X),int(Y),int(X+cw),int(Y+ch))).resize((W*2,H*2),Image.LANCZOS)
    im=ImageEnhance.Color(im).enhance(sat); im=ImageEnhance.Contrast(im).enhance(1.12); im=ImageEnhance.Brightness(im).enhance(1.06); a=np.asarray(im,np.float32)
    v,u=np.mgrid[0:H*2,0:W*2].astype(np.float32); g=np.clip(1-(v/(H*2))/.62,0,1)**.9*.62; a=a*(1-g[...,None])+np.array([5,14,32])*g[...,None]; im=Image.fromarray(a.astype(np.uint8))
    L=Image.new('RGBA',im.size,(0,0,0,0)); d=ImageDraw.Draw(L); f1=ImageFont.truetype(FD+'display.otf',520); f2=ImageFont.truetype(FD+'display.otf',262)
    d.text((74,26),'GÖYGÖL',font=f1,fill=(255,255,255,255)); d.text((88,566),'NECƏ YARANIB?',font=f2,fill=(255,197,51,255))
    s=L.split()[3].filter(ImageFilter.GaussianBlur(26)).point(lambda p:min(255,int(p*1.5))); sh=Image.new('RGBA',im.size,(3,8,20,255)); sh.putalpha(s); im=im.convert('RGBA'); im.alpha_composite(sh); im.alpha_composite(L); im.convert('RGB').resize((W,H),Image.LANCZOS).save(out,quality=92)
make(14,'thumb_goygol.jpg',(.5,.55,1.0))
