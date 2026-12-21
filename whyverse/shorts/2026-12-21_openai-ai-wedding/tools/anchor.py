# snap phrase starts/ends to measured pauses in vo.wav (silencedetect -40 dB)
import json,re
T=json.load(open('timing.json'))
SAY={'15,000':15,'OpenAI':10,'AI':5}
wt=lambda x: SAY.get(x,len(re.sub(r'[^A-Za-z0-9]','',x))+1.5)
SEG={'l1':[(2,0.13,1.06),(9,1.31,3.54)],'l2':[(5,3.98,5.41)],'l3':[(3,5.98,6.76),(7,6.91,8.94),(11,9.33,10.67)],'l4':[(5,11.18,12.72),(10,13.03,14.07)],'l5':[(5,14.68,16.31),(8,16.55,17.45)],'l6':[(3,18.03,18.93),(6,19.08,20.28)],'l7':[(6,20.98,22.85)]}
for L in T['lines']:
    i=0
    for end,a,b in SEG.get(L['id'],[]):
        ws=L['words'][i:end]; tot=sum(wt(w['w']) for w in ws); c=a
        for w in ws: w['t']=round(c,3); c+=(b-a)*wt(w['w'])/tot
        i=end
json.dump(T,open('timing.json','w'),ensure_ascii=False)
for L in T['lines']: print(' '.join(f"{w['w']}@{w['t']:.2f}" for w in L['words']))
