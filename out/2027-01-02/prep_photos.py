"""Pictures for the 2 Jan 2027 13:00 Arif Məlikov / «Məhəbbət əfsanəsi» reel (static, factgen)."""
import sys; sys.path.insert(0,'/home/claude/pul-reels')
from factgen import *
O='out/2027-01-02/'; G='fetch/img/0102_1_'; W,H=1080,1920
def put(name,out,width,x,y,feather=140):
    """photo scaled to `width`, placed at x,y; any uncovered area = soft blurred copy, feathered edge, no frame"""
    im=load(G+name+'.jpg'); s=width/im.width; h=int(im.height*s); fg=im.resize((width,h),Image.LANCZOS)
    bg=cover(im,W,H).filter(ImageFilter.GaussianBlur(45)); bg=Image.blend(bg,Image.new('RGB',(W,H),INK),.35)
    m=Image.new('L',(width,h),255); d=ImageDraw.Draw(m)
    for k in range(feather):
        a=int(255*k/feather)
        if y>0: d.line([0,k,width,k],fill=a)
        if y+h<H: d.line([0,h-1-k,width,h-1-k],fill=a)
    if x>0:
        px=m.load()
        for k in range(60):
            for yy in range(h):
                v=int(px[k,yy]*k/60); px[k,yy]=v; px[width-1-k,yy]=min(px[width-1-k,yy],v)
    bg.paste(fg,(x,y),m)
    bg.save(O+out,quality=93)
put('melikov','p0_melikov.jpg',1080,0,470)
put('mariinsky','p1_mariinski.jpg',2957,-1234,-300)
put('melikov','p2_melikov.jpg',1080,0,0)
put('hikmet3','p3_hikmet.jpg',1080,0,-110)
put('grig_crop','p4_grigorovich.jpg',1200,-40,0)
put('legenda','p5_legenda.jpg',760,160,30,90)
put('hikmet','p6_hikmet.jpg',1080,0,-110)
put('melikov','p7_melikov.jpg',1180,-50,-20)
