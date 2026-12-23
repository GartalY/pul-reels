# Final master: highpass 80 + gate, loudnorm -14 / -1 dBTP (two-pass), then measure every pause >= 0.2 s (CLEAN PAUSES 4).
import json, subprocess, numpy as np
AF = "highpass=f=80,agate=threshold=0.012:ratio=6:attack=3:release=150"
m = subprocess.run(['ffmpeg', '-hide_banner', '-i', 'audio/mix.wav', '-af', AF + ',loudnorm=I=-14:TP=-1:LRA=11:print_format=json', '-f', 'null', '-'], capture_output=True, text=True).stderr
j = json.loads(m[m.rindex('{'):m.rindex('}') + 1])
ln = f"loudnorm=I=-14:TP=-1:LRA=11:measured_I={j['input_i']}:measured_TP={j['input_tp']}:measured_LRA={j['input_lra']}:measured_thresh={j['input_thresh']}:offset={j['target_offset']}:linear=true"
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', 'audio/mix.wav', '-af', AF + ',' + ln, '-ar', '48000', '-c:a', 'pcm_s16le', 'audio/master.wav'], check=True)
b = subprocess.run(['ffmpeg', '-v', 'error', '-i', 'audio/master.wav', '-f', 'f32le', '-ac', '1', '-ar', '48000', '-'], capture_output=True).stdout
x = np.frombuffer(b, np.float32); sr = 48000
W = json.load(open('audio/words_shifted.json'))['words']; worst = -200; rows = []
for a, c in zip(W, W[1:]):
    if c['start'] - a['end'] >= 0.2:
        seg = x[int((a['end'] + 0.05) * sr):int((c['start'] - 0.05) * sr)]
        r = 20 * np.log10(np.sqrt(np.mean(seg ** 2)) + 1e-10); worst = max(worst, r); rows.append(f"{a['text']}→{c['text']} {r:.1f}")
print('\n'.join(rows)); print('pause_floor_db', round(worst, 1))
e = subprocess.run(['ffmpeg', '-hide_banner', '-i', 'audio/master.wav', '-af', 'ebur128=peak=true', '-f', 'null', '-'], capture_output=True, text=True).stderr
print(e[e.rindex('Summary'):].replace('\n', ' ')[:400])
