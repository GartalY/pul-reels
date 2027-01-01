import numpy as np
from PIL import Image
I='/home/claude/pul-reels/fetch/img/3d0101_'
def join(z,X,Y):
    D=np.zeros((len(Y)*256,len(X)*256));S=np.zeros(D.shape+(3,),np.uint8)
    for i,x in enumerate(X):
        for j,y in enumerate(Y):
            a=np.array(Image.open(f'{I}dem{z}_{x}_{y}.png').convert('RGB')).astype(float)
            D[j*256:j*256+256,i*256:i*256+256]=a[...,0]*256+a[...,1]+a[...,2]/256-32768
            S[j*256:j*256+256,i*256:i*256+256]=np.array(Image.open(f'{I}sat{z}_{x}_{y}.jpg').convert('RGB'))
    return D,S
D,S=join(13,range(961,972),range(2434,2445)); np.save('data/dem.npy',D); Image.fromarray(S).save('data/sat.png')
D2,S2=join(10,range(119,123),range(302,307)); np.save('data/dem10.npy',D2); Image.fromarray(S2).save('data/sat10.png')
def shade(D,m):
    gy,gx=np.gradient(D,m); n=np.dstack([-gx,-gy,np.ones_like(D)]);n/=np.linalg.norm(n,axis=2,keepdims=True); k=np.clip(n@(np.array([-.5,-.5,.7])),0,1); c=np.dstack([k*200+30]*3); c[D<=1]=[40,90,150]; return c.astype('uint8')
Image.fromarray(np.hstack([shade(D,9.94),S])).resize((1900,950)).save('ref/map.jpg')
Image.fromarray(np.hstack([shade(D2,79.5),S2])).save('ref/map10.jpg')
print(D.min(),D.max(),D2.max())
