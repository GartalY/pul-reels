import json
T=json.load(open('vo_timing.json'))
KEY={'116','years','Naomi','Whitehead','oldest','Georgia','1910,','Titanic','Ethel','Caterham,','117.','first','American','ten','Like','follow','Whyverse'}
BR={('l1','old:'),('l1','Whitehead'),('l2','farm')}
out=[{'id':L['id'],'t0':L['t'],'t1':round(L['t']+L['d'],3),'words':[{'w':w,'t':a,'key':w in KEY,'br':(L['id'],w) in BR} for w,a,b in L['words']]} for L in T]
json.dump({'dur':json.load(open('total.json')),'lines':out},open('timing.json','w'),ensure_ascii=False)
print('ok')
