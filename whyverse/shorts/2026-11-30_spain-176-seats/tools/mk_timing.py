import json
T=json.load(open('vo_timing.json'))
MERGE={('l2','one'):('176',3,True),('l3','one'):('130.',3,True),('l4','thirty-three'):('33',1,True),('l4','fifty-two.'):('52.',1,True),('l5','one'):('116.',3,True),('l1','eight'):('8',1,True)}
KEY={'Pedro','Sánchez','Spain','years.','majority','Feijóo\'s','People\'s','Party','Vox','line.','Socialists','Feijóo','govern.','Like','follow','Whyverse'}
out=[]
for L in T:
    ws=L['words'];i=0;W=[]
    while i<len(ws):
        w=ws[i][0]; m=MERGE.get((L['id'],w))
        if m: W.append({'w':m[0],'t':ws[i][1],'key':m[2]}); i+=m[1]; continue
        W.append({'w':w,'t':ws[i][1],'key':w in KEY}); i+=1
    out.append({'id':L['id'],'t0':L['t'],'t1':round(L['t']+L['d'],3),'words':W})
json.dump({'dur':28.8,'lines':out},open('timing.json','w'),ensure_ascii=False)
for o in out: print(o['t0'],' '.join(f"{w['w']}{'*' if w['key'] else ''}@{w['t']:.2f}" for w in o['words']))
