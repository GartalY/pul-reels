# duck sfx.wav −12 dB wherever the voice is active (voice clearly on top)
import numpy as np
from scipy.io import wavfile
sr, v = wavfile.read('sharapova/audio/vo.wav'); sr2, s = wavfile.read('sharapova/audio/sfx.wav'); assert sr == sr2, (sr, sr2)
dt = s.dtype; v = v.astype(float); s = s.astype(float)
if v.max() > 2: v /= 32768
if v.ndim > 1: v = v.mean(1)
n = len(s); vv = np.zeros(n); vv[:min(n, len(v))] = np.abs(v[:n])
win = int(0.05 * sr); env = np.convolve(vv, np.ones(win) / win, 'same')
act = (env > 0.01).astype(float); sm = int(0.08 * sr); act = np.convolve(act, np.ones(sm) / sm, 'same').clip(0, 1)
g = 1 - act * (1 - 10 ** (-12 / 20))
s = s * (g[:, None] if s.ndim > 1 else g)
wavfile.write('sharapova/audio/sfx.wav', sr, s.astype(dt)); print('ducked')
