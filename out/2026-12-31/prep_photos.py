"""Pictures for the 31 Dec 13:00 Kiritimati reel. argv[1] = land-50m.json (npm world-atlas@2, Natural Earth, public domain)."""
import sys, json, math; sys.path.insert(0,'/home/claude/pul-reels')
from factgen import *
O='out/2026-12-31/'; G='fetch/img/1231_'; W,H=1080,1920
def full(f,o,cx,cy=.5,zoom=1.0): cover(load(G+f),W,H,zoom,cx,cy).save(O+o,quality=93)
full('kirlon.jpg','p0_london.jpg',.45)
full('kir_nasa.jpg','p1_nasa.jpg',.36)
full('kir_land.jpg','p5_palms.jpg',.55)
# Pacific maps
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
S=21.0; LON0=203; CX,CY=540,640; LAT0=11.5     # equirectangular, px per degree
def P(lo,la): return CX+((lo%360)-LON0)*S,CY-(la-LAT0)*S
SEA=(20,52,96); LAND=(214,196,150)
def base():
    im=Image.new('RGB',(W,H),SEA); d=ImageDraw.Draw(im)
    for g in range(-60,90,10): d.line([(0,P(0,g)[1]),(W,P(0,g)[1])],fill=(34,70,118),width=2)
    for g in range(170,240,10): d.line([(P(g,0)[0],0),(P(g,0)[0],H)],fill=(34,70,118),width=2)
    for g in topo['objects']['land']['geometries']:
        for poly in (g['arcs'] if g['type']=='MultiPolygon' else [g['arcs']]):
            pts=[P(*q) for q in ring(poly[0])]
            if max(p[0] for p in pts)-min(p[0] for p in pts)<2500 and len(pts)>2: d.polygon(pts,fill=LAND)
    return im,d
HA,KI=P(-157,20.7),P(-157.4,1.87)
def lab(d,x,y,t,s,f=WHITE):
    ff=F('Black',s); d.text((x-d.textlength(t,font=ff)/2,y),t,font=ff,fill=f,stroke_width=6,stroke_fill=INK)
def dot(d,p,r=17,c=GOLD): d.ellipse([p[0]-r,p[1]-r,p[0]+r,p[1]+r],fill=c,outline=INK,width=5)
im,d=base()
d.line([(HA[0],HA[1]+50),(KI[0],KI[1]-45)],fill=GOLD,width=10)
for (x,y),s in (((HA[0],HA[1]+40),-1),((KI[0],KI[1]-35),1)): d.polygon([(x,y),(x-22,y-s*38),(x+22,y-s*38)],fill=GOLD)
dot(d,KI); lab(d,HA[0],HA[1]-130,'HAVAY',64); lab(d,KI[0],KI[1]+26,'KİRİTİMATİ',64)
lab(d,HA[0]+230,(HA[1]+KI[1])/2-45,'24 SAAT',76,GOLD); im.save(O+'p3_map.jpg',quality=93)
im,d=base(); dot(d,KI)
def stamp(y,t,s,fill,tc):
    f1,f2=F('Black',62),F('Bold',42); w=max(d.textlength(t,font=f1),d.textlength(s,font=f2))+80
    d.rounded_rectangle([540-w/2,y,540+w/2,y+150],28,fill=fill)
    d.text((540-d.textlength(s,font=f2)/2,y+12),s,font=f2,fill=tc); d.text((540-d.textlength(t,font=f1)/2,y+62),t,font=f1,fill=tc)
stamp(HA[1]-215,'31 DEKABR, 00:00','HAVAY',WHITE,INK); stamp(KI[1]-185,'1 YANVAR, 00:00','KİRİTİMATİ',GOLD,INK)
im.save(O+'p4_dates.jpg',quality=93)
# missing day: calendar sheets over the island from space
bg=cover(load(G+'kir_nasa.jpg'),W,H,1.25,.62,.55)
im=Image.blend(bg,Image.new('RGB',(W,H),INK),.35); d=ImageDraw.Draw(im)
for i,(n,m,y) in enumerate((('30','DEKABR','1994'),('31','DEKABR','1994'),('1','YANVAR','1995'))):
    x,yy,w,h=100+i*300,420,275,360; gone=i==1; head=(120,124,134) if gone else (214,58,48)
    d.rounded_rectangle([x,yy,x+w,yy+h],26,fill=(176,180,188) if gone else WHITE)
    d.rounded_rectangle([x,yy,x+w,yy+86],26,fill=head); d.rectangle([x,yy+50,x+w,yy+86],fill=head)
    f=F('Black',42); d.text((x+(w-d.textlength(m,font=f))/2,yy+17),m,font=f,fill=WHITE)
    f=F('Black',160); d.text((x+(w-d.textlength(n,font=f))/2,yy+90),n,font=f,fill=(120,124,134) if gone else INK)
    f=F('Bold',40); d.text((x+(w-d.textlength(y,font=f))/2,yy+295),y,font=f,fill=(90,94,104))
    if gone:
        for a in ((x+35,yy+110,x+w-35,yy+h-30),(x+35,yy+h-30,x+w-35,yy+110)): d.line(a,fill=(235,64,52),width=26)
im.save(O+'p6_calendar.jpg',quality=93)

# two clocks over Kiritimati airport (tail with the airline name cropped out)
im=Image.blend(cover(load(G+'kir_air.jpg'),W,H,1.0,.62,.5),Image.new('RGB',(W,H),INK),.25); d=ImageDraw.Draw(im)
stamp(360,'1 YANVAR, 00:00','BAKI',WHITE,INK); stamp(600,'1 YANVAR, 10:00','KİRİTİMATİ',GOLD,INK)
im.save(O+'p2_airport.jpg',quality=93)
