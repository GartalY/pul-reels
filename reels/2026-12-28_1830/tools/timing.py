# One sentence (or clause) per screen, timed to Arif's words (audio/words_shifted.json).
import json
W = json.load(open('audio/words_shifted.json'))['words']
N = '\u00a0'
CH = [
 (0,  "Sürücülər, diqqət!", ["Sürücülər", "diqqət"]),
 (2,  f"Saatda 60 yox,|50{N}kilometr!", ["60", f"50{N}kilometr"]),
 (7,  "Yeni «Yol hərəkəti|haqqında» qanun layihəsi", ["Yol", "hərəkəti", "haqqında"]),
 (13, "şəhər və kəndlərdə|sürət həddini azaldır.", ["azaldır"]),
 (19, "Bu gün Milli Məclis onu|birinci oxunuşda qəbul etdi.", ["birinci", "oxunuşda"]),
 (28, "Pulsuz avtomagistralda isə|hədd 120-yə qalxır.", ["120-yə"]),
 (35, "Qanun təsdiqlənsə, gələn ilin|iyulunda qüvvəyə minəcək.", ["təsdiqlənsə", "iyulunda"]),
 (42, "Bəyən və izlə —|hər gün bilmədiyin bir fakt!", ["Bəyən", "izlə", "fakt"]),
]
DUR = round(W[-1]['end'] + 2.6, 2)
out = [{"t0": 0.0 if i == 0 else round(W[k]['start'] - 0.1, 3), "text": s, "keys": ky, "w": k} for i, (k, s, ky) in enumerate(CH)]
for i, c in enumerate(out):
    c["t1"] = out[i + 1]["t0"] if i + 1 < len(out) else DUR
    n = len(c["text"].replace(' —', '').replace('|', ' ').split(' ')); print(f'{c["t0"]:6.2f}-{c["t1"]:6.2f} {n}w {(c["t1"]-c["t0"])/n:.2f}s/w  {c["text"]}')
json.dump({"dur": DUR, "chunks": out, "words": W}, open('timing.json', 'w'), ensure_ascii=False)
