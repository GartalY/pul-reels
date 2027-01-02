# Daily 3D video — how it works (Gartal, 28 Dec 2026)
2 Jan 2027 (AZ) = Səbayıl, done and scheduled. Nothing is locked now: follow the two orders below.
**EN ORDER (Gartal 1 Jan 2027: English page only USA, one state or place per video, 12:00 New York):** 3 Jan `en_crater_lake.md`, 5 Jan `en_niagara_1969.md`, 7 Jan `en_chicago_raised.md`, 9 Jan `en_st_helens.md`. Files marked PARKED are never used.
**AZ ORDER AFTER THAT (Gartal 1 Jan 2027: one named region per video):** 4 Jan `az_sheki_1772.md`, 6 Jan `az_batabat.md`, 8 Jan `az_xinaliq.md`, 10 Jan `az_mingecevir.md` (Mingəçevir had a 13:00 photo reel on 23 Dec, so it waits). These beat the "no repeats" rule. A change by Gartal in chat or in the newest RUNBOOK section wins. Older AZ ideas wait.
**One 3D video a day, alternating brands.** Days since 2026-12-29 (Asia/Baku): EVEN = bilirdinizmi_az 18:30 (Arif), ODD = Whyverse 12:00 New York, 21:00 Baku in winter (Kokoro af_heart).
29 Dec AZ (Caspian, scheduled) · 30 Dec EN · 31 Dec AZ · 1 Jan EN · …
Only the 05:23 Baku task builds 3D, and only for that same day, so two builds never overlap. On its off day each brand posts its usual photo reel with voice.
Never translate one brand's video for the other: each audience gets its own topic (Gartal: "something that they can actually be interested in").

**The bar:** `prototypes/3d_xezer_2026-12-28/` (approved). ONE continuous 3D world that changes step by step, a step counter, a live number, a strong first frame, camera always moving, loop end. three.js, 1080x1920, 60 fps.
Copy the engine from there: scene.js (renderer, sky, water + reflection, fog, bloom, grade, facades), film.js (keyed tracks, overlay), shoot.mjs (test stills), render.mjs (resumable 2 s segments, 2 workers), audio.py (mix).
- npm i three playwright-core in the work folder. About 0.8 s per 1080p frame per worker; a 60–70 s video needs about 40 min with 2 workers. Test at s=0.4–0.6 first, one contact sheet per 0.7 s, then render once.
- Colours passed into a Vector3 uniform give a black frame (use THREE.Color). Vertex colours are vec4 in the shader.
- Script: about 110–130 words, full connected sentences, 60–70 s. Subtitles: one sentence or clause per screen, at the voice's own times.
- ElevenLabs gives no word times for long texts: align with the pauses in the recording.
- Real buildings, ships, animals: collect several real photos first and compare side by side. Label the video "Sxematik 3D təsvir" / "Schematic 3D view".
- Sound: voice untouched (highpass 60, atempo 0.92 for Arif), effects at least 20 dB under the voice, soft, nothing constant, no hiss.
- Never show a year, number or building that is wrong for that moment.

## Lessons from 30 Dec 2026 (ocean depth, `3d/2026-12-30_ocean-depth/`)
- Start the final render with `setsid nohup … < /dev/null &` and wait in calls shorter than 10 minutes: a tool timeout kills plain background workers. Before joining, check that all segments exist (35 of 35) and that the length matches the voice.
- About 40 min for 68 s with 2 workers. Everything from script to schedule took about 1.5 h.
- Wikimedia search is often "too busy": use `generator=categorymembers` with a category name in fetch/queue.txt instead.
- A light that looks right on the submarine burns out whatever it points at: set lamp strength by looking at the target.
- Keep ropes, signs and bright subjects out of the title area (y under 560) and the subtitle bar (y 1430–1580).

## Lessons from 31 Dec 2026 (Göygöl, `3d/2026-12-31_goygol/`)
- Real landscapes: build from real height tiles + Sentinel-2 cloudless (see NOTES.md there). The lake, the scar and the slide track were all in the data.
- eleven_v4 returns word times now, so subtitles no longer need to be matched by ear.
- Check brightness jumps with the overlay off: a big number that ticks looks like a picture jump in the measurement.
- 5 s a frame per worker with 100,000 trees: start the render before 07:00.

## Lessons from 1 Jan 2027 (Lituya Bay, `3d/2027-01-01_lituya-wave/`)
- Water, slides and floods: calculate them (`sim.py`, 30 s) on the real terrain instead of drawing them. Tune one number to the measured fact, then check the others.
- Foam must leave gaps of blue: full white foam looks like snow. Smear the foam along the flow.
- Run `jump.py` on every finished segment: it finds pops of one frame that a contact sheet hides. Fade effects in and out, never switch them on.
- About 2 s a frame per worker, 75 min for 63 s. Everything from topic to schedule took 2 hours.
- `sim.py | head` or `prep2.py | head` stops the script early and leaves half-written data.

## Lessons from 2 Jan 2027 (Səbayıl, `3d/2027-01-02_sebayil/`)
- A real city is possible: OpenStreetMap building outlines through fetch/queue.txt + height tiles + Sentinel-2 (`geo.py`). Best for every place that local people know.
- Look for an excavation plan on Wikimedia for lost buildings, and for photos of real objects that can become relief (`slabs.py`).
- Before the hook is written, check what the place looks like TODAY. The idea said "sunken castle", but the ruins are an islet above the water, and that was the better hook.
- The camera can cross the water in one shot: draw the same moment twice, above and below, and wipe along a wavy line (`wipe` in film.js).
- Check every camera take-off frame by frame: a smooth track can still start too fast.
- Keep an unused outline point out of polygons (first = last point gives NaN and the mesh disappears without an error).
- 2.8 s a frame per worker, 1 h for 43 s, plus 35 min for repaired pieces. Run `jump.py` on the first pieces while the rest renders.
