import json, os
tm = json.load(open('timing.json'))
IM = {k: f'assets/{k}.jpg' for k in ['bulvar', 'orbit', 'shrink', 'sat', 'surf', 'modis', 'sunset', 'volga', 'shore', 'endbg', 'esa']}
IM = {k: v for k, v in IM.items() if os.path.exists(v)}
CROPS = {
  'bulvar': {'crop': [1150, 0, 720, 1280]}, 'orbit': {'crop': [300, 0, 1375, 2444]}, 'shrink': {'crop': [540, 0, 845, 1502]},
  'sat': {'crop': [500, 0, 1015, 1804]}, 'surf': {'crop': [700, 0, 720, 1280]}, 'modis': {'crop': [900, 0, 1224, 2177]},
  'sunset': {'crop': [0, 300, 1920, 3413]}, 'volga': {'crop': [480, 0, 703, 1250]}, 'shore': {'crop': [60, 0, 1440, 2560]}, 'esa': {'crop': [0, 200, 1660, 2952 - 200]}, 'endbg': {'crop': [150, 0, 1620, 2879]},
}
CROPS.update(json.load(open('tools/crops.json')) if os.path.exists('tools/crops.json') else {})
s = open('film.tpl.js').read().replace('__TIMING__', json.dumps(tm, ensure_ascii=False)).replace('__IMAGES__', json.dumps(IM)).replace('__CROPS__', json.dumps(CROPS))
open('film.js', 'w').write(s)
j = json.load(open('film.json')); j.update(duration=tm['dur'], poster=0.3, title='Xəzər 30 ildə 2,5 metr endi', formats=['9x16'])
json.dump(j, open('film.json', 'w'), ensure_ascii=False)
print('images', list(IM))
