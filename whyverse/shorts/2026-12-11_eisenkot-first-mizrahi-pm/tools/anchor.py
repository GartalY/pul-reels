# snap phrase starts/ends to the measured pauses in vo.wav (silencedetect), words spread by weight inside each phrase
import json,re
T=json.load(open('timing.json'))
SAY={'58':14,'50':9}
wt=lambda x: SAY.get(x,len(re.sub(r'[^A-Za-z0-9]','',x))+1.5)
SEG={'l1':[(4,0.13,1.53),(11,1.92,4.83)],'l2':[(5,5.53,7.60),(8,7.96,9.12)],'l3':[(5,9.78,11.35),(9,11.66,12.50)],'l4':[(7,16.05,18.24)],'l5':[(5,18.78,19.92),(8,20.11,21.89)],'l6':[(6,22.78,24.64)]}
for L in T['lines']:
    i=0
    for end,a,b in SEG.get(L['id'],[]):
        ws=L['words'][i:end]; tot=sum(wt(w['w']) for w in ws); c=a
        for w in ws: w['t']=round(c,3); c+=(b-a)*wt(w['w'])/tot
        i=end
json.dump(T,open('timing.json','w'),ensure_ascii=False)
for L in T['lines']: print(' '.join(f"{w['w']}@{w['t']:.2f}" for w in L['words']))
