import json
T=json.load(open('vo_timing.json'))
KEY={'decades,','Netanyahu','58','50','Gadi','Eisenkot.','Eisenkot','first.','guess','why?','Morocco.','first','Mizrahi','Like','follow','Whyverse'}
BR={('l1','decades,'),('l2','50'),('l5','first')}
out=[{'id':L['id'],'t0':L['t'],'t1':round(L['t']+L['d'],3),'words':[{'w':w,'t':a,'key':w in KEY,'br':(L['id'],w) in BR} for w,a,b in L['words']]} for L in T]
json.dump({'dur':json.load(open('total.json')),'lines':out},open('/home/claude/reels/eisenkot/timing.json','w'),ensure_ascii=False)
print('ok')
