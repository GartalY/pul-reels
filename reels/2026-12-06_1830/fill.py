import json, os
t=open('film.tpl.js').read()
KEYS=['hook','trophy','belfast','team1','team2','match','fra','esp','stadium','pano','turn','clock','end']
imgs={k:f"assets/{k}.jpg" for k in KEYS if os.path.exists(f"assets/{k}.jpg")}
t=t.replace('__TIMING__',open('timing.json').read()).replace('__CROPS__',open('tools/crops.json').read()).replace('__IMAGES__',json.dumps(imgs))
open('film.js','w').write(t)
print('missing',[k for k in KEYS if k not in imgs])
