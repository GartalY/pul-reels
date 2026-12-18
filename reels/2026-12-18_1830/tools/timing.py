# Subtitle phrases timed to Arif's words (audio/words_shifted.json, 0.3 s sentence pauses inserted). word index -> chunk.
import json
W = json.load(open('audio/words_shifted.json'))['words']
CH = [  # (first word idx, text, keys)
 (0,  "Stanford siyahısı:|dünyanın ən çox", ["Stanford"]),
 (5,  "istinad olunan|alimləri arasında", ["istinad", "olunan"]),
 (9,  "45 nəfər|Azərbaycanda çalışır.", ["45", "nəfər"]),
 (14, "Azərbaycan 169 ölkə|arasında 81-cidir.", ["169", "81-cidir."]),
 (22, "Ən çox alim|Xəzər Universitetindəndir.", ["Xəzər", "Universitetindəndir."]),
 (27, "Fizikadan Nobel alan|Lev Landau da", ["Nobel", "Lev", "Landau"]),
 (33, "14 yaşında Bakıda|universitetə daxil olub.", ["14", "yaşında"]),
 (40, "Bəyən və izlə —", ["Bəyən", "izlə"]),
 (44, "hər gün bilmədiyin bir fakt!", ["fakt!"]),
]
DUR = 26.6
out = [{"t0": 0.0 if i == 0 else round(W[k]['start'] - 0.06, 3), "text": s, "keys": ky, "w": k} for i, (k, s, ky) in enumerate(CH)]
for i, c in enumerate(out):
    c["t1"] = out[i + 1]["t0"] if i + 1 < len(out) else DUR
    n = len(c["text"].replace(' —', '').replace('|', ' ').split()); print(f'{c["t0"]:6.2f}-{c["t1"]:6.2f} {n}w {(c["t1"]-c["t0"])/n:.2f}s/w  {c["text"]}   [{W[c["w"]]["text"]}]')
json.dump({"dur": DUR, "chunks": out, "words": W}, open('timing.json', 'w'), ensure_ascii=False)
