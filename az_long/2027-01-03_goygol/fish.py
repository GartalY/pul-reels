# real river trout (photo az0103_80, CC0) cut out along its outline -> data/fish.png
import cv2,numpy as np
im=cv2.imread('/home/claude/fq/fetch/img/az0103_80.jpg'); S=2
P=[(76,374),(84,358),(100,340),(125,322),(150,308),(180,294),(215,276),(260,258),(320,244),(390,235),(460,229),(530,225),(560,218),(600,200),(640,187),(656,184),(664,196),(680,214),(694,236),(740,243),(800,251),(866,262),(892,252),(916,247),(934,254),(936,268),(960,280),(1000,291),(1040,294),(1080,290),(1130,283),(1178,279),(1196,284),(1188,305),(1170,336),(1158,372),(1152,410),(1148,446),(1138,480),(1110,464),(1080,438),(1045,412),(1010,393),(975,381),(945,380),(915,386),(925,398),(938,414),(941,438),(925,443),(895,436),(862,424),(826,408),(790,413),(744,416),(735,426),(700,426),(660,420),(630,422),(580,432),(520,442),(450,448),(380,450),(300,444),(250,436),(210,432),(165,436),(130,434),(95,424),(72,410),(78,401),(95,397),(88,386)]
p=np.array(P,float)*S; n=len(p)
# light smoothing of the outline
q=[]
for i in range(n):
    a,b,c,d=p[i-1],p[i],p[(i+1)%n],p[(i+2)%n]
    for t in np.linspace(0,1,8,endpoint=False): q.append(.5*((2*b)+(-a+c)*t+(2*a-5*b+4*c-d)*t*t+(-a+3*b-3*c+d)*t**3))
m=np.zeros(im.shape[:2],np.uint8); cv2.fillPoly(m,[np.array(q).round().astype(np.int32)],255); m=cv2.erode(m,np.ones((5,5),np.uint8)); m=cv2.GaussianBlur(m,(0,0),2.2)
x0,x1,y0,y1=130,2410,350,980; o=np.dstack([im,m])[y0:y1,x0:x1]; o=cv2.resize(o,None,fx=.5,fy=.5,interpolation=cv2.INTER_AREA); cv2.imwrite('data/fish.png',o); print(o.shape)
bg=np.full(o.shape[:2]+(3,),(190,170,40),np.uint8); a=o[...,3:]/255.; cv2.imwrite('work/f1.jpg',(o[...,:3]*a+bg*(1-a)).astype(np.uint8))
