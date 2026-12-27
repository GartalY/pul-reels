# One sentence (or clause) per screen, timed to Arif's words (audio/words_shifted.json).
import json
W = json.load(open('audio/words_shifted.json'))['words']
N = '\u00a0'
CH = [
 (0,  f"5{N}dəqiqə 46{N}saniyə!", [f"5{N}dəqiqə", f"46{N}saniyə"]),
 (5,  "Maqnus Karlsen bir gediş üçün|bu qədər fikirləşdi.", ["Maqnus", "Karlsen"]),
 (13, "Rəqibi 21 yaşlı bakılı|Aydın Süleymanlı idi.", ["Aydın", "Süleymanlı"]),
 (21, "Dünən İstanbulda,|sürətli şahmat üzrə", ["İstanbulda", "sürətli", "şahmat"]),
 (26, "dünya çempionatında|heç-heçə etdilər.", ["heç-heçə"]),
 (30, "İlk gündən sonra|xalları bərabər idi.", ["bərabər"]),
 (36, "İyunda isə Aydın|Karlseni udmuşdu!", ["udmuşdu"]),
 (41, "Bəyən və izlə —|hər gün bilmədiyin bir fakt!", ["Bəyən", "izlə", "fakt"]),
]
DUR = round(W[-1]['end'] + 2.6, 2)
out = [{"t0": 0.0 if i == 0 else round(W[k]['start'] - 0.1, 3), "text": s, "keys": ky, "w": k} for i, (k, s, ky) in enumerate(CH)]
for i, c in enumerate(out):
    c["t1"] = out[i + 1]["t0"] if i + 1 < len(out) else DUR
    n = len(c["text"].replace(' —', '').replace('|', ' ').split(' ')); print(f'{c["t0"]:6.2f}-{c["t1"]:6.2f} {n}w {(c["t1"]-c["t0"])/n:.2f}s/w  {c["text"]}')
json.dump({"dur": DUR, "chunks": out, "words": W}, open('timing.json', 'w'), ensure_ascii=False)
