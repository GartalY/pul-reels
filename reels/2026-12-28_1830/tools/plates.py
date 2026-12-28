# Photo plates: 9:16 crops, number plates blurred (assets/P1..P6).
import numpy as np
from PIL import Image, ImageOps, ImageFilter, ImageEnhance
D='/home/claude/pul-reels/fetch/img/1228r_'
op=lambda n: ImageOps.exif_transpose(Image.open(D+n+'.jpg')).convert('RGB')
def blur(im,boxes,k,r):
    for cx,cy,w,h in boxes:
        b=[int((cx-w/2)*k),int((cy-h/2)*k),int((cx+w/2)*k),int((cy+h/2)*k)]; im.paste(im.crop(b).resize((3,2),Image.BILINEAR).resize((b[2]-b[0],b[3]-b[1]),Image.BICUBIC),b[:2])
    return im
def save(im,n,h=2300):
    if im.height>h: im=im.resize((round(im.width*h/im.height),h),Image.LANCZOS)
    im.save(f'assets/{n}.jpg',quality=90); print(n,im.size)
m=blur(op('moskva'),[(66,840,30,14),(219,976,52,17),(722,967,52,17),(776,789,40,14),(570,735,26,12),(550,686,24,11),(348,664,20,9),(243,670,20,10),(20,770,20,12),(528,631,18,9),(665,695,26,10),(158,642,20,9),(757,707,30,10),(484,566,18,8),(696,637,20,9),(620,604,18,8),(586,617,18,8)],2252/844,0)
save(m.crop((230,0,2020,3182)),'P1'); m.crop((230,0,2020,3182)).filter(ImageFilter.GaussianBlur(5)).resize((1013,1800)).save('assets/P6.jpg',quality=88)
k=4128/1467; h=op('hezi').crop([int(v*k) for v in (92,120,476,802)]); save(ImageEnhance.Brightness(h).enhance(1.12),'P2')
p=op('mm3'); W,H=p.size; e=int(H*.2); q=Image.new('RGB',(W,H+e)); q.paste(p,(0,0)); H0=H-52; a=np.linspace(0,1,H+e-H0)[:,None,None]; g=(np.array([84,86,86])*(1-a)+np.array([34,36,38])*a)*np.ones((1,W,1))+np.random.default_rng(3).normal(0,5,(H+e-H0,W,1)); s=Image.fromarray(g.clip(0,255).astype('uint8')); mk=Image.linear_gradient('L').resize((W,46)); f=Image.new('L',s.size,255); f.paste(mk,(0,0)); q.paste(s,(0,H0),f); c=1200; w=int((H+e)*9/16*1.03)
save(q.crop((c-w//2,0,c+w//2,H+e)),'P3')
save(op('m1a').crop((830,0,1890,1800)),'P4'); save(op('m1b').crop((60,0,1120,1800)),'P5')
