# Build 9:16 Shorts from the final 16:9 episode: blurred full-bleed background, the 16:9 picture in the middle,
# a hook title on top and a "full video on YouTube" line at the bottom (outside the platforms' UI zones).
# usage: python3 make_shorts.py <episode.mp4> <timeline.js> <out_dir>
import json, os, subprocess, sys
from PIL import Image, ImageDraw, ImageFont, ImageFilter

SRC, TLF, OUT = sys.argv[1], sys.argv[2], sys.argv[3]
FONTS = os.path.join(os.path.dirname(os.path.abspath(TLF)), 'engine', 'fonts')
os.makedirs(OUT, exist_ok=True)
s = open(TLF).read(); TL = json.loads(s[s.index('=') + 1:s.index(';if(')]); LINES = {l['id']: l for l in TL['lines']}

SHORTS = [
    ('ep15_s1_doubles_every_8_years', 'c2_1h', 'c2_3', ['YOUR RISK', 'OF DYING DOUBLES', 'EVERY 8 YEARS']),
]

def ass_for(t0, t1, path):
    # burned-in word captions for sound-off viewing: chunks of <= 4 words, white Bungee with a navy outline,
    # sitting on the lower part of the 16:9 picture (above the 'Full video' line, clear of the platform UI)
    import re
    words = [w for l in TL['lines'] for w in l['words'] if w['t'] >= t0 - 0.05 and w['t'] < t1 - 1.45]
    # captions read better with digits: merge spelled-out numbers into one token (keeps the first word's start, the last word's end)
    NUM = [('twenty-five,', '25,'), ('three thousand.', '3,000.'), ('thirty-three,', '33,'), ('fifteen hundred.', '1,500.'), ('forty-two,', '42,'),
           ('seven hundred and fifty.', '750.'), ('a hundred,', '100,'), ('eighties,', '80s,'), ('eight years.', '8 years.')]
    i = 0; out = []
    while i < len(words):
        hit = None
        for src, dst in NUM:
            n = len(src.split())
            if ' '.join(x['w'].lower() for x in words[i:i + n]) == src: hit = (n, dst); break
        if hit: out.append({'w': hit[1], 't': words[i]['t'], 'end': words[i + hit[0] - 1]['end']}); i += hit[0]
        else: out.append(words[i]); i += 1
    words = out
    cues, cur = [], []
    for i, w in enumerate(words):
        cur.append(w)
        if len(cur) >= 5 or (len(cur) >= 3 and re.search(r'[,]$', w['w'])) or re.search(r'[.,?!:;]$', w['w']) or i == len(words) - 1: cues.append(cur); cur = []
    def ts(x):
        x = max(0, x - t0); h = int(x // 3600); m = int(x % 3600 // 60); s_ = x % 60; return f'{h}:{m:02d}:{s_:05.2f}'
    hdr = '[Script Info]\nScriptType: v4.00+\nPlayResX: 1080\nPlayResY: 1920\n\n[V4+ Styles]\nFormat: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding\nStyle: Cap,Inter,74,&H00FFFFFF,&H00FFFFFF,&H50451B14,&H50451B14,-1,0,0,0,100,100,0,0,3,18,0,2,70,70,500,1\n\n[Events]\nFormat: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text\n'
    lines = []
    for k, c in enumerate(cues):
        a = c[0]['t']; b = min(c[-1]['end'] + 0.15, cues[k + 1][0]['t'] if k + 1 < len(cues) else c[-1]['end'] + 0.6)
        txt = ' '.join(x['w'] for x in c).upper().replace('{', '').replace('}', '')
        lines.append(f'Dialogue: 0,{ts(a)},{ts(b)},Cap,,0,0,0,,{{\\fad(60,40)}}{txt}')
    end = t1 - t0; lines.append(f'Dialogue: 1,{ts(t1 - 1.3)},{ts(t1)},Cap,,0,0,0,,{{\\fad(80,0)}}FULL VIDEO ON OUR\\NYOUTUBE: WHYVERSE')
    open(path, 'w').write(hdr + '\n'.join(lines) + '\n')

def overlay(title, path):
    W, H = 1080, 1920
    im = Image.new('RGBA', (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(im)
    big = ImageFont.truetype(os.path.join(FONTS, 'Bungee-Regular.ttf'), 92)
    hand = ImageFont.truetype(os.path.join(FONTS, 'Caveat-Bold.ttf'), 50)
    y = 236
    for i, line in enumerate(title):
        f = big; sz = 92
        while d.textlength(line, font=f) > 960: sz -= 4; f = ImageFont.truetype(os.path.join(FONTS, 'Bungee-Regular.ttf'), sz)
        w = d.textlength(line, font=f); x = (W - w) / 2
        pad = 26; box = [x - pad, y - 12, x + w + pad, y + 112]
        d.rounded_rectangle(box, 18, fill=(232, 96, 76, 255) if i % 2 == 0 else (255, 252, 244, 255), outline=(36, 48, 79, 255), width=6)
        d.text((x, y + (92 - sz) * 0.5), line, font=f, fill=(255, 252, 244, 255) if i % 2 == 0 else (36, 48, 79, 255)); y += 136
    cta = 'Full video on our YouTube: Whyverse'
    w = d.textlength(cta, font=hand); x = (W - w) / 2; yb = 662
    d.rounded_rectangle([x - 26, yb - 2, x + w + 26, yb + 66], 18, fill=(27, 43, 107, 235))
    d.text((x, yb), cta, font=hand, fill=(255, 248, 232, 255))
    im.save(path)

for name, a, b, title, *st in SHORTS:
    t0 = max(0, LINES[a]['t'] - 0.4)
    if st: t0 = next(w['t'] for w in LINES[a]['words'] if w['w'].lower().startswith(st[0])) - 0.15
    HOLD = 1.4; t1 = LINES[b]['end'] + 0.1; dur = t1 - t0; tot = dur + HOLD  # hold the last frame (the next shot changes look)
    ov = os.path.join(OUT, name + '_ov.png'); overlay(title, ov)
    out = os.path.join(OUT, name + '.mp4')
    ass = os.path.join(OUT, name + '.ass'); ass_for(t0, t1 + HOLD, ass)
    fc = ('[0:v]split=2[a][b];'
          '[a]scale=-2:1920,crop=1080:1920,boxblur=28:2,eq=brightness=-0.18:saturation=0.8[bg];'
          '[b]scale=1080:-2[fg];'
          '[bg][fg]overlay=0:(H-h)/2+40,tpad=stop_mode=clone:stop_duration=%.2f[v1];'
          '[v1][1:v]overlay=0:0,subtitles=%s:fontsdir=%s,fade=t=in:st=0:d=0.25,fade=t=out:st=%.2f:d=0.4[v]' % (HOLD, ass, FONTS, tot - 0.4))
    cmd = ['ffmpeg', '-v', 'error', '-y', '-ss', '%.3f' % t0, '-t', '%.3f' % dur, '-i', SRC, '-loop', '1', '-i', ov,
           '-filter_complex', fc, '-map', '[v]', '-map', '0:a', '-af', 'apad=pad_dur=%.2f,afade=t=in:st=0:d=0.2,afade=t=out:st=%.2f:d=0.4' % (HOLD, tot - 0.4), '-t', '%.3f' % tot,
           '-c:v', 'libx264', '-preset', 'medium', '-crf', '22', '-pix_fmt', 'yuv420p', '-r', '60', '-c:a', 'aac', '-b:a', '160k',
           '-movflags', '+faststart', out]
    subprocess.run(cmd, check=True)
    print(name, round(t0, 2), round(t1, 2), round(dur, 1), 's')
