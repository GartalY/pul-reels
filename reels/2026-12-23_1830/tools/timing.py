# One sentence per screen, timed to Arif's words (audio/words_shifted.json).
import json
W = json.load(open('audio/words_shifted.json'))['words']
CH = [
 (0,  "Tolunay 2018-dən bəri|Yerə belə yaxın olmayıb!", ["2018-dən", "yaxın"]),
 (10, "Bu gecə ilin son superayıdır.", ["superayıdır"]),
 (15, "Bakıda Ay artıq səmadadır.", ["Bakıda"]),
 (19, "Sabah səhər tam dolu olacaq.", ["tam", "dolu"]),
 (24, "Günorta məsafə təxminən|357 min kilometr olacaq.", ["357", "min"]),
 (34, "Amma üfüqdə nəhəng görünən|Ay gözün aldanmasıdır.", ["aldanmasıdır"]),
 (41, "Bəyən və izlə —|hər gün bilmədiyin bir fakt!", ["Bəyən", "izlə", "fakt"]),
]
DUR = round(W[-1]['end'] + 1.9, 2)
out = [{"t0": 0.0 if i == 0 else round(W[k]['start'] - 0.06, 3), "text": s, "keys": ky, "w": k} for i, (k, s, ky) in enumerate(CH)]
for i, c in enumerate(out):
    c["t1"] = out[i + 1]["t0"] if i + 1 < len(out) else DUR
    n = len(c["text"].replace(' —', '').replace('|', ' ').split()); print(f'{c["t0"]:6.2f}-{c["t1"]:6.2f} {n}w {(c["t1"]-c["t0"])/n:.2f}s/w  {c["text"]}')
json.dump({"dur": DUR, "chunks": out, "words": W}, open('timing.json', 'w'), ensure_ascii=False)
