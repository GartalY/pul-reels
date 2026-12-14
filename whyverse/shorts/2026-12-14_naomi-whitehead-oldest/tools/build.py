import json, os
os.chdir('/home/claude/reels/whitehead')
T = json.load(open('timing.json'))
W = lambda w, n=0: [x for l in T['lines'] for x in l['words'] if x['w'] == w][n]['t']
L = {l['id']: l for l in T['lines']}
CR = {'now': ('Naomi Whitehead at her 116th birthday, 2026', 'her family / LongeviQuest'),
      'stpaul': ('Naomi Whitehead, Greenville, Pennsylvania', "St. Paul's Senior Living Community"),
      'cake': ('', 'Duncan Kidd / Unsplash'),
      'farm': ('', 'Alla Kemelmakher / Unsplash'),
      'kid': ('Naomi as a little girl, about 1914', 'public domain / Wikimedia Commons'),
      'titanic': ('RMS Titanic, April 1912', 'F. G. O. Stuart / public domain'),
      'ethel': ('Ethel Caterham (1909-2026)', "Ethel's family / LongeviQuest"),
      'bars': ('', ''),
      'mushatt': ('Susannah Mushatt Jones, 2012', 'NY Daily News via Getty Images'),
      'field': ('', 'Jacob McGowin / Unsplash')}
EC = L['l5']['t0'] - 0.25
# (key, t0, fx, fy, zoom, dark, fit)
spec = [('now', 0, .52, .18, [1.04, 1.16], .05, 0), ('stpaul', W('Naomi') - .05, .5, .42, [1.0, 1.08], .0, 1),
        ('cake', W('is') - .05, .5, .85, [1.4, 1.55], .0, 0), ('farm', L['l2']['t0'] - .25, .5, .5, [1.0, 1.12], .1, 0),
        ('kid', W('in') - .05, .5, .42, [1.0, 1.06], 0, 1), ('titanic', W('before') - .05, .5, .5, [1.0, 1.1], .05, 0),
        ('ethel', L['l3']['t0'] - .25, .5, .42, [1.0, 1.06], 0, 1), ('bars', W('who') - .05, .5, .5, [1, 1], 0, 0),
        ('mushatt', L['l4']['t0'] - .25, .3, .3, [1.0, 1.1], .05, 0), ('field', W('ten') - .05, .5, .5, [1.0, 1.12], .1, 0)]
P = {k[0]: {'src': f'img/{k[0]}.jpg', 'name': CR[k[0]][0], 'credit': CR[k[0]][1]} for k in spec if k[0] != 'bars'}
P['bars'] = {'name': '', 'credit': ''}
S = [dict(k=k, t0=round(t0, 3), t1=round(spec[i + 1][1] if i + 1 < len(spec) else EC, 3), z=z, fx=fx, fy=fy, dark=d, fit=f) for i, (k, t0, fx, fy, z, d, f) in enumerate(spec)]
ST = [dict(at=None, big='116', size=330, cap="YEARS OLD · WORLD'S OLDEST PERSON"),
      dict(at=W('Naomi') - .05, big='NAOMI WHITEHEAD', size=150, cap='USA · CONFIRMED 11 DECEMBER 2026'),
      dict(at=L['l2']['t0'] - .25, big='GEORGIA', white=True, size=200, cap='BORN ON A FARM IN PATTERSON'),
      dict(at=W('1910,') - .1, big='1910', size=260, cap='BORN 26 SEPTEMBER'),
      dict(at=W('Titanic') - .05, big='1912', size=260, cap='THE TITANIC SINKS · NAOMI IS 1'),
      dict(at=L['l3']['t0'] - .25, big='ETHEL CATERHAM', white=True, size=150, cap='UK · DIED 10 DECEMBER, AGED 117'),
      dict(at=W('who') - .05, hide=True),
      dict(at=L['l4']['t0'] - .25, big='1ST AMERICAN', size=170, cap='SINCE SUSANNAH MUSHATT JONES, 2016'),
      dict(at=W('ten') - .05, big='10 YEARS', size=220, cap='SINCE AN AMERICAN HELD THE TITLE')]
b = json.load(open('beats.json'))
open('film.js', 'w').write(open('film.tpl.js').read().replace('__TIMING__', json.dumps(T, ensure_ascii=False)).replace('__PHOTOS__', json.dumps(P, ensure_ascii=False))
    .replace('__SHOTS__', json.dumps(S)).replace('__STATES__', json.dumps(ST, ensure_ascii=False)).replace('__BEAT__', json.dumps({'offset': b['offset'], 'period': b['period']})))
fj = json.load(open('film.json')); fj['duration'] = T['dur']; fj['poster'] = 0.3; fj['title'] = 'Naomi Whitehead 116'; json.dump(fj, open('film.json', 'w'), indent=1)
print('ok', EC); [print(x['k'], x['t0'], x['t1']) for x in S]
