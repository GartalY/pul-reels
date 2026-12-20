# Subtitle phrases timed to Arif's words (audio/words_shifted.json, 0.3 s sentence pauses inserted). word index -> chunk.
import json
W = json.load(open('audio/words_shifted.json'))['words']
CH = [  # (first word idx, text, keys)
 (0,  "Səkkiz illik gözləmə|bitdi!", ["Səkkiz", "illik"]),
 (4,  "Rəşid Məmmədəliyev|cüdo üzrə", ["Rəşid", "Məmmədəliyev"]),
 (8,  "Dünya Masters turnirini|qazandı.", ["Masters", "qazandı"]),
 (12, "Yetmiş üç kiloqramda|Masters qızılı", ["Yetmiş", "üç", "qızılı"]),
 (17, "Azərbaycana son dəfə", ["Azərbaycana"]),
 (20, "iki min on səkkizdə|gəlmişdi.", ["iki", "min", "on", "səkkizdə"]),
 (25, "Finalı cəmi|bir yuko həll etdi.", ["bir", "yuko"]),
 (31, "İki ay əvvəl|Bakıda bürünc almışdı.", ["Bakıda", "bürünc"]),
 (37, "İndi isə Düşənbədə|qızıl!", ["Düşənbədə", "qızıl"]),
 (41, "Bəyən və izlə —", ["Bəyən", "izlə"]),
 (45, "hər gün bilmədiyin bir fakt!", ["fakt"]),
]
DUR = 26.0
out = [{"t0": 0.0 if i == 0 else round(W[k]['start'] - 0.06, 3), "text": s, "keys": ky, "w": k} for i, (k, s, ky) in enumerate(CH)]
for i, c in enumerate(out):
    c["t1"] = out[i + 1]["t0"] if i + 1 < len(out) else DUR
    n = len(c["text"].replace(' —', '').replace('|', ' ').split()); print(f'{c["t0"]:6.2f}-{c["t1"]:6.2f} {n}w {(c["t1"]-c["t0"])/n:.2f}s/w  {c["text"]}   [{W[c["w"]]["text"]}]')
json.dump({"dur": DUR, "chunks": out, "words": W}, open('timing.json', 'w'), ensure_ascii=False)
