# How deep is the ocean? (Whyverse 3D, 30 Dec 2026, 19:00 Baku)
68.2 s, 1080x1920, 60 fps. Voice Kokoro af_heart 0.92. -14.7 LUFS, peak -1.5 dB, effects 32 dB under the voice, loudest effect in a gap about -33 dB. Voice check: max 0.48 dB off the raw voice.
Two worlds joined by a 0.8 s fade: `everest.js` (cutaway, 1 unit = 1 km, true vertical scale) and `world.js` (submarine descent, 1 unit = 1 m, depth squeezed; the counter and ruler show the real depth).
## Facts and sources
- Challenger Deep about 10,935 m, over 1,000 times surface pressure: Royal Museums Greenwich; NOAA. Everest 8,849 m, so 2,086 m of water above it.
- 200 m / 1,000 m light limits: oceanservice.noaa.gov/facts/light_travel.html
- 332.35 m, Ahmed Gabr, Dahab, 18 Sep 2014: Guinness. About 15 min down, 13 h 35 min up: Dive Magazine; about 15 min and about 14 h in total: Divernet. (Scientific American says 12 min and 15 h, so the voice says "about" and "more than thirteen".)
- 2,992 m, Cuvier's beaked whale: Guinness; PLOS ONE 2014.
- Titanic 3,800 m: NOAA Ocean Exploration. 3,800 / 10,935 = 35%.
- Plastic bag 10,898 m, filmed 1998: Mongabay on the JAMSTEC debris database. (National Geographic Education prints 10,975 m; not used.)
## Models and the photos they were checked against (fetch/img/3d1230_*)
Titanic bow: NOAA photo + wreck-site model (upright, no funnels, fallen mast, missing port rail piece). Whale: museum model + sea photos. Diver: NOAA technical divers. Anglerfish: Melanocetus photos. Jelly: Atolla. Everest: Kala Patthar photos. The submarine is invented.
## Reuse
`common.js` surface nets (`nets`) turns a distance function into a smooth mesh: best way to get animals and people. `everest.js` droplet erosion makes a believable mountain in 2 s. `titanic.js`, `makeWhale`, `makeDiver`, `makeSub` can be used again.
Run: npm i three playwright-core; python3 voice.py; ffmpeg highpass=f=60 -> audio/vo.wav; python3 timing.py; python3 audio.py; node shoot.mjs <times> <scale> <dir>; node render.mjs 0 2 & node render.mjs 1 2.
