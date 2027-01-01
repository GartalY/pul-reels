import json,glob,os,sys
from PIL import Image,ImageDraw,ImageFont
F=ImageFont.truetype('/home/claude/pul-reels/3d/2026-12-31_goygol/fonts/ui.otf',22)
fs=sorted(sum([glob.glob(g) for g in sys.argv[2:]],[])); W=6
S=Image.new('RGB',(W*330,((len(fs)+W-1)//W)*250))
for k,f in enumerate(fs):
    im=Image.open(f); sz=im.size; im=im.convert('RGB'); im.thumbnail((325,225)); S.paste(im,(k%W*330,k//W*250)); ImageDraw.Draw(S).text((k%W*330+3,k//W*250+225),os.path.basename(f)[7:10]+f' {sz[0]}x{sz[1]}',font=F,fill='yellow')
S.save(sys.argv[1],quality=85)
