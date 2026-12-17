import json, os
os.chdir('/home/claude/reels/scott')
T = json.load(open('timing.json'))
W = lambda w, n=0: [x for l in T['lines'] for x in l['words'] if x['w'] == w][n]['t']
L = {l['id']: l for l in T['lines']}
CR = json.load(open('credits.json'))   # key -> [name, credit]
SPEC = json.load(open('spec.json'))     # list of [key, anchor, fx, fy, z0, z1, dark, fit]
def at(a):
    if isinstance(a, (int, float)): return a
    w, n, off = a; return (L[w]['t0'] if w in L else W(w, n)) + off
EC = L['l6']['t0'] - 0.25
spec = [(k, at(a), fx, fy, [z0, z1], d, f, 0) for k, a, fx, fy, z0, z1, d, f in SPEC]
P = {k[0]: {'src': f'img/{k[0]}.jpg', 'name': CR[k[0]][0], 'credit': CR[k[0]][1]} for k in spec if k[0] != 'bars'}
P['bars'] = {'name': '', 'credit': ''}
S = [dict(k=k, t0=round(t0, 3), t1=round(spec[i + 1][1] if i + 1 < len(spec) else EC, 3), z=z, fx=fx, fy=fy, dark=d, fit=f, tint=tn) for i, (k, t0, fx, fy, z, d, f, tn) in enumerate(spec)]
ST = [dict(at=None, big='$1 BILLION', size=260, cap='MACKENZIE SCOTT \u00b7 TO FIGHT HUNGER'),
      dict(at=W('fight') - .05, big='FEEDING AMERICA', white=True, size=150, cap='THE US FOOD-BANK NETWORK'),
      dict(at=L['l2']['t0'] - .02, big='BIGGEST GIFT', size=170, cap='HER LARGEST PUBLICLY DISCLOSED'),
      dict(at=W('ever.') - .02, big='A RECORD', white=True, size=200, cap="FEEDING AMERICA'S LARGEST EVER"),
      dict(at=W('250') - .1, big='250+', size=300, cap='FOOD BANKS ACROSS THE US'),
      dict(at=W('no') - .05, big='NO STRINGS', size=200, cap='UNRESTRICTED \u00b7 + $75M MORE'),
      dict(at=L['l4']['t0'] - .02, big='NEW YORK', white=True, size=200, cap='CITY HARVEST GETS $8.5M'),
      dict(at=W('visits') - .05, hide=True),
      dict(at=L['l5']['t0'] - .02, big='MACKENZIE SCOTT', white=True, size=150, cap='PHILANTHROPIST'),
      dict(at=W('$26') - .05, big='$26 BILLION+', size=200, cap='GIVEN AWAY SINCE 2019')]
b = json.load(open('beats.json'))
open('film.js', 'w').write(open('film.tpl.js').read().replace('__TIMING__', json.dumps(T, ensure_ascii=False)).replace('__PHOTOS__', json.dumps(P, ensure_ascii=False))
    .replace('__SHOTS__', json.dumps(S)).replace('__STATES__', json.dumps(ST, ensure_ascii=False)).replace('__BEAT__', json.dumps({'offset': b['offset'], 'period': b['period']})))
fj = json.load(open('film.json')); fj['duration'] = T['dur']; fj['poster'] = 0.3; json.dump(fj, open('film.json', 'w'), indent=1)
print('ok EC', EC); [print(x['k'], x['t0'], x['t1']) for x in S]
