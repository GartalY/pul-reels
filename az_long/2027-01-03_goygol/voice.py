# raw Arif chapters -> highpass + 0.92 speed, pauses at the quietest point, one timeline. Nothing else touches the voice.
import json,subprocess,numpy as np
sr=48000; W=json.load(open('data/words_raw.json')); S=json.load(open('script.json'))
CARD=3.4; SENT=.34; PARA=1.25; LEAD0=.25; TAIL=7.0
out=[];pos=0;chap=[];words=[];sents=[]
def add(x):
    global pos; out.append(x.astype(np.float32)); pos+=len(x)
add(np.zeros(int(LEAD0*sr)))
for c,(ws,s) in enumerate(zip(W,S)):
    raw=f'/home/claude/pul-reels/reels/arif/2027-01-03_long_ch{c+1}_raw.mp3'
    v=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',raw,'-af','highpass=f=60,atempo=0.92','-ar',str(sr),'-ac','1','-f','f32le','-'],capture_output=True).stdout,np.float32).copy()
    if c==0: chap.append(0.)
    else: chap.append(pos/sr); add(np.zeros(int(CARD*sr)))
    paras=[len(p.split()) for p in s['text'].split('\n\n')]; pe=set(np.cumsum(paras)-1); assert sum(paras)==len(ws),(c,sum(paras),len(ws))
    T=[[t,a/.92,b/.92] for t,a,b in ws]; env=np.sqrt(np.convolve(v**2,np.ones(960)/960,'same'))
    cuts=[]
    for i in range(len(T)-1):
        if T[i][0][-1] in '.?!':
            a,b=int((T[i+1][1]-.42)*sr),int((T[i+1][1]+.06)*sr); k=a+int(env[a:b].argmin()); cuts.append((i,k,PARA if i in pe else SENT, env[k]))
    last=0;f=int(.008*sr);seg0=0;first=True
    print(c+1,'quietest max',round(max(20*np.log10(x[3]+1e-9) for x in cuts),1))
    for i,k,p,_ in cuts+[(len(T)-1,len(v),0.35,0)]:
        sgm=v[last:k].copy(); sgm[:f]*=np.linspace(0,1,f); sgm[-f:]*=np.linspace(1,0,f); off=pos-last
        for j in range(seg0,i+1): words.append([c+1,T[j][0],round(T[j][1]+off/sr,3),round(min(T[j][2],k/sr)+off/sr,3)])
        sents.append([c+1,' '.join(x[0] for x in T[seg0:i+1]),round(max(T[seg0][1],last/sr)+off/sr,3),round(pos/sr+len(sgm)/sr,3)])
        add(sgm); add(np.zeros(int(p*sr))); last=k; seg0=i+1
add(np.zeros(int(TAIL*sr)))
v=np.concatenate(out); D=np.floor(len(v)/sr*30)/30; v=v[:int(D*sr)]
subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ac','1','-ar',str(sr),'-i','-','-c:a','pcm_f32le','work/vo.wav'],input=v.tobytes(),check=True)
json.dump(dict(dur=D,card=CARD,chap=chap,titles=[x['title'] for x in S],words=words,sents=sents),open('data/timeline.json','w'),ensure_ascii=False)
print('dur',D,'chapters',[f'{int(x//60)}:{int(x%60):02d}' for x in chap]); 
for s in sents: print(s[0],f'{s[2]:7.2f} {s[3]:7.2f}',s[1][:95])
