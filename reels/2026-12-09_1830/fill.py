import json, os
tm = json.load(open('timing.json'))
KEYS = ['agcay','modis2','ilisu_fizuli','ilisu_hamam','xazna','azal05','azal80','us_street','us_cars','bakusnow1','us_flame','us_pine']
IM = {k: f'assets/{k}.jpg' for k in KEYS if os.path.exists(f'assets/{k}.jpg')}
CROPS = json.load(open('tools/crops.json')); NAMES = json.load(open('tools/names.json'))
s = open('film.tpl.js').read().replace('__TIMING__', json.dumps(tm, ensure_ascii=False)).replace('__IMAGES__', json.dumps(IM)).replace('__CROPS__', json.dumps(CROPS)).replace('__NAMES__', json.dumps(NAMES, ensure_ascii=False))
open('film.js', 'w').write(s)
json.dump({'title': '55 santimetr qar', 'duration': tm['dur'], 'formats': ['9x16'], 'poster': 0.3}, open('film.json', 'w'), ensure_ascii=False)
print('missing', [k for k in KEYS if k not in IM])
