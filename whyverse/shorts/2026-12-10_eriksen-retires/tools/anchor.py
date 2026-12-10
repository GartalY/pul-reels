# snap phrase starts/ends to the measured pauses in vo.wav (silencedetect), words spread by weight inside each phrase
import json,re
T=json.load(open('timing.json'))
SAY={'151':21,'2021,':16,'34.':11}
wt=lambda x: SAY.get(x,len(re.sub(r'[^A-Za-z0-9]','',x))+1.5)
SEG={'l2':[(3,3.03,4.14),(5,4.30,5.09)],'l3':[(2,5.78,6.75),(7,7.04,8.39)],'l4':[(3,9.03,9.82),(6,9.98,10.80)],'l5':[(5,11.53,13.27),(9,13.79,15.79),(13,15.99,16.81)],'l6':[(4,17.53,19.70),(7,20.05,20.87)]}
for L in T['lines']:
    i=0
    for end,a,b in SEG.get(L['id'],[]):
        ws=L['words'][i:end]; tot=sum(wt(w['w']) for w in ws); c=a
        for w in ws: w['t']=round(c,3); c+=(b-a)*wt(w['w'])/tot
        i=end
json.dump(T,open('timing.json','w'),ensure_ascii=False)
for L in T['lines']: print(' '.join(f"{w['w']}@{w['t']:.2f}" for w in L['words']))
