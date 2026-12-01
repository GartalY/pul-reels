# Ep12 — Why Is the World Having Fewer Babies? — NOTES

status: DONE — PUBLISHED Tue 1 Dec 2026 19:00 London / 23:00 Baku (https://www.youtube.com/watch?v=h7-z_EqvCww, Metricool 448572998; thumbnail + .srt sent to Gartal 19:15 London); cut Short YouTube/Instagram/TikTok Wed 2 Dec
23:00 London / Thu 3 Dec 03:00 Baku — Metricool YT 448573154 (with thumb_yt) / IG 448573318 / TT 448573335 (see ../../posts.json, PUBLISH.md)

- **Timing:** the run started Mon 30 Nov 20:24 London (Tue 1 Dec 00:24 Baku; VM clock checked against the pypi.org / npm HTTP Date header). Baku "today" =
  Tue 1 Dec → long video Tue 19:00 London; the cut Short the day after at 23:00 London (never 19:00 Baku — the daily trend Short's slot).
- **Topic choice (trend first):** the freshest worldwide story with a weeks-long "why" angle: Japan's ruling LDP drafted ¥10 million (~$63,000) for every third
  and later child (27–28 Nov 2026), on top of record-low births (Japan 2025: 671,236, TFR 1.14) and South Korea's rebound (0.90 in Jul–Sep 2026, 25 Nov).
  The trend scout files 26–30 Nov listed it (28 Nov #1) only as a Short; no long episode, no "fertility/birth rate" in episodes/ or shorts/ beyond that
  one 19:00 Short (Japan ¥10 M, 28 Nov) — the episode is the big "why" behind it. Not space, not sports. Politics: neutral (a party draft, attributed;
  pro-natal policy evidence presented both ways; no party praised or attacked). political: false (demography/explainer).
- **Style (STYLE ROTATION, new): 'PAPER CUTOUT'** (PLAN NEW LOOKS 2026-11-15, the last unused look): every shape is torn coloured paper — a jagged edge that
  is fixed per shape (memoised, never re-torn = no boil), a thin white fibre rim where the paper tore, a soft two-step shadow that deepens for higher layers;
  backgrounds are stacked torn strips that drift a few px at different speeds (parallax); a static paper-fibre texture + warm vignette over every frame.
  Code: film/cut.js (look, world map in torn paper, slabs, tags, counters, chapter card, progress tabs), film/props.js (house, blocks, barn, school, coins,
  money bag, cradle, ship, robot, plane, cake, see-saw, ribbons, tiles, donuts…), film/chars.js. Inter 900 + Bungee numbers, Patrick Hand notes.
  Guide **Stella the stork** (paper, lip-synced beak, blinks, points, cheers, shrugs, worries, flies with a baby bundle). People = paper dolls (adult, woman,
  child, elder with cane, graduate; many skin tones), babies = swaddled bundles. Progress counter = 6 torn tabs top-right.
- **EVRIM AĞACI LESSONS:** opens inside a concrete scene (Japan 1949 ≈ 2.7 M babies vs 2025: 671,236) + the fresh hook (¥10 M) + a paradox ("8.2 billion
  people… and still short of babies?"); 3-card promise (the magic number / the real reasons / will we run out of people?) answered in order; 6 chapters, each
  card + spoken HOOK + reveal that raises the next question; 2 myths corrected openly ("people just don't want children" → UNFPA survey; "population is about
  to collapse" → UN: growing to ≈ 10.3 bn); warmth (Stella; "the first reason is actually a happy one"); payoff answers the opening paradox (not running out —
  changing shape, pyramid → tower); CTA only at the end; no next-episode tease.
- **FEEDBACK applied:** nothing boils (flat engine amp 0, textBoil 0, torn edges memoised, animated sizes drawn by scale, static texture); no camera shake;
  pushes ≤ 3 %; hook after every chapter title; end card with spoken + animated CTA (like, subscribe, Instagram @whyverse___, TikTok @Whyverse) + SENDS line
  "Send this to the friend who keeps hearing 'so, when are you having kids?'"; no burned-in subtitles in the long video (ep12_babies.srt, 220 cues).
  ALWAYS NAME IT: Japan, LDP ("ruling party"), South Korea, Hungary, Quebec, Niger/Chad/Somalia, UNFPA, The Lancet named on screen + voice.
- **60 fps:** FPS = 60 in score.js and build_timeline.py (mouth track at 60 fps); every motion is a function of t.
- **Voice:** Kokoro v1.0 int8, `af_heart`, en-us, speed 0.95, one wav per line (54 lines, 1,233 words, 443 s of speech).
- **Length:** 8:31 (511.2 s), 1920×1080, 60 fps. Final: film/out/ep12_babies.mp4 (not in git; whyverse-media/ep12/ep12_babies_long.mp4), libx264 medium
  CRF 29 + AAC 160k, +faststart.
- **Render:** resumable 22.5 s chunks (tools/render_chunks.sh), 23 chunks, ≈ 4.4 min per chunk with 2 Chromium workers, ≈ 1 h 45 min.
- **Sound:** one score timeline (events.js → score.js → ch*.js + song.js), 239 named hits, each with a synth SFX. Music bed per chapter, ducked + levelled
  −23.0 dB vs the voice; SFX −20.0 dB; title / chapter stings −14.0 dB where no voice; master −14.0 LUFS. Measured, not listened to.

## Built per chapter
| t | chapter | on screen |
|---|---|---|
| 0:00 | cold open | Japan flag, paper columns 1949 2,696,638 vs 2025 671,236 with babies dropping on them, FEWEST SINCE RECORDS BEGAN, 1899 · LDP draft document + DRAFT slab, ¥10,000,000 ≈ $63,000, family 2 + 3 kids, 3RD CHILD, yen notes rain, "a proposal, not a law (yet)" · paper map: South Korea, China, France light up, FEWER BABIES · HERE'S THE STRANGE PART, crowd of 66 dolls, 8.2 BILLION, a cradle with one baby, SHORT OF BABIES? · 3 promise cards · night: Stella flies across, FEWER BABIES? · TITLE: FEWER · BABIES, · MORE · PEOPLE? |
| 1:07 | 1 The magic number | FERTILITY RATE card, woman + lifetime ribbon 15–49 + babies · 2? family → 105 BOYS / 100 GIRLS bars, girls row with a few fading → 2.1 THE MAGIC NUMBER · world line ≈ 5 (1963) → 3.3 (1990) → 2.25 (2024) over the dashed 2.1 · 100 tiles: MORE THAN HALF OF ALL COUNTRIES BELOW 2.1 · Korea 0.72 LOWEST IN THE WORLD: 100 adults → 36 children → 13 grandchildren · SO WHAT HAPPENED? 5 → 2 IN A SINGLE LIFETIME? |
| 2:12 | 2 The children who lived | 100 children around 1800 (43 fade) vs today (≈ 4) · family of 6 → 2, ribbons CHILD DEATHS fall first, BIRTHS follow (schematic) · donuts 1 IN 5 (1950) → 45 % in cities, farm → pan to the city: EXTRA BEDROOM / SCHOOL FEES / YEARS OF CARE · school + graduate + contraception, study, work, MY CHOICE → LATER & FEWER · MYTH card crossed, the UN's clipboard |
| 3:19 | 3 The children people want | UNFPA ≈ 14,000 / 14 countries, every 5th doll lights up: NEARLY 1 IN 5 · bars 39 / 21 / 12 %, HEALTH? ✗, money bag · a baby grows up along a ribbon to 17, $310,605 · coin stacks Korea 7.79 × vs China 6.9 ×, HIGHEST OF ANY COUNTRY STUDIED · housing, long hours, later weddings, 32.6 · fertile-years ribbon, START slides later, planned 2nd/3rd child fade: SMALLER THAN PLANNED |
| 4:28 | 4 Can money buy babies? | ₩ money bag + raining notes, > ₩300 TRILLION (> $200 bn), SINCE 2006, rate ribbon falls to 0.72, KEPT FALLING · Hungary map + line 1.23 → 1.61 → 1.31 · see-saw: coins nudge a baby A LITTLE, EXPENSIVE, Quebec map, > C$15,000 per extra birth · wedding cake + confetti, Korea 0.72 → 0.75 → 0.80 → 0.90, Stella cheers · lever NOT A MAGIC SWITCH → night: WHAT IF THE NUMBERS STAY LOW? |
| 5:37 | 5 Will we run out of people? | MYTH: COLLAPSE ✗ → STILL GROWING, population curve 8.2 → ≈ 10.3 (mid-2080s) → slow decline · MOMENTUM: 16 young adults each with one baby, a ship gliding after the engine stops · Africa map Niger / Chad / Somalia ≈ 6, donuts 29 % → 54 % · Lancet tiles 76 % → 97 % · crowd turns grey: FEWER PEOPLE? ✗ OLDER PEOPLE |
| 6:43 | 6 A world of grandparents | Japan 100 dolls, 30 elders: 29.6 %, ALMOST 1 IN 3 · night city vanishing block by block: −912,000, A WHOLE CITY, EVERY YEAR · see-saw 2 workers vs 5 elders, PENSIONS / DOCTORS / CARE, robot, RETIRE LATER, plane: EVERY OPTION IS A HARD CHOICE · small family + time, money, books: MORE PER CHILD, HOW HARD? HOW FAST? |
| 7:34 | payoff + end | night: SO, WHY…? FEWER BABIES? · heart + 4 cards CHILDREN SURVIVE / CITY LIFE / CHOICES / COST · HAD TO ✗ → CHOOSE TO, big or small family, Stella with a bundle · 8.2 BILLION, age bars PYRAMID → TOWER, NOT RUNNING OUT / CHANGING SHAPE · end card |

## Cut Short (the one published)
- **ep12_s1_13_grandchildren** — c1_4 → c1_6 (≈ 1:37–2:05, ≈ 29 s): hook overlay "100 ADULTS, / ONLY 13 / GRANDCHILDREN" (biggest single number shock in
  the first 2 s; PLAN CUT SHORT PICK — no "you" number in the episode beats it), the world line 5 → 2.25 over 2.1, MORE THAN HALF OF ALL COUNTRIES, Korea 0.72
  → 100 adults → 36 children → 13 grandchildren as the payoff; captions per the 24 Nov viewer rule (one fixed bar, 3–5-word phrases, white bold on a dark
  band); last caption "FULL VIDEO ON OUR YOUTUBE: WHYVERSE".

## Sources
See RESEARCH.md (every number with its URL, status and wording notes) and PUBLISH.md (description list). Key: MHLW via Nippon.com/Jiji (Japan births),
Jiji/Yomiuri via The Standard + Turkiye Today (LDP draft), UN WPP 2024 key messages, Our World in Data (replacement, sex ratio, child mortality), WHO/UN IGME
2026, Statistics Korea (Korea Times, JoongAng Daily), UN WUP 2025, Liu & Raftery 2020, UNFPA SWOP 2025, Brookings 2022, YuWa 2023, OECD Family Database,
SCMP 2024, KSH/Telex/OSW (Hungary), Milligan/C.D. Howe/NBER (Quebec), Lancet GBD 2024, Statistics Bureau of Japan.

## Known weak spots
- The world fertility line uses 3 labelled points (≈ 5 in 1963 — World Bank series; 3.3 in 1990 and 2.25 in 2024 — UN); the curve between them and the
  past part of the population curve (1950–2026) are smooth shapes through approximate UN values, unlabelled.
- "More than half of all countries" and the Lancet 76 % / 97 % are shown as 100 schematic tiles (labelled), not a real country map.
- Korean spending: sources differ (280–360+ trillion won depending on years and what is counted) → said "well over 300 trillion won, more than $200 bn".
- "100 adults → 36 children → 13 grandchildren" is our own arithmetic at a constant 0.72 (labelled on screen).
- Child deaths vs births ribbons (ch2) and the pyramid → tower (payoff) are schematic (labelled).
- verify (on the published file): title_2 / title_3 sound ✓ (+0 / −5 ms), title_1 / title_4 sound +0 ms but flagged "?" (two near-equal onsets); every title
  picture +0–1 f ✓; the logo marker −14 f ✗ because the end-card iris transition starts before the logo pops (as in ep04–ep11; not re-rendered).
- A few shots open with 0.5–1.5 s of only background + Stella before the first element arrives (c1 S1, c1 S6 before SO WHAT HAPPENED, c3 S3 United States,
  c5 S2 momentum, the Africa map before the tags).
- Topic overlap note: the 28 Nov 19:00 daily Short covered the LDP ¥10 M proposal itself; this episode uses it only as the opening hook for the global "why".
- Mix measured, not listened to.
