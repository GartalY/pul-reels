import json, os
os.chdir('/home/claude/reels/doomsday')
T = json.load(open('timing.json'))
W = lambda w, n=0: [x for l in T['lines'] for x in l['words'] if x['w'] == w][n]['t']
L = {l['id']: l for l in T['lines']}
CR = {'audience': ('', 'Jake Hills / Unsplash'),
      'marquee': ('', 'Justin Campbell / Unsplash'),
      'russo': ('Directors Joe & Anthony Russo, 2019', 'Gage Skidmore / CC BY-SA 2.0'),
      'neon': ('', 'Kitty Hutchinson / Unsplash'),
      'seats': ('', 'Rafi Mohammed / Unsplash'),
      'holland': ('Tom Holland, Spider-Man', 'Gage Skidmore / CC BY-SA 3.0'),
      'bars': ('', ''),
      'rdj14': ('Robert Downey Jr., 2014', 'Gage Skidmore / CC BY-SA 2.0'),
      'cast10': ('Downey Jr. (left) with the Avengers cast, 2010', 'rwoan / CC BY-SA 2.0'),
      'rdj09': ('Robert Downey Jr., 2009', 'Jasmin Hunter / CC BY 2.0')}
EC = L['l5']['t0'] - 0.25
# (key, t0, fx, fy, zoom, dark, fit, tint)
spec = [('audience', 0, .5, .55, [1.05, 1.18], .1, 0, 0),
        ('marquee', W('before') - .05, .5, .82, [1.3, 1.42], .1, 0, 0),
        ('russo', W('Doomsday') - .05, .5, .42, [1.0, 1.06], 0, 1, 0),
        ('neon', L['l2']['t0'] - .02, .6, .4, [1.0, 1.12], .1, 0, 0),
        ('seats', W('in', 1) - .05, .5, .5, [1.0, 1.1], 0, 0, 0),
        ('holland', L['l3']['t0'] - .02, .5, .3, [1.0, 1.08], 0, 0, 0),
        ('bars', W('Bigger', 1) - .05, .5, .5, [1, 1], 0, 0, 0),
        ('rdj14', W('Robert') - .05, .45, .3, [1.0, 1.1], .0, 0, 0),
        ('cast10', W('not') - .05, .07, .45, [1.0, 1.06], .05, 0, 0),
        ('rdj09', W('but') - .05, .5, .28, [1.0, 1.12], .15, 0, 1)]
P = {k[0]: {'src': f'img/{k[0]}.jpg', 'name': CR[k[0]][0], 'credit': CR[k[0]][1]} for k in spec if k[0] != 'bars'}
P['bars'] = {'name': '', 'credit': ''}
S = [dict(k=k, t0=round(t0, 3), t1=round(spec[i + 1][1] if i + 1 < len(spec) else EC, 3), z=z, fx=fx, fy=fy, dark=d, fit=f, tint=tn) for i, (k, t0, fx, fy, z, d, f, tn) in enumerate(spec)]
ST = [dict(at=None, big='$160M', size=300, cap='IN TICKETS · BEFORE IT OPENS'),
      dict(at=W('before') - .05, big='AVENGERS: DOOMSDAY', white=True, size=140, cap='MARVEL · DIRECTED BY THE RUSSO BROTHERS'),
      dict(at=W('Doomsday') - .05, big='OPENS FRIDAY', size=170, cap='IN US CINEMAS · 18 DECEMBER'),
      dict(at=L['l2']['t0'] - .02, big='BIGGEST PRESALE', size=150, cap='US OPENING WEEKEND · TRACKER ESTIMATE'),
      dict(at=W('in', 1) - .05, big='US RECORD', white=True, size=200, cap='PER GLOBAL BOX OFFICE'),
      dict(at=L['l3']['t0'] - .02, big='BRAND NEW DAY', white=True, size=160, cap='SPIDER-MAN · $150M PRESALES'),
      dict(at=W('Bigger', 1) - .05, hide=True),
      dict(at=W('Robert') - .05, big='ROBERT DOWNEY JR.', size=140, cap='IRON MAN · 2008 TO 2019'),
      dict(at=W('not') - .05, big='IRON MAN', white=True, x=True, size=200, cap='NOT THIS TIME'),
      dict(at=W('but') - .05, big='DOCTOR DOOM', size=170, cap='THE VILLAIN')]
b = json.load(open('beats.json'))
open('film.js', 'w').write(open('film.tpl.js').read().replace('__TIMING__', json.dumps(T, ensure_ascii=False)).replace('__PHOTOS__', json.dumps(P, ensure_ascii=False))
    .replace('__SHOTS__', json.dumps(S)).replace('__STATES__', json.dumps(ST, ensure_ascii=False)).replace('__BEAT__', json.dumps({'offset': b['offset'], 'period': b['period']})))
fj = json.load(open('film.json')); fj['duration'] = T['dur']; fj['poster'] = 0.3; fj['title'] = 'Avengers Doomsday presale record'; json.dump(fj, open('film.json', 'w'), indent=1)
print('ok', EC); [print(x['k'], x['t0'], x['t1']) for x in S]
