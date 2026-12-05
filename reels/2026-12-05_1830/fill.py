import json, os
t=open('film.tpl.js').read()
KEYS=['hook','xiamen','unesco','unesco2','azpax','trtray','bakupax','quba2','pist','athens','grbakl','novruz','lavash','dolma','tea','sweets','grfest']
imgs={k:f"assets/{k}.jpg" for k in KEYS if os.path.exists(f"assets/{k}.jpg")}
t=t.replace('__TIMING__',open('timing.json').read()).replace('__CROPS__',open('tools/crops.json').read()).replace('__IMAGES__',json.dumps(imgs))
open('film.js','w').write(t)
tm=json.load(open('timing.json'));j=json.load(open('film.json'));j.update(title='Paxlava UNESCO-da: 50 qat',duration=tm['dur'],poster=0.3);json.dump(j,open('film.json','w'),ensure_ascii=False)
b=json.load(open('beats.json'));n=int(tm['dur']/0.5)+1;b['beats']=[i*0.5 for i in range(n)];json.dump(b,open('beats.json','w'))
print('missing',[k for k in KEYS if k not in imgs])
