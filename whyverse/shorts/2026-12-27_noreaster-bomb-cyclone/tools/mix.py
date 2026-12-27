import subprocess as sp, json, re
W='/home/claude/work/audio/'; D=25.0
def run(c): return sp.run(c,shell=True,capture_output=True,text=True)
def ln(f):
    o=run(f'ffmpeg -hide_banner -i {f} -af ebur128=peak=true -f null -').stderr; s=o[o.rindex('Summary'):]
    return float(re.search(r'I:\s+(-?[\d.]+)',s)[1]),float(re.search(r'Peak:\s+(-?[\d.]+)',s)[1])
# voice: untouched Kokoro -> highpass 60 only; SFX: highpass 120, -9 dB; plain sum
r=run(f'ffmpeg -y -i {W}vo_raw.wav -i /home/claude/reels/noreaster/audio/sfx.wav -filter_complex "[0]aresample=48000,highpass=f=60,pan=stereo|c0=c0|c1=c0[v];[1]aresample=48000,highpass=f=120,volume=-9dB[s];[v][s]amix=inputs=2:normalize=0:duration=longest,atrim=0:{D},apad=whole_dur={D}" -c:a pcm_f32le {W}pre.wav'); assert r.returncode==0,r.stderr[-800:]
i,p=ln(W+'pre.wav'); g=-14.6-i; print('pre',i,p,'gain',g)
r=run(f'ffmpeg -y -i {W}pre.wav -af "volume={g}dB,aresample=192000,alimiter=limit=0.84:attack=2:release=60:level=false,aresample=48000" -c:a pcm_s24le {W}mix.wav'); assert r.returncode==0,r.stderr[-800:]
print('mix',ln(W+'mix.wav'))
