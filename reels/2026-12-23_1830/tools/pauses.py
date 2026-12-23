# Insert 0.3 s pauses between sentences (VIEWER FEEDBACK 3) at the quietest 10 ms point of each sentence gap; shift word times.
import json, numpy as np, wave
w = wave.open('audio/arif_raw.wav'); sr = w.getframerate(); x = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float32) / 32768
W = json.load(open('/home/claude/pul-reels/reels/arif/2026-12-23_1830.words.json'))['words']
ends = [i for i, q in enumerate(W[:-1]) if q['text'][-1] in '.!' ]
PAUSE = 0.35; cuts = []; nxt = {}
for i in ends:
    a, b = W[i]['end'] - 0.03, min(W[i + 1]['start'] + 0.3, W[i + 1]['end'] - 0.15); b = max(b, a + 0.12)
    win = int(0.01 * sr); best = None
    for s in np.arange(a, b, 0.005):
        k = int(s * sr); e = float(np.sqrt(np.mean(x[k:k + win] ** 2)))
        if best is None or e < best[0]: best = (e, s + 0.005)
    gap = W[i + 1]['start'] - W[i]['end']
    add = max(0.0, PAUSE - gap) if gap < PAUSE else 0.0
    if add > 0: cuts.append((best[1], add)); nxt[i + 1] = best[1]; print(f"after '{W[i]['text']}' gap {gap:.2f} cut@{best[1]:.3f} rms {best[0]:.4f} +{add:.2f}")
out = []; prev = 0; F = int(0.004 * sr)
for t, add in cuts:
    k = int(t * sr); seg = x[prev:k].copy(); seg[-F:] *= np.linspace(1, 0, F)
    if prev: seg[:F] *= np.linspace(0, 1, F)
    out += [seg, np.zeros(int(add * sr), np.float32)]; prev = k
seg = x[prev:].copy(); seg[:F] *= np.linspace(0, 1, F); out.append(seg)
y = np.concatenate(out); y = np.concatenate([np.zeros(int(0.15 * sr), np.float32), y])  # 0.15 s lead-in so the hook frame lands first
def shift(t):
    return 0.15 + t + sum(a for c, a in cuts if c <= t)
words = [{'text': q['text'], 'start': round(shift(q['start']), 3), 'end': round(shift(q['end']), 3)} for q in W]
for j, c in nxt.items(): words[j]['start'] = round(max(words[j]['start'], shift(c) + 0.02), 3)
json.dump({'words': words, 'dur': len(y) / sr}, open('audio/words_shifted.json', 'w'), ensure_ascii=False)
o = wave.open('audio/vo.wav', 'w'); o.setnchannels(1); o.setsampwidth(2); o.setframerate(sr); o.writeframes((np.clip(y, -1, 1) * 32767).astype(np.int16).tobytes())
print('vo dur', len(y) / sr)
