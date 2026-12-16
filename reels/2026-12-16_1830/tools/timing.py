# NO voice (ElevenLabs free credits: 154 left, 331 needed) -> subtitle bar carries voice_text (digits, "bp"); phrase timing by reading speed.
import json
CH = [
 (0.0,  "Amerikada 8 qaz quyusu —", ["8", "qaz"]),
 (2.3,  "onlarda Azərbaycanın|da payı var!", ["Azərbaycanın", "payı"]),
 (4.8,  "SOCAR və bp|Mayamidə saziş imzaladı.", ["SOCAR", "bp"]),
 (7.6,  "Luizianadakı quyuları|bp qazacaq,", ["Luizianadakı", "bp"]),
 (10.0, "SOCAR isə pay alır.", ["SOCAR", "pay"]),
 (12.0, "Ən maraqlısı:", ["maraqlısı:"]),
 (13.4, "Bibiheybətdə neft quyusu|1846-cı ildə qazılıb.", ["Bibiheybətdə", "1846-cı"]),
 (16.6, "Amerikadakı Dreyk quyusundan", ["Dreyk"]),
 (18.6, "13 il əvvəl!", ["13", "il"]),
 (20.4, "Bəyən və izlə —", ["Bəyən", "izlə"]),
 (21.9, "hər gün bilmədiyin bir fakt!", ["fakt!"]),
]
DUR = 26.5
out = [{"t0": t, "text": s, "keys": k} for t, s, k in CH]
for i, c in enumerate(out):
    c["t1"] = out[i + 1]["t0"] if i + 1 < len(out) else DUR
    n = len(c["text"].replace(' —', '').replace('|', ' ').split()); print(f'{c["t0"]:6.2f}-{c["t1"]:6.2f} {n}w {(c["t1"]-c["t0"])/n:.2f}s/w  {c["text"]}')
json.dump({"dur": DUR, "chunks": out}, open('timing.json', 'w'), ensure_ascii=False)
