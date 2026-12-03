import json, os
tm = json.load(open('timing.json'))
KEYS = ['hook','park','fall','bust','horse','city','depth','mosaic','night','nizami','book','barda','end']
IM = {k: f'assets/{k}.jpg' for k in KEYS if os.path.exists(f'assets/{k}.jpg')}
CROPS = json.load(open('tools/crops.json'))
s = open('film.tpl.js').read().replace('__TIMING__', json.dumps(tm, ensure_ascii=False)).replace('__IMAGES__', json.dumps(IM)).replace('__CROPS__', json.dumps(CROPS))
open('film.js', 'w').write(s)
json.dump({'title': 'İskəndərin məzarı: 1 600 il itkin', 'duration': tm['dur'], 'formats': ['9x16'], 'poster': 0.3}, open('film.json', 'w'), ensure_ascii=False)
print('images', list(IM))
