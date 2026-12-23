# Duck SFX under Arif: -13 dB where the voice is active (smoothed envelope), -4 dB elsewhere. Writes audio/sfx.wav in place.
import numpy as np, subprocess, sys
def rd(p, ch):
    b = subprocess.run(['ffmpeg', '-v', 'error', '-i', p, '-f', 'f32le', '-ac', str(ch), '-ar', '48000', '-'], capture_output=True).stdout
    return np.frombuffer(b, np.float32).reshape(-1, ch).copy()
s = rd('audio/sfx.wav', 2); v = rd('audio/vo.wav', 1)[:, 0]
sr = 48000; win = int(0.05 * sr); n = len(s)
v = np.pad(v, (0, max(0, n - len(v))))[:n]
env = np.sqrt(np.convolve(v ** 2, np.ones(win) / win, 'same'))
act = (env > 0.01).astype(np.float32)
k = int(0.15 * sr); act = np.convolve(act, np.ones(k) / k, 'same'); act = np.clip(act * 2, 0, 1)
g = 10 ** ((-4 - 17 * act) / 20)
s *= g[:, None]
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ac', '2', '-ar', '48000', '-i', '-', 'audio/sfx.wav'], input=s.astype(np.float32).tobytes())
print('ducked; voice-active share', float((act > 0.5).mean()))
# CLEAN PAUSES: no SFX inside any pause >= 0.2 s between words (20 ms fades), so pauses stay digital-quiet.
import json
s = rd('audio/sfx.wav', 2); W = json.load(open('audio/words_shifted.json'))['words']; g = np.ones(len(s), np.float32); F = int(0.02 * sr)
for a, b in zip(W, W[1:]):
    if b['start'] - a['end'] >= 0.2:
        i0, i1 = int((a['end'] + 0.01) * sr), int((b['start'] - 0.01) * sr)
        g[i0:i1] = 0; g[max(0, i0 - F):i0] = np.minimum(g[max(0, i0 - F):i0], np.linspace(1, 0, i0 - max(0, i0 - F))); g[i1:i1 + F] = np.minimum(g[i1:i1 + F], np.linspace(0, 1, len(g[i1:i1 + F])))
s *= g[:, None]
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ac', '2', '-ar', '48000', '-i', '-', 'audio/sfx.wav'], input=s.astype(np.float32).tobytes()); print('pauses cleared')
