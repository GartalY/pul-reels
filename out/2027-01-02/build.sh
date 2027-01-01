cd /home/claude/pul-reels; D=out/2027-01-02; R=$D/1_reel.mp4; S=${1:?scratch}
python3 $D/prep_photos.py && python3 factgen.py reel $D/p0_melikov.jpg $R "$(cat $D/1_reel_spec.json)"
ffprobe -v error -show_entries format=duration,size:stream=codec_name,width,height -of csv=p=0 $R
ffmpeg -hide_banner -nostats -i $R -af ebur128=peak=true -f null - 2>&1 | grep -E 'I:|Peak:' | tail -2
python3 -c "import zlib;print('seed',zlib.crc32(b'$R')%100000+2)"
ffmpeg -y -loglevel error -ss 0.2 -i $R -frames:v 1 -q:v 2 $D/thumb_yt.jpg
rm -rf $S/fr; mkdir -p $S/fr; python3 - <<P
import json,subprocess
from PIL import Image
c=json.load(open('$D/1_reel_spec.json'));t=3.0;ts=[0.2]
for b in c['beats']:
    L=max(2.2,.3*len(b.split())+.6);ts.append(t+L*.6);t+=L
ts.append(t+1.2);print('dur',t+1.6)
ims=[]
for i,x in enumerate(ts):
    subprocess.run(['ffmpeg','-y','-loglevel','error','-ss',str(x),'-i','$R','-frames:v','1',f'$S/fr/{i}.jpg']);ims.append(Image.open(f'$S/fr/{i}.jpg').resize((400,711)))
o=Image.new('RGB',(2000,711*2+10))
for i,m in enumerate(ims):o.paste(m,((i%5)*400,(i//5)*721))
o.save('$S/sheet.jpg')
P
