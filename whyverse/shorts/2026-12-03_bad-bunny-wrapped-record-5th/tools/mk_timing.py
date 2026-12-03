import json
T=json.load(open('vo_timing.json'))
KEY={'19.5','billion','Bad','Bunny','record','fifth','Drake,','Taylor','Swift,','Weeknd','BTS.','40%','non-Spanish-speaking','twist?','Djo\'s','End','Beginning,','2022.','Like','follow','Whyverse'}
BR={('l1','streams.'),('l3','streams'),('l4','song,'),('l4','Beginning,')}
out=[{'id':L['id'],'t0':L['t'],'t1':round(L['t']+L['d'],3),'words':[{'w':w,'t':a,'key':w in KEY,'br':(L['id'],w) in BR} for w,a,b in L['words']]} for L in T]
dur=json.load(open('/home/claude/reels/wrapped/film.json'))['duration']
json.dump({'dur':dur,'lines':out},open('/home/claude/reels/wrapped/timing.json','w'),ensure_ascii=False)
print('ok')
