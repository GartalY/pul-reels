# NO voice (ElevenLabs free credits used up until 13 Dec) -> subtitle bar carries the words; phrase timing by reading speed.
import json
CH = [
 (0.0,  "1 qrup, 2 qardaş!", ["qrup,", "qardaş!"]),
 (2.3,  "Avro-2028 seçməsində Azərbaycan", ["Avro-2028", "Azərbaycan"]),
 (4.2,  "Türkiyə ilə bir qrupa düşdü.", ["Türkiyə"]),
 (6.4,  "Qrupda Slovakiya", ["Slovakiya"]),
 (7.7,  "və San-Marino da var.", ["San-Marino"]),
 (9.5,  "4-cü rəqib hələ bəlli deyil.", ["4-cü", "rəqib"]),
 (11.6, "Ya Almaniya gələcək,", ["Almaniya"]),
 (13.1, "ya Belçika.", ["Belçika."]),
 (14.5, "2010-cu ildə Azərbaycan Bakıda", ["2010-cu", "Bakıda"]),
 (16.4, "Türkiyəni 1:0 udmuşdu.", ["1:0"]),
 (18.6, "Seçmə oyunları 2027-ci ilin martında başlayır.", ["martında"]),
 (21.2, "Bəyən və izlə —", ["Bəyən", "izlə"]),
 (22.9, "hər gün bilmədiyin bir fakt!", ["fakt!"]),
]
DUR = 26.0
out = [{"t0": t, "text": s, "keys": k} for t, s, k in CH]
for i, c in enumerate(out):
    c["t1"] = out[i + 1]["t0"] if i + 1 < len(out) else DUR
    n = len(c["text"].replace(' —', '').split()); print(f'{c["t0"]:6.2f}-{c["t1"]:6.2f} {n}w {(c["t1"]-c["t0"])/n:.2f}s/w  {c["text"]}')
print('words', sum(len(c['text'].replace(' —','').split()) for c in out))
json.dump({"dur": DUR, "chunks": out}, open('timing.json', 'w'), ensure_ascii=False)
