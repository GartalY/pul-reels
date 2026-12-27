import sys; sys.path.insert(0,'/home/claude/pul-reels')
from factgen import *
O='out/2026-12-28/'; G='fetch/img/1228_1_'
W,H=1080,1920
def blurbg(im,cx=.5,cy=.5,k=.45):
    bg=cover(im,W,H,cx=cx,cy=cy).filter(ImageFilter.GaussianBlur(45))
    return Image.blend(bg,Image.new('RGB',(W,H),INK),k)
m=load(G+'milli.jpg'); print(m.size)
def portrait(crop,w,y,out,k=.45):
    c=m.crop(crop); h=int(c.height*w/c.width); bg=blurbg(m,k=k)
    fg=c.resize((w,h),Image.LANCZOS)
    mk=Image.new('L',(w,h),255); d=ImageDraw.Draw(mk)   # soft top/bottom edge, no frame
    for r in range(90):
        a=int(255*r/90); d.line([0,r,w,r],fill=a); d.line([0,h-1-r,w,h-1-r],fill=a)
    bg.paste(fg,((W-w)//2,y),mk); bg.save(O+out,quality=93)
portrait((80,0,720,600),1080,760,'p0_hook.jpg')
portrait((130,0,670,590),1080,40,'p3_portrait.jpg',.5)
portrait((60,0,740,600),1080,120,'p1_face.jpg',.5)
load_m=load(G+'mir.jpg'); cover(load_m,W,H,cx=.42,cy=.5).save(O+'p2_mir.jpg',quality=93)
s=load(G+'soyuz.jpg'); print(s.size)
# whole-frame Soyuz: tight crop around the ship and Earth's horizon
S=s.width/4084
x0,y0,w=int(900*S),int(300*S),int(1500*S); s.crop((x0,y0,x0+w,y0+w*16//9)).resize((W,H),Image.LANCZOS).save(O+'p4_soyuz.jpg',quality=93)
t=load(G+'stamp.jpg'); st=t.crop((122,155,362,488)); h=int(st.height*W/st.width)
bg=blurbg(t); fg=st.resize((W,h),Image.LANCZOS); bg.paste(fg,(0,0)); bg.save(O+'p6_stamp.jpg',quality=93)
w=1000; h=int(t.height*w/t.width); bg=blurbg(t); bg.paste(t.resize((w,h),Image.LANCZOS),(40,190)); bg.save(O+'p5_sheet.jpg',quality=93)
s=Image.new('RGB',(7*360,640))
for i,n in enumerate(['p0_hook','p1_face','p2_mir','p3_portrait','p4_soyuz','p5_sheet','p6_stamp']): s.paste(Image.open(O+n+'.jpg').resize((360,640)),(i*360,0))
s.save('/tmp/w/s.jpg')
