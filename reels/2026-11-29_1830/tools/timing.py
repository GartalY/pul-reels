# Arif words (reels/arif/2026-11-29_1830.words.json, slowed 0.92 by the 14:47 task) + 0.25 s pause inserted after each sentence
# (VIEWER FEEDBACK 2026-11-24 rule 3). Writes audio/vo.wav (48 kHz mono) and timing.json.
import json, subprocess, numpy as np
SRC = '/home/claude/pul-reels/reels/arif/2026-11-29_1830.mp3'
W = json.load(open('/home/claude/pul-reels/reels/arif/2026-11-29_1830.words.json'))['words']
SR, PAUSE, TAIL = 48000, 0.25, 1.4
ENDS = [3, 9, 16, 22, 30, 36, 41]
raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', SRC, '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True).stdout
a = np.frombuffer(raw, np.float32).copy()
cuts = [(W[i]['end'] + W[i + 1]['start']) / 2 for i in ENDS]
segs, prev = [], 0
for c in cuts:
    n = int(c * SR); seg = a[prev:n].copy(); f = int(0.008 * SR); seg[-f:] *= np.linspace(1, 0, f)
    segs += [seg, np.zeros(int(PAUSE * SR), np.float32)]; prev = n
segs.append(a[prev:]); segs.append(np.zeros(int(TAIL * SR), np.float32))
vo = np.concatenate(segs)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', 'audio/vo.wav'], input=vo.tobytes())
def sh(t): return t + PAUSE * sum(1 for c in cuts if t > c)
for w in W: w['start'], w['end'] = round(sh(w['start']), 3), round(sh(w['end']), 3)
DUR = round(len(vo) / SR, 2)
NB = ' '
CH = [
 (0,  "Bir mükafat, bir laureat!", ["laureat!"]),
 (4,  "FIFA-nın Sülh kubokunu", ["FIFA-nın"]),
 (7,  "azərbaycanlı rəssamlar yaradıb.", ["azərbaycanlı"]),
 (10, "Keçən dekabrda İnfantino", ["İnfantino"]),
 (13, "onu Donald Trampa verdi.", ["Donald", "Trampa"]),
 (17, "Müəllifləri Səlhab Məmmədov", ["Səlhab", "Məmmədov"]),
 (20, "və Əli İbadullayevdir.", ["Əli", "İbadullayevdir."]),
 (23, "Bildirilir ki, FIFA bu mükafatı", ["FIFA"]),
 (28, "ləğv edə bilər.", ["ləğv"]),
 (31, "Əsl heykəl Cenevrədə,", ["Cenevrədə,"]),
 (34, "BMT-nin parkında durur.", ["BMT-nin"]),
 (37, "Kürəsi futbol topunu təmsil edir.", ["futbol", "topunu"]),
 (42, "Bəyən və izlə —", ["Bəyən", "izlə"]),
 (46, "hər gün bilmədiyin bir fakt!", ["fakt!"]),
]
out = []
for wi, txt, keys in CH:
    t0 = 0.0 if wi == 0 else round(W[wi]['start'] - 0.06, 3)
    out.append({"t0": t0, "text": txt, "keys": keys})
for i, c in enumerate(out):
    c["t1"] = out[i + 1]["t0"] if i + 1 < len(out) else DUR
    n = len(c["text"].split()); print(f'{c["t0"]:6.2f}-{c["t1"]:6.2f} {n}w {(c["t1"]-c["t0"])/n:.2f}s/w  {c["text"]}')
words = [[w['text'], w['start']] for w in W]
json.dump({"dur": DUR, "chunks": out, "words": words}, open('timing.json', 'w'), ensure_ascii=False)
print('DUR', DUR)
