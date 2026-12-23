import json, soundfile as sf, numpy as np
from kokoro_onnx import Kokoro
k = Kokoro('/home/claude/kokoro/kokoro-v1.0.int8.onnx','/home/claude/kokoro/voices-v1.0.bin')
L=json.load(open('lines.json')); out=[]; t=0.30; sr0=None; pieces=[np.zeros(int(0.30*24000),dtype=np.float32)]
for lid,text in L:
    a,sr=k.create(text,voice='af_heart',speed=0.92,lang='en-us'); sr0=sr
    # trim leading/trailing near-silence
    idx=np.where(np.abs(a)>0.01)[0]; a=a[max(0,idx[0]-240):idx[-1]+600]
    sf.write(f'audio/lines/{lid}.wav',a,sr)
    d=len(a)/sr; out.append({'id':lid,'text':text,'start':round(t,3),'end':round(t+d,3)})
    pieces+= [a.astype(np.float32), np.zeros(int(0.9*sr),dtype=np.float32)]
    t+=d+0.9
pieces.append(np.zeros(int(1.2*sr0),dtype=np.float32))
sf.write('audio/vo_raw.wav',np.concatenate(pieces),sr0)
json.dump(out,open('timing.json','w'),indent=1); print(json.dumps(out,indent=1)); print('total',t+1.2)
