import json
T = json.load(open('timing.json'))
P = {'official': 'U.S. Senate / public domain', 'brooklyn': 'Joe Mabel / CC BY-SA 3.0', 'burns': 'Amb. Nicholas Burns, 2024 / public domain',
     'assembly': 'Matt Wade / CC BY-SA 2.0', 'c1981': 'US Congress, 1981 / public domain', 'p2002': 'U.S. Senate, 2002 / public domain',
     'biden': 'The White House, 2021 / public domain', 'jan2016': 'Senate Democrats / CC BY 2.0', 'presser': 'Senate Democrats, 2021 / CC BY 2.0'}
P = {k: {'src': f'img/2026-12-07_W_{k}.jpg', 'credit': v} for k, v in P.items()}
EC = [l for l in T['lines'] if l['id'] == 'l6'][0]['t0'] - 0.25
# key, t0, fx, fy, zoom, extra
spec = [('official', 0, .5, .3, [1.0, 1.12], {}), ('brooklyn', 1.35, .55, .5, [1.0, 1.12], {}), ('burns', 3.25, .38, .3, [1.0, 1.1], {}),
        ('assembly', 6.0, .5, .5, [1.0, 1.1], {'dark': .62}), ('c1981', 7.85, .5, .4, [1.0, 1.06], {'dark': .5, 'small': True}),
        ('p2002', 9.5, .5, .3, [1.0, 1.1], {'dark': .62}), ('biden', 11.5, .78, .35, [1.0, 1.12], {}), ('jan2016', 13.6, .6, .25, [1.0, 1.1], {'dark': .66}),
        ('presser', 16.5, .4, .25, [1.0, 1.12], {}), ('fin', 19.3, .5, .5, [1, 1], {})]
S = []
for i, (k, t0, fx, fy, z, ex) in enumerate(spec):
    t1 = spec[i + 1][1] if i + 1 < len(spec) else EC
    S.append(dict(k=k, t0=t0, t1=round(t1, 3), z=z, fx=fx, fy=fy, **ex))
ST = [dict(at=None, big='5 DECADES', size=230, cap="CHUCK SCHUMER WON'T RUN AGAIN"),
      dict(at=1.35, big='AGE 23', cap='1974 · FIRST ELECTION · BROOKLYN, NY'),
      dict(at=3.25, big='CHUCK SCHUMER', white=True, cap='SENATE DEMOCRATIC LEADER · 76', top=860),
      dict(at=6.0, hide=True),
      dict(at=11.5, big='LEADER', white=True, cap='OF SENATE DEMOCRATS SINCE 2017'),
      dict(at=13.6, big='38 – 12', top=420, cap='SCHUMER 38 · VAN HOLLEN 12 · 1 DEC'),
      dict(at=16.5, big='AGE 76', cap='NOT RUNNING IN 2028 · SAID 6 DEC 2026'),
      dict(at=19.3, big='LAST TERM', white=True, size=150, top=210, cap='ENDS 3 JANUARY 2029')]
b = json.load(open('beats.json'))
open('film.js', 'w').write(open('film.tpl.js').read().replace('__TIMING__', json.dumps(T, ensure_ascii=False)).replace('__PHOTOS__', json.dumps(P))
    .replace('__SHOTS__', json.dumps(S)).replace('__STATES__', json.dumps(ST, ensure_ascii=False)).replace('__BEAT__', json.dumps({'offset': b['offset'], 'period': b['period']})))
fj = json.load(open('film.json')); fj['duration'] = T['dur']; fj['poster'] = 0.3; fj['title'] = 'Schumer 5 decades'; json.dump(fj, open('film.json', 'w'), indent=1)
print('ok', EC)
