import json
T = json.load(open('timing.json'))
P = {'race': 'Serena Repice Lentini / Unsplash', 'butterfly': 'Serena Repice Lentini / Unsplash', 'watercube0': 'xiquinhosilva / CC BY 2.0',
     'watercube1': 'Jorge Láscar / CC BY 2.0', 'marchand0': 'Tanis Coralee Leonhardi / CC BY-SA 4.0', 'marchand2': 'Sebleouf / CC BY-SA 4.0',
     'dressel0': 'JD Lasica / CC BY 2.0', 'curzan0': 'Tanis Coralee Leonhardi / CC BY-SA 4.0', 'lanes': 'Mariusz Smenzyk / Unsplash',
     'blocks': 'Alea Long / Unsplash', 'three': 'Serena Repice Lentini / Unsplash'}
P = {k: {'src': f'img/swim_1205_{k}.jpg', 'credit': v} for k, v in P.items()}
EC = [l for l in T['lines'] if l['id'] == 'l7'][0]['t0'] - 0.25
spec = [('race', 0, .5, .5, [1.0, 1.14]), ('butterfly', 1.6, .45, .5, [1.0, 1.12]), ('watercube0', 3.5, .55, .5, [1.0, 1.1]), ('watercube1', 5.2, .5, .5, [1.0, 1.1]),
        ('marchand0', 7.5, .5, .3, [1.0, 1.12]), ('marchand2', 9.0, .5, .3, [1.0, 1.12]), ('dressel0', 11.0, .45, .5, [1.0, 1.12]), ('curzan0', 12.1, .62, .4, [1.0, 1.1]),
        ('lanes', 13.75, .5, .5, [1.0, 1.12]), ('blocks', 16.75, .5, .5, [1.0, 1.12]), ('three', 18.2, .5, .5, [1.0, 1.14])]
S = []
for i, (k, t0, fx, fy, z) in enumerate(spec):
    t1 = spec[i + 1][1] if i + 1 < len(spec) else EC
    S.append(dict(k=k, t0=t0, t1=round(t1, 3), z=z, fx=fx, fy=fy))
ST = [dict(at=None, big='23', size=340, cap='SWIMMING WORLD RECORDS IN 4 DAYS'),
      dict(at=1.7, big='IN 4 DAYS', white=True, cap='SHORT-COURSE SWIMMING WORLDS'),
      dict(at=3.55, big='BEIJING', cap='SHORT-COURSE WORLDS · 25 M POOL'),
      dict(at=5.25, big='WATER CUBE', white=True, cap='BEIJING NATIONAL AQUATICS CENTER'),
      dict(at=7.55, big='LÉON MARCHAND', cap='FRANCE · 200 M FREESTYLE'),
      dict(at=9.05, big='1:38.42', cap='WORLD RECORD ON A RELAY LEADOFF LEG'),
      dict(at=11.05, big='CAELEB DRESSEL', white=True, cap='USA · PART OF 2 RELAY WORLD RECORDS'),
      dict(at=12.15, big='CLAIRE CURZAN', white=True, cap='USA · 2 BACKSTROKE WORLD RECORDS'),
      dict(at=13.8, big='23 / 30', tally=True, cap='CHAMPIONSHIP RECORD: 30 · BUDAPEST 2024'),
      dict(at=16.8, big='SUNDAY', white=True, cap='FINAL DAY · 6 DECEMBER'),
      dict(at=18.25, big='30?', size=300, cap='CAN BEIJING BREAK THE RECORD?')]
b = json.load(open('beats.json'))
open('film.js', 'w').write(open('film.tpl.js').read().replace('__TIMING__', json.dumps(T, ensure_ascii=False)).replace('__PHOTOS__', json.dumps(P))
    .replace('__SHOTS__', json.dumps(S)).replace('__STATES__', json.dumps(ST, ensure_ascii=False)).replace('__BEAT__', json.dumps({'offset': b['offset'], 'period': b['period']})))
print('ok', EC)
