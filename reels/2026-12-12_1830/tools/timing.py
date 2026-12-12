# NO voice (ElevenLabs free credits used up until 13 Dec) -> subtitle bar carries voice_text (digits); phrase timing by reading speed.
import json
CH = [
 (0.0,  "117 il yaşadı,", ["117", "il"]),
 (1.9,  "6 hökmdarın|dövrünü gördü!", ["6", "hökmdarın"]),
 (4.2,  "İngiltərəli|Ethel Caterham", ["Ethel", "Caterham"]),
 (6.2,  "yuxuda dünyasını dəyişdi.", ["yuxuda"]),
 (8.3,  "O, dünyanın ən yaşlı|sakini idi.", ["ən", "yaşlı"]),
 (10.6, "Sirri: heç kimlə|mübahisə etmə.", ["mübahisə", "etmə."]),
 (13.0, "Tarixi rekord|122 ildir.", ["122"]),
 (15.2, "Lerikli|Şirəli Müslümovun", ["Lerikli", "Şirəli", "Müslümovun"]),
 (17.2, "168 yaşı isə", ["168"]),
 (18.9, "sübut olunmayıb.", ["sübut", "olunmayıb."]),
 (21.0, "Bəyən və izlə —", ["Bəyən", "izlə"]),
 (22.6, "hər gün bilmədiyin bir fakt!", ["fakt!"]),
]
DUR = 26.2
out = [{"t0": t, "text": s, "keys": k} for t, s, k in CH]
for i, c in enumerate(out):
    c["t1"] = out[i + 1]["t0"] if i + 1 < len(out) else DUR
    n = len(c["text"].replace(' —', '').replace('|', ' ').split()); print(f'{c["t0"]:6.2f}-{c["t1"]:6.2f} {n}w {(c["t1"]-c["t0"])/n:.2f}s/w  {c["text"]}')
json.dump({"dur": DUR, "chunks": out}, open('timing.json', 'w'), ensure_ascii=False)
