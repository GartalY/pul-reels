import json
T = json.load(open('timing.json'))
P = {'coins': 'Erling Løken Andersen / Unsplash', 'redchart': 'lonely blue / Unsplash', 'phone': 'Amirali Parsa / Unsplash', 'padlock': 'FlyD / Unsplash',
     'applepark': 'Carles Rabada / Unsplash', 'google': 'Runner1928 / CC BY-SA 3.0', 'ms': 'Jiaqian AirplaneFan / CC BY 3.0', 'nsa': 'National Security Agency / public domain',
     'quantum': 'Planet Volumes / Unsplash (3D render)', 'code': 'Ilya Pavlov / Unsplash', 'nsa2': 'Trevor Paglen / CC0', 'goldbtc': 'Traxer / Unsplash', 'station': 'Behnam Norouzi / Unsplash'}
FILE = {'google': 'wm4', 'ms': 'wm5', 'nsa': 'wm2', 'nsa2': 'wm1'}
P = {k: {'src': f'img/btc_1204_{FILE.get(k, k)}.jpg', 'credit': v} for k, v in P.items()}
EC = [l for l in T['lines'] if l['id'] == 'l7'][0]['t0'] - 0.25
spec = [('coins', 0, .5, .55, [1.0, 1.14]), ('redchart', 1.25, .5, .5, [1.0, 1.12]), ('phone', 3.0, .45, .4, [1.0, 1.1]), ('cd', 4.6, .5, .5, [1, 1]),
        ('padlock', 8.15, .62, .4, [1.0, 1.12]), ('applepark', 10.45, .45, .5, [1.0, 1.12]), ('google', 11.25, .5, .5, [1.0, 1.1]), ('ms', 11.9, .55, 0.0, [1.65, 1.75]),
        ('nsa', 12.55, .5, .5, [1.0, 1.12]), ('quantum', 13.4, .5, .5, [1.0, 1.12]), ('code', 15.0, .4, .5, [1.0, 1.12]), ('nsa2', 17.2, .5, .5, [1.0, 1.12]),
        ('goldbtc', 19.45, .5, .4, [1.0, 1.14]), ('station', 21.4, .6, .62, [1.15, 1.28])]
S = []
for i, (k, t0, fx, fy, z) in enumerate(spec):
    t1 = spec[i + 1][1] if i + 1 < len(spec) else EC
    S.append(dict(k=k, t0=t0, t1=round(t1, 3), z=z, fx=fx, fy=fy))
ST = [dict(at=None, big='−14%', cap='BITCOIN · ONE DAY · GUESS WHY?'),
      dict(at=3.0, big='WHY?', white=True, cap='YOUR GUESS? COMMENT BELOW'),
      dict(at=4.6, big='', hide=True, cap=''),
      dict(at=8.25, big='HACK?', white=True, cap='NO — NOTHING WAS HACKED'),
      dict(at=9.06, big='BAN?', white=True, cap='NO — NOT A BAN EITHER'),
      dict(at=10.5, big='8 TECH GIANTS', white=True, cap='APPLE · GOOGLE · MICROSOFT + 5 MORE'),
      dict(at=12.6, big='NSA', cap='THEY BACKED A US WARNING ON ENCRYPTION'),
      dict(at=13.45, big='QUANTUM', cap="COMPUTERS THAT COULD CRACK TODAY'S CODES"),
      dict(at=15.0, big='NOT YET', white=True, cap='A FUTURE THREAT, NOT A CURRENT ONE'),
      dict(at=17.65, big='ENCRYPTION', cap='THE MATH THAT PROTECTS BITCOIN WALLETS'),
      dict(at=19.5, big='$200B', pre='$', count=200, post='B', cdur=1.1, cap='CRYPTO VALUE GONE IN 24 HOURS'),
      dict(at=21.45, big='UNDER $2T', white=True, cap='WHOLE CRYPTO MARKET · FIRST TIME SINCE 2024')]
CD = {'ticks': [4.75, 5.75, 6.75, 7.75]}
b = json.load(open('beats.json'))
open('film.js', 'w').write(open('film.tpl.js').read().replace('__TIMING__', json.dumps(T, ensure_ascii=False)).replace('__PHOTOS__', json.dumps(P))
    .replace('__SHOTS__', json.dumps(S)).replace('__STATES__', json.dumps(ST, ensure_ascii=False)).replace('__CD__', json.dumps(CD)).replace('__BEAT__', json.dumps({'offset': b['offset'], 'period': b['period']})))
print('ok', EC)
