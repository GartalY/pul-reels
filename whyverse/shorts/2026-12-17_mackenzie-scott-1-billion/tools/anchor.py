# snap phrase starts/ends to measured pauses in vo.wav (silencedetect -40 dB)
import json,re
T=json.load(open('timing.json'))
SAY={'$160':14}
wt=lambda x: SAY.get(x,len(re.sub(r'[^A-Za-z0-9]','',x))+1.5)
SEG={'l1':[(4,0.13,2.58),(6,2.77,3.71),(8,4.15,5.22)],'l2':[(6,6.03,8.07),(8,8.23,8.59),(9,8.86,9.38)],'l3':[(3,10.03,11.18),(6,11.45,12.17),(9,12.53,13.51)],
     'l4':[(2,14.28,14.90),(7,15.14,16.73),(11,17.25,18.45),(17,18.57,20.06)],'l5':[(6,21.03,22.90)]}
for L in T['lines']:
    i=0
    for end,a,b in SEG.get(L['id'],[]):
        ws=L['words'][i:end]; tot=sum(wt(w['w']) for w in ws); c=a
        for w in ws: w['t']=round(c,3); c+=(b-a)*wt(w['w'])/tot
        i=end
json.dump(T,open('timing.json','w'),ensure_ascii=False)
for L in T['lines']: print(' '.join(f"{w['w']}@{w['t']:.2f}" for w in L['words']))
