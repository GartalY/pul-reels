# NO voice (ElevenLabs free credits used up until 13 Dec) -> subtitle bar carries the words; phrase timing by reading speed.
import json
CH = [
 (0.0,  "1 milyon dollar!", ["1", "milyon", "dollar!"]),
 (1.5,  "Astaralı müəllim Babək Rzazadə", ["Babək", "Rzazadə"]),
 (3.5,  "«müəllimlərin Nobeli»|adlanan", ["müəllimlərin", "Nobeli"]),
 (5.2,  "mükafatın finalçısıdır.", ["finalçısıdır"]),
 (6.6,  "20 mindən çox müraciətdən", ["20", "mindən"]),
 (8.5,  "50 nəfər seçilib.", ["50"]),
 (10.1, "O, internetsiz işləyən", ["internetsiz"]),
 (11.7, "ingilis dili tətbiqi hazırlayıb.", ["tətbiqi"]),
 (13.6, "Mətnləri özü səsləndirib.", ["özü"]),
 (15.5, "2015-ci ildə", ["2015-ci"]),
 (16.8, "balakənli bir|müəllim də finalçı idi.", ["balakənli"]),
 (19.0, "Qalib fevralda bəlli olacaq.", ["fevralda"]),
 (21.2, "Bəyən və izlə —", ["Bəyən", "izlə"]),
 (22.8, "hər gün bilmədiyin bir fakt!", ["fakt!"]),
]
DUR = 26.5
out = [{"t0": t, "text": s, "keys": k} for t, s, k in CH]
for i, c in enumerate(out):
    c["t1"] = out[i + 1]["t0"] if i + 1 < len(out) else DUR
    n = len(c["text"].replace(' —', '').replace('|', ' ').split()); print(f'{c["t0"]:6.2f}-{c["t1"]:6.2f} {n}w {(c["t1"]-c["t0"])/n:.2f}s/w  {c["text"]}')
json.dump({"dur": DUR, "chunks": out}, open('timing.json', 'w'), ensure_ascii=False)
