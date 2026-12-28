# average speech spectrum of the final audio vs the raw voice, relative to 200-500 Hz (Gartal 2026-12-24 rule: every band 500 Hz-12 kHz within 2 dB)
import sys, json, subprocess, numpy as np
fin, raw, tl = sys.argv[1:4]
s = open(tl).read(); L = json.loads(s[s.index('=')+1:s.index(';if(')])['lines']
def rd(f):
    b = subprocess.run(['ffmpeg','-v','error','-i',f,'-ac','1','-ar','48000','-f','f32le','-'],capture_output=True).stdout; return np.frombuffer(b,np.float32)
def spec(x):
    P = 0; n = 4096; w = np.hanning(n)
    for l in L:
        a = x[int(l['t']*48000):int(l['end']*48000)]
        for i in range(0, len(a)-n, n): P = P + np.abs(np.fft.rfft(a[i:i+n]*w))**2
    f = np.fft.rfftfreq(n,1/48000); return {b: 10*np.log10(P[(f>=b[0])&(f<b[1])].sum()) for b in B}
B = [(200,500),(500,1000),(1000,2000),(2000,4000),(4000,8000),(8000,12000)]
a, b = spec(rd(fin)), spec(rd(raw)); d = {k: (a[k]-a[B[0]])-(b[k]-b[B[0]]) for k in B}; m = max(abs(v) for v in d.values())
print({f'{k[0]}-{k[1]}': round(v,2) for k,v in d.items()}, 'max', round(m,2), 'PASS' if m <= 2 else 'FAIL')
