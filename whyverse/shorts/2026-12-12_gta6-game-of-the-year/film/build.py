import json, os
T = json.load(open('timing.json'))
W = lambda w, n=0: [x for l in T['lines'] for x in l['words'] if x['w'] == w][n]['t']
L = {l['id']: l for l in T['lines']}
CR = {'miami': ('Miami, the real Vice City', 'Valeriia Neganova / Unsplash'), 'vcdown': ('GTA VI promotion, Downtown Miami', 'Phillip Pessar / CC BY 4.0'),
      'theater': ('Peacock Theater, Los Angeles', 'Benoît Prieur / CC0'), 'keighley': ('The Game Awards stage', 'Zion Grassl / CC BY-SA 4.0'),
      'mic': ('', 'Leo Wieling / Unsplash'), 'aud': ('The Game Awards audience', 'Zion Grassl / CC BY-SA 4.0'),
      'perez': ('Manni L. Perez (left) and Dylan Rourke', 'Henrirtw / CC0'), 'vcbrick': ('GTA VI promotion, Brickell, Miami', 'Phillip Pessar / CC BY 4.0'),
      'interior': ('Inside the Peacock Theater', 'Matthew Field / CC BY-SA 3.0'), 'rnorth': ('Rockstar North studio, Edinburgh', 'Chabe01 / CC BY-SA 4.0'),
      'ocarina': ('An ocarina', 'Alvaro Marques Hijazo / CC BY-SA 4.0'), 'n64': ('Nintendo 64, home of the 1998 original', 'Evan-Amos / public domain')}
EC = L['l5']['t0'] - 0.25
# (key, t0, fx, fy, zoom, dark, fit)
spec = [('miami', 0, .5, .45, [1.06, 1.16], .1, 0), ('vcdown', W('GTA') - .05, .5, .44, [1.0, 1.1], .05, 1),
        ('theater', L['l2']['t0'] - .25, .5, .5, [1.0, 1.1], .15, 0), ('keighley', W('it') - .05, .5, .35, [1.0, 1.1], .1, 0),
        ('mic', W('sound') - .05, .5, .45, [1.0, 1.12], .2, 0), ('aud', W('and', 1) - .05, .5, .5, [1.0, 1.1], .15, 0),
        ('perez', L['l3']['t0'] - .25, .3, .22, [1.0, 1.05], .05, 0), ('vcbrick', W('as') - .05, .5, .44, [1.0, 1.1], .05, 1),
        ('interior', L['l4']['t0'] - .25, .5, .5, [1.0, 1.1], .2, 0), ('rnorth', W('Art') - .05, .5, .5, [1.0, 1.1], .15, 0),
        ('ocarina', W('Zelda:') - .05, .5, .44, [1.0, 1.12], .22, 1), ('n64', W('Time.') - .05, .5, .44, [1.0, 1.1], .22, 1)]
spec = [x for x in spec if os.path.exists(f'img/{x[0]}.jpg')]
P = {k[0]: {'src': f'img/{k[0]}.jpg', 'name': CR[k[0]][0], 'credit': CR[k[0]][1]} for k in spec}
S = [dict(k=k, t0=round(t0, 3), t1=round(spec[i + 1][1] if i + 1 < len(spec) else EC, 3), z=z, fx=fx, fy=fy, dark=d, fit=f) for i, (k, t0, fx, fy, z, d, f) in enumerate(spec)]
ST = [dict(at=None, big='8 AWARDS', size=210, cap='GTA 6 · IN ONE NIGHT'),
      dict(at=W('GTA') - .05, big='GAME OF THE YEAR', size=150, cap='GRAND THEFT AUTO VI'),
      dict(at=L['l2']['t0'] - .25, big='THE GAME AWARDS', white=True, size=150, cap='LOS ANGELES · 10 DECEMBER 2026'),
      dict(at=W('it') - .05, big='SWEEP', size=190, cap='STORY · MUSIC · SOUND · DIRECTION'),
      dict(at=W('and', 1) - .05, big="PLAYERS' VOICE", white=True, size=150, cap="THE FANS' VOTE"),
      dict(at=L['l3']['t0'] - .25, big='MANNI L. PEREZ', size=140, y=1020, cap='BEST PERFORMANCE · AS LUCIA'),
      dict(at=L['l4']['t0'] - .25, big='1 LOSS', white=True, size=200, cap='BEST ART DIRECTION'),
      dict(at=W('Zelda:') - .05, big='ZELDA', size=200, cap='OCARINA OF TIME · THE NEW REMAKE')]
b = json.load(open('beats.json'))
open('film.js', 'w').write(open('film.tpl.js').read().replace('__TIMING__', json.dumps(T, ensure_ascii=False)).replace('__PHOTOS__', json.dumps(P, ensure_ascii=False))
    .replace('__SHOTS__', json.dumps(S)).replace('__STATES__', json.dumps(ST, ensure_ascii=False)).replace('__BEAT__', json.dumps({'offset': b['offset'], 'period': b['period']})))
fj = json.load(open('film.json')); fj['duration'] = T['dur']; fj['poster'] = 0.3; json.dump(fj, open('film.json', 'w'), indent=1)
print('ok', EC); [print(x['k'], x['t0'], x['t1']) for x in S]
