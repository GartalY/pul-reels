import numpy as np, subprocess, json, re
from scipy.signal import butter, sosfilt
sr=48000; T=json.load(open('timing.json')); D=T['dur']; M=T['marks']; N=int(D*sr); r=np.random.default_rng(4); t=np.arange(N)/sr
out=np.zeros((N,2))
def bp(x,a,b,o=2): return sosfilt(butter(o,[a,b],'band',fs=sr,output='sos'),x)
def put(x,at,g=1,pan=0):
    i=int(at*sr); n=min(len(x),N-i)
    if n>0: out[i:i+n,0]+=x[:n]*g*np.sqrt((1-pan)/2)*1.41; out[i:i+n,1]+=x[:n]*g*np.sqrt((1+pan)/2)*1.41
def swell(d,lo,hi,pk=.5):
    # soft and round: slow rise, slow fall, no hiss
    n=int(d*sr); u=np.arange(n)/n; e=np.where(u<pk,np.sin(np.pi/2*u/pk)**2,np.cos(np.pi/2*(u-pk)/(1-pk))**2); x=bp(r.standard_normal(n),lo,hi); x=sosfilt(butter(4,900,'low',fs=sr,output='sos'),x); w=.85+.15*np.sin(2*np.pi*.8*u*d+1); z=x*e*w; return z/np.sqrt((z**2).mean())*.1
SW=10**(-29.5/20)
for a,d,g in [(M['back'],4.8,1.0),(M['y1977']+.4,4.4,.7),(M['y1995']-.2,5.0,.9),(M['y2026']+.3,4.2,.7),(M['y2100']+.8,4.4,.8),(M['nine']+.9,3.6,.9)]:
    put(swell(d,130,620),a,g*SW,-.2); put(swell(d,150,700),a+.07,g*SW,.2)
def pop(f=520):
    n=int(.16*sr); u=np.arange(n)/sr; return np.sin(2*np.pi*(f*u+90*np.exp(-u*40)/-40))*np.exp(-u*32)*np.minimum(1,u/.003)
for k,f in [(M['y1882']+1.6,560),(M['dusdu']+.2,470),(M['qalxdi']-.1,620),(M['asagi'],420),(M['sizce']+.4,660)]: put(pop(f),k,.075)
n=int(2.3*sr); u=np.arange(n)/sr; e=np.minimum(1,u/.18)*np.minimum(1,(2.3-u)/.7); h=sum(a*np.sin(2*np.pi*f*u+p) for f,a,p in [(148,.7,0),(185,.55,1),(296,.35,2),(370,.25,.5),(444,.16,1.2),(592,.08,.3)])*e
for dl,g in [(0,1),(.19,.35),(.41,.2)]: put(h,M['y1977']+2.2+dl,.006*g,.3)
n=int(1.1*sr); u=np.arange(n)/sr; put(bp(r.standard_normal(n),200,700)*np.exp(-u*5)*np.minimum(1,u/.01)*.5,0.0,.04)
v=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i','audio/vo.wav','-f','f32le','-ac','1','-ar',str(sr),'-'],capture_output=True).stdout,np.float32)[:N]; v=np.pad(v,(0,N-len(v)))
env=np.sqrt(np.convolve(v**2,np.ones(2400)/2400,'same')); act=np.convolve((env>.01).astype(float),np.ones(9600)/9600,'same').clip(0,.5)*2
out*=(10**(-6*act/20))[:,None]; mix=out+v[:,None]; f=int(.25*sr); mix[-f:]*=np.linspace(1,0,f)[:,None]
subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ac','2','-ar',str(sr),'-i','-','-c:a','pcm_f32le','audio/pre.wav'],input=mix.astype(np.float32).tobytes(),check=True)
def meas(p):
    e=subprocess.run(['ffmpeg','-hide_banner','-nostats','-i',p,'-af','ebur128=peak=true','-f','null','-'],capture_output=True,text=True).stderr; e=e[e.rindex('Summary'):]; return float(re.search(r'I:\s+(-?[\d.]+)',e)[1]),float(re.search(r'Peak:\s+(-?[\d.]+)',e)[1])
i,p=meas('audio/pre.wav'); G=-14.6-i
subprocess.run(['ffmpeg','-v','error','-y','-i','audio/pre.wav','-af',f'volume={G}dB,aresample=192000,alimiter=limit=0.84:attack=1:release=60:level=0:latency=1,aresample=48000','-c:a','pcm_s24le','audio/master.wav'],check=True)
print('pre',i,p,'gain',G,'master',meas('audio/master.wav'))
s=act>.9; print('sfx under voice dB',20*np.log10(np.sqrt((out[s]**2).mean())/np.sqrt((v[s]**2).mean())))
def spec(x,fs=sr):
    X=np.abs(np.fft.rfft(x[:len(x)//8192*8192].reshape(-1,8192)*np.hanning(8192),axis=1))**2; return X.mean(0)
m=np.frombuffer(subprocess.run('ffmpeg -v error -i audio/master.wav -f f32le -ac 1 -ar 48000 -'.split(),capture_output=True).stdout,np.float32); a,b=spec(v),spec(m); F=np.fft.rfftfreq(8192,1/sr); q=[(500,1000),(1000,2000),(2000,4000),(4000,8000),(8000,12000)]; d=[10*np.log10(b[(F>=l)&(F<h)].sum()/a[(F>=l)&(F<h)].sum()) for l,h in q]; print('voice_check dB rel',[round(x-np.mean(d),2) for x in d])
