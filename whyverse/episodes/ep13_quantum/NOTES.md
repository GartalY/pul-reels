# Ep13 — Can a Quantum Computer Break the Internet? — NOTES

status: DONE — PUBLISHED Tue 8 Dec 2026 19:00 London / 23:00 Baku (https://www.youtube.com/watch?v=y8yYadvYXgQ; thumbnail + .srt sent to Gartal 19:15 London); cut Short YouTube/Instagram/TikTok Wed 9 Dec 23:00 London /
Thu 10 Dec 03:00 Baku — Metricool long YT 458560067; Short YT 458560282 (with thumb_yt) / IG 458560301 / TT 458560324; see ../../posts.json, PUBLISH.md)

- **History:** the Sat 5 Dec night run researched, scripted, storyboarded and coded all 8 chapters (ISOMETRIC look) but did not finish (no voice/render,
  nothing published; the files reached main only through the photo-fetcher's "Fetched photos" commit 103cae2 on 6 Dec). The Tue 8 Dec run (started Mon 7 Dec
  20:24 London = Tue 8 Dec 00:24 Baku, clock checked against the pypi.org/npm HTTP Date header) finished it rather than starting a new topic.
- **Topic choice (trend first):** the quantum / encryption story is still the biggest worldwide tech story of the week and grew since 5 Dec: NSA advisory
  (2 Dec), Bitcoin −~14 % on 3 Dec (lowest since 2024), 8 companies backing post-quantum guidance, then the 5 Dec OpenAI + Anthropic statement (6 Dec scout
  #1). Evergreen "why" that holds for months (Shor, harvest-now-decrypt-later, NIST 2030/2035). Covered before only as two 19:00 Shorts (4 Dec Bitcoin
  crash, 6 Dec "AI found cracks") — the episode is the long "why" behind them. Not space/sports. political: false. No investment advice; TikTok
  regulated-goods rule respected (the cut Short is about RSA-129 history, no crypto). The 5 Dec AI-labs statement was left out on purpose (methods undisclosed,
  not quantum, and Anthropic makes Claude) — see RESEARCH.md "Not used".
- **Change vs the 5 Dec draft:** c0_1 "On Thursday" → "On the third of December" (ages well), on-screen chip "3 DECEMBER 2026"; end-card SENDS line changed from
  "…keeps telling you to buy Bitcoin" to "Send this to the friend who uses the same password everywhere" (no crypto push); Kip bigger on the end card.
- **Style (STYLE ROTATION, new): 'ISOMETRIC'** — a night-time isometric toy world: every object is a block with three shaded faces (film/iso.js P.box/P.col/
  P.island/P.tower), words on extruded slabs, a slowly drifting iso grid + stars, soft vignette. Colour code: quantum = violet, old locks = gold, new
  (post-quantum) locks = teal, danger = coral/red. Inter 800 titles, Bungee numbers. Guide **Kip**, a little gold key (film/chars.js: lip-synced mouth,
  blinks, point/cheer/worry/shrug/wave). People = toy figurines. Progress counter = 6 iso cubes top-right filling per chapter.
- **EVRIM AĞACI LESSONS:** opens inside a concrete scene + paradox (Bitcoin falls "because of a computer that doesn't exist yet"; nothing hacked, yet everyone
  changes locks); 4-card promise (how the lock works / how a quantum computer would pick it / how close the machine is / stolen today, read tomorrow) answered
  in the payoff; 6 chapters, each card + spoken HOOK + a reveal that raises the next question; 2 myths corrected openly ("tries every answer at once",
  "will break all encryption"); warmth (Kip); CTA only at the end; no next-episode tease.
- **FEEDBACK applied:** flat engine, amp 0, textBoil 0 (nothing boils); no camera shake; pushes ≤ 3 %; hook after every chapter title; end card with spoken +
  animated CTA (like, subscribe, Instagram @whyverse___, TikTok @Whyverse) + SENDS line; no burned-in subtitles (ep13_quantum.srt, 236 cues).
  ALWAYS NAME IT: NSA, NIST, RSA, MIT, Rivest/Shamir/Adleman, Peter Shor, Bell Labs, Google Willow, Deloitte, Cloudflare named on screen + voice.
- **60 fps:** FPS = 60 in score.js and build_timeline.py (mouth track at 60 fps); every motion is a function of t.
- **Voice:** Kokoro v1.0 int8, `af_heart`, en-us, speed 0.95, one wav per line (53 lines, 1,330 words, 484.7 s of speech; TTS spellings in lines_say.json).
- **Length:** 9:16 (556.1 s), 1920×1080, 60 fps. Final: film/out/ep13_quantum.mp4 (not in git; whyverse-media/ep13/ep13_quantum_long.mp4), libx264 medium
  CRF 29 + AAC 160k, +faststart.
- **Render:** resumable 22.5 s chunks (tools/render_chunks.sh), 25 chunks, ≈ 4.4 min per chunk with 2 Chromium workers, 00:48 → 02:34 Baku (≈ 1 h 46 min). Final ffprobe: h264 1920×1080, 60/1 fps, 556.13 s, 50.0 MB.
- **Media:** whyverse-media/ep13/ (ep13_quantum_long.mp4 50.0 MB, ep13_s1_40_quadrillion.mp4, ep13_s1_thumb_yt.jpg, ep13_thumbnail.jpg) — added as a normal commit on top of the branch (a force-push rebuild was refused by the session's safety check).
- **verify:** picture in sync at every title stamp (±1 f); sound: title_2 ✓, title_1 +75 ms ✗ and title_3/4 unclear (the title sting's own onsets sit near the stamps), logo picture −15 f (the logo eases in before the marker). Cosmetic; not re-rendered (≈ 2 h).
- **Sound:** one score timeline (events.js → score.js → ch*.js + song.js), 271 named hits, each with a synth SFX. Music bed ducked + levelled −23.0 dB vs the
  voice; SFX −20.0 dB; title / chapter stings −14.0 dB where no voice; master −14.0 LUFS. Measured, not listened to.

## Built per chapter
| t | chapter | on screen |
|---|---|---|
| 0:00 | cold open | iso city + spinning Bitcoin coin, chart panel, 3 DECEMBER 2026, MORE THAN 1/10 GONE, LOWEST IN 2+ YEARS, ghost quantum fridge DOESN'T EXIST YET · NSA block + "SWITCH TO NEW ENCRYPTION" bubble, IMMEDIATELY, 8 company tiles · 16 towers swap gold locks for teal: NOTHING HACKED, "no immediate and widespread threat", SO WHY THE RUSH? · bank / messages / passwords → A LOCK MADE OF MATH (91 = ? × ?) · 4 promise cards · title CAN A QUANTUM COMPUTER BREAK THE INTERNET? |
| 1:11 | 1 A lock made of primes | 7 × 13 = 91 EASY / ? × ? HARDER · RSA 1977, MIT, Rivest/Shamir/Adleman figurines, padlock 91 · Scientific American 1977, $100 prize, 129 digits, 40 quadrillion years counter · IT TOOK 17 YEARS, 1994: 600+ volunteers, ~1,600 computers grid lights up, THE MAGIC WORDS ARE SQUEAMISH OSSIFRAGE · iso columns 129 → 250 (2,700 years) → 617 digits · HOPELESS / A WAY TO CHEAT |
| 2:43 | 2 The shortcut | Peter Shor at a blackboard, Bell Labs 1994, quadrillion years ✗ → DAYS · MYTH: "it tries every answer at once" tile field → one random red tile ✗ · INTERFERENCE: qubit sphere, waves add up / cancel out · FIND THE HIDDEN RHYTHM: repeating cubes, wrong answers cancel, the right bar grows · 1994 → 2026 counter, SO WHY NOT YET? |
| 3:50 | 3 How close is it? | qubit + wave, HEAT / VIBRATION → FRAGILE, dilution fridge COLDER THAN OUTER SPACE · Google Willow 105 QUBITS, < 5 MIN vs 10 septillion years, BUT NOT CODE-BREAKING · iso bars ~1 billion (2012) → 20 million (2019) → < 1 million (2025) · today's best ~100 / ~1,000 vs NEEDED < 1 MILLION, THE TARGET KEEPS MOVING · padlock 617 NOT PUBLICLY BROKEN, SO WHY THE RUSH NOW? |
| 5:01 | 4 Steal now, read later | packets across an iso undersea cable, a tap COPIED!, TODAY: JUST NOISE · crates pile up COLLECTING NOW, years tick 2026 → 2040, the fridge arrives · timeline TODAY / MACHINE SWITCHED ON?, medical records / state secrets / business plans bars · clock + iso year road: NIST retire 2030, ban 2035, EU 2030, Google 2029 · coin rolls in |
| 6:10 | 5 Why Bitcoin panicked | coin + SIGNATURE, ELLIPTIC CURVE · vault with Kip = PRIVATE KEY, ledger blocks PUBLIC KEY, quantum works backwards · 100 coins, ≈ 1 IN 4 red, 4 MILLION BITCOINS (Deloitte) · OLD → NEW SIGNATURES, figurines ? / ✓ · chart drop SELLERS DIDN'T WAIT · NEW lock: THE NEW LOCKS ALREADY EXIST |
| 7:12 | 6 The new locks | MYTH #2 card · AES vault ✓ SECURE FOR DECADES, THE WEAK SPOT: THE HANDSHAKE · NIST 13 Aug 2024: ML-KEM / ML-DSA / SLH-DSA, a maze of points (lattice), chains of hashes · Cloudflare 29 % → 52 % MORE THAN HALF, phone PQ · THE HARD PART: THE PLUMBING — iso city of devices, bank cards, old systems switching |
| 8:17 | payoff + end | SO… CAN A QUANTUM COMPUTER BREAK THE INTERNET? · NOT TODAY, 617-digit number → P × Q · waves cancel, THE HIDDEN RHYTHM, NEEDED < 1,000,000 vs TODAY ~1,000 · THE FUTURE ARRIVES EARLY, STOLEN TODAY → READ TOMORROW · CHANGE EVERY LOCK… BEFORE IT'S BUILT · end card |

## Cut Short (the one published)
- **ep13_s1_40_quadrillion** — c1_4 → c1_5 (≈ 1:54–2:20, ≈ 27 s incl. 1.4 s hold): hook overlay "UNBREAKABLE FOR / 40 QUADRILLION / YEARS?" (biggest
  single number in the first 2 s; no "you" number in the episode beats it), Scientific American 1977 $100 challenge, the counter, then the payoff
  "IT TOOK 17 YEARS" + "THE MAGIC WORDS ARE SQUEAMISH OSSIFRAGE"; captions per the 24 Nov viewer rule; last caption "FULL VIDEO ON OUR YOUTUBE: WHYVERSE".
  No crypto in the Short (TikTok regulated-goods warning).

## Known weak spots
- Some shots are sparse (big empty navy areas around one prop, e.g. the "TODAY" timeline in ch4, the payoff waves in ch7).
- Kip is small (s ≈ 0.5) in most mid-chapter shots; the quantum fridge in the cold open briefly overlaps the date chip.
- The 1994 → 2026 counter in ch2 S5 ("known for 30+ years") reads a little abstract.

## Sources
See RESEARCH.md (every number with its URL) and PUBLISH.md (description list).
