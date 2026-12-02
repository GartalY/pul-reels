import json
T=json.load(open('vo_timing.json')); D={l[1]:l[2] for l in json.load(open('lines.json'))}
# display word -> index of the say-word it starts at
IDX={'l1':[0,1,2,3,4,5,6,7,8,12,13],'l3':[0,1,2,3,4,9,10,11,12,13,14],'l5':[0,1,2,3,4,5,7,8,9,10]}
KEY={'Warren','Buffett','96,','150','billion','first','stock','11.','31,500-dollar','Omaha','70','Berkshire','Hathaway','trillion-dollar','99%','away.','Like','follow','Whyverse'}
BR={('l3','house'),('l4','Hathaway'),('l5','give')}
out=[]
for L in T:
    dw=D[L['id']].split(); sw=L['words']; ix=IDX.get(L['id'],list(range(len(dw))))
    assert len(ix)==len(dw),(L['id'],len(ix),len(dw))
    out.append({'id':L['id'],'t0':L['t'],'t1':round(L['t']+L['d'],3),'words':[{'w':w,'t':sw[i][1],'key':w in KEY,'br':(L['id'],w) in BR} for w,i in zip(dw,ix)]})
json.dump({'dur':28.8,'lines':out},open('/home/claude/reels/buffett/timing.json','w'),ensure_ascii=False)
for o in out: print(o['t0'],' '.join(f"{w['w']}{'*' if w['key'] else ''}@{w['t']:.2f}" for w in o['words']))
