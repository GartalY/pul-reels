import json
T = json.load(open('timing.json'))
W = lambda w, n=0: [x for l in T['lines'] for x in l['words'] if x['w'] == w][n]['t']
P = {'mro1': 'Kentaro Iemoto / CC BY-SA 2.0', 'mro2': 'Aero Icarus / CC BY-SA 2.0', 'klia': 'Descon7 / CC BY-SA 3.0',
     'orion': 'U.S. Navy / public domain', 'p8win': 'U.S. Navy, Eric A. Pastor / public domain',
     'bow': 'ATSB, Chris Beerens / CC BY 4.0', 'rough': 'ATSB, James Hancock / CC BY 4.0',
     'pinckney': 'U.S. Navy / public domain', 'bluefin': 'U.S. Navy / public domain', 'map': 'Andrew Heneen / CC BY 4.0'}
P = {k: {'src': f'img/2026-12-09_W_{k}.jpg', 'credit': v} for k, v in P.items()}
L = {l['id']: l for l in T['lines']}
EC = L['l6']['t0'] - 0.25
spec = [('mro1', 0, .55, .5, [1.22, 1.38], {'dark': .2}), ('mro2', W('vanished') - 0.1, .62, .5, [1.0, 1.12], {'dark': .2}),
        ('klia', W('239') - 0.1, .5, .5, [1.0, 1.1], {'dark': .3}),
        ('orion', L['l2']['t0'], .62, .5, [1.0, 1.12], {'dark': .25}), ('p8win', W('hunt') - 0.1, .5, .4, [1.0, 1.1], {'dark': .2}),
        ('bow', L['l3']['t0'], .5, .5, [1.0, 1.12], {'dark': .25}), ('rough', W('returned') - 0.1, .5, .5, [1.0, 1.1], {'dark': .3}),
        ('pinckney', L['l4']['t0'], .66, .45, [1.0, 1.12], {'dark': .45}), ('bluefin', W('The') - 0.1, .5, .5, [1.0, 1.1], {'dark': .3}),
        ('map', L['l5']['t0'], .62, .55, [1.0, 1.15], {'dark': .72})]
S = []
for i, (k, t0, fx, fy, z, ex) in enumerate(spec):
    t1 = spec[i + 1][1] if i + 1 < len(spec) else EC
    S.append(dict(k=k, t0=round(t0, 3), t1=round(t1, 3), z=z, fx=fx, fy=fy, **ex))
ST = [dict(at=None, big='MH370', size=240, cap='239 PEOPLE · 12 YEARS · STILL MISSING'),
      dict(at=W('239') - 0.1, big='239 PEOPLE', cap='KUALA LUMPUR TO BEIJING · 8 MARCH 2014'),
      dict(at=L['l2']['t0'], big='12 YEARS', white=True, cap='THE SEARCH IS BACK ON'),
      dict(at=L['l3']['t0'], big='6 DEC 2026', white=True, cap='SHIP ARMADA 86-05 · SOUTHERN INDIAN OCEAN'),
      dict(at=W('returned') - 0.1, big='15,000 SQ KM', cap='TARGET AREA · UP TO 60 DAYS AT SEA'),
      dict(at=L['l4']['t0'], big='26 COUNTRIES', white=True, cap='SEARCHED THE OCEAN FROM 2014'),
      dict(at=W('The') - 0.1, big='NEVER FOUND', cap='ONLY DEBRIS HAS WASHED ASHORE'),
      dict(at=L['l5']['t0'], big='$70 MILLION', count=True, cap='NO FIND, NO FEE · OCEAN INFINITY'),
      dict(at=W('only') - 0.1, big='ONLY IF FOUND', white=True, cap='$70 MILLION · DEAL RUNS TO 30 JUNE 2027')]
b = json.load(open('beats.json'))
open('film.js', 'w').write(open('film.tpl.js').read().replace('__TIMING__', json.dumps(T, ensure_ascii=False)).replace('__PHOTOS__', json.dumps(P))
    .replace('__SHOTS__', json.dumps(S)).replace('__STATES__', json.dumps(ST, ensure_ascii=False)).replace('__BEAT__', json.dumps({'offset': b['offset'], 'period': b['period']})))
fj = json.load(open('film.json')); fj['duration'] = T['dur']; fj['poster'] = 0.3; fj['title'] = 'MH370 search'; json.dump(fj, open('film.json', 'w'), indent=1)
print('ok', EC); [print(x['k'], x['t0'], x['t1']) for x in S]
