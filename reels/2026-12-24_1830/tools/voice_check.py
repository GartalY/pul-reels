# NATURAL VOICE rule 6: average speech spectrum of final vs raw mp3, relative to 200-500 Hz; 500 Hz-12 kHz within 2 dB.
import subprocess, sys, numpy as np
from scipy.signal import welch
sr = 44100
def rd(p):
    return np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', p, '-f', 'f32le', '-ac', '1', '-ar', str(sr), '-'], capture_output=True).stdout, np.float32)
raw, fin = rd('/home/claude/pul-reels/reels/arif/2026-12-24_1830_raw.mp3'), rd(sys.argv[1])[:int(22.4 * sr)]
def spec(x): f, p = welch(x, sr, nperseg=4096); return f, p
B = [(200, 500), (500, 1000), (1000, 2000), (2000, 4000), (4000, 6000), (6000, 8000), (8000, 10000), (10000, 12000)]
def lv(x): f, p = spec(x); l = [10 * np.log10(p[(f >= a) & (f < b)].sum()) for a, b in B]; return np.array(l) - l[0]
d = lv(fin) - lv(raw); print({f'{a}-{b}': round(float(q), 2) for (a, b), q in zip(B, d)}, 'PASS' if np.abs(d[1:]).max() <= 2 else 'FAIL')
