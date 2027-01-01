import numpy as np, json
from skimage import measure
from scipy import ndimage as N
ar=np.fromfile('data/ar.bin','<f4').reshape(1000,1520); h=np.fromfile('data/h.bin','<f4').reshape(1000,1520); K=.0994
w=((ar<600)|(h<0)).astype(float); w=N.gaussian_filter(w,2.2)
best=[]
for c in measure.find_contours(w,.5):
    if len(c)>300: best.append(c); print(len(c),c[0],c[-1],c.min(0),c.max(0))
# north shore: from x px 1180 (abs) to the spur top
out=[]
for c in best:
    y,x=c[:,0]+840,c[:,1]+440
    k=(x>1130)&(x<1500)&(y>1020)&(y<1330)
    if k.sum()>200: out.append(np.c_[x[k],y[k]]); print('seg',k.sum(),x[k][0],y[k][0],x[k][-1],y[k][-1])
P=max(out,key=len); P=np.c_[N.gaussian_filter1d(P[:,0],3),N.gaussian_filter1d(P[:,1],3)][::3]
if P[0,0]>P[-1,0]: P=P[::-1]
H=N.map_coordinates(h,[P[:,1]-840,P[:,0]-440],order=1)
json.dump([[round((a-1480)*K,2),round(float(z)+.12,2),round((b-1110)*K,2)] for (a,b),z in zip(P,H)],open('data/trim.json','w')); print(len(P),H.max(),H[:5])
