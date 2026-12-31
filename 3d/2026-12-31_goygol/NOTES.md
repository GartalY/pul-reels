# Göygöl necə yaranıb? (bilirdinizmi_az 3D, 31 Dec 2026, 18:30 Baku)
60.1 s, 1080x1920, 60 fps. Voice Arif (746 credits), raw: reels/arif/2026-12-31_3d_raw.mp3. -14.7 LUFS, peak -1.5 dB, effects 27 dB under the voice, loudest effect in a gap -28.6 dB. Voice check max 0.04 dB.
## The land is real
- Heights: open Terrain Tiles (AWS terrarium, zoom 13, 14.55 m a pixel). Land cover, lake outlines, the pale scar and the slide track: Sentinel-2 cloudless 2016 by EOX (CC BY 4.0). Tiles are in fetch/img/3d1231_dem13_* and _sat13_*. `geo.py` joins them, `prep.py` makes the two states of the valley (before 1139 / today) and the trees; run both, then `timing.py`, then render.
- The lake in the model: 0.84 km² (published 0.78), deepest 96 m. No vertical stretching.
- Schematic, not known: the shape of Kəpəz before 1139, the old valley floor, the lake floor, the speed of the slide and of the filling.
## Facts and sources
- A part of Kəpəz fell in the 1139 Gəncə earthquake and blocked the Ağsu: goygol-ih.gov.az, portal.azertag.az/az/encyclopedia/post/3105, news.milli.az/country/468339.html. Wikipedia names the river Kürəkçay (the Ağsu flows into it).
- Date: 25 or 30 September 1139 depending on the source, so only "payız".
- 96 m deepest, 30 m on average, 2,800 m long, 1,556 m above the sea: AZERTAC portal, milli.az, Wikipedia. (An older figure is 93 m.)
- Maiden Tower 28–31 m, 16.5 m across: icherisheher.gov.az. Three of them = 84–93 m, less than 96.
- Maralgöl from the same earthquake: Wikipedia (1139 Ganja earthquake), milli.az.
- Sober tone: the earthquake destroyed Gəncə; no victims shown or counted.
## Reuse
- Any place in the world can be built this way: queue zoom-13 tiles in fetch/queue.txt, then geo.py. The far horizon comes for free.
- Trees: many small clumps + ragged edges; detail switches tree by tree. `tower.js` is the approved Maiden Tower.
- ElevenLabs eleven_v4 now returns word times in creative_get_flow_run_status: use them for timing.py.
- Heavy: about 5 s a frame per worker, 2.5 h with 2 workers.
