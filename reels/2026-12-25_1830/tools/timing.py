# One sentence (or clause) per screen, timed to Arif's words (audio/words_shifted.json).
import json
W = json.load(open('audio/words_shifted.json'))['words']
N = '\u00a0'
CH = [
 (0,  f"943{N}000 panel!", [f"943{N}000"]),
 (6,  "Dünən Biləsuvarda Cənubi Qafqazın|ən böyük günəş stansiyası açıldı.", ["Biləsuvarda", "ən", "böyük"]),
 (15, f"Sahəsi təxminən 2{N}000|futbol meydançası qədərdir.", [f"2{N}000"]),
 (22, "Panellər yerində durmur,|günəşin ardınca dönür.", ["dönür"]),
 (28, "Bu stansiya təkbaşına", ["təkbaşına"]),
 (31, "ölkənin əvvəlki bütün günəş|stansiyalarının cəmindən güclüdür.", ["cəmindən", "güclüdür"]),
 (38, "Bəyən və izlə —|hər gün bilmədiyin bir fakt!", ["Bəyən", "izlə", "fakt"]),
]
DUR = round(W[-1]['end'] + 2.75, 2)
out = [{"t0": 0.0 if i == 0 else round(W[k]['start'] - 0.1, 3), "text": s, "keys": ky, "w": k} for i, (k, s, ky) in enumerate(CH)]
for i, c in enumerate(out):
    c["t1"] = out[i + 1]["t0"] if i + 1 < len(out) else DUR
    n = len(c["text"].replace(' —', '').replace('|', ' ').split(' ')); print(f'{c["t0"]:6.2f}-{c["t1"]:6.2f} {n}w {(c["t1"]-c["t0"])/n:.2f}s/w  {c["text"]}')
json.dump({"dur": DUR, "chunks": out, "words": W}, open('timing.json', 'w'), ensure_ascii=False)
