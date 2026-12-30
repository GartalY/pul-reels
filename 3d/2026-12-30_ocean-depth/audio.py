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
SW=10**(-30.5/20)
for a,d,g in [(M['in']-2.0,3.6,1.0),(M['m200']-1.4,2.6,.6),(M['m332']-2.2,2.8,.6),(M['up']+2.0,3.4,.8),(M['whale']-3.2,4.0,.8),(M['titanic']-2.8,3.6,.8),(M['third']+2.0,5.0,1.0),(M['out']-.6,4.6,.8)]:
    put(swell(d,110,480),a,g*SW,-.2); put(swell(d,130,560),a+.07,g*SW,.2)
def pop(f=520):
    n=int(.16*sr); u=np.arange(n)/sr; return np.sin(2*np.pi*(f*u+90*np.exp(-u*40)/-40))*np.exp(-u*32)*np.minimum(1,u/.003)
def bub(f):
    n=int(.09*sr); u=np.arange(n)/sr; return np.sin(2*np.pi*(f*u+f*2.2*u*u))*np.exp(-u*46)*np.minimum(1,u/.006)
for k in range(26): put(bub(260+r.random()*340),M['in']-.3+2.6*(k/26)**1.3+r.random()*.08,.022*(.5+.5*r.random()),r.random()*1.2-.6)
for k in range(9): put(bub(300+r.random()*300),M['m332']+.4+k*.8+r.random()*.3,.014,.4)
def ping(f=620):
    n=int(1.5*sr); u=np.arange(n)/sr; return (np.sin(2*np.pi*f*u)+.25*np.sin(2*np.pi*f*2.01*u)*np.exp(-u*5))*np.exp(-u*3.4)*np.minimum(1,u/.02)
for k in [M['m200'],M['m332']+.1,M['m1000'],M['whale']+.1,M['titanic'],M['bottom']]:
    for dl,g in [(0,1),(.27,.3),(.52,.14)]: put(ping(),k+dl,.020*g,(-.3 if dl else .1))
n=int(2.6*sr); u=np.arange(n)/sr; e=np.sin(np.pi*u/2.6)**2; ph=2*np.pi*np.cumsum(170+55*np.sin(np.pi*u/2.6)+4*np.sin(2*np.pi*4.5*u))/sr; put((np.sin(ph)+.3*np.sin(2*ph))*e,M['whale']+1.6,.018,-.3)
n=int(1.6*sr); u=np.arange(n)/sr; put((np.sin(2*np.pi*(74*u-6*u*u))+.4*np.sin(2*np.pi*131*u))*np.exp(-u*3.2)*np.minimum(1,u/.04),M['titanic']+.2,.045)
n=int(.9*sr); u=np.arange(n)/sr; put(np.sin(2*np.pi*(92*u-14*u*u))*np.exp(-u*6)*np.minimum(1,u/.02),M['bottom']+.4,.05)
for k,f in [(M['two'],560),(M['down'],470),(M['up'],620),(M['bag']+.9,420),(M['space'],660)]: put(pop(f),k,.06)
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

g=10**(G/20); q=act<.02; sm=np.sqrt(np.convolve((out[:,0]*g)**2,np.ones(2400)/2400,'same')); gap=np.convolve((env>.004).astype(float),np.ones(4800)/4800,'same')<.01; print('loudest sfx in gaps dB (50 ms rms)',20*np.log10(sm[gap].max()), 'overall', 20*np.log10(sm.max()))
