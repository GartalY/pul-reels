# real Baku: heights (Terrain Tiles z13), colours (Sentinel-2 cloudless 2020), buildings (OpenStreetMap). 1 unit = 1 m, origin = Səbayıl islet, +x east, +z south, y=0 today's sea
import numpy as np, json, math
from PIL import Image
from scipy import ndimage as N
I='/home/claude/pul-reels/fetch/img/3d0102_'; M=7.283; CX,CY=851.25,927.
S=np.zeros((2048,1792,3),np.uint8); D=np.zeros((1024,1024))
for i,x in enumerate(range(10457,10464)):
  for j,y in enumerate(range(6178,6186)): S[j*256:j*256+256,i*256:i*256+256]=np.array(Image.open(f'{I}sat14_{x}_{y}.jpg').convert('RGB'))
W13=range(5228,5232); H13=range(3089,3093)
for i,x in enumerate(W13):
  for j,y in enumerate(H13):
    a=np.array(Image.open(f'{I}dem13_{x}_{y}.png').convert('RGB')).astype(float); D[j*256:j*256+256,i*256:i*256+256]=a[...,0]*256+a[...,1]+a[...,2]/256-32768
# heights on the z14 pixel grid
yy,xx=np.mgrid[0:2048,0:1792]; dx=(xx+.5)/2+(10457/2-5228)*256-.5; dy=(yy+.5)/2+(6178/2-3089)*256-.5
E=N.map_coordinates(N.gaussian_filter(D,.7),[dy,dx],order=1,mode='nearest')+28.5
s=S.astype(float); lum=s.sum(2)/3; sea=(lum<52)&(s[...,0]<34)&(s[...,2]>s[...,0]+4)&(E<6)
sea=N.binary_opening(sea,iterations=1); lab,n=N.label(sea); big=lab==np.bincount(lab[lab>0]).argmax(); sea=N.binary_closing(big,iterations=1)
isl=np.zeros_like(sea); isl[905:950,835:870]=True; sea|=isl                       # the islet gets its own detailed mesh
land=~sea; sea=N.binary_fill_holes(sea) if False else sea
di=N.distance_transform_edt(land)*M; do=N.distance_transform_edt(sea)*M
Yn=np.where(land,np.maximum(E,2.0+np.minimum(di,60)*.012),-np.minimum(7.5,1.2+do*.06)); 
# 13th century: no piers, no reclaimed quays, a natural beach
lo=N.binary_opening(land,structure=N.generate_binary_structure(2,1),iterations=14); b=N.gaussian_filter(lo.astype(float),6)>.5
dbi=N.distance_transform_edt(b)*M; dbo=N.distance_transform_edt(~b)*M
beach=.030*dbi; k=np.clip((dbi-120)/260,0,1); k=k*k*(3-2*k)
Yo=np.where(b,beach*(1-k)+np.maximum(E,beach*.9)*k,-np.minimum(7.5,.2+dbo*.045)); Yo=N.gaussian_filter(Yo,1.2)
print('E at flame',E[826,682],'old city',E[723,805],E[723,760],'bayil',E[930,790],E[950,770]); 
Yn.astype(np.float32).tofile('data/yn.bin'); Yo.astype(np.float32).tofile('data/yo.bin')
# colour: paint the sea part with neighbouring land so edges do not get dark
idx=N.distance_transform_edt(sea,return_distances=False,return_indices=True); S2=S[idx[0],idx[1]]; Image.fromarray(S2).save('data/sat.jpg',quality=93)
green=((s[...,1]>s[...,0]+3)&(s[...,1]>s[...,2]+6)&(lum<92)&land)
def P(la,lo):
    n=2**14; x=(lo+180)/360*n; y=(1-math.asinh(math.tan(math.radians(la)))/math.pi)/2*n; return ((x-10457)*256-CX)*M, ((y-6178)*256-CY)*M
def Y(x,z,A=Yn): return A[int(np.clip(z/M+CY,0,2047)),int(np.clip(x/M+CX,0,1791))]
B=[]; occ=np.zeros_like(sea); rng=np.random.default_rng(3)
from PIL import ImageDraw
om=Image.new('L',(1792,2048)); dr=ImageDraw.Draw(om)
for e in json.load(open(I+'osmb_1.json'))['elements']:
    t=e.get('tags',{}); nm=t.get('name','') or ''
    rings=[e['geometry']] if e['type']=='way' else [m['geometry'] for m in e['members'] if m.get('role')=='outer' and m.get('geometry')]
    for g in rings:
        p=[P(q['lat'],q['lon']) for q in g]
        if p[0]==p[-1]: p=p[:-1]
        if len(p)<3: continue
        dr.polygon([(x/M+CX,z/M+CY) for x,z in p],fill=255)
        if nm.startswith('Tower ') or nm=='Qız Qalası' : continue
        a=.5*sum(p[i][0]*p[(i+1)%len(p)][1]-p[(i+1)%len(p)][0]*p[i][1] for i in range(len(p)))
        if abs(a)<25: continue
        if a<0: p=p[::-1]
        cx=sum(q[0] for q in p)/len(p); cz=sum(q[1] for q in p)/len(p); old=-1000<cx<-280 and -1800<cz<-1250 and (cx+1000)>.3*( -1250-cz)
        try: lv=float(str(t.get('building:levels')).split(';')[0])
        except: lv=0
        try: h=float(str(t.get('height')).split()[0])
        except: h=0
        if not lv: lv= rng.integers(2,4) if old or abs(a)<220 else rng.integers(3,7)
        h=h if h>6 else lv*3.25+1.2
        st=0 if old or (lv<=5 and rng.random()<.5) else 2 if (lv>=17 or nm in('Dəniz Mall','Four Seasons','Park Bulvar')) else 1
        B.append(dict(p=[[round(x,1),round(z,1)] for x,z in p],y=round(float(min(Y(x,z) for x,z in p)),1),h=round(h,1),s=int(st),n=nm))
occ=N.binary_dilation(np.array(om)>0,iterations=1); print('osm buildings',len(B))
# small private houses where the satellite shows roofs but the map has none
tex=N.generic_gradient_magnitude(lum,N.sobel); urb=N.uniform_filter(tex,9)
warm=(s[...,0]>s[...,1]-2)
cand=land&~occ&~green&(urb>58)&(di>45)
H=[]; ys,xs=np.where(cand); o=rng.permutation(len(ys)); used=np.zeros_like(sea)
for q in o:
    y,x=ys[q],xs[q]; X=(x+.5-CX)*M; Z=(y+.5-CY)*M
    if X<-2600 or X>1700 or Z<-3000 or Z>1700: continue
    if used[y-1:y+2,x-1:x+2].any(): continue
    used[y,x]=True; c=S[y,x]; red=c[0]>c[1]*1.18
    H.append([round(X+rng.uniform(-3,3),1),round(Z+rng.uniform(-3,3),1),round(float(Yn[y,x]),1),round(float(rng.uniform(9,15)),1),round(float(rng.uniform(8,13)),1),round(float(rng.uniform(3.6,8.5)),1),round(float(rng.uniform(0,1.57)),2),int(red)])
print('houses',len(H))
# trees from green pixels
T=[]; ys,xs=np.where(green&~occ&(di>8))
for y,x in zip(ys,xs):
    X=(x+.5-CX)*M; Z=(y+.5-CY)*M
    if X<-1700 or X>900 or Z<-2200 or Z>1100: continue
    if rng.random()<.5: T.append([round(X+rng.uniform(-3.5,3.5),1),round(Z+rng.uniform(-3.5,3.5),1),round(float(Yn[y,x]),1),round(float(rng.uniform(.7,1.35)),2)])
print('trees',len(T))
# 13th-century Baku: flat-roofed houses inside the old city
OH=[]
for q in range(2600):
    X=rng.uniform(-900,-330); Z=rng.uniform(-1790,-1270)
    if ((X+610)/270)**2+((Z+1530)/235)**2>1: continue
    if any(abs(X-a[0])<11 and abs(Z-a[1])<11 for a in OH) or math.hypot(X+331,Z+1476)<32: continue
    OH.append([round(X,1),round(Z,1),round(float(Y(X,Z,Yo)),1),round(float(rng.uniform(8,14)),1),round(float(rng.uniform(8,13)),1),round(float(rng.uniform(3.2,6.5)),1),round(float(rng.normal(.45,.2)),2),0])
print('old houses',len(OH))
isl=[P(q['lat'],q['lon']) for e in json.load(open(I+'osmx_2.json'))['elements'] if e.get('tags',{}).get('place')=='islet' for q in e['geometry']]
xo=[e for e in json.load(open(I+'osmx_2.json'))['elements'] if e.get('tags',{}).get('name')=='Şirvanşahlar Sarayı Bakı'][0]
pal=[P(q['lat'],q['lon']) for q in xo['geometry']]
json.dump(dict(W=1792,H=2048,M=M,CX=CX,CY=CY,B=B,Hs=H,T=T,OH=OH,isl=isl,pal=pal),open('data/city.json','w'))
print('islet',[(round(a),round(b)) for a,b in isl]); print('palace',[(round(a),round(b)) for a,b in pal])
im=Image.fromarray(S); d=ImageDraw.Draw(im); q=np.array(im); q[sea]=q[sea]//2+[0,0,90]; q[green]=[60,200,60]; q[np.array(om)>0]=[255,255,0]
for h in H: q[int(h[1]/M+CY),int(h[0]/M+CX)]=[255,0,0]
Image.fromarray(q.astype(np.uint8)).crop((450,500,1250,1250)).resize((1600,1500)).save('geo_check.jpg')
