# Subtitle phrases timed to Arif's words (audio/words_shifted.json, 0.3 s sentence pauses inserted). word index -> chunk.
import json
W = json.load(open('audio/words_shifted.json'))['words']
CH = [  # (first word idx, text, keys)
 (0,  "Van zəlzələsi:|yeddi, yoxsa", ["Van", "zəlzələsi", "yeddi"]),
 (4,  "beş tam onda yeddi?", ["beş", "tam", "onda", "yeddi"]),
 (8,  "Əslində ikisi də|düzdür!", ["ikisi", "düzdür"]),
 (12, "Maqnituda zəlzələnin|öz gücüdür:", ["Maqnituda", "gücüdür"]),
 (16, "beş tam onda yeddi.", ["beş", "tam", "onda", "yeddi"]),
 (20, "Bal isə yerin necə|silkələndiyini göstərir.", ["Bal", "silkələndiyini"]),
 (26, "Mərkəzdə yeddi,", ["yeddi"]),
 (28, "Naxçıvanda|üç-dörd bal.", ["Naxçıvanda", "üç-dörd"]),
 (31, "İki min on birdə|azərbaycanlı xilasedicilər", ["azərbaycanlı", "xilasedicilər"]),
 (37, "Vanda on iki nəfəri|xilas etmişdi.", ["on", "iki", "nəfəri"]),
 (43, "Bəyən və izlə —", ["Bəyən", "izlə"]),
 (46, "hər gün bilmədiyin bir fakt!", ["fakt"]),
]
DUR = 27.4
out = [{"t0": 0.0 if i == 0 else round(W[k]['start'] - 0.06, 3), "text": s, "keys": ky, "w": k} for i, (k, s, ky) in enumerate(CH)]
for i, c in enumerate(out):
    c["t1"] = out[i + 1]["t0"] if i + 1 < len(out) else DUR
    n = len(c["text"].replace(' —', '').replace('|', ' ').split()); print(f'{c["t0"]:6.2f}-{c["t1"]:6.2f} {n}w {(c["t1"]-c["t0"])/n:.2f}s/w  {c["text"]}   [{W[c["w"]]["text"]}]')
json.dump({"dur": DUR, "chunks": out, "words": W}, open('timing.json', 'w'), ensure_ascii=False)
