import json
T = json.load(open('timing.json'))
P = {'crack': 'Thomas Dumortier / Unsplash', 'chalk': 'Arno Senoner / Unsplash', 'phone': 'Darya Ezerskaya / Unsplash',
     'altman': 'Village Global / CC BY 2.0', 'amodei': 'TechCrunch / CC BY 2.0', 'servers': 'Matthieu Beaumont / Unsplash',
     'padlock': 'Philipp Deus / Unsplash', 'nsa': 'NSA / public domain', 'code': 'Markus Spiske / Unsplash',
     'ibmq': 'Lars Ploughman / CC BY-SA 2.0', 'rusty': 'Ower Yonder / Unsplash'}
P = {k: {'src': f'img/2026-12-06_W_{k}.jpg', 'credit': v} for k, v in P.items()}
EC = [l for l in T['lines'] if l['id'] == 'l7'][0]['t0'] - 0.25
spec = [('crack', 0, .5, .5, [1.0, 1.14]), ('chalk', 2.2, .5, .4, [1.0, 1.12]), ('phone', 3.45, .45, .45, [1.0, 1.12]),
        ('altman', 4.72, .5, .42, [1.0, 1.1]), ('amodei', 5.55, .5, .12, [1.0, 1.1]), ('servers', 7.3, .5, .5, [1.0, 1.14]),
        ('padlock', 9.45, .5, .5, [1.0, 1.14]), ('nsa', 11.7, .3, .5, [1.0, 1.12]), ('code', 13.2, .5, .5, [1.0, 1.12]),
        ('ibmq', 15.2, .5, .3, [1.0, 1.12]), (None, 16.95, .5, .5, [1, 1]), ('rusty', 19.45, .5, .45, [1.0, 1.14])]
S = []
for i, (k, t0, fx, fy, z) in enumerate(spec):
    t1 = spec[i + 1][1] if i + 1 < len(spec) else EC
    S.append(dict(k=k, t0=t0, t1=round(t1, 3), z=z, fx=fx, fy=fy))
ST = [dict(at=None, big='2 AI LABS', size=230, cap="FOUND CRACKS IN THE INTERNET'S MATH"),
      dict(at=2.2, big='THE MATH', white=True, cap='BEHIND INTERNET ENCRYPTION'),
      dict(at=3.45, big='ENCRYPTION', cap='LOGINS · BANK TRANSFERS · UPDATES'),
      dict(at=4.72, big='OPENAI', white=True, cap='CEO SAM ALTMAN', top=880),
      dict(at=5.55, big='ANTHROPIC', white=True, cap='CEO DARIO AMODEI', top=880),
      dict(at=7.3, big='UNRELEASED', cap='AI MODELS SPOTTED THE WEAKNESSES'),
      dict(at=9.45, big='WHICH ONES?', cap='THE ALGORITHMS ARE NOT NAMED'),
      dict(at=11.7, big='NSA · CISA', white=True, cap='US CYBER AGENCIES · 2 DEC 2026'),
      dict(at=13.2, big='NO IMMEDIATE THREAT', cap='NIST POST-QUANTUM STANDARDS UNAFFECTED'),
      dict(at=15.2, big='POST-QUANTUM', white=True, cap='NEW LOCKS FOR THEIR OWN SYSTEMS'),
      dict(at=16.95, big='1ST HALF 2027', cap='OPENAI + ANTHROPIC MOVE EARLY'),
      dict(at=19.45, big='ALWAYS THERE', cap='THE WEAKNESSES HAVE ALWAYS EXISTED')]
b = json.load(open('beats.json'))
open('film.js', 'w').write(open('film.tpl.js').read().replace('__TIMING__', json.dumps(T, ensure_ascii=False)).replace('__PHOTOS__', json.dumps(P))
    .replace('__SHOTS__', json.dumps(S)).replace('__STATES__', json.dumps(ST, ensure_ascii=False)).replace('__BEAT__', json.dumps({'offset': b['offset'], 'period': b['period']})))
print('ok', EC)
