import json,re
T=json.load(open('vo_timing.json'))
KEY={'Valli','92.','Four','Seasons:','number','one.','Jersey','Boys.','Grammy','2025,','90.','Like','follow','Whyverse'}
out=[{'id':L['id'],'t0':L['t'],'t1':round(L['t']+L['d'],3),'words':[{'w':w,'t':a,'key':w in KEY,'br':False} for w,a,b in L['words']]} for L in T]
SAY={'92.':7,'2025,':12,'90.':6}
wt=lambda x: SAY.get(x,len(re.sub(r'[^A-Za-z0-9]','',x))+1.5)
SEG={'l1':[(6,0.13,2.22)],'l2':[(7,2.69,4.61)],'l3':[(4,5.24,6.26),(11,6.59,8.90)],'l4':[(1,9.58,10.11),(9,10.32,12.06)],'l5':[(8,12.74,15.36)],'l6':[(7,16.03,18.41),(9,18.70,19.32)],'l7':[(6,20.03,21.90)]}
for L in out:
    i=0
    for end,a,b in SEG[L['id']]:
        ws=L['words'][i:end]; tot=sum(wt(w['w']) for w in ws); c=a
        for w in ws: w['t']=round(c,3); c+=(b-a)*wt(w['w'])/tot
        i=end
BR={('l2','sang'),('l5','became')}
for L in out:
    for w in L['words']: w['br']=(L['id'],w['w']) in BR
json.dump({'dur':json.load(open('total.json')),'lines':out},open('timing.json','w'),ensure_ascii=False)
for L in out: print(' '.join(f"{w['w']}@{w['t']:.2f}" for w in L['words']))
