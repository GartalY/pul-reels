import json
T=json.load(open('vo_timing.json'))
KEY={'$168','billion.','Tesla\'s','biggest','ever.','SpaceX,','Musk,','merger','$3.5','trillion,','history.','price.','Like','follow','Whyverse'}
BR={('l1','billion.'),('l4','trillion,')}
out=[{'id':L['id'],'t0':L['t'],'t1':round(L['t']+L['d'],3),'words':[{'w':w,'t':a,'key':w in KEY,'br':(L['id'],w) in BR} for w,a,b in L['words']]} for L in T]
json.dump({'dur':26.24,'lines':out},open('/home/claude/reels/tesla/timing.json','w'),ensure_ascii=False)
print('ok')
