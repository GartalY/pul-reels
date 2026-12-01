import json, shutil
shutil.copy('/home/claude/reels/work/timing.json', 'timing.json')
P = {'note10k': 'Parsa 2au (public domain)', 'dollar': 'US Government (public domain)', 'azadi': 'Bernard Gagnon / CC BY-SA 4.0',
     'note1k': 'Parsa 2au (public domain)', 'bazaar12': 'Antoine Taveneaux / CC BY-SA 4.0', 'oldbazaar': 'Babak Farrokhi / CC BY 2.0',
     'ferdowsi': 'GTVM92 / CC BY-SA 4.0', 'skyline': 'Julia Maudlin / CC BY 2.0', 'bankmuseum': 'ZarlokX / CC BY-SA 4.0'}
P = {k: {'src': f'img/{k}.jpg', 'credit': v} for k, v in P.items()}
T = json.load(open('timing.json')); L = {l['id']: l for l in T['lines']}
W = {}
for l in T['lines']:
    for w in l['words']: W.setdefault(w['w'], w['t'])
l2, l3, l4, l5, l6, l7 = [L[k]['t0'] for k in ('l2', 'l3', 'l4', 'l5', 'l6', 'l7')]
EC = l7 - 0.25
dollar = W['one'] - 0.1
S = [dict(k='note10k', t0=0, t1=dollar, z=[1.05, 1.15], fx=0.75, fy=0.5),
     dict(k='dollar', t0=dollar, t1=l2 - 0.1, z=[1.0, 1.12], fx=0.5, fy=0.5),
     dict(k='azadi', t0=l2 - 0.1, t1=5.2, z=[1.0, 1.12], fx=0.45, fy=0.5),
     dict(k='note1k', t0=5.2, t1=l3 - 0.1, z=[1.0, 1.12], fx=0.3, fy=0.5),
     dict(k='bazaar12', t0=l3 - 0.1, t1=9.35, z=[1.0, 1.12], fx=0.5, fy=0.5),
     dict(k='oldbazaar', t0=9.35, t1=l4 - 0.1, z=[1.0, 1.1], fx=0.5, fy=0.6),
     dict(k='ferdowsi', t0=l4 - 0.1, t1=l5 - 0.1, z=[1.0, 1.12], fx=0.4, fy=0.5),
     dict(k='skyline', t0=l5 - 0.1, t1=l6 - 0.1, z=[1.0, 1.12], fx=0.5, fy=0.3),
     dict(k='bankmuseum', t0=l6 - 0.1, t1=EC, z=[1.0, 1.14], fx=0.35, fy=0.55)]
b = json.load(open('beats.json'))
open('film.js', 'w').write(open('film.tpl.js').read().replace('__TIMING__', json.dumps(T, ensure_ascii=False)).replace('__PHOTOS__', json.dumps(P)).replace('__SHOTS__', json.dumps(S, ensure_ascii=False)).replace('__BEAT__', json.dumps({'offset': b['offset'], 'period': b['period']})))
print('ok', EC)
