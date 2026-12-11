# NO voice (ElevenLabs free credits used up until 13 Dec) -> subtitle bar carries the words (voice_text, digits); phrase timing by reading speed.
import json
CH = [
 (0.0,  "21 yaş, 1,45 milyon dollar!", ["21", "yaş", "1,45", "milyon", "dollar!"]),
 (2.4,  "Özbəkistanlı|Cavohir Sindarov", ["Cavohir", "Sindarov"]),
 (4.4,  "dünya şahmat çempionu oldu.", ["çempionu"]),
 (6.4,  "O, Qukeşi", ["Qukeşi"]),
 (7.7,  "7,5 : 5,5 hesabla udu.", ["7,5", "5,5"]),
 (9.9,  "12-ci partiyanı", ["12-ci"]),
 (11.5, "ad günündə qazandı.", ["ad", "günündə"]),
 (13.5, "Bakıda doğulan Kasparov", ["Bakıda", "Kasparov"]),
 (15.5, "22 yaşında çempion olmuşdu.", ["22"]),
 (17.7, "Sindarov ondan|da gəncdir.", ["gəncdir."]),
 (20.0, "Bəyən və izlə —", ["Bəyən", "izlə"]),
 (21.6, "hər gün bilmədiyin bir fakt!", ["fakt!"]),
]
DUR = 26.5
out = [{"t0": t, "text": s, "keys": k} for t, s, k in CH]
for i, c in enumerate(out):
    c["t1"] = out[i + 1]["t0"] if i + 1 < len(out) else DUR
    n = len(c["text"].replace(' —', '').replace(' :', '').replace('|', ' ').split()); print(f'{c["t0"]:6.2f}-{c["t1"]:6.2f} {n}w {(c["t1"]-c["t0"])/n:.2f}s/w  {c["text"]}')
json.dump({"dur": DUR, "chunks": out}, open('timing.json', 'w'), ensure_ascii=False)
