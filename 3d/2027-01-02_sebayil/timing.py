import numpy as np, subprocess, json
RAW='/home/claude/pul-reels/reels/arif/2027-01-02_3d_raw.mp3'; sr=48000
subprocess.run(['ffmpeg','-v','error','-y','-i',RAW,'-af','highpass=f=60,atempo=0.92','-ar',str(sr),'-ac','1','-c:a','pcm_f32le','audio/slow.wav'],check=True)
v=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i','audio/slow.wav','-f','f32le','-'],capture_output=True).stdout,np.float32)
# quietest point near every sentence end (word times from eleven_v4), then a short extra pause
def quiet(c,w=.16):
    b=int(.02*sr); best=min(((v[int(x*sr):int(x*sr)+b]**2).mean(),x) for x in np.arange(c-w,c+w,.005)); return best[1]+.01, 10*np.log10(best[0]+1e-12)
ends=[5.22,10.52,15.56,18.58,22.94,28.27,31.62]
cuts=[quiet(e/.92) for e in ends]; print([(round(a*.92,2),round(b)) for a,b in cuts])
P=[.35]*7; LEAD=.10; TAIL=3.0; f=int(.010*sr); out=[np.zeros(int(LEAD*sr),np.float32)]; last=0
for (c,_),p in zip(cuts,P):
    i=int(c*sr); s=v[last:i].copy(); s[-f:]*=np.linspace(1,0,f)
    if last: s[:f]*=np.linspace(0,1,f)
    out+=[s,np.zeros(int(p*sr),np.float32)]; last=i
s=v[last:].copy(); s[:f]*=np.linspace(0,1,f); out+=[s,np.zeros(int(TAIL*sr),np.float32)]; v2=np.concatenate(out); D=np.floor(len(v2)/sr*60)/60; v2=v2[:int(D*sr)]
subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ac','1','-ar',str(sr),'-i','-','-c:a','pcm_f32le','audio/vo.wav'],input=v2.astype(np.float32).tobytes(),check=True)
T=lambda r: round(float(LEAD+r/.92+sum(p for (c,_),p in zip(cuts,P) if c*.92<=r+.02)),2)
S=[(0,"Bakı bulvarından görünən|bu balaca ada"),(2.64,"əslində Səbayıl qalasının|qalıqlarıdır."),(5.24,"XIII əsrdə burada|180 metr uzunluğunda,"),(8.56,"15 bürclü qala ucalırdı."),(10.56,"1306-cı ildə güclü|zəlzələdən sonra"),(13.36,"qala Xəzərin suları|altında qaldı."),(15.6,"O, təxminən dörd əsr|dənizin dibində yatdı."),(18.6,"XVIII əsrin əvvəlində|su çəkiləndə"),(21.12,"divarlar yenidən göründü."),(23.0,"Sonralar alimlər oradan|yazılı və heyvan təsvirli"),(26.2,"yeddi yüzə yaxın|daş çıxardılar."),(28.29,"İndi həmin daşlar Şirvanşahlar|sarayının həyətindədir."),(31.64,"Bəs siz bu adanı|bulvardan görmüsünüz?")]
ts=[max(0,T(a)-.06) for a,_ in S]+[D]; ts[0]=0
M=dict(eslinde=2.64,sebayil=3.24,qaliq=4.21,xiii=5.24,burada=6.32,yuz=6.72,metr=7.28,onbes=8.56,burc=9.04,ucal=9.68,min=10.56,guclu=11.84,zelzele=12.24,sonra=12.88,qala=13.36,xezer=13.68,altinda=14.48,qaldi=14.88,o=15.6,dord=16.52,dibinde=17.57,yatdi=18.04,xviii=18.6,su=20.24,cekil=20.36,divar=21.12,yeniden=21.68,gorundu=22.12,sonralar=23.0,oradan=24.08,yazili=24.48,heyvan=25.2,yeddi=26.2,das=27.12,cixar=27.36,indi=28.29,sirvan=29.36,heyet=30.59,bes=31.64,adani=32.4,bulvar=32.96,gor=33.52,end=34.4)
m={k:T(x) for k,x in M.items()}
json.dump(dict(dur=float(D),marks=m,subs=[dict(t0=ts[i],t1=ts[i+1],text=S[i][1]) for i in range(len(S))]),open('timing.json','w'),ensure_ascii=False); print(D,m)
