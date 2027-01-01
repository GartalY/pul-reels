# NATURAL VOICE mix: voice untouched (raw mp3 + highpass 60 + atempo 0.92), SFX highpass 120, -9 dB, quiet under the voice, muted in
# word pauses; sum; ONE constant gain; peak limiter only. No denoise / gate / compressor / EQ / loudnorm.
import json, re, subprocess, numpy as np
sr = 48000; DUR = json.load(open('film.json'))['duration']; N = int(round(DUR * sr))
def rd(p, ch, af='anull'):
    b = subprocess.run(['ffmpeg', '-v', 'error', '-i', p, '-af', af, '-f', 'f32le', '-ac', str(ch), '-ar', str(sr), '-'], capture_output=True).stdout
    x = np.frombuffer(b, np.float32).reshape(-1, ch).copy(); return np.pad(x, ((0, max(0, N - len(x))), (0, 0)))[:N]
s = rd('audio/sfx.wav', 2, 'highpass=f=120'); v = rd('audio/vo.wav', 1)[:, 0]
env = np.sqrt(np.convolve(v ** 2, np.ones(2400) / 2400, 'same')); act = np.convolve((env > 0.01).astype(np.float32), np.ones(7200) / 7200, 'same').clip(0, .5) * 2
g = 10 ** ((-9 - 8 * act) / 20)
W = json.load(open('audio/words_shifted.json'))['words']; F = 960
for a, b in zip(W, W[1:]):
    if b['start'] - a['end'] >= 0.2:
        i0, i1 = int((a['end'] + .01) * sr), int((b['start'] - .01) * sr); m = np.ones(N); m[i0:i1] = 0
        m[i0 - F:i0] = np.linspace(1, 0, F); m[i1:i1 + F] = np.linspace(0, 1, F); g = g * m
s *= g[:, None]; mix = s + v[:, None]
f = int(.3 * sr); mix[-f:] *= np.linspace(1, 0, f)[:, None]
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ac', '2', '-ar', str(sr), '-i', '-', '-c:a', 'pcm_f32le', 'audio/pre.wav'], input=mix.astype(np.float32).tobytes(), check=True)
def meas(p):
    e = subprocess.run(['ffmpeg', '-hide_banner', '-nostats', '-i', p, '-af', 'ebur128=peak=true', '-f', 'null', '-'], capture_output=True, text=True).stderr; e = e[e.rindex('Summary'):]
    return float(re.search(r'I:\s+(-?[\d.]+)', e)[1]), float(re.search(r'Peak:\s+(-?[\d.]+)', e)[1])
i, p = meas('audio/pre.wav'); G = -14.6 - i; print('pre', i, p, 'gain', round(G, 2))
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', 'audio/pre.wav', '-af', f'volume={G}dB,aresample=192000,alimiter=limit=0.84:attack=1:release=60:level=0:latency=1,aresample=48000', '-c:a', 'pcm_s24le', 'audio/master.wav'], check=True)
print('master', meas('audio/master.wav')); print('sfx vs voice rms dB', round(20 * np.log10(np.sqrt(np.mean(s[act > .9] ** 2)) / np.sqrt(np.mean(v[act > .9] ** 2))), 1))
