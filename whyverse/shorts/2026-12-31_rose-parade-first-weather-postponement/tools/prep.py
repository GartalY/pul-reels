from PIL import Image, ImageFilter, ImageOps
import numpy as np
F='/home/claude/pul-reels/fetch/img/wv1231'; D='/home/claude/reels/rose/img/'
def ext(im,top,bot,F_=120,cl=''):
    w,h=im.size; H=h+top+bot; a=np.asarray(im); idx=np.abs(np.arange(-top,h+bot)); idx=np.where(idx>=h,2*(h-1)-idx,idx); idx=np.clip(np.abs(idx),0,h-1); raw=np.arange(-top,h+bot); idx=np.where((raw<0)&('t' in cl),6,idx); idx=np.where((raw>=h)&('b' in cl),h-8,idx); m=Image.fromarray(a[idx])
    bl=m.resize((w//8,H//8)).filter(ImageFilter.GaussianBlur(14)).resize((w,H),3); y=np.arange(H)
    al=np.clip(np.minimum((y-top)/F_ if top else np.ones(H),(top+h-y)/F_ if bot else np.ones(H)),0,1)
    bl.paste(m,(0,0),Image.fromarray((np.repeat(al[:,None],w,1)*255).astype('uint8'))); return bl
def go(src,out,W,top,bot,crop=None,gam=1,F_=120,ac=False,cl=''):
    im=ImageOps.exif_transpose(Image.open(F+src)).convert('RGB')
    if crop: im=im.crop([round(v*s) for v,s in zip(crop,im.size*2)])
    im=im.resize((W,round(im.height*W/im.width)),1)
    if ac: im=ImageOps.autocontrast(im,1)
    if gam!=1: im=im.point(lambda v:int(255*(v/255)**gam))
    e=ext(im,top,bot,F_,cl); e.save(D+out,quality=92); print(out,im.size,'->',e.size,'top',top)
go('d_p2017.jpg','p1.jpg',2400,1200,2200,cl='tb')
go('e_tally.jpg','p2.jpg',3000,500,1500,(.045,.05,.965,.945),1.25,200,True,'tb')
go('_goes_psw.jpg','p3.jpg',2400,0,1200,(0,0,1,.982),1,200)
go('d_h1930.jpg','p4.jpg',3000,300,900,(.045,.035,.975,.95),1.1,200,True,'tb')
go('d_b2006.jpg','p5.jpg',2160,900,1800,(.235,.255,.95,.862),1,90)
go('e_ups.jpg','p6.jpg',2400,900,900,cl='tb')
