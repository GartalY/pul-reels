import json, soundfile as sf, numpy as np
from kokoro_onnx import Kokoro
k = Kokoro('/home/claude/kokoro/kokoro-v1.0.onnx','/home/claude/kokoro/voices-v1.0.bin')
SAY={'l1':"NORAD took nearly four hundred forty thousand Santa calls last Christmas.",'l3':"In nineteen fifty-five, a child called U.S. air defense by mistake.",'l4':"Colonel Harry Shoop recalled saying: Ho, ho, ho! I am Santa."}
L=json.load(open('lines.json')); out=[]; GAP=0.45; t=0.15; pieces=[np.zeros(int(t*24000),dtype=np.float32)]
for i,(lid,text) in enumerate(L):
    a,sr=k.create(SAY.get(lid,text),voice='af_heart',speed=0.92,lang='en-us')
    idx=np.where(np.abs(a)>0.004)[0]; a=a[max(0,idx[0]-480):idx[-1]+1400]
    n=min(240,len(a)); a[:n]*=np.linspace(0,1,n); a[-n:]*=np.linspace(1,0,n)
    sf.write(f'audio/lines/{lid}.wav',a,sr); d=len(a)/sr
    out.append({'id':lid,'text':text,'start':round(t,3),'end':round(t+d,3)})
    g=GAP if i<len(L)-1 else 2.0
    pieces+=[a.astype(np.float32),np.zeros(int(g*sr),dtype=np.float32)]; t+=d+g
x=np.concatenate(pieces); sf.write('audio/vo_raw.wav',x,sr)
json.dump({'lines':out,'total':len(x)/sr},open('timing.json','w'),indent=1); print(out,len(x)/sr)
