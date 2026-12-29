from PIL import Image, ImageFilter, ImageOps
import numpy as np
F='/home/claude/pul-reels/fetch/img/1229w_'; D='/home/claude/reels/cuba/img/'
def ext(im,top,bot,F_=120):
    w,h=im.size; H=h+top+bot; a=np.asarray(im); idx=np.abs(np.arange(-top,h+bot)); idx=np.where(idx>=h,2*(h-1)-idx,idx); m=Image.fromarray(a[idx])
    bl=m.resize((w//8,H//8)).filter(ImageFilter.GaussianBlur(10)).resize((w,H),3); y=np.arange(H)
    al=np.clip(np.minimum((y-top)/F_ if top else np.ones(H),(top+h-y)/F_ if bot else np.ones(H)),0,1)
    bl.paste(m,(0,0),Image.fromarray((np.repeat(al[:,None],w,1)*255).astype('uint8'))); return bl
def go(src,out,W,top,bot,crop=None,gam=1):
    im=ImageOps.exif_transpose(Image.open(F+src)).convert('RGB')
    if crop: im=im.crop(crop)
    if im.width>W: im=im.resize((W,round(im.height*W/im.width)),3)
    if gam==-1:
        im=im.point(lambda v:int(255*min(1,(v/214))**1.45)); gam=1
    if gam!=1: im=im.point(lambda v:int(255*(v/255)**gam))
    e=ext(im,top,bot) if top or bot else im; e.save(D+out,quality=92); print(out,im.size,e.size)
go('hands.jpg','p1.jpg',3000,700,900)
go('bruno.jpg','p2.jpg',3000,400,900)
go('ike.jpg','p3.jpg',2000,700,700)
go('sect2.jpg','p4.jpg',3000,400,1300)
go('sect1.jpg','p5.jpg',3000,900,1300)
go('raise1.jpg','p6.jpg',3000,900,1300,None,-1)
