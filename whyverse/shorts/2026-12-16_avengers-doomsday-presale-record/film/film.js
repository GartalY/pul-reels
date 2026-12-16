// "Avengers: Doomsday breaks the presale record" — Whyverse 19:00 Baku Short, Wed 16 Dec 2026. Look: PREMIERE NIGHT (near-black + one emerald accent,
// persistent PRESALE TRACKER meter with ENDGAME / BRAND NEW DAY markers, ticket-tear cuts, presale bar chart). Facts: Collider/Yahoo 15 Dec (Global Box Office est.),
// Koimoi, Deadline (Nov, $100M+), The Main Street Mouse 12 Dec (opens US 18 Dec). Template from 14 Dec Naomi Whitehead. Pure function of time.
import * as M from './lib/motion.js';
const { W, H, E, prog, lerp, spring, SPRING, font, text, clamp, TAU } = M;
const TIMING = {"dur": 27.39, "lines": [{"id": "l1", "t0": 0.1, "t1": 5.289, "words": [{"w": "$160", "t": 0.13, "key": true, "br": false}, {"w": "million", "t": 1.124, "key": true, "br": false}, {"w": "in", "t": 1.728, "key": false, "br": false}, {"w": "tickets,", "t": 1.976, "key": false, "br": false}, {"w": "before", "t": 2.77, "key": false, "br": false}, {"w": "Avengers:", "t": 3.185, "key": true, "br": true}, {"w": "Doomsday", "t": 4.15, "key": true, "br": false}, {"w": "opens.", "t": 4.785, "key": false, "br": false}]}, {"id": "l2", "t0": 6.0, "t1": 9.464, "words": [{"w": "Trackers", "t": 6.03, "key": false, "br": false}, {"w": "call", "t": 6.514, "key": false, "br": false}, {"w": "it", "t": 6.795, "key": false, "br": false}, {"w": "the", "t": 6.973, "key": false, "br": false}, {"w": "biggest", "t": 7.203, "key": true, "br": false}, {"w": "presale", "t": 7.636, "key": true, "br": false}, {"w": "in", "t": 8.23, "key": false, "br": false}, {"w": "US", "t": 8.41, "key": false, "br": false}, {"w": "history.", "t": 8.86, "key": false, "br": false}]}, {"id": "l3", "t0": 10.0, "t1": 13.594, "words": [{"w": "Bigger", "t": 10.03, "key": false, "br": false}, {"w": "than", "t": 10.397, "key": false, "br": false}, {"w": "Spider-Man:", "t": 10.666, "key": true, "br": false}, {"w": "Brand", "t": 11.45, "key": false, "br": false}, {"w": "New", "t": 11.752, "key": false, "br": false}, {"w": "Day.", "t": 11.961, "key": false, "br": false}, {"w": "Bigger", "t": 12.53, "key": false, "br": false}, {"w": "than", "t": 12.872, "key": false, "br": false}, {"w": "Endgame.", "t": 13.123, "key": true, "br": false}]}, {"id": "l4", "t0": 14.25, "t1": 20.144, "words": [{"w": "The", "t": 14.28, "key": false, "br": false}, {"w": "twist:", "t": 14.534, "key": true, "br": false}, {"w": "Robert", "t": 15.14, "key": true, "br": false}, {"w": "Downey", "t": 15.574, "key": true, "br": false}, {"w": "Jr.", "t": 16.007, "key": true, "br": false}, {"w": "is", "t": 16.21, "key": false, "br": false}, {"w": "back,", "t": 16.412, "key": false, "br": false}, {"w": "not", "t": 17.25, "key": false, "br": false}, {"w": "as", "t": 17.55, "key": false, "br": false}, {"w": "Iron", "t": 17.783, "key": false, "br": false}, {"w": "Man,", "t": 18.15, "key": false, "br": false}, {"w": "but", "t": 18.57, "key": false, "br": false}, {"w": "as", "t": 18.767, "key": false, "br": false}, {"w": "the", "t": 18.921, "key": false, "br": false}, {"w": "villain,", "t": 19.118, "key": false, "br": false}, {"w": "Doctor", "t": 19.49, "key": true, "br": false}, {"w": "Doom.", "t": 19.819, "key": true, "br": false}]}, {"id": "l5", "t0": 21.0, "t1": 22.986, "words": [{"w": "Like", "t": 21.03, "key": true, "br": false}, {"w": "and", "t": 21.308, "key": false, "br": false}, {"w": "follow", "t": 21.535, "key": true, "br": false}, {"w": "Whyverse", "t": 21.914, "key": true, "br": false}, {"w": "for", "t": 22.395, "key": false, "br": false}, {"w": "more.", "t": 22.622, "key": false, "br": false}]}]};
const PHOTOS = {"audience": {"src": "img/audience.jpg", "name": "", "credit": "Jake Hills / Unsplash"}, "marquee": {"src": "img/marquee.jpg", "name": "", "credit": "Justin Campbell / Unsplash"}, "russo": {"src": "img/russo.jpg", "name": "Directors Joe & Anthony Russo, 2019", "credit": "Gage Skidmore / CC BY-SA 2.0"}, "neon": {"src": "img/neon.jpg", "name": "", "credit": "Kitty Hutchinson / Unsplash"}, "seats": {"src": "img/seats.jpg", "name": "", "credit": "Rafi Mohammed / Unsplash"}, "holland": {"src": "img/holland.jpg", "name": "Tom Holland, Spider-Man", "credit": "Gage Skidmore / CC BY-SA 3.0"}, "rdj14": {"src": "img/rdj14.jpg", "name": "Robert Downey Jr., 2014", "credit": "Gage Skidmore / CC BY-SA 2.0"}, "cast10": {"src": "img/cast10.jpg", "name": "Downey Jr. (left) with the Avengers cast, 2010", "credit": "rwoan / CC BY-SA 2.0"}, "rdj09": {"src": "img/rdj09.jpg", "name": "Robert Downey Jr., 2009", "credit": "Jasmin Hunter / CC BY 2.0"}, "bars": {"name": "", "credit": ""}};
const BEAT = {"offset": 0.00195, "period": 0.46874};
const SHOTS = [{"k": "audience", "t0": 0, "t1": 2.72, "z": [1.05, 1.18], "fx": 0.5, "fy": 0.55, "dark": 0.1, "fit": 0, "tint": 0}, {"k": "marquee", "t0": 2.72, "t1": 4.1, "z": [1.3, 1.42], "fx": 0.5, "fy": 0.82, "dark": 0.1, "fit": 0, "tint": 0}, {"k": "russo", "t0": 4.1, "t1": 5.98, "z": [1.0, 1.06], "fx": 0.5, "fy": 0.42, "dark": 0, "fit": 1, "tint": 0}, {"k": "neon", "t0": 5.98, "t1": 8.18, "z": [1.0, 1.12], "fx": 0.6, "fy": 0.4, "dark": 0.1, "fit": 0, "tint": 0}, {"k": "seats", "t0": 8.18, "t1": 9.98, "z": [1.0, 1.1], "fx": 0.5, "fy": 0.5, "dark": 0, "fit": 0, "tint": 0}, {"k": "holland", "t0": 9.98, "t1": 12.48, "z": [1.0, 1.08], "fx": 0.5, "fy": 0.3, "dark": 0, "fit": 0, "tint": 0}, {"k": "bars", "t0": 12.48, "t1": 15.09, "z": [1, 1], "fx": 0.5, "fy": 0.5, "dark": 0, "fit": 0, "tint": 0}, {"k": "rdj14", "t0": 15.09, "t1": 17.2, "z": [1.0, 1.1], "fx": 0.45, "fy": 0.3, "dark": 0.0, "fit": 0, "tint": 0}, {"k": "cast10", "t0": 17.2, "t1": 18.52, "z": [1.0, 1.06], "fx": 0.07, "fy": 0.45, "dark": 0.05, "fit": 0, "tint": 0}, {"k": "rdj09", "t0": 18.52, "t1": 20.75, "z": [1.0, 1.12], "fx": 0.5, "fy": 0.28, "dark": 0.15, "fit": 0, "tint": 1}];
const STATES_IN = [{"at": null, "big": "$160M", "size": 300, "cap": "IN TICKETS · BEFORE IT OPENS"}, {"at": 2.72, "big": "AVENGERS: DOOMSDAY", "white": true, "size": 140, "cap": "MARVEL · DIRECTED BY THE RUSSO BROTHERS"}, {"at": 4.1000000000000005, "big": "OPENS FRIDAY", "size": 170, "cap": "IN US CINEMAS · 18 DECEMBER"}, {"at": 5.98, "big": "BIGGEST PRESALE", "size": 150, "cap": "US OPENING WEEKEND · TRACKER ESTIMATE"}, {"at": 8.18, "big": "US RECORD", "white": true, "size": 200, "cap": "PER GLOBAL BOX OFFICE"}, {"at": 9.98, "big": "BRAND NEW DAY", "white": true, "size": 160, "cap": "SPIDER-MAN · $150M PRESALES"}, {"at": 12.479999999999999, "hide": true}, {"at": 15.09, "big": "ROBERT DOWNEY JR.", "size": 140, "cap": "IRON MAN · 2008 TO 2019"}, {"at": 17.2, "big": "IRON MAN", "white": true, "x": true, "size": 200, "cap": "NOT THIS TIME"}, {"at": 18.52, "big": "DOCTOR DOOM", "size": 170, "cap": "THE VILLAIN"}];
const C = { bg: '#07090C', bg2: '#0E1A14', ink: '#07090C', acc: '#39E58C', accL: '#8DF5BE', grey: '#C9D3CC', white: '#FFFFFF' };
const D = 'Display', UI = 'UI';
const s = M.FORMAT.safe, cx = W / 2;
const sp = (t, t0, cfg = SPRING.snappy) => (t < t0 ? 0 : spring(t - t0, cfg));
const pop = (t, t0) => Math.min(1.06, sp(t, t0, SPRING.bouncy));
const T = (w, n = 0) => { const m = TIMING.lines.flatMap((l) => l.words).filter((x) => x.w === w); return m[n] ? m[n].t : 0; };
const LT = (id) => TIMING.lines.find((l) => l.id === id);
const END = TIMING.dur;
const B = (t) => (t - BEAT.offset) / BEAT.period;
const BAR_Y = 1390;
const EC = LT('l5').t0 - 0.25;
let IMGS = {}, BG = null; const BLUR = {};

// ---------------------------------------------------------------- PRESALE TRACKER: persistent meter $0 -> $160M with record markers
const MAXV = 200, MARK = [[130, 'ENDGAME'], [150, 'SPIDER-MAN']];
const tRun0 = LT('l2').t0, tRun1 = T('Endgame.') + 0.4;
function val(t) {
  if (t < tRun0 - 0.1) return 160;
  if (t < tRun0 + 0.35) return lerp(160, 0, E.inOutCubic(prog(t, tRun0 - 0.1, tRun0 + 0.35)));
  return lerp(0, 160, E.inOutSine(prog(t, tRun0 + 0.35, tRun1)));
}
const tPass = (v) => tRun0 + 0.35 + (tRun1 - tRun0 - 0.35) * (Math.acos(1 - 2 * v / 160) / Math.PI);
function hud(ctx, t) {
  if (t >= EC) return;
  const v = val(t), X0 = 110, X1 = W - 110, LY = 240, px = (q) => lerp(X0, X1, clamp(q / MAXV));
  ctx.save();
  text(ctx, 'PRESALE TRACKER  ·  US OPENING WEEKEND', cx, 112, font(29, 800, UI), 'rgba(236,244,239,0.92)', 'center', 3);
  ctx.fillStyle = 'rgba(7,9,12,0.66)'; M.rrect(ctx, 50, 145, W - 100, 160, 26); ctx.fill();
  ctx.fillStyle = 'rgba(236,244,239,0.18)'; M.rrect(ctx, X0, LY - 12, X1 - X0, 24, 12); ctx.fill();
  ctx.fillStyle = C.acc; M.rrect(ctx, X0, LY - 12, Math.max(24, px(v) - X0), 24, 12); ctx.fill();
  for (const [q, lab] of MARK) { const on = v >= q; ctx.fillStyle = on ? C.white : 'rgba(236,244,239,0.5)'; ctx.fillRect(px(q) - 2, LY - 26, 4, 52);
    text(ctx, lab + ' $' + q + 'M', px(q) + (q === 150 ? 10 : -10), LY + 54, font(24, 800, UI), on ? C.white : 'rgba(236,244,239,0.6)', q === 150 ? 'left' : 'right', 1); }
  text(ctx, '$' + Math.round(v) + 'M', X0 - 4, 206, font(50, 700, D), C.accL, 'left');
  if (v >= 159.5) { const k = t < tRun0 ? 1 : sp(t, tRun1 - 0.05); ctx.save(); ctx.translate(X1, 196); ctx.scale(k, k); ctx.fillStyle = C.acc; M.rrect(ctx, -190, -34, 190, 52, 10); ctx.fill();
    text(ctx, 'RECORD', -95, 6, font(32, 800, UI), C.ink, 'center', 3); ctx.restore(); }
  ctx.restore();
}
// ---------------------------------------------------------------- the data chart: US opening-weekend presales (bars grow, running numbers)
const BARS = [['AVENGERS: ENDGAME', '2019', 130], ['SPIDER-MAN: BRAND NEW DAY', '2026', 150], ['AVENGERS: DOOMSDAY', '2026 · ESTIMATE', 160]];
function bars(ctx, t, t0) {
  ctx.drawImage(BG, 0, 0);
  text(ctx, 'US OPENING-WEEKEND PRESALES', cx, 470, font(38, 800, UI), C.grey, 'center', 3);
  const BX = 120, BW = W - 240, top = 570;
  BARS.forEach(([n, sub, v], i) => {
    const k = E.outCubic(prog(t, t0 + 0.15 * i, t0 + 0.15 * i + 0.9)), y = top + i * 220, w = BW * (v / 170) * k;
    text(ctx, n, BX, y, font(42, 800, UI), i === 2 ? C.accL : C.white, 'left', 2);
    text(ctx, sub, BX, y + 44, font(29, 700, UI), C.grey, 'left', 2);
    ctx.fillStyle = i === 2 ? C.acc : 'rgba(236,244,239,0.72)'; M.rrect(ctx, BX, y + 66, Math.max(8, w), 72, 14); ctx.fill();
    if (k > 0.05) text(ctx, '$' + Math.floor(v * k) + 'M', BX + Math.max(8, w) - 18, y + 126, font(56, 700, D), C.ink, 'right');
  });
  text(ctx, 'Source: Global Box Office estimates, via Collider', cx, 1240, font(24, 700, UI), 'rgba(201,211,204,0.85)', 'center');
}
// ---------------------------------------------------------------- photos: full-bleed, Ken Burns, METEOR WIPE cuts
function shot(ctx, sh, t) {
  if (sh.k === 'bars') { bars(ctx, t, sh.t0); return; }
  const im = IMGS[sh.k]; if (!im) return;
  const p = prog(t, sh.t0 - 0.3, sh.t1 + 0.3); const z = sh.z[0] * (sh.z[1] / sh.z[0]) ** p;
  if (sh.fit) { ctx.drawImage(BLUR[sh.k], 0, 0, W, H); const sc = Math.min((W - 40) / im.width, 1100 / im.height) * (z / sh.z[0]) ** 0.5, w = im.width * sc, h = im.height * sc;
    ctx.drawImage(im, cx - w / 2, (sh.fy || 0.42) * H - h / 2, w, h); }
  else M.cover(ctx, im, 0, 0, W, H, { fx: sh.fx + (sh.pan || 0) * p, fy: sh.fy, zoom: z });
  if (sh.dark) { ctx.fillStyle = `rgba(7,9,12,${sh.dark})`; ctx.fillRect(0, 0, W, H); }
  if (sh.tint) { ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = 'rgb(120,235,170)'; ctx.fillRect(0, 0, W, H); ctx.restore(); }
}
function grade(ctx) {
  const g = ctx.createLinearGradient(0, H - 860, 0, H); g.addColorStop(0, 'rgba(7,9,12,0)'); g.addColorStop(0.5, 'rgba(7,9,12,0.72)'); g.addColorStop(1, 'rgba(7,9,12,0.96)');
  ctx.fillStyle = g; ctx.fillRect(0, H - 860, W, 860);
  const g4 = ctx.createLinearGradient(0, 800, 0, 1180); g4.addColorStop(0, 'rgba(7,9,12,0)'); g4.addColorStop(0.4, 'rgba(7,9,12,0.4)'); g4.addColorStop(0.8, 'rgba(7,9,12,0.4)'); g4.addColorStop(1, 'rgba(7,9,12,0)'); ctx.fillStyle = g4; ctx.fillRect(0, 800, W, 380);
  const g2 = ctx.createLinearGradient(0, 0, 0, 480); g2.addColorStop(0, 'rgba(7,9,12,0.85)'); g2.addColorStop(0.5, 'rgba(7,9,12,0.45)'); g2.addColorStop(1, 'rgba(7,9,12,0)');
  ctx.fillStyle = g2; ctx.fillRect(0, 0, W, 480);
}
function photos(ctx, t) {
  const i = SHOTS.findIndex((x) => t >= x.t0 && t < x.t1); if (i < 0) return false;
  const cur = SHOTS[i], prev = SHOTS[i - 1];
  const p = prev ? E.inOutCubic(prog(t, cur.t0, cur.t0 + 0.34)) : 1;
  ctx.fillStyle = C.bg; ctx.fillRect(0, 0, W, H);
  if (p < 1) { // TICKET TEAR: a perforated edge sweeps left -> right, the new photo is behind it (left)
    const x = lerp(-60, W + 60, p);
    shot(ctx, prev, t);
    ctx.save(); ctx.beginPath(); ctx.rect(0, 0, x, H); ctx.clip(); shot(ctx, cur, t); ctx.restore();
    ctx.fillStyle = C.acc; ctx.fillRect(x - 5, 0, 10, H); ctx.fillStyle = C.bg; for (let y = 12; y < H; y += 44) { ctx.beginPath(); ctx.arc(x, y, 9, 0, TAU); ctx.fill(); }
  } else shot(ctx, cur, t);
  grade(ctx);
  const ph = PHOTOS[cur.k];
  if (ph && ph.name && cur.k !== 'bars') text(ctx, ph.name, s.x + 14, 1515, font(34, 800, UI), C.accL, 'left', 2);
  if (ph && ph.credit) text(ctx, 'Photo: ' + ph.credit, s.x + 14, 1556, font(24, 700, UI), 'rgba(232,236,244,0.85)', 'left');
  return true;
}
// ---------------------------------------------------------------- the card: big value + caption (one text element at a time)
const STATES = STATES_IN.map((x) => ({ ...x, t: x.at === null ? -1 : x.at }));
const state = (t) => { let i = 0; STATES.forEach((x, j) => { if (t >= x.t) i = j; }); return i; };
function card(ctx, t) {
  if (t >= EC) return;
  const i = state(t), S = STATES[i];
  if (S.hide) return;
  const k = i === 0 ? 1 : E.outCubic(prog(t, S.t, S.t + 0.25));
  const top = S.y || 880;
  const f = M.fitSize(ctx, S.big, 700, D, W - 2 * s.x - 40, S.size || 200);
  const kk = i === 0 ? 1 + 0.06 * M.wobble(t, 2, 4) : 1;
  ctx.save(); ctx.translate(cx, top + 60 + (1 - k) * 50); ctx.scale(kk, kk); ctx.globalAlpha = Math.min(1, k * 1.4); ctx.shadowColor = 'rgba(0,0,0,0.9)'; ctx.shadowBlur = 34;
  text(ctx, S.big, 0, 75 + (f - 200) * 0.3, font(f, 700, D), S.white ? C.white : C.accL, 'center'); ctx.restore();
  if (S.x && k > 0) { ctx.save(); ctx.strokeStyle = '#FF4D4D'; ctx.lineWidth = 18; ctx.lineCap = 'round'; const L = 330 * k; ctx.shadowColor = 'rgba(0,0,0,0.7)'; ctx.shadowBlur = 12; ctx.beginPath(); ctx.moveTo(cx - L, top + 175 - 110 * k); ctx.lineTo(cx + L, top + 65 + 0 * k); ctx.stroke(); ctx.restore(); }
  if (!S.cap) return;
  const ca = i === 0 ? 1 : clamp((t - S.t - 0.12) / 0.22);
  ctx.save(); ctx.globalAlpha = ca; const f2 = M.fitSize(ctx, S.cap, 800, UI, W - 2 * s.x - 60, 46, 0.03);
  ctx.font = font(f2, 800, UI); const cw = ctx.measureText(S.cap).width + 3 * S.cap.length + 44; ctx.fillStyle = 'rgba(7,9,12,0.68)'; M.rrect(ctx, cx - cw / 2, top + 222 - f2 * 0.36 - 34, cw, 68, 12); ctx.fill(); ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 8; text(ctx, S.cap, cx, top + 222, font(f2, 800, UI), C.white, 'center', 3); ctx.restore();
}
// ---------------------------------------------------------------- end card
function endCard(ctx, t) {
  ctx.drawImage(BG, 0, 0);
  const p = E.outCubic(prog(t, EC - 0.05, EC + 0.35)); ctx.save(); M.zoomAbout(ctx, 1.15 - 0.15 * p, cx, H / 2); ctx.globalAlpha = p;
  text(ctx, 'AVENGERS: DOOMSDAY  ·  $160M', cx, 330, font(38, 800, UI), C.accL, 'center', 3);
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
    text(ctx, "still cries about Endgame", 50, 56, font(42, 800, UI), C.accL, 'center');
    ctx.restore(); }
  text(ctx, 'Sources: Collider · Koimoi · Deadline (estimates)', cx, 1545, font(25, 700, UI), 'rgba(180,190,208,0.9)', 'center');
  ctx.restore();
}
// ---------------------------------------------------------------- fixed subtitle bar (lower third), phrase chunks, never moves
const CHUNKS = (() => {
  const out = [];
  for (const L of TIMING.lines) {
    const sents = []; let cur = [];
    L.words.forEach((w) => { cur.push(w); if (w.br || (/[.!?:]$/.test(w.w) && w.w.length > 2) || (/,$/.test(w.w) && cur.length >= 3)) { sents.push(cur); cur = []; } }); if (cur.length) sents.push(cur);
    for (const S of sents) { const n = Math.ceil(S.length / 6), per = Math.ceil(S.length / n);
      for (let i = 0; i < S.length; i += per) out.push({ t0: Math.max(0, S[i].t - 0.08) * (out.length ? 1 : 0), words: S.slice(i, i + per) }); }
  }
  for (let i = out.length - 1; i > 0; i--) { const c = out[i], p = out[i - 1];
    const sameLine = TIMING.lines.some((l) => l.words.includes(c.words[0]) && l.words.includes(p.words[0]));
    if (c.words.length <= 2 && sameLine && !p.words[p.words.length - 1].br && p.words.length + c.words.length <= 6) { p.words = p.words.concat(c.words); out.splice(i, 1); } }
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
  ctx.fillStyle = 'rgba(7,9,12,0.9)'; M.rrect(ctx, cx - 425, BAR_Y - h / 2, 850, h, 18); ctx.fill();
  lines.forEach(([a, b], li) => {
    const lw = widths.slice(a, b).reduce((p, q) => p + q, 0) + gap * (b - a - 1); let x = cx - lw / 2;
    const y = BAR_Y - h / 2 + 20 + lh * li + 52;
    for (let i = a; i < b; i++) { const w = c.words[i]; ctx.fillStyle = w.key ? C.accL : C.white; ctx.textAlign = 'left'; ctx.fillText(w.w, x, y); x += widths[i] + gap; }
  });
}
const CUT = (t) => [B(t), 'cut', 'whoosh', { len: 0.3, from: 1400, to: 500 }];
const TICK = (t) => [B(t), 'value', 'tick'];
const HITS = [
  [B(0.03), 'hook', 'thud'],
  ...SHOTS.slice(1).filter((x, i) => Math.abs(SHOTS[i].t1 - x.t0) < 0.01).map((x) => CUT(x.t0)),
  ...STATES.slice(1).filter((x) => !x.hide && !SHOTS.some((sh) => Math.abs(sh.t0 - x.t) < 0.15)).map((x) => TICK(x.t)),
  [B(tRun0 - 0.1), 'rewind', 'whoosh', { len: 0.4, from: 1500, to: 400 }], [B(tPass(130)), 'pass130', 'tick'], [B(tPass(150)), 'pass150', 'tick'], [B(tRun1 - 0.05), 'record', 'pop'],
  [B(EC - 0.05), 'end', 'whoosh', { len: 0.3, from: 500, to: 1300 }], [B(T('Like')), 'LIKE', 'click'], [B(T('follow')), 'FOLLOW', 'pop'], [B(T('more.') + 0.1), 'send', 'click'],
];
const images = {}; for (const k of Object.keys(PHOTOS)) if (PHOTOS[k].src) images[k] = PHOTOS[k].src;
M.film({
  fonts: [font(40, 700, D), font(40, 800, UI)], samples: 5, images, hits: HITS,
  init(ctx, IMG) { IMGS = IMG;
    for (const sh of SHOTS) if (sh.fit && IMG[sh.k]) { const c = document.createElement('canvas'); c.width = W / 4; c.height = H / 4; const d = c.getContext('2d'); d.filter = 'blur(14px) brightness(0.55)';
      const im = IMG[sh.k], sc = Math.max(c.width / im.width, c.height / im.height) * 1.2; d.drawImage(im, c.width / 2 - (im.width * sc) / 2, c.height / 2 - (im.height * sc) / 2, im.width * sc, im.height * sc); BLUR[sh.k] = c; }
    BG = document.createElement('canvas'); BG.width = W; BG.height = H; const d = BG.getContext('2d');
    const g = d.createLinearGradient(0, 0, 0, H); g.addColorStop(0, C.bg); g.addColorStop(1, C.bg2); d.fillStyle = g; d.fillRect(0, 0, W, H);
    const r = d.createRadialGradient(cx, 700, 40, cx, 700, 900); r.addColorStop(0, 'rgba(57,229,140,0.10)'); r.addColorStop(1, 'rgba(57,229,140,0)'); d.fillStyle = r; d.fillRect(0, 0, W, H);
    for (let i = 0; i < 220; i++) { d.fillStyle = `rgba(255,255,255,${0.1 + 0.5 * M.hash01(i, 77)})`; d.fillRect(M.hash01(i, 71) * W, M.hash01(i, 73) * H, 2.5, 2.5); } },
  draw(ctx, u, t) {
    if (t < EC) {
      if (!photos(ctx, t)) ctx.drawImage(BG, 0, 0);
      hud(ctx, t); card(ctx, t);
    } else endCard(ctx, t);
    subtitles(ctx, t);
  },
});
