import json
T=json.load(open('film/vo_timing.json'))
MERGE={('l1','thirty-six,'):('36,',1,True),('l3','twelve'):('12',1,True)}
KEY={'Jess','Wilson,','first','woman','elected','swept','12','years','lost','own','seat.','Neither','premier.','Like','follow','Whyverse'}
out=[]
for L in T:
    ws=L['words'];i=0;W=[]
    while i<len(ws):
        w=ws[i][0]; m=MERGE.get((L['id'],w))
        if m: W.append({'w':m[0],'t':ws[i][1],'key':m[2]}); i+=m[1]; continue
        W.append({'w':w,'t':ws[i][1],'key':w in KEY}); i+=1
    out.append({'id':L['id'],'t0':L['t'],'t1':round(L['t']+L['d'],3),'words':W})
json.dump({'dur':26.4,'lines':out},open('film/timing.json','w'),ensure_ascii=False)
for o in out: print(o['t0'],' '.join(f"{w['w']}{'*' if w['key'] else ''}@{w['t']:.2f}" for w in o['words']))
