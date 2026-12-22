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
