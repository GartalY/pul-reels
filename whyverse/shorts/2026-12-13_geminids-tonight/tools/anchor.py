# snap phrase starts/ends to measured pauses in vo.wav (silencedetect -40 dB), words spread by weight inside each phrase
import json,re
T=json.load(open('timing.json'))
SAY={'3':5,'sixty':5}
wt=lambda x: SAY.get(x,len(re.sub(r'[^A-Za-z0-9]','',x))+1.5)
SEG={'l1':[(7,0.13,2.17),(11,2.59,4.06)],'l2':[(6,4.78,6.76)],'l3':[(5,7.53,8.92),(6,9.33,9.99),(10,10.17,11.44)],'l4':[(7,12.28,14.0)],'l5':[(4,14.78,15.79),(10,16.02,17.75)],'l6':[(6,18.78,20.65)]}
for L in T['lines']:
    i=0
    for end,a,b in SEG.get(L['id'],[]):
        ws=L['words'][i:end]; tot=sum(wt(w['w']) for w in ws); c=a
        for w in ws: w['t']=round(c,3); c+=(b-a)*wt(w['w'])/tot
        i=end
json.dump(T,open('timing.json','w'),ensure_ascii=False)
for L in T['lines']: print(' '.join(f"{w['w']}@{w['t']:.2f}" for w in L['words']))
