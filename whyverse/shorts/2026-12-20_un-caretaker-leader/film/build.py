import json, os
os.chdir('/home/claude/reels/un')
T = json.load(open('timing.json'))
W = lambda w, n=0: [x for l in T['lines'] for x in l['words'] if x['w'] == w][n]['t']
L = {l['id']: l for l in T['lines']}
CR = json.load(open('credits.json'))
SPEC = json.load(open('spec.json'))
def at(a):
    if isinstance(a, (int, float)): return a
    w, n, off = a
    return (L[w]['t0'] if w in L else W(w, n)) + off
EC = L['l6']['t0'] - 0.25
spec = [(k, at(a), fx, fy, [z0, z1], d, f, 0) for k, a, fx, fy, z0, z1, d, f in SPEC]
P = {k[0]: {'src': f'img/{k[0]}.jpg', 'name': CR[k[0]][0], 'credit': CR[k[0]][1]} for k in spec}
S = [dict(k=k, t0=round(t0, 3), t1=round(spec[i + 1][1] if i + 1 < len(spec) else EC, 3), z=z, fx=fx, fy=fy, dark=d, fit=f, tint=tn) for i, (k, t0, fx, fy, z, d, f, tn) in enumerate(spec)]
ST = [dict(at=None, big='11 VOTES', size=230, cap='NO NEW UN LEADER'),
      dict(at=W('No') - .05, big='0 WINNERS', white=True, size=220, cap='UN SECURITY COUNCIL \u00b7 16 DEC 2026'),
      dict(at=L['l2']['t0'] - .02, big='FIRST SINCE 1961', size=150, cap='UN SECRETARY-GENERAL RACE'),
      dict(at=W('agree') - .05, big='9 VOTES + NO VETO', white=True, size=120, cap='NEEDED \u00b7 5 PERMANENT MEMBERS CAN VETO'),
      dict(at=L['l3']['t0'] - .02, big='DEC 31', size=230, cap='GUTERRES ENDS 10 YEARS AS UN CHIEF'),
      dict(at=L['l4']['t0'] - .02, big='CARETAKER', size=190, cap='CATHERINE POLLARD \u00b7 GUYANA'),
      dict(at=W('caretaker.') - .05, big='2 MONTHS', white=True, size=200, cap='FIRST TERM \u00b7 CAN BE EXTENDED'),
      dict(at=L['l5']['t0'] - .02, big='1961', size=230, cap='U THANT \u00b7 ACTING UN CHIEF'),
      dict(at=W('ten') - .05, big='10 YEARS', white=True, size=220, cap='U THANT LED THE UN 1961\u20131971')]
b = json.load(open('beats.json'))
s = open('film.tpl.js').read().replace('__TIMING__', json.dumps(T, ensure_ascii=False)).replace('__PHOTOS__', json.dumps(P, ensure_ascii=False)) \
    .replace('__SHOTS__', json.dumps(S)).replace('__STATES__', json.dumps(ST, ensure_ascii=False)).replace('__BEAT__', json.dumps({'offset': b['offset'], 'period': b['period']})) \
    .replace('__SEND1__', 'Send this to the friend who').replace('__SEND2__', 'should run the UN')
open('film.js', 'w').write(s)
fj = json.load(open('film.json')); fj['duration'] = T['dur']; fj['poster'] = 0.3; json.dump(fj, open('film.json', 'w'), indent=1)
print('ok EC', EC); [print(x['k'], x['t0'], x['t1']) for x in S]
