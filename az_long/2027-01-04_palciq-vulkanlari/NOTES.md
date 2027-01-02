# Vulkanlarımız niyə soyuqdur? (long video, slot Mon 4 Jan 2027, 20:00 Baku)
Status: script sent to Gartal 2 Jan; deadline 3 Jan 23:00. Voice: gartal only. Subject was a 3-line static fact on 27 Oct 2026; the "why" is new and Gartal suggested it.
CREDITS 2 Jan 10:00: 15,076 left, reset 1 Feb 02:02 Baku. 29 days x 650 = 18,850 for the daily voice, so already about 3,770 short; the Arif version (503 words, about 3,800) is NOT allowed: about 7,600 missing.
Files: script.py (source of all scripts) -> script_gartal.md, script_arif.json, script_short.md; phone_pdf.py -> the PDF he reads.
## Prepared on 2 Jan (same for both voices)
- Photos and map tiles: branch fetch-azlong-0104 (clone it to /home/claude/fq); names and credits in photo_credits.json. Best: p15 (bubble), p05, p06, p34, p28, p47/p48 oil, p50/p55 towers, NASA triple (Nov 2022, Feb 2023, Dec 2024). p39-p42 are not usable. No free photo of the Lökbatan volcano itself: use the 3D scene there, never another volcano under its name.
- 3D: 3d/film.js, four scenes: a = hot against mud volcano, growth, Flame Towers (30 s) · b = layers to 26 km, two Everests, squeeze (30 s) · c = Daşlı ada flame against the towers (20 s) · d = Lökbatan plug, pressure, burst (22 s). `npm i`, `SC=a node shoot.mjs 5,20 0.5 st/a` for stills, `node render.mjs 0 2` + `1 2` for 30 fps pieces with label positions in seg/*.json. About 15-20 min. Use at most about 90 s in the film.
- Finished clips: branch assets-azlong-0104 (clip_a..d.mp4, labels_*.json).
- maps.py + mapshots.py (country, coast, Bakı-Daşlı ada), cards.py (chapter cards), thumb.py (thumb_place.jpg; with Gartal: his cut-out).
- Not to scale: depth of the mud chamber in a and d. Label "Sxematik 3D təsvir". Flame, towers, cone, Everests and the 26 km are to scale.
- Still to do after the voice: film.py (start from ../2027-01-03_goygol/film.py), captions, .srt, sound, description, shorts.
