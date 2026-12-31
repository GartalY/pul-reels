import numpy as np, subprocess, json
RAW='/home/claude/pul-reels/reels/arif/2026-12-31_3d_raw.mp3'; sr=48000
subprocess.run(['ffmpeg','-v','error','-y','-i',RAW,'-af','highpass=f=60,atempo=0.92','-ar',str(sr),'-ac','1','-c:a','pcm_f32le','audio/slow.wav'],check=True)
v=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i','audio/slow.wav','-f','f32le','-'],capture_output=True).stdout,np.float32)
# sentence gaps in the raw recording (silencedetect) -> cut in the middle, add a short pause
gaps=[(3.06,.33),(7.86,.30),(14.98,.35),(19.55,.33),(25.45,.35),(27.45,.30),(30.21,.33),(34.6,.35),(38.05,.33),(41.3,.33),(45.87,.33)]
LEAD=.12; out=[np.zeros(int(LEAD*sr),np.float32)]; last=0; f=int(.012*sr)
for g,p in gaps:
    c=int(g/.92*sr); s=v[last:c].copy(); s[-f:]*=np.linspace(1,0,f); 
    if last: s[:f]*=np.linspace(0,1,f)
    out+= [s,np.zeros(int(p*sr),np.float32)]; last=c
s=v[last:].copy(); s[:f]*=np.linspace(0,1,f); out.append(s); v2=np.concatenate(out); TAIL=3.0; v2=np.r_[v2,np.zeros(int(TAIL*sr),np.float32)]
D=np.floor(len(v2)/sr*60)/60; v2=v2[:int(D*sr)]
subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ac','1','-ar',str(sr),'-i','-','-c:a','pcm_f32le','audio/vo.wav'],input=v2.astype(np.float32).tobytes(),check=True)
T=lambda r: round(LEAD+r/.92+sum(p for g,p in gaps if g<r),2)
S=[(0,"Göygölün yerində bir vaxtlar|heç bir göl yox idi."),(3.24,"Burada meşəli,|dərin bir dərə uzanırdı"),(5.9,"və dibi ilə Ağsu çayı axırdı."),(8.14,"1139-cu ilin payızında"),(10.24,"Gəncəni dağıdan|çox güclü zəlzələ baş verdi"),(12.94,"və Kəpəz dağının bir tərəfi uçdu."),(15.2,"Nəhəng qayalar dərə boyu|aşağı sürüşüb"),(17.58,"çayın qarşısını|bənd kimi kəsdi."),(19.78,"Suyun getməyə yolu qalmadı,"),(21.6,"ona görə də dərə|yavaş-yavaş doldu"),(23.98,"və Göygöl yarandı."),(25.7,"İndi isə gölün içinə baxaq."),(27.7,"Onun ən dərin yeri|96 metrdir."),(30.42,"Orada üç Qız qalasını|üst-üstə qoysanız,"),(33.1,"üçü də suyun altında qalar."),(34.8,"Yaxınlıqdakı Maralgöl də|həmin zəlzələdən sonra yaranıb."),(38.24,"Kəpəzdə uçqunun izi isə|bu gün də aydın görünür."),(41.58,"Deməli, Azərbaycanın ən gözəl|göllərindən birini zəlzələ yaradıb."),(46.02,"Bəs siz Göygölü|ilin hansı fəslində görmüsünüz?")]
ts=[max(0,T(a)-.06) for a,_ in S]+[D]; ts[0]=0
M=dict(yox=2.48,burada=3.24,agsu=6.68,min=8.16,gence=10.24,verdi=12.4,kepez=13.12,ucdu=14.48,neheng=15.23,dere=16.24,bend=18.56,kesdi=19.04,suyun=19.8,yavas=22.64,doldu=23.36,goygol=24.36,yarandi=24.8,indi=25.72,baxaq=27.01,derin=28.36,doxsan=29.08,orada=30.44,uc=30.92,ust=31.84,ucu=33.12,yaxin=34.84,maral=35.6,yaranib=37.52,kepezde=38.27,izi=39.32,gorunur=40.72,demeli=41.6,yaradib=45.36,bes=46.04,fesil=47.88,end=49.0)
json.dump(dict(dur=float(D),marks={k:T(x) for k,x in M.items()},subs=[dict(t0=ts[i],t1=ts[i+1],text=S[i][1]) for i in range(len(S))]),open('timing.json','w'),ensure_ascii=False)
print(D,{k:T(x) for k,x in M.items()})
