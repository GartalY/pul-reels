# NO voice (ElevenLabs free credits used up until 13 Dec) -> subtitle bar carries the words; phrase timing by reading speed.
import json
NB = ' '
CH = [
 (0.0,  f"1{NB}600 il itkin qalan məzar", ["1 600", "itkin"]),
 (2.3,  "parkın altında ola bilər.", ["parkın", "altında"]),
 (4.3,  "Yunan arxeoloq deyir ki,", ["arxeoloq"]),
 (6.1,  "bu, Makedoniyalı İskəndərin məzarıdır.", ["Makedoniyalı", "İskəndərin"]),
 (8.7,  "Misirin İsgəndəriyyə şəhərində,", ["İsgəndəriyyə"]),
 (10.6, "10 metr dərinlikdə", ["10", "metr"]),
 (12.2, "nəhəng bina tapılıb.", ["bina"]),
 (14.0, "Amma insan qalığı tapılmayıb,", ["tapılmayıb,"]),
 (16.0, "sübut hələ yoxdur.", ["sübut", "yoxdur."]),
 (17.6, "Maraqlısı budur:", ["Maraqlısı"]),
 (19.0, "Nizami «İskəndərnamə»də", ["Nizami", "«İskəndərnamə»də"]),
 (20.9, "İskəndəri Bərdəyə gətirib.", ["Bərdəyə"]),
 (23.0, "Bəyən və izlə —", ["Bəyən", "izlə"]),
 (24.6, "hər gün bilmədiyin bir fakt!", ["fakt!"]),
]
DUR = 27.5
out = [{"t0": t, "text": s, "keys": k} for t, s, k in CH]
for i, c in enumerate(out):
    c["t1"] = out[i + 1]["t0"] if i + 1 < len(out) else DUR
    n = len(c["text"].replace(' —', '').split()); print(f'{c["t0"]:6.2f}-{c["t1"]:6.2f} {n}w {(c["t1"]-c["t0"])/n:.2f}s/w  {c["text"]}')
json.dump({"dur": DUR, "chunks": out}, open('timing.json', 'w'), ensure_ascii=False)
