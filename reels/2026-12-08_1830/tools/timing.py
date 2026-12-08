# NO voice (ElevenLabs free credits used up until 13 Dec) -> subtitle bar carries the words; phrase timing by reading speed.
import json
CH = [
 (0.0,  "9 yaşlı Sabah", ["9", "Sabah"]),
 (1.4,  "103 yaşlı Vilyarreala qarşı!", ["103", "Vilyarreala"]),
 (3.0,  "Bu axşam Çempionlar Liqasında", ["Çempionlar", "Liqasında"]),
 (4.8,  "Sabah Vilyarrealın qonağıdır.", ["Vilyarrealın"]),
 (6.5,  "Bu, Sabahın ilk", ["ilk"]),
 (7.9,  "Çempionlar Liqası mövsümüdür.", ["mövsümüdür."]),
 (9.5,  "5 oyunda 3 xal toplayıb.", ["5", "3", "xal"]),
 (11.7, "Amma Vilyarreal 2021-də", ["2021-də"]),
 (13.2, "Mançester Yunaytedi", ["Mançester", "Yunaytedi"]),
 (14.6, "penaltilərlə 11:10 udub,", ["11:10"]),
 (16.9, "Avropa Liqasını qazanıb.", ["Avropa", "Liqasını"]),
 (18.8, "Oyun saat 21:45-də başlayır.", ["21:45-də"]),
 (21.0, "Bəyən və izlə —", ["Bəyən", "izlə"]),
 (22.7, "hər gün bilmədiyin bir fakt!", ["fakt!"]),
]
DUR = 26.0
out = [{"t0": t, "text": s, "keys": k} for t, s, k in CH]
for i, c in enumerate(out):
    c["t1"] = out[i + 1]["t0"] if i + 1 < len(out) else DUR
    n = len(c["text"].replace(' —', '').split()); print(f'{c["t0"]:6.2f}-{c["t1"]:6.2f} {n}w {(c["t1"]-c["t0"])/n:.2f}s/w  {c["text"]}')
print('words', sum(len(c['text'].replace(' —','').split()) for c in out))
json.dump({"dur": DUR, "chunks": out}, open('timing.json', 'w'), ensure_ascii=False)
