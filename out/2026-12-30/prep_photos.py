"""Photos for the 30 Dec 13:00 Zorge reel. argv[1] = land-50m.json (npm world-atlas@2, Natural Earth, public domain)."""
import sys, json, math; sys.path.insert(0,'/home/claude/pul-reels')
from factgen import *
O='out/2026-12-30/'; G='fetch/img/'; W,H=1080,1920
def place(im,y0,out,fade=140,topfade=0,width=W):
    """photo at full frame width from y0, edges melt into its blurred dark copy (no frame)"""
    bg=Image.blend(cover(im,W,H).filter(ImageFilter.GaussianBlur(45)),Image.new('RGB',(W,H),INK),.45)
    s=width/im.width; fg=im.resize((width,int(im.height*s)),Image.LANCZOS); x0=(W-width)//2
    m=Image.new('L',(1,fg.height),255)
    for y in range(fg.height):
        a=min(1,(fg.height-y)/fade) if fade else 1
        if topfade: a=min(a,y/topfade)
        m.putpixel((0,y),int(255*max(0,a)))
    bg.paste(fg,(x0,y0),m.resize(fg.size)); bg.save(O+out,quality=92)
p=load(G+'2026-12-05_2_sorge_bundesarchiv.jpg')
place(p,560,'p0_hook.jpg',topfade=160)
place(load(G+'2026-12-05_2_sorge_plaque_baku_orig.jpg'),0,'p1_plaque.jpg',fade=250)
place(load(G+'2026-12-05_2_sorge_presspass.jpg').crop((20,25,960,710)),170,'p2_press.jpg',fade=60,topfade=40)
place(load(G+'1230p_tel0530.jpg'),40,'p3_telegram.jpg',fade=200)
s=load(G+'1230p_stalin41b.png'); place(s,130,'p4_stalin.jpg',fade=250,topfade=120)
place(ImageOps.grayscale(load(G+'2026-12-05_2_sorge_mod1.jpg')).convert('RGB'),60,'p5_portrait.jpg',fade=250,topfade=60)
place(load(G+'2026-12-05_2_sorge_pd.jpg'),170,'p7_stamp.jpg',fade=0,width=620)
# globe: Far East -> Moscow
topo=json.load(open(sys.argv[1])); sc,tr=topo['transform']['scale'],topo['transform']['translate']; arcs=[]
for a in topo['arcs']:
    x=y=0; o=[]
    for dx,dy in a: x+=dx; y+=dy; o.append((x*sc[0]+tr[0],y*sc[1]+tr[1]))
    arcs.append(o)
def ring(ix):
    r=[]
    for i in ix:
        a=arcs[i] if i>=0 else arcs[~i][::-1]; r+=a[1:] if r else a
    return r
L0,P0=math.radians(88),math.radians(48); R,CX,CY=720,540,760
def proj(lo,la):
    lo,la=math.radians(lo)-L0,math.radians(la)
    c=math.sin(P0)*math.sin(la)+math.cos(P0)*math.cos(la)*math.cos(lo)
    x=math.cos(la)*math.sin(lo); y=math.cos(P0)*math.sin(la)-math.sin(P0)*math.cos(la)*math.cos(lo)
    if c<0: n=math.hypot(x,y) or 1; x,y=x/n,y/n       # behind the horizon -> clamp to the rim
    return CX+R*x,CY-R*y
im=Image.new('RGB',(W,H),(9,12,22)); d=ImageDraw.Draw(im)
d.ellipse([CX-R,CY-R,CX+R,CY+R],fill=(24,44,82))
geoms=topo['objects']['land']['geometries']
for g in geoms:
    for poly in (g['arcs'] if g['type']=='MultiPolygon' else [g['arcs']]):
        for k,ix in enumerate(poly):
            pts=[proj(*q) for q in ring(ix)]
            if len(pts)>2: d.polygon(pts,fill=(92,112,120) if k==0 else (24,44,82))
A,B,T=proj(135.1,48.5),proj(37.6,55.75),proj(139.7,35.7)
C=((A[0]+B[0])/2,min(A[1],B[1])-190)
q=[((1-t)**2*A[0]+2*t*(1-t)*C[0]+t*t*B[0],(1-t)**2*A[1]+2*t*(1-t)*C[1]+t*t*B[1]) for t in [i/80 for i in range(81)]]
for i in range(0,77,4): d.line([q[i],q[i+2]],fill=GOLD,width=13)
an=math.atan2(q[80][1]-q[74][1],q[80][0]-q[74][0]); e=q[79]
d.polygon([e]+[(e[0]-46*math.cos(an+s*.5),e[1]-46*math.sin(an+s*.5)) for s in (1,-1)],fill=GOLD)
for (x,y),t,dx,dy in ((A,'UZAQ ŞƏRQ',-325,-12),(B,'MOSKVA',-100,28),(T,'TOKİO',-215,0)):
    d.ellipse([x-17,y-17,x+17,y+17],fill=GOLD if t!='TOKİO' else WHITE,outline=INK,width=5)
    d.text((x+dx,y+dy),t,font=F('Black',46),fill=WHITE,stroke_width=6,stroke_fill=INK)
im.save(O+'p6_map.jpg',quality=92)
