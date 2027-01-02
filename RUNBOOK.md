## GARTAL 2027-01-02 — THREE LONG VIDEOS A MONTH, GARTAL FILMS OR ARIF, DAILY VOICE FIRST (bilirdinizmi_az, newest)
Final, replaces "one a week" and "two a week": THREE long YouTube videos a month, one every 10 days. The task starts on the 2nd, 12th and 22nd.
- Morning: script + notification to Gartal. Deadline the next day 23:00 Baku, video the day after at 20:00 (next free 20:00 if taken).
- He films and replies in the same chat: HIS face and HIS voice. Face on screen about 15-25% of the time. Never change his face or voice with AI.
- He does not film: the same video with Arif and no presenter, but ONLY if at least 650 ElevenLabs credits remain for every day until the reset after it (about 7.6 credits a word). Otherwise no recording: the script waits for his voice or for credits. The daily videos must never lose Arif because of a long video. Claude never pays.
- Never an AI face, never another AI voice. Model: "Why do Ryanair planes land so hard?" by @devamettikce (felt opening, each answer raises the next question, every claim shown, a reason to send it at the end).
- 2-3 vertical shorts from each long video on 18:30 of non-3D days, only in empty slots. The daily tasks then skip by themselves.
- Before the FIRST video with his face: send it and wait for his clear "ok". After that, and for every Arif version: send it before it goes live with "reply 'stop' to hold it".
- His raw video never goes on a public branch. Clean audio: reels/gartal_voice/. At 30 minutes in total, tell him once that a copy of his voice can be tried (his decision).

## GARTAL 2027-01-02 — TAGS WHEN THE PERSON HAS DIED (bilirdinizmi_az, Instagram, newest)
Gartal missed a tag on the Eldəniz Zeynalov reel (he died in 2001, so the 31 Dec rule gave "no tag" and nobody told him).
- If the person in the story has died, never tag an account in their name. Tag the ONE cultural institution most closely tied to their work instead: their theatre, film studio, conservatoire, museum, club. Official account only, confirmed as before. This also applies to theatres and museums owned by the state; ministries and officials stay out.
- Confirmed handles: Academic National Drama Theatre @azdrama.official.page (azdrama.az), Opera and Ballet Theatre @operabalet.az (official YouTube channel links it).
- Never tag or name relatives who are private people; Gartal contacts family himself.
- The daily message to Gartal ALWAYS says who was tagged, or "no tag" and why, in a few words.

## GARTAL 2027-01-01 — ONLY AZERBAIJAN (bilirdinizmi_az, newest, overrides every older topic rule)
Gartal: "Azerbaijani page is only about Azerbaijan."
From 2 Jan 2027 EVERY reel (13:00, 18:30 photo, 3D) has Azerbaijan as its subject: a place, region, person, nature, food, music, sport, science or history of Azerbaijan, or an Azerbaijani (or someone born here) who did something in the world.
- World stories are out (Kiritimati, Carlsen, space, foreign films), also as countdown, myth or trend, unless the story itself is about Azerbaijan. A weak link ("you can see it from Baku too") does not count.
- The older format days, space/sports quotas and "world stories in AZ feeds" now only work with Azerbaijani subjects.
- Name the region whenever there is one (ONE REGION PER VIDEO below). LOVED AZERBAIJANI FIRST and the AZ POLITICS RULE stay.
- Times stay 13:00 and 18:30 Baku.

## GARTAL 2027-01-01 — ONE REGION PER VIDEO (bilirdinizmi_az, newest)
Gartal, after Göygöl (209.8K TikTok, 17K YouTube in 19 hours): "it's something they experience themselves. That's their houses, that's their place, that's their region. So we have to be very specific about the regions."
- Every AZ 3D video is about ONE named place people live in or visit: a lake, river, mountain, village or town of one region. The region is named in the first line, the first subtitle, the caption and the hashtags (#Mingəçevir, #Şəki…).
- Best shape so far: "how did this place become what it is" (before -> change -> today) with a surprise in the first line.
- A different region each time; go round the whole country. Queue: Səbayıl (2 Jan, kept by Gartal) -> Şəki (4 Jan) -> Naxçıvan, Batabat (6 Jan) -> Quba, Xınalıq (8 Jan) -> Mingəçevir (10 Jan) -> then Lənkəran/Lerik, Qəbələ, Şamaxı, Gəncə, Qax, Qobustan…
- 13:00 facts and 18:30 photo reels: when two topics are equally good, take the one tied to a named region. LOVED AZERBAIJANI FIRST stays; name the person's home region when it is verified.
- End with a question for locals ("Siz buradansınız?", "Ailənizdən kim görüb?"). Region requests in the comments (Gartal sends them) go to the top of the queue.
- Places near the former conflict: only nature, history and culture; no war, no borders, no claims about neighbours.
- Do not promise Göygöl numbers; compare each region video with the median of the last ten AZ videos in the Sunday review.

## GARTAL 2027-01-01 — TRIAL REELS ARE ON (bilirdinizmi_az, Instagram, newest)
- **STATUS 1 Jan 13:12: FIRST TRIAL REFUSED** ("Trial Reel Not Enough Followers") although the app showed exactly 200 that night (04:10 Baku). Shell went out as a normal REEL at 13:30 instead. UNTIL FURTHER NOTICE the 13:00 is a normal REEL. This line wins over the "TRIAL_REEL" wording in the task prompt.
- RETRY: the evening task reads the follower count (Metricool IGEV01) each day. At 210 or more, schedule the next 13:00 as TRIAL_REEL again, once; if that is refused too, same-day normal REEL, and do not try again without asking Gartal (then ask him to look for the "Trial" switch in the Instagram app).
The page reached 200 followers; Gartal asked to start. Overrides "TRIAL REELS DON'T WORK FOR US" and both older "paused/suspended" notes.
- The 13:00 static reel goes to Instagram as instagramData.type "TRIAL_REEL" (non-followers see it first; not on the grid). 18:30 reels, photo and 3D, stay normal REELs. TikTok and YouTube unchanged.
- AUTO-SHARE (Gartal wants this automated): Metricool's website has "Share automatically with everyone" (Instagram decides on the first 72 hours), but our connector dropped it when EDITING a post on 1 Jan (shareTrialAutomatically came back false). When CREATING each trial reel, always send instagramData.shareTrialAutomatically = true, look at the value in the answer and log it as `ig_trial_autoshare` in the day JSON. The first time it comes back true, tell Gartal in one line that sharing is now automatic. Never create a post twice just to test it.
- While it comes back false, a winner is shared by Gartal by hand: open the trial reel in the app, "Share to everyone". Tell him only when one is clearly above the page's usual 13:00 result after 72 hours.
- Instagram checks the follower count at publishing time. If it refuses a trial, the same reel goes out once as a normal REEL that day, and the next ones are normal until the RETRY rule above allows a new try.
- Judge after two weeks (Sunday review, 17 Jan): trial views vs the earlier 13:00 normal reels. Report and suggest only.
- Whyverse: not yet, until its own Instagram has 200 followers.

## GARTAL 2026-12-31 (late evening) — ELEVENLABS STARTER IS ACTIVE + 2 JAN TOPIC (newest)
- Gartal bought the ElevenLabs Starter plan: 32 530 credits, renews 31 Jan 2027. Overrides every older "free plan" note. Still only one take per script; Arif only, AZ only. If credits run low, tell Gartal the same day. Claude never pays.
- Recordings made BEFORE this were on the free plan: never pick those reels for a paid boost (Göygöl included). New recordings are fine.
- 2 Jan 2027, 18:30 3D = Səbayıl, `3d/ideas/az_sebayil.md` (approved by Gartal). No other task uses Səbayıl before then.

## GARTAL 2026-12-31 — TAG WHO THE VIDEO IS ABOUT (bilirdinizmi_az, Instagram, newest)
Approved by Gartal after @zeynebxanlarovamusic shared our reel in her stories without being tagged. Small accounts too: "even small accounts people will be interested to see what people share about them".
- From 1 Jan 2027, every Instagram reel (13:00, 18:30 photo, 3D) about a living public person or an organisation tags them, big or small account: the person or club, theatre, museum, federation, company or creator the video is ABOUT. One tag, two at most. Nobody who is only mentioned in passing.
- How: Metricool instagramData.carouselTags = {"0": [{"username": "<handle without @>"}]} AND one natural @handle in the Instagram caption. Not as collaborator, unless Gartal says so for that person.
- Only the OFFICIAL account. Confirm the handle with web search: linked from the official website, or named as official by reliable media or Wikipedia. Never guess a handle or tag a fan page. Not sure = no tag, and log `tag: "not confirmed"`.
- Only positive or neutral stories. NEVER tag: politicians, state officials or state bodies; anyone in a story about a death, accident, illness, crime, dispute or defeat; children (under 18, incl. young athletes; tag their club or federation instead); private people who are not public figures; accounts of people who have died.
- If Metricool rejects the tag, post without it and keep the @handle in the caption. A tag must never delay or block a post.
- No tags on TikTok or YouTube for now. No messages or comments to these people; Gartal does that himself.
- Log `tag` in facts/<date>.json. The daily message to Gartal names who was tagged, so he can watch for a reshare. Sunday review: how many reshared or replied, as far as Gartal has told us.

## GARTAL 2026-12-31 — BOOST PICKS: NOTHING THAT CAN LOOK POLITICAL
Meta rejected the $2 boost of the Zeynəb Xanlarova reel on 31 Dec ("ad in the European Union about politics or an election"). Likely cause: the reel shows and the caption names the President (order ceremony). The reel itself stays online.
- When the Sunday review names a boost pick, check the video AND the caption first. Never pick a reel that shows or names a president, minister, party, parliament, law, election, wages, pensions, taxes, war or another social issue.
- Remind Gartal to set the audience to Azerbaijan only (he may be travelling in the EU).
- Log rejected boosts in reviews/. Gartal does the boosts himself.

## GARTAL 2026-12-31 — LOVED AZERBAIJANI FIRST (photo days, newest)
Approved by Gartal in chat after the Zeynəb Xanlarova reel (30 Dec: about 9 800 YouTube, 5 868 TikTok, 1 783 Instagram in 13 hours).
- On every 18:30 PHOTO day, the topic search starts here: is there a famous, well-loved Azerbaijani (singer, actor, poet, athlete, scientist, composer) with REAL news this week: a birthday or jubilee, an award, a win, a premiere, a world-level result? If yes, that is the topic, ahead of other trends and ahead of the format day. This overrides "the biggest story always wins".
- The 09:10 task lists such people first in the day's trend pick; the 14:47 task checks again.
- Household names first: someone parents and grandparents know too. Name and real face on frame 0, one surprising number or fact as the hook, the news of the week in the script.
- The news must be real, from this week, with 2 sources. If nobody fits, use the usual topic rules; never force or invent a reason. No repeat of the same person within 60 days.
- Positive or neutral only (AZ POLITICS RULE). A death only soberly, confirmed by official sources, never as a cheerful hook.
- Log `loved_person: true/false` in facts/<date>.json so the Sunday review can compare the results.
- Does not change 3D days, the 13:00 reel or Whyverse.

## GARTAL 2026-12-28 (evening) — ONE 3D VIDEO A DAY, ALTERNATING BRANDS (newest)
- 3D days: count days from 2026-12-29 (Asia/Baku). EVEN = bilirdinizmi_az 18:30 (Arif), ODD = Whyverse 19:00 (Kokoro af_heart). 29 Dec AZ, 30 Dec EN, 31 Dec AZ, 1 Jan EN, and so on.
- The 05:23 Baku task builds that day's 3D video, alone, so builds never overlap. How-to and quality bar: `3d/README.md`. Topics: `3d/ideas/`.
- On its 3D day a brand gets NO usual 18:30 / 19:00 reel. On the other days the usual photo reel with voice goes out as before. The 13:00 and 03:00 posts stay.
- If the 3D video is not in getScheduledPosts by the time the usual task starts, the usual reel is made as a fallback. Never replace a scheduled 3D video.
- Never the same video translated for the other brand. Whyverse needs topics a worldwide audience cares about.
- Arif credits: about 980 per one-minute 3D script. If they run out, tell Gartal the same day; he may buy a plan. Claude never pays.

## GARTAL 2026-12-28 — SCRIPTS + LANDMARKS + 3D (newest, overrides older rules)
- **Scripts:** may be long (about 60 s) and must explain properly in full, natural sentences that connect to each other. No clipped fragments such as "ən yüksək səviyyə". This replaces the older 40–50 word limit for animated reels.
- **Real landmarks must look exactly like in real life**, in animated form (Gartal: very sensitive for Azerbaijani people). Before drawing any real building, look at several real photos, model from them, and compare side by side. Never draw one from memory. Ready models of the Flame Towers and the Maiden Tower, made from photos: `prototypes/3d_xezer_2026-12-28/scene.js`. Buildings may only appear in years when they existed.
- **Sound effects must never hurt in headphones** (Gartal, 28 Dec): water, wind and similar swells stay at least 20 dB under the voice, with a slow rise and nothing above about 900 Hz; no single effect louder than about -28 dB in a voice gap. Measure it before sending.
- **3D sample** (one world that changes step by step): `prototypes/3d_xezer_2026-12-28/`. Gartal wants a really good animation with a good voice, about every 2 days, not a rushed one daily. APPROVED by Gartal on 28 Dec; scheduled for 29 Dec 18:30.
- **Voice:** Gartal compared Leyla and leaned back to Arif on 28 Dec: keep Arif.

## GARTAL 2026-12-28 — NO MORE DAILY REPORT (both brands)
"Don't send me daily reports ... it's taking usage. Weekly is good enough, or twice a week." The 23:59 daily report task is OFF.
Reports now come twice a week only: Wednesday 19:13 check and Sunday 21:13 review (Baku). They take over the daily report's checks
since the previous one: failed/errored posts, missed slots, platform removals/warnings/copyright claims, muted 13:00 reels,
bilirdinizmi Instagram >= 200 followers. reports/*.md ends with 27 Dec; its last file still holds the metric IDs.
Any task that notices a failed post or a removal while doing its own work tells Gartal the same day in one line.

## GARTAL 2026-12-24 — NATURAL VOICE (REPLACES "CLEAN PAUSES" of 2026-12-22; both brands)
"Voice is incredibly bad. You did something with the voice." Cause, measured on the 23 Dec reel: afftdn + two gates + muted
pauses cut 4-15 dB of Arif's treble and chopped word endings. The untouched recording is fine.
1. NEVER put afftdn, any denoiser, agate/gate, compressor, EQ or dynamic loudnorm on a voice (Arif or Kokoro), nor on the final mix.
2. Voice chain, nothing else: the untouched source (Arif: reels/arif/<date>_1830_raw.mp3, NOT the re-encoded slowed mp3)
   -> `highpass=f=60,atempo=0.92` to WAV (Kokoro is already at speed 0.92: highpass only) -> ONE constant gain -> peak limiter.
   Keep WAV until the final AAC (192k). The words file already matches the 0.92 speed.
3. Extra sentence pauses (up to 0.35 s) may be inserted at the quietest point. Do NOT mute natural pauses inside the voice.
4. The constant background sound of 22 Dec is prevented on the SFX side: SFX highpass=f=120, no SFX inside pauses, no
   drones/beds, music.wav = digital silence on bilirdinizmi.
5. Loudness: constant gain to about -15..-14 LUFS, peak <= -1 dBTP.
6. CHECK before posting: average speech spectrum of the final file vs the raw recording, levels relative to 200-500 Hz: every
   band from 500 Hz to 12 kHz within 2 dB. If not, re-mix. Log `voice_check` in the day JSON. There is no pause-floor target.

## GARTAL 2026-12-22 21:02 — SLOWER, FEWER & MORE RELEVANT PICTURES, ONE SENTENCE PER SCREEN (voiced reels, both brands)
"The video moves so fast … put more words on one screen, like one sentence … 7–8 photos every 30 seconds, so you see every
photo 1–3 seconds. Use less photos and more related photos. In today's reel the first photo was the stadium, but the logo of
Sabah FC would be better … it's not even their stadium." This REPLACES "MANY PHOTOS (6–10)" and the 3–6-word subtitle chunks.
1. PICTURES: 4–5 per 30 s reel, each on screen 5–7 s (slow Ken Burns, full-screen). Fewer cuts, calmer motion overall.
2. RELEVANCE FIRST: every picture must show exactly what the voice is talking about at that moment. Order of preference:
   the subject itself (the club's LOGO/crest, the person, the product, the actual building) → the subject in action →
   a place that is clearly and verifiably THEIRS. Never a generic or "nearby" picture (e.g. a stadium they merely play in).
   If you cannot verify a photo shows the subject, don't use it.
3. LOGOS ARE ALLOWED (Gartal) for the subject of the story: club crests, company/brand logos, event logos — taken from the
   official site or the Wikipedia infobox file, shown clean and large (on a plain or blurred background), never distorted,
   never implying a sponsorship. Credit "Loqo: <owner>" in the caption.
4. SUBTITLES: ONE full short sentence (or one clause up to ~10 words) per screen, max 2 lines, in the fixed subtitle bar,
   timed to the voice; it stays until the sentence ends. No 2–3-word flashes.
5. Big decorative text (numbers/stamps): at most one per picture, and it stays at least 2 s.

## TIKTOK WARNING 2026-12-06 — BANNED TOPICS (both brands, all platforms; Gartal sent the TikTok removal screenshots)
TikTok REMOVED the Whyverse Short "Hong Kong Mark Six lottery: 160,000 winning bets" (posted 5 Dec 03:04 Baku) for
"Regulated Goods and Services" and gave the account its FIRST WARNING — the next violation is a STRIKE.
TikTok treats even neutral/educational mentions of these as regulated. NEVER pick these as a topic, hook, photo or hashtag:
- gambling of any kind: lotteries, jackpots, betting/odds, bookmakers, casinos, slot machines, poker, sports betting
- alcohol, tobacco/vapes, drugs (incl. cannabis), weapons/ammunition/explosives
- crypto trading tips, "get rich" money schemes, loans/forex promotions
- prescription medicines, weight-loss products, cosmetic surgery offers
If a trending story touches one of these, pick the next trend. Sports reels: never mention odds or betting companies.
The daily report checks every brand's TikTok/IG/YT for removals or warnings and tells Gartal the same day.

## WHO DECIDES — READ BEFORE ANYTHING ELSE (Gartal 2026-11-16 11:23: "every time I get a daily report, weekly report, and when I
## talk to you, there's always three different decisions … whatever I'm telling you to do in this chat, let's go with that")
- What Gartal decides in his chat with Claude is FINAL. It is written into this file with his name and date ("Gartal YYYY-MM-DD").
- Daily report, Wednesday check and Sunday review may NOT change, reverse, pause or "improve" anything Gartal decided — not the
  schedule, slots, formats, voices, styles, boosts, or rules. They report numbers and may write ONE suggestion as a question
  ("Suggestion for Gartal: …?"), and nothing changes until he says yes in the chat.
- They may still fix clear breakages (a failed post, a broken file, a missed slot) without asking, and say what they fixed.
- If two lines in this file disagree, the newer line that quotes Gartal wins; lines written by reviews/reports lose.
- MANAGER MANDATE below is limited by this section.

## GARTAL 2026-12-21 — 2 APPROVED TIE-BREAKS + ARIF VOICE ALERT (reply to the 20 Dec weekly review: "let's do the first one and the second one")
Topic stays free: the day's BIGGEST story always wins (NEVER LOCK A TOPIC). These only decide between two candidates of similar size.
1. WHYVERSE TIE-BREAK — NATURE / SKY / ANIMALS over MONEY headlines (both slots, 03:00 and 19:00, all platforms): when two candidates
   are similarly big, prefer the nature / sky / animal story (evidence: Geminids IG 1 253, snow monkeys IG 1 234 + YT 1 351) over a
   money/business-number headline (Avengers presale IG 34 / YT 89, MacKenzie Scott $1 B IG 9 / YT 63; earlier Tesla, Bitcoin, Iran rial).
   Log `tiebreak: "nature_over_money"` in posts.json when it decided the pick. Reviews report it (report only).
2. BILIRDINIZMI TIKTOK TIE-BREAK — NAMED PERSON WINS AT WORLD LEVEL (18:30 slot): when two fresh AZ-angle candidates are similar in
   size, prefer a named person winning a world title / reaching a world final (evidence: Sindarov TikTok 1 282, Babək Rzazadə 587 vs
   18:30 TikTok median 179; IG no difference). Applies to the TikTok reel; IG + YouTube keep the normal pick (per-platform posts are
   allowed, Gartal 2026-11-22). If it is the same story for all three, simply post it everywhere. TikTok football swap rule unchanged.
   Log `tiebreak: "person_world_level"` in the day JSON. Reviews report it (report only).
3. BOOST: suggestion 3 (resume the $2 IG boost) NOT approved for now (Gartal: financially not a good time). Don't raise it again unless he does.
4. ARIF VOICE ALERT: Gartal believes the real voice is what brings bilirdinizmi IG views back, and the followers come anyway. Whenever the
   18:30 task CANNOT generate Arif (ElevenLabs quota used up, "credits remaining … required", account disabled, connector failing after
   the retries), it tells Gartal THE SAME DAY with a PushNotification: "Arif voice failed today: <reason, credits left/needed>. Buy the
   ElevenLabs paid plan (~$5) to bring it back?" — then ships the reel as the rules already say (captions only, never Banu).
   Gartal will buy the premium plan himself; Claude never pays. Reviews compare IG views of voiced vs voiceless evening reels (report only).

## GARTAL 2026-11-29 ~21:40 — 3 APPROVED CHANGES (reply to the 29 Nov weekly review: "Apply all 3 … These look good suggestions")
1. YOUTUBE SHORTS THUMBNAIL (both brands, every YouTube Short incl. 13:00 static, 18:30/19:00 animated, 03:00 Whyverse posts and
   episode cut Shorts). YouTube opened custom Shorts thumbnails to all creators on 23 Nov. The task that schedules the YouTube post:
   - makes `thumb_yt.jpg`, 1080×1920 JPG (< 2 MB): the hook frame (frame 0 — the big NUMBER + subject NAME), with no subtitle bar or
     platform-UI overlap; key text inside the centre 1080×1080 (shelves crop Shorts to a square). Easiest: `ffmpeg -ss 0.2 -i reel.mp4
     -frames:v 1 -q:v 2 thumb_yt.jpg`; if that frame has no number/name, render the frame-0 card on its own.
   - pushes it next to the mp4 on the media branch (bilirdinizmi-media / whyverse-media) and passes its raw.githubusercontent URL as
     `videoThumbnailUrl` in the YouTube post ONLY (IG/TikTok posts keep `videoCoverMilliseconds` as now).
   - If Metricool rejects it (VIDEO_THUMBNAIL_NOT_APPLICABLE or any thumbnail error), schedule the same YouTube post WITHOUT the
     thumbnail at once — never miss a slot for a thumbnail — and log `yt_thumb: "rejected: <error>"` in the day JSON / posts.json;
     otherwise log `yt_thumb: "<url>"`. Metricool says the thumbnail only shows if the channel is verified and YouTube enabled Shorts
     thumbnails for it; if the first week shows it never appears, tell Gartal (he may need to verify the channel in YouTube Studio).
   - Reviews report YouTube views of Shorts with vs without a thumbnail (from 30 Nov 18:30). Report only.
2. BILIRDINIZMI 18:30 TIE-BREAK (same spirit as NEVER LOCK A TOPIC — the day's biggest AZ-angle story ALWAYS wins): only when two
   fresh AZ-angle candidates are of similar size, prefer the BIG NAMED EVENT with Azerbaijan inside it (a famous club/person/film/game/
   world event + an AZ part: Sabah–Barça 1 370 / 1 215 IG, Riemann 1 295, Liechtenstein, Andorra, Haaqa, GTA VI) over a small AZ
   medal / ranking / finance story (Nəzərov 147, BMT e-gov 185, Nvidia 156, Kənan Nəsibov 199). Log `tiebreak: true` in the day JSON
   when it decided the pick. TikTok football swap (E11) unchanged. Report in the reviews (E12).
3. WHYVERSE TITLES — "FIRST / RECORD / YOUNGEST-EVER + NAME" shape whenever the facts allow (both slots, all platforms: YouTube title,
   frame-0 hook, caption line 1): e.g. "Pakistan's First Astronaut Boards China's Space Station", "World Chess Championship: Both
   Players Are 20 (Youngest Ever)", "GTA 6 First Day Sales: $2.36 Billion". Evidence: these three were Whyverse's best YouTube Shorts
   (433 / 783 / 986). It must be TRUE — never invent a "first"/"record"; if the story has none, use the normal hook rules. Topic stays
   free (the biggest story still wins). Log `title_shape: "first_record"` or `"other"` in posts.json. Report in the reviews (E13).

## GARTAL 2026-11-22 ~21:30 — NEVER LOCK A TOPIC (both brands; reply to the 22 Nov weekly review)
"I never told you to focus on the specific topic. You can test the topics, but never specify it. If the most important news is
something different, just go with that."
- The biggest/most important fresh story of the day ALWAYS wins the trend slot. No rule, test or review may force a topic
  (football, culture, space, finance …) or forbid one. Topic tests may only act as a TIE-BREAK between stories of similar size.
- Reviews/reports: never suggest "always/only topic X" — suggest tie-breaks or tests, and say that the biggest news still wins.
- PER-PLATFORM POSTS ALLOWED (Gartal 2026-11-22 ~21:40: "If you wanna share different posts on different platforms, I'm okay with
  that"). Claude's decision, TikTok FOOTBALL SWAP: when the bilirdinizmi 18:30 animated reel is a football story, it still goes to
  IG + YouTube (our best there: Liechtenstein 18 166 YT, Andorra 5 317 YT), but TikTok gets a DIFFERENT animated Arif reel at 18:30 =
  the next-biggest fresh AZ story that is not football (best: an AZ face/voice inside a world story, like GTA VI + Qasımovs, TikTok
  899); if none, the animated backup facts[1]. If time or Arif credits run out, TikTok gets a silent static photo+words reel of
  facts[1] instead — never a missed slot. Reason: TikTok football reels 36 (Andorra), 40 (Liechtenstein preview), 42, 103 (Ronaldo)
  vs TikTok 18:30 median 146. Log `tiktok_swap: true` in the day JSON. Judge in the 6 Dec review (TikTok views/shares of swap days
  vs the football reels). Other sports (judo, wrestling …) are not football → no swap.
- BIG STORY = BIG TREATMENT (Gartal 2026-11-22 ~21:40: "if a big story comes up, please try make it like a big story with a hook"),
  both brands: when the day's story is clearly big (top headline in AZ or world media, record, first, huge number), give it the full
  build — 5 hooks written and the strongest picked (number + superlative + emotion, TOPICS + HOOKS 2), the hook as frame 0 and first
  spoken line, PHOTO STORY with 6–10 real photos, a scoreboard/counter, the payoff/twist saved for the end, and its name in the first
  sentence (ALWAYS NAME IT). Never let a big story go out as a plain fact card.
- Whyverse 19:00 trend Short, TIE-BREAK test (Gartal: "we can test that"), 23 Nov → 6 Dec: when two candidates are similarly big
  headlines, prefer culture / pop-culture over finance / politics (22 Nov review: Simpsons YT 641 vs Nvidia earnings 131, Trump-Xi-Putin
  59). The day's biggest story still wins whatever its topic. Log `tiebreak: true` in posts.json when it decided the pick. Report 6 Dec.
- MYTH vs FACT test (3 NEW FORMATS, to 2 Dec): Gartal left it to Claude ("you decide that") → it stays exactly as planned; myths are chosen by how widely
  they're believed and how strong the "actually…" is — no topic restriction (AZ or world, whichever myth is strongest).

## GARTAL 2026-12-03 13:26 — QUIET ORIGINAL MUSIC ON 13:00 STATIC REELS (overrides "NO MUSIC ON BILIRDINIZMI" for these)
Gartal heard the sample: "I love the sample. Let's go like this … if we have to change our music every time, do it."
- factgen now uses reelgen.quiet_music(): our own synthesized music (no copyright), -30 LUFS, a DIFFERENT seed (tempo, key,
  chords) for every reel. Check with ebur128: integrated about -32…-28 LUFS. Never silent, never the old hiss.
- RISK (10 Nov): Meta muted two of our own-music reels in Azerbaijan. The daily report checks the 13:00 reels for "audio
  muted / unavailable" signs (Metricool status, comments, Gartal); after 2 mutes, tell Gartal — he decides whether to stop.
- The 18:30 voiced reels keep NO music (voice + soft SFX), unchanged.

## GARTAL 2026-11-30 13:39 — FULL-SCREEN PHOTOS (both brands; overrides the polaroid/framed-photo look)
"Almost all the views we get is from the 18:30 reels with the voice. But you always use a picture frame and a picture in it.
Why are you not using the picture for the whole size of the video frame?"
- Every real photo fills the WHOLE 1080x1920 frame (full-bleed): crop to 9:16 around the face/subject, slow Ken-Burns zoom or
  pan (1.00→1.12 over the shot), hard cut or quick whip to the next photo. NO polaroid frames, borders, pins, cards, tilted
  prints, chalkboards behind small photos.
- Landscape or small photos: crop in to fill; pick the version with the largest resolution (Wikimedia "original file").
  Only if a photo is too small to fill without heavy blur (< ~700 px on the short side), fill the frame with a blurred,
  darkened copy of the same photo and place the sharp photo as large as possible on top — no border, no frame.
- A soft dark gradient at the bottom keeps the subtitle bar readable; the name of the person goes on the photo as a clean
  lower label (no box frame). Graphics (numbers, maps, charts) come between photos or as overlays, not as frames around them.
- The photo-story pace stays: 6–10 different photos, a new one every 1.5–3 s.

## VIEWER FEEDBACK 2026-11-24 (via Gartal) — READABLE CAPTIONS, SLOWER VOICE (both brands; AZ voice especially)
A viewer: "Put the text on one line, like subtitles, so people can read it. He talks fast and the text pops up here and
there — I had to watch it 3 times. Make it a bit slower, not so fast." Rules:
1. SUBTITLE BAR: the narration captions sit in ONE fixed place on every frame (lower third, inside the safe zone, above the
   platform UI ≈ y 1250–1450 of 1920), centred, max 2 lines, 3–6 words per chunk shown as a phrase (not word-by-word popping),
   white bold on a dark semi-transparent band, key word in the accent colour. They never move, jump, rotate or bounce.
2. Other on-screen text (big numbers, names on photos, stamps) is separate decoration: max ONE such element at a time, and it
   never covers the subtitle bar. The animation can stay fast; the TEXT must stay readable.
3. SLOWER VOICE: scripts 40–50 words for 25–30 s (was 50–60). Arif mp3 is slowed with ffmpeg `atempo=0.92` (pitch kept)
   before timing; Kokoro speed 0.92. Leave a 0.3 s pause between sentences.
4. Critique check: on the phone sheet, every subtitle chunk must be readable in the time it is on screen (≥ 0.25 s per word).

## GARTAL 2026-11-22 01:14 — REAL PHOTOS (replaces rule 1g "people = silhouettes" and PEOPLE = SILHOUETTES)
"I never told you not to use real photos … If you can use the real photos, of course, use it always."
- PEOPLE: use REAL PHOTOS of public figures whenever a usable one exists — Wikimedia Commons (public domain / CC, credit the
  author + licence), official sources (government, university, company press pages, official social accounts) with credit,
  archive photos that are public domain. Places/objects: Wikimedia, Unsplash, NASA/ESA etc. Credit every photo in the caption.
- Order: Wikimedia/official/public-domain first. If the needed photo is NOT there, news-agency photos (Getty, AP, Reuters,
  AFP, news sites) ARE allowed (Gartal 2026-11-22 01:18: "just go ahead, use Getty, AP or Reuters. If something happens
  legally, I'll handle it"). Then: never use or remove a watermark (pick an unwatermarked copy or skip), credit the source in
  the caption ("Foto: Reuters"), show it ≤ 2–3 s with zoom/crop/overlays, log it in the day JSON (`agency_photos`). If any
  platform sends a copyright claim/takedown/strike, tell Gartal the same day. After the FIRST strike, stop using agency photos until Gartal sets a new rule (Gartal 01:19: "After getting first strike, we can change the rule"). Silhouette only if no photo can be obtained.
- Private individuals: never shown or named. Victims of crimes/tragedies: no photos. Children: only historical/public-domain.
- PHOTO STORY look (from the gdh_dijital reel Gartal loved, 22 Nov): real photos with slow zoom/pan, the person's name on the
  photo, motion graphics between photos, a new image every 1–2 s, short captions; voice on top. Allowed in every animated slot.
- MANY PHOTOS (Gartal 2026-11-22 15:44, after the Riemann reel used ONE photo of Alpöge): a photo story needs 6–10 DIFFERENT
  photos in 25–30 s — the person at different ages and places (school, university, work, events), the places, the documents.
  Never reuse the same photo for a second scene. Search in order: Wikimedia → official pages (university, company, government,
  the person's own site/socials) → news/agency photos (rules above). Use every usable photo you downloaded. If fewer than 4
  photos of the subject exist anywhere, say so in the day JSON and fill with places/documents, not the same face again.
- Facts stay exact: a CLAIM is a claim ("sübut etdiyini açıqladı" / "says he has proven"), never stated as confirmed.

## TOPIC OVERRIDE 2026-11-22 (Sun) — both brands, test of the PHOTO STORY look
Story: Levent Alpöge (Turkish-American mathematician at Anthropic, Harvard valedictorian 2014) announced [09:10 check: on FRI 20 Nov 2026, per CASRAI/Hollywood Life/FelloAI — not 13–14 Nov; facts/2026-11-22.json `trend` has the verified details] a
proof of the Riemann hypothesis (open since 1859, a $1M Clay Millennium Prize problem) made with Claude, released in Lean.
NOT yet verified by independent experts (James Maynard: suspects it's correct, checking takes time; Lamzouri: months/years).
Sources: ibm.com/think/news/anthropic-claude-riemann-hypothesis-math-proof, nature.com/articles/d41586-026-03812-7,
mlq.ai news, scientificamerican.com. Hook: "167 il, 1 milyon dollar …" / "167 years, $1 million …". Say "claims/announced",
never "proved/solved". Say plainly Claude is the AI involved (no promotion, no "best AI" words).
- bilirdinizmi 18:30: Arif voice, Turkish-roots angle ("türk əsilli riyaziyyatçı"), real photos where licensable.
- Whyverse 19:00: usual Kokoro voice (af_heart), English.

## GARTAL 2026-11-20 12:09 — ALWAYS NAME IT
The 18 Nov reel "503 filmdən birinci" never said the film's name; almost every comment asked for it. Cause: the AZ title was
unconfirmed, so the task left the name out. RULE: every reel NAMES its subject (film, book, person, place, team, company,
event) in the voice AND on screen, at the latest by the 2nd sentence, and again in the caption's first line. If the
Azerbaijani name is unconfirmed, use the confirmed original/international name (e.g. «The Dance of Triumph», rejissor Qaray
Həsən) — never leave the subject unnamed. Same for Whyverse. Unknown/withheld names are only allowed for private individuals.

## GARTAL 2026-11-18 15:17 — 3 NEW FORMATS (Gartal liked all three; "you decide how often … to see how that affects")
Claude's decision (2-week test, 19 Nov → 2 Dec, then a report to Gartal):
| day (Baku) | bilirdinizmi                                   | Whyverse                                   |
| Mon        | 18:30 DATA ANIMATION                           | 19:00 DATA ANIMATION                       |
| Tue        | 13:00 GUESS THE ANSWER (static photo)          | 23:00-London post GUESS THE ANSWER         |
| Thu        | 13:00 MYTH vs FACT (static)                    | 19:00 MYTH vs FACT                         |
| Fri        | 18:30 GUESS THE ANSWER (animated, Arif)        | 19:00 GUESS THE ANSWER                     |
Other days stay as they are (trends / countdowns; countdown minimum 3 a week still applies — a format day may also be a
countdown, e.g. "Guess the 3 …"). Topic rules (TOPICS + HOOKS 17 Nov, CONTEXT CHECK, AZ POLITICS RULE) still apply.
- GUESS THE ANSWER: hook = the question + "Sənin cavabın? 👇" / "Your guess? 👇", show the clue(s), a visible 3-2-1 countdown
  (≈3 s, a tick sound), then the reveal + one surprising extra fact. First comment asks for guesses. Never trick questions.
- MYTH vs FACT: frame 0 = the myth in big text with a red ✗ coming ("Hamı belə düşünür…" / "Everyone thinks…"), then
  "Əslində…" / "Actually…" + the fact with its source on screen. Only myths that many people really believe; source required.
- DATA ANIMATION: one real dataset, a chart that builds itself (bars race / line grows / map fills) with a running number;
  the hook is the most shocking number in it; source on screen. No invented or estimated numbers.
- Log `format` ("guess" | "myth" | "data" | "countdown" | "trend" | "fact") in the day JSON / posts.json for every post.
- The Sunday reviews compare these formats (views, sends per view, comments) — REPORT only, the 2 Dec review gives Gartal the result.

## GARTAL 2026-11-17 14:42 — TOPICS + HOOKS (both brands; every task that picks a topic or writes a hook reads this first)
"What we create is mostly about space or sports. We should be broader … Top 5 most horrifying executions in history — I watched
the full video. The animation wasn't better than ours, it wasn't even 60 fps. The HOOK was great. Our videos, not a great hook."
1. TOPICS — BROADER. Per brand per week: at most 2 space and at most 2 sports pieces in total (count posts.json / day JSONs).
   If the hottest trend is space/sports again and the quota is used, take the next trend or a countdown (below).
   Rotate across: history (incl. dark history, told non-graphically), mysteries & unexplained, human body & mind, animals,
   money & business, inventions & technology, food, crime & famous cases (facts only, no gore), records & extremes, geography &
   strange places, culture & traditions (AZ: Azerbaijani history, people, places, customs).
2. HOOK FIRST. The animation is not the problem; the hook is. Before writing anything, write 5 hook titles and pick the strongest.
   A strong hook = a NUMBER + a SUPERLATIVE + an EMOTION word, promising a payoff people must stay for:
   "Top 5 most horrifying …", "The 3 strangest …", "4 deadliest …", "Tarixin ən dəhşətli 5 …", "Dünyanın ən qəribə 3 …".
   It is the first spoken sentence AND the big text on frame 0. It must be TRUE — the content must deliver what it promises.
3. COUNTDOWN FORMAT ("Top N"): N = 3–5, count DOWN, save #1 (the most shocking) for the end, one item ≈ 4–6 s, a progress counter
   on screen (5…4…3…2…1). At least 3 countdowns per brand per week (the 18:30 AZ animation and the Whyverse 19:00 Short may
   use a countdown instead of a trend whenever it's the stronger hook; a trend can also be told as a countdown).
4. Dark topics: describe, never show gore; no real victims' images; respectful tone; nothing about living private people.
5. Reports/reviews track hook type per post (countdown vs trend vs single fact) and views/sends per view — report only.

## CORE SETUP — LOCKED (Gartal 2026-11-15 21:40: "we already talked about this … 2 videos on each platform"). Reviews never change this.
- bilirdinizmi_az: 2 posts a day on EACH platform (Instagram, TikTok, YouTube Shorts).
  1st post (13:00) = NOT animated: static "photo + words" reel.  2nd post (18:30) = ANIMATED reel, voice = Arif (ElevenLabs).
- Whyverse: 2 posts a day on EACH platform, BOTH animated, voice = Kokoro af_heart (never ElevenLabs). See whyverse/PLAN.md.
- Long videos: not part of the weekly review or the message to Gartal — don't report on them or raise them.
- BOOST: Gartal chooses and boosts the reel himself. Reviews don't pick one; they only track the boost he names (reel, cost, followers).
- Sunday/Wednesday reviews may only tune things INSIDE this setup (topics, hooks, looks, captions) — never the number of posts,
  which post is animated, the voices, or the slots.

## STEADY PERIOD 2026-11-13 → 2026-12-15 (Gartal: "don't pause anything, keep going, both brands as they are")
Both brands keep the current setup. NO new formats, slots, styles or voices during this period; Sunday/Wednesday reviews may only
fix clear failures (broken posts, a format at ≤ 0.5× median two weeks running). Checkpoint 15 Dec: bilirdinizmi IG ≥ 250 followers
or ≥ 1 reel > 5,000 views; Whyverse: any platform growing week over week. Report the checkpoint honestly.

## SUNDAY DECISIONS 2026-11-15 (weekly review, Claude as manager — reviews/2026-11-15.md)
1. KILL non-AZ trend topics at 18:30 (Kill rule: IG bottom quarter two weeks running — Halloween 0.37×, Bitcoin 0.18×,
   11.11 0.14×, Atatürk 0.45×, COP31 0.52×; TikTok news/preview 0–1 shares). From 16 Nov the 18:30 ANIMATED reel (Arif) must be a
   fresh story (last 24–48 h) WITH a real Azerbaijan angle: national team / Qarabağ / AZ athletes, events in Baku, AZ firsts and
   records, positive/neutral national news (AZ POLITICS RULE), world news only when Azerbaijan is IN the story (not "by the way,
   COP29 was in Baku"). Model: Azerbaijan 1-0 Liechtenstein, 14 Nov = 2 129 IG views (11× median). If no fresh story has an AZ
   angle, take the freshest AZ sport/culture story of the week or an AZ anniversary of the day. 09:10 + 15:23 trend checks apply
   this filter first. CONTEXT CHECK (QUALITY RESET 4) stays mandatory for every sports reel. Logged as E8, judged 29 Nov.
2. 13:00 static stays number + AZ place/person/history (Xınalıq 2.4×, 1901 oil 2.5×, Metro 1/2 7.8×) — unchanged.
3. TikTok 15 Nov check (STRATEGY RESET 2): median 207 views (≥ 100) but 6 followers (< 10) → TikTok stays at 2/day (QUALITY RESET
   minimum), not paused. YouTube 3/day test: views per new Short recovered (median 476 on 9–10 Nov) — the volume cut worked.

## QUALITY RESET 2026-11-12 (Gartal: "posting 4 or 5 times a day, it's not working … come back to quality over quantity") — OVERRIDES EVERYTHING BELOW
1. bilirdinizmi_az = TWO posts a day on EACH platform (Instagram + TikTok + YouTube Shorts) — Gartal corrected 2026-11-12 14:55:
   - 13:00 = static factgen reel ("photo + words", the classic format) from facts[0] — built the evening before by the 20:45 task.
   - 18:30 = ANIMATED 60 fps Motion Reel (20–35 s, AZ, hook in second 1, no music, non-melodic SFX) about the freshest story of
     the last 24–48 h (TREND FRESHNESS); if nothing good, an animated evergreen from facts[1]. Built by the 15:23 task.
   No 16:00 / 21:30 reels, no YouTube 11:00/19:45 reposts. The 09:10 morning task picks today's trend and writes TWO verified
   facts for tomorrow (facts[0] static, facts[1] animated backup). Spend the effort on quality: 3 critique rounds, real research,
   a twist/payoff, Azerbaijani checked twice (section L).
   PLATFORM FREEDOM (Gartal): Claude may change the mix per platform at the Sunday/Wednesday decision points (e.g. if TikTok
   isn't working, change what goes there) — but keep at least 2 posts a day per platform unless Gartal says otherwise.
1b. STYLE LESSONS from Gartal's reference reel 2026-11-12 (sofianedevs "9 GitHub repos…", watched it twice): apply to ALL Shorts/reels
  of both brands where it fits:
  1. PROGRESS COUNTER on screen the whole time (e.g. a little machine/grid "0/5 → 5/5" in a corner) — gives a reason to stay to the end.
  2. LOOP: the last line flows back into the first ("…each one." → "9 GitHub repos…"), so the video replays itself.
  3. WORD-BY-WORD captions timed to the voice, top of frame, key word in the accent colour (yellow on cream / coral on navy).
  4. One persistent world: same paper background, flat illustrated objects with thick outlines, a recurring mascot reacting
     in a corner; a new object/action every ~1 s (springs, pops, slides), never a still frame.
  5. List format works: "5 things…", "3 reasons…" with the counter. Honest hooks only — no "serious income"-type promises.
1c. (superseded by 1g: silhouettes) Real public figures in reels: flat illustrated character (see whyverse/PLAN.md "REAL PEOPLE ON SCREEN"), never caricature/photo; private people never shown.
1d. VOICE ON BOTH DAILY REELS (Gartal 2026-11-12 20:42 "why are you not putting voice for the animation?"): the 18:30 animated reel AND
   the 13:00 static reel get the Banu voice-over (az-AZ-BanuNeural, rate +15%, edge-tts --proxy "$HTTPS_PROXY", see VOICE-OVER
   section; data 27–30 Oct: voice helps AZ story reels). For Motion Reels: one mp3 per line → audio/vo.wav placed on the beat grid
   (motion-reel references/voiceover.md, "A supplied recording"), captions word-by-word on her words, silence instead of music,
   SFX under her. 50–70 words, numbers written out in voice_texts, ≤ 30 s. AI label ON (isAiGenerated / isAigc /
   isAiGeneratedContent true). If edge-tts fails, ship silent and say so.
1e. ARIF VOICE (Gartal 2026-11-12 21:01: "It's just perfect. I loved it."): ElevenLabs voice "Arif - Azerbaijani Narrator"
   (voice_id ZQJv3hwvRAIC7fvWZ1Qr, model eleven_v4) is the chosen AZ voice. PENDING Gartal's decision on the paid Starter plan
   ($6/mo, commercial licence) — the free plan forbids commercial use, so until he says the plan is active, reels keep Banu.
   Demo: prototypes/motionreel_az_voice_baku3 (warp table maps a real voice track onto the scene clock).
   HOW (tested 2026-11-12 21:20, works end to end): ElevenLabs connector → creative_generate_speech (model eleven_v4,
   voice_id above, generations_count 1, the whole voice_texts in one prompt) → creative_get_flow_run_status → media[0].url →
   `curl -o vo.mp3 "<url>"` (elevenlabsusercontent.com is allowed in Gartal's network settings) → silencedetect to find line
   starts → audio/vo.wav. ~1 credit per character (65 chars = 65 credits). If the connector says "busy", retry once later, then
   fall back to Banu. Never call generate twice for the same line (each call is charged).
1f. GARTAL FEEDBACK 2026-11-12 21:59 (on the Nvidia v2 test): (a) "just a creamy page, moving characters, moving numbers" is NOT
   enough — the code-drawn flat look has hit its ceiling; next step = AI-illustrated scenes (ElevenLabs image models) animated with
   code camera moves / image-to-video, tested before rollout. (b) The vault image was very bad. (c) EVERY reel ends with a spoken +
   on-screen call to action: AZ "Bəyən və izlə — hər gün bilmədiyin bir fakt!" (Whyverse: "Like and follow Whyverse for more.").
   (d) Hooks lead with the most shocking number (money lost), not background (years).
   (e) Gartal 22:02: the long Whyverse episodes' look is "okay"/liked — Claude picks the design; the vault drawing "didn't even look
       like a vault" → never use a drawn object that isn't instantly recognisable; prefer AI-illustrated assets for complex objects.
1g. DECISION 2026-11-12 23:02 (Gartal): AI-illustrated scenes (prototypes/motionreel_az_aiscenes_nvidia) REJECTED — "the one you can
   always do is much better": keep the code-drawn Motion Reel animation. People (public figures) = SILHOUETTES (dark figure with a
   recognisable outline: hair shape, signature clothing like a leather jacket; no facial features) — replaces the flat-face rule 1c.
   Keep: number-first hook, CTA at the end (1f), soft SFX only, Arif voice pending paid plan. Don't push ElevenLabs images/video.
1h. ARIF ON THE FREE PLAN (Gartal 2026-11-12 23:15: "we are not doing it for commercial use … we can use the free plan"): the 18:30
   animated reel uses Arif every day. 14:47 task writes reel_1830 (topic + voice_text) and generates the voice via the ElevenLabs
   connector, retrying every 3 min until 16:40, then falls back to Banu. Caption line "Səs: elevenlabs.io" when Arif is used.
   The 13:00 static reel stays Banu. Budget: ~300–400 credits/day of 10,000/month — check the monthly total in the Sunday review.
   When the page starts earning, Gartal buys the Starter plan.
1i. NO BANU (Gartal 2026-11-13 02:28: "I don't want Banu voice. I want Arif."): Banu is retired everywhere. 18:30 animated reel =
   Arif (retry every 3 min until 17:40; if still nothing, captions only). 13:00 static reel = no voice (keeps Arif's free credits
   for 18:30). All tasks run on claude-opus-5-6 (Gartal 2026-12-24) — never Fable (Gartal).
1j. INSTAGRAM TRIAL REELS (Gartal 2026-11-14 "why are we not doing test reels?"): the 13:00 static reel goes to Instagram as
   instagramData.type "TRIAL_REEL" (shown first to non-followers only; Metricool supports it). 18:30 animated reel stays a normal REEL.
   Compare 13:00 trial vs last weeks' 13:00 normal reels on views from non-followers at the Sunday reviews. Allowed in STEADY PERIOD
   (distribution setting, not a new format).
2. AZ POLITICS RULE (Gartal 2026-11-12, replaces every "never Azerbaijani politics" line): POSITIVE or NEUTRAL official/national
   news about Azerbaijan is allowed — e.g. the President attending COP31 in Antalya, and that COP29 was held in Baku in Nov 2024;
   national achievements, international events hosted, firsts, records. Facts only, verified from 2 sources (azertag.az, apa.az,
   report.az + one international). NEVER anything negative, critical, mocking, about the opposition, arrests, protests, election
   disputes, or wars/conflicts with neighbours. No opinions, no praise words of our own either ("great leader" etc.) — just facts.
3. Experiments: E1 (motion vs static) ENDED — motion wins by Gartal's decision; E7 continues as the only format.
   Judge by views/shares per post, not total views (fewer posts = lower totals, that's expected).

4. CONTEXT CHECK (lesson 2026-11-14, football reel "Bir xaldan səkkiz xala"): we said "back to League C unbeaten", but UEFA
   abolishes League D from 2028-29 and ALL six D teams move to C automatically — a commenter corrected us (8 likes) and another
   mocked "I wish you knew some facts". Before any sports/news reel, ask "is there a catch that makes this achievement smaller?"
   (rule changes, automatic promotion, weak opponents) and search for it. If there is, say it honestly in the reel or pick another
   angle. Fans know their topic; a missing catch costs trust. When a commenter corrects us correctly: thank them, admit it, pin it.

## 15 NOV FIXES (Gartal 14:59 "the voice is too high … when you turn up the volume it's hurting the ears")
- The 13:00 static reel had no voice, only a noise bed at -45 LUFS (dark hiss/rumble). On a phone it sounds silent, people turn the
  volume up and get a painful hiss. FIX: reelgen.ambience() now writes pure silence. Static reels = silent track, no noise.
- ANY reel with sound: master to -14 LUFS / -1 dBTP and check with ebur128 before posting; nothing below -30 LUFS that isn't silence.
- TRIAL REELS DON'T WORK FOR US: Instagram rejected the 15 Nov trial reel ("Trial Reel Not Enough Followers") -> rule 1j is
  SUSPENDED; the 13:00 static goes to Instagram as a normal REEL again. Requirement (verified 15 Nov): public professional account with ≥ 200 followers (1,000 for personal accounts). Resume trial reels automatically once IG followers ≥ 200 (the daily report checks), with instagramData.shareTrialAutomatically = true so a winning trial reel is shown to followers too, and tell Gartal.
- ElevenLabs: 15 Nov the free tier was DISABLED for "unusual activity" -> 18:30 without Arif. Gartal must open elevenlabs.io and
  sort it out (log in / verify). Until then the 18:30 reel goes out with captions only (never Banu).

## VOICED ANIMATION FRAMEWORK (Gartal 2026-11-15 10:33 — overrides STEADY PERIOD "no new voices" for this one change)
The AZ football reel (reels/2026-11-14_1830/, Liechtenstein 0-1 Azerbaijan) is the model: "voice of Arif, a good fast-moving
animation. This is a great combination. I want same for the English brand also." Every day, each brand has AT LEAST ONE such
animation on EACH platform (IG, TikTok, YouTube):
- bilirdinizmi: 18:30 Baku, voice Arif (ElevenLabs ZQJv3hwvRAIC7fvWZ1Qr).
- Whyverse: 19:00 Baku trend Short, voice = Kokoro af_heart as always (Gartal 10:36: "for the English brand we don't need
  11 Labs … our English brand stays the same voice"). ElevenLabs is ONLY for the Azerbaijani brand (Arif, 14:47 task).
  Whyverse takes the ANIMATION recipe from the football reel, not the voice.
- Recipe: big NUMBER on frame 0; one persistent world with a running counter/scoreboard; a new action every ~1 s; word-by-word
  captions timed to the real voice, key word in the accent colour; a flashback/comparison that gives the number scale;
  twist/payoff; spoken + on-screen CTA; 60 fps; soft SFX only; silhouettes for people; CONTEXT CHECK before writing.
- The second daily post per platform stays whatever works best (static photo + words, trial reels on IG); free choice.
- Free plan: "Səs: elevenlabs.io" in bilirdinizmi captions when Arif speaks.

## PAID PROMOTION NOTE (Gartal 2026-11-15 ~01:00 Baku)
Gartal paid for one small promotion on bilirdinizmi: $2 Instagram + $2 TikTok. Daily reports and the Sunday/Wednesday reviews
must mark follower/view changes from 15 Nov onward as "includes paid promo" and not count them as organic growth. Compare the
retention of promo-gained followers (do they keep watching?) with organic ones. WEEKLY BOOST (Gartal 2026-11-15 01:18): from now on, ONE $2 Instagram boost per week (~$8/month), done by Gartal himself in the app (Claude never pays or touches payment). (UPDATED 2026-11-15 21:40: Gartal picks the reel himself — the review does NOT pick one; see CORE SETUP.) Track each boost: cost, reel, followers gained, and whether those followers still watch a week later. If two boosts in a row bring followers who don't watch, recommend stopping. TikTok boosts only if Gartal asks.

## AZ ANGLE INSIDE WORLD STORIES (Gartal 2026-11-19: "gta 6 includes a radio song with 2 azerbaijani singers, search for that. It is bad that you miss these kinds of opportunities")
Miss on 19 Nov: the 09:10 run picked GTA VI as a "non-AZ" story and never found that Alim Qasımov + Fərqanə Qasımova are on its radio —
oxu.az, axar.az, musavat, ednews all had it. From now on, for EVERY big world story (game/film/album launches, tournaments, awards,
tech launches, summits) BEFORE calling it non-AZ, run at least these searches and read the AZ results:
"<story> Azərbaycan", "<story> azərbaycanlı", "<story> Azerbaijani", "<story> Baku/Bakı", and check oxu.az / axar.az / musavat.com /
ednews.net / publika.az headlines for the story name. Look for: AZ people in it (singers, actors, players, engineers, voice actors),
AZ places/music/brands shown, AZ firsts, AZ-language versions. If found, THAT is the hook (world story + AZ surprise).
Log the searches in `trend.source_scan`.

## TREND FRESHNESS (Gartal 2026-11-12: "make sure it's a new trend, something that happened yesterday or today … we are always away from the trends")
The 18:30 trend reel must be about something from the last 24–48 h that people in Azerbaijan are talking about NOW. 09:10 picks it, 15:23 re-checks the news
(2nd check of the day) and swaps if something hotter broke since morning. Big world stories that are everywhere in AZ feeds (e.g. Nvidia/Jensen Huang scandal,
12 Nov) count too: tell them in Azerbaijani, facts only, "iddia edilir"/"bildirilir" for unproven claims, no gossip. Azerbaijani state news only per AZ POLITICS RULE (QUALITY RESET).

## MANAGER MANDATE (Gartal 2026-11-11) — READ FIRST, overrides "only recommend" anywhere below
Gartal: "the problem with autopilot: you just create content, share it, and never change it until I say so … take
control, you decide, you're the manager." So the system must IMPROVE ITSELF without waiting for him:
1. Two decision points a week: SUNDAY weekly review (big changes) and WEDNESDAY mid-week check (one quick fix).
   Both DECIDE AND APPLY, then tell Gartal what changed and why. They don't ask permission inside these limits:
   - allowed without asking: topic mix, hook types, formats (static/motion/blueprint/sticker…), styles, posting
     times, which slot gets what, caption/title rules, which Short formats Whyverse makes, killing a format that
     flopped twice, doubling a format that won twice, pausing a weak platform for a brand (say so loudly).
   - NOT allowed without Gartal: spending money, new accounts/platforms, deleting accounts or published posts,
     raising total production above the current week (usage limit), anything NEGATIVE or critical about Azerbaijani politics.
2. Always 2–3 EXPERIMENTS running, logged in reviews/experiments.md (hypothesis, what changes, metric, end date,
   result, decision). Every experiment ends with a decision: KEEP / KILL / EXTEND (max once).
3. Kill rule: anything in the bottom quarter for 2 weeks in a row gets replaced. Double rule: anything ≥ 2× its
   median twice gets more slots.
4. Never repeat a week unchanged: each Sunday must change at least one thing on each brand, based on data.
5. Track 2 (paid local reels service) is PARKED by Gartal — don't bring it up.

# @bilirdinizmi_az — daily runbook

> **READ FIRST: "DECISIONS 2026-11-09" and "STRATEGY RESET 2026-11-03" below overrides older rules AND the wording of older scheduled-task prompts (TikTok = 13:00 + 18:30 only; reposts YouTube only).**

Instagram facts page in **Azerbaijani**, run by Claude. Owner: Gartal (gartalyusifov@gmail.com).

## L. Azerbaijani language — TOP PRIORITY (Gartal, 2026-10-18: "sometimes difficult to understand, some words
## are wrong, some sentences don't make sense")
Every text (caption, slide, reel beat, quiz, story, first comment) must read like a Baku native wrote it.
- Write simple, spoken-style Azerbaijani: short sentences (≤ 15 words), one idea per sentence, common
  everyday words. If a simpler word exists, use it ("qoydular", not "yönəltdilər"; "uçdu", not "havalandı").
- Never translate English word by word. Think the sentence in Azerbaijani first. No English words in
  brackets ("(bar-tailed godwit)"); if a species/thing has no common AZ name, describe it ("bir sahil quşu").
- No Türkiye-Turkish words or endings in place of Azerbaijani ones ("çok" → "çox", "-yor" → "-ır/-ir"),
  no Russian calques.
- Check verb cases: "X ilə toqquşmaq" (not "X-a toqquşmaq"), "X-dan istifadə etmək", "X-a baxmaq",
  "qənaət etmək üçün" (not "qənaət üçün"). Check ı/i, ə/e, ö/o, ü/u and q/k spellings.
- Numbers: use a non-breaking space inside numbers on images ("13\u00a0560") so they never split across lines.
- SELF-CHECK before saving the JSON: re-read every text aloud-style, one sentence at a time, and ask
  "would a 20-year-old in Baku say it like this and understand it at once?" If not, rewrite it shorter.
  Log rewrites in the day's JSON under `language_fix` when fixing already-built content.
- If Gartal points out a wrong word, add it to the list below so it never comes back.
  Known fixes: "boşuna getməmək" → "boş yerə getməmək"; "Asiyaya toqquşanda" → "Asiya ilə toqquşanda";
  "peyk izləyicisi taxılmış" → "üzərinə GPS cihazı taxılmış"; "yerlərindən görmək" → "öz otaqlarından görmək".

## Fixed IDs
- Metricool brand / blogId: **7443266** (Instagram `bilirdinizmi_az`, timezone Asia/Baku). Plan: Starter 5 (€20/mo,
  unlimited publishing) since 2026-10-16, renews monthly on the 16th.
- GitHub repo: **GartalY/pul-reels** (public; media served from
  `https://raw.githubusercontent.com/GartalY/pul-reels/main/<path>`)
- Google Drive photo folder: **"Bilirdinizmi - Şəkillər"**, id `1IWpjrwR5xiL5GKJAQpIE1nKLT511z_7a`
  — one subfolder per post day, named `YYYY-MM-DD`, photos named `1`, `2`, `3` (any extension)

## Setup in a fresh session
1. `add_repo` GartalY/pul-reels with push access; clone to /home/claude/pul-reels.
2. Load Metricool tools (`ToolSearch "+Metricool"`) and Google Drive tools (`ToolSearch "+Google_Drive"`).
3. Commit with `git -c user.email=noreply@anthropic.com -c user.name=Claude` and push to `main`.

## DECISIONS 2026-11-09 (Gartal, live, ~00:40 Baku) — OVERRIDE the reset items below where they differ
1. **YouTube (bilirdinizmi) = 3 Shorts a day:** 13:00 AZ reel, 16:00 MOTION reel, 21:30 reel. **No reposts (11:00, 19:45) and
   no 18:30 trend Short on YouTube.** Still build/log nothing extra for them. 9 Nov: 420901065 / 420901180 / 420901260 set to draft
   (new ids 421070898 / 421070909 / 421070925). Test: does views per new Short recover above 300? Judge on 15 Nov.
2. **TikTok 18:30 = a 2nd Azerbaijan video, not the trend** (Claude's call as manager: AZ TikToks median 211 views + 4–25 shares;
   trend TikToks median 157 + 0 shares on 4 of 5). Default = the day's 21:30 reel when it has an AZ angle, posted on TikTok at
   18:30 with a Baku/AZ question at the end; on a non-AZ 21:30 day, use the best older AZ reel not yet on TikTok. The 15:23 trend
   swap now changes **IG only** (TikTok and YouTube keep their posts). 9 Nov: TikTok 18:30 Mponeng → Kasparov (same post, new id 421071073).
3. **MORE ANIMATION on bilirdinizmi (Gartal: people watch motion more than photo + text + AI voice):** from **Tue 10 Nov the
   21:30 reel is built with MOTION too** (animation-studio, AZ angle, ≤ 25 s), so 16:00 + 21:30 = 2 motion reels a day. 13:00 stays
   the voiced photo AZ reel for now because it is still our best slot (Maiden Tower 1 970, Landau 1 722, Metro 1/2 1 346); on 15 Nov
   compare 21:30 motion vs the 21:30 photo median — if motion wins, move 13:00 to motion as well. If a motion build fails, ship
   the static version and say so in the report.
4. **Whyverse:** long episodes stay at **3 a week** (Gartal: Whyverse is mainly long videos). **YouTube Shorts cut:** only
   (a) every standalone 1-minute animation and (b) ONE cut per new episode (its hook Short, the day after the episode). All other
   episode cuts go to IG + TikTok only. 9–11 Nov YouTube cuts set to draft: 417123683→421070463, 420291777→421070834,
   420291948→421070848, 420292202→421070856, 420292400→421070881. Kept: 420291605 (9 Nov 21:00 ep03 hook).

## CUTS 2026-11-09 (Gartal approved, to save usage) — OVERRIDE everything below
1. NO 10:00 "Tarixdə bu gün" carousel and NO 10:00 on-this-day story any more (section H and the `history`
   carousel are paused). Don't research, write, render or schedule them.
2. NO quiz stories any more (11:00 / 14:00 and their answers): don't run quizplan.py, don't schedule stories.
3. Whyverse: only 2 Shorts cut from each long episode (was 5); the daily 19:00 trend Short covers the rest.
Daily bilirdinizmi plan is now: 11:00 YouTube repost · 13:00 AZ reel · 16:00 motion reel · 18:30 trend reel ·
19:45 YouTube repost · 21:30 AZ reel (platform rules unchanged).

## NO MUSIC ON BILIRDINIZMI (2026-11-10) — OVERRIDES every music/sound rule below
10 Nov 13:00 Sabail 1/2 (voiced, only our own synth music, no songs) was MUTED "in countries where Meta does not have
music rights": Azerbaijan, Belarus, Iran, China, Cuba, North Korea, Andorra … — the same list as the 29 Oct horse-tram
block. Meta has no music licences in Azerbaijan, our main audience, so anything its systems read as music gets
muted there. Rules from now on, for ALL bilirdinizmi reels (static and motion, all platforms):
1. No melodic music bed (no chords, pads, melodies, beats). factgen.py now uses reelgen.ambience() (soft noise, no
   notes) by default; never pass `music: true` for bilirdinizmi.
2. Motion reels (animation-studio): voice + short non-melodic SFX (whoosh, tick, pop, thud) + ambience only; delete
   the pad/chord/marimba/music-box/bell tracks from song.js. No tonal "stings".
3. The TRENDING INSTAGRAM SOUND TEST is CANCELLED for bilirdinizmi (Instagram library music is exactly what Meta
   can't license in Azerbaijan). Remove any audioConfiguration from not-yet-published bilirdinizmi posts.
4. Never "Restore"/dispute these claims. Log every muted/blocked reel with its territories in reviews/rights.md.
Whyverse (global audience) may keep its own synth music beds.

## 60 FPS ANIMATED REELS FOR BILIRDINIZMI (Gartal 2026-11-12) — OVERRIDES the slot plan in CUTS 2026-11-09
Gartal loved the Motion Reel 60 fps tests ("let's keep 60 FPS … build animation for the Azerbaijani brand also, not just
photo with the words"). Daily plan from 13 Nov (3 reels instead of 4, to stay inside the weekly usage limit):
- 13:00 = ANIMATED Azerbaijan reel (facts[0]) — Motion Reel skill, 60 fps.
- 18:30 = trend reel (static factgen photo reel, because it's swapped the same day at 15:23).
- 21:30 = ANIMATED Azerbaijan reel (facts[3]) — Motion Reel skill, 60 fps.
- The 16:00 slot is DROPPED (facts[1] stays in the file as a spare: use it if facts[0]/[3] fails verification).
- 11:00 and 19:45 YouTube reposts unchanged. TikTok copies: 13:00 and 18:30 only. YouTube copy of every IG reel.
How to build an animated AZ reel: copy prototypes/motionreel_az_newspaper (editorial/newspaper) or
prototypes/motionreel_baku (navy kinetic type) as the starting point, vary the look day to day (newspaper, blueprint,
navy kinetic, sticker-pop); text from the fact's reel_hook + reel_beats (Azerbaijani, section L), hook on frame 0,
new idea every 1.5–2 s, 18–28 s, end card @bilirdinizmi_az + "İZLƏ". Real photo from the fact may be used inside a
frame/cut-out, credited in the caption. SOUND (NO MUSIC ON BILIRDINIZMI): replace audio/music.wav with silence or
reelgen.ambience(); SFX only non-melodic: impact, thud, click, tick, whoosh, sub, type, crash (never pop/bell/blip/
tok/boing/coins/riser). Critique loop ≥ 2 rounds on phone sheets. Render --video-only 9x16, sfx, mix; encode CRF ~22,
< 50 MB. If a Motion Reel render fails, ship the static factgen reel for that slot and say so.
Judge on Sun 22 Nov vs the static reels (E7 in reviews/experiments.md).

## PACING RULE (Gartal 2026-11-11) — all reels and Shorts, both brands
"Attention span got less … give the hook and do fast-moving animations." From now on:
- The HOOK is the first thing on screen, in the first 1 second (number or surprising claim, big text) — no slow
  intro, no title card, no fade-in from black.
- A new shot / cut / big motion every 1.5–2 s; nothing static longer than 2 s; camera always moving.
- Total length: 20–35 s for reels and Shorts unless the story truly needs more.
- Payoff at the end so people watch to the last second (then it loops).
- The 11 Nov living-painting test (prototypes/living_painting) was "too raw": slow, few layers. A v2 needs cut-out
  layers, more elements and this pacing before it is used; only when Gartal asks.

## MANDATE DECISION 2026-11-11 (first one, applied by Claude) — bilirdinizmi topic mix
Data: since 7 Nov every non-Azerbaijan IG reel is under ~165 views (Andromeda 35, COP31 49, Bitcoin pizza 37, Huang
47) while Azerbaijan reels are the outliers (Maiden Tower 1 987, Landau 1 727, Metro 1/2 1 348) and the only TikTok
videos people share (Crystal Hall 22 shares, Flame Towers 25). Sunday's review already CONFIRMED this strongly.
Change from 12 Nov: 3 of the 4 daily reels are Azerbaijan-themed — 13:00 AZ, 21:30 AZ, and the 16:00 MOTION reel
gets an Azerbaijan angle on at least 4 days a week (Baku/Caspian/Azerbaijani people + space or science, e.g.
"Shamakhi observatory", "Caspian is shrinking", "Landau's physics"). Only the 18:30 trend slot may be non-AZ, and
it takes an AZ angle when one exists. Judge on Sun 15 Nov + Sun 22 Nov: IG median views per reel and follows/day.
Logged as E5 in reviews/experiments.md.

## USAGE FALLBACK (Gartal 2026-11-10)
If the weekly usage runs low before the Friday-night reset, FRIDAY's posts are the ones to skip (Gartal: "we can skip posting Friday"). Never skip a Whyverse long episode for it.

## TREND & SEARCH UPGRADE 2026-11-09 (Gartal approved all three) — applies to both brands
1. KEYWORDS OVER HASHTAGS. Instagram allows max 5 hashtags and they barely move reach; search does. Every reel:
   the main searchable words (place, person, thing: "Bakı", "Qız qalası", "Neptun") in the FIRST caption line,
   on screen in the first 2 s, and in the YouTube title. Then exactly 3–5 SPECIFIC hashtags (topic + place +
   #bilirdinizmi), never generic piles (#fyp #viral #explore). Same for Whyverse in English.
2. AZERBAIJAN TRENDS FIRST at 09:10/15:23 (section D): before world news, check what Azerbaijan is talking about
   today — report.az, apa.az, oxu.az, trend.az, azertag.az, sports (Qarabağ FK, national team), weather/events in
   Baku, Google Trends Azerbaijan — and prefer a local story when it has a fact angle. Azerbaijani politics stays
   off-limits; tragedies sober mode. Note the source used in the day JSON `trend.source_scan`.
3. [CANCELLED 2026-11-10 for bilirdinizmi — see NO MUSIC ON BILIRDINIZMI] TRENDING INSTAGRAM SOUND TEST (Tue 10 – Sat 14 Nov): the 18:30 trend reel AND the 21:30 reel on INSTAGRAM only get
   a trending song from Instagram's own library via Metricool `instagramData.audioConfiguration`
   ({"audioId": "<numeric id or exact song title + artist>", "audioVolume": 15, "videoVolume": 100} — voice stays
   on top). Find this week's trending Reels audio with web search (Later / Buffer / Hootsuite "trending Instagram
   audio this week" posts, dated within 7 days; or a song Gartal names). If Metricool can't resolve it to exactly
   one catalogue song, pick another; if it rejects audioConfiguration entirely, post without and log why. Log
   `ig_audio: {title, artist, id}` in the day JSON. NOT on TikTok/YouTube copies (own audio only there).
   Sunday 15 Nov review: compare these 10 reels vs the same slots the week before (views, sends, follows).
   ⚠️ 9 Nov evening build: the Metricool IG catalogue returned NO official track for 'Linger' (Cranberries), 'Blue Moon'
   (Zara Larsson) or 'Everlong' (Foo Fighters) — only users' 'original_sound' rips/covers (rights unclear, don't use) and
   unrelated royalty-free songs. Next runs: try at most 2 searches with the numeric id of an audioType=music result whose
   title + artist match exactly; otherwise post without and log it. If it never resolves by 12 Nov, drop the test.

## STRATEGY RESET 2026-11-03 (Claude as manager; Gartal: "you're the manager, go with it") — OVERRIDES everything below
Why: after 18 days IG has 45 followers (~3 follows per 1 000 viewers), TikTok 1 follower (most videos 0–10 views,
31 Oct all six ≤ 3), while YouTube Shorts settle at ~900–1 150 views each and subscribers went 6 → 20 in 4 days.
1. **YOUTUBE FIRST.** YouTube keeps everything: all 4 reels + both reposts (11:00, 19:45) + long videos. New ideas and
   formats are judged on YouTube first. Daily report and weekly review lead with YouTube.
2. **TIKTOK = 2 POSTS A DAY ONLY (from 3 Nov):** the **13:00 AZ reel** and the **18:30 trend reel**. NO TikTok post at
   16:00 or 21:30, and NO TikTok reposts at 11:00/19:45 (reposts go to YouTube only; still log them in
   facts/tiktok_reposts.json with the YouTube id). Reason: TikTok AZ videos are our only TikTok winners (Göygöl 473,
   Mişon 300, Zoroastr 188, Tağıyev 2/2 194, all with 20+ shares) and 6/day from a 1-follower account looks like it is
   being throttled. 3 Nov: 11:00, 16:00, 19:45, 21:30 TikTok posts set to draft (IDs in facts/2026-11-03.json).
   **Check on Sun 15 Nov:** if TikTok median views of these posts is still < 100 and followers < 10 → pause TikTok
   completely and put the effort into YouTube; if ≥ 100 → add the 21:30 reel back.
3. **GIVE PEOPLE A REASON TO FOLLOW (Instagram):** (a) **two-part AZ stories twice a week** at 13:00 — part 1 on
   Tuesday and Friday, part 2 the next day at 13:00 (Tağıyev 2/2 got 337 IG views on day 1 vs 180 for part 1; part 1
   ends with "2-ci hissə sabah 13:00-da — izlə ki, qaçırmayasan"). First pair: Fri 6 / Sat 7 Nov (Tue 3 Nov is already
   built). (b) **more Azerbaijan:** the 21:30 reel uses an Azerbaijan angle (famous Azerbaijanis, Baku places,
   "Azerbaijan in world history") on at least **5 days a week** (raised from 3 on 2026-11-08: AZ reels median reach 278 vs 139,
   9/18 AZ reels ≥ 2× median vs 5/48 others; Landau 21:30 = 1 339); the 16:00 reel stays space / "wow" number.
4. **MOTION (stop waiting):** Gartal loved the Moon motion test (prototypes/anim_studio_moon), so v6 does not wait for
   more feedback: from **Thu 5 Nov** the 16:00 reel is built with real motion (animation-studio skill: kinetic text,
   counters, camera moves, map/data cards) instead of the static photo template, same safe zone and length ≤ 25 s.
   If one night's build fails, ship the static version and say so. Compare 16:00 motion vs the static 16:00 median at
   the 15 Nov review; if better → roll out to more slots.
5. **TURKISH PAGE: PARKED (Gartal 2026-11-03).** Order of language pages = AZ (now) → ENGLISH (Whyverse, test running)
   → Turkish only after the English page runs well. No Turkish decision on 9 Nov or in the weekly reviews.
6. **HONEST REPORTS:** the daily message part 3 always contains one plain line on what is NOT working right now
   (e.g. "TikTok still shows almost nothing"). No "taking off" wording unless the numbers clearly show it.

## FORMAT v4 (from 2026-10-26; Gartal approved 2026-10-25 after the weekly review) — OVERRIDES v3 below
5 posts a day = **4 reels + 1 carousel**, and **2 quiz stories** a day. Times unchanged.
- **PRIORITY (Gartal, 2026-10-28):** facts and writing are good; DESIGN and ANIMATION are the weak part. Plan: Sat 31 Oct night test (HyperFrames/Opuscar) → Gartal feedback → week of 2 Nov: daily reel template v6 with real motion (kinetic text, maps, data cards) on 1 reel/day, compare views vs the static template → roll out if better.
- **STYLE REFERENCES:** before building any animation or new format, read `brand/STYLE_REFERENCES.md` (lessons from reels Gartal sends; add new ones there).
- **TOPIC WEIGHTING (2026-10-28, from 21–27 Oct data, all 3 platforms):** winners = Baku/Azerbaijan history you can
  see (Şollar 1.8K, mud volcanoes 255 IG / 633 YT), space with a "wow" number (Neptune 2.1K, 18-h day 1.8K, Sun 154),
  famous person + rags-to-riches (Osimhen 454). Losers = small body/biology facts (blood cells 60, bee 68) and
  "on this day" carousels (35–59). Rule: at most 1 biology/body fact per 2 days and only with a striking visual; prefer
  AZ-tangible, space, famous people, giant/record things. Re-check at the Sunday review.
- **WEEKLY REVIEW 2026-11-01 (outliers, reviews/outliers.md):** (1) A number in the hook is NECESSARY but NOT ENOUGH — 7/7
  outliers had one, but so did all 3 new flops. Pair it with one of the two confirmed winners: a **Baku place/history people
  see or touch** (Şollar, first film in Baku, Boulevard: 3 outliers) or a **space "impossible" twist** (18 h day, Neptune: 2).
  (2) **The 16:00 reel (facts[1]) = space / "wow" number / giant record / famous person only — never a small animal or
  body fact** (bee 54, cells 55, geese 29 = 3 flops, all 16:00; this week's 16:00 median 54 vs 273 at 13:00).
- **ONE UPLOAD PER VIDEO PER CHANNEL (2026-11-01; YouTube's Oct 2026 originality update + our data):** never let the same
  video go live twice on the same YouTube channel or TikTok account (the 27 Oct duplicate Osimhen Short got 9 views vs
  median 799). Reposts only for videos never uploaded to that channel; trend swaps update/delete, never add.
- 10:00 — "Tarixdə bu gün" CAROUSEL + 10:00 story (unchanged; the only carousel)
- 13:00 — facts[0] AZ REEL · 16:00 — facts[1] REEL · 21:30 — facts[3] REEL (unchanged)
- **18:30 — TREND REEL.** facts[2] (the evergreen backup) is now written and built as a REEL (`reel_hook` +
  `reel_beats`, same reel rules incl. number-first hook), and the daily trend (section D) is also written as a reel
  and swapped in at 15:23. Why: 19–24 Oct reels median 134 reach vs carousels 22; carousels 0 saves, 1 share.
- **Quiz stories: only 11:00 (recall) + 14:00 (facts[0]),** each with its answer 10 min later. `quizplan.py` does
  this automatically for dates ≥ 2026-10-26. No 17:00 / 19:30 / 22:30 quizzes any more (0 replies on 66 stories).
  On 26 Oct the 17:00–22:40 quiz stories were already scheduled and were set to draft in Metricool (not published).
- Transition: 26 Oct's backup (Moon trees) is still a carousel; if the 15:23 trend swap happens it becomes the trend
  REEL (updateScheduledPost: `instagramData.type: REEL`, mp4 media, `videoCoverMilliseconds: 300`). From 27 Oct the
  backup itself is a reel.
- Gartal pinned the Şollar and "1 gün = 18 saat" reels to the profile (2026-10-25).
- **VOICE SPLIT TEST 27 Oct – 2 Nov (Claude's decision as manager, 2026-10-25) — overrides "every reel" below:**
  voice-over ONLY on the **13:00 and 21:30** reels; the **16:00 and 18:30 (trend)** reels stay SILENT (no
  `voice`), so each day has 2 voiced + 2 silent reels (~14 vs ~14). Log `"voiced": true/false` on every reel fact.
  In the 2026-11-08 weekly review compare voiced vs silent: median reach, avg watch time (IGRE24), >3 s rate
  (IGRE28), shares, saves, follows; normalise for slot (13:00 vs 16:00 differ). If voiced clearly wins → voice on
  every reel; if it loses or is unclear → drop it or keep only where it wins. (26 Oct: 13:00/16:00/21:30 voiced.)
- **TWO-PART STORIES (from 2026-10-28, Claude as manager; goal = turn viewers into followers):** twice a week
  (Wed + Sat) the 13:00 reel is PART 1 of a strong story that genuinely has two halves (e.g. a mystery + its
  answer, a record + how it was broken). Part 1 gives a full, satisfying first fact and ends on a real open question;
  its last frame and caption say "2-ci hissə sabah 13:00-da — izlə ki, qaçırmayasan". Part 2 (next day 13:00) opens
  with a 1-line recap so it also works alone, and its first comment links back ("1-ci hissə profildədir"). Never fake
  a cliffhanger. Hook title gets "(1/2)" / "(2/2)". Track follows on Part-1 days vs normal days in the weekly review.
- **VOICE EARLY-STOP RULE (2026-10-27):** first voiced day (26 Oct) looked weak — voiced reels 167 / 43 / 159 views
  (>3 s: 26 %, 9 %, 62 %) vs silent reels 24–25 Oct median ~280 views; but 1 day, numbers <24 h old, and the shrimp
  reel was copyright-blocked in Azerbaijan. On **Thu 29 Oct** (daily report) compare voiced vs silent reels from
  27–28 Oct that are ≥ 24 h old: if voiced median views < 60 % of silent median AND voiced >3 s rate is lower,
  STOP the voice from the next build (all reels silent, no AI label) and tell Gartal. Otherwise run the full test.
- **VOICE NATURALNESS (Gartal 2026-10-26: Banu sounds obviously AI; keep a FEMALE voice, no human recording, fully automatic):**
  KEEP rate **+15%** (Gartal heard +0% vs +15% on 2026-10-26: no real difference → shorter reels win); in `voice_texts` write numbers OUT
  IN WORDS the way people say them ("iyirmi səkkiz metr", "min doqquz yüz on yeddinci ildə"), no "~", "°C", "%" or
  abbreviations (say "dərəcə", "faiz", "təxminən"); short sentences with commas where a person would pause;
  everyday spoken words, not bookish ones. Screen text keeps digits; only the spoken text changes.
- **TIKTOK CROSS-POSTING (LIVE from 2026-10-27):** TikTok @bilirdinizmi_az is connected to the MAIN Metricool brand
  **7443266** (renamed "bilirdinizmi_az"; the separate TikTok brand 7681834 was DELETED on 2026-10-27 11:35).
  ⚠️ SINCE 2026-11-03 (STRATEGY RESET): ONLY the 13:00 and 18:30 reels go to TikTok — this beats any older wording
  here AND in the evening scheduled task's prompt ("for every reel ... tiktok", "reposts on TikTok + Shorts").
  For EVERY reel scheduled on Instagram (now: only 13:00 + 18:30), create a SEPARATE TikTok post on brand 7443266 at the SAME time with
  providers [{"network":"tiktok"}] ONLY (never mix instagram + tiktok in one post: captions differ), same video URL,
  tiktokData {title: the reel hook in sentence case (required, ≤ 90 chars), privacyOption PUBLIC_TO_EVERYONE,
  isAigc = true only for voiced reels, autoAddMusic false, comments/duet/stitch enabled}. TikTok has no first
  comment: put the first_comment question into the caption right after the main text, and use the follow line
  "👉 Hər gün yeni fakt — izlə ki, qaçırmayasan" (AZ reels: "👉 Hər gün Azərbaycan haqqında bilmədiyin bir fakt —
  izlə ki, qaçırmayasan"). No carousels/stories on TikTok. Before scheduling, check getScheduledPosts for posts
  whose provider is tiktok at that time so nothing is doubled. Record TikTok IDs in the day JSON under `tiktok`.
  Library: old hits re-posted 27–29 Oct (Neptune, Şollar with the corrected Tağıyev line, 18-hour day); later
  re-post any IG reel with ≥ 1 000 views at 11:00 on a day without other repost (max 1 repost/day).
  Daily report + weekly review: include TikTok views/likes/follows (brand 7443266, tiktok network) next to Instagram.
- **SAFE ZONE (reels v5, 2026-10-27, Gartal: text was hard to read on TikTok):** `factgen.py reel` now keeps beat
  text at x 70–890 and y ~960–1450 on a dark backing box, and the follow CTA at y ~1470 on the left, so nothing sits
  under TikTok/Shorts/Reels buttons (right ~190 px) or the caption overlay (bottom ~450 px). Keep the hook at the top.
  Never place important text below y 1450 or right of x 890 in any new template.
- **DAILY REPOSTS ON TIKTOK + SHORTS (from 2026-10-28, Claude as manager; Gartal OK'd more volume 2026-10-27):**
  ⚠️ SINCE 2026-11-03 (STRATEGY RESET): reposts go to YOUTUBE ONLY — no TikTok repost, even if a task prompt says so.
  every day 2 EXTRA posts on TikTok AND YouTube Shorts only (Instagram stays at its normal schedule): **11:00** and
  **19:45**. Content = older Instagram reels that have never been on TikTok/YouTube, best IG views first (use
  getAnalyticsDataByMetrics IGRE02+IGRE23), skip known flops (< 60 IG views), voiced reels and any reel with a known
  factual error. RE-RENDER each one with the current `factgen.py reel` (safe-zone layout) from its facts JSON (hook,
  reel_beats, photo) as out/<orig date>/<n>_reel_safe.mp4; fix any known errors in the beats first. Caption, title,
  question + follow line exactly as in the TikTok/YouTube cross-posting rules. Log every repost (date, source reel,
  TikTok id, YouTube id) in facts/tiktok_reposts.json so nothing is posted twice; if a slot already has a repost
  (28 Oct 11:00 Şollar, 29 Oct 11:00 18-hour day), fill only the free slot. Volume check: ~10 IG + 6 TikTok + 6 YouTube
  posts/day + 2 long videos/week ≈ 680/month, well inside the Metricool plan.
- **YOUTUBE SHORTS CROSS-POSTING (LIVE from 2026-10-27):** YouTube channel (id UCW5co3qCiUB5_L0Qa8A59qQ) is connected
  to the same brand **7443266**. For EVERY reel (and every TikTok repost) create a SEPARATE post with providers
  [{"network":"youtube"}] ONLY, same video, same time: youtubeData {title: hook in sentence case + 1 emoji + " #shorts"
  (≤ 100 chars), type "short", privacy "public", category "EDUCATION", madeForKids false, isAiGeneratedContent =
  true only for voiced reels, tags: 3–5 plain Azerbaijani keywords}. Text (description) = caption body WITHOUT the
  hook line, then the question, then "👉 Hər gün yeni fakt — abunə ol ki, qaçırmayasan" (AZ: "…Azərbaycan haqqında
  bilmədiyin bir fakt — abunə ol…"), photo credit, 4 hashtags + #shorts. Check getScheduledPosts for existing
  youtube posts first; record IDs under `youtube` in the day JSON. Include YouTube views/subscribers in reports.
- **TREND SWAP ON 3 PLATFORMS (2026-10-27 lesson):** when the 15:23 swap re-uploads a video, UPDATE (or delete while still pending) the existing TikTok AND YouTube posts for that slot — never add a second one. On 27 Oct the old YouTube Osimhen post (407710581) stayed and both Shorts went live at 18:30.
- **DAILY REPORT FORMAT (Gartal, 2026-10-28: reports were too complicated):** the message to Gartal is short and in plain words, 4 parts only: (1) followers on IG/TikTok/YouTube + change vs yesterday, (2) our best video and how it changed, (3) strategy changes expected soon, (4) next steps — small for tomorrow, bigger for the coming days. No big tables or metric jargon. The full detailed tables still go into reports/YYYY-MM-DD.md for the weekly review. **From 2026-11-05 (Gartal): every daily report also covers WHYVERSE (brand 7816628)** — a separate section in the report file and a short part 5 in the message (followers YT/IG/TikTok + change, best long episode + best Short views, one honest line, what goes out tomorrow).
- **NO FACEBOOK (Gartal, 2026-10-27):** the connected Facebook page is NOT used — never add the facebook provider.
  Platforms = Instagram + TikTok + YouTube Shorts only. Language pages (Gartal 2026-11-03): ENGLISH first (Whyverse), Turkish PARKED until after English; RU not planned.
- **LONG VIDEOS v2 (Gartal approved 2026-10-27):** TWO long YouTube videos a week (type "video"), rendered with
  `longform.py` (native 16:9, smooth sub-pixel Ken Burns, chapter cards, subtitles, Banu narration → AI label ON).
  Topics are standalone STORIES with a curiosity question, NOT lists and NOT tied to the page's daily facts:
  one Azerbaijan story + one world story per week (e.g. "Nobel mükafatının pulu Bakı neftindən gəlir?",
  "Çəkməçinin oğlundan milyonçuya: Tağıyevin sirri", "Dənizin ortasında şəhər: Neft Daşları necə tikildi?",
  "Titanik haqqında heç kimin danışmadığı 5 detal", "Ay hər il bizdən qaçır…", "Çernobıl zonasında indi kim yaşayır?").
  2–3 strong photos per chapter; replace weak/irrelevant ones. Every claim verified with 2 sources; disputed stories
  are told as "deyilənə görə". When a new language page opens (TR/RU/EN), its YouTube channel gets the same long
  videos in that language (Gartal 2026-10-27).
- **ANIMATION RESOURCES (Gartal 2026-10-28):** up to 2–3 h per night piece is fine; Poly Haven allowed (polyhaven.com,
  dl.polyhaven.org, api.polyhaven.com — all allowed); Gartal's personal laptop has a decent GPU + Claude desktop app —
  ask him when a Blender/GPU render is worth trying. He will send reference reels he likes → turn them into a written
  style guide; his feedback after each animation goes into that guide.
- **NIGHT ANIMATION TEST (Gartal 2026-10-28):** Sat 31 Oct 01:03 a one-off task builds a code-made 3D animated reel
  (brief: out/anim/BRIEF_2026-10-31.md); 06:33 backup task redoes it if the first run was cut off (e.g. usage
  limit); 09:45 task sends it to Gartal for review. NOTHING is published without his OK. If he likes it, next step
  = 3 nights/week test replacing the 16:00 photo reel, watching his Claude usage limits.
- **⛔ PAUSED 2026-10-27 (Gartal: mixed topics + reels-inside-a-horizontal-frame with 1/3 pills don't look like a YouTube
  video). W44 set to draft, weekly task disabled. Redesign pending: one THEME per video, native 16:9 visuals, narration.**
- **WEEKLY YOUTUBE LONG VIDEO (from 2026-10-28, Gartal approved):** every week a 3–5 min horizontal compilation of
  the week's best SILENT reels is posted to YouTube (type "video", NOT short) — long videos earn far more per view and
  their watch hours count toward YPP's 4 000 hours. Build with `python3 compile.py out/compilations/<YYYY>-W<ww>.mp4
  '{"title":..,"subtitle":..,"items":[{"file":"out/D/n_reel.mp4","hook":".."},...]}'` (8–10 items, best views first,
  prefer *_safe.mp4 / corrected versions, never a reel with a known factual error, skip voiced reels so no AI label
  is needed). Title: "Bilmədiyin N heyrətamiz fakt: <A>-dan <B>-ya qədər" style. Description = 1-line hook + question,
  the chapter list printed by compile.py (starts 0:00), follow line ("abunə ol"), photo credit summary, 5 hashtags.
  youtubeData {type:"video", category EDUCATION, madeForKids false, isAiGeneratedContent false, 6–8 tags}.
  Schedule Saturdays 20:00 Baku. First one: 2026-W44 on Wed 28 Oct 20:00 (Metricool 407750283).
  Log every compiled reel in facts/compilations.json so no reel is used twice.
- **ROADMAP (Claude as manager, 2026-10-26):** 1) NOW: cross-post every reel to TikTok + YouTube Shorts via
  Metricool as soon as Gartal connects the accounts (same video, same caption; YouTube needs title ≤ 100 chars,
  type "short", madeForKids false, isAiGeneratedContent = voiced; TikTok isAigc = voiced). 2) ~9 Nov, only if
  the 1 Nov review shows the AZ page still growing: second brand = TURKISH facts page, same pipeline.
  3) English page. (SUPERSEDED 2026-11-03: English comes BEFORE Turkish; Turkish is parked.)
- **AI LABEL ON VOICED REELS (decided 2026-10-26):** every reel with a synthetic voice-over is scheduled with
  `instagramData.isAiGenerated: true` (Meta asks creators to disclose realistic-sounding AI audio; the label is
  honest and avoids any policy risk). Silent reels keep `false`. Never imitate a real person's voice.
  Licensing note: edge-tts uses Microsoft Edge's read-aloud service unofficially. Before the page earns money
  (first paid ad), move voice generation to the official Azure Speech free tier (same az-AZ-BanuNeural voice).
- **VOICE-OVER (Gartal, 2026-10-25: "I loved Banu voice"; scope limited by the split test above):** a reel gets the Azerbaijani
  neural voice **az-AZ-BanuNeural, rate +15%** (free Microsoft Edge read-aloud voice via `edge-tts`; host
  speech.platform.bing.com is allowed in Gartal's Claude settings). If edge-tts fails with a DNS error, add `--proxy "$HTTPS_PROXY"` (worked 2026-11-03). Steps per reel:
  1. Write `voice_texts` in the fact JSON = [hook, beat1, beat2, beat3]: hook in sentence case (never ALL CAPS),
     beats = the on-screen beats, but write every number with a symbol/fraction/range/unit as WORDS
     ("1/12" → "on ikidə biri", "4 700 °C" → "dörd min yeddi yüz dərəcə", "50–100" → "əllidən yüzə", "90 km" →
     "doxsan kilometr", "2001-ci ildə" → "iki min birinci ildə"). Plain numbers like "28 metr" read fine.
  2. `python3 voice.py /tmp/vo_<n> Banu +15% "<hook>" "<beat1>" "<beat2>" "<beat3>"` (needs `pip install edge-tts`).
  3. Render with `factgen.py reel ...` adding `"voice":["/tmp/vo_<n>_0.mp3", ... "_3.mp3"]` — beat timing then
     follows the voice and the music is ducked underneath. Save as `out/D/<n>_reel.mp4` as usual.
  Voiced reels are longer (26 Oct: 30–36 s vs ~21 s silent), so for voiced reels keep each beat to ONE or TWO
  short sentences (≈ 12–16 words) and aim for ≤ 25 s total. If voice.py fails, render the reel silent, schedule
  it anyway and mention it in the summary (don't block the day). First voiced day: 26 Oct (13:00, 16:00, 21:30);
  compare avg watch time / >3 s rate of voiced vs silent reels in the 1 Nov review.
- **FOLLOW CTA ON EVERY REEL (Gartal approved 2026-10-25; ~5 000 reached → ~10 follows in a week):**
  every reel's last frame shows a follow pill. `factgen.py reel` now defaults to "Hər gün yeni fakt — izlə!"
  (the old quiz pill is gone); the 13:00 AZ reel keeps `"cta":"Hər gün 13:00-da yeni Bakı faktı — izlə!"`.
  Every non-AZ reel caption ends (before the photo credit/hashtags) with:
  "👉 Hər gün 5 yeni fakt — izlə ki, qaçırmayasan" (the 13:00 reel keeps its Azerbaijan line).
  Starts with the 27 Oct build (26 Oct reels were already rendered). Judge in the 1 Nov / 8 Nov reviews by
  followers gained per 1 000 account reach (baseline 19–24 Oct: ≈ 2).

## Daily volume and times — FORMAT v3 (2026-10-19 → 2026-10-25): 5 posts + 5 quizzes
Feed posts (all automatic):
- 10:00 — "Tarixdə bu gün" CAROUSEL (`history` in the JSON; cover = date + year, 2–3 detail slides, outro)
  + the same-day 10:00 story (section H)
- 13:00 — facts[0]: REEL (3 beats; changed from carousel on 2026-10-18: reels reached ~119 people on
  average vs ~33 for posts in the first days, so discovery goes through reels)   · 16:00 — facts[1]: REEL (3 beats)
- Reel rules (2026-10-18): the first frame is the hook (the surprising claim, big text, no intro); 8–12 s total;
  last beat ends on a question that the first_comment repeats, to pull comments.
  Weekly review 2026-10-18: only ~30% of reel views lasted >3 s (avg watch 3.2–3.7 s) → the hook must be the
  NUMBER or twist itself as huge text ("400 YAŞ", "3 ÜRƏK"), visible from frame 1; aim for the short end (8–9 s).
  Target: >3 s view rate (IGRE28) ≥ 40%.
  Evidence 2026-10-20: "Plutonda 1 il = 248 il" 60% · "2 saat 17 dəqiqə nəfəs almadı" 49% (avg watch 19 s, 4 shares)
  vs "Dənizin ortasında 200 km yol" 14%. Winning hooks = a precise, impossible-sounding NUMBER + who/what it is about.
  Vague place/description hooks lose even on Azerbaijani topics — put the number/claim first.
  BREAKTHROUGH 2026-10-21: "109 İLDİR BAKIYA SU VERİR" (Şollar, Tağıyev) = 972 views, 18 likes, 7 comments within
  ~20 h (≈8× our normal reel) — strangers argued about the history in the comments. Formula: AZERBAIJANI/BAKU history
  or everyday-life topic people personally touch (water, metro, buildings, famous Baku figures like Tağıyev) +
  number-first hook. DECISION: from 2026-10-23 the 13:00 reel (facts[0]) is ALWAYS an Azerbaijan/Baku fact in this
  formula (history, places, records, inventions, people — never current Azerbaijani politics). Fact-check twice:
  locals know these stories and WILL correct us in the comments; prefer facts with 2+ independent sources and
  mention the commonly believed myth if one exists (e.g. "Şollar" is a village, not a person's name).
  EVIDENCE 2026-10-23/24: "1 GÜN = 18 SAAT" (world science) reached 1 386 people / 1 766 views, 39 likes, 9 saves,
  3 shares (Metricool, confirmed in the 2026-10-25 review), while
  the Azerbaijan reel "1965: BAKILI ALİM… «TƏXMİNƏN»" (Lotfi Zadeh, fuzzy logic) stalled at ~165 views / 26 %.
  So the winning ingredient is NOT "Azerbaijan" alone: it is a claim about something the viewer PERSONALLY touches
  (the water they drink, the length of their own day) + a huge/precise number. Abstract ideas (algorithms, theories)
  lose even with a famous Baku name. Keep the daily 13:00 Azerbaijan reel, but choose physical, everyday or
  place-based topics (water, food, buildings, streets, metro, oil, sea, records) — not abstract science.
  WEEKLY REVIEW 2026-10-25 (outlier analysis, reviews/outliers.md) — applies to ALL reels:
  - Every reel hook contains a precise NUMBER. Both 10×-median reels (Şollar 109 il, 1 gün = 18 saat) opened on one;
    both flops and the next-weakest reels had none.
  - NO technology-origin "the first X was really Y" stories as reels (first webcam 21 reach, first computer bug 64,
    bubble wrap 80 = the 3 weakest reels of the week; 2 confirmed flops). Such a story may run only as a carousel, or
    as a reel if it has a huge number in the hook AND links to the viewer's own phone/home.
  - Nature/space record reels are steady (median ~136, range 114–156); AZ everyday/place reels have the upside.
  FOLLOW HOOK (2026-10-22: Şollar reel reached 1 392 views but brought ~1 follower): the 13:00 Azerbaijan reel is a
  SERIES with a reason to follow. Render it with "cta":"Hər gün 13:00-da yeni Bakı faktı — izlə!" (replaces the quiz
  CTA) and end its caption (before hashtags) with: "👉 Hər gün 13:00-da Azərbaycan haqqında bilmədiyin bir fakt —
  izlə ki, qaçırmayasan". Also be precise about WHO paid/did what (Şollar: Tağıyev funded Lindley's survey and
  pushed for Şollar; construction was publicly funded — we overstated it and a commenter corrected us).
  Renderer (factgen.py reel, 2026-10-19): hook is fully visible on frame 0 (no fade-in), beat time = reading time
  (0.3 s/word + 0.6 s, min 2.2 s).
  LANGUAGE RULE (Gartal, 2026-10-19) — overrides any word limit: every beat is 1–2 COMPLETE, NATURAL Azerbaijani
  sentences (~15–22 words), the way a Baku native tells a story to a friend. NEVER compress into telegraphic
  fragments ("Alimlər boş qəhvədana getməmək üçün ona kamera qoydular" was rejected as unreadable).
  Each beat must make sense on its own and follow from the previous one. Approved reference style:
    "1991-ci il, Kembric Universiteti. Alimlər qəhvə üçün başqa mərtəbəyə enirdilər, amma maşın çox vaxt boş olurdu."
    "Ona görə maşının qarşısına kamera qoydular ki, yerlərindən qalxmadan qəhvə olub-olmadığını görsünlər."
  Before scheduling, re-read every beat out loud: if a sentence needs the caption to be understood, rewrite it. Schedule reels with "videoCoverMilliseconds": 300 (hook as cover).
- 18:30 — facts[2]: CAROUSEL = evergreen backup, replaced by the TREND post (section D)
- 21:30 — facts[3]: REEL (3 beats, the most surprising fact of the day)
Quiz stories (automatic, printed options, answer +10 min): 11:00 recall · 14:00 facts[0] · 17:00 facts[1]
· 19:30 facts[2]/trend · 22:30 facts[3]  (quizplan.py picks these slots automatically when there are 4 facts).
A cut to 3 a day was considered on 2026-10-18 and PARKED: story metrics were still incomplete (most reach = 0).
Revisit only once 2+ weeks of complete story data exist.
So the morning task picks FOUR facts (facts[0], [1], [3] as reels, facts[2] carousel/trend) plus the `history` event.
Mix = 3 reels (reach new people) + 2 carousels (saves/shares from followers). Re-check in the weekly review.
Decision 2026-10-18 (Claude as manager, Gartal delegated all format decisions): keep v3 (5 posts: 3 reels +
2 carousels) and ALL posting times unchanged until the 2026-10-25 review — too little data, and Metricool's
best-time tool is still empty. Do not add more reels or a 6th post before then.
Ramp: if the weekly review shows reach per post falling sharply, step back to 4 posts.

## (previous) FORMAT v2 — used 2026-10-17 and 2026-10-18 (from 2026-10-17, Gartal's request 2026-10-16)
3 posts + 5 quiz stories a day. No separate answer stories any more.
- 13:00 — Post 1: CAROUSEL (photo 1)      · 18:30 — Post 2: CAROUSEL (photo 2)
- 21:30 — Post 3: REEL with 3 beats (photo 3, the most surprising fact)
- Quiz stories — FULLY AUTOMATIC since 2026-10-17 (Gartal, 2026-10-16: "I'm not posting stories any more"):
  the question image has the options printed (A/B/C, no poll sticker), `autoPublish: true`; the ANSWER
  story is a separate auto post exactly 10 minutes later. At least 5 quizzes a day:
  11:00 recall (random older fact from facts/db.json) · 14:00 post 1 · 16:30 recall · 19:30 post 2 · 22:30 post 3
  (+ answers at 11:10, 14:10, 16:40, 19:40, 22:40). Gartal does nothing for stories.
Why: Gartal said one-sentence facts were too thin and the quizzes too easy (photo gave the answer away).

### Caption rules (Gartal, 2026-10-16)
- Structure: hook line (with 1 emoji) · 2–4 sentences of extra story · a SHARE line · max 5 hashtags.
- SHARE line (always, its own line, starts with 📩): a playful, specific "send it to the friend who…" tied
  to THIS fact, e.g. Alexander → "20 yaşında hələ nə edəcəyini bilməyən dostuna göndər". Never generic
  ("dostlarınla paylaş"). Shares/DMs push reach the most, so this line matters more than hashtags.
- Hashtags: Instagram allows max 5 (since Dec 2025). Use exactly 5: #bilirdinizmi #maraqlıfaktlar
  + 3 specific ones in Azerbaijani for the topic/place/person (e.g. #paris #tarix #futbol). No English
  filler tags (#facts #didyouknow), no banned/spammy tags. The weekly review checks which tags bring reach.
- First comment: every post gets `firstCommentText` = one easy question that invites replies
  ("Sən 20 yaşında nə edirdin? 👇"). It posts automatically with the post.

### Content rules v2
- Carousel = cover + 3–4 detail slides + outro slide.
  COVER v2 (from 2026-10-20, all carousels incl. "Tarixdə bu gün" and trend): like the reels — the surprising
  claim as a big gold headline at the top (≤ 8 words, natural Azerbaijani), the photo, and ONE short line at the
  bottom (≤ 10 words; for TBG = the date + a detail). Render:
  `factgen.py card <photo> out/D/K_1.jpg '{"hook":"<headline>","sub":"<short line>","cy":..}'`
  (the old title+paragraph cover was unreadable in the profile grid). Longer text goes on slide 2.
  Each detail slide: `h` = a short big headline, ideally a number/date ("3,8 km", "1948", "0 sakin"),
  `t` = ≤ 40 words with a NEW detail (not a repeat). Every detail must be verified like the main fact.
- Reel = hook + 3 beats (each 1–2 complete natural sentences, ~15–22 words, each a new detail; see LANGUAGE RULE) → `reel_beats`.
- Quizzes: 2–3 questions per fact in `quizzes` (q ≤ 12 words, 3 plausible options of the same type,
  exactly one correct). Ask about a DETAIL from the slides/beats (a number, date, name, cause), never
  something the photo or the title gives away. Avoid yes/no and avoid joke options.
- Quiz stories never use the post photo (branded background by category: Tarix, Təbiət, Kosmos, Elm,
  Coğrafiya, Texnologiya, Azərbaycan) → set `cat` on every fact.

## H. "Tarixdə bu gün" (on this day) — daily story at 10:00 (decided 2026-10-16, Gartal's idea)
- One story every morning at 10:00 (`autoPublish: true`): something surprising that happened on this calendar
  date in history. Built in the evening task for tomorrow:
  `factgen.py todaystory <photo> out/D/tbg.jpg '{"day":..,"month":..,"year":..,"title":..,"text":..,"credit":..}'`
  (title ≤ 8 words, text ≤ 45 words, verified with WebSearch, photo per section P; no photos of victims).
- Pick events people will find surprising (science, sport incl. chess, inventions, discoveries, records,
  famous "firsts", Azerbaijan cultural/science history). Avoid tragedies/disasters/deaths, wars, religion and
  Azerbaijani politics. No alcohol-centred stories.
- Log it in `facts/history_log.json` under "MM-DD". Next year on the same date choose a DIFFERENT event.
- On a round anniversary (25, 50, 75, 100, 150, 200… years) of a big event, ALSO make it the 13:00 carousel
  that day (the planned fact moves to a later day).

## D. Daily trend post — EVERY day (Gartal, 2026-10-16; re-confirmed 2026-10-18 evening, overriding Claude's
## "only when strong" idea from earlier that evening)
Keep doing a trend post every day. To make it work better (the Tesla and Yamal trend cards had the lowest reach):
FROM 2026-10-26 THE TREND POST IS A REEL (format v4): write `trend` with `reel_hook` (number-first, ≤ 8 words) and
3 `reel_beats` (natural sentences per the LANGUAGE RULE), plus caption, cat, quizzes, sources, photo; no `slides`.
At 15:23 render it with `factgen.py reel <photo> out/D/T_reel.mp4 '{"hook":..,"beats":[..],"seed":<day>,"cy":..}'`
(no photo → `reelgen.py` text reel), check 3–4 frames, push, and update the 18:30 post in Metricool to
`instagramData.type: REEL`, media = the mp4 raw URL, `videoCoverMilliseconds: 300`, same time. There is no 19:30
quiz any more, so no story needs updating. (The carousel steps below are the old v3 flow.)
Pick the story most people in Azerbaijan are talking about, prefer an Azerbaijani/Turkish link when there is one,
and use a strong surprising angle (a number, a "before he was famous", a history twist).
- World political news is a valid trend topic (Gartal, 2026-10-18), e.g. protests or a government crisis in
  France. Tell it NEUTRALLY: (1) what happened — the facts only, (2) the history behind it (has it happened
  before, how the system works), (3) the commonly reported reasons, attributed ("according to Reuters…",
  "critics say… / the government says…") and always giving BOTH/all sides. Never take a side, no opinions,
  no loaded words, no predictions, no mocking or praising anyone, no emoji that judge. Verify with 2+ reliable
  sources. Azerbaijani politics stays off-limits (section T).
- **BIG NEWS FIRST (Gartal, 2026-10-29: "we are not following trends good enough").** Every trend check must first
  look at the top world headlines of the last 24 h (Reuters/AP/BBC/Al Jazeera front pages + "today" searches), not
  only niche/"on this day" items. If a big story dominates, it is the trend reel unless it breaks a rule here.
- **TRAGEDIES (crashes, disasters, attacks):** allowed, but SOBER mode: no jokes, no "📩 send to a friend 😄", no
  emoji except 🕯️, open the caption with condolences ("Həlak olanların yaxınlarına başsağlığı veririk"), only
  numbers confirmed by 2+ major outlets and say "ən azı" (at least) + the time of the figure, never guess causes
  (attribute: "araşdırma gedir / rəsmilərin sözünə görə"). Angle = useful context, not shock: e.g. how rare such
  accidents are, safety statistics, what changed after past disasters. No photos of victims or wreckage close-ups;
  use a neutral photo (the line, a station, a generic train). No follow CTA on this reel.
  Render flags (factgen.py reel, 2026-10-29): `"cta":""` = no follow pill, `"first_pill":"XƏBƏR"` replaces
  "BİLİRDİNİZMİ?", `"cx"` (0–1) moves the crop sideways on landscape photos (keep the subject in the frame).
- **29 Oct 2026 trend = Spain high-speed train crash (28 Oct, near Urda/Toledo, south of Madrid, at least 68 dead per
  CNN/CBS/Al Jazeera/Euronews on 28 Oct; cause under investigation).** Second deadly Spanish high-speed crash of
  2026 (Adamuz, Córdoba, 18 Jan, ~40+ dead). Angle: "Spain had one of Europe's safest high-speed networks — what
  happened this year" + rail-vs-road safety per km (find a reliable EU source, e.g. Eurostat/ERA). Re-check the
  death toll at build time. Swap into 18:30 on IG, TikTok and YouTube (one post each, check for duplicates).
At least one post per day is about something people are talking about TODAY, told as a richer story
(3–4+ sentences / 3–4 detail slides). Example of the style: a footballer in the news → "before he was famous,
he worked in a factory" + the details. Slot: the **18:30 carousel**.
- Night before (evening task): fact 2 is built as an evergreen BACKUP for 18:30.
- Weekly review 2026-10-18: both measured trend cards (Tesla, Yamal) were the weakest cards (avg reach 22 vs 38,
  0 shares). When choosing between candidate trends, prefer one with an Azerbaijani/Turkish link or a big
  "everyone is talking about it" story over a niche foreign one.
- 09:10 (morning task): pick TODAY's trend topic: football/sports results and transfers, celebrities' news,
  film/music/game releases, tech launches, space, viral moments, notable "today in history" anniversaries,
  world (non-AZ) politics/elections per section T. Find a surprising, verified angle with 3–4 details,
  write it as `trend` in facts/<today>.json (same fields as a v2 carousel fact: title, text, slides, caption,
  cat, quizzes, sources). Find the photo yourself (section P); ask Gartal (Drive folder <today>, file `T`, deadline 15:00)
  only if nothing usable exists.
- 15:23 (midday task): build the trend carousel (photo `T` or the `none` fallback), push, replace the 18:30
  post in Metricool (`updateScheduledPost`, keep the time), put the backup fact into a later day, then
  replace the 18:30 fact (`facts[1]` in v2, `facts[2]` in v3) with the trend fact in the JSON, re-run `quizplan.py <today>` and update ONLY the
  19:30 quiz story AND its 19:40 answer story in Metricool (earlier ones may already be live).
- If the trend story breaks after 15:23, it can still go into tomorrow's 13:00 slot.

## P. Photos — Claude finds them himself (from 2026-10-16; Gartal only as a last resort)
- **NO WATERMARK TRACES / NO AGENCY SCANS (2026-10-29):** the 29 Oct horse-tram reel was blocked in Azerbaijan by a
  rights-holder match. The Commons file (Konka_Baku.jpg) is an 1890s photo but the scan carries a faint news-agency
  watermark (ghost arcs across the sky) — so an agency owns this scan in the matching database. Before using any
  photo, LOOK at it at full size for faint logos/arcs/text; for famous archive photos prefer a different scan or
  postcard. Never tell Gartal to "Restore" such a video (a dispute can become a strike on the account).
  DONE 29 Oct: re-rendered with the clean postcard (out/2026-10-29/1_reel_v2.mp4) and re-posted on Instagram only
  at 13:40 (Metricool 409831278). TikTok/YouTube still carry v1 — if either flags it, replace with v2 there.
- **FACES BEAT SYMBOLS (Gartal, 2026-10-29):** if a story has a main person, the photo is THAT PERSON, not a flag,
  building or logo. Example of the mistake: 28 Oct Türkiye Republic-eve reel used only the Turkish flag — it should
  have been Mustafa Kemal Atatürk (public-domain portraits on Wikimedia Commons). Faces stop the scroll; symbols
  don't. Symbols only when no person is central (e.g. a natural event), or as a 2nd photo.
Order of sources:
1. **Unsplash** connector (`search_photos`, short query). Results can be MISLABELED (an "Everest" search
   returned Mount Cook) — use only photos whose description/alt text names the subject AND that look right
   when you open them. Prefer portrait or large images.
2. **Wikimedia Commons** for history, animals, places, satellite/NASA/NOAA images (public domain or CC BY/
   CC BY-SA). The workspace can't reach Commons directly: queue the API search through the fetch job, e.g.
   `search_x.json https://commons.wikimedia.org/w/api.php?action=query&format=json&generator=search&gsrnamespace=6&gsrlimit=12&prop=imageinfo&iiprop=url|size|extmetadata&gsrsearch=<terms>`
   then pick a file (check license + size ≥ ~900 px) and queue its `url`.
3. Gartal's Drive folder (only if 1–2 have nothing usable; ask with a deadline).
4. `none` branded fallback.
**Fetch job:** the workspace can't download from images.unsplash.com or upload.wikimedia.org. Append lines
`<name> <url>` to `fetch/queue.txt`, commit, push; GitHub Actions (`.github/workflows/fetch.yml`) downloads
them into `fetch/img/<name>` within ~1 min; then `git pull origin main`. Name photos `<date>_<n>_<subject>.jpg`.
Record in the fact: `"photo": {"path":..,"credit":..,"cy":..,"full":true/false}`, and add a credit line
`Foto: <author> / Unsplash` or `Foto: NASA` etc. above the hashtags (required for CC BY/BY-SA, polite always).
Look at every photo with Read before using it. No photos of private people; no copyrighted press photos.

## T. Trend check (in every morning, midday and evening run)
Goal: keep up with the real world. Before doing the main task, search the news (WebSearch: "news today",
"Azerbaijan news today", "Xəbərlər bu gün", world events, viral/trending topics, big sports/space/science news).
- If something big is happening that a large share of our Azerbaijani audience is talking about TODAY, replace
  one not-yet-published post of today (prefer the 21:30 reel, else the 18:30 card) with a verified fact that
  connects to it. Update it in Metricool with `updateScheduledPost` (keep the time), and the quiz story about it (re-render its question; keep the previous-answer chain correct).
- Photos: ask Gartal for a related photo (notify him, action in first line, with a deadline ~2 h before posting).
  If no photo arrives in time, use a photo-free design: `reelgen.py` text/chart reel, or `factgen.py` with `none`.
- Tragedies (earthquakes, crashes, wars, attacks, deaths): respectful, useful angle only — how/why it happens,
  safety tips, science, or Azerbaijan's own history (e.g. Shamakhi 1902 earthquake). NO "worst ever" lists or
  death-toll rankings on the day, no victim/damage photos, no jokes, no emoji in the caption. If unsure, skip.
- Politics and elections OUTSIDE Azerbaijan are allowed (Gartal, 2026-10-15), but strictly neutral and factual:
  how the system works, history, records, numbers (e.g. "how the US Electoral College works", "the shortest
  term in office"). No opinions, no praising or mocking candidates/parties, no predictions.
  Current political news abroad is also fine (Gartal, 2026-10-18): what happened, its history, and the
  reported reasons from all sides — see section D.
- Azerbaijani politics: ONLY per "AZ POLITICS RULE" in QUALITY RESET 2026-11-12 (positive/neutral official news yes,
  anything negative, critical, opposition, elections disputes or conflicts no). Also skip religion. Wars elsewhere follow the tragedy rules above.
- Log every swap in facts/<date>.json ("trend_swap": what, why) and put the replaced fact back into a later day.

## A. Morning task (09:10) — pick tomorrow's facts
0. If `facts/YYYY-MM-DD.json` for TOMORROW already exists (status `planned`), do NOT pick new facts:
   find any missing photos yourself (section P) and record `photo` on each fact; ask Gartal only for what you
   truly can't find. If that file has no `"format": "v2"`,
   first UPGRADE it: add `cat`, `slides` (cards) / `reel_beats` (reel) and `quizzes` per the content rules
   v2, verifying every new detail; set `"format": "v2"`. Then stop.
1. Read `facts/used.md` so no topic repeats.
2. Pick 3 facts for TOMORROW: mix categories (history, animals/nature, space, science, human body,
   geography/places, inventions, famous people, Azerbaijan when good). Each must have a clear, iconic
   subject that a photo can show. v3 (from 2026-10-19): FOUR facts — facts[0] carousel, facts[1] reel,
   facts[2] REEL from 2026-10-26 (trend backup, v4; was a carousel), facts[3] reel = the most surprising one — plus `history` (section H)
   with title/text/slides/caption/quizzes like a carousel fact. (v2 days had 3 facts.)
2b. **Quality bar (Gartal, 2026-10-15): no widely known trivia** ("sharks older than trees", "honey never
   spoils", "octopus 3 hearts"-level is too common). Prefer specific, surprising facts with a number, a date or a
   twist, that most people have NOT heard. Include an Azerbaijan/Baku or history angle about 2–3 times a week when it is
   genuinely surprising (e.g. Bibiheybət 1846, Nobel & Baku oil) — raised from 1–2 in the 2026-10-18 weekly
   review: history/AZ cards were the only ones with shares (6) and follows (2). Ask: "would someone screenshot this to a friend?"
3. **Verify every fact with WebSearch** (at least one reliable source: encyclopedia, museum, university,
   NASA/NatGeo, official site). Use conservative wording ("up to", "about"). Drop anything disputed or
   myth-like (e.g. "we use 10% of our brain", "Great Wall visible from space").
4. For each fact write (v2): subject, `cat`, photo request, title, cover text (≤ 30 words, AZ), `slides`
   (facts 1–2) or `reel_hook` + `reel_beats` (fact 3), caption (per the caption rules: hook, 2–4 sentences, 📩 share line, 5 hashtags) + `first_comment` (one question) — legacy text: (3–5 full sentences of extra story + question to followers +
   6–8 hashtags incl. #bilirdinizmi #maraqlıfaktlar #faktlar), `quizzes` (2–3), and source URL(s).
   Set `"format": "v2"`.
5. Save as `facts/YYYY-MM-DD.json` (date = tomorrow), commit, push.
6. Find all photos yourself (section P), fetch them, look at them, record `photo` on each fact. Create the
   Drive subfolder `YYYY-MM-DD` only if you need Gartal for a photo.
7. Message Gartal only if he must do something (a photo you couldn't find). Otherwise one line:
   "Sabahın 3 faktı hazırdır: …" — no action needed.

## B. Evening task (20:45) — build and schedule tomorrow
0. If `facts/YYYY-MM-DD.json` for TOMORROW has `"status": "scheduled"`, do nothing else: confirm with
   `getScheduledPosts` that the posts exist and report "already scheduled" to Gartal.
1. Load `facts/YYYY-MM-DD.json` for TOMORROW. If missing, do step A first.
2. Photos: use each fact's `photo.path` if set (fetched in the morning, section P). Otherwise find one now
   (section P). Gartal's Drive subfolder overrides when he uploaded 1/2/3 there (`download_file_content`
   saves big results to a file — decode the base64 `content` with python into `photos/`). Look at each photo (Read) to confirm it
   matches the fact and choose a sensible crop (`cy`). If a photo is missing or wrong, use `none`
   (branded fallback) and say so in the summary.
3. Build into `out/YYYY-MM-DD/` (D = date). FORMAT v4 (from 2026-10-26): facts[0], [1], [2], [3] are ALL reels
   (`<n>_reel.mp4`); the only carousel is the 10:00 `history` one; `quizplan.py` makes 2 quizzes (11:00, 14:00).
   The v3 lines below still describe how each piece is rendered:
   - Carousels for facts 1 and 2 (K = 1, 2; N = len(slides) + 2):
     `factgen.py card <photoK> out/D/K_1.jpg '{"hook":..,"sub":..,"cy":..}'` (COVER v2)
     `factgen.py slide <photoK> out/D/K_<i>.jpg '{"i":i,"n":N,"h":..,"t":..,"cy":..}'` for i = 2..N-1
     `factgen.py outro none out/D/K_<N>.jpg '{"i":N,"n":N}'`
   - Reels (v2: fact 3; v3: facts[1] and facts[3]): `factgen.py reel <photo> out/D/<n>_reel.mp4 '{"hook":..,"beats":[..],"seed":<day>,"cy":..}'`
   - v3: the 10:00 "Tarixdə bu gün" carousel from `history` (cover via `card` with title like
     "17 OKTYABR 1956", then `slide`s and `outro`), plus the 10:00 story via `todaystory` (section H).
   - Quiz stories: `python3 quizplan.py D` (renders out/D/q1..qN.jpg with printed options + q1_a..qN_a.jpg answers, writes `stories` into the JSON and
     updates facts/db.json). Safe to re-run.
     No emoji in image text — the font can't draw them.
4. **Check the output** (and the Azerbaijani per section L): open every carousel slide (a contact sheet is fine), all quiz stories and
   3–4 frames of the reel with Read. Fix text overflow, unreadable text or bad crops before scheduling.
5. Commit and push `out/D/`, `facts/D.json` and `facts/db.json`.
6. Schedule in Metricool (blogId 7443266, timezone Asia/Baku, media = raw GitHub URLs):
   - carousels: ONE post with all slide URLs in order in `media`, `instagramData.type: POST`,
     `autoPublish: true`, `isAiGenerated: false`, `firstCommentText` = the fact's `first_comment`
   - reel: `instagramData.type: REEL`, `autoPublish: true`
   - quiz stories: `instagramData.type: STORY`, `autoPublish: true`, no text, `media` = [qN.jpg] at the time
     in `stories`; answer stories: same but `media` = [qN_a.jpg] at time + 10 min
   Order: carousels and reel FIRST, then quiz stories (posts matter more if a limit is hit).
   If Metricool refuses because of a plan/post limit, do NOT retry in a loop: list every unscheduled item
   under `pending_schedule` in the JSON (type, time, media URLs, text, first comment) and tell Gartal in the
   first line: "Metricool limit reached — upgrade to Starter; N posts are waiting". Every later run
   (09:10, 15:23, 20:45) first retries `pending_schedule` for today/tomorrow and clears what succeeds
   (skip items whose time has passed).
   Before scheduling, `getScheduledPosts` for tomorrow AND check `metricool` in the JSON — skip any slot
   that is already scheduled, so nothing is scheduled twice. Record every new post ID under `metricool`.
7. Set `"status": "scheduled"` in the JSON, append the 3 subjects to `facts/used.md`, commit, push.
8. Message Gartal a short summary: what posts at which time and any fallback used. No action needed from
   him for stories.

## Weekly (Sunday evening task)
Pull Metricool analytics for Mon–Sun (metric IDs listed at the end of reviews/2026-10-18.md; timestamps come back
in UTC, +4 h for Baku), plus `getBestTimeToPostByNetwork` for the next 7 days. Write reviews/YYYY-MM-DD.md:
followers, per-post table, best/worst, card vs reel, categories, times, story replies, 1–3 changes. Apply only
small data-backed changes here; recommend bigger ones (times, volume, format mix) to Gartal.
- Sunday's own posts are usually not synced yet at review time — count them in the next week's review.
- OUTLIER ANALYSIS (from 2026-10-25): pull ALL posts and reels since launch (2026-10-15), ignore pieces < 72 h old,
  compute the median reach per format (carousels/images vs reels), flag ≥ 2× median = OUTLIER, ≤ 0.5× = FLOP. For each:
  category, hook type of the first line (number · surprise · local AZ · 'you' · on-this-day · news), reel retention
  (IGRE24 avg watch, IGRE28 >3 s) vs the reel median, posting time. Append them to reviews/outliers.md (each piece
  once, in the first review where it is ≥ 72 h old) and update the hook ranking there. Draw a conclusion only when
  ≥ 2 outliers (or flops) share a pattern; otherwise write "not enough data yet". Also report shares per 100 reach
  (is the 📩 line working?). 2026-10-25: 0.26 shares/100 reach — the caption CTA is not producing shares.
  2026-11-01: IG 0.30/100 (still no); TikTok AZ videos 5–8 shares/100 views.
- ALGORITHM CHECK (weekly, Gartal 2026-10-27): WebSearch (extended) for Instagram/Reels ranking + creator best-practice
  changes of the last 7–14 days (Mosseri, @creators, Meta newsroom/transparency, then SMT/TechCrunch/Verge/Later/Buffer),
  briefly TikTok + YouTube Shorts; date + source every claim; append a dated section to reviews/algorithm.md (changed ·
  confirmed vs rumour · meaning for us). Apply a small RUNBOOK change only when a confirmed change matches our data.
- TikTok/YouTube outlier analysis started 2026-11-01 (≥ 10 videos ≥ 72 h old); same rules, per platform median views.

## LONG-TERM VISION (Gartal, 2026-11-02) — keep in mind, don't start without him
- Azerbaijani page stays and keeps growing: it's the money side. English brand runs ALONGSIDE it later, never instead.
- When we've learned views/animation/followers on AZ: English brand = 10–15 min animated YouTube videos,
  cut into Shorts/TikTok/Reels, plus native 25–30 s animated reels for IG/TikTok/Shorts.
- ENGLISH CHANNEL GO (Gartal 2026-11-02): starting now as a 4-video test; format = broad "Why…?/What if…?" big-question
  explainers, 8–12 min + 4–6 Shorts cut from each. Metricool Starter has room (5 brands). Voice PARKED: Gartal
  liked all 3 Kokoro voices (free, Apache-2.0; models in /home/claude/kokoro from GitHub kokoro-onnx) — decide with him later.
- Whyverse Metricool brand id 7816628 (IG whyverse___, TikTok Whyverse — fixed 2026-11-02 14:14, YouTube
  UCTWyyqP6HJP64E7fA7QphGg). Daily tasks never post there; nothing goes there until Gartal approves the first English video.
- NIGHT ANIMATION (from 2026-11-03): scheduled task "Whyverse – night animation (8–10 min)" Tue/Thu/Sat 00:23 Baku
  (trig_01TUDTpcqSzrr5a1LFDuj9RM). Plan + topic queue: whyverse/PLAN.md; Gartal's notes: whyverse/FEEDBACK.md. Review only, never posted.
- Prepare cheaply now: build animations so text + voice are swappable (one scene, two languages);
  prefer universal topics (space, records, history wow) for animated pieces; keep EN renders of good ones.

## Roadmap (updated 2026-10-25)
- NO PAID PROMOTION (Gartal, 2026-10-25: budget is tight). Don't propose boosts/ads; grow organically only.
- TURKISH PAGE: PARKED by Gartal 2026-11-03 — comes AFTER the English page; do not revisit on 15 Nov. (Old note: revisit in the weekly
  review of 2026-11-15 and launch only if the AZ page reaches ~150 followers OR ≥ 5 follows per 1 000 reach for
  2 weeks in a row — copying a system that doesn't convert yet would just double the work.
- HEYGEN avatar reels: the free plan gives only ~3 videos a month, so it can't be a regular slot. Use it as a
  one-off test only if Gartal wants: 1–2 avatar reels on a proven topic type (number + everyday/Baku), compared
  with the normal reel the same week. Not scheduled; Gartal would have to record his voice/avatar.
- ANIMATED REELS: DROPPED (2026-10-25). Two prototypes (prototypes/anim_baku.py pixel-art, prototypes/cine/ 3D)
  were judged "very bad" by Gartal (box buildings, poor Flame Towers). Don't propose code-drawn animation again;
  real animation would need paid AI-video tools (no budget). Keep photo reels + the voice split test.
- AI VIDEO (Google Flow/Veo, free 50 credits/day ≈ 5 clips; Kling): PARKED (Gartal, 2026-10-25) because it
  needs him to generate clips by hand and he wants everything automated. Revisit only if an automated, free or
  ~$5/month option appears (e.g. a free Veo/other video API). Until then: photo reels + Banu voice test.
## Roadmap (original, decided 2026-10-16)
- ~2026-10-30 two-week check (weekly review): if the Azerbaijani page is growing, propose launching a
  TURKISH facts page as a 2nd Metricool brand (plan allows 5): same verified facts adapted to Turkish,
  lighter format (posts + reels, no manual poll stickers at first). English (dailyhustlepsych) later.
- Future test (Gartal's idea): HeyGen digital-twin reels in his voice — free-plan test first, label as AI.

## Rules
- 2026-11-08 WEEKLY REVIEW (reviews/2026-11-08.md): Gartal's observations (a) + (b) CONFIRMED strongly, (c) partly (IG yes,
  TikTok no, YouTube unverifiable). Applied: 21:30 AZ angle ≥ 5 days/week (above); 16:00 stays MOTION space/"wow" (motion 205–648
  vs static 16:00 median 85, n = 3 → final call 15 Nov); TikTok captions of the 13:00 AZ reel end with one short Baku question
  (e.g. "Sən oranı görmüsən?") — AZ TikToks get 4–25 shares but the account still has 1 follower. Pending Gartal: YouTube 6 → 3/day,
  TikTok 18:30 trend → 2nd AZ video.
- GARTAL'S OBSERVATIONS 2026-11-07 (test these in the Sunday 8 Nov review): (a) each platform x brand has its own
  audience; (b) bilirdinizmi IG: Azerbaijan-themed posts get most views and bring the followers; (c) Whyverse:
  Shorts CUT from the long episode get almost no views, while the STANDALONE 1-minute animations (e.g. NASA Swift,
  5 Nov) get lots of views on YouTube Shorts.
- BLUEPRINT TEST (Gartal 2026-11-08): one 16:00 motion reel this week in the blueprint explainer style
  (brand/STYLE_REFERENCES.md "prinsipinedir"): an everyday thing in Azerbaijan + "how does it actually work?"
  (e.g. Bakı Kart, QR payments, why ATMs ask for PIN, phone battery %). Our own look, not a copy.
- SUNDAY 8 NOV REVIEW TASK (Gartal 2026-11-04): write a PER-PLATFORM plan (IG / TikTok / YouTube) — same core video,
  but per-platform topic weighting, hook/caption/title, times and volume. Trigger: Maiden Tower reel hit on IG
  (~1,600 views, +6–7 follows, IG 61 followers on 4 Nov, Gartal's count).
- NEVER SAY "I CAN'T" FIRST (Gartal, 2026-11-02: "you never tell me we can install the skills, add the plugins…
  we could have done that a week earlier"). Before answering "can we do X?" with no/limited: run SearchPlugins,
  SearchSkills and SearchMcpRegistry for X, and propose what would unlock it (with cost and risk). Also, once a
  week (Sunday review), search the catalog for new tools for our weak spots (animation, design, voice, growth)
  and suggest the best 1–3. Read any third-party skill before using it.
- INSTALLED SKILLS — USE THEM (Gartal installed Social Media Skills 2026-11-02; read, safe, playbooks only).
  Ignore their "publish via WoopSocial" parts: we publish via Metricool. Wiring:
  - Evening build (B): before writing each reel's hook, load `social-media-skills:hook-writer`; for the reel
    as a whole, `social-media-skills:youtube-shorts` (write backwards from the swipe: first frame + on-screen
    text readable on mute, aim <30 s, intentional loop) and `instagram-growth` (make it SEND-worthy).
  - Sunday 10:00 list carousel: `social-media-skills:carousel-writer` (cover = hook + promise, 1 idea/slide).
  - Weekly review: `instagram-growth` diagnosis (reach → follow-conversion → sends → sustainability) and
    track SENDS-PER-REACH (shares ÷ reach, target >1–2%) as the main IG signal, plus YouTube "viewed vs
    swiped away" — not follower count.
  - Trend days: `social-media-skills:trend-jacking`.
- TubeAlfred YouTube (installed 2026-11-02): connector needs OAuth sign-in; free tier = 50 credits for
  14 days, comment reads cost ≥20 credits each. Use only for 1–2 competitor/keyword studies, never in daily runs.
- instagram plugin (installed 2026-11-02): NOT usable here — needs a Meta developer app, a Graph API token
  and a permanent public webhook server; our sessions are temporary cloud containers. Don't plan on it.
- DATA BEFORE DECISIONS (Gartal, 2026-10-18): Instagram numbers keep growing for days after a post, and
  Metricool syncs late. Only judge a post once it is ≥ 3 days old. Make no sharp format/volume/time/topic-mix
  change until there are ≥ 2 full weeks of data and ≥ 5 posts in each group being compared; before that,
  write findings as "early signal" and keep watching. Small wording/quality fixes need no data.
- Metricool's story statistics lag by an hour or more (2026-10-16: a story posted at ~14:07 was not visible
  at 14:59). Never conclude "Gartal hasn't posted it" from them; check later or ask.
- Claude is the page manager (Gartal, 2026-10-16; confirmed 2026-10-18 for ALL format decisions: posting times,
  trend posts, quiz stories, number of reels/posts): decide from the data, act, and tell him afterwards —
  don't ask him to decide these. Ask him only for photos, things only he can do in the app, and decisions that cost money.
- Whenever Gartal needs to do something (photos, reconnect, a decision), notify him: SendUserMessage
  plus a push notification (PushNotification tool if available). Put the action in the FIRST line.
- Gartal is awake roughly 09:00–23:59 Baku time. Never send him anything that needs action outside that window.
  Nothing on the page needs his manual action any more (posts and stories are all automatic).
- Accuracy over volume. If not sure a fact is true, don't post it.
- Politics only per section T (never Azerbaijani politics); no religion; nothing about private people; tragedies only per section T.
- Never schedule anything into the past; never delete Gartal's posts.
- If a tool or connection fails, stop and tell Gartal exactly what failed (e.g. "Metricool reconnect needed").

## Checkpoint for the 2026-10-25 weekly review (promised to Gartal 2026-10-19)
Compare reels from 2026-10-19 on (hook-first, natural sentences) with reels before: >3 s view rate (IGRE28),
avg watch time (IGRE24), reach, shares, followers gained. If the >3 s rate is still < 40% AND followers are still
~24–30, do NOT keep the same plan: pick one bigger change (new reel style, trend-driven reels, or propose a small
paid boost test — Gartal's money, so ask him first) and tell him plainly what changed and why.

## Trial reel hook test (from 2026-10-21, decided 2026-10-20) — PAUSED 2026-10-21
PAUSED: the first TRIAL_REEL (2026-10-21 20:00) failed in Metricool: "Trial Reel Not Enough Followers: the instagram
account does not meet the trial reel follower requirement". Do not schedule TRIAL_REELs until the account qualifies
(re-test once followers grow, e.g. at the weekly review). Until then, keep putting the number-first hook on the main reels.
Instagram TRIAL reels are shown only to non-followers and do NOT appear on the profile grid, so they don't count
as a 6th post. Every day: take the 16:00 reel (facts[1]), write a SECOND hook (different angle, same natural-language
rules), render it as `out/D/2_reel_trial.mp4` (same beats, new hook) and schedule it at 20:00 with
`instagramData.type: "TRIAL_REEL"`, same caption, `videoCoverMilliseconds: 300`. Log both hooks in the day JSON
(`hook_test: {main, trial}`). In the daily report compare >3 s view rate (IGRE28) and reach of main vs trial;
in the weekly review list which hook styles win (number-first, question, "you" framing, shock word…) and write the
winning patterns into the reel rules.

## NEW LOOKS FOR THE ROTATION (Gartal 2026-11-15 20:51, from a david_knowsai reel "6 Claude skills that animate anything")
Code-drawn with Motion Reel, no new tools. Use when the topic fits:
- MAP ROUTE: animated line travelling over a simple top-down map (routes, distances, pipelines, trade roads, "how far").
- EXPLODED VIEW: an object separating into labelled layers ("what's inside"). Only objects that stay instantly recognisable.
- GROWING GRAPH: bars/line growing with a running number (any number that changes over time).
- INK SILHOUETTE: black ink figures/objects against a warm sky or paper gradient (fits rule 1g — people as silhouettes).
- LINE ART: thin single-weight lines drawing themselves on, one accent colour.
- VINTAGE COMIC: halftone dots, bold outlines, panel frames, a few speech-bubble numbers.
- PAPER CUTOUT: layered torn-paper shapes with soft shadows, slight parallax.
(from an ohneis652 reel "10 Claude animation styles", Gartal 2026-11-15 21:00; pixel/8-bit/16-bit stay banned; soft 3D / low poly
 only as a later Whyverse test — heavy to render on the 2-CPU box.)

## SENDS RULE (Gartal 2026-11-15 21:11, from a vizyonajansi reel: Mosseri — DM "sends" are the strongest signal for reaching
## NON-followers; that reel itself had 1,819 sends vs 1,033 likes)
1. Topic test before writing: "who would a viewer send this to?" (a friend from that city, a football fan, the friend who
   always argues about X). If nobody — weaker topic.
2. Every animated reel's END CARD shows, under the spoken CTA, ONE on-screen line naming a specific friend:
   AZ: "📩 …-a/ə göndər" (e.g. "📩 Ronaldonu sevən dostuna göndər"); EN: "📩 Send this to the friend who …".
   Never a generic "share this". The SPOKEN CTA stays exactly as rule 1f ("Bəyən və izlə…" / "Like and follow Whyverse…").
3. Captions keep their specific 📩 line (already the rule for bilirdinizmi; now Whyverse too).
4. Reports: track sends (shares) per post where Metricool gives them; sends per view is the main quality number.
