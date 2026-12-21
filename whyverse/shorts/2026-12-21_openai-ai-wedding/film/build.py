import json, os
os.chdir('/home/claude/reels/wed')
T = json.load(open('timing.json'))
W = lambda w, n=0: [x for l in T['lines'] for x in l['words'] if x['w'] == w][n]['t']
L = {l['id']: l for l in T['lines']}
CR = json.load(open('credits.json'))
SPEC = json.load(open('spec.json'))
def at(a):
    if isinstance(a, (int, float)): return a
    w, off = a
    if w == 'and3': return W('and', 1) + off
    return (L[w]['t0'] if w in L else W(w)) + off
EC = L['l7']['t0'] - 0.25
spec = [(k, at(a), fx, fy, z, d) for k, a, fx, fy, z, d in SPEC]
P = {k[0]: {'src': f'img/{k[0]}.jpg', 'credit': CR[k[0]]} for k in spec}
S = [dict(k=k, t0=round(t0, 3), t1=round(spec[i + 1][1] if i + 1 < len(spec) else EC, 3), z=z, fx=fx, fy=fy, dark=d) for i, (k, t0, fx, fy, z, d) in enumerate(spec)]
ST = [dict(at=None, big='15,000 MESSAGES', size=150, cap="OPENAI'S AI AGENTS HELD A WEDDING"),
      dict(at=W('its') - .05, big='THE JOB', white=True, size=200, cap='MAKE A COMPUTER CHIP BETTER'),
      dict(at=L['l2']['t0'] - .02, big='A WEDDING', size=190, cap='IN A VIRTUAL WORLD THEY BUILT'),
      dict(at=L['l3']['t0'] - .02, big='3 DAYS', white=True, size=220, cap='17\u201319 DECEMBER 2026'),
      dict(at=W('they') - .02, big='15,000', cnt=1, size=250, cap='MESSAGES ON ONE SHARED BOARD'),
      dict(at=L['l4']['t0'] - .02, big='600,000', size=220, cap='PARAMETERS \u00b7 TINY FOR AN AI'),
      dict(at=W('and', 1) - .02, big='\u201cDAUGHTER\u201d', white=True, size=180, cap='TRAINED ON THEIR OWN POEMS'),
      dict(at=L['l5']['t0'] - .02, big='', cap='OUTFIT COLORS = A CODE'),
      dict(at=W('written') - .02, big='', cap='STAFF COULD DECODE THEM'),
      dict(at=L['l6']['t0'] - .02, big='PAUSED', size=230, cap='OPENAI: NO SIGN OUTSIDERS WERE AFFECTED')]
b = json.load(open('beats.json'))
s = open('film.tpl.js').read().replace('__TIMING__', json.dumps(T, ensure_ascii=False)).replace('__PHOTOS__', json.dumps(P, ensure_ascii=False)) \
    .replace('__SHOTS__', json.dumps(S)).replace('__STATES__', json.dumps(ST, ensure_ascii=False)).replace('__BEAT__', json.dumps({'offset': b['offset'], 'period': b['period']})) \
    .replace('__SEND1__', 'Send this to the friend who').replace('__SEND2__', 'says AI is just a tool')
open('film.js', 'w').write(s)
fj = json.load(open('film.json')); fj['duration'] = T['dur']; fj['poster'] = 0.3; json.dump(fj, open('film.json', 'w'), indent=1)
print('ok EC', EC); [print(x['k'], x['t0'], x['t1']) for x in S]
