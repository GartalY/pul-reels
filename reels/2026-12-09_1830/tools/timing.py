# NO voice (ElevenLabs free credits used up until 13 Dec) -> subtitle bar carries the words; phrase timing by reading speed.
import json
CH = [
 (0.0,  "55 santimetr qar!", ["55", "santimetr"]),
 (1.6,  "Bu səhər Zaqatalanın", ["Zaqatalanın"]),
 (3.0,  "Əlibəy kəndində", ["Əlibəy"]),
 (4.0,  "qar yarım metri keçdi.", ["yarım", "metri"]),
 (5.8,  "Qaxda isə qar", ["Qaxda"]),
 (7.0,  "50 santimetrə çatıb.", ["50"]),
 (8.6,  "Dünən güclü külək", ["külək"]),
 (10.0, "Naxçıvana uçan təyyarəni", ["Naxçıvana"]),
 (11.5, "geri qaytardı.", ["geri"]),
 (12.8, "Bəs Bakı?", ["Bakı?"]),
 (14.2, "Paytaxtın son onilliklərin", ["onilliklərin"]),
 (15.7, "ən güclü qarı", ["ən", "güclü"]),
 (16.9, "2002-ci ildə yağıb:", ["2002-ci"]),
 (18.4, "50 santimetr!", ["50", "santimetr!"]),
 (20.0, "Bəyən və izlə —", ["Bəyən", "izlə"]),
 (21.7, "hər gün bilmədiyin bir fakt!", ["fakt!"]),
]
DUR = 26.0
out = [{"t0": t, "text": s, "keys": k} for t, s, k in CH]
for i, c in enumerate(out):
    c["t1"] = out[i + 1]["t0"] if i + 1 < len(out) else DUR
    n = len(c["text"].replace(' —', '').split()); print(f'{c["t0"]:6.2f}-{c["t1"]:6.2f} {n}w {(c["t1"]-c["t0"])/n:.2f}s/w  {c["text"]}')
print('words', sum(len(c['text'].replace(' —','').split()) for c in out))
json.dump({"dur": DUR, "chunks": out}, open('timing.json', 'w'), ensure_ascii=False)
