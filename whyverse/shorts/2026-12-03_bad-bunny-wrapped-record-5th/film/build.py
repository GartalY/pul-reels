import json
T = json.load(open('timing.json'))
P = {'glenn': 'Glenn Francis / CC BY-SA 4.0', 'lisbon': 'Stillfatnomar / CC0', 'sanjuan': 'Godot13 / CC BY-SA 4.0', 'drake': 'musicisentropy / CC BY-SA 2.0',
     'swift': 'Paolo V / CC BY 2.0', 'weeknd': 'Brian Ziff / CC BY-SA 4.0', 'bts': 'I Dare U JK / CC BY 3.0', 'crowd': 'PattayaPatrol / CC BY-SA 4.0',
     'halftime': 'Amandamotz / CC0', 'djo': 'Gage Skidmore / CC BY-SA 3.0'}
FILE = {'glenn': 'bb_glenn', 'lisbon': 'bb_lisbon', 'halftime': 'bb_halftime'}
P = {k: {'src': f'img/{FILE.get(k, k)}.jpg', 'credit': v} for k, v in P.items()}
EC = [l for l in T['lines'] if l['id'] == 'l5'][0]['t0'] - 0.25
spec = [('glenn', 0, .5, .3, [1.0, 1.12]), ('lisbon', 2.1, .5, .3, [1.0, 1.1]), ('sanjuan', 4.6, .5, .5, [1.0, 1.12]), ('drake', 7.45, .5, .3, [1.0, 1.1]),
        ('swift', 8.25, .5, .35, [1.05, 1.15]), ('weeknd', 9.2, .5, .35, [1.0, 1.1]), ('bts', 10.2, .45, .45, [1.0, 1.1]), ('crowd', 11.2, .6, .5, [1.0, 1.12]),
        ('halftime', 13.75, .5, 1.0, [2.45, 2.6]), ('eq', 16.2, .5, .5, [1, 1]), ('djo', 18.15, .45, .3, [1.0, 1.12])]
S = []
for i, (k, t0, fx, fy, z) in enumerate(spec):
    t1 = spec[i + 1][1] if i + 1 < len(spec) else EC
    S.append(dict(k=k, t0=t0, t1=round(t1, 3), z=z, fx=fx, fy=fy))
ST = [dict(at=None, big='19.5 BILLION', cap='BAD BUNNY · SPOTIFY STREAMS IN 2026'),
      dict(at=5.31, big='5TH TIME', cap="A RECORD: SPOTIFY'S GLOBAL TOP ARTIST", pips=True),
      dict(at=7.89, big='#2', cap='DRAKE'), dict(at=8.34, big='#3', cap='TAYLOR SWIFT'), dict(at=9.28, big='#4', cap='THE WEEKND'), dict(at=10.36, big='#5', cap='BTS'),
      dict(at=11.70, big='40%', count=40, cap="OF HIS STREAMS: WHERE SPANISH ISN'T THE MAIN LANGUAGE"),
      dict(at=16.55, big='#1 SONG', cap='OF 2026, WORLDWIDE'),
      dict(at=18.27, big='2022', cap="DJO · 'END OF BEGINNING' · OUT SINCE 2022")]
b = json.load(open('beats.json'))
open('film.js', 'w').write(open('film.tpl.js').read().replace('__TIMING__', json.dumps(T, ensure_ascii=False)).replace('__PHOTOS__', json.dumps(P))
    .replace('__SHOTS__', json.dumps(S)).replace('__STATES__', json.dumps(ST, ensure_ascii=False)).replace('__BEAT__', json.dumps({'offset': b['offset'], 'period': b['period']})))
print('ok', EC)
