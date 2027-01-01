# The wave that climbed 524 meters, Lituya Bay 1958 (Whyverse 3D, 1 Jan 2027, 19:00 Baku)
62.9 s, 1080x1920, 60 fps. Voice Kokoro af_heart 0.92. -14.7 LUFS, peak -1.5 dB, effects 32 dB under the voice, loudest effect in a gap about -37 dB. Voice check max 0.04 dB.
## The bay is real, and the wave is calculated
- Heights: Terrain Tiles (AWS terrarium, zoom 13 = 9.94 m a pixel; zoom 10 for the horizon). Colours, water outline and forest: Sentinel-2 cloudless 2016 by EOX (CC BY 4.0). Tiles: fetch/img/3d0101_*. No vertical stretching.
- `prep1.py` makes the 1958 state: both inlets open to the ice fronts, sea floor up to 220 m deep, and a rock slab of 30.6 million m3 on the north-east wall of Gilbert Inlet.
- `sim.py`: the slab slides as a granular layer and pushes a shallow-water wave through the real bay (20 m cells, 270 s). Friction was tuned to one number, the surveyed run-up: 526 m in the model, 524 m measured. The height at the boats (15-24 m against 15-23 m from eyewitnesses) and the trimline around the bay came out by themselves.
- Schematic: glacier fronts and sea floor of 1958, the exact boat positions, the steep wave front in the boat scene (drawn by hand, height from USGS), the young forest of today. The Empire State Building is only a scale model.
## Facts and sources
- 1,720 ft = 524 m, highest run-up ever documented: NASA (science.nasa.gov, "Lituya Bay's Apocalyptic Wave"); USGS Professional Paper 354-C. Tracy Arm, 10 Aug 2025, 481 m, is second (USGS, ADN 8 May 2026). Always say "climbed", it is a run-up on a slope, not a free-standing wave.
- Magnitude 7.8, 10:16 pm, 9 July 1958: NASA; Alaska Earthquake Center.
- Rock: 40 million cubic yards / 90 million tons (USGS, NASA); AEC quotes 40 million tons, so the voice says "tens of millions". Highest point about 3,000 ft = 914 m (USGS).
- Speed 97-130 mph by eyewitnesses, about 100 mph calculated (USGS). Wave at the Edrie 50-75 ft (USGS). Reached the boats 2.5-3 minutes after it was first seen (USGS).
- Three boats: Sunmore lost with two people, Badger carried over the spit (crew rescued), Edrie (Howard Ulrich and his 7-year-old son) rode over the wave (AEC, USGS).
- Trimline still visible in 2010 (Commons photo) and 2020 (NASA Landsat).
- Empire State Building 443 m with antenna.
## Models checked against photos (fetch/img/3d0101_p*)
Spur and trimline: Commons 2010 photo and the 1958 USGS aerial. Empire State Building: five photos. Boats: Alaska salmon trollers of the 1930s-50s (Petersburg photo, "Gate City").
## Reuse
- `sim.py` + `prep2.py` work for any landslide, dam break or flood on real terrain: change the slab and the sea floor.
- `world.js`: tiled terrain with 4 detail levels, 160,000 spruces, simulated water with foam that follows the flow, spray sprites. Only 2 s a frame per worker at full size.
- Put the camera at the height you compare (here 5.3 = 530 m): everything lower then really looks lower, at any distance.
- To show a far place and a near one in one world, fly backwards; a turn of 180 degrees looks wild.
Run: npm i three playwright-core; geo.py, prep1.py, `WD=.0225 python3 sim.py .6 7.3 1`, prep2.py, trim.py, voice.py, highpass=f=60 -> audio/vo.wav, timing.py, audio.py, render.mjs 0 2 and 1 2.
