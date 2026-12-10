import json, os
T = json.load(open('timing.json'))
W = lambda w, n=0: [x for l in T['lines'] for x in l['words'] if x['w'] == w][n]['t']
CR = {'2014': 'Chris 0023 / CC BY-SA 2.0', 'parken2': 'Thomas Dahlstrøm Nielsen / CC BY-SA 4.0', 'ars': 'wonker / CC BY 2.0', 'fab': '@cfcunofficial / CC BY-SA 2.0',
      'parken': 'News Oresund / CC BY 2.0', 'mu': 'EohWolfMU / CC0', 'bre': 'Ardfern / CC BY-SA 4.0', 'odense2': 'JonasJepsen / CC BY-SA 4.0', 'icd': 'PaulT / CC BY-SA 3.0',
      'odense': 'Kristianbang / CC0', 'euro12': 'Водник / CC BY-SA 3.0', '2010': 'Martin Nikolaj Bech / CC BY-SA 2.0'}
CR['euro12'] = 'Vodnik / CC BY-SA 3.0'
L = {l['id']: l for l in T['lines']}
EC = L['l7']['t0'] - 0.25
spec = [('2014', 0, .45, 0, [1.3, 1.4], .05), ('parken2', W('stopped') - 0.05, .42, .5, [1.0, 1.12], .3),
        ('ars', L['l2']['t0'] - .1, .5, 0, [1.0, 1.1], .1), ('fab', W('at') - .05, .9, 0, [1.15, 1.25], .1),
        ('parken', L['l3']['t0'] - .1, .3, .5, [1.0, 1.1], .35), ('soldado', W('shock') + .35, .85, 0, [1.15, 1.25], .1),
        ('bre', L['l4']['t0'] - .1, .9, 0, [1.3, 1.42], .05), ('mu', W('again.', 0) - .1, .5, 0, [1.0, 1.12], .1),
        ('odense2', L['l5']['t0'] - .1, .25, .5, [1.0, 1.12], .3), ('icd', W('His') - .1, .62, .5, [1.0, 1.15], .1), ('odense', W('and', 0) - .1, .3, .5, [1.0, 1.12], .3),
        ('euro12', L['l6']['t0'] - .1, .33, .55, [1.35, 1.45], .1), ('2010', W('Denmark,') - .1, .5, .2, [1.0, 1.12], .05)]
CR['soldado'] = 'Jon Candy / CC BY-SA 2.0'
spec = [x for x in spec if os.path.exists(f'img/{x[0]}.jpg')]
P = {k[0]: {'src': f'img/{k[0]}.jpg', 'credit': CR[k[0]]} for k in spec}
S = [dict(k=k, t0=round(t0, 3), t1=round(spec[i + 1][1] if i + 1 < len(spec) else EC, 3), z=z, fx=fx, fy=fy, dark=d) for i, (k, t0, fx, fy, z, d) in enumerate(spec)]
ST = [dict(at=None, big='ERIKSEN', size=230, cap='RETIRES AT 34 · 151 GAMES FOR DENMARK'),
      dict(at=W('stopped') - .05, big='12 JUNE 2021', white=True, cap='EURO 2020 · DENMARK V FINLAND'),
      dict(at=L['l2']['t0'] - .1, big='RETIRED', cap='“ENTIRELY MY OWN DECISION”'),
      dict(at=L['l3']['t0'] - .1, big='1 SHOCK', white=True, cap='CARDIAC ARREST · PARKEN, COPENHAGEN'),
      dict(at=L['l4']['t0'] - .1, big='8 MONTHS', cap='BACK WITH BRENTFORD · FEBRUARY 2022'),
      dict(at=W('again.', 0) - .1, big='MAN UNITED', white=True, cap='LEAGUE CUP 2023 · FA CUP 2024'),
      dict(at=L['l5']['t0'] - .1, big='7 JUNE 2026', white=True, cap='DENMARK V UKRAINE · ODENSE'),
      dict(at=W('His') - .1, big='ICD', cap='EXAMPLE X-RAY, NOT HIS'),
      dict(at=W('and') - .1, big='WALKED OFF', white=True, cap='BY HIMSELF, HIS TEAM DOCTOR SAID'),
      dict(at=L['l6']['t0'] - .1, big='151', count=True, size=300, cap="GAMES FOR DENMARK · MEN'S RECORD")]
b = json.load(open('beats.json'))
open('film.js', 'w').write(open('film.tpl.js').read().replace('__TIMING__', json.dumps(T, ensure_ascii=False)).replace('__PHOTOS__', json.dumps(P))
    .replace('__SHOTS__', json.dumps(S)).replace('__STATES__', json.dumps(ST, ensure_ascii=False)).replace('__BEAT__', json.dumps({'offset': b['offset'], 'period': b['period']})))
fj = json.load(open('film.json')); fj['duration'] = T['dur']; fj['poster'] = 0.3; fj['title'] = 'Eriksen retires'; json.dump(fj, open('film.json', 'w'), indent=1)
print('ok', EC); [print(x['k'], x['t0'], x['t1']) for x in S]
