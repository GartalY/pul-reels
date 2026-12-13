# NO voice (ElevenLabs free credits used up: 154 left, 340 needed) -> subtitle bar carries voice_text (digits); phrase timing by reading speed.
import json
CH = [
 (0.0,  "Dünya iqtisadiyyatının|təxminən 85 faizi", ["85", "faizi"]),
 (2.4,  "bir masada!", ["masada!"]),
 (3.7,  "Sabah Mayamidə|G20 sammiti başlayır.", ["Mayamidə", "G20"]),
 (6.3,  "Azərbaycan G20|üzvü deyil.", ["deyil."]),
 (8.4,  "Amma qonaq kimi|dəvət olunub.", ["qonaq"]),
 (10.7, "Prezident İlham Əliyev|artıq Mayamidədir.", ["İlham", "Əliyev"]),
 (13.2, "Bu, ilk dəfə deyil.", ["ilk", "dəfə"]),
 (15.0, "2015-ci ildə|Antalyadakı sammitə də", ["2015-ci", "Antalyadakı"]),
 (17.5, "qonaq çağırılmışdı.", ["qonaq"]),
 (19.4, "Bəyən və izlə —", ["Bəyən", "izlə"]),
 (21.0, "hər gün bilmədiyin bir fakt!", ["fakt!"]),
]
DUR = 25.4
out = [{"t0": t, "text": s, "keys": k} for t, s, k in CH]
for i, c in enumerate(out):
    c["t1"] = out[i + 1]["t0"] if i + 1 < len(out) else DUR
    n = len(c["text"].replace(' —', '').replace('|', ' ').split()); print(f'{c["t0"]:6.2f}-{c["t1"]:6.2f} {n}w {(c["t1"]-c["t0"])/n:.2f}s/w  {c["text"]}')
json.dump({"dur": DUR, "chunks": out}, open('timing.json', 'w'), ensure_ascii=False)
