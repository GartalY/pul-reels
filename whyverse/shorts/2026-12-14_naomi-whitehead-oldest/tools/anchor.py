# snap phrase starts/ends to measured pauses in vo.wav (silencedetect -40 dB), words spread by weight inside each phrase
import json,re
T=json.load(open('timing.json'))
SAY={'116':9,'1910':7,'117':10}
wt=lambda x: SAY.get(x,len(re.sub(r'[^A-Za-z0-9]','',x))+1.5)
SEG={'l1':[(3,0.13,1.71),(5,2.15,3.16),(11,3.38,5.25)],'l2':[(7,6.03,8.31),(11,8.67,10.01)],'l3':[(8,10.78,13.38),(12,13.79,15.6)],'l4':[(9,16.28,18.68)],'l5':[(6,19.78,21.65)]}
for L in T['lines']:
    i=0
    for end,a,b in SEG.get(L['id'],[]):
        ws=L['words'][i:end]; tot=sum(wt(w['w']) for w in ws); c=a
        for w in ws: w['t']=round(c,3); c+=(b-a)*wt(w['w'])/tot
        i=end
json.dump(T,open('timing.json','w'),ensure_ascii=False)
for L in T['lines']: print(' '.join(f"{w['w']}@{w['t']:.2f}" for w in L['words']))
