from PIL import Image, ImageFilter
import numpy as np
F='/home/claude/pul-reels/fetch/img/'; D='/home/claude/reels/chipbill/img/'
def ext(im,top,bot,F_=120):
    w,h=im.size; H=h+top+bot; a=np.asarray(im); idx=np.abs(np.arange(-top,h+bot)); idx=np.where(idx>=h,2*(h-1)-idx,idx); m=Image.fromarray(a[idx])
    bl=m.resize((w//8,H//8)).filter(ImageFilter.GaussianBlur(10)).resize((w,H),3); y=np.arange(H)
    al=np.clip(np.minimum((y-top)/F_ if top else np.ones(H),(top+h-y)/F_ if bot else np.ones(H)),0,1)
    bl.paste(m,(0,0),Image.fromarray((np.repeat(al[:,None],w,1)*255).astype('uint8'))); return bl
def go(src,out,W,top,bot,crop=None):
    im=Image.open(F+src).convert('RGB')
    if crop: im=im.crop(crop)
    if im.width>W: im=im.resize((W,round(im.height*W/im.width)),3)
    e=ext(im,top,bot); e.save(D+out,quality=92); print(out,im.size,e.size)
go('2026-12-02_r_trump25.jpg','p1.jpg',1920,200,900)
go('wv1228_b_nvsign.jpg','p2.jpg',2700,400,600)
go('2026-11-03_T_capitol2_u.jpg','p3.jpg',1600,300,200)
go('wv1228_c_const4.jpg','p4.jpg',3152,420,0,(60,90,3080,2700))
go('wv1228_b_clev.jpg','p5.jpg',1900,300,300)
