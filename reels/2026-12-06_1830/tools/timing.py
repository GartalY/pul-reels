# NO voice (ElevenLabs free credits used up until 13 Dec) -> subtitle bar carries the words; phrase timing by reading speed.
import json
NB = ' '
CH = [
 (0.0,  "54 komanda, 24 yer!", ["54", "24"]),
 (2.1,  "Bu axşam Avro-2028-in", ["Avro-2028-in"]),
 (3.8,  "seçmə püşkü atılır.", ["püşkü"]),
 (5.5,  "Azərbaycan 5-ci səbətdədir.", ["Azərbaycan", "5-ci"]),
 (7.5,  "Yəni 4 rəqib, 8 oyun.", ["4", "8"]),
 (9.6,  "Rəqiblərdən biri Avropanın", ["biri"]),
 (11.2, "ən güclülərindən olacaq.", ["güclülərindən"]),
 (12.9, "Bəlkə Fransa,", ["Fransa,"]),
 (14.2, "bəlkə İspaniya?", ["İspaniya?"]),
 (15.7, "Bakı Avro-2020-də", ["Bakı"]),
 (17.1, "4 oyun qəbul etmişdi.", ["4", "oyun"]),
 (19.0, "İndi növbə millimizindir!", ["millimizindir!"]),
 (20.9, f"Cavab saat 21:00-da bəlli olacaq.", ["21:00-da"]),
 (23.4, "Bəyən və izlə —", ["Bəyən", "izlə"]),
 (25.0, "hər gün bilmədiyin bir fakt!", ["fakt!"]),
]
DUR = 27.6
out = [{"t0": t, "text": s, "keys": k} for t, s, k in CH]
for i, c in enumerate(out):
    c["t1"] = out[i + 1]["t0"] if i + 1 < len(out) else DUR
    n = len(c["text"].replace(' —', '').split()); print(f'{c["t0"]:6.2f}-{c["t1"]:6.2f} {n}w {(c["t1"]-c["t0"])/n:.2f}s/w  {c["text"]}')
print('words', sum(len(c['text'].replace(' —','').split()) for c in out))
json.dump({"dur": DUR, "chunks": out}, open('timing.json', 'w'), ensure_ascii=False)
