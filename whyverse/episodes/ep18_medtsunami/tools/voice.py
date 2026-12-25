# one wav per line with Kokoro af_heart. Names are fixed at the phoneme level (FIX), so the script text stays normal.
# usage: python3 voice.py lines.json outdir [line ids to redo]
import json, sys, os, re, soundfile as sf
from kokoro_onnx import Kokoro
from kokoro_onnx.tokenizer import Tokenizer
src, outdir = sys.argv[1], sys.argv[2]; os.makedirs(outdir, exist_ok=True)
KD = os.environ.get('KOKORO_DIR', '/home/claude/kokoro'); tk = Tokenizer()
FIX = {"UNESCO's": 'juːnˈɛskoʊz', "Hokusai's": 'hˈoʊkuːsaɪz', 'UNESCO': 'juːnˈɛskoʊ', 'Hokusai': 'hˈoʊkuːsaɪ', 'Phalasarna': 'fˌæləsˈɑːɹnə', 'Amorgos': 'əmˈɔːɹɡoʊs', 'Samos': 'sˈeɪmɑːs', 'Messina': 'məsˈiːnə', 'Antibes': 'ɑːntˈiːb', 'Stromboli': 'stɹˈɑːmbəli',
       'Simeulue': 'sˌɪməlˈuːeɪ', 'Smong': 'smˈɔːŋ', 'smong': 'smˈɔːŋ', 'Nice': 'nˈiːs', 'Whyverse': 'wˈaɪvɜːs', 'TikTok': 'tˈɪktɑːk'}
def phon(text):
    text = text.replace('B.C.,', 'B C,').replace('B.C.', 'B C.'); parts = re.split('(' + '|'.join(FIX) + ')', text); out = ''
    for p in parts:
        if p in FIX: out += FIX[p]
        elif p: a = tk.phonemize(p, 'en-us') if re.search(r'\w', p) else p.strip(); out += (' ' if p[0] == ' ' else '') + a.strip() + (' ' if p[-1] == ' ' else '')
    return out
if len(sys.argv) > 3 and sys.argv[3] == '--show':
    for c, i, t in json.load(open(src)):
        if any(k in t for k in FIX) or 'B.C.' in t: print(i, phon(t))
    sys.exit()
k = Kokoro(os.path.join(KD, 'kokoro-v1.0.int8.onnx'), os.path.join(KD, 'voices-v1.0.bin')); only = set(sys.argv[3:]); dur = {}
for ch, lid, text in json.load(open(src)):
    p = f'{outdir}/{lid}.wav'
    if os.path.exists(p) and lid not in only: dur[lid] = sf.info(p).duration; continue
    a, sr = k.create(phon(text), voice='af_heart', speed=float(os.environ.get('SPEED', '0.94')), lang='en-us', is_phonemes=True)
    sf.write(p, a, sr); dur[lid] = len(a) / sr; print(lid, round(dur[lid], 2), flush=True)
json.dump(dur, open(f'{outdir}/durations.json', 'w'), indent=1); print('TOTAL', round(sum(dur.values()), 1))
