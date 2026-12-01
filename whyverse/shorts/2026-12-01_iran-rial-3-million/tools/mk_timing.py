import json
T=json.load(open('vo_timing.json'))
MERGE={('l1','Three'):('3',1,True),('l1','million'):('million',1,True),('l3','one'):('1.3',3,True),('l4','two'):('2',1,True),('l5','three'):('3',1,True)}
KEY={'rials,','dollar.','Iran\'s','rial,','lowest','ever.','million.','August,','Now,','half','Like','follow','Whyverse','year','savings'}
out=[]
for L in T:
    ws=L['words'];i=0;W=[]
    while i<len(ws):
        w=ws[i][0]; m=MERGE.get((L['id'],w))
        if m: W.append({'w':m[0],'t':ws[i][1],'key':m[2]}); i+=m[1]; continue
        W.append({'w':w,'t':ws[i][1],'key':w in KEY}); i+=1
    out.append({'id':L['id'],'t0':L['t'],'t1':round(L['t']+L['d'],3),'words':W})
json.dump({'dur':25.1,'lines':out},open('timing.json','w'),ensure_ascii=False)
for o in out: print(o['t0'],' '.join(f"{w['w']}{'*' if w['key'] else ''}@{w['t']:.2f}" for w in o['words']))
