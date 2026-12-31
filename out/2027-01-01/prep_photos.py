"""Pictures for the 1 Jan 2027 13:00 Shell + Baku oil reel (static, factgen)."""
import sys; sys.path.insert(0,'/home/claude/pul-reels')
from factgen import *
from PIL import ImageEnhance
O='out/2027-01-01/'; G='fetch/img/0101_'; W,H=1080,1920
def full(im,o,cx,cy=.5,zoom=1.0): cover(im,W,H,zoom,cx,cy).save(O+o,quality=93)
suez=load(G+'1_suez.jpg'); suez=suez.crop((130,130,suez.width-130,suez.height-230))
bala=load(G+'1_balakhani.png')
full(bala,'p0_oil.jpg',.40)
full(load(G+'samuel_orpen.jpg'),'p1_samuel.jpg',.52)
full(load(G+'samuel_stereo.jpg'),'p2_samuel_photo.jpg',.4,.3)
bk=load(G+'1_baku1903.jpg'); bk=bk.crop((80,80,1420,885)); full(bk,'p3_baku1903.jpg',.62)
full(suez,'p4_suez.jpg',.72)
sh=load(G+'1_pecten.jpg'); full(sh,'p5_shell.jpg',.25); full(sh,'p6_shell2.jpg',.95)
