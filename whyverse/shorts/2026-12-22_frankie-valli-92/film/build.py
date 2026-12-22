import json, os
os.chdir('/home/claude/reels/valli')
T = json.load(open('timing.json'))
W = lambda w, n=0: [x for l in T['lines'] for x in l['words'] if x['w'] == w][n]['t']
L = {l['id']: l for l in T['lines']}
CR = json.load(open('credits.json'))
SPEC = json.load(open('spec.json'))
def at(a):
    if isinstance(a, (int, float)): return a
    w, off = a
    return (L[w]['t0'] if w in L else W(w)) + off
EC = L['l7']['t0'] - 0.3
spec = [(d['k'], at(d['at']), d) for d in SPEC]
P = {k: {'src': f'img/{k}.jpg', 'credit': CR[k]} for k, _, _ in spec}
S = []
for i, (k, t0, d) in enumerate(spec):
    x = dict(d); x.pop('at'); x['t0'] = round(t0, 3); x['t1'] = round(spec[i + 1][1] if i + 1 < len(spec) else EC, 3); S.append(x)
ST = [dict(at=None, big='92', size=330, cap='FRANKIE VALLI · 1934–2026'),
      dict(at=L['l2']['t0'] - .02, big='1967', white=True, size=250, cap="“CAN'T TAKE MY EYES OFF YOU” · No. 2"),
      dict(at=L['l3']['t0'] - .02, head='THE FOUR SEASONS · 1960s HITS', list=[['Sherry', W('Sherry,')], ["Big Girls Don't Cry", W('Big')], ['Rag Doll', W('Rag')]], y=1010),
      dict(at=L['l4']['t0'] - .02, big='No. 1', size=280, cap='SOLO · “MY EYES ADORED YOU” · 1975'),
      dict(at=L['l5']['t0'] - .02, big='JERSEY BOYS', white=True, size=170, cap='BROADWAY 2005 · RAN 11 YEARS'),
      dict(at=L['l6']['t0'] - .02, big='1ST GRAMMY', size=190, cap='AFTER 5 NOMINATIONS'),
      dict(at=W('2025,') - .02, big='2025', roll=[1962, 2025], size=280, cap='LIFETIME ACHIEVEMENT · AGE 90')]
YEARS = [[0, 2026], [L['l2']['t0'] - .02, 1967], [L['l3']['t0'] - .02, 1962], [L['l4']['t0'] - .02, 1975], [L['l5']['t0'] - .02, 2005], [W('2025,') - .02, 2025]]
b = json.load(open('beats.json'))
s = open('film.tpl.js').read().replace('__TIMING__', json.dumps(T, ensure_ascii=False)).replace('__PHOTOS__', json.dumps(P, ensure_ascii=False)) \
    .replace('__SHOTS__', json.dumps(S)).replace('__STATES__', json.dumps(ST, ensure_ascii=False)).replace('__YEARS__', json.dumps(YEARS)).replace('__BEAT__', json.dumps({'offset': b['offset'], 'period': b['period']})) \
    .replace('__SEND1__', 'Send this to the friend who sings').replace('__SEND2__', "Can't Take My Eyes Off You")
open('film.js', 'w').write(s)
fj = json.load(open('film.json')); fj['duration'] = T['dur']; fj['poster'] = 0.3; json.dump(fj, open('film.json', 'w'), indent=1)
print('ok EC', EC); [print(x['k'], x['t0'], x['t1']) for x in S]
