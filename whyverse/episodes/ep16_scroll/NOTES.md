# Ep16 — Why Can't You Stop Scrolling? — NOTES

status: DONE — PUBLISHED Sat 19 Dec 2026 19:00 London / 23:00 Baku (https://www.youtube.com/watch?v=AvyKlIPXgk0; thumbnail + .srt sent to Gartal 19:15 London); cut Short YouTube/Instagram/TikTok Sun 20 Dec 23:00 London /
Mon 21 Dec 03:00 Baku — Metricool YT long 475184719; Short YT 475185045 (with thumb_yt) / IG 475185073 / TT 475185178 (see ../../posts.json, PUBLISH.md)

- **Timing:** the run started Fri 18 Dec 20:23 London (Sat 19 Dec 00:23 Baku; VM clock checked against the pypi.org HTTP Date header = 20:24 GMT).
  Baku "today" = Sat 19 Dec → long video Sat 19:00 London; the cut Short the day after at 23:00 London (never 19:00 Baku — the daily trend Short's slot).
- **Topic choice (trend first):** biggest worldwide stories of the last days (trend scout 18 Dec + own check): HBO's Harry Potter premiere (pop culture,
  no lasting "why"), the EU's record €1.91 bn TikTok fine for "addictive design" (17 Dec), the UK House of Lords plan (politics, used for the 18 Dec
  static). The TikTok fine has the only solid weeks-long "why": why can't you stop scrolling? The news is the hook; the episode is the science
  (stopping cues, variable rewards, dopamine prediction error, wanting vs liking, the goldfish myth, what helps). Not a repeat: grep of episodes/,
  shorts/, static/, posts.json for scroll/dopamine/goldfish/attention span = nothing (the 18 Dec trend file only listed the fine as candidate #2).
  Human body & mind + technology category (TOPICS + HOOKS 17 Nov). political: false (regulation/tech; neutral: TikTok's disagreement and appeal stated).
  TikTok banned-topics check: the Commissioner's "slot machine" quote and every gambling word were left out on purpose; no drugs/medicines named.
- **Style (STYLE ROTATION, new): 'MID-CENTURY MODERN'** (1950s UPA cartoon / atomic-age print): warm paper and night-teal grounds, flat geometric shapes
  with the colour printed slightly OFF-REGISTER from the ink outline, a static dry-brush speckle in fills, atomic starbursts, kidney blobs and boomerangs,
  palette teal / mustard / tomato / olive / plum; a rounded paper mat + static grain over every picture. Type: Jost 800/700/500 (Futura-like, OFL) +
  Yellowtail script (Apache-2.0), from @fontsource via npm, in film/fonts. Guide **GOLDIE**: a 1950s cartoon goldfish in a round bowl on a three-legged
  atomic stand — big blinking eyes, line eyebrows (moods), an "o" mouth lip-synced from the measured voice with bubbles rising when she talks, a front fin
  that gestures (wave, point, think, cheer, present); she defends her own species in ch4. Real people = silhouette cameos in oval mats + name plates
  (Raskin, Brichter, Skinner, Ferster, Schultz, Berridge, Hunt) — no faces, no photos. Progress counter: six atomic stars top-right (lit per chapter).
- **FEEDBACK applied:** nothing boils (static outlines and text, grain is a fixed texture); no camera shake at all; pushes ≤ 3.5 %; hook line on every
  chapter card; spoken + on-screen CTA at the end with the 📩 send line; no teaser for a next episode; new action every ~1–2 s (scrolling feeds, pecks).
- **Voice:** Kokoro v1.0 int8, `af_heart`, en-us, speed 0.95, one wav per line (54 lines, 1,359 words, 473.3 s of speech; TTS spellings in lines_say.json).
- **60 fps:** FPS = 60 in score.js and build_timeline.py (mouth track at 60 fps); every motion is a function of t.
- **Length:** 9:13 (553.0 s), 1920×1080, 60 fps (33,182 frames). Final: film/out/ep16_scroll.mp4 (not in git; whyverse-media/ep16/ep16_scroll_long.mp4),
  libx264 medium CRF 29 -r 60, AAC 160k, +faststart. ffprobe: h264 1920×1080, 60/1 fps, 553.0 s, ≈ 46 MB.
- **Render:** resumable 22.5 s chunks (tools/render_chunks.sh), 25 chunks, ≈ 90–110 s per chunk with 2 Chromium workers, ≈ 40 min in total; chunks 2–3
  re-rendered after one fix (the newspaper vanished after its last page turned, ch1 S1).
- **Mix:** music bed −23.0 dB and SFX −20.0 dB under the voice, chapter stings / title stabs −14.0 dB (no voice under them), master −14 LUFS.
- **verify:** title_1/2 and logo in sync; title_3 picture +2 f (the last sign lands with a 0.18 s squash-in, so the picture onset is soft) — the same
  cosmetic pattern as ep13–ep15, sound exactly on time; not re-rendered.
- **Per-chapter build:** every chapter coded, then a 12–16-frame contact sheet per chapter (tools/chsheet.sh) and fixes: chapter-card props moved off the
  title (all six cards), empty first seconds of shots (ch1 S1, ch2 S1/S4, ch3 S1, ch4 S4/S5, ch5 S5, ch6 S1/S4, ch0 S4 — elements now enter at the shot
  start), the person's bob haircut covering the eyes, the swipe feed running out of cards (ch2 S4), the bedroom scene too high (ch0 S1), payoff cards
  too narrow for their text (ch7 S3), "31 May" hidden under its circle, a stray emoji glyph (headless Chrome has no emoji font → text).
- **Thumbnail:** thumbnail.jpg (1280×720, tools/thumb.js): WHY CAN'T YOU STOP? in off-register type, a giant phone whose feed runs off the frame, a thumb,
  NO BOTTOM sign, 1:00 alarm clock, Goldie pointing.
- **Subtitles:** ep16_scroll.srt (248 cues, tools/make_srt.py).

| time | chapter | hook line |
|---|---|---|
| 0:00 | Cold open | 1 a.m., "one more video"… half of them not even fun · EU fined TikTok €1.91 bn on 17 Dec — not for a leak, for its design |
| 1:01 | 1 The page with no bottom | "Every book you've ever read had a last page. Your feed was built without one." |
| 2:21 | 2 The pigeon and the maybe | "In the nineteen fifties, scientists found the best way to keep an animal pecking a button. Your feed runs on the same idea." |
| 3:34 | 3 The wanting chemical | "You've probably heard that dopamine is the brain's pleasure chemical. That's not quite right." |
| 4:58 | 4 In defence of the goldfish | "Humans have an eight-second attention span, shorter than a goldfish… Neither half is true." |
| 6:02 | 5 Fined for a design | "Big fines usually punish lying, cheating, or hiding something. This one is about the shape of an app." |
| 7:19 | 6 Putting the ending back | "If the problem is a page with no bottom, the fix is surprisingly simple. Build your own." |
| 8:21 | Payoff + end card | three stacked reasons (no bottom · every swipe a maybe · wanting not liking); not broken attention, not weak will · CTA |

## Cut Short (the one published)
- ep16_s1_pigeon_trick_in_your_feed.mp4, 2:52–3:19 of the episode (c2_4 from "when the reward came after an unpredictable number of pecks" + c2_5:
  the fast-pecking pigeon, the chart that keeps rising after the food stops, then the phone: boring, boring, the funniest thing all week), ≈ 29 s incl.
  1.4 s hold, 9:16, 60 fps, burned-in captions. "You" hook (CUT SHORT PICK rule): frame-0 title "A 1950s PIGEON TRICK IS HIDING IN YOUR FEED" + numbers
  3 and 30 in the first seconds; payoff = "You never know which swipe pays off. So every swipe might."; last caption "FULL VIDEO ON OUR YOUTUBE: WHYVERSE".
  It does not name TikTok (posted on TikTok too). thumb_yt = its frame at 0.3 s.

## Sources
See RESEARCH.md (every number with its URL and status): European Commission 17 Dec 2026 (IP/26/2854); PPC Land and Euronews 17 Dec; earlier DSA fines
(Irish Times — Temu; EC/ABC — AliExpress); Wikipedia "Infinite scrolling" + NPR (Raskin, Microsoft patent 2006); Masters of Scale (Raskin's estimate);
The Guardian via Longreads (Brichter quote); Ferster & Skinner 1957; Schultz, Dayan & Montague, Science 1997; Peciña, Berridge et al., J. Neurosci 2003;
Psynamic / Time 2015 (goldfish myth); BBC Wildlife (Plymouth goldfish); Hunt et al. 2018 (TechCrunch, Penn Today).

## Known weak spots
- The Hunt-study bars (ch6 S2) are SCHEMATIC and labelled so — the study reports significant reductions, the bar heights are not its numbers.
- The two pecking charts (ch2) are schematic cumulative records drawn after the textbook shapes, not Ferster & Skinner's plotted data.
- The dopamine spike strips (ch3) are an illustration of the 1997 finding (burst → moves to the cue → dip on omission), not recorded traces.
- Raskin's "half a million lifetimes a month" is his own rough, from-memory estimate and is labelled as such on screen and in the voice.
- The infinite-scroll origin is disputed (Microsoft patent vs Raskin) — the script says both, without picking a winner.
- Music bed is the ep15 synth engine with chapter moods; measured, not listened to. Pronunciation of "Ferster", "Brichter", "Berridge" not checked by ear.
