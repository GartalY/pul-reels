# One sentence (or clause) per screen, timed to Arif's words (audio/words_shifted.json).
import json
W = json.load(open('audio/words_shifted.json'))['words']
N = '\u00a0'
CH = [
 (0,  f"90{N}il əvvəl,|Yeni il gecəsi doğulan", [f"90{N}il"]),
 (7,  "Eldəniz Zeynalovun adını|Səməd Vurğun qoyub!", ["Eldəniz", "Zeynalovun", "Səməd", "Vurğun"]),
 (13, f"Bu sevimli aktyor|13{N}yaşında səhnəyə çıxdı,", [f"13{N}yaşında"]),
 (21, "«Bir cənub şəhərində» filmindəki|Tofiq rolu ilə isə məşhurlaşdı.", ["Tofiq"]),
 (30, f"Bu gün onun|90{N}yaşı tamam olardı.", [f"90{N}yaşı"]),
 (37, f"Dostu, aktyor Mikayıl Mirzə də|yanvarın 1-də,", ["Mikayıl", "Mirzə"]),
 (44, f"düz 10{N}il sonra|doğulmuşdu.", [f"10{N}il"]),
 (49, "Bəyən və izlə —|hər gün bilmədiyin bir fakt!", ["Bəyən", "izlə", "fakt"]),
]
DUR = round(W[-1]['end'] + 2.6, 2)
out = [{"t0": 0.0 if i == 0 else round(W[k]['start'] - 0.1, 3), "text": s, "keys": ky, "w": k} for i, (k, s, ky) in enumerate(CH)]
for i, c in enumerate(out):
    c["t1"] = out[i + 1]["t0"] if i + 1 < len(out) else DUR
    n = len(c["text"].replace(' —', '').replace('|', ' ').split(' ')); print(f'{c["t0"]:6.2f}-{c["t1"]:6.2f} {n}w {(c["t1"]-c["t0"])/n:.2f}s/w  {c["text"]}')
json.dump({"dur": DUR, "chunks": out, "words": W}, open('timing.json', 'w'), ensure_ascii=False)
