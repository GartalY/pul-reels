# Ep18 — Why a Mediterranean Tsunami Is Called "Inevitable" — NOTES

status: DONE — PUBLISHED Sat 26 Dec 2026 19:00 London / 23:00 Baku (https://www.youtube.com/watch?v=eZ6cHQjqHN0; thumbnail + .srt sent to Gartal 19:15 London; Metricool 486132528); cut Short Sun 27 Dec 23:00 London / Mon 28 Dec 03:00 Baku (YT 486132549 with thumb_yt / IG 486132563 / TT 486132575). Media: whyverse-media/ep18/

- **Timing:** run started Sat 26 Dec 00:23 Baku (checked against an HTTP Date header).
- **Topic choice (trend first):** stories of the last days checked (trend scouts 21–25 Dec, Euronews bulletins of 25 Dec, ScienceDaily / Live Science top stories, web searches). War, crime, deaths and politics have no lasting "why"
  we can tell well. "UNESCO warns that a Mediterranean tsunami is inevitable" led ScienceDaily's top headlines on 24 Dec (Nice and five neighbours became Tsunami Ready in June 2026, exercise on 30 Nov), it stays true for years, and
  the video goes out on 26 December, the anniversary of the 2004 tsunami. Not covered before (episodes/, shorts/, static/, posts.json). political: false; no banned TikTok topics.
- **Style (STYLE ROTATION, new): 'AZULEJO'** — hand-painted Mediterranean ceramic tiles: white glaze, five washes of cobalt, maiolica yellow, orange and copper green; a fixed wall of 16 x 9 tiles with grout and glaze shine over every
  picture, an ornamental tile border, chapter numbers that assemble as a 3 x 3 panel, and scene changes where the wall flips tile by tile (new "tiles" transition, tools/patch_engine.py). Type: Yeseva One + Cabin (OFL). Guide **OLIVIA**, a coral
  octopus (the animal of Crete's Minoan vases), lip-synced, twelve arm gestures. Progress counter: six small tiles. People = generic painted figures, no portraits or photos; the ten-year-old girl is a generic figure in a dress.
- **FEEDBACK applied:** nothing boils, no camera shake, pushes ≤ 5 %; hook line on every chapter card; CTA + 📩 line at the end; no teaser. Deaths are told soberly (dark sea, lanterns, no jokes, no victims shown).
- **Voice:** Kokoro v1.0 int8, af_heart, speed 0.94, names fixed at phoneme level.
- **NATURAL VOICE rule (24 Dec):** the engine's master bus had a slow compressor; it is gone. Final chain = 60 Hz highpass, ONE constant gain, peak limiter. tools/voice_check.py: max band deviation 0.14 dB vs the raw voice (PASS). SFX highpass 120 Hz.
- **Length:** 9:59 (599.5 s), 1920×1080, 60 fps.
- **Mix:** bed −23.0 dB, SFX −20.0 dB, stings −14.0 dB relative to the voice, master −14.6 LUFS.
- **Per-chapter build:** each chapter coded, 24-frame contact sheet, then a sheet with the last frame of every shot (69 shots), then fixed moments. Fixes: blue sea-floor "mountains" that read as waves, Crete under water in the cross-section,
  waves that arrived after the cut, labels on the progress tiles, a cut that hit "Indonesia" instead of "In one village", swimwear removed from all figures.
- **Thumbnail:** tools/thumb.js — worried Olivia, a wall of water behind a holiday beach, ≈100% TSUNAMI.

| time | chapter | hook line |
|---|---|---|
| 0:00 | Cold open | Alexandria, 21 July 365: the sea is gone, people walk out to pick up the fish |
| 1:06 | 1 The wave you can't see | "If you were in a boat, right on top of a tsunami, you would probably never know." |
| 2:21 | 2 The sea that is closing | "The Mediterranean is shrinking. And one Greek island has kept the receipt." |
| 3:42 | 3 The tsunamis we forgot | "The last deadly tsunami in the Mediterranean is not ancient history. It happened in twenty twenty." |
| 5:11 | 4 The wave without an earthquake | "… the sea rushed onto the French Riviera. And the ground had never shaken." |
| 6:20 | 5 The ten-minute sea | "Across the Pacific, a warning can come hours before the wave. Here, you might get ten minutes." |
| 7:40 | 6 The song that saved an island | "Seventy-eight thousand people. One of the biggest tsunamis ever recorded. And on this island, officials counted seven deaths." |
| 9:01 | Payoff + end card | the wave is inevitable, not the disaster; back to the fish of Alexandria: "nobody had told them … somebody just told you" |

## Cut Short
ep18_s1_song_saved_island: c6_1h + the first sentences of c6_2 and c6_3 + c6_4 (four voice ranges; the picture opens on the 2004 wave map instead of the chapter card).

## Sources
RESEARCH.md (every number with its link).

## Known weak spots
- "Inevitable" is the headline word; UNESCO's own wording is a chance close to 100 % for ≥ 1 m somewhere in the basin. The film says so in chapter 3 and in the description.
- 7 deaths on Simeulue is the local officials' count; a UN count was higher. AD 365: one quake or several is disputed (both told). Stromboli's run-up is given as ~10 to 20 m in different sources.
- Cross-sections are not to scale. Music is synthesised and measured, not listened to; pronunciation was checked in phonemes, not by ear.

## Render + checks
- Resumable 22.5 s chunks (tools/render_chunks.sh), 27 chunks, ≈ 200–250 s each with 2 Chromium workers, ≈ 97 min, no restarts. Final: film/out/ep18_medtsunami.mp4 (not in git), libx264 medium CRF 30 -r 60 (CRF 29 gave 93 MB), AAC 160k, +faststart.
  ffprobe: h264 1920×1080, 60/1 fps, 35,969 frames, 599.5 s, 85.8 MB. The sandbox ffmpeg swaps "-preset medium" for veryfast; set SANDBOX_FFMPEG_VERYFAST_FOR_NAMED_PRESET=0 to get the named preset.
- voice_check on the final mp4: 0.16 dB (PASS).
- verify: title_2 / title_3 pictures +1 f ✓; title_1 and logo pictures −16 f ✗ because the tile-flip transition starts before the marker (same cosmetic pattern as earlier episodes); the title sounds are "unclear" (brass and slam overlap). Not re-rendered.
- Frames checked from every chapter in the final mp4. Cut Short: 34.1 s, 1080×1920, 60 fps, −14.6 LUFS, thumb_yt = its frame at 0.3 s.
