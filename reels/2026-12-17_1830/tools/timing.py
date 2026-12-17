# Subtitle phrases timed to Arif's words (audio/words_shifted.json, 0.3 s sentence pauses inserted). word index ranges -> chunk.
import json
W = json.load(open('audio/words_shifted.json'))['words']
CH = [  # (first word idx, text, keys)
 (0,  "Saatda 100 kilometr!", ["100", "kilometr!"]),
 (3,  "Bakıya narıncı külək|xəbərdarlığı verilib.", ["narıncı", "xəbərdarlığı"]),
 (8,  "Bu gün və sabah külək", ["Bu", "gün", "sabah"]),
 (13, "saniyədə 28 metrə qədər|əsə bilər.", ["28", "metrə"]),
 (20, "Bakıya «küləklər şəhəri»|deyirlər.", ["«küləklər", "şəhəri»"]),
 (24, "Amma bu, rekord deyil.", ["rekord", "deyil."]),
 (28, "2019-da Bakıda külək", ["2019-da"]),
 (34, "saniyədə 40 metrə|çatmışdı.", ["40", "metrə"]),
 (38, "Ağaclardan uzaq dur!", ["Ağaclardan", "uzaq"]),
 (41, "Bəyən və izlə —", ["Bəyən", "izlə"]),
 (44, "hər gün bilmədiyin bir fakt!", ["fakt!"]),
]
DUR = 26.0
out = [{"t0": 0.0 if i == 0 else round(W[k]['start'] - 0.06, 3), "text": s, "keys": ky, "w": k} for i, (k, s, ky) in enumerate(CH)]
for i, c in enumerate(out):
    c["t1"] = out[i + 1]["t0"] if i + 1 < len(out) else DUR
    n = len(c["text"].replace(' —', '').replace('|', ' ').split()); print(f'{c["t0"]:6.2f}-{c["t1"]:6.2f} {n}w {(c["t1"]-c["t0"])/n:.2f}s/w  {c["text"]}   [{W[c["w"]]["text"]}]')
json.dump({"dur": DUR, "chunks": out, "words": W}, open('timing.json', 'w'), ensure_ascii=False)
