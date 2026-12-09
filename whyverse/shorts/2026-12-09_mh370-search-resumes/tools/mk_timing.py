import json
T=json.load(open('vo_timing.json'))
KEY={'MH370','239','12','years','hunt','back.','December','6,','Indian','Ocean.','26','countries','never','found.','$70','million,','only','find','Like','follow','Whyverse'}
BR={('l1','vanished'),('l3','returned'),('l5','million,')}
out=[{'id':L['id'],'t0':L['t'],'t1':round(L['t']+L['d'],3),'words':[{'w':w,'t':a,'key':w in KEY,'br':(L['id'],w) in BR} for w,a,b in L['words']]} for L in T]
json.dump({'dur':25.49,'lines':out},open('/home/claude/reels/mh370/timing.json','w'),ensure_ascii=False)
print('ok')
