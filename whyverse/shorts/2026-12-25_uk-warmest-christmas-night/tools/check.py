import subprocess as sp,numpy as np,sys
def load(c):
    return np.frombuffer(sp.run(c,shell=True,capture_output=True).stdout,dtype=np.float32)
raw=load('ffmpeg -v error -i /home/claude/work/audio/vo_raw.wav -ar 48000 -ac 1 -f f32le -'); fin=load(f'ffmpeg -v error -i {sys.argv[1]} -ar 48000 -ac 1 -f f32le -')
n=min(len(raw),len(fin)); N=4096
def spec(x,mask):
    return np.mean([np.abs(np.fft.rfft(x[i:i+N]*np.hanning(N)))**2 for i in mask],0)
fr=[i for i in range(0,n-N,N//2)]; r=np.array([np.sqrt((raw[i:i+N]**2).mean()) for i in fr]); m=[f for f,v in zip(fr,r) if v>r.max()*0.12]
A,B=spec(raw,m),spec(fin,m); f=np.fft.rfftfreq(N,1/48000); b=lambda S,lo,hi:10*np.log10(S[(f>=lo)&(f<hi)].mean())
ra,rb=b(A,200,500),b(B,200,500); w=0
for lo,hi in [(500,1000),(1000,2000),(2000,4000),(4000,6000),(6000,8000),(8000,10000),(10000,12000)]:
    d=(b(B,lo,hi)-rb)-(b(A,lo,hi)-ra); w=max(w,abs(d)); print(lo,hi,round(d,2))
print('PASS' if w<=2 else 'FAIL',round(w,2))
