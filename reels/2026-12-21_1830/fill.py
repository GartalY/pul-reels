import json, glob, os
tm = json.load(open('timing.json'))
IM = {os.path.basename(f)[:-4]: f for f in sorted(glob.glob('assets/*.jpg'))}
s = open('film.tpl.js').read().replace('__TIMING__', json.dumps(tm, ensure_ascii=False)).replace('__IMAGES__', json.dumps(IM)).replace('__LAKES__', open('assets/lakes.json').read())
open('film.js', 'w').write(s)
json.dump({'title': 'Van zəlzələsi — 7 yoxsa 5,7', 'duration': tm['dur'], 'formats': ['9x16'], 'poster': 0.3}, open('film.json', 'w'), ensure_ascii=False)
print(list(IM))
