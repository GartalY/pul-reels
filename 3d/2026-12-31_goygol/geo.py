import numpy as np
from PIL import Image
I='/home/claude/pul-reels/fetch/img/3d1231_'
X=range(5147,5153);Y=range(3086,3094)
D=np.zeros((2048,1536));S=np.zeros((2048,1536,3),np.uint8)
for i,x in enumerate(X):
  for j,y in enumerate(Y):
    a=np.array(Image.open(f'{I}dem13_{x}_{y}.png').convert('RGB')).astype(float)
    D[j*256:j*256+256,i*256:i*256+256]=a[...,0]*256+a[...,1]+a[...,2]/256-32768
    S[j*256:j*256+256,i*256:i*256+256]=np.array(Image.open(f'{I}sat13_{x}_{y}.jpg').convert('RGB'))
np.save('data/dem.npy',D);Image.fromarray(S).save('data/sat.png')
