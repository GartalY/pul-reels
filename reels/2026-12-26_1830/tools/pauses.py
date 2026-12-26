# NATURAL VOICE (Gartal 24 Dec): voice = raw mp3 + highpass 60 + atempo 0.92 only. Adds 0.2 s of extra silence in the MIDDLE of each
# natural sentence pause (found with silencedetect, -45 dB), so no word edge is touched. Shifts the word times to match.
import json, re, subprocess, numpy as np, wave
SRC = 'audio/arif_raw.wav'; ADD = 0.2; LEAD = 0.15
w = wave.open(SRC); sr = w.getframerate(); x = np.frombuffer(w.readframes(w.getnframes()), np.int16)
e = subprocess.run(['ffmpeg', '-hide_banner', '-i', SRC, '-af', 'silencedetect=n=-32dB:d=0.2', '-f', 'null', '-'], capture_output=True, text=True).stderr
sil = list(zip(map(float, re.findall(r'silence_start: ([\d.]+)', e)), map(float, re.findall(r'silence_end: ([\d.]+)', e))))
W = json.load(open('/home/claude/pul-reels/reels/arif/2026-12-26_1830.words.json'))['words']
cuts = []
for i, q in enumerate(W[:-1]):
    if q['text'][-1] in '.!':
        a, b = min(sil, key=lambda s: abs((s[0] + s[1]) / 2 - W[i + 1]['start'])); assert abs(b - W[i + 1]['start']) < 0.4
        q['end'] = a; W[i + 1]['start'] = b; W[i + 1]['end'] = max(W[i + 1]['end'], b + 0.1); r = np.convolve(x.astype(float) ** 2, np.ones(882) / 882, 'same'); i0, i1 = int((a + .04) * sr), int((b - .04) * sr); cuts.append((i0 + int(np.argmin(r[i0:i1]))) / sr)
        k = int(cuts[-1] * sr); print(q['text'], f'{a:.2f}-{b:.2f} cut {cuts[-1]:.2f}', 'dB at cut', round(10 * np.log10(r[k] + 1e-9) - 90.3, 1))
F = int(.008 * sr); x = x.copy()
for c in cuts: k = int(c * sr); x[k - F:k] = x[k - F:k] * np.linspace(1, 0, F); x[k:k + F] = x[k:k + F] * np.linspace(0, 1, F)
out, prev = [np.zeros(int(LEAD * sr), np.int16)], 0
for c in cuts: k = int(c * sr); out += [x[prev:k], np.zeros(int(ADD * sr), np.int16)]; prev = k
y = np.concatenate(out + [x[prev:]]); sh = lambda t: LEAD + t + ADD * sum(c <= t for c in cuts)
words = [{'text': q['text'], 'start': round(sh(q['start']), 3), 'end': round(sh(q['end']), 3)} for q in W]
json.dump({'words': words, 'dur': len(y) / sr}, open('audio/words_shifted.json', 'w'), ensure_ascii=False)
o = wave.open('audio/vo.wav', 'w'); o.setnchannels(1); o.setsampwidth(2); o.setframerate(sr); o.writeframes(y.tobytes()); print('vo dur', len(y) / sr)
