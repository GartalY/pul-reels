# Ep14 — The Shortest Day Isn't the Darkest Evening. Here's Why — NOTES

status: DONE — PUBLISHED Sat 12 Dec 2026 19:00 London / 23:00 Baku (https://www.youtube.com/watch?v=IlcuXQHORo4, Metricool 464552460; thumbnail + .srt sent to Gartal 19:15 London; cut Short YouTube/Instagram/TikTok Sun 13 Dec 23:00 London /
Mon 14 Dec 03:00 Baku, Metricool YT 464552704 (with thumb_yt) / IG 464552722 / TT 464552740; see ../../posts.json, PUBLISH.md)

- **Timing:** the run started Fri 11 Dec 20:24 London (Sat 12 Dec 00:24 Baku; VM clock = UTC, checked against the api.github.com / pypi.org HTTP Date header).
  Baku "today" = Sat 12 Dec → long video Sat 19:00 London; the cut Short the day after at 23:00 London (never 19:00 Baku — the daily trend Short's slot).
- **Topic choice (trend first):** the week's biggest stories (trend scout 10–11 Dec) were Eisenkot replacing Netanyahu (politics, no weeks-long "why"),
  TIME Person of the Year Amodei (promotion risk for an AI-voiced channel), the Copernicus 2.05 °C November (climate — ep09 + ep10 already), Eriksen (sport).
  None had a solid 10-minute "why / what if". The evergreen queue is used up, so a seasonal evergreen with a hook that is literally TODAY: London's
  earliest sunset of 2026 is Sat 12 Dec (15:51) — the day this episode goes out — while the shortest day is 21 Dec and the latest sunrise 30–31 Dec.
  It holds for weeks (solstice 21 Dec, perihelion 3 Jan, the latest sunrises in early January). Not covered before (episodes/, shorts/, posts.json: no
  solstice / sunset; ep02 touched the tilt only as "the Moon stabilises it"). Space/astronomy + history (Newgrange, Stonehenge). political: false.
- **Style (STYLE ROTATION, new): 'WOODCUT / LINOCUT almanac'** — cream paper with static fibre grain, a carved ink plate frame over every picture, navy-black
  ink, colour plates (gold, vermilion, winter blue, ice, green) printed a few px off-register, rough carved edges (static seeded jitter — nothing boils,
  FEEDBACK 4 Nov), white gouge strokes in dark areas and ink hatching in light ones, banded woodcut skies with carved seams. Wood type: Alfa Slab One +
  Zilla Slab (OFL, from @fontsource via npm, in film/fonts). Guide **Sol**: a woodcut almanac sun with a face (16 carved rays, lip-sync from the measured
  voice, moods, gestures incl. a pocket watch). Progress counter: six little suns top-right. Props in film/props.js (globe, London skyline, clock,
  calendar pages, torch, Newgrange + passage cross-section, Stonehenge, villagers, Uranus, brand planet).
- **Voice:** Kokoro v1.0 int8, `af_heart`, en-us, speed 0.95, one wav per line (53 lines, 1,283 words, 451 s of speech; TTS spellings in lines_say.json).
- **60 fps:** FPS = 60 in score.js and build_timeline.py (mouth track at 60 fps); every motion is a function of t.
- **Length:** 8:46 (525.9 s), 1920×1080, 60 fps. Final: film/out/ep14_solstice.mp4 (not in git; whyverse-media/ep14/ep14_solstice_long.mp4), libx264 medium
  CRF 29 -r 60, AAC 160k, +faststart. ffprobe: h264 1920×1080, 60/1 fps, 525.9 s, 40.3 MB.
- **Render:** resumable 22.5 s chunks (tools/render_chunks.sh), 24 chunks, ≈ 75 s per chunk with 2 Chromium workers, ≈ 32 min in total (much faster than ep13's iso).
- **Mix:** music bed −23.0 dB and SFX −20.0 dB under the voice, chapter stings / title brass −14.0 dB (no voice under them), master −14 LUFS.
- **verify:** picture in sync at every title stamp (±1 f); sound "?" on title_1..4 (the title brass sting's own onsets sit near the slam — same as ep13),
  logo picture −14 f (the logo eases in before the marker). Cosmetic; not re-rendered.
- **Per-chapter build:** each chapter coded, stills reviewed, then a 20-frame contact sheet per chapter (tools/chsheet.sh) and fixes: sky-band gap showing black
  (bandSky now fills the whole first band), slab/card gouges clipped (they streaked across the picture), torch geometry on screen, card props moved off
  the titles, Sol moved off the calendar, Uranus/ice-age labels re-laid out, empty openings filled (ch2 torch, ch5 race counter).
- **Thumbnail:** thumbnail.jpg (1280×720, tools/thumb.js): woodcut London at dusk, Sol at the horizon, SHORTEST DAY ≠ DARKEST EVENING?, pages 21 and 12 (ringed).
- **Subtitles:** ep14_solstice.srt (225 cues, tools/make_srt.py; "B C" → "BC", Tromso → Tromsø).

| time | chapter | hook line |
|---|---|---|
| 0:00 | Cold open | 12 Dec: London's earliest sunset 15:51 — but the shortest day is the 21st and the darkest morning the end of December |
| 0:53 | 1 The wrong answer | "Many will say: because Earth is farther from the Sun. It's the opposite." |
| 1:51 | 2 The lean | "Our planet doesn't spin upright. It's tipped over, and it never straightens up." |
| 2:52 | 3 The day the Sun stands still | "Five thousand years ago, people built a stone machine, just to catch one sunrise." |
| 4:11 | 4 The sliding noon | "Noon isn't at noon." |
| 5:24 | 5 The extra thirty seconds | "Myth: a day is exactly twenty-four hours." |
| 6:49 | 6 Other worlds, other winters | "On one planet, a winter can last twenty-one years." |
| 7:45 | Payoff + end card | the darkest evening already passed; the light is coming back · CTA |

## Cut Short (the one published)
- ep14_s1_darkest_evening.mp4, 4:52–5:19 of the episode (c4_5 + c4_6, the real London daylight chart), 27.9 s, 9:16, 60 fps, burned-in captions,
  hook frame-0 title "LONDON'S DARKEST EVENING WAS 12 DECEMBER" (number + name), payoff = "from the 12th the slide wins … mornings keep getting darker until
  the end of December", last caption "FULL VIDEO ON OUR YOUTUBE: WHYVERSE". thumb_yt = its frame 0.3 s.

## Sources
See RESEARCH.md (every number with its source): sunrise-sunset.org London Dec 2026 table; EarthSky; Space.com; Scientific American; timeanddate.com;
National Geographic (Newgrange); English Heritage (Stonehenge); Fjord Tours (Tromsø); NASA Science (Uranus; Milankovitch); sterngucker.de (solstice time).

## Known weak spots
- ch5 S4 (≈ 6:25): the first ~3 s are a paper page with only the counting "24 h 00 min 30 s" card before the race strip appears.
- The Short's picture is the 16:9 chart framed in the middle (make_shorts.py pattern), not a re-staged 9:16 shot; the chart's numbers are small on a phone,
  the captions carry the story.
- The Newgrange "c. 3200 BC" and Stonehenge order claims rest on National Geographic; the tilt explanation of the December solar-day stretch is simplified
  ("the Sun's drift runs along Earth's spin") — accurate in direction, not a full equation-of-time derivation.
- Music bed is the ep13 synth engine with new moods (music box / e-piano / marimba / guitar); measured, not listened to.
