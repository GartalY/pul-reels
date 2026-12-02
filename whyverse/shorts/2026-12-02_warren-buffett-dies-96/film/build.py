import json
T = json.load(open('timing.json'))
P = {'ku': ('Mark Hirschey / CC BY-SA 2.0', None), 'premiere': ('Anthony Quintano / CC BY 4.0', None), 'pitch': ('Minda Haas Kuhlmann / CC BY 2.0', None),
     'oldomaha': ('General Distributors Co., Omaha (public domain)', None), 'dundee': ('Smallbones (public domain)', None),
     'omaha25': ('Hurstbergn / CC BY 4.0', None), 'kiewit': ('JonClee86 / CC BY-SA 3.0', None), 'meeting': ('Jon Carrasco / CC BY-SA 4.0', None),
     'obama': ('Pete Souza / White House (public domain)', None), 'selectusa': ('US International Trade Administration (public domain)', None)}
P = {k: {'src': f'img/{k}.jpg', 'credit': v[0], 'label': v[1]} for k, v in P.items()}
EC = [l for l in T['lines'] if l['id'] == 'l6'][0]['t0'] - 0.25
cuts = [0, 1.95, 3.85, 5.85, 8.35, 11.45, 14.35, 16.45, 18.6, 20.7, EC]
spec = [('ku', .55, .32, [1.04, 1.14]), ('premiere', .5, .28, [1.0, 1.1]), ('pitch', .5, .35, [1.0, 1.12]), ('oldomaha', .5, .72, [1.18, 1.3]),
        ('dundee', .42, .5, [1.0, 1.12]), ('omaha25', .5, .4, [1.0, 1.1]), ('kiewit', .5, .45, [1.0, 1.1]), ('meeting', .5, .5, [1.0, 1.06]),
        ('obama', .33, .45, [1.0, 1.12]), ('selectusa', .55, .3, [1.0, 1.12])]
S = []
for i, (k, fx, fy, z) in enumerate(spec):
    d = dict(k=k, t0=round(cuts[i], 3), t1=round(cuts[i + 1], 3), z=z, fx=fx, fy=fy)
    if k == 'meeting': d.update(fit=True, cy=470)
    S.append(d)
ST = [dict(at=None, big='$150 BILLION+', cap='WARREN BUFFETT · 1930 – 2026', year=2026),
      dict(at=5.9, big='AGE 11', cap='HIS FIRST STOCK', year=1941),
      dict(at=9.3, big='$31,500', cap='HIS OMAHA HOUSE · 1958', year=1958),
      dict(at=12.55, big='NEARLY 70 YEARS', cap='SAME HOUSE, SAME CITY', year=2026, sweep=True),
      dict(at=14.4, big='1965', cap='TAKES CONTROL OF BERKSHIRE HATHAWAY', year=1965),
      dict(at=16.5, big='$1 TRILLION', cap="BERKSHIRE'S VALUE IN 2024", year=2024),
      dict(at=20.1, big='99%', cap='OF HIS FORTUNE, PROMISED TO CHARITY', year=2026, showYear=True)]
b = json.load(open('beats.json'))
open('film.js', 'w').write(open('film.tpl.js').read().replace('__TIMING__', json.dumps(T, ensure_ascii=False)).replace('__PHOTOS__', json.dumps(P))
    .replace('__SHOTS__', json.dumps(S)).replace('__STATES__', json.dumps(ST, ensure_ascii=False)).replace('__BEAT__', json.dumps({'offset': b['offset'], 'period': b['period']})))
print('ok', EC)
