# snap phrase starts/ends to the measured pauses in vo.wav (silencedetect), words spread by weight inside each phrase
import json,re
T=json.load(open('timing.json'))
SAY={'6':4}
wt=lambda x: SAY.get(x,len(re.sub(r'[^A-Za-z0-9]','',x))+1.5)
SEG={'l1':[(5,0.13,1.41),(12,1.82,3.76)],'l2':[(4,4.53,5.39),(15,5.72,9.39)],'l3':[(3,10.03,10.67),(8,11.0,13.08)],'l4':[(3,13.78,14.73),(9,15.12,16.84),(12,17.18,18.27)],'l5':[(6,19.28,21.13)]}
for L in T['lines']:
    i=0
    for end,a,b in SEG.get(L['id'],[]):
        ws=L['words'][i:end]; tot=sum(wt(w['w']) for w in ws); c=a
        for w in ws: w['t']=round(c,3); c+=(b-a)*wt(w['w'])/tot
        i=end
json.dump(T,open('timing.json','w'),ensure_ascii=False)
for L in T['lines']: print(' '.join(f"{w['w']}@{w['t']:.2f}" for w in L['words']))
