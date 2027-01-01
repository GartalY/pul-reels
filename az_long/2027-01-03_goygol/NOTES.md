# Göygöl necə yaranıb? (long YouTube video #1, Sunday 3 Jan 2027, 20:00 Baku)
4:49, 1920x1080, 30 fps, 92.6 MB. Metricool id 498566041, uuid 2084192575468618919. Media: bilirdinizmi-media/long/2027-01-03_goygol_necedir_16x9.mp4 and long/2027-01-03_goygol_thumb.jpg.
Voice Arif, 514 words, 3,378 credits (591+579+662+679+867), about 6.6 a word. Sound -14.6 LUFS, peak -1.4 dBTP, effects 31 dB under the voice, voice_check max 0.33 dB, loudest effect in a voice gap -28.8 dB.
CREDITS: 32,176 before, 15,607 after the night. About 13,190 of the difference is NOT this video: the flow "bilirdinizmi_az - AI presenter test" ran the same night from another session. Daily voice until 31 Jan needs about 18,900.
## How it is made (reuse this for the next long video)
- `script.json` -> voice per chapter -> `get_voice.py` (word times) -> `voice.py` (speed 0.92, pauses, timeline) -> `srt.py`, `audio.py`.
- 3D: `film16.js` slices the finished Short world into 16:9 shots. Each shot = world time (tau) + its own camera. `shoot16.mjs` test stills, `info.mjs` label positions, `render16.mjs` clean clips (2 workers, 2.5-6 s a frame, 115 s of 3D took about 2 h).
- `maps.py`: relief maps of the whole country (z8) and Gəncə-Göygöl (z11). Ready for any other region: change the tile range.
- `film.py`: photos, maps, clips, labels, cards. Full film in about 8 minutes, so fix and re-render single 10 s pieces.
- `prev.mjs` style half-size stills (git history) let you check labels before the 3D render ends.
- Photos: branch fetch-azlong-0103. Wikimedia refuses fast batches: that branch's workflow waits 4 s and sends a User-Agent.
- Final file: two-pass x264 at 2,380 kbit/s keeps 4:49 under 95 MB. A longer video needs less 3D forest or a lower rate.
## Schematic, not known
Kəpəz and the valley before 1139, the speed of the slide and the filling, the lake floor. The model lake is about 2.3 km along the middle line; the published length (2,800 m) is used with "təxminən". Fish are enlarged (labelled). Water line Göygöl-Gəncə is schematic (labelled).
## Photos
Real places checked by file title and category. Two Göygöl-category photos were Maralgöl and were only used for Maralgöl. Havin HP's frozen Maralgöl photo keeps its own mark and is credited. Credits are on screen and in the description.
## Open
- Subtitles: goygol_az.srt has to be uploaded by hand in YouTube Studio (Metricool cannot).
- Thumbnail shows only if the channel is phone-verified.
