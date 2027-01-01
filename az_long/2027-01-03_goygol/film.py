# 16:9 compositor: 3D clips (work/seg), full-screen real photos, relief maps, cards and labels. python3 film.py still t1,t2.. | seg k n
import numpy as np,cv2,json,math,sys,os,glob,functools,subprocess,re
from PIL import Image,ImageDraw,ImageFont,ImageFilter
cv2.setNumThreads(1)
W,H,FPS=1920,1080,30; HERE=os.path.dirname(os.path.abspath(__file__)); os.chdir(HERE)
T=json.load(open('data/timeline.json')); DUR=T['dur']; INFO=json.load(open('data/info.json')); NAMES=json.load(open('data/photo_files.json')); CRED=json.load(open('data/credits.json'))
FD='/home/claude/pul-reels/3d/2026-12-31_goygol/fonts/'
@functools.lru_cache(None)
def F(k,s): return ImageFont.truetype(FD+('display.otf' if k=='d' else 'ui.otf'),s)
cl=lambda x,a=0.,b=1.:min(b,max(a,x))
def ss(a,b,x): x=cl((x-a)/(b-a)); return x*x*x*(x*(6*x-15)+10)
mix=lambda a,b,k:a+(b-a)*k
YEL=(255,197,51);WHT=(255,255,255);INK=(5,12,24)
# ---------- text layers (cached), pasted with an alpha and an offset
@functools.lru_cache(400)
def tx(s,k,size,col,sh=.75,anchor='l'):
    f=F(k,size); l,t,r,b=f.getbbox(s); P=28; w,h=r-l+2*P,b-t+2*P; m=Image.new('L',(w,h),0); ImageDraw.Draw(m).text((P-l,P-t),s,font=f,fill=255)
    a=np.asarray(m,np.float32)/255; s1=cv2.GaussianBlur(a,(0,0),9)*sh*1.25+cv2.GaussianBlur(a,(0,0),2.5)*sh*.5; s1=np.clip(s1,0,.9)
    A=a+(1-a)*s1; C=(a[...,None]*np.array(col[::-1],np.float32)+((1-a)*s1)[...,None]*np.array([20,12,5],np.float32))/np.maximum(A,1e-4)[...,None]
    return C,A,(l-P,t-P),f.getlength(s)
def put(im,C,A,x,y,al=1.):
    if al<.004: return
    x,y=int(round(x)),int(round(y)); h,w=A.shape; x0,y0=max(0,x),max(0,y); x1,y1=min(W,x+w),min(H,y+h)
    if x1<=x0 or y1<=y0: return
    a=(A[y0-y:y1-y,x0-x:x1-x]*al)[...,None]; im[y0:y1,x0:x1]=im[y0:y1,x0:x1]*(1-a)+C[y0-y:y1-y,x0-x:x1-x]*a
def text(im,s,x,y,size,k='d',col=WHT,al=1.,anchor='l',sh=.75):
    if al<.004: return 0
    C,A,(ox,oy),w=tx(s,k,size,col,sh); xx=x-(w if anchor=='r' else w/2 if anchor=='c' else 0); put(im,C,A,xx+ox,y+oy,al); return w
def rect(im,x,y,w,h,col,al=1.,r=0):
    m=Image.new('L',(int(w)+2,int(h)+2),0); ImageDraw.Draw(m).rounded_rectangle((0,0,w,h),r,fill=255); put(im,np.full((int(h)+2,int(w)+2,3),col[::-1],np.float32),np.asarray(m,np.float32)/255,x,y,al)
@functools.lru_cache(None)
def shade(kind):
    y,x=np.mgrid[0:H,0:W].astype(np.float32); u,v=x/W,y/H
    top=.34*np.clip(1-v/.17,0,1)**1.5
    if kind=='low': a=np.maximum(top,.66*np.clip((v-.56)/.44,0,1)**1.3*np.clip(1.25-u*.95,.25,1))
    elif kind=='high': a=np.maximum(top,.60*np.clip(1-v/.52,0,1)**1.2*np.clip(1.2-u*1.25,0,1))
    elif kind=='mid': a=np.full((H,W),.42,np.float32)+.2*np.abs(v-.5)
    else: a=top
    return a.astype(np.float32)[...,None]
def dark(im,kind,al=1.): a=shade(kind)*al; im*=(1-a); im+=np.array([24,12,5],np.float32)*a
# ---------- photos: full screen, slow movement
@functools.lru_cache(5)
def src(n,zmax,bright,sat):
    im=cv2.imread(f'/home/claude/fq/fetch/img/az0103_{n:02d}.jpg'); h,w=im.shape[:2]; cw=min(w,h*16/9); s=min(1.,W*zmax/cw*1.02)
    if s<1: im=cv2.resize(im,None,fx=s,fy=s,interpolation=cv2.INTER_AREA)
    if bright!=1 or sat!=1: f=im.astype(np.float32); g=f.mean(2,keepdims=True); im=np.clip((g+(f-g)*sat)*bright,0,255).astype(np.uint8)
    return im
def photo(n,a,b,k,bright=1.,sat=1.):
    im=src(n,max(a[2],b[2]),bright,sat); h,w=im.shape[:2]; cw=min(w,h*16/9); cx,cy=mix(a[0],b[0],k),mix(a[1],b[1],k); z=math.exp(mix(math.log(a[2]),math.log(b[2]),k)); ww=cw/z; hh=ww*9/16
    X=cl(cx*w,ww/2,w-ww/2); Y=cl(cy*h,hh/2,h-hh/2); s=ww/W; M=np.array([[s,0,X-ww/2+s/2-.5],[0,s,Y-hh/2+s/2-.5]])
    return cv2.warpAffine(im,M,(W,H),flags=cv2.INTER_CUBIC|cv2.WARP_INVERSE_MAP,borderMode=cv2.BORDER_REPLICATE).astype(np.float32)
# ---------- 3D clips
_cap={}
def clip(i,t):
    d=INFO[i]; f=int(round(t*FPS))-d['f0']; f=max(0,min(len(d['d'])-1,f)); k,r=divmod(f,60); p=f'work/seg/{i}_{k:02d}.mp4'
    if not os.path.exists(p):
        q=f"work/prev/{i}_{f+d['f0']}.jpg"; return (cv2.imread(q).astype(np.float32) if os.path.exists(q) else np.full((H,W,3),(90,110,70),np.float32)),d['d'][f]
    c=_cap.get(i)
    if not c or c[0]!=k or r<c[2]: c=[k,cv2.VideoCapture(p),-1,None]; _cap[i]=c
    while c[2]<r:
        ok,x=c[1].read(); c[2]+=1
        if ok: c[3]=x
    return c[3].astype(np.float32),d['d'][f]
# ---------- maps
M8=dict(z=8,x0=158,y0=94,up=2,f='work/map8.png');M11=dict(z=11,x0=1284,y0=768,up=2,f='work/map11.png')
mer=lambda lon,lat:((lon+180)/360,(1-math.asinh(math.tan(math.radians(lat)))/math.pi)/2)
tpx=lambda x,y:((5147+x/256)/8192,(3086+y/256)/8192)
GENCE=mer(46.3606,40.6828);BAKU=mer(49.867,40.409);GOL=tpx(815,805);KEPEZ=tpx(893,1262);MARAL=tpx(735,1050);DAM=tpx(874,742)
@functools.lru_cache(None)
def mimg(f): return cv2.imread(f)
def mapf(c,width):   # c = mercator centre, width = mercator width of the screen
    def one(M):
        n=2**M['z']*256*M['up']; s=width*n/W; cx,cy=c[0]*n-M['x0']*256*M['up'],c[1]*n-M['y0']*256*M['up']; A=np.array([[s,0,cx-s*W/2+s/2-.5],[0,s,cy-s*H/2+s/2-.5]]); im=mimg(M['f']); fl=cv2.INTER_CUBIC
        if s>1.25: k=2 if s<2.6 else 4; im=half(M['f'],k); A=A/k
        return cv2.warpAffine(im,A,(W,H),flags=fl|cv2.WARP_INVERSE_MAP,borderMode=cv2.BORDER_REPLICATE).astype(np.float32)
    k=cl((.0062-width)/.0022); im=one(M8) if k<1 or width>.0034 else None
    if k>0:
        b=one(M11); n=2**11; X=(c[0]+(np.arange(W)/W-.5)*width)*n-M11['x0']; Y=(c[1]+(np.arange(H)-H/2)/W*width)*n-M11['y0']
        fx=np.clip(np.minimum(X,8-X)/.35,0,1); fy=np.clip(np.minimum(Y,7-Y)/.35,0,1); m=(fx[None]*fy[:,None]*k).astype(np.float32)[...,None]; im=b if im is None else im*(1-m)+b*m
    pr=lambda q:((q[0]-c[0])/width*W+W/2,(q[1]-c[1])/width*W+H/2)
    return im,pr
@functools.lru_cache(None)
def half(f,k): im=mimg(f); return cv2.resize(im,None,fx=1/k,fy=1/k,interpolation=cv2.INTER_AREA)
def aa(im,fn,al=1.,S=2,box=None):   # anti-aliased drawing on a transparent layer: fn(draw, scale)
    L=Image.new('RGBA',(W*S,H*S),(0,0,0,0)); fn(ImageDraw.Draw(L),S); a=np.asarray(L.resize((W,H),Image.LANCZOS),np.float32); A=a[...,3:]/255*al; im*=(1-A); im+=a[...,2::-1]*A if False else a[...,[2,1,0]]*A
def dot(im,p,al=1.,r=11,col=YEL):
    def f(d,S): x,y=p[0]*S,p[1]*S; d.ellipse((x-(r+4)*S,y-(r+4)*S,x+(r+4)*S,y+(r+4)*S),fill=(5,12,24,200)); d.ellipse((x-r*S,y-r*S,x+r*S,y+r*S),fill=col+(255,))
    aa(im,f,al)
def pin(im,p,s,al,up=86,size=40,sub=None):
    if p is None or al<.01: return
    x,y=p; w=F('d',size).getlength(s); ws=F('u',26).getlength(sub) if sub else 0; bw=max(w,ws)+44; bh=size+30+(34 if sub else 0); bx=cl(x-bw/2,40,W-40-bw); by=max(96,y-up-bh)
    def f(d,S):
        d.line((x*S,y*S,x*S,(by+bh)*S),fill=(255,255,255,235),width=4*S); d.ellipse(((x-10)*S,(y-10)*S,(x+10)*S,(y+10)*S),fill=YEL+(255,)); d.rounded_rectangle((bx*S,by*S,(bx+bw)*S,(by+bh)*S),14*S,fill=(5,12,24,205))
    aa(im,f,al); text(im,s,bx+22,by+8,size,al=al,sh=0)
    if sub: text(im,sub,bx+22,by+size+22,26,'u',(222,232,240),al,sh=0)
def name(im,t,t0,t1,big,sub=None,y=905,size=68,col=WHT,num=None):   # lower-left label
    a=ss(t0,t0+.5,t)*(1-ss(t1-.45,t1,t)); 
    if a<.01: return
    dx=(1-ss(t0,t0+.7,t))*-26; h=size+(50 if sub else 12); rect(im,92+dx,y,7,h,YEL,a,3); text(im,big,122+dx,y-8,size,col=col,al=a)
    if sub: text(im,sub,122+dx,y+size+14,36,'u',(232,240,246),a)
def head(im,t,t0,t1,big,sub=None,size=132,y=150):   # upper-left number
    a=ss(t0,t0+.5,t)*(1-ss(t1-.45,t1,t))
    if a<.01: return
    dx=(1-ss(t0,t0+.7,t))*-26; text(im,big,92+dx,y,size,al=a)
    if sub: text(im,sub,98+dx,y+size+22,42,'d',YEL,a)
fx_an=json.load(open('data/fish.json')) if os.path.exists('data/fish.json') else None
# ---------- shots: (start, end, kind, args)
P=lambda n,a,b,**k:('p',n,a,b,k)
SH=[(0,8.55,('3','s1')),(8.55,12.3,P(70,(.5,.36,1.0),(.52,.42,1.16))),(12.3,16.7,('m1',)),(16.7,20.2,P(16,(.5,.55,1.14),(.5,.55,1.0))),(20.2,24.6,P(14,(.5,.6,1.0),(.5,.6,1.10))),
(24.6,33.0,('3','s2a')),(33.0,38.2,('3','s2b')),(38.2,46.85,('3','s2c')),(46.85,50.1,('card',2,64)),
(50.1,63.75,('m2',)),(63.75,70.75,P(0,(.5,.5,1.0),(.53,.5,1.12),bright=.92)),(70.75,74.05,('m3',)),(74.05,79.55,P(60,(.53,.80,1.25),(.58,.82,1.7))),
(79.55,85.0,('3','s3a')),(85.0,93.8,('3','s3b')),(93.8,97.75,('3','s3c')),(97.75,101.05,('card',3,42)),
(101.05,105.5,('3','s4a')),(105.5,110.4,('3','s4c')),(110.4,121.6,('3','s4b')),(121.6,125.85,P(75,(.5,.5,1.0),(.5,.46,1.12))),(125.85,128.8,P(28,(.5,.55,1.1),(.55,.55,1.0))),
(128.8,137.35,('3','s8')),(137.35,142.6,P(8,(.5,.45,1.12),(.5,.5,1.0))),(142.6,147.5,P(15,(.5,.45,1.0),(.5,.48,1.14))),(147.5,152.75,P(9,(.5,.5,1.0),(.5,.55,1.25))),(152.75,156.05,('card',4,1)),
(156.05,168.45,('3','s5')),(168.45,172.1,P(17,(.45,.5,1.0),(.52,.55,1.16))),(172.1,175.7,P(1,(.5,.62,1.0),(.5,.72,1.2))),(175.7,181.3,P(81,(.5,.5,1.0),(.56,.48,1.12))),(181.3,186.1,P(82,(.5,.42,1.0),(.5,.5,1.16))),
(186.1,196.6,('3','s9')),(196.6,200.6,P(2,(.45,.55,1.0),(.5,.55,1.1))),(200.6,204.75,P(64,(.5,.5,1.1),(.5,.47,1.0))),(204.75,207.9,P(73,(.5,.5,1.12),(.5,.42,1.0))),(207.9,211.2,('card',5,35)),
(211.2,218.2,('3','s6')),(218.2,221.2,P(35,(.5,.5,1.0),(.48,.5,1.08))),(221.2,224.1,P(78,(.5,.52,1.0),(.56,.5,1.1))),(224.1,230.1,P(31,(.4,.95,1.0),(.45,.95,1.06))),(230.1,235.5,P(43,(.5,.45,1.0),(.62,.5,1.28))),
(235.5,241.05,P(90,(.5,.45,1.12),(.5,.5,1.0))),(241.05,245.4,P(47,(.38,.5,1.05),(.34,.48,1.22))),(245.4,248.2,P(10,(.55,.5,1.0),(.5,.5,1.1))),(248.2,254.0,('3','s7')),
(254.0,256.7,P(86,(.5,.6,1.12),(.5,.55,1.0))),(256.7,261.35,('m4',)),(261.35,264.5,P(29,(.45,.5,1.0),(.42,.5,1.1))),(264.5,270.2,P(102,(.5,.8,1.0),(.55,.72,1.14))),
(270.2,274.7,P(3,(.5,.5,1.1),(.5,.5,1.0))),(274.7,278.1,P(7,(.55,.5,1.0),(.5,.5,1.1))),(278.1,DUR+1,P(16,(.5,.55,1.0),(.5,.52,1.12)))]
XF=.5
def cutlen(i):   # dissolve length at the start of shot i
    if i==0: return 0
    a,b=SH[i-1][2],SH[i][2]
    if a[0]=='3' and b[0]=='3': return .18
    if b==('3','s2a'): return 1.1
    return XF
GENW=.0062
def quake(im,p,t,t0,t1):
    for k in range(6):
        u=(t-t0-k*.75)/2.6
        if 0<u<1:
            r=20+430*u**.8; a=(1-u)**.9*(1-ss(t1-1,t1,t))
            aa(im,lambda d,S:d.ellipse(((p[0]-r)*S,(p[1]-r)*S,(p[0]+r)*S,(p[1]+r)*S),outline=(255,96,48,255),width=int((5+9*(1-u))*S)),min(1,a*1.5))
def lab(im,p,s,al,dx=22,dy=-26,size=40,col=WHT): text(im,s,p[0]+dx,p[1]+dy,size,col=col,al=al)
_fish=None
def fish(im,cx,cy,L,ph,flip,tint,al=1.):   # the real trout, swimming: its body bends along a wave
    global _fish
    if _fish is None: _fish=cv2.imread('data/fish.png',-1).astype(np.float32)
    s=L/_fish.shape[1]; f=cv2.resize(_fish,None,fx=s,fy=s,interpolation=cv2.INTER_AREA); h,w=f.shape[:2]; pad=int(h*.35); f=cv2.copyMakeBorder(f,pad,pad,4,4,cv2.BORDER_CONSTANT,value=0); h,w=f.shape[:2]
    y,x=np.mgrid[0:h,0:w].astype(np.float32); u=x/w; amp=h*.085*(.15+u**1.7); f=cv2.remap(f,x+ (u**3)*w*.012*math.sin(ph*2),y-amp*np.sin(ph-u*3.6),cv2.INTER_LINEAR)
    if flip: f=f[:,::-1]
    a=f[...,3]/255; c=f[...,:3]; c=c*(1-tint)+np.array([168,128,18.])*tint; c=c*1.05; put(im,c.astype(np.float32),a,cx-w/2,cy-h/2,al)
def base(i,t):
    a,b,s=SH[i]; k=cl((t-a+.25)/(b-a+.5)); kind=s[0]
    if kind=='p':
        im=photo(s[1],s[2],s[3],k,**s[4]); return im,None
    if kind=='3': return clip(s[1],t)
    if kind=='card':
        im=photo(s[2],(.5,.5,1.06),(.5,.5,1.14),k); im=cv2.GaussianBlur(im,(0,0),7); dark(im,'mid'); return im,None
    if kind=='m1':
        q=ss(a-.3,b+.6,t); c=(mix(.6305,mix(GENCE[0],GOL[0],.5)+.0012,q),mix(.3762,mix(GENCE[1],GOL[1],.5),q)); return mapf(c,math.exp(mix(math.log(.0222),math.log(.0105),q)))
    if kind=='m2': q=ss(a-.5,a+6.5,t); return mapf((GENCE[0],mix(GENCE[1],GENCE[1]+.0001,q)),math.exp(mix(math.log(.0085),math.log(.0036),q)))
    if kind=='m3': q=ss(a+.1,b+.2,t); return mapf((GENCE[0],mix(GENCE[1]+.0001,mix(GENCE[1],KEPEZ[1],.55),q)),mix(.0036,.0031,q))
    if kind=='m4': q=ss(a-.4,b+.4,t); return mapf((mix(GENCE[0],GOL[0],.5)+.0002,mix(GENCE[1],GOL[1],mix(.62,.5,q))),mix(.0030,.0026,q))
def smooth(a,b): return a
def over(im,i,t,ex):
    a,b,s=SH[i]; kind=s[0]; id_=s[1] if len(s)>1 else None
    if kind=='p': dark(im,'low' if (a not in (147.5,)) else 'top')
    elif kind=='3': dark(im,'high' if id_ in('s4c','s4b','s5','s8','s1') else 'low')
    elif kind[0]=='m': dark(im,'low')
    # ---- chapter 1
    if id_=='s1':
        al=1-ss(2.9,3.5,t); text(im,'Göygöl',92,150,190,al=al); text(im,'necə yaranıb?',100,352,104,col=YEL,al=al); head(im,t,3.7,8.4,'Min il əvvəl','Burada göl yox idi',110,160)
    if a==8.55: name(im,t,10.9,12.3,'Kəpəz dağı','Göygölün cənubunda')
    if kind=='m1':
        pr=ex; pb=pr(BAKU); u=ss(12.5,13,t); dot(im,pb,u*.9,7,WHT); lab(im,pb,'Bakı',u*.9,-36,16,32); g=pr(GENCE); u=ss(12.7,13.2,t); dot(im,g,u); lab(im,g,'Gəncə',u,24,-34,46); q=pr(GOL); u=ss(13.5,14.1,t); dot(im,q,u,11,(70,190,240)); lab(im,q,'Göygöl',u,24,-16,46)
    if a==20.2: name(im,t,20.5,23.9,'Göygöl','Bu gün')
    if id_=='s2a': name(im,t,25.9,30.6,'1139-cu ildən əvvəl','Meşəli, dərin dərə'); pin(im,ex['riv'],'Ağsu çayı',ss(31.1,31.6,t))
    if id_=='s2b': pin(im,ex['kepez'],'Kəpəz dağı',ss(33.5,34,t),60)
    if id_=='s2c': pin(im,ex['mouth'],'Dərənin ağzı',ss(40.4,40.9,t)*(1-ss(46.2,46.7,t)),120)
    # ---- cards
    if kind=='card':
        n=s[1]; u=ss(a+.25,a+.9,t)*(1-ss(b-.1,b+.35,t)); dy=(1-ss(a+.25,a+1.1,t))*22; ti=T['titles'][n-1]; text(im,str(n),W/2,330+dy,150,col=YEL,al=u,anchor='c'); text(im,ti,W/2,530+dy,92,al=u,anchor='c'); w=420*ss(a+.5,a+1.5,t); rect(im,W/2-w/2,680,max(2,w),6,YEL,u,3)
    # ---- chapter 2
    if kind=='m2':
        p=ex(GENCE); d=ss(59.9,62.6,t); quake(im,p,t,54.0,59.8)
        if d>0: im*=(1-.62*d)
        dot(im,p,1-.75*d,13); lab(im,p,'Gəncə',ss(50.3,50.8,t)*(1-.45*d),30,-44,60); head(im,t,50.5,59.6,'1139','Payız',170,130)
        u=ss(57.5,58,t)*(1-ss(59.3,59.7,t)); name(im,t,57.4,60.4,'9 bal','Seysmoloqların qiymətləndirməsi',y=890,size=84)
    if a==63.75: name(im,t,65.9,70.6,'1139-cu ildə həlak olanların xatirəsinə',None,y=930,size=46)
    if kind=='m3':
        p,q=ex(GENCE),ex(KEPEZ); u=ss(71.0,71.5,t); dot(im,p,1,13); lab(im,p,'Gəncə',1,30,-44,56); k=ss(72.0,73.6,t); e=(mix(p[0],q[0],k),mix(p[1],q[1],k))
        aa(im,lambda d,S:d.line((p[0]*S,(p[1]+20)*S,e[0]*S,max(p[1]+20,e[1])*S),fill=YEL+(255,),width=5*S),1. if k>.01 else 0.); dot(im,q,ss(73.2,73.6,t),13,WHT); lab(im,q,'Kəpəz',ss(73.2,73.6,t),30,-36,56)
    if a==74.05: name(im,t,76.1,79.4,'Kəpəz dağı: 3 066 m','Gəncə şəhərindən görünüş')
    if id_=='s3a': head(im,t,80.0,84.9,'1139','Kəpəz dağının bir tərəfi qopur',130,140) if False else name(im,t,80.1,84.9,'Kəpəz, 1139-cu il','Dağın bir tərəfi qopur')
    if id_=='s3b': name(im,t,86.7,93.4,'Uçqun','Dağdan Ağsu dərəsinə qədər')
    if id_=='s3c': pin(im,ex['dam'],'Ağsu dərəsi bağlandı',ss(94.1,94.6,t),90)
    # ---- chapter 3
    if id_=='s4a': pin(im,ex['dam'],'Qaya bənd',ss(103.2,103.7,t),90)
    if id_ in('s4c','s4b'):
        u=ss(107.2,107.8,t)*(1-ss(121.0,121.5,t)); dp=int(round(cl(ex['depth'],0,96)/1.0)); text(im,f'{dp} m',92,140,150,al=u); text(im,'Suyun dərinliyi',98,310,44,col=YEL,al=u)
    if a==121.6: name(im,t,122.2,125.6,'Neçə ilə dolub?','Dəqiq məlum deyil')
    if a==125.85: name(im,t,126.3,128.7,'Göygöl','Bu gün')
    if id_=='s8':
        L=[q for q in ex['line'] if q]; k=ss(129.3,132.2,t); k2=ss(133.2,136.9,t); n=max(2,int(k*(len(L)-1))+1)
        L=smoothline(t)
        pts=L[:max(2,int(round(k*(len(L)-1)))+1)]
        if k>.005:
            def f(d,S):
                q=[(x*S,y*S) for x,y in pts]; d.line(q,fill=(5,12,24,150),width=15*S,joint='curve'); d.line(q,fill=YEL+(255,),width=7*S,joint='curve')
                for x,y in (q[0],q[-1]): d.ellipse((x-12*S,y-12*S,x+12*S,y+12*S),fill=(255,255,255,255))
                if k2>.002:
                    g=k2*(len(L)-1); j=min(int(g),len(L)-2); x,y=mix(L[j][0],L[j+1][0],g-j)*S,mix(L[j][1],L[j+1][1],g-j)*S; d.ellipse((x-22*S,y-22*S,x+22*S,y+22*S),fill=(5,12,24,255)); d.ellipse((x-17*S,y-17*S,x+17*S,y+17*S),fill=(70,190,240,255))
            aa(im,f,ss(129.2,129.5,t))
        v=int(round(2800*k/10)*10); head(im,t,129.2,137.3,f'{v:,} m'.replace(',','\u00a0'),'Gölün uzunluğu, təxminən',140,120); name(im,t,134.9,137.3,'Piyada: 30 dəqiqədən çox',None,size=58,y=930)
    if a==137.35:
        k=ss(138.3,141.0,t); v=int(round(1556*k)); name(im,t,138.0,142.5,(f'{v//1000}\u00a0{v%1000:03d}' if v>999 else str(v))+' m','Dəniz səviyyəsindən yuxarı',size=112,y=850)
    if a==142.6: name(im,t,143.2,147.4,'Göygöl','Dağların arasında təbii su anbarı')
    # ---- chapter 4
    if id_=='s5':
        u=ss(157.6,158.0,t); k=ss(157.7,159.0,t); p,q=ex['m0'],ex['m1']
        if u>.01 and p:
            y=mix(p[1],q[1],k); x0=p[0]; x=mix(p[0],q[0],k)
            def f(d,S):
                for c,w in (((5,12,24,140),14),(YEL+(255,),7)):
                    d.line((x0*S,p[1]*S,x*S,y*S),fill=c,width=w*S); d.line(((x0-22)*S,p[1]*S,(x0+22)*S,p[1]*S),fill=c,width=w*S); d.line(((x-22)*S,y*S,(x+22)*S,y*S),fill=c,width=w*S)
            aa(im,f,u); text(im,f'{int(round(96*k))} m',min(p[0],q[0])-36,mix(p[1],q[1],.42)-50,96,al=u,anchor='r')
        u=ss(164.6,165.1,t); tw=ex['tw']
        if tw: text(im,'3 Qız qalası',tw[0]+20,tw[1]-60,58,al=u); text(im,'üst-üstə',tw[0]+22,tw[1]+14,40,'u',(222,244,246),u)
        name(im,t,161.2,164.2,'Qız qalası, Bakı','Hündürlüyü 28–31 metr',y=930-20,size=56)
    if a==168.45: name(im,t,169.3,172.0,'Təmiz su','Göygöl')
    if a==172.1: name(im,t,172.3,175.5,'8–10 m','Bu dərinliyə qədər suyun içi görünür',size=96,y=870)
    if a==175.7: name(im,t,176.9,181.2,'Çay foreli','Göygöl forelinin əcdadı')
    if a==181.3: name(im,t,182.9,186.0,'Çay foreli','Axar suda yaşayır')
    if id_=='s9':
        top=ex['deep'][1]
        for j,(x0,d,v,L) in enumerate(((.20,.16,26,170),(.72,.20,-30,190),(.40,.38,18,210),(.64,.37,-9,230),(.47,.58,12,200),(.34,.08,28,150))):
            L=L*(1+.25*ss(190.5,195.6,t)); xc=x0*W+v*(t-191.3); y=top+36+d*560+7*math.sin(t*.9+j); e=ss(186.2+j*.22,187.1+j*.22,t)
            fish(im,xc,y,L,t*6.2+j*1.7,v>0,.10+.36*d,e)
        name(im,t,187.3,191.0,'Bənddən sonra','Balıqlar gölün içində qalıb'); k=ss(192.6,193.2,t); name(im,t,191.2,196.4,'Çay foreli  →  Göl foreli' if t>193 else 'Nəsillər dəyişir','Uzun illər ərzində'); text(im,'Balıqlar böyüdülüb',W-92,1010,26,'u',(225,235,240),.85*ss(186.6,187,t),anchor='r')
    if a==196.6:
        name(im,t,197.2,200.5,'Göygöl foreli qorunur','Tutmaq qadağandır'); u=ss(198.8,199.3,t)*(1-ss(200.3,200.6,t))
        if u>.01:
            X,Y=1560,520; rect(im,X-190,Y-190,380,380,(255,255,255),u*.94,190); fish(im,X,Y,290,1.0,False,.0,u)
            aa(im,lambda d,S:(d.ellipse(((X-180)*S,(Y-180)*S,(X+180)*S,(Y+180)*S),outline=(214,40,40,255),width=28*S),d.line(((X-118)*S,(Y-118)*S,(X+118)*S,(Y+118)*S),fill=(214,40,40,255),width=26*S)),u)
    if a==200.6: name(im,t,201.2,204.6,'Kəpəz dağı',None)
    # ---- chapter 5
    if id_=='s6': pin(im,ex['gols'] if ex['gols'] and ex['gols'][1]<1060 else None,'Göygöl',ss(211.7,212.1,t)*(1-ss(213.4,213.8,t)),110,sub='1 556 m'); pin(im,ex['maral'],'Maralgöl',ss(215.7,216.3,t),130,sub='təxminən 1 900 m')
    if a==218.2: name(im,t,218.5,221.1,'Maralgöl','Həmin zəlzələdən sonra yaranıb')
    if a==221.2: name(im,t,221.6,224.0,'Maralgöl qışda',None)
    if a==224.1: name(im,t,226.3,230.0,'Buz: 10 sm','Yanvar 2025 (arxiv fotosu)',size=84,y=770)
    if a==230.1:
        u=ss(231.0,231.5,t); x,y=scarpt(t); pin(im,(x,y),'Uçqunun izi',u,120,46)
    if a==235.5: name(im,t,236.3,240.9,'1925','Azərbaycanın ilk qoruğu',size=112,y=860)
    if a==241.05: name(im,t,242.0,245.2,'Göygöl Milli Parkı','2008-ci ildən')
    if id_=='s7': pin(im,ex['gol'],'Ağsu çayının suyu',ss(249.4,249.9,t)*(1-ss(251.2,251.6,t)),110); pin(im,ex['dam7'],'Qaya bənd',ss(251.5,252,t),80); pin(im,ex['kepez'],'Kəpəz',ss(252.1,252.6,t),50)
    if a==254.0: name(im,t,254.5,256.6,'Gəncə',None)
    if kind=='m4':
        p,q=ex(GOL),ex(GENCE); k=ss(257.5,260.0,t); R=route(ex); n=len(R); m=max(2,int(k*(n-1))+1)
        if k>.01:
            def f(d,S):
                qs=[(x*S,y*S) for x,y in R[:m]]; d.line(qs,fill=(5,12,24,150),width=16*S,joint='curve'); d.line(qs,fill=(80,195,245,255),width=8*S,joint='curve')
                for j in range(6):
                    g=((t*.35+j/6)%1)*(n-1)
                    if g<m-1: x,y=R[int(g)]; d.ellipse((x*S-7*S,y*S-7*S,x*S+7*S,y*S+7*S),fill=(255,255,255,255))
            aa(im,f)
        dot(im,p,1,13,(70,190,240)); lab(im,p,'Göygöl',1,34,-20,56); dot(im,q,1,13); lab(im,q,'Gəncə',1,34,-48,60); name(im,t,258.1,261.2,'İçməli su','Uzun illər əsasən Göygöldən gəlib',size=84,y=880)
    if a==261.35: name(im,t,263.2,264.4,'Maralgöl',None) if False else None
    if a==264.5: name(im,t,265.6,270.1,'Gəncə','Kəpəz dağının ətəyindəki şəhər') if False else name(im,t,265.6,270.1,'Gəncə',None)
    if a==270.2:
        for j,(t0,s_) in enumerate(((272.0,'Bəyənin'),(273.2,'Abunə olun'))):
            u=ss(t0-.1,t0+.3,t)*(1-ss(274.5,274.9,t)); w=F('d',58).getlength(s_)+90; x=92+(j*430); rect(im,x,880,w,104,YEL if j else (255,255,255),u,52); C=tx(s_,'d',58,INK,0); text(im,s_,x+45,896,58,col=INK,al=u,sh=0)
    if a==274.7: name(im,t,275.2,278.0,'Göygöldənsiniz, yoxsa Gəncədən?',None,y=920,size=64)
    if a==278.1: u=ss(278.4,279,t); text(im,'Göygölü ilk dəfə',92,150,84,al=u); text(im,'nə vaxt görmüsünüz?',92,250,84,col=YEL,al=u); text(im,'Şərhlərdə yazın',96,372,46,'u',al=ss(280.7,281.2,t))
    # ---- small print
    text(im,'@bilirdinizmi_az',92,44,28,'u',al=.9)
    if kind=='3': text(im,'Sxematik 3D təsvir',W-92,44,28,'u',al=.9,anchor='r')
    elif kind=='p': text(im,CRED[str(s[1])],W-92,46,24,'u',al=.85,anchor='r')
    elif kind[0]=='m': text(im,'Sxematik xəritə' if kind=='m4' else 'Relyef xəritəsi',W-92,46,24,'u',al=.85,anchor='r')
def smoothline(t):
    d=INFO['s8']; f=max(0,min(len(d['d'])-1,int(round(t*FPS))-d['f0'])); return [tuple(q) for q in d['d'][f]['line'] if q]
def scarpt(t):
    a,b,s=SH[[i for i,x in enumerate(SH) if x[0]==230.1][0]]; k=cl((t-a+.25)/(b-a+.5)); A,B=s[2],s[3]; cx,cy=mix(A[0],B[0],k),mix(A[1],B[1],k); z=math.exp(mix(math.log(A[2]),math.log(B[2]),k)); cx=cl(cx,.5/z,1-.5/z); cy=cl(cy,.5/z,1-.5/z); X,Y=.70,.585; return ((X-cx)*z+.5)*W,((Y-cy)*z+.5)*H
def route(pr):
    K=[GOL,DAM,tpx(905,560),mer(46.345,40.50),mer(46.325,40.58),mer(46.335,40.64),GENCE]; p=np.array([pr(k) for k in K]); u=np.r_[0,np.cumsum(np.hypot(*np.diff(p,axis=0).T))]
    from scipy.interpolate import PchipInterpolator as C
    w=np.linspace(0,u[-1],90); return list(map(tuple,np.c_[C(u,p[:,0])(w),C(u,p[:,1])(w)]))
def frame(t):
    i=max(j for j,x in enumerate(SH) if t>=x[0]-1e-6); im,ex=base(i,t); over(im,i,t,ex); c=cutlen(i); u=t-SH[i][0]
    if u<c and i: im0,e0=base(i-1,t); over(im0,i-1,t,e0); k=u/c; k=k*k*(3-2*k); im=im0*(1-k)+im*k
    f=ss(DUR-.9,DUR-.05,t); 
    if f>0: im=im*(1-f)
    return np.clip(im+.5,0,255).astype(np.uint8)
if __name__=='__main__':
    if sys.argv[1]=='still':
        os.makedirs('work/q',exist_ok=True)
        for t in map(float,sys.argv[2].split(',')): cv2.imwrite(f'work/q/{t:06.2f}.jpg',frame(t),[1,92])
    else:
        w,n=int(sys.argv[2]),int(sys.argv[3]); N=int(round(DUR*FPS)); SEG=300; os.makedirs('work/out',exist_ok=True)
        for s in range(w,math.ceil(N/SEG),n):
            o=f'work/out/{s:03d}.mp4'
            if os.path.exists(o): continue
            p=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','bgr24','-s',f'{W}x{H}','-r',str(FPS),'-i','-','-vf','scale=out_color_matrix=bt709:out_range=tv,format=yuv420p','-c:v','libx264','-preset','fast','-crf','12','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709',o+'.tmp.mp4'],stdin=subprocess.PIPE)
            for f in range(s*SEG,min(N,(s+1)*SEG)): p.stdin.write(frame(f/FPS).tobytes())
            p.stdin.close(); p.wait(); os.rename(o+'.tmp.mp4',o); print(o,flush=True)
