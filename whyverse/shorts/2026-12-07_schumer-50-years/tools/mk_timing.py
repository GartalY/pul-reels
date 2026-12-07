import json
T=json.load(open('vo_timing.json'))
KEY={'Schumer','23.','decades','Six','Assembly.','Eighteen','House.','thirty','Senate.','38','12.','76,','2028.','Like','follow','Whyverse'}
BR={('l1','won')}
BR=set()
out=[{'id':L['id'],'t0':L['t'],'t1':round(L['t']+L['d'],3),'words':[{'w':w,'t':a,'key':w in KEY,'br':(L['id'],w) in BR} for w,a,b in L['words']]} for L in T]
json.dump({'dur':26.24,'lines':out},open('/home/claude/reels/schumer/timing.json','w'),ensure_ascii=False)
print('ok')
