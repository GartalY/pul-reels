# Critique — 23 Dec 2026 18:30 Superay (phone sheets, 9x16)
Calm-pace build (Gartal 22 Dec): 4 photos + end card, each photo 4.4–7 s, one sentence per screen, one decoration per photo, soft 0.45 s dissolves.
## Round 1
Scores: hook 8, readability 7, motion 7, variety 7, accuracy 7, sound —.
Worst three: (1) Baku photo pan too slow — the Moon (the subject of "Bakıda Ay artıq səmadadır") only entered at the very end and the TAM DOLU stamp then covered it → pan 0.4→0.97 in 3.2 s + slight zoom, stamp moved to y 900; (2) distance counter started as "0 000 KM" on the cut and sat on top of the Earth → counter appears when Arif says the number, placed in the black gap between Earth and Moon (y 820); (3) horizon photo: OPTİK İLLÜZİYA stamp covered the Moon and the photo was very dark → stamp y 860, brightness 1.35, zoom toward the Moon.
## Round 2
Scores: hook 8, readability 8, motion 8, variety 7, accuracy 8, sound 7.
Worst three: (1) horizon subtitle shrank (long first line) → break moved: "Amma üfüqdə nəhəng görünən | Ay gözün aldanmasıdır."; (2) hook sub-line "SUPERAY · BU GECƏ" touched the top of the Moon → Moon re-centred lower (0.495 H); (3) CLEAN PAUSES check failed (−32 dB): whooshes/clicks at the cuts sounded inside sentence pauses → SFX muted inside every ≥0.2 s pause (tools/duck.py), voice pauses zeroed (tools/quiet.py, 15 ms fades) → pause_floor_db −54.9.
## Round 3 (final file frames)
See build note in facts/2026-12-23.json reel_1830.build.
Scores: hook 8, readability 8, motion 8, variety 8, accuracy 8, sound 8 (voice on top; SFX only under words).
Checked on frames pulled from final.mp4 (0.2/3/8/10.5/14.5/18.8/23 s). Remaining: (1) horizon photo stays dark (mood, accepted); (2) distance counter still rolling on the first syllables of "357" (by design, lands at "kilometr"); (3) end card 5.5 s — long but CTA voice runs 3.9 s of it.
AZ checked word by word: voice_text = subtitles (numbers as digits: 2018, 357); on-screen "2018-DƏN BƏRİ / ƏN YAXIN TOLUNAY / SUPERAY · BU GECƏ", "BAKI / Ay doğdu · 16:21", "TAM DOLU · 05:28 / sabah, 24 dekabr", "357 000 KM / Yer ↔ Ay · 24 dekabr, günorta", "OPTİK İLLÜZİYA / Ayın ölçüsü dəyişmir", "Səmanı sevən dostuna göndər".
