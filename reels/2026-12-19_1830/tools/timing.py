# Subtitle phrases timed to Arif's words (audio/words_shifted.json, 0.3 s sentence pauses inserted). word index -> chunk.
import json
W = json.load(open('audio/words_shifted.json'))['words']
CH = [  # (first word idx, text, keys)
 (0,  "Səksən yaşında|Ramiz Rövşən:", ["Səksən", "Ramiz", "Rövşən"]),
 (4,  "«Səksən yaşa çatmağı|arzulamışdım».", ["arzulamışdım"]),
 (8,  "Xalq şairinin|bu həftə", ["Xalq", "şairinin"]),
 (12, "səksən yaşı|tamam oldu.", ["səksən"]),
 (16, "On dörd dekabrda", ["On", "dörd", "dekabrda"]),
 (19, "ona «Şöhrət» ordeni|verildi.", ["Şöhrət", "ordeni"]),
 (23, "Uşaq şeirlərini|nəvələri doğulandan sonra", ["Uşaq", "şeirlərini", "nəvələri"]),
 (28, "yazmağa başlayıb.", ["başlayıb"]),
 (30, "Çoxu bilmir:", ["bilmir"]),
 (32, "«Babamızın babasının|babası» filminin", ["Babamızın", "babasının", "babası"]),
 (36, "ssenarisini də|o yazıb.", ["ssenarisini"]),
 (40, "Bəyən və izlə —", ["Bəyən", "izlə"]),
 (43, "hər gün bilmədiyin bir fakt!", ["fakt"]),
]
DUR = 27.4
out = [{"t0": 0.0 if i == 0 else round(W[k]['start'] - 0.06, 3), "text": s, "keys": ky, "w": k} for i, (k, s, ky) in enumerate(CH)]
for i, c in enumerate(out):
    c["t1"] = out[i + 1]["t0"] if i + 1 < len(out) else DUR
    n = len(c["text"].replace(' —', '').replace('|', ' ').split()); print(f'{c["t0"]:6.2f}-{c["t1"]:6.2f} {n}w {(c["t1"]-c["t0"])/n:.2f}s/w  {c["text"]}   [{W[c["w"]]["text"]}]')
json.dump({"dur": DUR, "chunks": out, "words": W}, open('timing.json', 'w'), ensure_ascii=False)
