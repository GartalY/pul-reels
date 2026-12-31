# real terrain (elevation tiles, zoom 13, 14.55 m/px) -> two states: A before 1139, B today
import numpy as np, json
from PIL import Image
from scipy import ndimage as N
from skimage.graph import route_through_array
D=np.load('data/dem.npy'); S=np.array(Image.open('data/sat.png')).astype(float)
X0,X1,Y0,Y1=650,1090,600,1350; U=2; M=14.55
d=N.gaussian_filter(D,.9)[Y0:Y1,X0:X1]; s=S[Y0:Y1,X0:X1]
H,W=(Y1-Y0)*U,(X1-X0)*U
gy,gx=np.mgrid[0:H,0:W].astype(float); px=X0+(gx+.5)/U; py=Y0+(gy+.5)/U
up=lambda a,o=3: N.map_coordinates(a,[(gy+.5)/U-.5,(gx+.5)/U-.5],order=o,mode='nearest')
dem=up(d); R,G,B=[up(s[...,k],1) for k in range(3)]
# ---- lakes from the satellite picture
blue=(B>R*1.45)&(B>G*1.02)&(R<42)
blue=N.binary_opening(blue,iterations=1)
lab,n=N.label(blue)
def comp(x,y,r=8):
    w=lab[int((y-Y0)*U)-r:int((y-Y0)*U)+r,int((x-X0)*U)-r:int((x-X0)*U)+r]; k=np.bincount(w[w>0]).argmax(); return lab==k
gg=comp(815,790); gg=N.binary_fill_holes(N.binary_closing(gg,iterations=4)); mg=N.binary_fill_holes(N.binary_closing(comp(735,1050),iterations=3))
small=[]
for x,y in[(883,800),(898,706)]:
    try: small.append(N.binary_closing(comp(x,y,12),iterations=2))
    except Exception as e: print('no small',x,y)
print('areas km2',[round(m.sum()*(M/U)**2/1e6,3) for m in [gg,mg]+small])
ys,xs=np.where(gg); print('goygol bbox px',px[0,xs.min()],px[0,xs.max()],py[ys.min(),0],py[ys.max(),0])
LV=1556.
ds=N.distance_transform_edt(gg)*M/U; do=N.distance_transform_edt(~gg)*M/U
dep=N.gaussian_filter(np.where(gg,.62*ds,0),3); dep=np.minimum(dep/dep.max()*96*1.13,96); dep=N.gaussian_filter(dep,1.5)*(96/N.gaussian_filter(dep,1.5).max())
print('mean depth',dep[gg].mean(), 'deepest at',[ (px[i],py[i]) for i in [np.unravel_index(dep.argmax(),dep.shape)]])
hB=dem.copy()
shore=LV+1.+do*.10; near=do<260; k=np.clip(do/260,0,1)
hB=np.where(near,np.maximum(hB*1.0,shore*(1-k)+hB*k),hB); 
hB=np.where(gg,LV-dep-.3,hB); b=N.gaussian_filter(hB,2.); w=np.exp(-((ds+do)/22)**2); hB=hB*(1-w)+b*w; hB=np.where(gg,np.minimum(hB,LV-.8),np.where(do<40,np.maximum(hB,LV+.8+do*.08),hB))
hB=np.where(~gg&(do<150),np.minimum(hB,LV+1.5+do*.62+np.clip(do-90,0,None)*1.2),hB)
def lakeflat(m):
    lv=np.median(dem[m])-1; q=N.distance_transform_edt(m)*M/U; o=N.distance_transform_edt(~m)*M/U; return lv,q,o
lv2=[]
for m in [mg]+small:
    lv,q,o=lakeflat(m); lv2.append(lv); hB[:]=np.where(m,lv-np.minimum(q*.3,25)-1,np.where(o<90,np.maximum(hB,lv+1+o*.05),hB))
print('levels',lv2)
# ---- before 1139: valley open to the north, no dam, whole mountain
T=np.array([(783,905,1580),(782,872,1556),(780,845,1532),(790,820,1512),(805,800,1494),(825,785,1474),(845,770,1459),(862,755,1448),(872,742,1438),(877,725,1428),(879,700,1412),(886,670,1392),(889,640,1362),(886,600,1310)],float)
from scipy.interpolate import CubicSpline
u=np.r_[0,np.cumsum(np.hypot(*np.diff(T[:,:2],axis=0).T))]; cs=CubicSpline(u,T); P=cs(np.linspace(0,u[-1],700))
from scipy.spatial import cKDTree
q,i=cKDTree(P[:,:2]).query(np.c_[px.ravel(),py.ravel()]); q=q.reshape(px.shape)*M; fl=P[i.reshape(px.shape),2]
v=fl+.40*np.maximum(q-18,0)+.00012*q**2
hA=dem.copy(); hA=np.where(gg,np.minimum(hB,LV),hA); hh=np.where(gg,hB,dem); a,b=hh,v; K=26.; m=np.clip(.5+.5*(b-a)/K,0,1); hA=b*(1-m)+a*m-K*m*(1-m)
ww=np.exp(-((ds+do)/40)**2); hA=hA*(1-ww)+N.gaussian_filter(hA,5)*ww
# river bed upstream of the future lake: least-cost path
sm=N.gaussian_filter(hA,3); c=np.exp((sm-sm.min())/60); 
def ij(x,y): return int((y-Y0)*U),int((x-X0)*U)
pt,_=route_through_array(c[ij(700,905)[0]:ij(700,1000)[0], :],(ij(748,995)[0]-ij(700,905)[0],ij(748,995)[1]),(0,ij(783,905)[1]))
up_=np.array([(X0+j/U,Y0+(ii+ij(700,905)[0])/U) for ii,j in pt]); up_=np.c_[N.gaussian_filter1d(up_[:,0],6),N.gaussian_filter1d(up_[:,1],6)]
riv=np.r_[up_[::4],P[4::6,:2]]
# mountain: refill the bowl of Kepez
th=np.arctan2(py-1218,px-893); r=np.hypot(px-893,py-1218)*M
def noise(sig,seed): z=N.gaussian_filter(np.random.default_rng(seed).standard_normal((H,W)),sig); return z/z.std()
rr=np.random.default_rng(12); ph=rr.uniform(0,6.28,12); wp=noise(18,3)*.13
gul=sum(np.cos(k*(th+wp)+p)/k**.55 for k,p in zip([3,5,8,11,15,19,24,31],ph)); gul/=gul.std()
r2=r*(1+.07*np.cos(3*th+.5)); pk=3125-.53*r2-30*np.exp(-(r/140)**2)+gul*9*np.clip(r/500,0,1)*np.clip(2.2-r/800,0,1)+1.15*N.map_coordinates(dem-N.gaussian_filter(dem,16),[np.clip(2*(1262-Y0)*U-gy,0,H-1),gx],order=1)
K=130.; m=np.clip(.5+.5*(pk-hA)/K,0,1); m=np.where((r<2100)&(py>1070),m,0); hA=hA*(1-m)+pk*m+K*m*(1-m)*.5
# ---- slide paths (from the pale track on the satellite picture)
P1=np.array([(886,1212),(905,1165),(925,1120),(943,1070),(947,1010),(945,950),(943,900),(938,860),(926,818),(905,785),(886,762),(872,747),(866,738)],float)
P2=np.array([(880,1212),(850,1160),(822,1110),(790,1070),(765,1045),(748,1015),(742,992)],float)
def path(P):
    u=np.r_[0,np.cumsum(np.hypot(*np.diff(P,axis=0).T))]; return CubicSpline(u,P)(np.linspace(0,u[-1],900)),np.linspace(0,u[-1],900)
Q1,u1=path(P1);Q2,u2=path(P2); pts=np.c_[px.ravel(),py.ravel()]
q1,i1=cKDTree(Q1).query(pts);q2,i2=cKDTree(Q2).query(pts); q1=q1.reshape(px.shape);q2=q2.reshape(px.shape);l1=u1[i1].reshape(px.shape);l2=u2[i2].reshape(px.shape)
L=np.where(q1<q2,l1,l2); L=N.gaussian_filter(L,3); W0=np.minimum(q1,q2)
print('slide length km',u1[-1]*M/1000,u2[-1]*M/1000)
pale=np.clip(((R+G+B)/3-62)/50,0,1)*(R>G*.93)
nz=noise(5,5)*.5+noise(2,6)*.4
wid=np.interp(L,[0,60,140,250,380,470,520],[95,80,44,20,17,20,16])
deb=1/(1+np.exp((W0-wid*(1+.28*nz))/2.2)); 
dam=np.exp(-((px-874)/17.)**2-((py-742)/11.)**2); deb=np.clip(np.maximum(deb,np.clip(dam*1.6,0,1)),0,1); deb[gg]=0
rock=np.maximum(np.clip(pale*1.5,0,1)*(py>1000),deb*(py>980)*pale); scar=np.clip((r<1500)*1.0,0,1); scar=N.gaussian_filter(scar,4)
# ---- land cover
lum=(R+G+B)/3; forest=np.clip((60-lum)/16,0,1)*(G>=R*.95); forest=np.where(gg|mg,1,forest); 
forest=N.gaussian_filter(forest,1.0)
forA=np.maximum(forest,(deb>.3)*(dem<1980)*1.0); forA=np.where((q<21),0,forA); forA=np.maximum(forA,((np.hypot(px-875,py-745)<26)&(q>21))*1.0)*(hA<2080)
forC=forest*(1-np.clip(deb*1.3*np.clip(pale*2-.3,0,1)*(py>780),0,1)); forB=forest*(1-np.clip(deb*1.5,0,1)); forB=np.where(gg|mg,0,forB); forC=np.where(gg|mg,0,forC)
for m_ in small: forB[N.binary_dilation(m_,iterations=2)]=0; forC[N.binary_dilation(m_,iterations=2)]=0
forB*=(hB<2100); forC*=(hB<2100)
rkA=np.clip((hA-2560)/200+.35*noise(6,9),0,1)*(py>1110)*(py<1300)*(r<1900); rkA=np.maximum(rkA,.6*np.clip(noise(7,12)-1.2,0,1)*(hA>2300))
g2,g1=np.gradient(N.gaussian_filter(hB,2),M/U); steep=np.clip((np.hypot(g1,g2)-.85)/.35,0,1)*(py>1150)*(py<1290)
rkB=np.maximum.reduce([rock,steep,np.clip(pale*1.6-.1,0,1)])
# erosion-like fine detail on open rock/grass
det=noise(3,21)*1.6+noise(1.3,22)*.7; sc=np.exp(-((ds+do)/30)**2)*0+1
hA+=det*(1+2.2*rkA)*np.where(q<30,.15,1); hB+=np.where(gg|(do<60),0,det*(1+2.2*np.maximum(rkB,deb)))
hum=(noise(6,31)*5+noise(2.6,32)*3.5)*deb*np.clip((W0<60)*(L-110)/60,0,1)*(do>25); hB+=hum
hB=np.where((hB<LV+.6)&(~gg)&(do<120),LV+.6+do*.02,hB)
basin=N.gaussian_filter(((hA<LV+3)&(py>742)&(py<930)&(px<872)&(px>765)).astype(float),1.)
o=lambda a,f:a.astype('<f4').tofile('data/'+f)
o((hA-1400)/100,'hA.bin');o((hB-1400)/100,'hB.bin');o(L*M/100,'L.bin')
rg=lambda *c:Image.fromarray((np.clip(np.dstack(c),0,1)*255).astype('uint8'))
lk=np.zeros_like(px); 
for m_ in [mg]+small: lk=np.maximum(lk,N.binary_dilation(m_,iterations=3))
rg(forA,rkA,np.where(gg,1.,0)).save('data/mA.png'); rg(forB,rkB,deb).save('data/mB.png'); rg(forC,np.maximum(np.clip(pale*2.2+deb*(py>1040)*.35-.05,0,1)*(forC<.5)*(py>800),steep),deb).save('data/mC.png'); rg(N.gaussian_filter(N.binary_dilation(gg,iterations=3).astype(float),1),lk,np.clip(basin*1.2,0,1)).save('data/mW.png')
# mean colour tint of open ground from satellite (forest filled with neighbours)
op=(forest<.25)&~gg&~mg; g2_=lambda a:N.gaussian_filter(a,14)+.01*N.gaussian_filter(a,90,truncate=3); wt=g2_(op.astype(float))+1e-7; tint=[g2_(np.where(op,c,0))/wt for c in(R,G,B)]; mixf=np.clip(forest*1.5,0,1)
g=np.dstack([np.where(op,c,t)for c,t in zip((R,G,B),tint)]); g=N.gaussian_filter(g,(1,1,0)); Image.fromarray(np.clip(g*1.55,0,255).astype('uint8')).save('data/open.png')
# trees
tr=[]; rg2=np.random.default_rng(8)
def scatter(x0,x1,y0,y1,sp,skip=None):
    a,b=np.meshgrid(np.arange(x0,x1,sp),np.arange(y0,y1,sp)); a=a+rg2.uniform(-.48,.48,a.shape)*sp; b=b+rg2.uniform(-.48,.48,b.shape)*sp
    a=a.ravel();b=b.ravel(); ok=(a>X0+1)&(a<X1-1)&(b>Y0+1)&(b<Y1-1); a=a[ok];b=b[ok]
    if skip is not None: ok=~((a>skip[0])&(a<skip[1])&(b>skip[2])&(b<skip[3])); a=a[ok];b=b[ok]
    i=((b-Y0)*U).astype(int);j=((a-X0)*U).astype(int); fa=forA[i,j];fb=forB[i,j]; fc=forC[i,j]; r=rg2.random(a.size); A=(r<fa*1.05-.12);Bk=(r<fb*1.05-.12); Ck=(r<fc*1.05-.12); ok=A|Bk|Ck
    for k in np.where(ok)[0]: tr.append((a[k],b[k],sp,A[k],Bk[k]+2*Ck[k],hA[i[k],j[k]],hB[i[k],j[k]],L[i[k],j[k]]*M/100,deb[i[k],j[k]]))
NR=(735,965,660,930)
scatter(*NR,.92); scatter(X0,X1,Y0,1140,1.5,NR)
t=np.array(tr,float); print('trees',len(t)); t[:,0]=(t[:,0]-860)*M/100; t[:,1]=(t[:,1]-770)*M/100; t[:,2]*=M/100; t[:,5:7]=(t[:,5:7]-1400)/100; o(t,'trees.bin')
json.dump(dict(W=W,H=H,x0=(X0-860)*M/100,z0=(Y0-770)*M/100,x1=(X1-860)*M/100,z1=(Y1-770)*M/100,trees=len(t),lv=(LV-1400)/100,lv2=[(l-1400)/100 for l in lv2],river=[[round((a-860)*M/100,3),round((b-770)*M/100,3)] for a,b in riv],P1=[[round((a-860)*M/100,3),round((b-770)*M/100,3)] for a,b in Q1[::12]],P2=[[round((a-860)*M/100,3),round((b-770)*M/100,3)] for a,b in Q2[::12]]),open('data/meta.json','w'))
far=N.gaussian_filter(D,2)[::4,::4]; o((far-1400)/100,'far.bin'); Fc=N.gaussian_filter(S,(1.6,1.6,0))[::4,::4]; Image.fromarray(np.clip(Fc*1.35,0,255).astype('uint8')).save('data/far.png')
# preview
def shade(h,f,rk,w,wc):
    gy_,gx_=np.gradient(h,M/U); n=np.dstack([-gx_,-gy_,np.ones_like(h)]);n/=np.linalg.norm(n,axis=2,keepdims=True); l=np.array([-.6,-.4,.7]);l/=np.linalg.norm(l); k=np.clip(n@l,0,1)*1.1+.15
    c=np.array([120,150,70.])*np.ones(h.shape+(1,)); c=c*(1-f[...,None])+np.array([40,80,35.])*f[...,None]; c=c*(1-rk[...,None])+np.array([215,195,160.])*rk[...,None]; c=c*k[...,None]; c[w]=wc; return np.clip(c,0,255).astype('uint8')
z=np.zeros_like(gg); a=shade(hA,forA,rkA,z,0); 
for x,y in riv: a[int((y-Y0)*U)-1:int((y-Y0)*U)+1,int((x-X0)*U)-1:int((x-X0)*U)+1]=[90,160,230]
Image.fromarray(np.hstack([a,shade(hB,forC,np.clip(pale*1.6-.1,0,1)*(forC<.5),gg|(lk>.5),[30,110,150]),shade(hB,forB,np.maximum(rkB,deb),gg|(lk>.5),[30,110,150])])).save('ref/AB.jpg')
