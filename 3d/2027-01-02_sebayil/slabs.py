# the real Bayıl stones: rectified photo + height map + outline, 4 slabs side by side in one atlas
import numpy as np, json
from PIL import Image
from scipy import ndimage as N
from skimage.transform import ProjectiveTransform, warp
I='/home/claude/pul-reels/fetch/img/'; r=np.array(Image.open(I+'3d0102_relics.jpg').convert('RGB'))/255.; k=r.shape[1]/1400
b=np.array(Image.open(I+'2026-11-10_1_bayil_stones2.jpg').convert('RGB'))/255.
W,H=512,896
def rect(im,q):
    t=ProjectiveTransform(); t.estimate(np.array([[0,0],[W,0],[W,H],[0,H]]),np.array(q,float)); return warp(im,t,output_shape=(H,W),order=3,mode='edge')
Q=[(r,[[52*k,168*k],[512*k,168*k],[503*k,866*k],[58*k,868*k]]),(r,[[509*k,68*k],[890*k,72*k],[900*k,870*k],[514*k,868*k]]),(r,[[893*k,64*k],[1258*k,64*k],[1286*k,872*k],[905*k,874*k]]),(b,[[185,128],[1136,138],[1146,1950],[104,1910]])]
A=[];Hh=[]
from skimage.draw import polygon2mask
# outline of the bull slab in photo px (1400 wide)
bull=np.array([[222,172],[330,172],[345,182],[400,178],[440,182],[508,206],[512,330],[508,560],[503,866],[62,866],[62,810],[90,735],[92,685],[118,620],[130,520],[116,385],[135,270],[165,215],[190,195]],float)
for n,(im,q) in enumerate(Q):
    a=rect(im,q); m=np.ones((H,W))
    if n==0:
        mk=polygon2mask(im.shape[:2],(bull*k)[:,::-1]).astype(float); m=rect(np.repeat(mk[...,None],3,2),q)[...,0]; m=(N.gaussian_filter(m,2)>.5).astype(float)
    if n==3:
        ref=A[1]; a=np.stack([np.interp(a[...,c],np.quantile(a[...,c],np.linspace(0,1,64)),np.quantile(ref[...,c],np.linspace(0,1,64))) for c in range(3)],2); g0=a.mean(2,keepdims=True); rr=ref.reshape(-1,3).mean(0); a=g0*(rr/rr.mean())*.65+a*.35
    L=a.mean(2); bg=N.gaussian_filter(L,70); hp=N.gaussian_filter(L,4)-bg; h=np.clip(.5+hp*4.2,0,1); h=N.gaussian_filter(N.median_filter(h,9),3); e=np.minimum.reduce([np.arange(W)[None]*np.ones((H,1)),(W-1-np.arange(W))[None]*np.ones((H,1)),np.arange(H)[:,None]*np.ones((1,W)),(H-1-np.arange(H))[:,None]*np.ones((1,W))])
    m*= (e>5); m=(N.gaussian_filter(m,3)>.5)*1.
    # lift the baked shadows a little so the stone can be lit again
    g=N.gaussian_filter(L,2)[...,None]; a=np.clip(a*(.52/np.maximum(g,.16))**.35,0,1); A.append(a); Hh.append(np.dstack([h,m,h]))
at=np.concatenate(A,1); hh=np.concatenate(Hh,1); Image.fromarray((at*255).astype(np.uint8)).save('data/slab.jpg',quality=92); Image.fromarray((hh*255).astype(np.uint8)).save('data/slabh.png')
Image.fromarray(np.concatenate([(at*255).astype(np.uint8),(hh*255).astype(np.uint8)],0)).resize((1024,896)).save('slab_check.jpg')
