# Ep15 — Nobody Has Lived Past 122. Is There a Limit to Human Life? — NOTES

status: DONE — PUBLISHED Tue 15 Dec 2026 19:00 London / 23:00 Baku (https://www.youtube.com/watch?v=Ou192zkOLL0, Metricool 468479343; thumbnail + .srt sent to Gartal 19:15 London); cut Short YouTube/Instagram/TikTok Wed 16 Dec 23:00 London /
Thu 17 Dec 03:00 Baku, Metricool YT 468479702 (with thumb_yt) / IG 468479719 / TT 468479835 (see ../../posts.json, PUBLISH.md)

- **Timing:** the run started Mon 14 Dec 20:23 London (Tue 15 Dec 00:23 Baku; VM clock = UTC, checked against the pypi.org HTTP Date header).
  Baku "today" = Tue 15 Dec → long video Tue 19:00 London; the cut Short the day after at 23:00 London (never 19:00 Baku — the daily trend Short's slot).
- **Topic choice (trend first):** the biggest worldwide stories of the last days (trend scout 13–14 Dec): Naomi Whitehead (116) became the world's oldest
  living person after Ethel Caterham (117) died on 10 Dec; Punch the zoo monkey died; Vietnam licensed a Trump Tower (politics); Geminids (done as a Short);
  Serbia blast / Gansu quake (tragedies). The Whitehead story has the only solid weeks-long "why / what if": is there a limit to how long a human can live?
  The 14 Dec daily Short covered the NEWS (who is oldest); this episode covers the SCIENCE (Gompertz, Hayflick/telomeres, the 105+ plateau, long-lived
  animals, the limit debate) — not a repeat (no lifespan / ageing episode or Short before: grep episodes/, shorts/, posts.json). Human body & mind category
  (TOPICS + HOOKS 17 Nov: broader than space/sports). political: false. Regulated-goods check: no drugs/supplements named; Calment's smoking left out.
- **Style (STYLE ROTATION, new): 'ART DECO'** — midnight navy / teal grounds with slow gold sunburst rays and faint pinstripes, gold-foil gradient line work,
  stepped (ziggurat) corners on every panel, fans and chevrons, cream panels with double gold rules, coral + jade accents; chart shots on cream with faint
  rays. A gold stepped frame with little fans over every picture. Type: Limelight (Deco display) + Josefin Sans (OFL, from @fontsource via npm, in film/fonts).
  Guide **TOCK**: a gold Deco mantel clock (ziggurat case, dial face with eyes and clock-hand eyebrows, mouth lip-synced from the measured voice, swinging
  pendulum, gloved arms with gestures: wave, point, think, shrug, cheer, present). Real people = silhouette cameos in oval gold frames + name plates
  (Whitehead, Calment, Gompertz, Hayflick, Olshansky) — no faces, no photos. Progress counter: six little fans top-right (gilded per chapter).
- **FEEDBACK applied:** nothing boils (flat style, static text); no camera shake at all; pushes ≤ 3 % (one 50 % zoom only into the shark's eye, ch5);
  hook line on every chapter card; spoken + on-screen CTA at the end with the 📩 send line; no teaser for a next episode.
- **Voice:** Kokoro v1.0 int8, `af_heart`, en-us, speed 0.95, one wav per line (55 lines, 1,392 words, 494.8 s of speech; TTS spellings in lines_say.json).
- **60 fps:** FPS = 60 in score.js and build_timeline.py (mouth track at 60 fps); every motion is a function of t.
- **Length:** 9:34 (573.9 s), 1920×1080, 60 fps. Final: film/out/ep15_lifespan.mp4 (not in git; whyverse-media/ep15/ep15_lifespan_long.mp4), libx264 medium
  CRF 29 -r 60, AAC 160k, +faststart. ffprobe: h264 1920×1080, 60/1 fps, 573.9 s, ≈ 42 MB.
- **Render:** resumable 22.5 s chunks (tools/render_chunks.sh), 26 chunks, ≈ 55–60 s per chunk with 2 Chromium workers, ≈ 26 min in total.
  Then 5 chunks re-rendered after a timing fix (below).
- **Timing fix (tools/build_timeline.py):** for 7 lines the gap→punctuation anchors put words up to ~2 s late (e.g. "Naomi Whitehead" in the first line).
  New sanity rule: if a phrase comes out far too fast/slow for its letters, the line's words are spread by letters instead. Line starts, mouth track and
  duration unchanged; the affected chunks (0, 3, 6, 9, 21) and the soundtrack were re-made. make_srt.py has the same guard.
- **Mix:** music bed −23.0 dB and SFX −20.0 dB under the voice, chapter stings / title brass −14.0 dB (no voice under them), master −14 LUFS.
- **verify:** title_4 (the main stamp) in sync (sound +5 ms, picture +1 f); title_1–3 "?"/✗ — the Deco plaques land with a 0.16 s scale-in + a light
  sweep, so the picture onset is soft; logo picture −14 f (eases in before the marker) — same cosmetic pattern as ep13/ep14, not re-rendered.
- **Per-chapter build:** every chapter coded, then a 16–20-frame contact sheet per chapter (tools/chsheet.sh) and fixes: dot field covering the counter (ch4 S1),
  empty first seconds of shots (ch4 S4, ch6 S2/S4, ch7 S2/S5, ch0 S3/S5 — elements now enter at the shot start), a single colony cell drawn off-centre (ch3),
  "÷" missing in Limelight (→ "/"), Tock hopping onto a plaque (ch2 S1), runaway steep staircase (ch7 S3), the red "122 wall" bar → dashed line.
- **Thumbnail:** thumbnail.jpg (1280×720, tools/thumb.js): the cracked gold "122" Deco tower, THE LIMIT? plaque, Whitehead 116 / Calment 122 cameos, Tock.
- **Subtitles:** ep15_lifespan.srt (242 cues, tools/make_srt.py).

| time | chapter | hook line |
|---|---|---|
| 0:00 | Cold open | Naomi Whitehead, 116, oldest living person this week — but 6 years short of Calment's 122 (1997); wall or record? |
| 1:09 | 1 The thirty-year-old elders | "Myth: in the old days, people were old at thirty. They weren't." |
| 2:05 | 2 The doubling rule | "Your chance of dying this year doubles roughly every eight years." |
| 3:11 | 3 The countdown in your cells | "For half a century, scientists believed that cells … could live forever. They were wrong." |
| 4:34 | 4 The coin flip | "After a hundred and five, something strange happens. The odds stop getting worse." |
| 5:56 | 5 Nature's record holders | "Scientists studying Arctic sharks found one that may have been born before Isaac Newton." |
| 7:02 | 6 Wall or door? | "Two groups of scientists looked at the same kind of records, and reached opposite answers." |
| 8:23 | Payoff + end card | no sharp wall, a slippery staircase; the record will probably fall this century; 150 — don't count on it · CTA |

## Cut Short (the one published)
- ep15_s1_doubles_every_8_years.mp4, 2:09–2:39 of the episode (c2_1h hook line + c2_2 + c2_3, the US odds staircase and the doubling curve), ≈ 31 s
  incl. 1.4 s hold, 9:16, 60 fps, burned-in captions. "You" number first (Sunday decision 15 Nov: cut opens on a "you" number): frame-0 title
  "YOUR RISK OF DYING DOUBLES EVERY 8 YEARS" + the spoken hook in the first 2 s; payoff = "around a hundred … roughly a coin flip";
  last caption "FULL VIDEO ON OUR YOUTUBE: WHYVERSE". thumb_yt = its frame 0.3 s.

## Sources
See RESEARCH.md (every number with its URL and status): Guinness World Records (Whitehead, Calment, Tanaka); NPR 13 Dec 2026; Our World in Data;
Smithsonian / Gravity and Levity (CDC); Embryo Project (Hayflick); Nobel Prize 2009 press release; López-Otín et al. Cell 2023; Barbi et al. Science 2018
(Scientific American); Robine et al. 2019 (Inserm); Nielsen et al. Science 2016 (Science News); Alaska Science Forum (bowhead); National Geographic (Ming);
Ruby et al. eLife 2018; Dong et al. Nature 2016 (Einstein College); Pearce & Raftery 2021 (UW News); Olshansky et al. Nature Aging 2024 (Scientific American).

## Known weak spots
- Three charts are SCHEMATIC and labelled so (risk doubling curve ch2, the "expected" curve ch3, the plateau chart ch4, the max-age-at-death chart ch6);
  they show the shape the studies describe, not plotted study data.
- "1 in 130,000" for 17 coin flips is our rough arithmetic on the ~50 % plateau (2^17 = 131,072), shown as "rough math" on screen.
- ch1 S2 (≈ 1:30) is an illustration (10 lives averaging 32), labelled; ch4 S5 staircase of survivors is an illustration, labelled.
- The cameo silhouettes are generic profiles (hair shape only) — recognisable by name plate, not by likeness, by design.
- Music bed is the ep14 synth engine with new chord moods; measured, not listened to. Pronunciation of "Calment" (spelled "Cal-mahn") and "Gompertz" not
  checked by ear.
