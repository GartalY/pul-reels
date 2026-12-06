import json
T=json.load(open('vo_timing.json'))
KEY={'AI','cracks','math','internet.','OpenAI','Anthropic','unreleased','locks?','won\'t','immediate','new','locks','mid-2027.','always','Like','follow','Whyverse'}
BR={('l1','cracks'),('l4','say'),('l5','switch')}
out=[{'id':L['id'],'t0':L['t'],'t1':round(L['t']+L['d'],3),'words':[{'w':w,'t':a,'key':w in KEY,'br':(L['id'],w) in BR} for w,a,b in L['words']]} for L in T]
dur=json.load(open('film.json'))['duration']
json.dump({'dur':dur,'lines':out},open('timing.json','w'),ensure_ascii=False)
print('ok')
