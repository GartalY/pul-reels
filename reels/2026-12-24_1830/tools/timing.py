# One sentence per screen, timed to Arif's words (audio/words_shifted.json).
import json
W = json.load(open('audio/words_shifted.json'))['words']
CH = [
 (0,  "400 manatdan 500 manata!", ["500"]),
 (6,  "Yanvarın 1-dən Azərbaycanda|minimum əməkhaqqı artır.", ["minimum", "əməkhaqqı"]),
 (12, "2018-ci ildə bu,|130 manat idi.", ["130"]),
 (22, "Amma 500 manat vergi və|sığorta çıxılmamış məbləğdir.", ["vergi", "sığorta"]),
 (31, "Özəl sektorda ələ təxminən|436 manat çatacaq.", ["436"]),
 (41, "Bəyən və izlə —|hər gün bilmədiyin bir fakt!", ["Bəyən", "izlə", "fakt"]),
]
DUR = round(W[-1]['end'] + 3.1, 2)
out = [{"t0": 0.0 if i == 0 else round(W[k]['start'] - 0.1, 3), "text": s, "keys": ky, "w": k} for i, (k, s, ky) in enumerate(CH)]
for i, c in enumerate(out):
    c["t1"] = out[i + 1]["t0"] if i + 1 < len(out) else DUR
    n = len(c["text"].replace(' —', '').replace('|', ' ').split()); print(f'{c["t0"]:6.2f}-{c["t1"]:6.2f} {n}w {(c["t1"]-c["t0"])/n:.2f}s/w  {c["text"]}')
json.dump({"dur": DUR, "chunks": out, "words": W}, open('timing.json', 'w'), ensure_ascii=False)
