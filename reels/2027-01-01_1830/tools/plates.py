# Photo plates (assets/P1..P5): full-bleed 9:16 crops; small photos sit on their own blurred copy.
import numpy as np
from PIL import Image, ImageFilter, ImageEnhance
D='/home/claude/pul-reels/fetch/img/0101t_'
op=lambda n: Image.open(D+n).convert('RGB')
def save(im,n): im.save(f'assets/{n}.jpg',quality=92); print(n,im.size)
def sheet(src,box,y,name,top=True,blur=.6,dark=.62,fb=170,ft=170,pre=0):
    c=op(src)
    if pre: c=c.filter(ImageFilter.MedianFilter(3)).filter(ImageFilter.GaussianBlur(pre))
    c=c.crop(box); s=c.resize((1188,round(c.height*1188/c.width)),Image.LANCZOS).filter(ImageFilter.GaussianBlur(blur)).filter(ImageFilter.UnsharpMask(2,40,3))
    bg=ImageEnhance.Brightness(c.resize((1188,2112),Image.LANCZOS).filter(ImageFilter.GaussianBlur(45))).enhance(dark)
    if y>0 and top: bg.paste(c.crop((0,0,c.width,8)).resize((1188,y+200),Image.BICUBIC).filter(ImageFilter.GaussianBlur(40)),(0,0))
    m=np.ones((s.height,1188)); m[:ft]*=np.linspace(0,1,ft)[:,None]; m[-fb:]*=np.linspace(1,0,fb)[:,None]
    bg.paste(s,(0,y),Image.fromarray((m*255).astype('uint8'))); save(bg,name)
sheet('eldeniz_filmfond.jpg',(0,0,768,1024),330,'P1',ft=60)
v=op('vurgun47.jpg').crop((70,0,500,765)); save(v.resize((1188,round(765*1188/430)),Image.LANCZOS),'P2')
sheet('eldeniz_bizimyol.jpg',(190,0,530,370),270,'P3',top=False,pre=1.1)
sheet('eldeniz_kulis.jpg',(150,0,590,477),320,'P4',ft=60,pre=.4)
sheet('mirze_kinobiz.jpg',(0,0,325,459),160,'P5',ft=110,pre=.4)
