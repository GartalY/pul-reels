import json, os
P={'sanchez22':'European Union','sanchez_eu':'European Union / CC BY 4.0',
 'moncloa':'Luis García (Zaqarbal) / CC BY-SA 3.0 es','congreso':'Vickybol / CC BY-SA 3.0','hemiciclo':'Barcex / CC BY-SA 3.0',
 'feijoo':'Partido Popular (CC0)','leon':'Yvonnefm / CC BY-SA 4.0','abascal':'Vox España (CC0)',
 'sanchez3':'Pool Moncloa / Borja Puig de la Bellacasa','feijoo2':'Partido Popular de Cantabria / CC BY 2.0'}
P={k:{'src':f'img/{k}.jpg','credit':v} for k,v in P.items()}
T=json.load(open('timing.json'));L={l['id']:l for l in T['lines']}
W={w['w']:w['t'] for l in T['lines'] for w in l['words']}
l2,l3,l4,l5,l6,l7=[L[k]['t0'] for k in ('l2','l3','l4','l5','l6','l7')]
full0=l5-0.1; full1=W["Sánchez's"]-0.1; EC=l7-0.25
S=[dict(k='sanchez22',t0=0,t1=1.9,z=[1.02,1.12],fx=0.3,fy=0.0,dy=-260),
   dict(k='sanchez_eu',t0=1.9,t1=3.15,z=[1.0,1.12],fx=0.42,fy=0.3),
   dict(k='moncloa',t0=3.15,t1=l2,z=[1.0,1.12],fx=0.5,fy=0.5,label='LA MONCLOA · MADRID',sub="The prime minister's palace"),
   dict(k='congreso',t0=l2,t1=6.5,z=[1.0,1.12],fx=0.5,fy=0.5,label='CONGRESS OF DEPUTIES',sub='350 seats'),
   dict(k='hemiciclo',t0=6.5,t1=l3,z=[1.0,1.1],fx=0.5,fy=0.5),
   dict(k='feijoo',t0=l3,t1=10.4,z=[1.0,1.08],fx=0.5,fy=0.0,dy=-420,label='ALBERTO NÚÑEZ FEIJÓO',sub="People's Party (PP) leader"),
   dict(k='leon',t0=10.4,t1=l4,z=[1.0,1.12],fx=0.5,fy=0.5),
   dict(k='abascal',t0=l4,t1=W['52.']-0.05,z=[1.0,1.08],fx=0.5,fy=0.0,dy=-380,label='SANTIAGO ABASCAL',sub='Vox leader'),
   dict(k='sanchez3',t0=full1,t1=l6,z=[1.0,1.16],fx=0.5,fy=0.35,label='PEDRO SÁNCHEZ',sub='Socialist (PSOE) leader'),
   dict(k='feijoo2',t0=l6,t1=EC,z=[1.0,1.12],fx=0.45,fy=0.35,label='ALBERTO NÚÑEZ FEIJÓO')]
b=json.load(open('beats.json'))
open('film.js','w').write(open('film.tpl.js').read().replace('__TIMING__',json.dumps(T,ensure_ascii=False)).replace('__PHOTOS__',json.dumps(P)).replace('__SHOTS__',json.dumps(S,ensure_ascii=False)).replace('__BEAT__',json.dumps({'offset':b['offset'],'period':b['period']})))
print('ok')
