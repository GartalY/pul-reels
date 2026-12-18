// "HBO's new Harry Potter premieres — guess how long the series will take" — Whyverse 19:00 Baku Short, Fri 18 Dec 2026 (GUESS format).
// Look: OWL-POST NIGHT (ink-indigo + one frost-blue accent, Lora display serif, persistent SEASON SHELF HUD of 7 book spines, OWL-POST SLIDE cuts,
// 3-2-1 ring countdown). Facts: CBS News 17 Dec, Variety 16/17 Dec, GamesRadar 7 Dec. Template from 17 Dec MacKenzie Scott. Pure function of time.
import * as M from './lib/motion.js';
const { W, H, E, prog, lerp, spring, SPRING, font, text, clamp, TAU } = M;
const TIMING = {"dur": 26.54, "lines": [{"id": "l1", "t0": 0.1, "t1": 2.448, "words": [{"w": "HBO's", "t": 0.13, "key": false, "br": false}, {"w": "new", "t": 0.595, "key": false, "br": false}, {"w": "Harry", "t": 0.828, "key": true, "br": false}, {"w": "Potter", "t": 1.164, "key": true, "br": false}, {"w": "just", "t": 1.551, "key": false, "br": false}, {"w": "premiered.", "t": 1.835, "key": true, "br": false}]}, {"id": "l2", "t0": 3.0, "t1": 5.376, "words": [{"w": "Meet", "t": 3.03, "key": false, "br": false}, {"w": "the", "t": 3.344, "key": false, "br": false}, {"w": "new", "t": 3.601, "key": false, "br": false}, {"w": "Harry,", "t": 3.858, "key": false, "br": false}, {"w": "Hermione", "t": 4.249, "key": true, "br": false}, {"w": "and", "t": 4.792, "key": false, "br": false}, {"w": "Ron.", "t": 5.049, "key": true, "br": false}]}, {"id": "l3", "t0": 5.75, "t1": 7.778, "words": [{"w": "Guess:", "t": 5.78, "key": true, "br": false}, {"w": "how", "t": 6.111, "key": false, "br": false}, {"w": "long", "t": 6.329, "key": true, "br": false}, {"w": "will", "t": 6.595, "key": false, "br": false}, {"w": "the", "t": 6.861, "key": false, "br": false}, {"w": "series", "t": 7.079, "key": false, "br": false}, {"w": "take?", "t": 7.442, "key": false, "br": false}]}, {"id": "l4", "t0": 11.25, "t1": 14.365, "words": [{"w": "About", "t": 11.28, "key": false, "br": false}, {"w": "ten", "t": 11.691, "key": true, "br": false}, {"w": "years.", "t": 11.975, "key": true, "br": true}, {"w": "Seven", "t": 12.408, "key": true, "br": false}, {"w": "seasons,", "t": 12.819, "key": true, "br": false}, {"w": "one", "t": 13.378, "key": false, "br": false}, {"w": "per", "t": 13.663, "key": false, "br": false}, {"w": "book.", "t": 13.947, "key": false, "br": false}]}, {"id": "l5", "t0": 15.0, "t1": 16.968, "words": [{"w": "The", "t": 15.03, "key": false, "br": false}, {"w": "new", "t": 15.235, "key": false, "br": false}, {"w": "trio", "t": 15.44, "key": false, "br": false}, {"w": "could", "t": 15.691, "key": false, "br": false}, {"w": "grow", "t": 15.987, "key": true, "br": false}, {"w": "up", "t": 16.237, "key": false, "br": false}, {"w": "on", "t": 16.397, "key": false, "br": false}, {"w": "screen.", "t": 16.556, "key": false, "br": false}]}, {"id": "l6", "t0": 17.5, "t1": 20.328, "words": [{"w": "The", "t": 17.53, "key": false, "br": false}, {"w": "first", "t": 17.771, "key": false, "br": false}, {"w": "two", "t": 18.118, "key": false, "br": false}, {"w": "episodes", "t": 18.359, "key": false, "br": false}, {"w": "arrive", "t": 18.867, "key": false, "br": false}, {"w": "on", "t": 19.269, "key": false, "br": false}, {"w": "Christmas", "t": 19.456, "key": true, "br": false}, {"w": "Day.", "t": 20.018, "key": true, "br": false}]}, {"id": "l7", "t0": 21.25, "t1": 23.236, "words": [{"w": "Like", "t": 21.28, "key": true, "br": false}, {"w": "and", "t": 21.56, "key": false, "br": false}, {"w": "follow", "t": 21.79, "key": true, "br": false}, {"w": "Whyverse", "t": 22.172, "key": true, "br": false}, {"w": "for", "t": 22.656, "key": false, "br": false}, {"w": "more.", "t": 22.886, "key": false, "br": false}]}]};
const PHOTOS = {"owl": {"src": "img/owl.jpg", "name": "", "credit": "Kevin Mueller / Unsplash"}, "leicsq": {"src": "img/leicsq.jpg", "name": "Leicester Square, London", "credit": "Bruno da Costa / Unsplash"}, "lamp": {"src": "img/lamp.jpg", "name": "", "credit": "Nicola Nuttall / Unsplash"}, "owl2": {"src": "img/owl2.jpg", "name": "", "credit": "Ronan Furuta / Unsplash"}, "glen2": {"src": "img/glen2.jpg", "name": "Glenfinnan Viaduct, Scotland", "credit": "Bryan Walker / Unsplash"}, "hourglass": {"src": "img/hourglass.jpg", "name": "", "credit": "Nathan Dumlao / Unsplash"}, "glen": {"src": "img/glen.jpg", "name": "", "credit": "Tim Woolliscroft / Unsplash"}, "books": {"src": "img/books.jpg", "name": "", "credit": "Annie Spratt / Unsplash"}, "castle": {"src": "img/castle.jpg", "name": "Alnwick Castle, a Hogwarts film location", "credit": "Benjamin Smith / CC BY-SA 4.0"}, "tree": {"src": "img/tree.jpg", "name": "", "credit": "Morgane Le Breton / Unsplash"}, "cd": {"name": "", "credit": ""}};
const BEAT = {"offset": 0.00186, "period": 0.714275};
const SHOTS = [{"k": "owl", "t0": 0, "t1": 1.501, "z": [1.0, 1.1], "fx": 0.5, "fy": 0.42, "dark": 0.1, "fit": 0, "tint": 0}, {"k": "leicsq", "t0": 1.501, "t1": 2.98, "z": [1.0, 1.12], "fx": 0.5, "fy": 0.45, "dark": 0.15, "fit": 0, "tint": 0}, {"k": "lamp", "t0": 2.98, "t1": 4.199, "z": [1.0, 1.1], "fx": 0.5, "fy": 0.5, "dark": 0.2, "fit": 0, "tint": 0}, {"k": "owl2", "t0": 4.199, "t1": 4.999, "z": [1.0, 1.1], "fx": 0.5, "fy": 0.4, "dark": 0.15, "fit": 0, "tint": 0}, {"k": "glen2", "t0": 4.999, "t1": 5.73, "z": [1.0, 1.1], "fx": 0.5, "fy": 0.5, "dark": 0.15, "fit": 0, "tint": 0}, {"k": "hourglass", "t0": 5.73, "t1": 7.908, "z": [1.0, 1.12], "fx": 0.5, "fy": 0.5, "dark": 0.15, "fit": 0, "tint": 0}, {"k": "cd", "t0": 7.908, "t1": 11.2, "z": [1, 1], "fx": 0.5, "fy": 0.5, "dark": 0, "fit": 0, "tint": 0}, {"k": "glen", "t0": 11.2, "t1": 12.358, "z": [1.0, 1.12], "fx": 0.5, "fy": 0.5, "dark": 0.15, "fit": 0, "tint": 0}, {"k": "books", "t0": 12.358, "t1": 14.98, "z": [1.0, 1.12], "fx": 0.5, "fy": 0.5, "dark": 0.2, "fit": 0, "tint": 0}, {"k": "castle", "t0": 14.98, "t1": 17.48, "z": [1.0, 1.1], "fx": 0.5, "fy": 0.5, "dark": 0.15, "fit": 0, "tint": 0}, {"k": "tree", "t0": 17.48, "t1": 21.0, "z": [1.0, 1.12], "fx": 0.5, "fy": 0.5, "dark": 0.15, "fit": 0, "tint": 0}];
const STATES_IN = [{"at": null, "big": "HARRY POTTER", "size": 190, "cap": "HBO’S NEW SERIES · GUESS HOW LONG?"}, {"at": 1.501, "big": "WORLD PREMIERE", "white": true, "size": 150, "cap": "LONDON · WEDNESDAY 16 DEC"}, {"at": 2.98, "big": "NEW HARRY", "size": 170, "cap": "DOMINIC McLAUGHLIN"}, {"at": 4.199, "big": "NEW HERMIONE", "size": 170, "cap": "ARABELLA STANTON"}, {"at": 4.9990000000000006, "big": "NEW RON", "size": 170, "cap": "ALASTAIR STOUT"}, {"at": 5.73, "big": "HOW LONG?", "white": true, "size": 210, "cap": "THE WHOLE SERIES · YOUR GUESS?"}, {"at": 7.908, "hide": true}, {"at": 11.2, "big": "~10 YEARS", "size": 230, "cap": "THE WHOLE STORY, START TO END"}, {"at": 12.357999999999999, "big": "7 SEASONS", "white": true, "size": 210, "cap": "ONE PER BOOK"}, {"at": 14.98, "big": "GROWING UP", "size": 190, "cap": "THE CAST COULD STAY FOR A DECADE"}, {"at": 17.48, "big": "CHRISTMAS DAY", "size": 170, "cap": "EPISODES 1 + 2 · HBO MAX"}];
const C = { bg: '#080A18', bg2: '#141A3A', ink: '#0A0D1F', acc: '#9FD8FF', accL: '#C9ECFF', grey: '#CBD3EA', white: '#FFFFFF' };
const D = 'Display', UI = 'UI';
const s = M.FORMAT.safe, cx = W / 2;
const sp = (t, t0, cfg = SPRING.snappy) => (t < t0 ? 0 : spring(t - t0, cfg));
const pop = (t, t0) => Math.min(1.06, sp(t, t0, SPRING.bouncy));
const T = (w, n = 0) => { const m = TIMING.lines.flatMap((l) => l.words).filter((x) => x.w === w); return m[n] ? m[n].t : 0; };
const LT = (id) => TIMING.lines.find((l) => l.id === id);
const END = TIMING.dur;
const B = (t) => (t - BEAT.offset) / BEAT.period;
const BAR_Y = 1390;
const EC = LT('l7').t0 - 0.25;
let IMGS = {}, BG = null; const BLUR = {};

// ---------------------------------------------------------------- SEASON SHELF: persistent HUD, 7 book spines = 7 seasons; a "?" until the reveal, then fills on "Seven"
const tQ = LT('l3').t0, tCD = LT('l3').t1 + 0.15, tRev = LT('l4').t0 - 0.05, tFill0 = T('Seven') - 0.05, tFill1 = T('book.') + 0.3;
const NS = 7;
function hud(ctx, t) {
  if (t >= EC) return;
  ctx.save();
  ctx.fillStyle = 'rgba(8,10,24,0.72)'; M.rrect(ctx, 50, 120, W - 100, 200, 26); ctx.fill();
  ctx.strokeStyle = 'rgba(159,216,255,0.35)'; ctx.lineWidth = 2; ctx.stroke();
  const rev = t >= tRev;
  text(ctx, rev ? 'HBO\u2019S HARRY POTTER \u00b7 THE PLAN' : 'HBO\u2019S HARRY POTTER \u00b7 7 BOOKS', cx, 170, font(36, 800, UI), 'rgba(236,240,255,0.97)', 'center', 3);
  const n = Math.floor(NS * E.outCubic(prog(t, tFill0, tFill1)) + 1e-6);
  const X0 = 150, step = (W - 300) / (NS - 1);
  for (let i = 0; i < NS; i++) {
    const on = rev && i < n, h = 58 + (i % 3) * 8, x = X0 + i * step;
    const k = on && i === n - 1 && n < NS ? 1.12 : 1;
    ctx.save(); ctx.translate(x, 262); ctx.scale(k, k);
    ctx.fillStyle = on ? C.acc : 'rgba(236,240,255,0.16)'; M.rrect(ctx, -26, -h / 2 - 10, 52, h, 6); ctx.fill();
    ctx.fillStyle = on ? C.ink : 'rgba(236,240,255,0.55)'; ctx.fillRect(-18, -h / 2 + 2, 36, 4);
    text(ctx, String(i + 1), 0, 12, font(26, 800, UI), on ? C.ink : 'rgba(236,240,255,0.7)', 'center');
    ctx.restore();
  }
  if (!rev) { const q = t >= tQ ? 1 + 0.12 * Math.max(0, Math.sin((t - tQ) * 6)) : 1; ctx.save(); ctx.translate(W - 86, 262); ctx.scale(q, q); text(ctx, '?', 0, 18, font(56, 700, D), C.accL, 'center'); ctx.restore(); }
  ctx.restore();
}
// ---------------------------------------------------------------- the 3-2-1 countdown (GUESS format): hourglass ring + big digit, one per second
const CD = [tCD, tCD + 1.0, tCD + 2.0];
function countdown(ctx, t) {
  ctx.drawImage(BG, 0, 0);
  const i = CD.filter((x) => t >= x).length - 1; if (i < 0) return;
  const d = 3 - i, p = prog(t, CD[i], CD[i] + 1.0), k = pop(t, CD[i]);
  ctx.save(); ctx.translate(cx, 820);
  ctx.strokeStyle = 'rgba(236,240,255,0.14)'; ctx.lineWidth = 26; ctx.beginPath(); ctx.arc(0, 0, 300, 0, TAU); ctx.stroke();
  ctx.strokeStyle = C.acc; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(0, 0, 300, -TAU / 4, -TAU / 4 + TAU * (1 - p)); ctx.stroke();
  ctx.scale(k, k); ctx.shadowColor = 'rgba(159,216,255,0.5)'; ctx.shadowBlur = 40;
  text(ctx, String(d), 0, 130, font(380, 700, D), C.white, 'center'); ctx.restore();
  text(ctx, 'YOUR GUESS? COMMENT IT', cx, 1220, font(54, 800, UI), C.accL, 'center', 4);
}
// ---------------------------------------------------------------- photos: full-bleed, Ken Burns, METEOR WIPE cuts
function shot(ctx, sh, t) {
  if (sh.k === 'cd') { countdown(ctx, t); return; }
  const im = IMGS[sh.k]; if (!im) return;
  const p = prog(t, sh.t0 - 0.3, sh.t1 + 0.3); const z = sh.z[0] * (sh.z[1] / sh.z[0]) ** p;
  if (sh.fit) { ctx.drawImage(BLUR[sh.k], 0, 0, W, H); const sc = Math.min((W - 40) / im.width, 1100 / im.height) * (z / sh.z[0]) ** 0.5, w = im.width * sc, h = im.height * sc;
    ctx.drawImage(im, cx - w / 2, (sh.fy || 0.42) * H - h / 2, w, h); }
  else M.cover(ctx, im, 0, 0, W, H, { fx: sh.fx + (sh.pan || 0) * p, fy: sh.fy, zoom: z });
  if (sh.dark) { ctx.fillStyle = `rgba(8,10,24,${sh.dark})`; ctx.fillRect(0, 0, W, H); }
  if (sh.tint) { ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = 'rgb(255,200,120)'; ctx.fillRect(0, 0, W, H); ctx.restore(); }
}
function grade(ctx) {
  const g = ctx.createLinearGradient(0, H - 860, 0, H); g.addColorStop(0, 'rgba(8,10,24,0)'); g.addColorStop(0.5, 'rgba(8,10,24,0.72)'); g.addColorStop(1, 'rgba(8,10,24,0.96)');
  ctx.fillStyle = g; ctx.fillRect(0, H - 860, W, 860);
  const g4 = ctx.createLinearGradient(0, 800, 0, 1180); g4.addColorStop(0, 'rgba(8,10,24,0)'); g4.addColorStop(0.4, 'rgba(8,10,24,0.4)'); g4.addColorStop(0.8, 'rgba(8,10,24,0.4)'); g4.addColorStop(1, 'rgba(8,10,24,0)'); ctx.fillStyle = g4; ctx.fillRect(0, 800, W, 380);
  const g2 = ctx.createLinearGradient(0, 0, 0, 480); g2.addColorStop(0, 'rgba(8,10,24,0.85)'); g2.addColorStop(0.5, 'rgba(8,10,24,0.45)'); g2.addColorStop(1, 'rgba(8,10,24,0)');
  ctx.fillStyle = g2; ctx.fillRect(0, 0, W, 480);
}
function photos(ctx, t) {
  const i = SHOTS.findIndex((x) => t >= x.t0 && t < x.t1); if (i < 0) return false;
  const cur = SHOTS[i], prev = SHOTS[i - 1];
  const p = prev ? E.inOutCubic(prog(t, cur.t0, cur.t0 + 0.34)) : 1;
  ctx.fillStyle = C.bg; ctx.fillRect(0, 0, W, H);
  if (p < 1) { // OWL-POST SLIDE: the new photo slides in from the right, pushing the old one out left (both on screen), frost seam
    const x = lerp(W, 0, p);
    ctx.save(); ctx.translate(x - W, 0); shot(ctx, prev, t); ctx.restore();
    ctx.save(); ctx.translate(x, 0); ctx.beginPath(); ctx.rect(0, 0, W, H); ctx.clip(); shot(ctx, cur, t); ctx.restore();
    ctx.fillStyle = C.acc; ctx.fillRect(x - 6, 0, 12, H);
  } else shot(ctx, cur, t);
  grade(ctx);
  const ph = PHOTOS[cur.k];
  if (ph && ph.name && cur.k !== 'cd') text(ctx, ph.name, s.x + 14, 1515, font(34, 800, UI), C.accL, 'left', 2);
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
  ctx.font = font(f2, 800, UI); const cw = ctx.measureText(S.cap).width + 3 * S.cap.length + 44; ctx.fillStyle = 'rgba(8,10,24,0.68)'; M.rrect(ctx, cx - cw / 2, top + 222 - f2 * 0.36 - 34, cw, 68, 12); ctx.fill(); ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 8; text(ctx, S.cap, cx, top + 222, font(f2, 800, UI), C.white, 'center', 3); ctx.restore();
}
// ---------------------------------------------------------------- end card
function endCard(ctx, t) {
  ctx.drawImage(BG, 0, 0);
  const p = E.outCubic(prog(t, EC - 0.05, EC + 0.35)); ctx.save(); M.zoomAbout(ctx, 1.15 - 0.15 * p, cx, H / 2); ctx.globalAlpha = p;
  text(ctx, 'HARRY POTTER  ·  HBO SERIES', cx, 330, font(38, 800, UI), C.accL, 'center', 3);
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
    text(ctx, 'has read every book twice', 50, 56, font(42, 800, UI), C.accL, 'center');
    ctx.restore(); }
  text(ctx, 'Sources: CBS News · Variety · GamesRadar+', cx, 1545, font(25, 700, UI), 'rgba(180,190,208,0.9)', 'center');
  ctx.restore();
}
// ---------------------------------------------------------------- fixed subtitle bar (lower third), phrase chunks, never moves
const CHUNKS = (() => {
  const out = [];
  for (const L of TIMING.lines) {
    const sents = []; let cur = [];
    L.words.forEach((w) => { cur.push(w); if (w.br || (/[.!?]$/.test(w.w) && w.w.length > 2) || (/,$/.test(w.w) && cur.length >= 3)) { sents.push(cur); cur = []; } }); if (cur.length) sents.push(cur);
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
  ctx.fillStyle = 'rgba(8,10,24,0.9)'; M.rrect(ctx, cx - 425, BAR_Y - h / 2, 850, h, 18); ctx.fill();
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
  ...CD.map((x, i) => [B(x), 'cd' + (3 - i), 'tick']), [B(tRev), 'reveal', 'pop'], ...[0,1,2,3,4,5,6].map((i) => [B(tFill0 + (tFill1 - tFill0) * ((i + 1) / NS) - 0.05), 'book' + i, 'tick']),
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
    const r = d.createRadialGradient(cx, 700, 40, cx, 700, 900); r.addColorStop(0, 'rgba(120,170,255,0.16)'); r.addColorStop(1, 'rgba(120,170,255,0)'); d.fillStyle = r; d.fillRect(0, 0, W, H);
    for (let i = 0; i < 220; i++) { d.fillStyle = `rgba(255,255,255,${0.1 + 0.5 * M.hash01(i, 77)})`; d.fillRect(M.hash01(i, 71) * W, M.hash01(i, 73) * H, 2.5, 2.5); } },
  draw(ctx, u, t) {
    if (t < EC) {
      if (!photos(ctx, t)) ctx.drawImage(BG, 0, 0);
      hud(ctx, t); card(ctx, t);
    } else endCard(ctx, t);
    subtitles(ctx, t);
  },
});
