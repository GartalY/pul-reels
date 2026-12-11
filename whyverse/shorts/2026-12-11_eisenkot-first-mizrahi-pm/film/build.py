import json, os
T = json.load(open('timing.json'))
W = lambda w, n=0: [x for l in T['lines'] for x in l['words'] if x['w'] == w][n]['t']
L = {l['id']: l for l in T['lines']}
CR = {'n1': ('Benjamin Netanyahu', 'Avi Ohayon / CC BY-SA 3.0'), 'n3': ('Benjamin Netanyahu', "Prime Minister's Office of India / GODL-India"),
      'k2b': ('The Knesset, Jerusalem', 'Clema12 / CC BY-SA 4.0'), 'k1': ('The Knesset plenum', 'IPPA / CC BY 4.0'),
      'e1': ('Gadi Eisenkot', 'Yahav Trudler / CC BY-SA 3.0'), 'e4b': ('Gadi Eisenkot, army chief, 2015', 'D. Myles Cullen / CC BY 2.0'),
      'e2': ('Gadi Eisenkot', 'Ronen Horesh / CC BY-SA 4.0'), 'e3': ('Gadi Eisenkot, 1978', 'IDF Spokesperson / CC BY-SA 3.0'),
      'mor': ('Morocco', 'Mounir Abdi / Unsplash'), 'tib': ('Tiberias, Israel', 'Ian Scott / CC BY-SA 2.0'),
      'e5': ('The new cabinet, 10 Dec 2026', 'Avi Ohayon / public domain'), 'e6': ('Gadi Eisenkot', 'Elad Malka / CC BY-SA 3.0')}
EC = L['l6']['t0'] - 0.25
CD0 = W('why?') + 0.45
# (key, t0, fx, fy, zoom, dark, fit)
spec = [('n1', 0, .5, .3, [1.08, 1.16], .05, 0), ('n3', W('Netanyahu') - .05, .5, .3, [1.0, 1.1], .1, 0),
        ('k2b', L['l2']['t0'] - .3, .5, .45, [1.0, 1.1], .15, 0), ('k1', W('58') - .05, .5, .5, [1.0, 1.12], .2, 0),
        ('e1', W('Gadi') - .1, .5, .3, [1.0, 1.1], .05, 0), ('e4b', L['l3']['t0'] - .1, .0, .4, [1.0, 1.1], .1, 0),
        ('e2', W('Can') - .1, .5, .3, [1.0, 1.1], .1, 0), ('e3', CD0 - .05, .5, .34, [1.0, 1.1], .45, 1),
        ('mor', L['l4']['t0'] - .1, .5, .5, [1.0, 1.12], .15, 0), ('tib', W('Israel') - .1, .72, .4, [1.0, 1.12], .1, 0),
        ('e5', L['l5']['t0'] - .1, .5, .42, [1.0, 1.08], .05, 1), ('e6', W('Mizrahi') - .05, .5, .35, [1.0, 1.12], .05, 0)]
spec = [x for x in spec if os.path.exists(f'img/{x[0]}.jpg')]
P = {k[0]: {'src': f'img/{k[0]}.jpg', 'name': CR[k[0]][0], 'credit': CR[k[0]][1]} for k in spec}
S = [dict(k=k, t0=round(t0, 3), t1=round(spec[i + 1][1] if i + 1 < len(spec) else EC, 3), z=z, fx=fx, fy=fy, dark=d, fit=f) for i, (k, t0, fx, fy, z, d, f) in enumerate(spec)]
ST = [dict(at=None, big='NETANYAHU OUT', size=170, cap='AFTER NEARLY 2 DECADES IN POWER'),
      dict(at=W('Netanyahu') - .05, big='19 YEARS', white=True, cap="IN TOTAL · ISRAEL'S LONGEST-SERVING PM"),
      dict(at=L['l2']['t0'] - .3, big='KNESSET VOTE', size=170, cap='THURSDAY, 10 DECEMBER 2026'),
      dict(at=W('58') - .05, big='58–50', white=True, cap='58 FOR · 50 AGAINST · 12 DID NOT VOTE'),
      dict(at=W('Gadi') - .1, big='GADI EISENKOT', size=150, cap="ISRAEL'S 15TH PRIME MINISTER"),
      dict(at=L['l3']['t0'] - .1, big='A FIRST', white=True, cap='ARMY CHIEF 2015 TO 2019 · NOW PM'),
      dict(at=W('Can') - .1, big='GUESS WHY?', size=170, cap='YOUR GUESS? COMMENT BELOW'),
      dict(at=CD0, countdown=True, big='3', cap='YOUR GUESS?'),
      dict(at=L['l4']['t0'] - .1, big='MOROCCO', cap='WHERE HIS PARENTS CAME FROM'),
      dict(at=W('Israel') - .1, big='TIBERIAS', white=True, cap='HE GREW UP HERE AND IN EILAT'),
      dict(at=L['l5']['t0'] - .1, big='SWORN IN', white=True, cap="10 DEC 2026 · ISRAEL'S 38TH GOVERNMENT"),
      dict(at=W('Mizrahi') - .05, big='1ST MIZRAHI PM', size=150, cap='ROOTS IN NORTH AFRICA & THE MIDDLE EAST')]
b = json.load(open('beats.json'))
open('film.js', 'w').write(open('film.tpl.js').read().replace('__TIMING__', json.dumps(T, ensure_ascii=False)).replace('__PHOTOS__', json.dumps(P, ensure_ascii=False))
    .replace('__SHOTS__', json.dumps(S)).replace('__STATES__', json.dumps(ST, ensure_ascii=False)).replace('__BEAT__', json.dumps({'offset': b['offset'], 'period': b['period']})))
fj = json.load(open('film.json')); fj['duration'] = T['dur']; fj['poster'] = 0.3; fj['title'] = 'Eisenkot first Mizrahi PM'; json.dump(fj, open('film.json', 'w'), indent=1)
print('ok', EC, CD0); [print(x['k'], x['t0'], x['t1']) for x in S]
