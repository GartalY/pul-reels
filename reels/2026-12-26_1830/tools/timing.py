# One sentence (or clause) per screen, timed to Arif's words (audio/words_shifted.json).
import json
W = json.load(open('audio/words_shifted.json'))['words']
N = '\u00a0'
CH = [
 (0,  f"12{N}milyon sərnişin!", [f"12{N}milyon"]),
 (4,  "Bu, Azərbaycanın|əhalisindən çoxdur.", ["əhalisindən", "çoxdur"]),
 (8,  "Azərbaycan Dəmir Yolları|bu ilin rəqəmini açıqladı.", ["Dəmir", "Yolları"]),
 (15, "Amma burada hər gediş|ayrıca sayılır.", ["gediş", "ayrıca"]),
 (21, f"2021-ci ildə, pandemiya vaxtı,|cəmi 2,8{N}milyon idi.", [f"2,8{N}milyon"]),
 (34, "Dekabrın 28-də Xırdalan–Sumqayıt|qatarları da qayıdır.", ["28-də", "Xırdalan–Sumqayıt"]),
 (41, "Bəyən və izlə —|hər gün bilmədiyin bir fakt!", ["Bəyən", "izlə", "fakt"]),
]
DUR = round(W[-1]['end'] + 2.6, 2)
out = [{"t0": 0.0 if i == 0 else round(W[k]['start'] - 0.1, 3), "text": s, "keys": ky, "w": k} for i, (k, s, ky) in enumerate(CH)]
for i, c in enumerate(out):
    c["t1"] = out[i + 1]["t0"] if i + 1 < len(out) else DUR
    n = len(c["text"].replace(' —', '').replace('|', ' ').split(' ')); print(f'{c["t0"]:6.2f}-{c["t1"]:6.2f} {n}w {(c["t1"]-c["t0"])/n:.2f}s/w  {c["text"]}')
json.dump({"dur": DUR, "chunks": out, "words": W}, open('timing.json', 'w'), ensure_ascii=False)
