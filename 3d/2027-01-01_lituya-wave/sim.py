# two-layer run: granular slide on the real slope -> shallow-water wave in the real bay (20 m cells)
import numpy as np, numba as nb, sys, time, json
from scipy import ndimage as N
Z=np.load('data/base.npz'); ds=lambda a:a.reshape(a.shape[0]//2,2,a.shape[1]//2,2).mean((1,3)).astype(np.float64)
z0=ds(Z['h']); slab=ds(Z['slab']); dx=19.88; g=9.81
drag=float(sys.argv[1]) if len(sys.argv)>1 else .06; phi=float(sys.argv[2]) if len(sys.argv)>2 else 13.; out=len(sys.argv)>3
H,W=z0.shape; import os; WD=float(os.environ.get("WD",.055))
@nb.njit(parallel=True,fastmath=True,cache=True)
def step(h,u,v,z,dt,dx,man,cou,h2,U2,V2):
    g=9.81; H,W=h.shape; e=1e-3
    Fh=np.zeros((H,W+1));Fu=np.zeros((H,W+1));Fv=np.zeros((H,W+1));Pl=np.zeros((H,W+1));Pr=np.zeros((H,W+1))
    Gh=np.zeros((H+1,W));Gu=np.zeros((H+1,W));Gv=np.zeros((H+1,W));Ql=np.zeros((H+1,W));Qr=np.zeros((H+1,W))
    for j in nb.prange(H):
        for i in range(1,W):
            a=h[j,i-1];b=h[j,i]
            if a<e and b<e: continue
            zl=z[j,i-1];zr=z[j,i];zm=max(zl,zr); hl=max(0.,a+zl-zm);hr=max(0.,b+zr-zm); ul=u[j,i-1];ur=u[j,i];cl=np.sqrt(g*hl);cr=np.sqrt(g*hr)
            sl=min(0.,min(ul-cl,ur-cr));sr=max(0.,max(ul+cl,ur+cr)); Pl[j,i]=.5*g*(a*a-hl*hl);Pr[j,i]=.5*g*(b*b-hr*hr)
            if sr-sl<1e-9: continue
            f1=hl*ul;f2=hr*ur; Fh[j,i]=(sr*f1-sl*f2+sl*sr*(hr-hl))/(sr-sl); Fu[j,i]=(sr*(f1*ul+.5*g*hl*hl)-sl*(f2*ur+.5*g*hr*hr)+sl*sr*(f2-f1))/(sr-sl); Fv[j,i]=Fh[j,i]*(v[j,i-1] if Fh[j,i]>0 else v[j,i])
    for j in nb.prange(1,H):
        for i in range(W):
            a=h[j-1,i];b=h[j,i]
            if a<e and b<e: continue
            zl=z[j-1,i];zr=z[j,i];zm=max(zl,zr); hl=max(0.,a+zl-zm);hr=max(0.,b+zr-zm); ul=v[j-1,i];ur=v[j,i];cl=np.sqrt(g*hl);cr=np.sqrt(g*hr)
            sl=min(0.,min(ul-cl,ur-cr));sr=max(0.,max(ul+cl,ur+cr)); Ql[j,i]=.5*g*(a*a-hl*hl);Qr[j,i]=.5*g*(b*b-hr*hr)
            if sr-sl<1e-9: continue
            f1=hl*ul;f2=hr*ur; Gh[j,i]=(sr*f1-sl*f2+sl*sr*(hr-hl))/(sr-sl); Gv[j,i]=(sr*(f1*ul+.5*g*hl*hl)-sl*(f2*ur+.5*g*hr*hr)+sl*sr*(f2-f1))/(sr-sl); Gu[j,i]=Gh[j,i]*(u[j-1,i] if Gh[j,i]>0 else u[j,i])
    k=dt/dx
    for j in nb.prange(1,H-1):
        for i in range(1,W-1):
            a=h[j,i]; n=a-k*(Fh[j,i+1]-Fh[j,i]+Gh[j+1,i]-Gh[j,i]); qx=a*u[j,i]-k*(Fu[j,i+1]+Pl[j,i+1]-Fu[j,i]-Pr[j,i]+Gu[j+1,i]-Gu[j,i]); qy=a*v[j,i]-k*(Gv[j+1,i]+Ql[j+1,i]-Gv[j,i]-Qr[j,i]+Fv[j,i+1]-Fv[j,i])
            if n<e: h2[j,i]=max(n,0.);U2[j,i]=0;V2[j,i]=0;continue
            x=qx/n;y=qy/n; s=np.sqrt(x*x+y*y)
            if s>95.: x*=95/s;y*=95/s;s=95.
            if man>0: f=1/(1+dt*g*man*man*s/max(n,.3)**1.3333); x*=f;y*=f
            if cou>0 and s>0:
                f=max(0.,1-dt*g*cou/s); x*=f;y*=f
            h2[j,i]=n;U2[j,i]=x;V2[j,i]=y
    h2[0]=h2[1];h2[-1]=h2[-2];h2[:,0]=h2[:,1];h2[:,-1]=h2[:,-2];U2[:,0]=U2[:,1];V2[-1]=V2[-2]
@nb.njit(fastmath=True,cache=True)
def vmax(h,u,v):
    q=1.
    for j in range(h.shape[0]):
        for i in range(h.shape[1]):
            if h[j,i]>.01:
                c=np.sqrt(9.81*h[j,i])+max(abs(u[j,i]),abs(v[j,i]))
                if c>q: q=c
    return q
s=slab.copy();su=s*0;sv=s*0;s2=s*0;a2=s*0;b2=s*0
h=np.maximum(0,-z0);h[z0>0]=0;u=h*0;v=h*0;h2=h*0;u2=h*0;v2=h*0
ma=z0*0-99; t=0;nxt=0; F=[];SL=[];UV=[];T=[]; arr=np.full(z0.shape,1e9); hmax=h*0; TE=270 if out else 75; t0=time.time(); spur=(slice((1040-840)//2,(1175-840)//2),slice((1380-440)//2,(1485-440)//2)); man=.022
Pi=[((680-440)//2,(1640-840)//2),((800-440)//2,(1600-840)//2)]
while t<TE:
    if t>=nxt-1e-9:
        F.append(h.astype(np.float16));UV.append(np.stack([u,v]).astype(np.float16));T.append(t); (SL.append(s.astype(np.float16)) if t<62 else 0); nxt+=.5
    dt=min(.42*dx/max(vmax(h,u,v),vmax(s,su,sv) if t<60 else 1),.2,max(nxt-t,1e-3))
    if t<60:
        so=s.copy(); wet=np.minimum(1,h/30); step(s,su,sv,z0,dt,dx,0.,np.tan(np.radians(phi)),s2,a2,b2); s,s2=s2,s;su,a2=a2,su;sv,b2=b2,sv
        f=1/(1+dt*wet*WD); su*=f;sv*=f
        # slide pushes the water: displacement through the bed + drag at the front
        m=(s>.5)&(h>.2); k=np.clip(dt*drag*np.minimum(s,60)/10,0,.5); u=np.where(m,u+(su-u)*k,u); v=np.where(m,v+(sv-v)*k,v)
    z=z0+s; step(h,u,v,z,dt,dx,man,0.,h2,u2,v2); h,h2=h2,h;u,u2=u2,u;v,v2=v2,v; t+=dt
    w=h>.4; eta=np.where(w,h+z,-99); ma=np.maximum(ma,eta); hmax=np.maximum(hmax,np.where(z0>0,h,0)); q=w&(z0>.5)&(arr>1e8)&(h>.8); arr[q]=t
r=np.where(z0>0,ma,-99); print('drag',drag,'phi',phi,'runup spur',r[spur].max(),'time of max',round(time.time()-t0),'s; slide front speed')
if out:
    [np.save('data/sim_'+n+'.npy',np.stack(a)) for n,a in (('F',F),('SL',SL),('UV',UV))]; np.savez('data/sim.npz',T=np.array(T),arr=arr,ma=ma,z0=z0,hmax=hmax)
    for k in range(0,len(T),20):
        e=np.where(F[k]>.4,F[k]+z0+(SL[min(k,len(SL)-1)]),np.nan); sp=np.nanmax(e[spur]) if np.isfinite(e[spur]).any() else 0
        print(T[k],'spur',round(float(sp)),'max',round(float(np.nanmax(np.where(z0<0,e,np.nan)))),'boats',[round(float(e[y,x]),1) for x,y in Pi])
