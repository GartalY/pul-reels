import json,re
T=json.load(open('timing.json'))
wt=lambda x: {'1961,':14,'31st.':12}.get(x,len(re.sub(r'[^A-Za-z0-9]','',x))+1.5)
# (end_word_index_exclusive, start, end) segments from silencedetect -40 dB
SEG={'l1':[(2,0.13,1.02),(4,1.18,1.81)],'l2':[(6,2.53,4.60),(8,4.96,5.67),(14,6.0,7.6)],'l3':[(4,8.28,9.94),(6,10.17,11.41)],
     'l4':[(4,12.03,13.71),(11,14.09,15.92)],'l5':[(5,16.53,18.09),(9,18.27,19.41)],'l6':[(6,20.28,22.16)]}
for L in T['lines']:
    i=0
    for end,a,b in SEG.get(L['id'],[]):
        ws=L['words'][i:end]; tot=sum(wt(w['w']) for w in ws); c=a
        for w in ws: w['t']=round(c,3); c+=(b-a)*wt(w['w'])/tot
        i=end
json.dump(T,open('timing.json','w'),ensure_ascii=False)
for L in T['lines']: print(' '.join(f"{w['w']}@{w['t']:.2f}" for w in L['words']))
