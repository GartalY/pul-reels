# Photo plates (assets/P1..P6). P2 = map drawn from Natural Earth 50m (world-atlas), Azerbaijan + Yemen highlighted.
import json, math, numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageEnhance
D='/home/claude/pul-reels/fetch/img/'
op=lambda n: Image.open(D+n).convert('RGB')
def up(im,w): return im.resize((w,round(im.height*w/im.width)),Image.LANCZOS).filter(ImageFilter.UnsharpMask(2,60,3))
def save(im,n): im.save(f'assets/{n}.jpg',quality=91); print(n,im.size)
k=up(op('1230t_xan_k1.jpg').crop((215,0,1200,800)),2364); T=330; q=Image.new('RGB',(2364,T+k.height))   # headroom: blurred, darkened mirror of the flowers
q.paste(ImageEnhance.Brightness(k.crop((0,0,2364,T+200)).transpose(Image.FLIP_TOP_BOTTOM).filter(ImageFilter.GaussianBlur(28))).enhance(.6),(0,0)); m=Image.new('L',k.size,255); m.paste(Image.linear_gradient('L').resize((2364,190)),(0,0)); q.paste(k,(0,T),m); save(q,'P1')            # lottery sign on the left cropped out
save(op('1230t_xan_k3.jpg').filter(ImageFilter.GaussianBlur(1.3)).crop((263,245,707,1035)).resize((1080,1922),Image.LANCZOS),'P4')           # autograph cropped out
save(op('2026-12-16_1_opera_facade.jpg').crop((420,0,1500,1311)),'P5')
save(up(op('1230t_xan_k8.jpg').crop((54,0,414,640)),1080),'P6')
def sheet(src,box,y,name):   # small photo: sharp part at full width, feathered into its own blurred copy
    im=op(src); c=im.crop(box); s=up(c,1188); bg=c.resize((1188,2112),Image.LANCZOS).filter(ImageFilter.GaussianBlur(45)); bg=ImageEnhance.Brightness(bg).enhance(.62)
    if y>0: bg.paste(c.crop((0,0,c.width,16)).resize((1188,y+200),Image.BICUBIC).filter(ImageFilter.GaussianBlur(30)),(0,0))
    m=np.ones((s.height,1188)); f=170; r=np.linspace(0,1,f)[:,None]; m[:f]*=r; m[-f:]*=r[::-1]
    bg.paste(s,(0,y),Image.fromarray((m*255).astype('uint8'))); save(bg,name)
sheet('1230t_xan_3.jpg',(175,0,675,630),110,'P3')
# map
S=2; K=26*S; W,H=1188*S,2112*S; my=lambda la: math.degrees(math.log(math.tan(math.pi/4+math.radians(la)/2)))
X=lambda lo:(lo-47)*K+W/2; Y=lambda la:(my(40.4)-my(la))*K+(330+96)*S
im=Image.new('RGB',(W,H),(16,52,84)); d=ImageDraw.Draw(im)
def rings(g):
    for p in (g['coordinates'] if g['type']=='MultiPolygon' else [g['coordinates']]): yield p
fs=json.load(open('/tmp/wa/c.json'))['features']
def draw(names,col,ln=None):
    for f in fs:
        if (names and f['properties']['name'] not in names) or f['properties']['name']=='Fiji': continue
        for p in rings(f['geometry']):
            q=[(X(a),Y(max(-60,min(80,b)))) for a,b in p[0]]; d.polygon(q,fill=col)
            if ln: d.line(q+[q[0]],fill=ln,width=4*S)
            for h in p[1:]:
                if not names: d.polygon([(X(a),Y(b)) for a,b in h],fill=(16,52,84))
draw(None,(214,186,136)); 
for f in fs:                                                             # Caspian is a hole between countries
    pass
draw(['Azerbaijan'],(255,198,41),(6,16,24)); draw(['Yemen'],(224,78,40),(6,16,24))
im=im.resize((1188,2112),Image.LANCZOS); save(im,'P2'); print('baku',X(49.87)/S,Y(40.4)/S,'yemen',X(47.6)/S,Y(15.8)/S)
