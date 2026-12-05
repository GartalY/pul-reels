# NO voice (ElevenLabs free credits used up until 13 Dec) -> subtitle bar carries the words; phrase timing by reading speed.
import json
NB = ' '
CH = [
 (0.0,  "50 qat xəmir!", ["50", "qat"]),
 (1.9,  "Paxlava UNESCO-nun", ["Paxlava"]),
 (3.6,  "irs siyahısına düşdü.", ["irs"]),
 (5.4,  "Müraciəti Azərbaycan və Türkiyə", ["Azərbaycan", "Türkiyə"]),
 (7.7,  "birlikdə verib.", ["birlikdə"]),
 (9.1,  f"Bakı paxlavası 10–12{NB}qat olur.", ["Bakı", f"10–12{NB}qat"]),
 (11.6, "Qubada isə qatlar 50-yə çatır!", ["Qubada", "50-yə"]),
 (14.2, "Bəzi yunanlar isə", ["yunanlar"]),
 (15.9, "paxlavanı özlərininki sayır.", ["özlərininki"]),
 (17.8, "Amma UNESCO sahib seçmir.", ["sahib", "seçmir."]),
 (19.8, "Novruz, lavaş, dolma, çay.", ["Novruz,", "lavaş,", "dolma,", "çay."]),
 (22.0, "İndi də paxlava!", ["paxlava!"]),
 (23.6, "Bəyən və izlə —", ["Bəyən", "izlə"]),
 (25.2, "hər gün bilmədiyin bir fakt!", ["fakt!"]),
]
DUR = 27.8
out = [{"t0": t, "text": s, "keys": k} for t, s, k in CH]
for i, c in enumerate(out):
    c["t1"] = out[i + 1]["t0"] if i + 1 < len(out) else DUR
    n = len(c["text"].replace(' —', '').split()); print(f'{c["t0"]:6.2f}-{c["t1"]:6.2f} {n}w {(c["t1"]-c["t0"])/n:.2f}s/w  {c["text"]}')
json.dump({"dur": DUR, "chunks": out}, open('timing.json', 'w'), ensure_ascii=False)
