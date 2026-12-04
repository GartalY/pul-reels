import json
T=json.load(open('vo_timing.json'))
KEY={'Bitcoin','14%','guess?','hack.','ban.','Apple,','Google','Microsoft','quantum','encryption.','$200','billion','Like','follow','Whyverse'}
BR={('l4','Microsoft'),('l5','machines'),('l6','about')}
out=[{'id':L['id'],'t0':L['t'],'t1':round(L['t']+L['d'],3),'words':[{'w':w,'t':a,'key':w in KEY,'br':(L['id'],w) in BR} for w,a,b in L['words']]} for L in T]
dur=json.load(open('film.json'))['duration']
json.dump({'dur':dur,'lines':out},open('timing.json','w'),ensure_ascii=False)
print('ok')
