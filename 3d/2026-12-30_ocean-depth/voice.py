import json, soundfile as sf, numpy as np
from kokoro_onnx import Kokoro
k=Kokoro('/home/claude/kokoro/kokoro-v1.0.onnx','/home/claude/kokoro/voices-v1.0.bin')
ph=lambda s:k.tokenizer.phonemize(s,'en-us')
FIX=[("Cuvier's","KOOVEEAY")]
L=json.load(open('lines.json')); out=[]; t=0.10; pieces=[np.zeros(int(t*24000),dtype=np.float32)]
GAPS=dict(l1=.55,l2=.55,l3=.75,l4=.3,l5=.7,l6=.9,l7=.9,l8=.8,l9=.55,l10=.6,l11=1.5)
for lid,text in L:
    p=ph(text); 
    if lid=='l7': print(p); p=p.replace(ph("Cuvier's").strip(),"kˈuːvieɪz"); print(p)
    a,sr=k.create(p,voice='af_heart',speed=0.92,lang='en-us',is_phonemes=True)
    idx=np.where(np.abs(a)>0.004)[0]; a=a[max(0,idx[0]-480):idx[-1]+1400]
    n=min(240,len(a)); a[:n]*=np.linspace(0,1,n); a[-n:]*=np.linspace(1,0,n)
    d=len(a)/sr; e=np.sqrt(np.convolve(a**2,np.ones(480)/480,'same')); q=e<.006; g=[];i=0
    while i<len(q):
        if q[i]:
            j=i
            while j<len(q) and q[j]: j+=1
            if (j-i)/sr>.1 and i>2400 and j<len(q)-2400: g.append((round(t+i/sr,2),round(t+j/sr,2)))
            i=j
        else: i+=1
    out.append(dict(id=lid,text=text,start=round(t,3),end=round(t+d,3),pauses=g)); pieces+=[a.astype(np.float32),np.zeros(int(GAPS[lid]*sr),dtype=np.float32)]; t+=d+GAPS[lid]
x=np.concatenate(pieces); sf.write('audio/vo_raw.wav',x,sr); json.dump(dict(lines=out,total=len(x)/sr),open('voice_timing.json','w'),indent=1)
for o in out: print(o)
print(len(x)/sr, sum(len(l[1].split()) for l in L))
