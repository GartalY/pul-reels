import cv2,numpy as np,glob,sys
for s in sys.argv[1:]:
    p=None;o=[]
    for f in sorted(glob.glob(f'work/{s}_??.mp4')) if '/' in s else [s]:
        c=cv2.VideoCapture(f)
        while 1:
            ok,x=c.read()
            if not ok:break
            g=cv2.resize(x,(480,270),interpolation=cv2.INTER_AREA).astype(np.float32).mean(2)
            if p is not None:o.append(np.abs(g-p).mean())
            p=g
    o=np.array(o);m=np.array([np.median(o[max(0,i-5):i+6]) for i in range(len(o))]);r=o/(m+.15); print(s,len(o),o.max().round(1),[(int(i),float(round(r[i],2))) for i in np.where(r>1.5)[0]][:12])
