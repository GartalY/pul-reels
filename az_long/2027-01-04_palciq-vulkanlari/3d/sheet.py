import sys,glob
from PIL import Image
out,cols,*f=sys.argv[1:]; cols=int(cols); I=[Image.open(x).convert('RGB') for p in f for x in sorted(glob.glob(p))]; w=1920//cols; h=w*9//16
S=Image.new('RGB',(w*cols,h*((len(I)+cols-1)//cols)))
for i,m in enumerate(I): S.paste(m.resize((w,h)),((i%cols)*w,(i//cols)*h))
S.save(out,quality=88)
