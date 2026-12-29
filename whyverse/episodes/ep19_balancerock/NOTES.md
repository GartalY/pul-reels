# Ep19 — It Survived an 8.1 Earthquake. Then a Storm Came. (Balance Rock) — NOTES

status: DONE — rendered Tue 29 Dec 2026 — PUBLISHED Tue 29 Dec 2026 19:00 London / 23:00 Baku (https://www.youtube.com/watch?v=FOwpvLqaXzI; thumbnail + .srt sent to Gartal 19:15 London; Metricool 491201000); cut Short Wed 30 Dec 23:00 London / Thu 31 Dec 03:00 Baku (YT 491201047 with thumb_yt / IG 491201067 / TT 491201087). Media: whyverse-media/ep19/

- **Timing:** run started Tue 29 Dec 00:23 Baku (checked against an HTTP Date header).
- **Topic choice (trend first):** trend scouts 27–28 Dec, ScienceDaily and world briefings of 27–28 Dec, web searches. The top headlines were politics (AI-chip bill, already the 28 Dec Short), floods, war and deaths. Balance Rock on Haida Gwaii fell on
  27 Dec (CBC, Canadian Press, Global News, Castanet): a fresh story with a lasting "why" (how does a boulder stand on its tip, and what do such rocks tell scientists about earthquakes?), nature over money (tie-break 21 Dec), true for years. The evergreen queue is finished. Not covered before
  (28 Dec scout ranked it #2, unused). political: false. No banned TikTok topics: the story of an attempt with dynamite is left out.
- **Style (STYLE ROTATION, new): 'PARK POSTER'** — 1930s national-park silkscreen posters: flat inks without outlines, two-tone light and shadow, concentric ring skies, layered ridges and conifers, routed wooden park signs, cream poster margin, fixed paper grain. Scenes change with a
  squeegee pull in four ink stripes (new "squeegee" transition, tools/patch_engine.py). Type: Staatliches + National Park (OFL). Guide **TOR**, a pebble in a ranger hat, lip-synced, twelve gestures. Progress counter: a cairn that grows one stone per chapter.
- **Landmarks:** Balance Rock, Kummakivi, Logan Rock and Piedra Movediza were traced from several real photos and compared with them. No photo is shown. No Haida art is imitated; people of the islands are generic figures in everyday clothes, nobody is portrayed. Jim Brune, Hugh Goldsmith and Dan Gibson are generic figures.
- **FEEDBACK applied:** nothing boils, no camera shake (in earthquake shots only the ground and the objects move), pushes ≤ 9 %, hook line on every chapter card, CTA + 📩 line at the end, no teaser. Full connected sentences (28 Dec rule).
- **Voice:** Kokoro v1.0 int8, af_heart, speed 0.94, names fixed at phoneme level. Natural-voice chain: 60 Hz highpass, one constant gain, limiter. voice_check on music.wav: max 0.12 dB (PASS).
- **Length:** 10:07 (606.7 s), 7 s over the 10-minute target. 1920×1080, 60 fps.
- **Mix:** bed −23.0 dB, SFX −20.0 dB, stings −14.0 dB relative to the voice, master −14.6 LUFS. Water, wind and wave sounds stay under about 900 Hz (28 Dec rule).
- **Per-chapter build:** each chapter coded, sheet with two frames of every shot, then 36 fixed moments, then sheets of the rendered chunks. Fixes: cows that crossed while falling, the fallen rock's angle, a missing Goldsmith, sailors standing on water, a sign that covered a map, still map shots, a sign that claimed
  "nobody saw it fall" (now "no known witnesses"). Eleven chunks were rendered twice for this.
- **Thumbnail:** tools/thumb.js — worried Tor, a wave hitting the tilting rock, IT SURVIVED 8.1 / THEN THIS CAME.

| time | chapter | hook line |
|---|---|---|
| 0:00 | Cold open | the boulder that stood through Canada's strongest recorded earthquake, a farmer and his horses, another giant quake — and then a storm |
| 1:03 | 1 The rock nobody put there | "Who puts a giant boulder on top of a tiny one? … The real answer is bigger than any giant." |
| 2:13 | 2 The secret inside the stone | "Your eyes tell you that this rock is about to fall. But your eyes are looking at the wrong thing." |
| 3:41 | 3 The hillside that disagreed | "… a scientist looked at a hillside in Nevada, and saw something that shouldn't have been there." |
| 5:14 | 4 The clock from outer space | "Every one of these rocks is carrying a clock. And it's wound up by particles from outer space." |
| 6:31 | 5 The men who pushed | "… a navy officer pushed over the most famous rock in Cornwall. And then he had to put it back." |
| 7:53 | 6 The push that never stops | "An earthquake shakes for a minute or two. The sea never takes a day off." |
| 9:08 | Payoff + end card | the earthquake pushed hard and let go, the sea never stopped; go and say hello, don't push |

## Cut Short
ep19_s1_rock_vs_storm: c0_1 (8.1 in the first 2 s) + c0_4 (the storm, the fallen rock) + c7_1 (the answer).

## Sources
RESEARCH.md (every number with its link).

## Known weak spots
- That Balance Rock stood through 1949 and 2012 is our inference from dates (it was there around 1900, photographed in 1974, fell in 2026); no source says it in those words.
- Nobody reported seeing the fall and there is no official cause. "Water lifts, waves lean, patience" is physics plus the measured weather, told as detective work. "A third less" is Archimedes with typical rock density.
- "Thousands of years" is when the ice left it; how long it had balanced on its tip is not known.
- The fallen rock's pose is simplified (leaning on its old seat). Music is synthesised and measured, not listened to; pronunciation was checked in phonemes, not by ear.

## Render + checks
- Resumable 22.5 s chunks (tools/render_chunks.sh), 27 chunks, ≈ 290 s each. Final (tools/encode.sh 26): film/out/ep19_balancerock.mp4 (not in git), libx264 medium CRF 26 -r 60, AAC 160k, +faststart. ffprobe: h264 1920×1080, 60/1 fps, 36,403 frames, 606.7 s, 84.2 MB.
- voice_check on the final mp4: 0.16 dB (PASS). −14.6 LUFS, peak −1.1 dBFS.
- verify: title_2 / title_3 pictures in sync ✓; title_1 and logo pictures −16 f ✗ because the squeegee transition starts before the marker (same cosmetic pattern as earlier episodes); title sounds "unclear" (brass and slam overlap). Not re-rendered.
- Frames checked from every chapter in the final mp4. Cut Short: 28.8 s, 1080×1920, 60 fps, −14.7 LUFS, thumb_yt = its frame at 0.3 s.
