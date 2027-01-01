# real terrain -> 1958 state (water in both inlets, slab on the cliff), 1 px = 9.94 m
import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage as N
X0,X1,Y0,Y1=440,1960,840,1840; M=9.94
D=np.load('data/dem.npy')[Y0:Y1,X0:X1]; S=np.array(Image.open('data/sat.png')).astype(float)[Y0:Y1,X0:X1]; R,G,B=[N.gaussian_filter(S[...,k],1.2) for k in range(3)]
H,W=D.shape; py,px=np.mgrid[Y0:Y1,X0:X1].astype(float)
w=((B-R>46)&(G>50))|((G>63)&(B>G+3)&(B-R>32))|((px>1480)&(px<1700)&(py>1130)&(py<1300)&(G>95)&(B>G-8)&(R<G-12)); w&=(D<40)|((px>600)&(py>1180)&(py<1720)); w=N.binary_opening(w,np.ones((5,5)),iterations=2); lab,n=N.label(w); seed=lab[1400-Y0,1200-X0]; sea=lab[1750-Y0,480-X0]; print('labels',seed,sea)
bay=(lab==seed)|(lab==sea); bay=N.binary_closing(np.pad(bay,20,'edge'),iterations=6)[20:-20,20:-20]
def poly(P):
    im=Image.new('L',(W,H)); ImageDraw.Draw(im).polygon([(a-X0,b-Y0) for a,b in P],fill=1); return np.array(im)>0
inl=poly([(1496,1172),(1484,1140),(1470,1095),(1450,1062),(1438,1042),(1470,1040),(1520,1050),(1565,1046),(1594,1030),(1604,1060),(1618,1095),(1636,1130),(1668,1152),(1700,1172),(1722,1192),(1733,1215),(1722,1240),(1700,1258),(1690,1280),(1676,1255),(1655,1236),(1630,1230),(1600,1240),(1560,1300),(1480,1290)])
ok=poly([(1490,1130),(1700,1130),(1740,1300),(1440,1400)])
bay|=inl|poly([(1481,1146),(1515,1146),(1520,1195),(1470,1192),(1462,1180),(1478,1168)]); bay=N.binary_fill_holes(bay)&~False
isl=poly([(1000,1370),(1160,1370),(1160,1530),(1000,1530)]); land_i=isl&(G<62)&(R<48)&(S[...,2]<60); land_i=N.binary_opening(land_i,iterations=2); l2,_=N.label(land_i); k=np.bincount(l2[l2>0]).argmax(); island=N.binary_fill_holes(N.binary_dilation(l2==k,iterations=1)); bay&=~island
bay=N.gaussian_filter(bay.astype(float),1.5)>.5; l3,_=N.label(~bay); sz=np.bincount(l3.ravel()); bay|=(sz[l3]<60)&(l3>0)
di=N.distance_transform_edt(bay)*M; do=N.distance_transform_edt(~bay)*M
# depth: 220 m south of the island, 120 m inlets, shallow mouth
ocean=px<560+np.clip((py-1560),0,400)*.9
mx=np.interp(px,[520,600,680,820,1000,1200,1420,1560,1700],[14,11,35,110,175,215,190,130,100]); mx=np.where((px<700)&(py>1600)&False,12,mx)
dep=mx*(1-np.exp(-di*(.55*np.ones_like(mx))/mx)); dep=np.where(ocean,np.minimum(4+di*.02,60),dep); dep=N.gaussian_filter(dep,2.5)
Dd=D.copy(); 
# land close to the bay: remove survey steps, rise naturally
bad=(do>0)&(do<160)&((N.maximum_filter(D,9)-N.minimum_filter(D,9))>60)&(px<1620)&False
land=np.maximum(Dd,1.2+np.minimum(do*.04,6))
# artefact walls: on the south shore the DEM steps inside the water mask edge
g=N.gaussian_filter(np.where(bay,0,land),1.2); 
h=np.where(bay,-np.maximum(dep,1.5),land)
near=(~bay)&(do<70); h=np.where(near,np.minimum(h,1.5+do*1.15),h)
# ice front of the glaciers in 1958
hm=N.median_filter(h,5); h=np.where(bay,h,np.where(np.abs(h-hm)>4,hm,h)); hs=N.gaussian_filter(h,1.2); k=np.clip(1-do/90,0,1); h=np.where(bay,h,np.maximum(h*(1-k)+hs*k,1.0))
h0=h.copy()
# slab on the north-east wall, 30.6 million m3
cx,cy=1672,1002; ang=np.radians(58); ax,ay=-np.sin(ang),np.cos(ang)  # down-slope direction (to SW)
ux=(px-cx)*M; uy=(py-cy)*M; gy,gx=np.gradient(N.gaussian_filter(h,6),M); 
i=(cy-Y0,cx-X0); v=np.array([-gx[i],-gy[i]]); v/=np.hypot(*v); print('downslope',v,'h',h[i]); a=ux*v[0]+uy*v[1]; b=-ux*v[1]+uy*v[0]
rn=N.gaussian_filter(np.random.default_rng(3).standard_normal(h.shape),5); rn/=rn.std()
q=(a/430)**2+(b/430)**2*(1+.0)+rn*.07; slab=np.sqrt(np.clip(1-q,0,1)); slab=np.where((h>120)&(h<930),slab,0); slab=N.gaussian_filter(slab,1.5); V=slab.sum()*M*M; slab*=30.6e6/V; print('slab max',slab.max(),'top',h[slab>20].max(),'bottom',h[slab>20].min())
np.savez('data/base.npz',h=h,slab=slab,bay=bay,island=island,di=di,do=do)
print('bay km2',bay[(px>600)].sum()*M*M/1e6)
def shade(D,m=M):
    gy,gx=np.gradient(D,m); n=np.dstack([-gx,-gy,np.ones_like(D)]);n/=np.linalg.norm(n,axis=2,keepdims=True); k=np.clip(n@(np.array([-.5,-.5,.7])),0,1); return np.dstack([k*200+30]*3)
c=shade(h+slab); c[bay]=np.dstack([20+0*h,90-h*-.2,200+h*.6])[bay]; c[slab>5]*=[1.2,.8,.6]
Image.fromarray(np.clip(c,0,255).astype('uint8')).save('ref/h1958.jpg')
