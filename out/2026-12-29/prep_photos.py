import sys; sys.path.insert(0,'/home/claude/pul-reels')
from factgen import *
import math
O='out/2026-12-29/'; G='fetch/img/1229_1_'; W,H=1080,1920
def win(im,x,y,h,out):   # 9:16 window, full screen
    w=h*9/16; assert x>=0 and y>=0 and x+w<=im.width+1 and y+h<=im.height+1,(out,im.size,x+w,y+h)
    im.crop((int(x),int(y),int(x+w),int(y+h))).resize((W,H),Image.LANCZOS).save(O+out,quality=92)
f=load(G+'face.jpg'); win(f,310,0,1536,'p2_face.jpg')
b=load(G+'bilgah_sea.jpg'); win(b,900,0,2448,'p1_bilgah.jpg')
l=load(G+'leo4.jpg'); win(l,750,1090,1900,'p0_hook.jpg')
s=load(G+'sit.jpg'); win(s,1000,0,1944,'p4_sit.jpg')
x=load(G+'xanbulan.jpg'); win(x,2000,0,4000,'p5_xanbulan.jpg')
m=load('fetch/img/2026-12-09_r_modis2.jpg'); print(m.size)
win(m,1010,266,1300,'p3_map.jpg')
im=Image.open(O+'p3_map.jpg'); d=ImageDraw.Draw(im)
A,B=(230,640),(885,770)                       # end of the Caucasus range -> north Absheron coast
C=(640,560); pts=[((1-t)**2*A[0]+2*t*(1-t)*C[0]+t*t*B[0],(1-t)**2*A[1]+2*t*(1-t)*C[1]+t*t*B[1]) for t in [i/60 for i in range(61)]]
for i in range(0,58,4): d.line([pts[i],pts[i+2]],fill=GOLD,width=12)
d.ellipse([B[0]-22,B[1]-22,B[0]+22,B[1]+22],fill=GOLD,outline=INK,width=6)
for t,px,py in (('BÖYÜK QAFQAZ',110,690),('BİLGƏH',700,860)):
    d.text((px,py),t,font=F('Black',50),fill=WHITE,stroke_width=6,stroke_fill=INK)
im.save(O+'p3_map.jpg',quality=92)
t=load('fetch/img/2026-12-01_1_leopard_stamp.jpg')
bg=Image.blend(cover(t,W,H).filter(ImageFilter.GaussianBlur(45)),Image.new('RGB',(W,H),INK),.45)
bg.paste(t.resize((W,int(t.height*W/t.width)),Image.LANCZOS),(0,170)); bg.save(O+'p6_stamps.jpg',quality=92)
