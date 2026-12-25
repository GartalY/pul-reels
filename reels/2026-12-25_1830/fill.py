import json, glob, os
tm = json.load(open('timing.json'))
IM = {os.path.basename(f)[:-4]: f for f in sorted(glob.glob('assets/P*.jpg'))}
s = open('film.tpl.js').read().replace('__TIMING__', json.dumps(tm, ensure_ascii=False)).replace('__IMAGES__', json.dumps(IM))
open('film.js', 'w').write(s)
json.dump({'title': 'Biləsuvar günəş stansiyası — 943 000 panel', 'duration': tm['dur'], 'formats': ['9x16'], 'poster': 0.3}, open('film.json', 'w'), ensure_ascii=False)
d = tm['dur']; json.dump({"bpm": 120, "period": 0.5, "offset": 0.0, "beats": [i * 0.5 for i in range(int(d * 2) + 1)], "downbeats": [i * 2.0 for i in range(int(d / 2) + 1)], "duration": d}, open('beats.json', 'w'))
print(list(IM), d)
