import json, os
tm = json.load(open('timing.json'))
IM = {k: f'assets/{k}.jpg' for k in ['ws1','ws2','ws3','wim04','ibi14','baku','rg13','sunscreen','us06','rg14','ao13','tat15','wim19','rg14b']}
IM = {k: v for k, v in IM.items() if os.path.exists(v)}
CROPS = {}
CROPS.update(json.load(open('tools/crops.json')) if os.path.exists('tools/crops.json') else {})
s = open('film.tpl.js').read().replace('__TIMING__', json.dumps(tm, ensure_ascii=False)).replace('__IMAGES__', json.dumps(IM)).replace('__CROPS__', json.dumps(CROPS))
open('film.js', 'w').write(s)
j = json.load(open('film.json')); j.update(duration=tm['dur'], poster=0.3, title='Şarapova: 5 işçidən 750 milyona', formats=['9x16'])
json.dump(j, open('film.json', 'w'), ensure_ascii=False)
print('images', list(IM))
