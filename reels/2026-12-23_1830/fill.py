import json, glob, os
tm = json.load(open('timing.json'))
IM = {os.path.basename(f)[:-4]: f for f in sorted(glob.glob('assets/P*.jpg'))}
OPT = {
 'P1': "{ z0: 1.0, z1: 1.1, dur: 7, fx: 0.5, fy: 0.5, grad: 0.6 }",
 'P2': "{ z0: 1.0, z1: 1.12, dur: 3.2, fx: 0.4, fx1: 0.97, fy: 0.5, fy1: 0.4, filt: 'brightness(1.3)' }",
 'P3': "{ z0: 1.0, z1: 1.1, dur: 4.8, fx: 0.5, fy: 0.5 }",
 'P4': "{ z0: 1.0, z1: 1.2, dur: 4.8, fx: 0.5, fy: 0.3, fy1: 0.22, filt: 'brightness(1.35)' }",
}
s = open('film.tpl.js').read().replace('__TIMING__', json.dumps(tm, ensure_ascii=False)).replace('__IMAGES__', json.dumps(IM))
for k, v in OPT.items(): s = s.replace(f'__{k}__', v)
open('film.js', 'w').write(s)
json.dump({'title': 'Superay — 2018-dən bəri ən yaxın tolunay', 'duration': tm['dur'], 'formats': ['9x16'], 'poster': 0.3}, open('film.json', 'w'), ensure_ascii=False)
d = tm['dur']; json.dump({"bpm": 120, "period": 0.5, "offset": 0.0, "beats": [i * 0.5 for i in range(int(d * 2) + 1)], "downbeats": [i * 2.0 for i in range(int(d / 2) + 1)], "duration": d}, open('beats.json', 'w'))
print(list(IM), d)
