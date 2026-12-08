import json
T = json.load(open('timing.json'))
W = lambda w, n=0: [x for l in T['lines'] for x in l['words'] if x['w'] == w][n]['t']
P = {'nasdaqtower': 'Nielsoncaetanosalmeron / CC BY 4.0', 'modely': 'Dllu / CC BY-SA 4.0', 'musk24': 'Wcamp9 / CC BY 4.0',
     'gigatexas': 'Larry D. Moore / CC BY 4.0', 'starship11': 'Shujianyang / CC BY-SA 4.0', 'musk16': 'Steve Jurvetson / CC BY 2.0',
     'teslafactory': 'Steve Jurvetson / CC BY 2.0', 'falcon9': 'U.S. Space Force / public domain', 'ift5': 'Steve Jurvetson / CC BY 2.0',
     'cybertruck': 'Dllu / CC BY-SA 4.0'}
P = {k: {'src': f'img/2026-12-08_W_{k}.jpg', 'credit': v} for k, v in P.items()}
EC = [l for l in T['lines'] if l['id'] == 'l6'][0]['t0'] - 0.25
L = {l['id']: l for l in T['lines']}
t_gone = W('Gone') - 0.1
spec = [('nasdaqtower', 0, .5, .3, [1.0, 1.12], {'dark': .45}), ('modely', t_gone, .45, .6, [1.0, 1.12], {'dark': .25}),
        ('musk24', L['l2']['t0'], .5, .3, [1.0, 1.1], {}), ('gigatexas', L['l3']['t0'], .5, .5, [1.0, 1.12], {'dark': .2}),
        ('musk16', W('both') - 0.1, .5, .3, [1.0, 1.1], {}),
        ('teslafactory', W('ended') - 0.25, .5, .5, [1.0, 1.1], {'dark': .62}), ('falcon9', L['l4']['t0'], .5, .45, [1.0, 1.1], {'dark': .35}),
        ('starship11', W('$3.5') - 0.25, .5, .45, [1.0, 1.1], {'dark': .55}),
        ('ift5', W('been') - 0.1, .5, .5, [1.0, 1.12], {'dark': .2}), ('cybertruck', L['l5']['t0'], .5, .55, [1.0, 1.1], {'dark': .58})]
S = []
for i, (k, t0, fx, fy, z, ex) in enumerate(spec):
    t1 = spec[i + 1][1] if i + 1 < len(spec) else EC
    S.append(dict(k=k, t0=round(t0, 3), t1=round(t1, 3), z=z, fx=fx, fy=fy, **ex))
ST = [dict(at=None, big='$168 BILLION', size=210, cap='WIPED OFF TESLA IN ONE DAY'),
      dict(at=t_gone, big='ONE DAY', cap='MONDAY, 7 DECEMBER 2026'),
      dict(at=L['l2']['t0'], big='RECORD', cap="TESLA'S BIGGEST ONE-DAY LOSS IN DOLLARS"),
      dict(at=L['l3']['t0'], big='TESLA + SPACEX', white=True, cap='TWO MUSK COMPANIES · ONE MERGER PLAN'),
      dict(at=W('both') - 0.1, big='ELON MUSK', white=True, cap='CEO OF BOTH · STAYED OUT OF THE TALKS', top=860),
      dict(at=W('ended') - 0.25, hide=True),
      dict(at=W('been') - 0.1, big='BIGGEST MERGER EVER', white=True, cap='IT WOULD HAVE BEEN · NOW IT IS OFF'),
      dict(at=L['l5']['t0'], hide=True)]
b = json.load(open('beats.json'))
open('film.js', 'w').write(open('film.tpl.js').read().replace('__TIMING__', json.dumps(T, ensure_ascii=False)).replace('__PHOTOS__', json.dumps(P))
    .replace('__SHOTS__', json.dumps(S)).replace('__STATES__', json.dumps(ST, ensure_ascii=False)).replace('__BEAT__', json.dumps({'offset': b['offset'], 'period': b['period']})))
fj = json.load(open('film.json')); fj['duration'] = T['dur']; fj['poster'] = 0.3; fj['title'] = 'Tesla 168 billion'; json.dump(fj, open('film.json', 'w'), indent=1)
print('ok', EC); [print(x['k'], x['t0'], x['t1']) for x in S]
