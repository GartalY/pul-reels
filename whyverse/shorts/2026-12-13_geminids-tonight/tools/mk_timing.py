import json
T=json.load(open('vo_timing.json'))
KEY={'sixty','shooting','stars','Geminids','tonight.','comets.','asteroid:','Phaethon,','three','miles','dust','burns','Moon','early,','3','a.m.','Like','follow','Whyverse'}
BR={('l1','sixty')}
out=[{'id':L['id'],'t0':L['t'],'t1':round(L['t']+L['d'],3),'words':[{'w':w,'t':a,'key':w in KEY,'br':(L['id'],w) in BR} for w,a,b in L['words']]} for L in T]
json.dump({'dur':json.load(open('total.json')),'lines':out},open('timing.json','w'),ensure_ascii=False)
print('ok')
