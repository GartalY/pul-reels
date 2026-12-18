import json, os
os.chdir('/home/claude/reels/hp')
T = json.load(open('timing.json'))
W = lambda w, n=0: [x for l in T['lines'] for x in l['words'] if x['w'] == w][n]['t']
L = {l['id']: l for l in T['lines']}
CR = json.load(open('credits.json'))   # key -> [name, credit]
SPEC = json.load(open('spec.json'))     # [key, anchor, fx, fy, z0, z1, dark, fit]
def at(a):
    if isinstance(a, (int, float)): return a
    w, n, off = a
    if w == 'cd': return L['l3']['t1'] + 0.15 + off
    return (L[w]['t0'] if w in L else W(w, n)) + off
EC = L['l7']['t0'] - 0.25
spec = [(k, at(a), fx, fy, [z0, z1], d, f, 0) for k, a, fx, fy, z0, z1, d, f in SPEC]
P = {k[0]: {'src': f'img/{k[0]}.jpg', 'name': CR[k[0]][0], 'credit': CR[k[0]][1]} for k in spec if k[0] != 'cd'}
P['cd'] = {'name': '', 'credit': ''}
S = [dict(k=k, t0=round(t0, 3), t1=round(spec[i + 1][1] if i + 1 < len(spec) else EC, 3), z=z, fx=fx, fy=fy, dark=d, fit=f, tint=tn) for i, (k, t0, fx, fy, z, d, f, tn) in enumerate(spec)]
CD0 = L['l3']['t1'] + 0.15
ST = [dict(at=None, big='HARRY POTTER', size=190, cap='HBO\u2019S NEW SERIES \u00b7 GUESS HOW LONG?'),
      dict(at=W('just') - .05, big='WORLD PREMIERE', white=True, size=150, cap='LONDON \u00b7 WEDNESDAY 16 DEC'),
      dict(at=L['l2']['t0'] - .02, big='NEW HARRY', size=170, cap='DOMINIC McLAUGHLIN'),
      dict(at=W('Hermione') - .05, big='NEW HERMIONE', size=170, cap='ARABELLA STANTON'),
      dict(at=W('Ron.') - .05, big='NEW RON', size=170, cap='ALASTAIR STOUT'),
      dict(at=L['l3']['t0'] - .02, big='HOW LONG?', white=True, size=210, cap='THE WHOLE SERIES \u00b7 YOUR GUESS?'),
      dict(at=CD0 - .02, hide=True),
      dict(at=L['l4']['t0'] - .05, big='~10 YEARS', size=230, cap='THE WHOLE STORY, START TO END'),
      dict(at=W('Seven') - .05, big='7 SEASONS', white=True, size=210, cap='ONE PER BOOK'),
      dict(at=L['l5']['t0'] - .02, big='GROWING UP', size=190, cap='THE CAST COULD STAY FOR A DECADE'),
      dict(at=L['l6']['t0'] - .02, big='CHRISTMAS DAY', size=170, cap='EPISODES 1 + 2 \u00b7 HBO MAX')]
b = json.load(open('beats.json'))
open('film.js', 'w').write(open('film.tpl.js').read().replace('__TIMING__', json.dumps(T, ensure_ascii=False)).replace('__PHOTOS__', json.dumps(P, ensure_ascii=False))
    .replace('__SHOTS__', json.dumps(S)).replace('__STATES__', json.dumps(ST, ensure_ascii=False)).replace('__BEAT__', json.dumps({'offset': b['offset'], 'period': b['period']})))
fj = json.load(open('film.json')); fj['duration'] = T['dur']; fj['poster'] = 0.3; json.dump(fj, open('film.json', 'w'), indent=1)
print('ok EC', EC); [print(x['k'], x['t0'], x['t1']) for x in S]
