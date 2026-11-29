import json, os
P={'office':'Alison Newman / CC BY-SA 4.0','parl':'Dietmar Rabich / CC BY-SA 4.0','melb':'William from Sydney / CC BY 2.0',
 'vote':'leo_puglisi6 / CC BY-SA 4.0','vote2':'leo_puglisi6 / CC BY-SA 4.0','parl2':'chee.hong / CC BY 2.0','melb2':'Dietmar Rabich / CC BY-SA 4.0',
 'carroll':'Philip Mallis / CC BY-SA 4.0','kirner2':'EmilysListAustralia / CC BY-SA 4.0','allan2':'Emily Kulich, Melbourne Press Club / CC BY-SA 4.0',
 'jw1':'We Did Creative / CC BY 3.0','jw2':'Parliament of Victoria','carroll4':'Philip Mallis / CC BY-SA 4.0'}
if os.path.exists('extra_photos.json'): P.update(json.load(open('extra_photos.json')))
P={k:{'src':f'img/{k}.jpg','credit':v} for k,v in P.items()}
T=json.load(open('timing.json'));L={l['id']:l for l in T['lines']}
l2,l3,l4,l5,l6=[L[k]['t0'] for k in ('l2','l3','l4','l5','l6')]
W1=os.environ.get('W1','office'); W2=os.environ.get('W2','office'); W3=os.environ.get('W3','office')
CAR=os.environ.get('CAR','carroll')
S=[dict(k=W1,t0=0,t1=2.2,z=[1.06,1.18],fx=0.5,fy=0.3,label='JESS WILSON',sub='Premier-elect of Victoria'),
   dict(k='parl',t0=2.2,t1=3.9,z=[1.0,1.14],fx=0.5,fy=0.45),
   dict(k=W2,t0=3.9,t1=5.5,z=[1.0,1.06],fx=0.5,fy=0.3,contain=True,label='JESS WILSON',sub='Liberal leader · member for Kew'),
   dict(k='melb',t0=5.5,t1=l2,z=[1.0,1.14],fx=0.5,fy=0.5,label='MELBOURNE · VICTORIA'),
   dict(k='vote',t0=l2,t1=8.5,z=[1.0,1.12],fx=0.5,fy=0.5,label='EARLY VOTING · MORDIALLOC'),
   dict(k='vote2',t0=8.5,t1=l3,z=[1.0,1.12],fx=0.6,fy=0.5),
   dict(k='parl2',t0=l3,t1=11.1,z=[1.0,1.14],fx=0.45,fy=0.5,label='PARLIAMENT OF VICTORIA'),
   dict(k='melb2',t0=11.1,t1=l4,z=[1.0,1.12],fx=0.5,fy=0.5),
   dict(k=CAR,t0=l4,t1=l5,z=[1.05,1.15],fx=0.5,fy=0.2,label='BEN CARROLL',sub='Labor leader & premier'),
   dict(k=W3,t0=l5,t1=l6,z=[1.0,1.1],fx=0.5,fy=0.3)]
b=json.load(open('beats.json'))
open('film.js','w').write(open('film.tpl.js').read().replace('__TIMING__',json.dumps(T,ensure_ascii=False)).replace('__PHOTOS__',json.dumps(P)).replace('__SHOTS__',json.dumps(S)).replace('__BEAT__',json.dumps({'offset':b['offset'],'period':b['period']})))
