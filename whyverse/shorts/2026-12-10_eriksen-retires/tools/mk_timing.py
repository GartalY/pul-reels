import json
T=json.load(open('vo_timing.json'))
KEY={"Eriksen's",'stopped','retiring,','34.','2021,','one','shock','Eight','months','again.','collapsed','defibrillator','fired,','walked','off.','151','Denmark,','record.','Like','follow','Whyverse'}
BR={('l1','stopped'),('l5','defibrillator'),('l5','fired,'),('l6','Denmark,')}
out=[{'id':L['id'],'t0':L['t'],'t1':round(L['t']+L['d'],3),'words':[{'w':w,'t':a,'key':w in KEY,'br':(L['id'],w) in BR} for w,a,b in L['words']]} for L in T]
json.dump({'dur':json.load(open('total.json')),'lines':out},open('/home/claude/reels/eriksen/timing.json','w'),ensure_ascii=False)
print('ok')
