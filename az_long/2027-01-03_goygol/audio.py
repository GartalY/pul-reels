# untouched voice (work/vo.wav) + soft effects at least 20 dB under it + a very quiet chord under the chapter cards
import numpy as np,subprocess,json,re
from scipy.signal import butter,sosfilt
sr=48000; T=json.load(open('data/timeline.json')); D=T['dur']; N=int(D*sr); r=np.random.default_rng(7); out=np.zeros((N,2))
def bp(x,a,b,o=2): return sosfilt(butter(o,[a,b],'band',fs=sr,output='sos'),x)
def put(x,at,g=1,pan=0):
    i=int(at*sr); n=min(len(x),N-i)
    if n>0 and i>=0: out[i:i+n,0]+=x[:n]*g*np.sqrt((1-pan)/2)*1.41; out[i:i+n,1]+=x[:n]*g*np.sqrt((1+pan)/2)*1.41
def env(n,pk): u=np.arange(n)/n; return np.where(u<pk,np.sin(np.pi/2*u/pk)**2,np.cos(np.pi/2*(u-pk)/(1-pk))**2)
def swell(d,lo,hi,pk=.5):
    n=int(d*sr); x=bp(r.standard_normal(n),lo,hi); x=sosfilt(butter(4,900,'low',fs=sr,output='sos'),x); z=x*env(n,pk)*(.85+.15*np.sin(2*np.pi*.5*np.arange(n)/sr+1)); return z/np.sqrt((z**2).mean())*.1
def rumble(d,pk):
    n=int(d*sr); t=np.arange(n)/sr; x=bp(r.standard_normal(n),70,260); z=x*env(n,pk)*(1+.3*np.sin(2*np.pi*2.7*t)*np.sin(2*np.pi*.8*t+1)); return z/np.sqrt((z**2).mean())*.1
def stone(f): u=np.arange(int(.22*sr))/sr; return (np.sin(2*np.pi*f*u)+.5*np.sin(2*np.pi*f*1.63*u))*np.exp(-u*26)*np.minimum(1,u/.006)
def drop(f): u=np.arange(int(.10*sr))/sr; return np.sin(2*np.pi*(f*u+f*2.0*u*u))*np.exp(-u*42)*np.minimum(1,u/.006)
def pop(f=520): u=np.arange(int(.16*sr))/sr; return np.sin(2*np.pi*(f*u+90*np.exp(-u*40)/-40))*np.exp(-u*32)*np.minimum(1,u/.003)
S=10**(-29.5/20)
for at,d,g in [(2.0,3.4,.8),(24.4,4,.55),(32.6,3,.45),(70.6,3,.45),(105.2,4.6,.7),(112.6,3.6,.6),(117.6,3.6,.55),(128.5,3,.45),(156,3.2,.7),(186,4,.55),(211.2,4,.55),(221,3,.5),(248,3.4,.5),(257.3,3,.5)]:
    put(swell(d,130,520),at,g*S,-.2); put(swell(d,150,600),at+.07,g*S,.2)
put(rumble(6.0,.25),53.9,.88*S,-.2); put(rumble(6.0,.28),54.0,.88*S,.2)
put(rumble(12.5,.30),81.6,.95*S,-.25); put(rumble(12.5,.33),81.7,.95*S,.25)
for k in range(44): put(stone(120+r.random()*170),82.4+10.6*r.random(),.011*(.4+.6*r.random()),r.random()*1.2-.6)
for k in range(3): put(stone(150+12*k),163.9+k*1.05,.05,.1)
for k in range(16): put(drop(300+r.random()*260),105.9+k*.55+r.random()*.25,.014,r.random()-.5)
for k,f in [(13.5,560),(41.0,540),(103.4,520),(198.8,500),(231.0,520),(272.0,560),(273.2,620)]: put(pop(f),k,.045)
# chapter cards: one soft chord that only opens and closes
for c,root in zip(T['chap'][1:],(110,98,116.54,110)):
    n=int(5.0*sr); t=np.arange(n)/sr; e=env(n,.42); z=sum(a*np.sin(2*np.pi*root*m*t*(1+d)+p) for m,a,d,p in [(1,1,0,0),(1.5,.7,.0006,1),(2,.5,-.0005,2),(3,.22,.0004,.5),(2.4,.0,0,0)]); z=z*e; z=z/np.sqrt((z**2).mean())*10**(-54.5/20)
    put(z,c-.9,1,-.15); put(np.roll(z,400),c-.9,1,.15)
v=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i','work/vo.wav','-f','f32le','-ac','1','-ar',str(sr),'-'],capture_output=True).stdout,np.float32)[:N]; v=np.pad(v,(0,N-len(v)))
en=np.sqrt(np.convolve(v**2,np.ones(2400)/2400,'same')); act=np.convolve((en>.01).astype(float),np.ones(9600)/9600,'same').clip(0,.5)*2
out*=(10**(-6*act/20))[:,None]; m=out+v[:,None]; f=int(.8*sr); m[-f:]*=np.linspace(1,0,f)[:,None]
subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ac','2','-ar',str(sr),'-i','-','-c:a','pcm_f32le','work/pre.wav'],input=m.astype(np.float32).tobytes(),check=True)
def meas(p): e=subprocess.run(['ffmpeg','-hide_banner','-nostats','-i',p,'-af','ebur128=peak=true','-f','null','-'],capture_output=True,text=True).stderr; e=e[e.rindex('Summary'):]; return float(re.search(r'I:\s+(-?[\d.]+)',e)[1]),float(re.search(r'Peak:\s+(-?[\d.]+)',e)[1])
i,p=meas('work/pre.wav'); G=-14.5-i
subprocess.run(['ffmpeg','-v','error','-y','-i','work/pre.wav','-af',f'volume={G}dB,aresample=192000,alimiter=limit=0.84:attack=1:release=60:level=0:latency=1,aresample=48000','-c:a','pcm_s24le','work/master.wav'],check=True)
print('pre',i,p,'gain',round(G,2),'master',meas('work/master.wav')); s=act>.9; print('effects under voice dB',20*np.log10(np.sqrt((out[s]**2).mean())/np.sqrt((v[s]**2).mean())))
def spec(x): X=np.abs(np.fft.rfft(x[:len(x)//8192*8192].reshape(-1,8192)*np.hanning(8192),axis=1))**2; return X.mean(0)
raw=np.concatenate([np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f'/home/claude/pul-reels/reels/arif/2027-01-03_long_ch{k}_raw.mp3','-f','f32le','-ac','1','-ar','48000','-'],capture_output=True).stdout,np.float32) for k in range(1,6)])
mm=np.frombuffer(subprocess.run('ffmpeg -v error -i work/master.wav -f f32le -ac 1 -ar 48000 -'.split(),capture_output=True).stdout,np.float32); a,b=spec(raw),spec(mm); F=np.fft.rfftfreq(8192,1/sr); q=lambda X,l,h:10*np.log10(X[(F>=l)&(F<h)].sum()); print('voice_check vs raw, dB rel 200-500:',[round((q(b,l,h)-q(b,200,500))-(q(a,l,h)-q(a,200,500)),2) for l,h in [(500,1000),(1000,2000),(2000,4000),(4000,8000),(8000,12000)]])
o=out*10**(G/20); w=int(.05*sr); a2=np.convolve((en>.006).astype(float),np.ones(2400)/2400,'same'); L=[(10*np.log10((o[i:i+w]**2).mean()+1e-12),round(i/sr,1)) for i in range(0,N-w,w) if a2[i:i+w].max()<.02]; print('loudest effect in a voice gap',sorted(L)[-4:])
