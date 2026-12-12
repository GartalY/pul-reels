import json
T=json.load(open('vo_timing.json'))
KEY={'Eight','awards','GTA','6','Game','Year.','story,','music,','sound','direction,','fans\'','vote.','Manni','Perez','Lucia.','loss?','Art','Direction,','Zelda:','Ocarina','Time.','Like','follow','Whyverse'}
BR={('l1','6'),('l1','night:'),('l2','Awards,'),('l3','Perez'),('l4','loss?'),('l4','Zelda:')}
out=[{'id':L['id'],'t0':L['t'],'t1':round(L['t']+L['d'],3),'words':[{'w':w,'t':a,'key':w in KEY,'br':(L['id'],w) in BR} for w,a,b in L['words']]} for L in T]
json.dump({'dur':json.load(open('total.json')),'lines':out},open('timing.json','w'),ensure_ascii=False)
print('ok')
