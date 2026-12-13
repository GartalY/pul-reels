import json, os
os.chdir('/home/claude/reels/geminids')
T = json.load(open('timing.json'))
W = lambda w, n=0: [x for l in T['lines'] for x in l['words'] if x['w'] == w][n]['t']
L = {l['id']: l for l in T['lines']}
CR = {'fireball': ('A Geminid over Yunnan, China, 2022', 'Jianfeng Dai / IAU OAE / CC BY 4.0'),
      'kitt': ('Geminids over Kitt Peak, Arizona', 'KPNO/NOIRLab/NSF/AURA/R. Sparks / CC BY 4.0'),
      'neowise': ('A comet: NEOWISE, 2020', 'Cristofer Maximilian / Unsplash'),
      'trona': ('Geminids over the Trona Pinnacles, California', 'Matthew Dillon / CC BY 4.0'),
      'radar': ('3200 Phaethon by radar, 2017', 'Arecibo Observatory/NASA/NSF'),
      'rock': ('Phaethon (illustration)', ''),
      'winter': ('', 'Alex Meta / Unsplash'),
      'third': ('Geminid meteor shower, China', 'Hao Yin / IAU OAE / CC BY 4.0'),
      'moon': ('', 'DL314 Lin / Unsplash'),
      'watcher': ('', 'Klemen Vrankar / Unsplash'),
      'car': ('', 'Jefferson Sees / Unsplash')}
EC = L['l6']['t0'] - 0.25
# (key, t0, fx, fy, zoom, dark, fit)
spec = [('third', 0, .5, .3, [1.04, 1.16], .05, 0), ('kitt', W('The') - .05, .55, .45, [1.0, 1.1], .05, 0),
        ('neowise', L['l2']['t0'] - .25, .5, .4, [1.0, 1.1], .05, 0), ('trona', W('These') - .05, .45, .4, [1.0, 1.1], .1, 0),
        ('radar', W('asteroid:') - .05, .5, .3, [1.0, 1.08], .3, 1), ('rock', W('over') - .25, .5, .5, [1, 1], 0, 0),
        ('winter', L['l4']['t0'] - .25, .5, .4, [1.0, 1.12], .1, 0), ('fireball', W('our') - .05, .5, .35, [1.0, 1.1], .05, 0),
        ('moon', L['l5']['t0'] - .25, .5, .4, [1.0, 1.12], .05, 0), ('watcher', W('look') - .05, .5, .45, [1.0, 1.08], .05, 0),
        ('car', W('3') - .05, .5, .45, [1.0, 1.08], .1, 0)]
spec = [x for x in spec if x[0] == 'rock' or os.path.exists(f'img/{x[0]}.jpg')]
P = {k[0]: {'src': f'img/{k[0]}.jpg', 'name': CR[k[0]][0], 'credit': CR[k[0]][1]} for k in spec if k[0] != 'rock'}
P['rock'] = {'name': CR['rock'][0], 'credit': ''}
S = [dict(k=k, t0=round(t0, 3), t1=round(spec[i + 1][1] if i + 1 < len(spec) else EC, 3), z=z, fx=fx, fy=fy, dark=d, fit=f) for i, (k, t0, fx, fy, z, d, f) in enumerate(spec)]
ST = [dict(at=None, big='60', size=330, cap='UP TO · SHOOTING STARS PER HOUR'),
      dict(at=W('The') - .05, big='GEMINIDS', size=200, cap='PEAK TONIGHT · 13 → 14 DECEMBER'),
      dict(at=L['l2']['t0'] - .25, big='COMETS', white=True, size=200, cap='WHERE MOST METEOR SHOWERS COME FROM'),
      dict(at=W('asteroid:') - .05, big='ASTEROID', size=200, cap='NOT A COMET'),
      dict(at=W('Phaethon,') - .05, big='3200 PHAETHON', size=150, cap='THE GEMINIDS\' PARENT'),
      dict(at=W('over') - .25, big='3+ MILES', size=200, cap='ABOUT 5 KILOMETRES WIDE', y=1000),
      dict(at=L['l4']['t0'] - .25, big='DUST → LIGHT', white=True, size=170, cap='EARTH CROSSES ITS DUST TRAIL'),
      dict(at=L['l5']['t0'] - .25, big='DARK SKY', white=True, size=190, cap='THE MOON SETS EARLY TONIGHT'),
      dict(at=W('look') - .05, big='≈ 3 A.M.', size=220, cap='BEST TIME · YOUR LOCAL TIME')]
b = json.load(open('beats.json'))
open('film.js', 'w').write(open('film.tpl.js').read().replace('__TIMING__', json.dumps(T, ensure_ascii=False)).replace('__PHOTOS__', json.dumps(P, ensure_ascii=False))
    .replace('__SHOTS__', json.dumps(S)).replace('__STATES__', json.dumps(ST, ensure_ascii=False)).replace('__BEAT__', json.dumps({'offset': b['offset'], 'period': b['period']})))
fj = json.load(open('film.json')); fj['duration'] = T['dur']; fj['poster'] = 0.3; json.dump(fj, open('film.json', 'w'), indent=1)
print('ok', EC); [print(x['k'], x['t0'], x['t1']) for x in S]
