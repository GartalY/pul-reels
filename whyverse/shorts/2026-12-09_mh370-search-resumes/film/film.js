// "MH370: the search restarts, 12 years later" — Whyverse 19:00 Baku Short, Wed 9 Dec 2026. Pure function of time.
// Facts (2+ sources each): deep-sea search resumed 6 Dec 2026, ship Armada 86-05, southern Indian Ocean (IBTimes UK 7 Dec, gCaptain 7 Dec, Interesting Engineering 7 Dec);
// 239 people, vanished 8 March 2014 (IBTimes, gCaptain, IE); $70M "no find, no fee" (IBTimes, gCaptain, IE); 15,000 sq km target, up to 60 days intermittent
// (gCaptain, IBTimes, IE); earlier search by 26 countries (IBTimes, IE); main wreckage never found, debris washed ashore (gCaptain, IE); contract to 30 June 2027 (IBTimes, gCaptain).
// Look: SONAR DEEP — abyss teal-black + ONE aqua accent (#2FE3C4); persistent HUD (MH370 + days-missing counter + rotating sonar sweep),
// SONAR-RING cuts (B is revealed inside an expanding ring while A stays underneath, aqua ring edge), pulse rings, a 26-dot grid, a $70M count-up.
// (Yesterday: red tape ink-navy/red, vertical drop cuts; 7 Dec ballot ledger near-black/lime.) SOBER: no jokes, no hype.
import * as M from './lib/motion.js';
const { W, H, E, prog, lerp, spring, SPRING, font, text, clamp, TAU } = M;

const TIMING = {"dur": 25.49, "lines": [{"id": "l1", "t0": 0.1, "t1": 4.536, "words": [{"w": "Flight", "t": 0.13, "key": false, "br": false}, {"w": "MH370", "t": 0.744, "key": true, "br": false}, {"w": "vanished", "t": 1.766, "key": false, "br": true}, {"w": "with", "t": 2.543, "key": false, "br": false}, {"w": "239", "t": 2.993, "key": true, "br": false}, {"w": "people.", "t": 3.852, "key": false, "br": false}]}, {"id": "l2", "t0": 5.0, "t1": 7.166, "words": [{"w": "12", "t": 5.03, "key": true, "br": false}, {"w": "years", "t": 5.419, "key": true, "br": false}, {"w": "later,", "t": 5.756, "key": false, "br": false}, {"w": "the", "t": 6.111, "key": false, "br": false}, {"w": "hunt", "t": 6.345, "key": true, "br": false}, {"w": "is", "t": 6.63, "key": false, "br": false}, {"w": "back.", "t": 6.811, "key": true, "br": false}]}, {"id": "l3", "t0": 7.75, "t1": 11.126, "words": [{"w": "On", "t": 7.78, "key": false, "br": false}, {"w": "December", "t": 7.98, "key": true, "br": false}, {"w": "6,", "t": 8.523, "key": true, "br": false}, {"w": "a", "t": 8.8, "key": false, "br": false}, {"w": "ship", "t": 8.943, "key": false, "br": false}, {"w": "returned", "t": 9.257, "key": false, "br": true}, {"w": "to", "t": 9.799, "key": false, "br": false}, {"w": "the", "t": 9.999, "key": false, "br": false}, {"w": "Indian", "t": 10.256, "key": true, "br": false}, {"w": "Ocean.", "t": 10.685, "key": true, "br": false}]}, {"id": "l4", "t0": 11.75, "t1": 15.537, "words": [{"w": "26", "t": 11.78, "key": true, "br": false}, {"w": "countries", "t": 12.213, "key": true, "br": false}, {"w": "searched", "t": 12.819, "key": false, "br": false}, {"w": "before.", "t": 13.368, "key": false, "br": false}, {"w": "The", "t": 13.821, "key": false, "br": false}, {"w": "plane", "t": 14.081, "key": false, "br": false}, {"w": "was", "t": 14.456, "key": false, "br": false}, {"w": "never", "t": 14.716, "key": true, "br": false}, {"w": "found.", "t": 15.091, "key": true, "br": false}]}, {"id": "l5", "t0": 16.25, "t1": 19.535, "words": [{"w": "The", "t": 16.28, "key": false, "br": false}, {"w": "deal:", "t": 16.535, "key": false, "br": false}, {"w": "$70", "t": 16.867, "key": true, "br": false}, {"w": "million,", "t": 17.632, "key": true, "br": true}, {"w": "only", "t": 18.133, "key": true, "br": false}, {"w": "if", "t": 18.445, "key": false, "br": false}, {"w": "they", "t": 18.643, "key": false, "br": false}, {"w": "find", "t": 18.955, "key": true, "br": false}, {"w": "it.", "t": 19.267, "key": false, "br": false}]}, {"id": "l6", "t0": 20.5, "t1": 22.486, "words": [{"w": "Like", "t": 20.53, "key": true, "br": false}, {"w": "and", "t": 20.81, "key": false, "br": false}, {"w": "follow", "t": 21.04, "key": true, "br": false}, {"w": "Whyverse", "t": 21.422, "key": true, "br": false}, {"w": "for", "t": 21.906, "key": false, "br": false}, {"w": "more.", "t": 22.136, "key": false, "br": false}]}]};
const PHOTOS = {"mro1": {"src": "img/2026-12-09_W_mro1.jpg", "credit": "Kentaro Iemoto / CC BY-SA 2.0"}, "mro2": {"src": "img/2026-12-09_W_mro2.jpg", "credit": "Aero Icarus / CC BY-SA 2.0"}, "klia": {"src": "img/2026-12-09_W_klia.jpg", "credit": "Descon7 / CC BY-SA 3.0"}, "orion": {"src": "img/2026-12-09_W_orion.jpg", "credit": "U.S. Navy / public domain"}, "p8win": {"src": "img/2026-12-09_W_p8win.jpg", "credit": "U.S. Navy, Eric A. Pastor / public domain"}, "bow": {"src": "img/2026-12-09_W_bow.jpg", "credit": "ATSB, Chris Beerens / CC BY 4.0"}, "rough": {"src": "img/2026-12-09_W_rough.jpg", "credit": "ATSB, James Hancock / CC BY 4.0"}, "pinckney": {"src": "img/2026-12-09_W_pinckney.jpg", "credit": "U.S. Navy / public domain"}, "bluefin": {"src": "img/2026-12-09_W_bluefin.jpg", "credit": "U.S. Navy / public domain"}, "map": {"src": "img/2026-12-09_W_map.jpg", "credit": "Andrew Heneen / CC BY 4.0"}};
const BEAT = {"offset": 0.00043, "period": 0.75005};
const SHOTS = [{"k": "mro1", "t0": 0, "t1": 1.666, "z": [1.22, 1.38], "fx": 0.55, "fy": 0.5, "dark": 0.2}, {"k": "mro2", "t0": 1.666, "t1": 2.893, "z": [1.0, 1.12], "fx": 0.62, "fy": 0.5, "dark": 0.2}, {"k": "klia", "t0": 2.893, "t1": 5.0, "z": [1.0, 1.1], "fx": 0.5, "fy": 0.5, "dark": 0.3}, {"k": "orion", "t0": 5.0, "t1": 6.245, "z": [1.0, 1.12], "fx": 0.62, "fy": 0.5, "dark": 0.25}, {"k": "p8win", "t0": 6.245, "t1": 7.75, "z": [1.0, 1.1], "fx": 0.5, "fy": 0.4, "dark": 0.2}, {"k": "bow", "t0": 7.75, "t1": 9.157, "z": [1.0, 1.12], "fx": 0.5, "fy": 0.5, "dark": 0.25}, {"k": "rough", "t0": 9.157, "t1": 11.75, "z": [1.0, 1.1], "fx": 0.5, "fy": 0.5, "dark": 0.3}, {"k": "pinckney", "t0": 11.75, "t1": 13.721, "z": [1.0, 1.12], "fx": 0.66, "fy": 0.45, "dark": 0.45}, {"k": "bluefin", "t0": 13.721, "t1": 16.25, "z": [1.0, 1.1], "fx": 0.5, "fy": 0.5, "dark": 0.3}, {"k": "map", "t0": 16.25, "t1": 20.25, "z": [1.0, 1.15], "fx": 0.62, "fy": 0.55, "dark": 0.72}];
const STATES_IN = [{"at": null, "big": "MH370", "size": 240, "cap": "239 PEOPLE · 12 YEARS · STILL MISSING"}, {"at": 2.893, "big": "239 PEOPLE", "cap": "KUALA LUMPUR TO BEIJING · 8 MARCH 2014"}, {"at": 5.0, "big": "12 YEARS", "white": true, "cap": "THE SEARCH IS BACK ON"}, {"at": 7.75, "big": "6 DEC 2026", "white": true, "cap": "SHIP ARMADA 86-05 · SOUTHERN INDIAN OCEAN"}, {"at": 9.157, "big": "15,000 SQ KM", "cap": "TARGET AREA · UP TO 60 DAYS AT SEA"}, {"at": 11.75, "big": "26 COUNTRIES", "white": true, "cap": "SEARCHED THE OCEAN FROM 2014"}, {"at": 13.721, "big": "NEVER FOUND", "cap": "ONLY DEBRIS HAS WASHED ASHORE"}, {"at": 16.25, "big": "$70 MILLION", "count": true, "cap": "NO FIND, NO FEE · OCEAN INFINITY"}, {"at": 18.032999999999998, "big": "ONLY IF FOUND", "white": true, "cap": "$70 MILLION · DEAL RUNS TO 30 JUNE 2027"}];
const C = { bg: '#04121A', bg2: '#082430', ink: '#04121A', acc: '#2FE3C4', accL: '#5FF0D6', grey: '#9FB6BF', white: '#FFFFFF' };
const D = 'Display', UI = 'UI';
const s = M.FORMAT.safe, cx = W / 2;
const sp = (t, t0, cfg = SPRING.snappy) => (t < t0 ? 0 : spring(t - t0, cfg));
const pop = (t, t0) => Math.min(1.06, sp(t, t0, SPRING.bouncy));
const T = (w, n = 0) => { const m = TIMING.lines.flatMap((l) => l.words).filter((x) => x.w === w); return m[n] ? m[n].t : 0; };
const LT = (id) => TIMING.lines.find((l) => l.id === id);
const END = TIMING.dur;
const B = (t) => (t - BEAT.offset) / BEAT.period;
const BAR_Y = 1390;
const EC = LT('l6').t0 - 0.25;
const L3 = LT('l3').t0, L4 = LT('l4').t0, L5 = LT('l5').t0;
let IMGS = {}, BG = null;

// ---------------------------------------------------------------- persistent HUD: MH370 · days missing · sonar sweep
const DAYS = 4659; // 8 Mar 2014 → 9 Dec 2026
function hud(ctx, t) {
  if (t >= EC) return;
  const X0 = s.x + 40, X1 = W - s.x - 40, Y = 150;
  const g = E.outCubic(clamp(t / 1.6)), n = Math.round(DAYS * g);
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.85)'; ctx.shadowBlur = 14;
  ctx.fillStyle = C.acc; ctx.beginPath(); ctx.arc(X0 + 10, Y - 58, 9 * (1 + 0.25 * Math.sin(t * 5)), 0, TAU); ctx.fill();
  text(ctx, 'MH370', X0 + 34, Y - 44, font(40, 800, UI), C.white, 'left', 3);
  text(ctx, 'MISSING', X0 + 200, Y - 44, font(28, 700, UI), 'rgba(255,255,255,0.72)', 'left', 2);
  text(ctx, n.toLocaleString('en-US') + ' DAYS', X0, Y + 34, font(64, 700, D), C.accL, 'left');
  ctx.shadowBlur = 0;
  // sonar sweep (top-right)
  const R = 78, sx = X1 - R, sy = Y - 4;
  ctx.strokeStyle = 'rgba(47,227,196,0.55)'; ctx.lineWidth = 2;
  for (const r of [R, R * 0.66, R * 0.33]) { ctx.beginPath(); ctx.arc(sx, sy, r, 0, TAU); ctx.stroke(); }
  ctx.beginPath(); ctx.moveTo(sx - R, sy); ctx.lineTo(sx + R, sy); ctx.moveTo(sx, sy - R); ctx.lineTo(sx, sy + R); ctx.stroke();
  const a = t * 2.2;
  const gr = ctx.createConicGradient ? ctx.createConicGradient(a - 0.9, sx, sy) : null;
  if (gr) { gr.addColorStop(0, 'rgba(47,227,196,0)'); gr.addColorStop(0.14, 'rgba(47,227,196,0.55)'); gr.addColorStop(0.1401, 'rgba(47,227,196,0)'); gr.addColorStop(1, 'rgba(47,227,196,0)');
    ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(sx, sy, R, 0, TAU); ctx.fill(); }
  ctx.strokeStyle = C.acc; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(sx + Math.cos(a) * R, sy + Math.sin(a) * R); ctx.stroke();
  ctx.restore();
}
// ---------------------------------------------------------------- photos: full-bleed, Ken Burns, SONAR-RING cuts
function shot(ctx, sh, t) {
  const im = IMGS[sh.k]; if (!im) return;
  const p = prog(t, sh.t0 - 0.3, sh.t1 + 0.3); const z = sh.z[0] * (sh.z[1] / sh.z[0]) ** p;
  M.cover(ctx, im, 0, 0, W, H, { fx: sh.fx, fy: sh.fy, zoom: z });
  if (sh.dark) { ctx.fillStyle = `rgba(4,18,26,${sh.dark})`; ctx.fillRect(0, 0, W, H); }
}
function grade(ctx) {
  const g = ctx.createLinearGradient(0, H - 900, 0, H); g.addColorStop(0, 'rgba(4,18,26,0)'); g.addColorStop(0.55, 'rgba(4,18,26,0.74)'); g.addColorStop(1, 'rgba(4,18,26,0.96)');
  ctx.fillStyle = g; ctx.fillRect(0, H - 900, W, 900);
  const g2 = ctx.createLinearGradient(0, 0, 0, 780); g2.addColorStop(0, 'rgba(4,18,26,0.92)'); g2.addColorStop(0.65, 'rgba(4,18,26,0.6)'); g2.addColorStop(1, 'rgba(4,18,26,0)');
  ctx.fillStyle = g2; ctx.fillRect(0, 0, W, 780);
  const g3 = ctx.createLinearGradient(0, 640, 0, H); g3.addColorStop(0, 'rgba(4,18,26,0)'); g3.addColorStop(0.22, 'rgba(4,18,26,0.4)'); g3.addColorStop(0.5, 'rgba(4,18,26,0.6)'); g3.addColorStop(1, 'rgba(4,18,26,0.8)');
  ctx.fillStyle = g3; ctx.fillRect(0, 640, W, H - 640);
}
function photos(ctx, t) {
  const i = SHOTS.findIndex((x) => t >= x.t0 && t < x.t1); if (i < 0) return false;
  const cur = SHOTS[i], prev = SHOTS[i - 1];
  const joined = prev && Math.abs(prev.t1 - cur.t0) < 0.01;
  const p = joined ? E.inOutCubic(prog(t, cur.t0, cur.t0 + 0.34)) : 1;
  ctx.fillStyle = C.bg; ctx.fillRect(0, 0, W, H);
  if (p < 1) { // sonar ring: B grows inside a circle from the centre over A, aqua ring at the edge
    const r = 40 + p * Math.hypot(W, H) * 0.56, oy = 860;
    shot(ctx, prev, t);
    ctx.save(); ctx.beginPath(); ctx.arc(cx, oy, r, 0, TAU); ctx.clip(); shot(ctx, cur, t); ctx.restore();
    ctx.strokeStyle = C.acc; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(cx, oy, r, 0, TAU); ctx.stroke();
    ctx.strokeStyle = 'rgba(47,227,196,0.35)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(cx, oy, r * 0.82, 0, TAU); ctx.stroke();
  } else shot(ctx, cur, t);
  grade(ctx);
  const ph = PHOTOS[cur.k];
  if (ph && ph.credit) text(ctx, 'Photo: ' + ph.credit, s.x + 14, 1545, font(22, 700, UI), 'rgba(232,236,244,0.85)', 'left');
  return true;
}
// ---------------------------------------------------------------- sonar pulse rings during the ship line (graphic only)
function pulses(ctx, t) {
  const a = E.outCubic(prog(t, L3, L3 + 0.3)) * (1 - E.inCubic(prog(t, L4 - 0.3, L4)));
  if (a <= 0) return;
  ctx.save();
  for (let k = 0; k < 3; k++) { const ph = ((t - L3) * 0.7 + k / 3) % 1; const r = 120 + ph * 620;
    ctx.globalAlpha = a * (1 - ph) * 0.8; ctx.strokeStyle = C.acc; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(cx, 1180, r, Math.PI * 1.08, Math.PI * 1.92); ctx.stroke(); }
  ctx.globalAlpha = a; ctx.fillStyle = C.acc; ctx.beginPath(); ctx.arc(cx, 1180, 14 + 3 * Math.sin(t * 8), 0, TAU); ctx.fill();
  ctx.restore();
}
// ---------------------------------------------------------------- 26 dots (one per country), lighting one by one
function dots(ctx, t) {
  const tN = T('never');
  const a = E.outCubic(prog(t, L4, L4 + 0.3)) * (1 - E.inCubic(prog(t, tN - 0.6, tN - 0.3)));
  if (a <= 0) return;
  const t0 = T('26'), t1 = T('before.') + 0.2, n = Math.floor(26 * clamp((t - t0) / (t1 - t0)) + (t >= t0 ? 1 : 0));
  const cols = 9, gap = 86, x0 = cx - ((cols - 1) * gap) / 2, y0 = 770;
  ctx.save(); ctx.globalAlpha = a;
  for (let i = 0; i < 26; i++) { const r = Math.floor(i / cols), c = i % cols; const x = x0 + c * gap, y = y0 + r * gap;
    const on = i < n, k = on ? Math.min(1, sp(t, t0 + (i / 26) * (t1 - t0), SPRING.bouncy)) : 0;
    ctx.strokeStyle = 'rgba(255,255,255,0.4)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(x, y, 24, 0, TAU); ctx.stroke();
    if (k > 0) { ctx.fillStyle = C.acc; ctx.beginPath(); ctx.arc(x, y, 24 * k, 0, TAU); ctx.fill(); } }
  ctx.restore();
}
// ---------------------------------------------------------------- the card: big value + caption (one text element at a time)
const STATES = STATES_IN.map((x) => ({ ...x, t: x.at === null ? -1 : x.at }));
const state = (t) => { let i = 0; STATES.forEach((x, j) => { if (t >= x.t) i = j; }); return i; };
function card(ctx, t) {
  if (t >= EC) return;
  const i = state(t), S = STATES[i];
  if (S.hide) return;
  const k = i === 0 ? 1 : E.outCubic(prog(t, S.t, S.t + 0.25));
  const top = S.top || 330;
  let big = S.big;
  if (S.count) { const g = E.outCubic(clamp((t - S.t - 0.1) / 0.9)); big = '$' + Math.round(70 * g) + ' MILLION'; }
  const f = M.fitSize(ctx, S.big, 700, D, W - 2 * s.x - 40, S.size || 200);
  ctx.save(); ctx.translate(cx, top + 120 + (1 - k) * 60); ctx.globalAlpha = Math.min(1, k * 1.4); ctx.shadowColor = 'rgba(0,0,0,0.9)'; ctx.shadowBlur = 34;
  text(ctx, big, 0, 75 + (f - 200) * 0.3, font(f, 700, D), S.white ? C.white : C.accL, 'center'); ctx.restore();
  if (!S.cap) return;
  const ca = i === 0 ? 1 : clamp((t - S.t - 0.12) / 0.22);
  ctx.save(); ctx.globalAlpha = ca; const f2 = M.fitSize(ctx, S.cap, 800, UI, W - 2 * s.x - 60, 46, 0.03);
  ctx.shadowColor = 'rgba(0,0,0,0.9)'; ctx.shadowBlur = 16; text(ctx, S.cap, cx, top + 292, font(f2, 800, UI), C.white, 'center', 3); ctx.restore();
  const w = (W - 2 * s.x - 260) * (i === 0 ? 1 : E.outCubic(clamp((t - Math.max(0, S.t) - 0.1) / 0.35)));
  ctx.fillStyle = C.acc; ctx.fillRect(cx - w / 2, top + 318, w, 6);
}
// ---------------------------------------------------------------- end card
function endCard(ctx, t) {
  ctx.drawImage(BG, 0, 0);
  const p = E.outCubic(prog(t, EC - 0.05, EC + 0.35)); ctx.save(); M.zoomAbout(ctx, 1.15 - 0.15 * p, cx, H / 2); ctx.globalAlpha = p;
  text(ctx, 'MH370  ·  SEARCH RESUMED 6 DEC 2026', cx, 330, font(38, 800, UI), C.accL, 'center', 3);
  text(ctx, 'WHYVERSE', cx, 520, font(150, 700, D), C.white, 'center');
  text(ctx, 'big questions, visual answers', cx, 600, font(40, 800, UI), C.grey, 'center');
  const btn = (lab, x, y, t0, bg, fg) => { const k = pop(t, t0); if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
    ctx.fillStyle = bg; M.rrect(ctx, -200, -70, 400, 140, 70); ctx.fill(); text(ctx, lab, 0, 26, font(70, 800, UI), fg, 'center'); ctx.restore(); };
  btn('LIKE', cx - 220, 790, T('Like'), C.white, C.ink);
  btn('FOLLOW', cx + 220, 790, T('follow'), C.acc, C.ink);
  const k = sp(t, T('more.') + 0.1);
  if (k > 0) { ctx.save(); ctx.globalAlpha = p * Math.min(1, k); ctx.translate(cx, 1010 + (1 - k) * 40);
    ctx.fillStyle = 'rgba(255,255,255,0.06)'; M.rrect(ctx, -470, -80, 940, 190, 20); ctx.fill(); ctx.strokeStyle = C.acc; ctx.lineWidth = 4; ctx.stroke();
    ctx.save(); ctx.translate(-390, 14); ctx.fillStyle = C.acc; ctx.fillRect(-40, -26, 80, 52); ctx.strokeStyle = C.bg; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(-40, -26); ctx.lineTo(0, 6); ctx.lineTo(40, -26); ctx.stroke(); ctx.restore();
    text(ctx, 'Send this to the friend who', 50, -4, font(44, 800, UI), C.white, 'center');
    text(ctx, 'loves unsolved mysteries', 50, 56, font(44, 800, UI), C.accL, 'center');
    ctx.restore(); }
  text(ctx, 'Sources: IBTimes UK · gCaptain · Interesting Engineering · 7 Dec 2026', cx, 1545, font(25, 700, UI), 'rgba(159,182,191,0.9)', 'center');
  ctx.restore();
}
// ---------------------------------------------------------------- fixed subtitle bar (lower third), phrase chunks, never moves
const CHUNKS = (() => {
  const out = [];
  for (const L of TIMING.lines) {
    const sents = []; let cur = [];
    L.words.forEach((w) => { cur.push(w); if (w.br || /[.!?:]$/.test(w.w) || (/,$/.test(w.w) && cur.length >= 3)) { sents.push(cur); cur = []; } }); if (cur.length) sents.push(cur);
    for (const S of sents) { const n = Math.ceil(S.length / 6), per = Math.ceil(S.length / n);
      for (let i = 0; i < S.length; i += per) out.push({ t0: Math.max(0, S[i].t - 0.08) * (out.length ? 1 : 0), words: S.slice(i, i + per) }); }
  }
  for (let i = out.length - 1; i > 0; i--) { const c = out[i], p = out[i - 1];
    const sameLine = TIMING.lines.some((l) => l.words.includes(c.words[0]) && l.words.includes(p.words[0]));
    if (c.words.length <= 2 && sameLine && p.words.length + c.words.length <= 6) { p.words = p.words.concat(c.words); out.splice(i, 1); } }
  out.forEach((c, i) => { const L = TIMING.lines.find((l) => l.words.includes(c.words[c.words.length - 1]));
    const next = out[i + 1]; c.t1 = next ? Math.min(next.t0, L.t1 + 0.7) : Math.min(END, L.t1 + 0.9); });
  return out;
})();
function subtitles(ctx, t) {
  const c = CHUNKS.find((x) => t >= x.t0 && t < x.t1); if (!c) return;
  const gap = 16, maxW = s.w - 100; let fs = 58, widths, lines;
  for (; fs >= 40; fs -= 2) { ctx.font = font(fs, 800, UI);
    widths = c.words.map((w) => ctx.measureText(w.w).width);
    const total = widths.reduce((a, b) => a + b, 0) + gap * (c.words.length - 1);
    lines = [[0, c.words.length]]; let bd = total;
    if (total > maxW) { let best = 1; bd = 1e9; for (let k = 1; k < c.words.length; k++) { const a = widths.slice(0, k).reduce((p, q) => p + q, 0) + gap * (k - 1);
        const b = total - a - gap; const d = Math.max(a, b); if (d < bd) { bd = d; best = k; } } lines = [[0, best], [best, c.words.length]]; }
    if (bd <= maxW) break; }
  const lh = 72, h = lines.length * lh + 40;
  ctx.fillStyle = 'rgba(4,10,12,0.9)'; M.rrect(ctx, s.x + 10, BAR_Y - h / 2, s.w - 20, h, 18); ctx.fill();
  lines.forEach(([a, b], li) => {
    const lw = widths.slice(a, b).reduce((p, q) => p + q, 0) + gap * (b - a - 1); let x = cx - lw / 2;
    const y = BAR_Y - h / 2 + 20 + lh * li + 52;
    for (let i = a; i < b; i++) { const w = c.words[i]; ctx.fillStyle = w.key ? C.accL : C.white; ctx.textAlign = 'left'; ctx.fillText(w.w, x, y); x += widths[i] + gap; }
  });
}
const CUT = (t) => [B(t), 'cut', 'whoosh', { len: 0.25, from: 500, to: 1300 }];
const TICK = (t) => [B(t), 'value', 'tick'];
const HITS = [
  [B(0.03), 'hook', 'thud'],
  ...SHOTS.slice(1).filter((x, i) => Math.abs(SHOTS[i].t1 - x.t0) < 0.01).map((x) => CUT(x.t0)),
  ...STATES.slice(1).filter((x) => !x.hide && !SHOTS.some((sh) => Math.abs(sh.t0 - x.t) < 0.15)).map((x) => TICK(x.t)),
  [B(T('26')), 'dots', 'pop'],
  [B(T('only') - 0.1), 'only', 'thud'],
  [B(EC - 0.05), 'end', 'whoosh', { len: 0.3, from: 500, to: 1300 }], [B(T('Like')), 'LIKE', 'click'], [B(T('follow')), 'FOLLOW', 'pop'], [B(T('more.') + 0.1), 'send', 'click'],
];
const images = {}; for (const k of Object.keys(PHOTOS)) images[k] = PHOTOS[k].src;
M.film({
  fonts: [font(40, 700, D), font(40, 800, UI)], samples: 5, images, hits: HITS,
  init(ctx, IMG) { IMGS = IMG;
    BG = document.createElement('canvas'); BG.width = W; BG.height = H; const d = BG.getContext('2d');
    const g = d.createLinearGradient(0, 0, 0, H); g.addColorStop(0, C.bg); g.addColorStop(1, C.bg2); d.fillStyle = g; d.fillRect(0, 0, W, H);
    const r = d.createRadialGradient(cx, 700, 40, cx, 700, 900); r.addColorStop(0, 'rgba(47,227,196,0.10)'); r.addColorStop(1, 'rgba(47,227,196,0)'); d.fillStyle = r; d.fillRect(0, 0, W, H); },
  draw(ctx, u, t) {
    if (t < EC) {
      if (!photos(ctx, t)) ctx.drawImage(BG, 0, 0);
      pulses(ctx, t); dots(ctx, t);
      hud(ctx, t); card(ctx, t);
    } else endCard(ctx, t);
    subtitles(ctx, t);
  },
});
