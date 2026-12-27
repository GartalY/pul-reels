# Outliers and flops — running log (@bilirdinizmi_az)

Rule (from 2026-10-25): each weekly review pulls ALL posts and reels since launch (2026-10-15), ignores pieces
< 72 h old, computes the median reach separately for carousels/images and for reels, and flags
OUTLIER = reach ≥ 2× its format median, FLOP = reach ≤ 0.5× its format median.
A piece is logged once, in the first review where it is ≥ 72 h old. Times are Baku time.
Hook types: number · surprise · local AZ · 'you' · on-this-day · news (combinations allowed).
Conclusions only when ≥ 2 outliers (or flops) share a pattern; otherwise "not enough data yet".

## Review 2026-10-25 (data synced to 24 Oct 21:32; eligible = posted before 22 Oct 21:15)
Medians: carousels/images **30** reach (n = 15) · reels **129.5** reach (n = 14), avg watch 3.7 s, >3 s rate 28.3 %.

| Piece | Format | Posted | Cat | Hook (first line) | Hook type | Reach | × median | Avg watch | >3 s | Verdict |
|---|---|---|---|---|---|---|---|---|---|---|
| Şollar water pipeline | reel | 21 Oct 13:04 | Azərbaycan | "Bakı 109 ildir bu kəmərdən su alır" | number + local AZ (personally touched: tap water) | 1 414 | 10.9× | 11.1 s (3.0× med.) | 57.8 % | OUTLIER |
| First computer "bug" | reel | 22 Oct 16:03 | Texnologiya | "İlk kompüter «baqı» əsl böcək idi" | surprise (tech origin, no number) | 64 | 0.49× | 3.0 s | 21.7 % | FLOP |
| First webcam = coffee pot | reel | 19 Oct 16:03 | Texnologiya | "Dünyanın ilk veb-kamerası... qəhvədana baxırdı" | surprise (tech origin, no number) | 21 | 0.16× | 6.0 s | 25.0 % | FLOP |

No carousel outliers or flops (range 0.57×–1.67×).

Watch list for the 2026-11-01 review (too young today, already far from the median):
- "1 gün = 18 saat" reel, 23 Oct 16:04 — 1 386 reach (10.7×), 17.5 s avg watch, 55 % >3 s — number + 'you' (your own day). Likely OUTLIER.
- "Ən çox saat qurşağı olan ölkə… Fransadır" reel, 24 Oct 16:03 — 53 reach (0.41×), 23 % — surprise, no number. Likely FLOP.
- Carousels France protests 2 (15), Annie Taylor TBG (14), El Clásico 106–106 (15) — all ≈ 0.5×.

## Hook ranking (as of 2026-10-25)
| Hook type | Outliers | Flops |
|---|---|---|
| number + local AZ / something the viewer personally touches | 1 | 0 |
| surprise "the first X was really Y" (tech origin, no number) | 0 | 2 |
| on-this-day | 0 | 0 |
| news | 0 | 0 |

Conclusions so far:
- Outliers: **not enough data yet** (1 eligible outlier). Provisional: both 10×-reels (Şollar, 18 h) open on a precise
  number about something the viewer personally touches — confirm next week when the 18 h reel becomes eligible.
- Flops: **2 flops share a pattern** — technology-origin stories ("the first webcam/bug was…") as reels with a
  surprise hook and no number. The third tech-origin reel (bubble wrap, 80 reach, 0.62×) was the next weakest.
  Both flops ran at 16:00, but the 16:00 slot also produced the 18 h hit and the beaked whale (136), so the topic/hook,
  not the hour, is the likely cause. → Applied to RUNBOOK 2026-10-25.

## Review 2026-11-01 (IG reels synced to 31 Oct 21:31; eligible = posted before 29 Oct 21:15)
Medians: reels **146** reach (n = 38), avg watch 4.4 s, >3 s 32 % · carousels/images **24** (n = 25).

### Instagram
| Piece | Format | Posted | Cat | Hook (first line) | Hook type | Reach | × median | Avg watch | >3 s | Verdict |
|---|---|---|---|---|---|---|---|---|---|---|
| Neptune found by maths | reel | 25 Oct 16:03 | Kosmos | "1846: Neptunu əvvəlcə kağız üzərində tapdılar" | number + space surprise | 1 622 | 11.1× | 9.9 s | 59.9 % | OUTLIER |
| 1 day = 18 hours | reel | 23 Oct 16:04 | Kosmos | "1 gün = 18 saat: Yer əvvəl belə fırlanırdı" | number + 'you' (your day) + space | 1 434 | 9.8× | 17.1 s | 54.5 % | OUTLIER |
| Boulevard soil brought by ships | reel (voiced) | 28 Oct 13:05 | Azərbaycan | "1880-ci illər: hər gəmi Bakıya torpaq gətirməli idi" | number + local AZ (place people walk) | 1 074 | 7.4× | 9.6 s | 62.7 % | OUTLIER |
| Osimhen sold water as a child | reel (trend) | 27 Oct 18:32 | İdman | "75 milyonluq futbolçu uşaqkən tıxacda su satırdı" | number + rags-to-riches + news | 494 | 3.4× | 5.1 s | 45.7 % | OUTLIER |
| Blue whale heart 2 bpm | reel | 24 Oct 21:32 | Təbiət | "Dəqiqədə cəmi 2 dəfə vuran ürək" | number + giant record | 400 | 2.7× | 7.5 s | 49.4 % | OUTLIER |
| First film shown in Baku | reel | 25 Oct 13:05 | Azərbaycan | "128 il əvvəl Bakıda ilk kino göstərildi" | number + local AZ | 326 | 2.2× | 4.8 s | 38.5 % | OUTLIER |
| Geese over the Himalaya | reel | 28 Oct 16:03 | Təbiət | "7 290 metr: bu qaz Himalayı aşır" | number (animal fact) | 29 | 0.20× | 4.8 s | 14.8 % | FLOP |
| Bee makes 1/12 tsp of honey | reel (voiced) | 26 Oct 16:03 | Təbiət | "1/12 çay qaşığı — bir arının bütün ömrü" | number (small animal fact) | 54 | 0.37× | 3.1 s | 8.9 % | FLOP |
| 3.8 M cells renewed per second | reel | 27 Oct 16:04 | Elm/bədən | "Hər saniyə 3,8 milyon hüceyrən yenilənir" | number + 'you' (body) | 55 | 0.38× | 4.2 s | 24.2 % | FLOP |

No new carousel outliers or flops (23–29 Oct carousels 0.79–1.12×). Launch-week images (50, 50), 17 Oct (53) and Como (48) now sit at
2.0–2.2× only because the carousel median fell 30 → 24; they were judged last week and are not re-logged.
Watch list for 2026-11-08: Göygöl (325, 54 %), Tardigrades (281 = 1.9×, 58 %), Spain crash (238), Jan Koum (37 = 0.25×, likely flop), Uranus (54 = 0.37×), Halloween (25, very young).

### TikTok (first review with ≥ 10 videos ≥ 72 h: 16 videos, median 86 views)
| Piece | Posted | Hook type | Views | × median | Avg watch | Verdict |
|---|---|---|---|---|---|---|
| Spain train crash (trend) | 29 Oct 18:31 | news | 235 | 2.7× | 7 s | OUTLIER |
| Tardigrades 10 days in space | 29 Oct 16:03 | number + surprise | 181 | 2.1× | 4 s | OUTLIER |
| Horse tram (AZ) | 29 Oct 13:04 | number + local AZ | 8 | 0.09× | 12 s | FLOP (likely copyright limit) |
| Ötzi repost | 29 Oct 19:45 | number | 3 | 0.03× | 9 s | FLOP (not distributed) |
| 18 h day repost | 29 Oct 11:02 | number + 'you' | 1 | 0.01× | 4 s | FLOP (not distributed) |
| Caspian 40 % | 28 Oct 21:30 | number + local AZ | 1 | 0.01× | 7 s | FLOP (not distributed) |
Watch: Göygöl 450 / 21 shares, Mişon repost 293 / 23 shares, Zoroastr repost 179 / 15 shares (30 Oct, AZ topics).

### YouTube Shorts (16 Shorts ≥ 72 h, median 799 views)
No outliers (best Boulevard 1 330 = 1.66×). FLOPS: horse tram 4 (copyright?), Osimhen 9 (duplicate upload after trend swap),
Sun 147, Şollar repost 151, blue whale repost 198, cells 284.

## Hook ranking (cumulative, Instagram)
| Hook type | Outliers | Flops |
|---|---|---|
| number + local AZ (Baku place/history people see or touch) | **3** (Şollar, Mişon cinema, Boulevard) | 0 |
| number + space surprise / "impossible" number | **2** (18 h, Neptune) | 0 |
| number + 'you' | 1 (18 h, also counted above) | 1 (cells) |
| number + rags-to-riches / news | 1 (Osimhen) | 0 |
| number + giant nature record | 1 (blue whale) | 0 |
| number + small animal/body fact | 0 | **3** (bee, cells, geese) |
| surprise "the first X was really Y" (tech origin, no number) | 0 | **2** (webcam, bug) |
| on-this-day / news (carousels) | 0 | 0 |

Conclusions so far:
- Every one of the 7 outliers opens on a precise number — but so did the 3 new flops. **A number is necessary, not sufficient.**
- **Confirmed (≥ 2): number + Baku place/history** (3 outliers) and **number + space "impossible" twist** (2 outliers). → RUNBOOK 2026-11-01.
- **Confirmed flop pattern (3): small animal/body facts**, all at 16:00. → RUNBOOK 2026-11-01 (16:00 = space/record/famous person).
- Rags-to-riches, giant nature records: 1 each — **not enough data yet**.
- TikTok and YouTube: **not enough data yet** for hook conclusions (flops have non-topic causes: copyright, duplicates, ~0-view distribution).

## 2026-11-08 (new pieces posted 29 Oct 21:15 – 5 Nov 21:15, ≥ 72 h old)

### Instagram bilirdinizmi (reel median 148.5 reach, n = 66; avg watch 4.5 s, 33 % >3 s)
| Piece | Format | Posted (Baku) | Category | Hook type | Reach | × median | Avg watch | >3 s | Verdict |
|---|---|---|---|---|---|---|---|---|---|
| Qız qalası 5 m walls | photo reel, voiced | 3 Nov 13:08 | Azərbaycan | number + local AZ | 1 387 | 9.3× | 17.1 s | 64 % | OUTLIER |
| Landau, Baku Nobel at 14 | photo reel, voiced | 4 Nov 21:33 | Azərbaycan | number + local AZ famous person | 1 339 | 9.0× | 14.7 s | 69 % | OUTLIER |
| Tağıyev 2/2 | photo reel, voiced (two-part) | 1 Nov 13:04 | Azərbaycan | local AZ + "part 2" | 526 | 3.5× | 7.7 s | 56 % | OUTLIER |
| Saturn rings 282 000 km / 10 m | MOTION reel | 5 Nov 16:05 | Kosmos | number + space "impossible" twist | 474 | 3.2× | 9.9 s | 51 % | OUTLIER |
| Alov qüllələri 10 000 lights | photo reel, voiced | 4 Nov 13:06 | Azərbaycan | number + local AZ | 366 | 2.5× | 11.3 s | 57 % | OUTLIER |
| Göygöl 887 years | photo reel, voiced | 30 Oct 13:05 | Azərbaycan | number + local AZ | 329 | 2.2× | 7.5 s | 54 % | OUTLIER |
| Yanar dağ 3 m flames | photo reel, voiced | 5 Nov 13:06 | Azərbaycan | number + local AZ | 319 | 2.1× | 7.5 s | 57 % | OUTLIER |
| Koum signed $19 bn deal | photo reel | 30 Oct 16:04 | Məşhur insanlar | number + rags-to-riches | 39 | 0.26× | 8.0 s | 42 % | FLOP |
| Sun rises 16×/day | photo reel (static) | 2 Nov 16:04 | Kosmos | number + space | 49 | 0.33× | 3.9 s | 23 % | FLOP |
| Angel Falls pilot 11 days | photo reel, voiced | 3 Nov 21:31 | Təbiət | number + story | 54 | 0.36× | 4.9 s | 30 % | FLOP |
| Halloween $13.5 bn | photo reel (trend) | 31 Oct 18:31 | Xəbər | number + news (money) | 55 | 0.37× | 3.1 s | 24 % | FLOP |
| Uranus 42 yrs day/night | photo reel (static) | 29 Oct 21:32 | Kosmos | number + space | 56 | 0.38× | 3.9 s | 30 % | FLOP |
Watch (< 72 h): Io volcano MOTION 648 (58 %), Metro 1/2 1 144, Leyli 446, sunlight MOTION 205.

### TikTok bilirdinizmi (median 110 views, n = 30 since 30 Oct)
OUTLIERS: Göygöl 497 (4.5×, 24 shares) · first film in Baku repost 310 (2.8×, 27 shares) · Alov 308 (2.8×, 25) · Tağıyev 2/2 290 (2.7×, 17) · Maiden 260 (2.4×, 25) · Swift trend 221 (2.0×, 0 shares).
FLOPS: all 15 posts of 31 Oct–1 Nov (1–8 views, every topic → distribution/volume cause, 6 posts/day) · Antonelli trend 0 · Qobustan 20 (2 Nov, last 6/day day).
→ **Pattern confirmed (5 outliers): number + local AZ on TikTok, and only AZ videos get shared.** Since 2/day (3 Nov) no video < 86 views.

### YouTube bilirdinizmi (median 264 views, n = 48, synced to 4 Nov)
Outliers/flops split by DATE (27–31 Oct vs 1–4 Nov: median 860 → 90) → channel slowdown, not topic. Inside both periods: trend Shorts weak (5 of 7 below period median). Maiden Tower 15 views (IG hit) → Baku topics do NOT carry over to YouTube.

### Whyverse (since 3 Nov)
Only Einstein, bread/colour, Maoxian are ≥ 72 h → **not enough data yet**. Watch: Swift standalone (69 h) IG 1 834 = 10× cut median 179; TikTok Einstein 933 = 2.5× cut median 378; YouTube Shorts not synced.

## Hook ranking (cumulative, Instagram, after 2026-11-08)
| Hook type | Outliers | Flops |
|---|---|---|
| number + local AZ (Baku place/person/history) | **9** (Şollar, Mişon, Boulevard, Göygöl, Tağıyev 2/2, Qız qalası, Alov, Landau, Yanar dağ) | 0 on IG (Qobustan 0.93× is the weakest) |
| number + space "impossible" twist | **3** (18 h, Neptune, Saturn MOTION) | 2 static plain space (Sun 16×, Uranus) |
| number + rags-to-riches / news | 1 (Osimhen) | 2 (Koum, Halloween) |
| number + giant nature record | 1 (blue whale) | 0 |
| number + small animal/body fact | 0 | 3 |
| surprise "first X was really Y" (no number) | 0 | 2 |
Conclusions: (1) local AZ is the strongest hook on IG AND TikTok (≥ 2 platforms, 9 + 5 outliers). (2) Space works when it has a visual "impossible" twist and/or MOTION; static plain-space facts flop (2). (3) Rags-to-riches/news: 1 outlier vs 2 flops → not a reliable hook.

## 2026-11-15 (new pieces posted 5 Nov 21:15 – 12 Nov 21:15, ≥ 72 h old)

### Instagram bilirdinizmi (reel median 147 reach, n = 94; median views 181.5)
| Piece | Format | Posted (Baku) | Category | Hook type | Reach | × median | Avg watch | >3 s | Verdict |
|---|---|---|---|---|---|---|---|---|---|
| Metro 1/2 (16 years to build) | static voiced, two-part | 6 Nov 13:05 | Azərbaycan | number + local AZ + "part 2" | 1 148 | 7.8× | 8.7 s | 56 % | OUTLIER |
| Io volcano 500 km | MOTION | 6 Nov 16:04 | Kosmos | number + space "impossible" | 657 | 4.5× | 7.7 s | 58 % | OUTLIER |
| Leyli played by a man (1908) | static voiced | 5 Nov 21:33 | Azərbaycan | local AZ surprise + year | 448 | 3.1× | 7.6 s | 52 % | OUTLIER |
| 1901: half of world oil from Baku | static voiced | 10 Nov 21:33 | Azərbaycan | number + local AZ | 362 | 2.5× | 8.6 s | 52 % | OUTLIER |
| Sunlight 170 000 yrs | MOTION | 7 Nov 16:04 | Kosmos | number + space "impossible" | 359 | 2.4× | 8.3 s | 44 % | OUTLIER |
| Xınalıq 400 000 sheep | static voiced | 9 Nov 13:05 | Azərbaycan | number + local AZ | 347 | 2.4× | 9.7 s | 51 % | OUTLIER |
| Şirəli 168 years | static | 12 Nov 13:09 | Azərbaycan | number + local AZ | 14 | 0.10× | 2.9 s | 14 % | FLOP (cause unknown; TikTok 234 views, 21 shares) |
| 11.11 China shopping | trend static | 11 Nov 18:32 | Xəbər | number + news (money) | 20 | 0.14× | 2.3 s | 5 % | FLOP |
| Bitcoin pizza | trend static | 7 Nov 18:32 | Xəbər | number + news (money) | 26 | 0.18× | 3.1 s | 27 % | FLOP |
| Huang dishwasher → Nvidia | static | 8 Nov 21:33 | Məşhur insanlar | rags-to-riches | 37 | 0.25× | 6.5 s | 46 % | FLOP |
| Pulsar 716×/s | MOTION | 8 Nov 16:03 | Kosmos | number + space | 53 | 0.36× | 3.2 s | 19 % | FLOP |
| Atatürk 09:05 | trend static | 10 Nov 18:31 | Xəbər | news / on-this-day | 66 | 0.45× | 3.6 s | 26 % | FLOP |
| Andromeda 2.5 m yrs | MOTION | 9 Nov 16:05 | Kosmos | number + space | 67 | 0.46× | 4.6 s | 28 % | FLOP |
(COP31 0.52× just above the flop line.) Watch (< 72 h): **football 1-0 Liechtenstein, animated Arif, 14 Nov 18:32 = 1 610 reach (11×), 13.4 s, 58 %**; Dublin–Şamaxı animated 136; Nağıyev 1/2 129; İsmailiyyə 2/2 111.
→ Conclusions: (1) number + local AZ: 4 new outliers (cumulative **13**). (2) **Non-AZ news/trend at 18:30: 4 flops in 2 weeks (Halloween, Bitcoin, 11.11, Atatürk)** — confirmed flop pattern → killed at 18:30 (E8). (3) Rags-to-riches: 3rd flop (Koum, Halloween-type, Huang) → drop as a hook. (4) Motion space: 2 outliers + 2 flops this week → motion does not rescue a weak topic.

### TikTok bilirdinizmi (median 207 views since 3 Nov, n = 20)
OUTLIER: Crystal Hall 424 (2.05×, 28 shares). FLOP: Liechtenstein preview 40 (0.19×, 0 shares). AZ history videos 20–29 shares each; news/preview 0–1 → confirmed again.

### YouTube bilirdinizmi (synced to 10 Nov)
9–10 Nov (3/day): Səbail 1/2 753 · oil 639 · Kasparov 549 · Europa 404 · Xınalıq 277 · Andromeda 168 → median 476, recovered from ~115. Not enough new pieces for a hook conclusion.

### Whyverse
- IG (median 162.5 views, n = 22): OUTLIERS senator trend 1 699 (10.5×) · Swift standalone 1 837 (11.3×) · glacier blueprint minute 381 (2.3×). FLOP ep03 cut 9 Nov 23:03, 24 (0.15×).
- TikTok (median 495, n = 22): OUTLIER Nvidia board trend 1 389 (2.8×). FLOPS emissions trend 157 (0.32×), ep03 cut 11 Nov 17:02 149 (0.30×). Watch: ep05 cut "26 years asleep" 1 317.
- YouTube (to 10 Nov): ASTRA 1 002, senator 918; long ep03 9, ep04 8.
→ Pattern (≥ 2, across IG + TikTok + YouTube): **named big headline (senator, Swift, Nvidia board, ASTRA) beats data/report stories and episode cuts** → E9 topic ranking.

## Hook ranking (cumulative, after 2026-11-15)
| Hook type | Outliers | Flops |
|---|---|---|
| number + local AZ (Baku place/person/history) | **13** (+ Metro 1/2, Leyli, 1901 oil, Xınalıq) | 1 (Şirəli, cause unclear) |
| fresh AZ sport/news (animated) | 1 watch (football 11×) | 1 (Liechtenstein preview, TikTok) |
| number + space "impossible" twist | **5** (+ Io, Sunlight, both MOTION) | 4 (Sun 16×, Uranus, Pulsar, Andromeda) |
| non-AZ news / trend (money, world events) | 1 (Osimhen) | **6** (Halloween, Bitcoin, 11.11, Atatürk + earlier) |
| rags-to-riches | 0 | 3 (Koum, Huang, …) |
| small animal/body fact | 0 | 3 |
| Whyverse: named big headline + number | **4** (Swift, senator, Nvidia board, ASTRA-YT) | 0 |
| Whyverse: data/report story | 0 | 1 (emissions) |

## 2026-11-22 (pieces 15 Nov → 19 Nov 18:30, all ≥ 72 h old at 21:15 Baku 22 Nov; medians per format per platform from these pieces)
Sends = IG shares (IGRE21) / TikTok shares (TKPO10). Follows per post: not available per post in Metricool. † = during paid promo period (bilirdinizmi IG/TikTok from 15 Nov). YouTube organic; YouTube per-video synced only to 19 Nov (bilirdinizmi) / 20 Nov 03:00 Baku (Whyverse), so the youngest YouTube numbers are partial.

### bilirdinizmi — 18:30 ANIMATED (Arif) — medians IG 494 · TikTok 146 · YouTube 1 666 (n = 5)
| Piece | Topic / hook | Posted (Baku) | Platform | Views | × median | Sends/view | Verdict |
|---|---|---|---|---|---|---|---|
| Andorra 1:3 Azərbaycan | AZ national team, "28 years 3 goals, 4 in one night" | 17 Nov 18:30 | IG † | 1 874 | 3.8× | 0 / 1 874 | OUTLIER |
| Andorra 1:3 Azərbaycan | same | 17 Nov 18:30 | YouTube | 5 317 | 3.2× | – | OUTLIER |
| Andorra 1:3 Azərbaycan | same | 17 Nov 18:30 | TikTok † | 36 | 0.25× | 8 / 36 | FLOP |
| Haaqa film 503 → 1 | AZ film wins abroad, number hook | 18 Nov 18:30 | IG † | 1 890 | 3.8× | 14 / 1 890 (0.7 %) | OUTLIER (most saves 11 + sends 14 of the week; +1 692 jump in one sync, boost status unknown) |
| GTA VI + Alim & Fərqanə Qasımov | world launch + AZ surprise | 19 Nov 18:30 | TikTok † | 899 | 6.2× | 23 / 899 (2.6 %) | OUTLIER |
| Kənan Nəsibov Zagreb | AZ athlete, "2 years in a row" | 16 Nov 18:30 | IG † | 197 | 0.40× | 0 | FLOP |
### bilirdinizmi — 13:00 STATIC — medians IG 193 · TikTok 184 · YouTube 940 (n = 5)
| Şamaxı observatory | AZ place + number | 15 Nov 11:41 | YouTube | 1 910 | 2.0× | – | OUTLIER |
| MYTH brain 10 % | non-AZ myth (format test) | 19 Nov 13:00 | IG † / TikTok † / YouTube | 80 / 84 / 185 | 0.41× / 0.46× / 0.20× | 0 / 0 | FLOP on all three |
→ Pattern (≥ 2 outliers): **AZ wins abroad / AZ-in-world-story, animated with Arif** = 4 outliers this week (Andorra IG + YT, Haaqa IG, GTA TikTok) + Liechtenstein last week. Holds on IG and YouTube; on TikTok the football versions flop (Andorra 0.25× now, Liechtenstein preview 0.19× last week = 2 TikTok football flops) while GTA VI (culture/music angle) is the TikTok outlier.
→ MYTH static: one piece only → no conclusion on the format yet.

### Whyverse — 19:00 TREND — medians IG 175 · TikTok 167 · YouTube 419 (n = 5, incl. SpaceX 15 Nov)
| SpaceX caught Starship | named headline + number | 15 Nov 19:06 | IG | 718 | 4.1× | 0 | OUTLIER |
| Nvidia $115.8 B earnings | finance/report | 18 Nov 19:06 | YouTube | 131 | 0.31× | – | FLOP |
| Trump-Xi-Putin 11,000 warheads | politics | 19 Nov 19:11 | YouTube | 59 | 0.14× | – | FLOP (YouTube partly synced) |
### Whyverse — 03:00 FACT/EVERGREEN — medians IG 159 · TikTok 157 · YouTube 138.5 (n = 4)
| All the gold in a 22 m cube | evergreen number | 17 Nov 03:02 | IG / TikTok / YouTube | 41 / 3 / 49 | 0.26× / 0.02× / 0.35× | 0 | FLOP on all three |
| Voyager 1 one light-day | space number | 19 Nov 03:03 | YouTube | 308 | 2.2× | – | OUTLIER |
→ Whyverse: finance/report trends flop on YouTube again (Nvidia earnings; emissions last week) — 2nd week in a row for "data/report" stories, consistent with E9. Named pop/space headlines (SpaceX, Simpsons 641, Ronaldinho 419) carry YouTube. TikTok sends read 0 for every Whyverse video (likely not synced, not read as zero).

## 2026-11-29 (new pieces ≥ 72 h at 21:15 Baku 29 Nov: bilirdinizmi 20 Nov 13:00 → 26 Nov 18:30, Whyverse 20 Nov 03:00 → 26 Nov 19:00)
Medians per format per platform from ALL pieces 16 → 26 Nov (re-pulled 29 Nov). Sends = IG shares (IGRE21) / TikTok shares (TKPO10). † = paid-promo period (bilirdinizmi IG/TikTok). YouTube organic; bilirdinizmi YouTube synced to 26 Nov, Whyverse to 27 Nov 03:00. Follows per post: not in Metricool.

### bilirdinizmi — 18:30 ANIMATED (Arif) — medians IG 494 (n 11) · TikTok 130 (n 9, swaps excluded) · YouTube 1 388 (n 11)
| Piece | Topic / hook | Posted | Platform | Views | × median | Sends/view | Verdict |
|---|---|---|---|---|---|---|---|
| Riemann — Alpöge claim | big world headline + Turkish-roots angle, "167 il, 1 milyon" | 22 Nov 18:30 | IG † | 1 295 | 2.6× | 1 / 1 295 (7 saves) | OUTLIER (jump 306 → 1 289 on 23–24 Nov unexplained; boost not named) |
| Sabah – Barselona preview | Barça in Baku, "9 yaşlı klub 127 yaşlı nəhəngə qarşı" | 23 Nov 18:30 | IG † | 1 370 | 2.8× | 4 / 1 370 (0.3 %) | OUTLIER |
| Sabah – Barselona preview | same | 23 Nov 18:30 | YouTube | 3 578 | 2.6× | – | OUTLIER |
| Sabah – Barselona 1:4 | result, "30 dəqiqədə 4 qol" | 26 Nov 18:30 | IG † | 1 215 | 2.5× | 0 | OUTLIER |
| GUESS Vyetnam students | AZ history guess | 20 Nov 18:30 | IG † | 109 | 0.22× | 0 | FLOP |
| BMT e-gov ranking | AZ ranking +36 places | 21 Nov 18:30 | IG † | 185 | 0.37× | 0 | FLOP |
| Nvidia / Huang +$950 B | finance, AZ GDP comparison | 24 Nov 18:30 | IG † / YouTube | 156 / 357 | 0.32× / 0.26× | 0 / – (TikTok 0 shares) | FLOP on IG + YouTube |
| Nəzərov boxing 3 golds | AZ athlete wins abroad | 25 Nov 18:30 | IG † | 147 | 0.30× | 0 | FLOP |
TikTok swaps (not in the median): 23 Nov static «Bakı 160 ildə» 149 views / 21 shares; 26 Nov BTC 113 / 21 → both ≈ TikTok 18:30 median, vs football TikToks 36–103.
### bilirdinizmi — 13:00 STATIC — medians IG 144 · TikTok 130 · YouTube 525 (n 11)
| Xalça Muzeyi | AZ place + number | 20 Nov 13:00 | YouTube | 192 | 0.37× | – | FLOP |
| Möminə Xatun | AZ monument + number | 22 Nov 13:00 | YouTube | 181 | 0.34× | – | FLOP (TikTok 213 = 1.6×, 23 sends) |
| Nizami → «Layla» | AZ person in world culture | 23 Nov 13:00 | YouTube | 210 | 0.40× | – | FLOP |
No static outlier (best: Butulka evi YouTube 1 015 = 1.9×, Lahıc YouTube 920 = 1.8×). MYTH Çin səddi 181 / 105 / 525 = around median (not a flop, unlike MYTH brain).
→ Pattern (≥ 2): **big named event with Azerbaijan inside it** (Sabah–Barça ×2, Riemann; before: Liechtenstein, Andorra, Haaqa, GTA VI) = all IG outliers of the week. **Small AZ achievement / ranking / finance stories** flop on IG (BMT e-gov, Nəzərov, Nvidia; last week Kənan Nəsibov) = 4 flops sharing a pattern. Caveat: the < 72 h Xəzər desalination GUESS (IG 1 296, 11 sends) and Azıx history (IG 1 308) are smaller AZ stories doing well — check next week.
→ Static on YouTube: 3 flops, all with plain "place/person + year" titles; the two best had a number object in the title ("48 000 butulka", "1725-dən işləyən"). Only suggestive.

### Whyverse — 19:00 TREND — medians IG 176 · TikTok 140 · YouTube 149 (n 11)
| Deep-sea mining 31.5 M acres | policy + number | 21 Nov 19:07 | IG / YouTube | 1 506 / 51 | 8.6× / 0.34× | 0 | IG OUTLIER, YouTube FLOP |
| GUESS Anthropic IPO $81 B | finance guess | 20 Nov 19:14 | TikTok / YouTube | 29 / 61 | 0.21× / 0.41× | 0 | FLOP |
| Nvidia +$950 B | finance | 24 Nov 19:08 | YouTube | 370 | 2.5× | – | OUTLIER (IG 115 = 0.65×) |
| Pakistan's first astronaut | "first" + named | 25 Nov 19:04 | YouTube | 433 | 2.9× | – | OUTLIER |
### Whyverse — 03:00 (fact / guess / episode cut) — medians IG 181.5 · TikTok 142.5 · YouTube 76.5 (n 10)
| GTA 6 first-day sales $2.36 B | record + named | 21 Nov 03:05 | YouTube | 986 | 12.9× | – | OUTLIER |
| India 720/9 still a draw | record + twist | 24 Nov 03:04 | IG / YouTube | 453 / 8 | 2.5× / 0.10× | 0 | IG OUTLIER, YouTube FLOP |
| GUESS World Chess: both 20 | youngest-ever + named | 25 Nov 03:04 | YouTube | 783 | 10.2× | – | OUTLIER |
| Ozone deal (ep10 cut) | evergreen explainer | 26 Nov 03:03 | IG | 6 | 0.03× | 0 | FLOP (IG stuck at first sync — may be a sync problem) |
→ Pattern (≥ 2): **"first / record / youngest-ever" + a named subject wins on Whyverse YouTube** (GTA 6 986, chess 783, Pakistan 433; Voyager last week). Same pieces are only average on IG and TikTok.
→ Platform split: the same Whyverse Short is rarely good on two platforms (Deep-sea IG 1 506 / YT 51; India IG 453 / YT 8). TikTok sits at ~120–165 for nearly everything (no TikTok outlier this week).

## 2026-12-06 review (pieces 27 Nov – 3 Dec, now ≥ 72 h; medians 16 Nov – 3 Dec, swaps excluded)
### bilirdinizmi — 18:30 ANIMATED — medians IG 1 218.5 · TikTok 213 · YouTube 1 300 (n 18 / 15 / 17)
| Piece | Topic · hook | Posted (Baku) | Platform | Views | × median | Sends / view | Verdict |
|---|---|---|---|---|---|---|---|
| Şarapova 5 işçi → $750 M | foreign star at a Baku conference, business number | 1 Dec 18:30 | IG † | 146 | 0.12× | 0 | FLOP (TikTok 224 / 1 share, YT 1 261 ≈ median) |
| İskəndərin məzarı (no voice) | world archaeology claim, thin AZ link | 3 Dec 18:30 | IG † | 143 | 0.12× | 0 | FLOP (YT 1 023) |
| Əliyev–Tramp 907 (no voice) | AZ president in the White House, "34 il, 1 imza" | 2 Dec 18:30 | TikTok † | 462 | 2.2× | 1 / 462 | OUTLIER (IG 1 658, best IG of the week) |
Note: IG for this slot is bimodal (≈ 1 200–1 900 or ≈ 110–200), so the median sits between the clusters. FIFA kubok YouTube 14 = stuck first sync, not counted.
### bilirdinizmi — 13:00 STATIC — medians IG 150.5 · TikTok 151 · YouTube 770 (n 18 / 18 / 17)
| GUESS Turan pələngi | "son pələng hansı ildə?" AZ nature guess | 1 Dec 13:00 | TikTok † | 430 | 2.8× | 18 / 430 | OUTLIER |
Şəki YouTube 34 and «Əli və Nino» YouTube 182 look like partial syncs → not flagged.
→ Pattern (≥ 2): IG breakouts = **Azerbaijan itself is the subject** (Xəzər duz, Azıx, FIFA trophy by AZ artists, Xəzər 2,5 m, Əliyev–Tramp); IG flops = **foreign star/place with a thin Baku link** (Şarapova, İskəndər; earlier Nvidia/Huang). Refines the 29 Nov "big named event" pattern: the name helps only when Azerbaijan is the story.
### Whyverse — 19:00 TREND — medians IG 168.5 · TikTok 140.5 · YouTube 190 (n 18 / 18 / 17)
| Spain PP + Vox 176 (data) | election + number | 30 Nov 19:00 | IG / YouTube | 606 / 524 | 3.6× / 2.8× | 0 | OUTLIER on both |
| Warren Buffett dies at 96 | death of a famous name | 2 Dec 19:00 | YouTube | 507 | 2.7× | – | OUTLIER |
| Jess Wilson first woman premier | "first" + name | 29 Nov 19:00 | TikTok | 408 | 2.9× | – | OUTLIER (first Whyverse TikTok outlier in weeks) |
| Iran rial record low | finance "record" | 1 Dec 19:00 | YouTube | 58 | 0.31× | – | FLOP |
| Japan $63 k baby | policy proposal | 28 Nov 19:00 | YouTube | 84 | 0.44× | – | FLOP |
### Whyverse — 03:00 — medians IG 177 · TikTok 139 · YouTube 86 (n 17)
| Estonia closes Russia border | geopolitics + number (static) | 2 Dec 03:00 | YouTube | 306 | 3.6× | – | OUTLIER |
| S. Korea birth rate (ep12 cut) | "100 adults, 13 grandchildren" | 3 Dec 03:00 | YouTube | 324 | 3.8× | – | OUTLIER (IG 9.2 s avg, best) |
| Cyber Monday $15 B (static text) | shopping record | 1 Dec 03:00 | IG / YouTube | 18 / 1 | 0.10× / 0.01× | 0 | FLOP (1.8 s avg) |
| AI chatbot toys banned | policy | 28 Nov 03:00 | YouTube | 29 | 0.34× | – | FLOP |
→ Pattern (≥ 2): Whyverse YouTube outliers this week = **big hard-news headlines with a named country/person** (Spain, Buffett, Estonia, Korea). "Record" finance/shopping titles flopped (Iran, Cyber Monday) → the 29 Nov "first/record" YouTube pattern did not repeat this week (E13 judges 13 Dec). Text-heavy static cards flop on IG (3rd week).

## 2026-12-13 review (pieces 4 Dec – 10 Dec, now ≥ 72 h; medians 16 Nov – 10 Dec, pieces ≥ 72 h)
YouTube per-video synced only through 9 Dec 18:30 (bilirdinizmi) / 10 Dec 03:00 (Whyverse). † = bilirdinizmi IG/TikTok include the 15 Nov paid promo.
### bilirdinizmi — 13:00 STATIC — medians IG 148 · TikTok 156 · YouTube 904.5 (n 25 / 25 / 24)
| Piece | Topic · hook | Posted (Baku) | Platform | Views | × median | Sends / view | Verdict |
|---|---|---|---|---|---|---|---|
| Vaqif Mustafazadə, Monako 1978 | AZ person first abroad · "1978, MONAKO: … BİRİNCİ OLDU" | 7 Dec 13:00 | IG † | 1 015 | 6.9× | 8 / 1 015 (0.8 %) + 5 saves | OUTLIER (best 13:00 ever; TikTok 150, YT 1 026 = ordinary) |
Əkinçi 1875 YouTube 516 = 0.57× (repeat of a 17 Nov topic) — not a flop.
### bilirdinizmi — 18:30 ANIMATED (no Arif voice since 2 Dec) — medians IG 188 · TikTok 194 · YouTube 1 238.5 (n 25 / 25 / 24)
| Tramp portret xalçası | AZ gift to Trump, "826 851 ilmə" | 4 Dec 18:30 | IG † | 29 | 0.15× | 0 | FLOP (TikTok 226, YT 1 246 ≈ median) |
| Sabah – Vilyarreal | football (TikTok swap logged true but not applied) | 8 Dec 18:30 | TikTok † | 47 | 0.24× | 11 / 47 | FLOP (YT 1 377 = 1.1×) |
| Babək Rzazadə, Global Teacher Prize | AZ teacher in a world prize final (tie-break pick) | 10 Dec 18:30 | TikTok † | 390 | 2.0× | 19 / 390 (4.9 %) | OUTLIER |
Note: IG for this slot has collapsed to 128–157 on 10 of 11 reels since 3 Dec (all without voice); the median 188 is pulled down by them.
→ Pattern: not enough data yet (one outlier per platform). Watch: Sindarov (11 Dec, < 72 h) TikTok 593 — a named person winning a world title; with Babək that would be 2 "person wins world title" TikTok hits.
### Whyverse — 19:00 TREND — medians IG 147 · TikTok 141 · YouTube 191.5 (n 25 / 25 / 24)
| GUESS Bitcoin −14 % | finance guess | 4 Dec 19:16 | IG / YouTube | 63 / 63 | 0.43× / 0.33× | 0 | FLOP |
| AI found cracks in encryption | tech | 6 Dec 19:08 | YouTube | 48 | 0.25× | – | FLOP (IG 86) |
| Chuck Schumer won't run again | US politics data | 7 Dec 20:26 | IG | 63 | 0.43× | 0 | FLOP (YT 334 = 1.7×) |
| Tesla record $168 B loss | finance "record" | 8 Dec 19:08 | IG / YouTube | 18 / 71 | 0.12× / 0.37× | 0 | FLOP |
| MH370 search restarts | mystery + "239 people, 12 years" | 9 Dec 19:09 | YouTube | 564 | 2.9× | – | OUTLIER |
→ Pattern (≥ 2): finance/markets trend Shorts flop on IG and YouTube (Bitcoin, Tesla; before Iran rial, Nvidia earnings, Anthropic IPO).
### Whyverse — 03:00 — medians IG 150 · TikTok 139 · YouTube 162 (n 24 / 23 / 24)
| Alexander the Great's tomb found? | archaeology mystery (static) | 4 Dec 03:03 | YouTube | 1 170 | 7.2× | – | OUTLIER |
| HK lottery 160 000 winners | lottery (static; TikTok removed it) | 5 Dec 03:04 | IG | 18 | 0.12× | 0 | FLOP |
| World's largest wildlife crossing | record + place (static) | 7 Dec 03:03 | YouTube | 377 | 2.3× | – | OUTLIER |
| Strongest El Niño ever | record + nature (static) | 8 Dec 03:05 | YouTube / IG | 482 / 53 | 3.0× / 0.35× | 0 | YT OUTLIER, IG FLOP |
| Navajo Code Talkers | history, "400 Marines, a code never broken" (static) | 9 Dec 03:05 | YouTube / IG | 930 / 29 | 5.7× / 0.19× | 0 | YT OUTLIER, IG FLOP |
| 40 quadrillion years to crack RSA | tech (cut) | 10 Dec 03:04 | YouTube | 13 | 0.08× | – | first sync only — not counted as a flop yet |
→ Pattern (≥ 2): **Whyverse 03:00 photo statics with a history / discovery / nature-record story are outliers on YouTube** (Alexander 1 170, Navajo 930, El Niño 482, wildlife 377; before: Estonia 306). The same pieces are flat or flops on IG. Note these 03:00 statics had NO custom YouTube thumbnail (logged "none").
→ Whyverse IG: 6 flops this week across both slots, sends 0 everywhere — IG is weakening for the brand as a whole, not one topic.

## 2026-12-20 review (pieces 11 Dec – 17 Dec, now ≥ 72 h; medians 16 Nov – 17 Dec, pieces ≥ 72 h)
YouTube per-video synced only through 16 Dec 18:30 (bilirdinizmi) / 18 Dec 03:00 (Whyverse). † = bilirdinizmi IG/TikTok include the 15 Nov paid promo. 15 Dec evening slots missed on both brands.
### bilirdinizmi — 13:00 STATIC — medians IG 153 · TikTok 151.5 · YouTube 1 011 (n 32 / 32 / 31)
No outlier, no flop (IG 0.94–1.09×, YT 0.92–1.72×; Şəkər əsası YT 1 740 = 1.7×). TikTok 13:00 0.57–0.81× all week, shares 7–15 per static.
### bilirdinizmi — 18:30 ANIMATED (no voice 11–16 Dec, Arif from 17 Dec) — medians IG 158 · TikTok 179 · YouTube 1 130 (n 31 / 31 / 30)
| Piece | Topic · hook | Posted (Baku) | Platform | Views | × median | Sends / view | Verdict |
|---|---|---|---|---|---|---|---|
| Cavohir Sindarov, 21, world chess champion | named person wins world title | 11 Dec 18:30 | TikTok † | 1 282 | 7.2× | 13 / 1 282 (1.0 %) | OUTLIER (YT 1 834 = 1.6×, IG 145 = 0.92×) |
→ Pattern (≥ 2, with Babək Rzazadə 10 Dec TikTok 587 / 21 shares): **named person at world level (title/final) = TikTok outlier**; IG unaffected. Arif voice back on 17 Dec: IG 171 / 135 / 132 = median → voice alone not an IG lever this week.
### Whyverse — 19:00 TREND — medians IG 142 · TikTok 145 · YouTube 190 (n 31 / 31 / 31)
| Geminids: 60 shooting stars an hour | sky event tonight + number | 13 Dec 19:00 | IG | 1 253 | 8.8× | 10 / 1 253 (0.8 %) | OUTLIER (YT 123 = 0.65×) |
| Eisenkot, first Mizrahi PM | named person + "first" | 11 Dec 19:00 | YouTube / IG | 1 823 / 13 | 9.6× / 0.09× | 0 | YT OUTLIER, IG FLOP |
| Naomi Whitehead, 116, world's oldest | named person + record | 14 Dec 19:00 | YouTube | 952 | 5.0× | – | OUTLIER |
| GTA 6 Game of the Year | games award | 12 Dec 19:00 | IG | 41 | 0.29× | 0 | FLOP |
| Avengers: Doomsday $160 M presale | box-office money record | 16 Dec 19:00 | IG / YouTube | 34 / 89 | 0.24× / 0.47× | 0 | FLOP |
| MacKenzie Scott $1 B gift | money headline | 17 Dec 19:00 | IG / YouTube | 9 / 63 | 0.06× / 0.33× | 0 | FLOP |
### Whyverse — 03:00 — medians IG 144 · TikTok 143 · YouTube 270 (n 31 / 30 / 31)
| Snow monkeys survive −20 °C | animals + extreme number (static) | 15 Dec 03:00 | IG / YouTube | 1 234 / 1 351 | 8.6× / 5.0× | 1 send, 7 saves | OUTLIER on both |
| Pharaoh Sahure's real burial chamber | discovery + "4,500 years" | 13 Dec 03:00 | YouTube | 1 089 | 4.0× | – | OUTLIER |
| London's darkest evening | calendar/astronomy explainer | 14 Dec 03:00 | YouTube | 53 | 0.20× | – | FLOP (IG 161 = 1.1×) |
| Gotye 1967 guitar sample | music trivia | 16 Dec 03:00 | IG | 57 | 0.40× | 0 | FLOP |
→ Patterns (≥ 2): (a) **Whyverse IG breakouts = nature / sky / animals** (Geminids, snow monkeys) — nothing else above 200 on IG for 2 weeks. (b) **Whyverse YouTube = named person + first/oldest record** (Eisenkot, Naomi Whitehead) **and discovery** (Pharaoh, snow monkeys; before Alexander, Navajo). (c) **Money/business headline numbers flop on IG + YouTube** (Avengers presale, MacKenzie Scott; before Tesla, Bitcoin, Iran rial) — 4th week running.
→ Whyverse TikTok: every post since 11 Dec at 380–600 (old median ~143) = account-level shift, not content outliers; 0 shares, 0 new followers.

## 2026-12-27 review (pieces 18 – 24 Dec now ≥ 72 h, plus late YouTube syncs; medians 16 Nov – 24 Dec, pieces ≥ 72 h)
YouTube per video synced through 25 Dec 18:30 (bilirdinizmi) / 23 Dec 03:00 (Whyverse). † = bilirdinizmi IG/TikTok include the 15 Nov paid promo.
### bilirdinizmi — 13:00 STATIC — medians IG 149 · TikTok 166 · YouTube 1 046 (n 39 each)
No outlier, no flop (IG 0.85–1.06×, TikTok 0.61–1.46×, YT 0.91–1.55×).
### bilirdinizmi — 18:30 ANIMATED (Arif) — medians IG 157 · TikTok 191 · YouTube 1 245 (n 38 each)
| Piece | Topic · hook | Posted (Baku) | Platform | Views | × median | Sends / view | Verdict |
|---|---|---|---|---|---|---|---|
| Ramiz Rövşən 80 | named AZ poet, birthday, "he wrote this film too" | 19 Dec 18:30 | YouTube | 5 303 | 4.3× | – | OUTLIER (TikTok 344 = 1.8×, IG 142 = 0.9×) |
| Rəşid Məmmədəliyev, Masters gold | named person wins world title | 20 Dec 18:30 | YouTube / TikTok † | 8 497 / 390 | 6.8× / 2.04× | TikTok 22 / 390 (5.6 %) | OUTLIER on both (IG 148 = 0.94×) |
| Van quake: 7 or 5.7? | event people felt, "which number is right" | 21 Dec 18:30 | IG † | 902 | 5.7× | 0 / 902 | OUTLIER (TikTok 118 = 0.62×, YT 1 196 = 0.96×) |
| Minimum wage 500 manat | everyday money, "how much reaches your hand" | 24 Dec 18:30 | YouTube / TikTok † | 6 061 / 524 | 4.9× / 2.7× | TikTok 7 / 524 (1.3 %) | OUTLIER on both (IG 190 = 1.2×) |
→ Pattern (≥ 2): **named Azerbaijani at the centre** = YouTube outlier (Rəşid, Rövşən) and TikTok outlier (Rəşid; before Sindarov, Babək). Counter-example: Babək YouTube 712 (0.57×). Van and Minimum wage are one-offs.
### Whyverse — 19:00 TREND — medians IG 134 · TikTok 162 · YouTube 191.5 (n 38 / 38 / 36)
| HBO Harry Potter GUESS | famous title + guess | 18 Dec 19:00 | YouTube | 935 | 4.9× | – | OUTLIER (IG 132 = 0.99×) |
| Sara Duterte removed, "first ever" | named person + first | 19 Dec 19:00 | YouTube / IG | 1 170 / 20 | 6.1× / 0.15× | 0 | YT OUTLIER, IG FLOP |
| OpenAI agents' wedding | tech oddity | 21 Dec 19:00 | IG | 13 | 0.10× | 0 | FLOP |
| Frankie Valli dies at 92 | famous name, death, "first Grammy at 90" | 22 Dec 19:00 | YouTube / IG | 921 / 21 | 4.8× / 0.16× | 0 | YT OUTLIER, IG FLOP |
| Clint Eastwood dies at 96 | famous name, death | 23 Dec 19:00 | IG | 12 | 0.09× | 0 | FLOP (YT not synced) |
### Whyverse — 03:00 — medians IG 139 · TikTok 148 · YouTube 212.5 (n 38 / 37 / 38)
| Google $1 B privacy settlement | money headline | 18 Dec 03:00 | IG | 65 | 0.47× | 0 | FLOP (YT 150 = 0.71×) |
| House of Lords, none elected | politics fact | 19 Dec 03:00 | IG | 53 | 0.38× | 0 | FLOP |
| Pigeon trick (ep16 cut) | psychology cut | 21 Dec 03:00 | YouTube | 23 | 0.11× | – | FLOP (IG 121 = 0.87×; YouTube had a confirmed Shorts views issue on 21 Dec) |
| World's loudest meow | animal record | 22 Dec 03:00 | IG | 38 | 0.27× | 0 | FLOP (YT 363 = 1.7×) |
→ Pattern (≥ 2): **famous name in the title** = Whyverse YouTube outlier (Duterte, Harry Potter, Valli; before Eisenkot, Naomi Whitehead). Counter-example: MacKenzie Scott 84.
→ The nature / sky / animals IG pattern of 20 Dec did not repeat (polar bears 175, meow 38). IG is falling for the whole account (weekly median 91 → 51).
→ Whyverse TikTok ≥ 2× the old median on every post again (386–604 since 11 Dec) = account level, not content outliers.
