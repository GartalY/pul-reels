# relief maps of Azerbaijan (z8) and of the coast from Lökbatan to Kumani (z10): open terrain tiles + Sentinel-2 cloudless, only Azerbaijan drawn
import numpy as np,json,cv2,math
from scipy import ndimage as N
I='/home/claude/fq/fetch/img/'
def build(z,x0,x1,y0,y1,up,zf,name):
    W=(x1-x0+1)*256;H=(y1-y0+1)*256; D=np.zeros((H,W),np.float32);S=np.zeros((H,W,3),np.float32)
    for x in range(x0,x1+1):
        for y in range(y0,y1+1):
            a=cv2.imread(f'{I}d{z}_{x}_{y}.png')[:,:,:3].astype(np.float32); b=cv2.imread(f'{I}s{z}_{x}_{y}.jpg'); j,i=(y-y0)*256,(x-x0)*256
            D[j:j+256,i:i+256]=a[...,2]*256+a[...,1]+a[...,0]/256-32768; S[j:j+256,i:i+256]=b
    D=cv2.resize(D,None,fx=up,fy=up,interpolation=cv2.INTER_CUBIC); S=cv2.resize(S,None,fx=up,fy=up,interpolation=cv2.INTER_CUBIC); D=N.gaussian_filter(D,up*.55)
    mpp=156543.03*math.cos(math.radians(40.4))/2**z/up; gy,gx=np.gradient(D*zf,mpp); n=np.sqrt(gx**2+gy**2+1); L=np.array([-.62,-.55,.56]);L/=np.linalg.norm(L); sh=np.clip((-gx*L[0]-gy*L[1]+L[2])/n,0,1.3)
    hp=np.clip((D+30)/3300,0,1)[...,None]; c0=np.array([118,150,128.]);c1=np.array([120,160,176.]);c2=np.array([225,232,236.]) # BGR low green, mid sand, high white
    tint=np.where(hp<.5,c0+(c1-c0)*hp*2,c1+(c2-c1)*(hp-.5)*2); img=(.62*tint+.38*np.clip(S*1.35,0,255))*(.34+1.0*sh[...,None]); sea=(D<-26.5)
    if z==8: sea=N.binary_opening(sea,iterations=3); lab,k=N.label(sea); cnt=np.bincount(lab.ravel()); cnt[0]=0; sea=lab==cnt.argmax(); sea=N.binary_closing(sea,iterations=14)
    # country mask
    g=json.load(open(I+'v_ne.geojson')); az=[f for f in g['features'] if f['properties'].get('ADM0_A3')=='AZE']; print(name,len(az),img.shape)
    def P(lon,lat): r=math.radians(lat); return (((lon+180)/360*2**z-x0)*256*up,((1-math.asinh(math.tan(r))/math.pi)/2*2**z-y0)*256*up)
    m=np.zeros(img.shape[:2],np.uint8); pl=[]
    for poly in az[0]['geometry']['coordinates']: 
        p=np.array([P(*q[:2]) for q in poly[0]]); pl.append(p); cv2.fillPoly(m,[(p*16).round().astype(np.int32)],255,cv2.LINE_AA,4)
    if z==8: sea=sea&(m<128); sm=N.gaussian_filter(sea.astype(np.float32),1.2)[...,None]; flat=np.array([92,62,24.]); img=np.where(m[...,None]>127,img,img*(1-sm)+flat*sm)
    if z==10: blue=np.broadcast_to(np.array([104,76,34.]),img.shape)
    mf=(m/255.)[...,None]; grey=img.mean(2,keepdims=True)*np.array([.52,.42,.34])*.62
    if z==8: grey=np.where(sea[...,None],img,grey)
    if z==10: grey=blue
    glow=N.gaussian_filter(m/255.,10*up/2)[...,None]; out=img*mf*1.06+(grey*(1-.35*glow))*(1-mf)
    o=np.clip(out,0,255).astype(np.uint8)
    for p in pl: cv2.polylines(o,[(p*16).round().astype(np.int32)],True,(235,245,250),max(2,int(1.3*up)),cv2.LINE_AA,4)
    if z==10: o[:,-90:]=o[1400,2600]   # Çilov is cut by the tile edge
    cv2.imwrite(f'work/{name}.png',o)
build(8,158,164,94,99,2,7,'map8'); build(10,650,655,384,390,2,3.0,'map10')
