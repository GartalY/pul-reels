# One sentence (or clause) per screen, timed to Arif's words (audio/words_shifted.json).
import json
W = json.load(open('audio/words_shifted.json'))['words']
N = '\u00a0'
CH = [
 (0,  f"Zeynəb Xanlarova təxminən|50{N}dərəcə istidə konsert verib!", ["Zeynəb", "Xanlarova", f"50{N}dərəcə"]),
 (8,  "Bu, Yəməndə,|açıq səma altında olub.", ["Yəməndə"]),
 (14, f"Bu həftə onun|90{N}yaşı tamam oldu", [f"90{N}yaşı"]),
 (21, "və Prezident ona|«Şərəf» ordenini təqdim etdi.", ["Şərəf", "ordenini"]),
 (28, "Amma müğənnilik onun|ilk peşəsi deyildi.", ["ilk", "peşəsi"]),
 (34, "Əvvəlcə pedaqoji|məktəbi bitirmişdi,", ["pedaqoji", "məktəbi"]),
 (38, f"5{N}il sonra isə|operada oxuyurdu.", [f"5{N}il", "operada"]),
 (44, "Bəyən və izlə —|hər gün bilmədiyin bir fakt!", ["Bəyən", "izlə", "fakt"]),
]
DUR = round(W[-1]['end'] + 2.6, 2)
out = [{"t0": 0.0 if i == 0 else round(W[k]['start'] - 0.1, 3), "text": s, "keys": ky, "w": k} for i, (k, s, ky) in enumerate(CH)]
for i, c in enumerate(out):
    c["t1"] = out[i + 1]["t0"] if i + 1 < len(out) else DUR
    n = len(c["text"].replace(' —', '').replace('|', ' ').split(' ')); print(f'{c["t0"]:6.2f}-{c["t1"]:6.2f} {n}w {(c["t1"]-c["t0"])/n:.2f}s/w  {c["text"]}')
json.dump({"dur": DUR, "chunks": out, "words": W}, open('timing.json', 'w'), ensure_ascii=False)
