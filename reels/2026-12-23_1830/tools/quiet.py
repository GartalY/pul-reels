# Silence the inside of every pause >= 0.2 s (CLEAN PAUSES 4): 30 ms cosine fades, keeps 40 ms of each word edge.
import json, numpy as np, wave
w = wave.open('audio/vo.wav'); sr = w.getframerate(); x = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float32) / 32768
W = json.load(open('audio/words_shifted.json'))['words']; g = np.ones_like(x); F = int(0.015 * sr)
for a, b in zip(W, W[1:]):
    if b['start'] - a['end'] >= 0.2:
        i0, i1 = int((a['end'] + 0.04) * sr), int((b['start'] - 0.04) * sr)
        if i1 - i0 > 2 * F:
            g[i0:i1] = 0; g[i0:i0 + F] = np.cos(np.linspace(0, np.pi / 2, F)) ** 2; g[i1 - F:i1] = np.sin(np.linspace(0, np.pi / 2, F)) ** 2
o = wave.open('audio/vo.wav', 'w'); o.setnchannels(1); o.setsampwidth(2); o.setframerate(sr); o.writeframes((x * g * 32767).astype(np.int16).tobytes()); print('ok')
