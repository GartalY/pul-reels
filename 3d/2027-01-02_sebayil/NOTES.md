# Bu ada əslində qaladır: Səbayıl (bilirdinizmi_az 3D, 2 Jan 2027, 18:30 Baku)
42.9 s, 1080x1920, 60 fps. Voice Arif (77 words, 531 credits), raw: reels/arif/2027-01-02_3d_raw.mp3.
## What is real
- Castle: the excavation plan (1234-35, Commons "Баиловские камни. План") traced point by point: 15 towers, wall line, rooms in the south end. Placed on the real islet outline from OpenStreetMap, which has the same size and direction.
- Carved stones: real photos of the Bayıl stones (Walter Callens CC BY 2.0, Urmen19 CC BY-SA 4.0) turned into relief by `slabs.py`. The bull's head is on the real stone.
- Baku today: 2,230 real building outlines and heights from OpenStreetMap (`geo.py`), heights from Terrain Tiles z13, colours from Sentinel-2 cloudless 2020. Flame Towers 181.8 / 164.6 / 160.8 m at their real places, TV tower, Ferris wheel, Deniz Mall, Maiden Tower.
- The Flame Towers really are seen behind the islet from the bay, and above the town from the palace.
## Schematic, not known
Height and look of the walls, how fast they fell and the water rose, the town of the 13th century, small houses without a map outline, the level of the sea in each century (shown, never given as a number).
## Facts and sources
- 180 x 40 m, 15 semicircular towers, 1306 earthquake, back in the early 18th century, 699 stones: unesco.preslib.az/en/page/MyrZIFLBjC; "more than 700": en.wikipedia.org/wiki/Sabayil_Castle; about 700, studied 1939-69, 180 x 40 m, 300 m offshore: azer.com 8.2 (82_sabayil.html). 706 and "customs house": rg.ru/2015/02/24/bashni.html.
- Earthquake and sinking: sources differ on the cause, so only "zəlzələdən sonra".
- TODAY the ruins are a low islet above the water (photos), so never say "it lies under the sea" in the present tense.
## Reuse
- `geo.py` + an Overpass link in fetch/queue.txt = any real city in 3D. overpass.private.coffee and overpass.kumi.systems work from GitHub, overpass-api.de answers 406.
- Wikimedia answers "too many requests" after about 10 files: put `waitN.txt https://httpbin.org/delay/9` lines between photos, and use the upload.wikimedia.org address, not `?width=`.
- `world.js`: one fog function for air and water, so the camera can go under and come out in one shot. Sturgeon, fish, sea grass, falling walls (`aR`), golden outline of a lost building (`ghU`), carved stones.
- `gen_world.py` writes world.js (flames and post chain are taken from the approved Caspian prototype).
- About 2.8 s a frame per worker, 1 hour for 43 s.
Run: npm i; python3 geo.py; python3 slabs.py; python3 timing.py; python3 audio.py; python3 gen_world.py; node shoot.mjs <times> <scale> <dir>; render.mjs 0 2 and 1 2.
