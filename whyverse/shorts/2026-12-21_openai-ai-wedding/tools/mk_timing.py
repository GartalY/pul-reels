import json
T=json.load(open('vo_timing.json'))
KEY={'OpenAI','wedding.','15,000','poems','songs.','daughter.','colors.','paused','virtual','Like','follow','Whyverse'}
BR={('l4','AI')}
out=[{'id':L['id'],'t0':L['t'],'t1':round(L['t']+L['d'],3),'words':[{'w':w,'t':a,'key':w in KEY,'br':(L['id'],w) in BR} for w,a,b in L['words']]} for L in T]
json.dump({'dur':json.load(open('total.json')),'lines':out},open('timing.json','w'),ensure_ascii=False)
print('ok')
