# Build the 9:16 cut Short from the final 16:9 episode: blurred full-bleed background, the 16:9 picture in the middle, hook title on top,
# one clause per caption in ONE fixed bar, end line "Full video on our YouTube: Whyverse". Voice = several time ranges of the final audio
# (AUDIO), picture = its own ranges (VIDEO, same total length), so the Short opens on a moving picture instead of a chapter card.
# usage: python3 make_shorts.py <episode.mp4> <timeline.js> <out_dir>
import json, os, re, subprocess, sys
from PIL import Image, ImageDraw, ImageFont
SRC, TLF, OUT = sys.argv[1:4]; os.makedirs(OUT, exist_ok=True)
FONTS = os.path.join(os.path.dirname(os.path.abspath(TLF)), 'engine', 'fonts')
s = open(TLF).read(); TL = json.loads(s[s.index('=') + 1:s.index(';if(')]); L = {l['id']: l for l in TL['lines']}
def wt(i, w, n=0, end=False):
    k = [x for x in L[i]['words'] if re.sub(r'\W', '', x['w'].lower()).startswith(w)][n]; return k['end' if end else 't']
NAME, TITLE = 'ep18_s1_song_saved_island', ['78,000 PEOPLE.', 'A GIANT TSUNAMI.', '7 DEATHS.']
# last word of each range (word times are estimates, the cut sits in the measured pause)
LAST = {'c6_2': 'began.', 'c6_3': 'land.'}
AUDIO = [(L['c6_1h']['t'] - 0.08, L['c6_1h']['end'] + 0.15), (L['c6_2']['t'] - 0.05, wt('c6_2', 'in', 2) - 0.5), (L['c6_3']['t'] - 0.05, wt('c6_3', 'land', 0, True) + 0.12), (L['c6_4']['t'] - 0.05, L['c6_4']['end'] + 0.25)]
HOLD = 1.5
def ev(k): return float(subprocess.run(['node', '-e', f"console.log(require('{os.path.abspath(os.path.dirname(TLF))}/score').ev.{k})"], capture_output=True, text=True).stdout)
d = [b - a for a, b in AUDIO]
# picture for the hook: the 2004 wave crossing the Indian Ocean, then the villagers watching the sea
v0 = ev('c5_cross') - 0.75; n0 = min(d[0], ev('c5_dead') - 1.65 - v0)
VIDEO = [(v0, v0 + n0)] + ([(ev('c6_s1b') + 0.35, ev('c6_s1b') + 0.35 + d[0] - n0)] if d[0] - n0 > 0.05 else []) + AUDIO[1:]
print('segments', [round(b - a, 2) for a, b in VIDEO], 'total', round(sum(d) + HOLD, 2))
NUM = [('seventy-eight thousand', '78,000'), ('seven deaths.', '7 deaths.'), ('two thousand and four', '2004'), ('ninety-seven', '97')]
def words():
    out = []; off = 0
    for a, b in AUDIO:
        for l in TL['lines']:
            if not (a - 0.2 <= l['t'] < b): continue
            for w in l['words']:
                out.append({'w': w['w'], 't': min(w['t'], b - 0.35) - a + off, 'end': min(w['end'], b) - a + off})
                if w['w'] == LAST.get(l['id']): break
        off += b - a
    r = []; i = 0
    while i < len(out):
        for src, dst in NUM:
            n = len(src.split())
            if ' '.join(x['w'].lower() for x in out[i:i + n]) == src: r.append({'w': dst, 't': out[i]['t'], 'end': out[i + n - 1]['end']}); i += n; break
        else: r.append(out[i]); i += 1
    return r
def ass(path, tot):
    ws = words(); cues = []; cur = []
    for i, w in enumerate(ws):
        cur.append(w); full = re.search(r'[.?!]$', w['w']); com = re.search(r'[,:;]$', w['w'])
        if full or (com and len(cur) >= 3) or len(cur) >= 11 or i == len(ws) - 1: cues.append(cur); cur = []
    ts = lambda x: f'{int(x // 3600)}:{int(x % 3600 // 60):02d}:{x % 60:05.2f}'
    hdr = '[Script Info]\nScriptType: v4.00+\nPlayResX: 1080\nPlayResY: 1920\nWrapStyle: 0\n\n[V4+ Styles]\nFormat: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding\nStyle: Cap,Inter,66,&H00FFFFFF,&H00FFFFFF,&H30662B12,&H30662B12,-1,0,0,0,100,100,0,0,3,20,0,8,90,90,1345,1\n\n[Events]\nFormat: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text\n'
    ev_ = []; stop = tot - HOLD
    for k, c in enumerate(cues): ev_.append(f"Dialogue: 0,{ts(c[0]['t'])},{ts(min(stop, cues[k + 1][0]['t'] if k + 1 < len(cues) else stop))},Cap,,0,0,0,,{' '.join(x['w'] for x in c)}")
    ev_.append(f'Dialogue: 0,{ts(stop)},{ts(tot)},Cap,,0,0,0,,Full video on our\\NYouTube: Whyverse'); open(path, 'w').write(hdr + '\n'.join(ev_) + '\n')
def overlay(path):
    im = Image.new('RGBA', (1080, 1920), (0, 0, 0, 0)); g = ImageDraw.Draw(im); y = 250
    for i, line in enumerate(TITLE):
        sz = 92; f = ImageFont.truetype(f'{FONTS}/Bungee-Regular.ttf', sz)
        while g.textlength(line, font=f) > 920: sz -= 2; f = ImageFont.truetype(f'{FONTS}/Bungee-Regular.ttf', sz)
        w = g.textlength(line, font=f); x = (1080 - w) / 2; hot = i == 2
        g.rounded_rectangle([x - 26, y - 10, x + w + 26, y + 112], 16, fill=(222, 106, 58, 255) if hot else (251, 249, 240, 255), outline=(18, 43, 102, 255), width=6); g.text((x, y + (92 - sz) * 0.5), line, font=f, fill=(251, 249, 240, 255) if hot else (18, 43, 102, 255)); y += 138
    im.save(path)
tot = sum(d) + HOLD; ov = f'{OUT}/{NAME}_ov.png'; overlay(ov); a_ = f'{OUT}/{NAME}.ass'; ass(a_, tot); out = f'{OUT}/{NAME}.mp4'
inp = []; fc = ''
for a, b in VIDEO: inp += ['-ss', f'{a:.3f}', '-t', f'{b - a:.3f}', '-i', SRC]
nv = len(VIDEO)
for a, b in AUDIO: inp += ['-ss', f'{a:.3f}', '-t', f'{b - a:.3f}', '-i', SRC]
inp += ['-loop', '1', '-i', ov]
for i in range(nv): fc += f'[{i}:v]fps=60,setpts=PTS-STARTPTS[v{i}];'
for i, (a, b) in enumerate(AUDIO): fc += f'[{nv + i}:a]afade=t=in:d=0.04,afade=t=out:st={b - a - 0.06:.3f}:d=0.06,asetpts=PTS-STARTPTS[a{i}];'
fc += ''.join(f'[v{i}]' for i in range(nv)) + f'concat=n={nv}:v=1:a=0,tpad=stop_mode=clone:stop_duration={HOLD + 0.5}[vv];' + ''.join(f'[a{i}]' for i in range(len(AUDIO))) + f'concat=n={len(AUDIO)}:v=0:a=1,apad=pad_dur={HOLD + 0.5}[a];'
fc += f"[vv]split=2[p][q];[p]scale=-2:1920,crop=1080:1920,boxblur=28:2,eq=brightness=-0.10[bg];[q]scale=1080:-2[fg];[bg][fg]overlay=0:706[o1];[o1][{nv + len(AUDIO)}:v]overlay=0:0,subtitles={a_}:fontsdir={FONTS},fade=t=out:st={tot - 0.3:.2f}:d=0.3[v]"
subprocess.run(['ffmpeg', '-v', 'error', '-y', *inp, '-filter_complex', fc, '-map', '[v]', '-map', '[a]', '-t', f'{tot:.3f}', '-c:v', 'libx264', '-preset', 'medium', '-crf', '20', '-pix_fmt', 'yuv420p', '-r', '60', '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', out], check=True)
print(out, round(tot, 2), 's')
