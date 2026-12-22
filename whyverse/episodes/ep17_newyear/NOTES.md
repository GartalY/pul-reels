# Ep17 — Why Does the Year Start on January 1? — NOTES

status: DONE — PUBLISHED Tue 22 Dec 2026 19:00 London / 23:00 Baku (https://www.youtube.com/watch?v=DHz-X_UCKcA; thumbnail + .srt sent to Gartal 19:15 London; Metricool 479456962); cut Short Wed 23 Dec 23:00 London / Thu 24 Dec 03:00 Baku (YT 479457219 with thumb_yt / IG 479457229 / TT 479457244). Media: whyverse-media/ep17/

- **Timing:** run started Tue 22 Dec 00:23 Baku (checked against the pypi.org HTTP Date header) → long video Tue 22 Dec 19:00 London / 23:00 Baku; cut Short Wed 23 Dec 23:00 London / Thu 24 Dec 03:00 Baku.
- **Topic choice (trend first):** stories of the last days checked (trend scouts 19–21 Dec, inkl/Euronews bulletin 21 Dec, sci.news, web searches): OpenAI's agent wedding
  (already the 21 Dec Short), the failed US defence bill (politics), war and crime news, Starship countdown stop (space, thin). None has a lasting, un-used "why". The biggest worldwide
  moment coming up is New Year's Eve: the question has a real paradox (nothing happens in the sky), a war/dictator/pope storyline, and stays true every year. The evergreen queue in PLAN.md is finished.
  Not a repeat (grep of episodes/, shorts/, static/, posts.json); ep14 covered the solstice, which is only mentioned. political: false. No gambling, alcohol, drug or weapon topics; the war is told without gore.
- **Style (STYLE ROTATION, new): 'ATTIC VASE'** — Greek black-figure / red-figure pottery: terracotta, black-glaze and cream grounds, flat profile figures with incised lines, gold and ox-red,
  a black frame with a Greek-key band, rosettes and rays. Figures are black on clay and clay-coloured on black/cream (as on real vases). Type: Cinzel + Alegreya Sans (OFL, via npm). Guide **JANUS**: two-faced god of doors,
  old bearded face looks back, young face looks ahead, lip-synced on either face, seven gestures. Progress counter: a six-part year wheel. Real people = generic vase figures told apart by dress, no portraits or photos.
- **FEEDBACK applied:** nothing boils, no camera shake, pushes ≤ 3.5 %; hook line on every chapter card; CTA + 📩 line at the end; no teaser.
- **Voice:** Kokoro v1.0 int8, af_heart, speed 0.95, 57 lines, 1,513 words, 537 s. NEW: tools/voice.py fixes names at the phoneme level (Cicero, Segeda, Numantia, Sosigenes, Ovid, Nowruz… were wrong by default).
- **Length:** 9:57 (597.4 s), 1920×1080, 60 fps. Encode: libx264 medium -r 60, AAC 160k, +faststart.
- **Mix:** bed −23.0 dB, SFX −20.0 dB, stings −14.0 dB relative to the voice, master −14 LUFS.
- **Per-chapter build:** each chapter coded, contact sheet of 24–28 frames, then a sheet with the last frame of every shot, and a third pass on 21 fixed moments. Fixes: event-name clashes between lines (events.js now reports them),
  empty shot openings filled (promise slots, footprints, orbit, year cards), map views, labels off faces and off the progress wheel, sources on a readable strip.
- **Thumbnail:** tools/thumb.js — Janus between dark and light, JANUARY 1 page, WHO DECIDED?

| time | chapter | hook line |
|---|---|---|
| 0:00 | Cold open | billions count backwards; the sky does nothing; December means ten |
| 1:02 | 1 The year with a hole in it | "Your calendar has been miscounting by two, every single year, and nobody ever fixed it." |
| 2:08 | 2 The war that couldn't wait | "January first became a starting line because an army didn't want to be late." |
| 3:27 | 3 The longest year in history | "One year had four hundred and forty-five days." |
| 4:57 | 4 Three years in one spring | "In the year twelve forty-five, you could walk from Venice to Pisa, and pass through three different years." |
| 6:15 | 5 The ten missing days | "Nobody in Rome was born on the tenth of October, fifteen eighty-two." |
| 7:30 | 6 The man who was born twice | "George Washington was born in seventeen thirty-one. He was also born in seventeen thirty-two." |
| 8:50 | Payoff + end card | a consul in a hurry, a dictator's calendar, a pope's repair; the sky never drew the line, we did |

## Cut Short
ep17_s1_calendar_off_by_two: 1:06–1:33 (c1_1h–c1_3), "you" hook + number, payoff = the ten-month calendar that began in March.

## Sources
RESEARCH.md (every number with its link).

## Known weak spots
- The ten-month calendar and Numa's reform are Roman tradition; historians doubt details. The voice says "as the Romans told it" and "legend says".
- The 6,000 dead come from Appian (labelled "by the ancient account"). Cicero's and Janus's lines are paraphrases, labelled so.
- France 1564 / Spain 1556 are official new-year dates; some regions differed.
- Music is synthesised and measured, not listened to; pronunciation was checked in phonemes, not by ear.

## Render + checks
- Resumable 22.5 s chunks (tools/render_chunks.sh), 27 chunks, ≈ 185–210 s each with 2 Chromium workers, ≈ 87 min. Final: film/out/ep17_newyear.mp4 (not in git), libx264 medium CRF 29 -r 60, AAC 160k, +faststart.
  ffprobe: h264 1920×1080, 60/1 fps, 35,842 frames, 597.4 s, 64.3 MB.
- verify: title_1/2 in sync; title_3 picture +2 f (the plaque lands with a squash-in; same cosmetic pattern as ep13–16); logo −15 f because the iris transition into the end card is detected as the onset — the chime is on the logo pop. Not re-rendered.
- Frames checked from every chapter in the final mp4 (film/out/final_tiles.png). The cold open was re-built after a first look (camera pull-back out of the clock, crowd walking in, heads turning up, ticking second hand) and the render restarted.
- Cut Short: shorts_out/ep17_s1_calendar_off_by_two.mp4 (28.3 s, 1080×1920, 60 fps), thumb_yt = its frame at 0.3 s.
