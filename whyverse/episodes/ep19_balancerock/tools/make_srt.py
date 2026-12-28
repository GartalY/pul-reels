# SRT from the measured timeline: cues of <= 9 words, broken at punctuation, timed by the word estimates
import json, re, sys
src, dst = sys.argv[1], sys.argv[2]
s = open(src).read(); d = json.loads(s[s.index('=') + 1:s.index(';if(')])
def tc(t):
    ms = int(round(t * 1000)); h, ms = divmod(ms, 3600000); m, ms = divmod(ms, 60000); s_, ms = divmod(ms, 1000)
    return f'{h:02}:{m:02}:{s_:02},{ms:03}'
cues = []
def sane(l):
    # if the punctuation-gap anchors went wrong (a phrase far too fast or slow for its letters), spread the words evenly by letters
    ws = l['words']; import statistics
    rates = []; cur = []
    for i, w in enumerate(ws):
        cur.append(w)
        if re.search(r'[.,?!:;]$', w['w']) or i == len(ws) - 1:
            ch = sum(len(x['w']) for x in cur); rates.append((cur[-1]['end'] - cur[0]['t']) / max(1, ch)); cur = []
    m = statistics.median(rates)
    if all(0.45 * m <= r <= 2.2 * m for r in rates): return ws
    t0, t1 = ws[0]['t'], ws[-1]['end']; tot = sum(len(x['w']) + 2 for x in ws); acc = 0; out = []
    for w in ws:
        a = t0 + (t1 - t0) * acc / tot; acc += len(w['w']) + 2; out.append({'w': w['w'], 't': a, 'end': t0 + (t1 - t0) * acc / tot})
    return out
for l in d['lines']:
    ws = sane(l); phr = []; cur = []
    for i, w in enumerate(ws):
        cur.append(w)
        if re.search(r'[.,?!:;]$', w['w']) or i == len(ws) - 1: phr.append(cur); cur = []
    merged = []
    for p_ in phr:
        if merged and (len(merged[-1]) < 3 or len(p_) < 3) and len(merged[-1]) + len(p_) <= 10 and not re.search(r'[.?!]$', merged[-1][-1]['w']): merged[-1] = merged[-1] + p_
        else: merged.append(p_)
    for p_ in merged:
        k = -(-len(p_) // 10); n = -(-len(p_) // k)
        for j in range(0, len(p_), n):
            c = p_[j:j + n]; cues.append([c[0]['t'], c[-1]['end'], ' '.join(x['w'] for x in c)])
    cues[-1][1] = max(cues[-1][1], l['end'])
for i in range(len(cues) - 1): cues[i][1] = min(cues[i][1] + 0.25, cues[i + 1][0] - 0.02)
with open(dst, 'w') as f:
    for i, (a, b, txt) in enumerate(cues, 1): f.write(f'{i}\n{tc(a)} --> {tc(b)}\n{txt}\n\n')
print(len(cues), 'cues')
