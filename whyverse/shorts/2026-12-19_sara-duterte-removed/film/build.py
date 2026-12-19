import json, os
os.chdir('/home/claude/reels/sd')
T = json.load(open('timing.json'))
W = lambda w, n=0: [x for l in T['lines'] for x in l['words'] if x['w'] == w][n]['t']
L = {l['id']: l for l in T['lines']}
CR = json.load(open('credits.json'))
SPEC = json.load(open('spec.json'))
def at(a):
    if isinstance(a, (int, float)): return a
    w, n, off = a
    return (L[w]['t0'] if w in L else W(w, n)) + off
EC = L['l7']['t0'] - 0.25
spec = [(k, at(a), fx, fy, [z0, z1], d, f, 0) for k, a, fx, fy, z0, z1, d, f in SPEC]
P = {k[0]: {'src': f'img/{k[0]}.jpg', 'name': CR[k[0]][0], 'credit': CR[k[0]][1]} for k in spec}
S = [dict(k=k, t0=round(t0, 3), t1=round(spec[i + 1][1] if i + 1 < len(spec) else EC, 3), z=z, fx=fx, fy=fy, dark=d, fit=f, tint=tn) for i, (k, t0, fx, fy, z, d, f, tn) in enumerate(spec)]
ST = [dict(at=None, big='FIRST EVER', size=200, cap='SARA DUTERTE \u00b7 VICE PRESIDENT REMOVED'),
      dict(at=W('removed') - .05, big='REMOVED', white=True, size=200, cap='BY IMPEACHMENT \u00b7 17 DEC 2026'),
      dict(at=W('Sara') - .05, big='SARA DUTERTE', size=150, cap='VICE PRESIDENT SINCE 2022'),
      dict(at=L['l2']['t0'] - .02, hide=True),
      dict(at=W('four') + .3, big='15 \u2013 4', size=230, cap='SENATE VOTE \u00b7 1 ABSTAINED'),
      dict(at=L['l3']['t0'] - .02, big='UNEXPLAINED WEALTH', white=True, size=120, cap='THE ONE CHARGE LEFT AT TRIAL'),
      dict(at=W('She') - .05, big='SHE DENIES IT', size=150, cap='SHE CALLS THE TRIAL POLITICAL'),
      dict(at=L['l4']['t0'] - .02, big='ONLY 1 BEFORE', white=True, size=160, cap='CONVICTED BY THE SENATE'),
      dict(at=W('chief') - .05, big='2012', size=230, cap='CHIEF JUSTICE RENATO CORONA'),
      dict(at=L['l5']['t0'] - .02, big='BARRED FOR LIFE', size=140, cap='FROM ANY PUBLIC OFFICE'),
      dict(at=L['l6']['t0'] - .02, big='2028', white=True, size=240, x=True, cap='HER PRESIDENTIAL BID ENDS')]
b = json.load(open('beats.json'))
s = open('film.tpl.js').read().replace('__TIMING__', json.dumps(T, ensure_ascii=False)).replace('__PHOTOS__', json.dumps(P, ensure_ascii=False)) \
    .replace('__SHOTS__', json.dumps(S)).replace('__STATES__', json.dumps(ST, ensure_ascii=False)).replace('__BEAT__', json.dumps({'offset': b['offset'], 'period': b['period']})) \
    .replace('__SEND1__', 'Send this to the friend who').replace('__SEND2__', 'follows world politics')
open('film.js', 'w').write(s)
fj = json.load(open('film.json')); fj['duration'] = T['dur']; fj['poster'] = 0.3; json.dump(fj, open('film.json', 'w'), indent=1)
print('ok EC', EC); [print(x['k'], x['t0'], x['t1']) for x in S]
