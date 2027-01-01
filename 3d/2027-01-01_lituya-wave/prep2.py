import numpy as np, json, os
from PIL import Image
from scipy import ndimage as N
import numba as nb
X0,X1,Y0,Y1=440,1960,840,1840; M=9.94; OX,OY=1480,1110; K=M/100
Z=np.load('data/base.npz'); h=Z['h'];slab=Z['slab'];bay=Z['bay'];di=Z['di'];do=Z['do']; H,W=h.shape
A=np.load('data/sim.npz'); T=A['T'];arr=A['arr'];z0=A['z0'];ma=A['ma']; F=np.load('data/sim_F.npy',mmap_mode='r');SL=np.load('data/sim_SL.npy',mmap_mode='r');UV=np.load('data/sim_UV.npy',mmap_mode='r'); hh,ww=z0.shape
py,px=np.mgrid[Y0:Y1,X0:X1].astype(float); D=np.load('data/dem.npy'); S=np.array(Image.open('data/sat.png')).astype(float); s=S[Y0:Y1,X0:X1]; R,G,B=[N.gaussian_filter(s[...,k],.8) for k in range(3)]
def noise(sig,seed): z=N.gaussian_filter(np.random.default_rng(seed).standard_normal((H,W)),sig,mode='wrap'); return z/z.std()
up=lambda a,o=1: N.zoom(a,2,order=o,mode='nearest',grid_mode=True)
# arrival of water (s) at 10 m, trimline
wet=(arr<1e8); wetS=N.gaussian_filter(up(wet.astype(float)),1.5)+noise(3,1)*.05>.5
idx=N.distance_transform_edt(~wet,return_distances=False,return_indices=True); ar=up(arr[idx[0],idx[1]]); ar=np.where(wetS,ar,9999); 
coast=px<800-(py-1400)*.35
slm=np.zeros((hh,ww))+1e9
for k in range(len(SL)):
    q=(SL[k]>1.)&(slm>1e8)&(z0>0); slm[q]=T[k]
sid=N.distance_transform_edt(~(slm<1e8),return_distances=False,return_indices=True); sm=np.where(N.gaussian_filter(up((slm<1e8).astype(float)),1)>.5,up(slm[sid[0],sid[1]]),9999)
# only what sticks above sea; heights with fine detail
lum=(R+G+B)/3
gy,gx=np.gradient(N.gaussian_filter(h,1.5),M); slope=np.hypot(gx,gy)
snow=np.clip((lum-120)/50,0,1)*(h>250)
green=(G>R*1.1)&(lum<95)
forest=np.clip((72-lum)/18,0,1)*(G>R*1.15)*np.clip((760-h)/140,0,1)*(h>1.5)*np.clip((1.75-slope)/.4,0,1)
spurz=np.exp(-(((px-1430)/75)**2+((py-1100)/90)**2)**2); forest=np.maximum(forest,spurz*(h>2)*np.clip((640-h)/80,0,1))       # 1958 forest stood on the spur
low=(do<900)&(h<160)&(px<1480); forest=np.maximum(forest,low*(lum<85)*.95*(h>1.5))
delta=(D[Y0:Y1,X0:X1]); glac=((py<1046)&(px>1330)&(px<1625)&(h<330)&(N.gaussian_filter(slope,3)<.42))|((px>1700)&(py>1180)&(h<400)&(slope<.45)&(py<1500)&(px<1960)); glac=N.gaussian_filter(N.binary_opening(glac,iterations=3).astype(float),2); forest*=(glac<.3); forest=N.gaussian_filter(forest,1.)
beach=np.clip(1-do/26,0,1)*(~bay)
rock=np.clip((slope-1.0)/.5,0,1)*(1-snow); rock=np.maximum(rock,np.clip((lum-70)/40,0,1)*(R>B*.95)*(1-snow)*(h>60)); rock*=(1-forest)
det=noise(1.2,5)*1.0+noise(3,6)*2.0; h2=h+np.where(bay,0,det*np.clip(do/60,0,1)*(.25+1.5*rock)); h2=np.where(bay,np.minimum(h2,-.5),np.maximum(h2,.8))
# today: gravel plain where the glaciers' rivers filled the inlets
im=(S[Y0:Y1,X0:X1]); realw=(B-R>32)&(G>60); fill=(bay)&(px>1420)&(~N.binary_closing(N.binary_opening(realw,iterations=2),iterations=6))&((py<1180)|(px>1620)); fill=N.binary_opening(fill,iterations=3); ff=np.clip(N.distance_transform_edt(fill)/6,0,1); hT=np.where(fill,mixv:=-.5+ff*np.clip((1170-py)*.05+3,1.5,9),h2)
o=lambda a,f:np.ascontiguousarray(a).astype('<f4').tofile('data/'+f)
o(h2/100,'h.bin');o(hT/100,'hT.bin');o(slab/100,'slab.bin');o(np.minimum(ar,9999),'ar.bin');o(np.minimum(sm,9999),'sm.bin')
rg=lambda *c:Image.fromarray((np.clip(np.dstack(c),0,1)*255).astype('uint8'))
rg(forest,rock,snow).save('data/mA.png'); rg(glac,beach,(fill*1.)).save('data/mB.png')
op=(forest<.2)&(~bay); w_=N.gaussian_filter(op.astype(float),10)+1e-4; fl=[np.where(op,c,N.gaussian_filter(np.where(op,c,0),10)/w_) for c in (R,G,B)]; Image.fromarray(np.clip(np.dstack(fl)*1.25,0,255).astype('uint8')).save('data/open.png')
# mid (40 m) and far (160 m) country
q=N.uniform_filter(D,4)[2::4,2::4]; qs=S.reshape(704,4,704,4,3).mean((1,3)); seaM=(qs[...,2]-qs[...,0]>38)&(q<15); q=np.where(seaM,-5,q); o(q/100,'mid.bin'); Image.fromarray(np.clip(qs*1.2,0,255).astype('uint8')).save('data/mid.png')
D2=np.load('data/dem10.npy'); S2=np.array(Image.open('data/sat10.png')).astype(float); D2=N.uniform_filter(D2,2)[1::2,1::2]; S2=S2[1::2,1::2]; D2=np.where((S2[...,2]-S2[...,0]>38)&(D2<30),-5,D2); print('far',D2.shape); o(D2/100,'far.bin'); Image.fromarray(np.clip(S2*1.15,0,255).astype('uint8')).save('data/far.png')
n13=lambda x,z:x/8.*256
meta=dict(W=W,H=H,x0=(X0-OX)*K,x1=(X1-OX)*K,z0=(Y0-OY)*K,z1=(Y1-OY)*K, mid=dict(n=704,x0=(-OX)*K,z0=(-OY)*K,st=4*K), far=dict(w=D2.shape[1],h=D2.shape[0],x0=((119*8-961)*256-OX)*K,z0=((302*8-2434)*256-OY)*K,st=16*K))
# trees
rr=np.random.default_rng(8); tr=[]
def scatter(x0,x1,y0,y1,sp,cond,sz):
    a,b=np.meshgrid(np.arange(x0,x1,sp),np.arange(y0,y1,sp)); a=(a+rr.uniform(-.48,.48,a.shape)*sp).ravel(); b=(b+rr.uniform(-.48,.48,b.shape)*sp).ravel(); k=(a>X0+1)&(a<X1-1)&(b>Y0+1)&(b<Y1-1); a=a[k];b=b[k]; i=(b-Y0).astype(int);j=(a-X0).astype(int); k=(rr.random(a.size)<forest[i,j]*1.1-.08)&cond[i,j]&(do[i,j]>10); a,b,i,j=a[k],b[k],i[k],j[k]
    hi=N.map_coordinates(h2,[b-Y0-.5,a-X0-.5],order=1); tall=np.clip((820-hi)/500,.45,1); edge=np.clip(do[i,j]/120,.6,1)
    tr.append(np.c_[(a-OX)*K,(hi)/100,(b-OY)*K,sz*tall*edge*(.62+.62*rr.random(a.size)**1.3),np.minimum(ar[i,j],sm[i,j]),rr.random(a.size)])
zA=((px>1330)&(px<1560)&(py>940)&(py<1250)); zB=(px<1000)&(do<420)&~zA; zC=(do<1000)&~zA&~zB; zD=~(zA|zB|zC)&(do<3600)
scatter(X0,X1,Y0,Y1,1.15,zA,.34); scatter(X0,X1,Y0,Y1,1.45,zB,.34); scatter(X0,X1,Y0,Y1,1.75,zC,.36); scatter(X0,X1,Y0,Y1,3.3,zD,.48)
t=np.vstack(tr); print('trees',[len(a) for a in tr]); o(t,'trees.bin'); meta['trees']=len(t)
# ---- water frames: eta, foam, u, v (half floats)
cy0,cy1=40,500; meta['sim']=dict(x0=(X0-OX)*K,z0=(Y0+2*cy0-OY)*K,w=ww,h=cy1-cy0,st=2*K,dt=.5,n=len(T)); reg=dict(x0=540,x1=700,y0=10,y1=190); meta['sl']=dict(x0=(X0+2*reg['x0']-OX)*K,z0=(Y0+2*reg['y0']-OY)*K,w=reg['x1']-reg['x0'],h=reg['y1']-reg['y0'],st=2*K,n=len(SL))
os.makedirs('data/w',exist_ok=True); foam=np.zeros((hh,ww)); jj,ii=np.mgrid[0:hh,0:ww].astype(float); z20=z0
sub=np.stack([up(z0)]);
emit=[]; prev=None; redf=1-.28*N.gaussian_filter(((np.arange(ww)[None]*2+X0<900)*np.ones((hh,1))).astype(float),20)
for k in range(len(T)):
    hw=F[k].astype(float); sl=SL[min(k,len(SL)-1)].astype(float); u,v=UV[k].astype(float); w_=hw>.35; eta=np.where(w_,hw+z0+sl,np.nan); land=z0>0
    e=np.where(w_&~land,eta*redf,eta); sp=np.hypot(u,v)
    e0=np.where(w_,np.nan_to_num(e),0); wg=N.gaussian_filter(w_.astype(float),.7); es=np.where(wg>.02,N.gaussian_filter(e0,.7)/np.maximum(wg,.02),0); e=np.where(w_,np.where(land,np.maximum(e,es),es),np.nan)
    g1,g2=np.gradient(np.where(w_,np.nan_to_num(e),z0),19.88); st=np.hypot(g1,g2)
    src=np.clip((st-.16)/.25,0,1)*w_*(~land)*np.clip(sp/5,0,1)+np.clip((sp-5)/10,0,1)*w_*land*np.clip(1.3-hw/60,0,1)+np.clip((sl-3)/10,0,1)*w_*np.clip(sp/6,0,1)
    # breaking front
    if prev is not None:
        rise=np.where(w_,np.nan_to_num(e)-prev,0)/.5; src=np.maximum(src,np.clip((rise-4.5)/7,0,1)*w_)
    prev=np.where(w_,np.nan_to_num(e),0)
    dt=.5/19.88; foam=N.map_coordinates(foam,[jj-v*dt,ii-u*dt],order=1,mode='nearest')*np.exp(-.5/32); foam=np.maximum(foam,np.clip(src,0,1))*w_
    # front line thickness so the sheet reads as white water
    fr=w_&(N.minimum_filter(w_.astype(int),5)==0)&(z0>1.5)
    nb_=np.where(wg>.004,N.gaussian_filter(e0,1.0)/np.maximum(N.gaussian_filter(w_.astype(float),1.0),.004),-99); ext=np.where(w_,np.nan_to_num(e),np.where(wg>.004,np.minimum(nb_,z0-.6),z0-4.)); ext=np.where(w_&land,ext+np.minimum(hw*.6,9)*np.clip(sp/6,.15,1),ext)
    a=np.stack([ext/100,foam,u/50,v/50],-1)[cy0:cy1].astype('<f2'); a.tofile(f'data/w/{k:03d}.bin')
    if k<len(SL): r=reg; np.stack([sl/100,np.minimum(1,N.gaussian_filter(sl,1)/8)],-1)[r['y0']:r['y1'],r['x0']:r['x1']].astype('<f2').tofile(f'data/w/s{k:03d}.bin')
    # spray seeds: climbing front or plunge
    if k%1==0 and T[k]<262:
        c=(w_&(sp>17)&(foam>.55)&(hw>1.0)&(fr|(st>.42))); J,I=np.where(c)
        if len(J):
            n=min(len(J),60 if T[k]<75 else 26); p=rr.choice(len(J),n,replace=False); J,I=J[p],I[p]
            for a_,b_ in zip(J,I): emit.append([T[k]+rr.random()*.5,(X0+2*b_+1-OX)*K+rr.normal()*.08,float(np.nan_to_num(e[a_,b_]))/100,(Y0+2*a_+1-OY)*K+rr.normal()*.08,u[a_,b_]/100,v[a_,b_]/100,min(1.,sp[a_,b_]/45),rr.random()])
o(np.array(emit),'spray.bin'); meta['spray']=len(emit); print('spray',len(emit))
# slide dust seeds
du=[]
for k in range(0,len(SL)):
    sl=SL[k].astype(float); c=(sl>2)&(z0>5); J,I=np.where(c); 
    if len(J) and T[k]<30:
        # moving front
        pv=SL[max(k-2,0)].astype(float); m=(np.abs(sl-pv)>1.5)&c; J,I=np.where(m)
        if len(J):
            p=rr.choice(len(J),min(14,len(J)),replace=False)
            for a_,b_ in zip(J[p],I[p]): du.append([T[k]+rr.random()*.5,(X0+2*b_+1-OX)*K,(z0[a_,b_]+sl[a_,b_])/100,(Y0+2*a_+1-OY)*K,-.25,.08,.6,rr.random()])
o(np.array(du),'dust.bin'); meta['dust']=len(du); print('dust',len(du))
json.dump(meta,open('data/meta.json','w')); print(meta)
Image.fromarray(np.hstack([(np.dstack([forest,rock,snow])*255).astype('uint8'),(np.dstack([glac,wetS*1.,fill*1.])*255).astype('uint8')])).resize((2000,658)).save('ref/mask.jpg')
