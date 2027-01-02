# three label-checked map stills (1920x1080): country, Daşlı ada - Bakı, Lökbatan - Qobustan - Kumani. film uses the same projection.
import cv2,math,numpy as np
from PIL import Image,ImageDraw,ImageFont
F=lambda s,b=True: ImageFont.truetype('/usr/share/fonts/opentype/inter/Inter-%s.otf'%('Bold' if b else 'Medium'),s)
M={'map8':(8,158,94),'map10':(10,650,384)}
PL=dict(Baku=(49.867,40.409),Lokbatan=(49.709,40.304),Dasgil=(49.403,39.995),Kumani=(49.58986,39.56667),Dasli=(49.7119,39.6203))
def shot(name,c,wdeg,pts,out,line=None,title=None):
    z,x0,y0=M[name]; n=2**z*256*2; mer=lambda lo,la:((lo+180)/360*n-x0*512,(1-math.asinh(math.tan(math.radians(la)))/math.pi)/2*n-y0*512)
    im=cv2.imread(f'work/{name}.png'); cx,cy=mer(*c); w=wdeg/360*n; s=w/1920; A=np.array([[s,0,cx-w/2],[0,s,cy-s*540]]); o=cv2.warpAffine(im,A,(1920,1080),flags=cv2.INTER_CUBIC|cv2.WARP_INVERSE_MAP,borderMode=cv2.BORDER_REPLICATE)
    I=Image.fromarray(o[...,::-1]); d=ImageDraw.Draw(I); P=lambda q:tuple((a-b)/s+e for a,b,e in zip(mer(*q),(cx,cy),(960,540)))
    if line: a,b=P(PL[line[0]]),P(PL[line[1]]); d.line((a,b),fill=(255,197,51),width=5); m=((a[0]+b[0])/2+26,(a[1]+b[1])/2-20); d.text(m,line[2],font=F(54),fill=(255,197,51),stroke_width=3,stroke_fill=(5,12,24))
    for k,t,dx,dy in pts: x,y=P(PL[k]); d.ellipse((x-13,y-13,x+13,y+13),fill=(255,197,51),outline=(5,12,24),width=4); d.text((x+dx,y+dy),t,font=F(46),fill='white',stroke_width=3,stroke_fill=(5,12,24))
    I.save(out,quality=92)
shot('map8',(47.55,40.15),8.9,[('Baku','Bakı',24,-30)],'work/m_country.jpg')
shot('map10',(49.64,40.005),2.25,[('Baku','Bakı',26,-40),('Dasli','Daşlı ada',26,-28)],'work/m_dasli.jpg',('Baku','Dasli','70 km-dən çox'))
shot('map10',(49.64,39.99),2.25,[('Baku','Bakı',26,-40),('Lokbatan','Lökbatan',-250,-28),('Dasgil','Qobustan (Daşgil)',26,-50),('Kumani','Kumani',26,-28)],'work/m_coast.jpg')
