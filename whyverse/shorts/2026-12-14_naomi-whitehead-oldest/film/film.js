// "Naomi Whitehead, 116" — Whyverse 19:00 Baku Short, Mon 14 Dec 2026 (DATA ANIMATION day). Look: SEPIA LIFELINE (warm brown-black + one teal accent,
// persistent 1910 -> 2026 lifeline with running year + age, teal sweep cuts, age bar chart). Facts: Guinness WR 11 Dec 2026; NPR 13 Dec 2026; LongeviQuest.
// (template from Geminids: "Geminids tonight: up to 60 shooting stars an hour — from an asteroid" — Whyverse 19:00 Baku Short, Sun 13 Dec 2026. Pure function of time.
import * as M from './lib/motion.js';
const { W, H, E, prog, lerp, spring, SPRING, font, text, clamp, TAU } = M;

const TIMING = {"dur": 26.14, "lines": [{"id": "l1", "t0": 0.1, "t1": 5.339, "words": [{"w": "116", "t": 0.13, "key": true, "br": false}, {"w": "years", "t": 0.841, "key": true, "br": false}, {"w": "old:", "t": 1.355, "key": false, "br": true}, {"w": "Naomi", "t": 2.15, "key": true, "br": false}, {"w": "Whitehead", "t": 2.536, "key": true, "br": true}, {"w": "is", "t": 3.38, "key": false, "br": false}, {"w": "now", "t": 3.567, "key": false, "br": false}, {"w": "the", "t": 3.807, "key": false, "br": false}, {"w": "world's", "t": 4.048, "key": false, "br": false}, {"w": "oldest", "t": 4.449, "key": true, "br": false}, {"w": "person.", "t": 4.849, "key": false, "br": false}]}, {"id": "l2", "t0": 6.0, "t1": 10.08, "words": [{"w": "Born", "t": 6.03, "key": false, "br": false}, {"w": "on", "t": 6.393, "key": false, "br": false}, {"w": "a", "t": 6.625, "key": false, "br": false}, {"w": "Georgia", "t": 6.79, "key": true, "br": false}, {"w": "farm", "t": 7.352, "key": false, "br": true}, {"w": "in", "t": 7.715, "key": false, "br": false}, {"w": "1910,", "t": 7.947, "key": true, "br": false}, {"w": "before", "t": 8.67, "key": false, "br": false}, {"w": "the", "t": 9.057, "key": false, "br": false}, {"w": "Titanic", "t": 9.288, "key": true, "br": false}, {"w": "sank.", "t": 9.727, "key": false, "br": false}]}, {"id": "l3", "t0": 10.75, "t1": 15.681, "words": [{"w": "She", "t": 10.78, "key": false, "br": false}, {"w": "takes", "t": 11.001, "key": false, "br": false}, {"w": "the", "t": 11.32, "key": false, "br": false}, {"w": "title", "t": 11.54, "key": false, "br": false}, {"w": "from", "t": 11.859, "key": false, "br": false}, {"w": "Britain's", "t": 12.129, "key": false, "br": false}, {"w": "Ethel", "t": 12.595, "key": true, "br": false}, {"w": "Caterham,", "t": 12.914, "key": true, "br": false}, {"w": "who", "t": 13.79, "key": false, "br": false}, {"w": "died", "t": 14.242, "key": false, "br": false}, {"w": "at", "t": 14.796, "key": false, "br": false}, {"w": "117.", "t": 15.148, "key": true, "br": false}]}, {"id": "l4", "t0": 16.25, "t1": 18.75, "words": [{"w": "The", "t": 16.28, "key": false, "br": false}, {"w": "first", "t": 16.507, "key": true, "br": false}, {"w": "American", "t": 16.836, "key": true, "br": false}, {"w": "to", "t": 17.316, "key": false, "br": false}, {"w": "hold", "t": 17.493, "key": false, "br": false}, {"w": "it", "t": 17.771, "key": false, "br": false}, {"w": "in", "t": 17.947, "key": false, "br": false}, {"w": "ten", "t": 18.124, "key": true, "br": false}, {"w": "years.", "t": 18.352, "key": false, "br": false}]}, {"id": "l5", "t0": 19.75, "t1": 21.736, "words": [{"w": "Like", "t": 19.78, "key": true, "br": false}, {"w": "and", "t": 20.058, "key": false, "br": false}, {"w": "follow", "t": 20.285, "key": true, "br": false}, {"w": "Whyverse", "t": 20.664, "key": true, "br": false}, {"w": "for", "t": 21.145, "key": false, "br": false}, {"w": "more.", "t": 21.372, "key": false, "br": false}]}]};
const PHOTOS = {"now": {"src": "img/now.jpg", "name": "Naomi Whitehead at her 116th birthday, 2026", "credit": "her family / LongeviQuest"}, "stpaul": {"src": "img/stpaul.jpg", "name": "Naomi Whitehead, Greenville, Pennsylvania", "credit": "St. Paul's Senior Living Community"}, "cake": {"src": "img/cake.jpg", "name": "", "credit": "Duncan Kidd / Unsplash"}, "farm": {"src": "img/farm.jpg", "name": "", "credit": "Alla Kemelmakher / Unsplash"}, "kid": {"src": "img/kid.jpg", "name": "Naomi as a little girl, about 1914", "credit": "public domain / Wikimedia Commons"}, "titanic": {"src": "img/titanic.jpg", "name": "RMS Titanic, April 1912", "credit": "F. G. O. Stuart / public domain"}, "ethel": {"src": "img/ethel.jpg", "name": "Ethel Caterham (1909-2026)", "credit": "Ethel's family / LongeviQuest"}, "mushatt": {"src": "img/mushatt.jpg", "name": "Susannah Mushatt Jones, 2012", "credit": "NY Daily News via Getty Images"}, "field": {"src": "img/field.jpg", "name": "", "credit": "Jacob McGowin / Unsplash"}, "bars": {"name": "", "credit": ""}};
const BEAT = {"offset": 0.00023, "period": 0.769271};
const SHOTS = [{"k": "now", "t0": 0, "t1": 2.1, "z": [1.04, 1.16], "fx": 0.52, "fy": 0.18, "dark": 0.05, "fit": 0}, {"k": "stpaul", "t0": 2.1, "t1": 3.33, "z": [1.0, 1.08], "fx": 0.5, "fy": 0.42, "dark": 0.0, "fit": 1}, {"k": "cake", "t0": 3.33, "t1": 5.75, "z": [1.4, 1.55], "fx": 0.5, "fy": 0.85, "dark": 0.0, "fit": 0}, {"k": "farm", "t0": 5.75, "t1": 7.665, "z": [1.0, 1.12], "fx": 0.5, "fy": 0.5, "dark": 0.1, "fit": 0}, {"k": "kid", "t0": 7.665, "t1": 8.62, "z": [1.0, 1.06], "fx": 0.5, "fy": 0.42, "dark": 0, "fit": 1}, {"k": "titanic", "t0": 8.62, "t1": 10.5, "z": [1.0, 1.1], "fx": 0.5, "fy": 0.5, "dark": 0.05, "fit": 0}, {"k": "ethel", "t0": 10.5, "t1": 13.74, "z": [1.0, 1.06], "fx": 0.5, "fy": 0.42, "dark": 0, "fit": 1}, {"k": "bars", "t0": 13.74, "t1": 16.0, "z": [1, 1], "fx": 0.5, "fy": 0.5, "dark": 0, "fit": 0}, {"k": "mushatt", "t0": 16.0, "t1": 18.074, "z": [1.0, 1.1], "fx": 0.3, "fy": 0.3, "dark": 0.05, "fit": 0}, {"k": "field", "t0": 18.074, "t1": 19.5, "z": [1.0, 1.12], "fx": 0.5, "fy": 0.5, "dark": 0.1, "fit": 0}];
const STATES_IN = [{"at": null, "big": "116", "size": 330, "cap": "YEARS OLD · WORLD'S OLDEST PERSON"}, {"at": 2.1, "big": "NAOMI WHITEHEAD", "size": 150, "cap": "USA · CONFIRMED 11 DECEMBER 2026"}, {"at": 5.75, "big": "GEORGIA", "white": true, "size": 200, "cap": "BORN ON A FARM IN PATTERSON"}, {"at": 7.847, "big": "1910", "size": 260, "cap": "BORN 26 SEPTEMBER"}, {"at": 9.238, "big": "1912", "size": 260, "cap": "THE TITANIC SINKS · NAOMI IS 1"}, {"at": 10.5, "big": "ETHEL CATERHAM", "white": true, "size": 150, "cap": "UK · DIED 10 DECEMBER, AGED 117"}, {"at": 13.739999999999998, "hide": true}, {"at": 16.0, "big": "1ST AMERICAN", "size": 170, "cap": "SINCE SUSANNAH MUSHATT JONES, 2016"}, {"at": 18.073999999999998, "big": "10 YEARS", "size": 220, "cap": "SINCE AN AMERICAN HELD THE TITLE"}];
const C = { bg: '#120C08', bg2: '#2B1D12', ink: '#120C08', acc: '#2EC4B6', accL: '#7FE3D9', grey: '#D9C8B4', white: '#FFFFFF' };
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

// ---------------------------------------------------------------- LIFELINE: persistent 1910 -> 2026 timeline HUD with running year + age (the data)
const Y0 = 1910, Y1 = 2026, BORN = 1910.74, NOW = 2026.95, TIT = 1912.29;  // born 26 Sep 1910; today 14 Dec 2026; Titanic sank 15 Apr 1912
const tBorn = T('Born'), tTit = T('Titanic'), tL3 = LT('l3').t0, tFill1 = LT('l3').t1;
function year(t) {
  if (t < tBorn - 0.1) return NOW;                                           // hook: the full 116 years
  if (t < tBorn + 0.5) return lerp(NOW, BORN, E.inOutCubic(prog(t, tBorn - 0.1, tBorn + 0.5)));   // rewind to her birth
  if (t < tTit) return BORN;
  if (t < tL3) return lerp(BORN, TIT, E.outCubic(prog(t, tTit, tTit + 0.5)));
  return lerp(TIT, NOW, E.inOutCubic(prog(t, tL3, tFill1)));                // fill the century back up
}
function hud(ctx, t) {
  if (t >= EC) return;
  const y = year(t), age = Math.max(0, Math.floor(y - Y0 + (y >= Y1 - 0.01 ? 0 : 0))), X0 = 120, X1 = W - 120, LY = 236, px = (v) => lerp(X0, X1, clamp((v - Y0) / (Y1 - Y0)));
  ctx.save();
  text(ctx, 'NAOMI WHITEHEAD  ·  LIFELINE', cx, 112, font(30, 800, UI), 'rgba(246,236,222,0.92)', 'center', 3);
  ctx.fillStyle = 'rgba(18,12,8,0.62)'; M.rrect(ctx, 60, 150, W - 120, 150, 28); ctx.fill();
  ctx.strokeStyle = 'rgba(246,236,222,0.28)'; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(X0, LY); ctx.lineTo(X1, LY); ctx.stroke();
  for (let d = 1920; d <= 2020; d += 10) { ctx.fillStyle = 'rgba(246,236,222,0.35)'; ctx.fillRect(px(d) - 1.5, LY - 10, 3, 20); }
  ctx.strokeStyle = C.acc; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(X0, LY); ctx.lineTo(px(y), LY); ctx.stroke();
  // Titanic marker (appears when the line reaches 1912)
  const mk = sp(t, tTit); if (mk > 0) { ctx.save(); ctx.translate(px(TIT), LY); ctx.scale(mk, mk); ctx.fillStyle = C.white; ctx.beginPath(); ctx.arc(0, 0, 11, 0, TAU); ctx.fill(); ctx.restore(); }
  ctx.fillStyle = C.white; ctx.beginPath(); ctx.arc(px(y), LY, 15, 0, TAU); ctx.fill(); ctx.fillStyle = C.acc; ctx.beginPath(); ctx.arc(px(y), LY, 8, 0, TAU); ctx.fill();
  text(ctx, '1910', X0 - 6, 286, font(28, 800, UI), C.grey, 'left', 1);
  text(ctx, '2026', X1 + 6, 286, font(28, 800, UI), C.grey, 'right', 1);
  text(ctx, '' + Math.floor(y), X0 - 6, 196, font(44, 700, D), C.white, 'left');
  text(ctx, 'AGE ' + Math.max(0, Math.floor(y - BORN)), X1 + 6, 196, font(44, 700, D), C.accL, 'right');
  ctx.restore();
}
// ---------------------------------------------------------------- the data chart: oldest titleholders' ages (bars grow, running numbers)
const BARS = [['JEANNE CALMENT', 'FRANCE · OLDEST EVER', 122.45], ['ETHEL CATERHAM', 'UK · DIED 10 DEC 2026', 117.30], ['NAOMI WHITEHEAD', 'USA · OLDEST TODAY', 116.21]];
function bars(ctx, t, t0) {
  ctx.drawImage(BG, 0, 0);
  text(ctx, 'AGE IN YEARS', cx, 470, font(40, 800, UI), C.grey, 'center', 4);
  const BX = 130, BW = W - 260, top = 560;
  BARS.forEach(([n, sub, v], i) => {
    const k = E.outCubic(prog(t, t0 + 0.12 * i, t0 + 0.12 * i + 0.9)), y = top + i * 230, w = BW * ((v - 100) / 23) * k;
    text(ctx, n, BX, y, font(44, 800, UI), i === 2 ? C.accL : C.white, 'left', 2);
    text(ctx, sub, BX, y + 46, font(31, 700, UI), C.grey, 'left', 2);
    ctx.fillStyle = i === 2 ? C.acc : 'rgba(246,236,222,0.75)'; M.rrect(ctx, BX, y + 70, Math.max(8, w), 72, 14); ctx.fill();
    if (k > 0.05) text(ctx, '' + Math.floor(100 + (v - 100) * k), BX + Math.max(8, w) - 18, y + 130, font(60, 700, D), C.ink, 'right');
  });
  text(ctx, 'Source: Guinness World Records · LongeviQuest', cx, 1250, font(24, 700, UI), 'rgba(217,200,180,0.85)', 'center');
}
// ---------------------------------------------------------------- photos: full-bleed, Ken Burns, METEOR WIPE cuts
function shot(ctx, sh, t) {
  if (sh.k === 'bars') { bars(ctx, t, sh.t0); return; }
  const im = IMGS[sh.k]; if (!im) return;
  const p = prog(t, sh.t0 - 0.3, sh.t1 + 0.3); const z = sh.z[0] * (sh.z[1] / sh.z[0]) ** p;
  if (sh.fit) { ctx.drawImage(BLUR[sh.k], 0, 0, W, H); const sc = Math.min((W - 40) / im.width, 1100 / im.height) * (z / sh.z[0]) ** 0.5, w = im.width * sc, h = im.height * sc;
    ctx.drawImage(im, cx - w / 2, (sh.fy || 0.42) * H - h / 2, w, h); }
  else M.cover(ctx, im, 0, 0, W, H, { fx: sh.fx + (sh.pan || 0) * p, fy: sh.fy, zoom: z });
  if (sh.dark) { ctx.fillStyle = `rgba(18,12,8,${sh.dark})`; ctx.fillRect(0, 0, W, H); }
}
function grade(ctx) {
  const g = ctx.createLinearGradient(0, H - 860, 0, H); g.addColorStop(0, 'rgba(18,12,8,0)'); g.addColorStop(0.5, 'rgba(18,12,8,0.72)'); g.addColorStop(1, 'rgba(18,12,8,0.96)');
  ctx.fillStyle = g; ctx.fillRect(0, H - 860, W, 860);
  const g4 = ctx.createLinearGradient(0, 800, 0, 1180); g4.addColorStop(0, 'rgba(18,12,8,0)'); g4.addColorStop(0.4, 'rgba(18,12,8,0.4)'); g4.addColorStop(0.8, 'rgba(18,12,8,0.4)'); g4.addColorStop(1, 'rgba(18,12,8,0)'); ctx.fillStyle = g4; ctx.fillRect(0, 800, W, 380);
  const g2 = ctx.createLinearGradient(0, 0, 0, 480); g2.addColorStop(0, 'rgba(18,12,8,0.85)'); g2.addColorStop(0.5, 'rgba(18,12,8,0.45)'); g2.addColorStop(1, 'rgba(18,12,8,0)');
  ctx.fillStyle = g2; ctx.fillRect(0, 0, W, 480);
}
function photos(ctx, t) {
  const i = SHOTS.findIndex((x) => t >= x.t0 && t < x.t1); if (i < 0) return false;
  const cur = SHOTS[i], prev = SHOTS[i - 1];
  const p = prev ? E.inOutCubic(prog(t, cur.t0, cur.t0 + 0.34)) : 1;
  ctx.fillStyle = C.bg; ctx.fillRect(0, 0, W, H);
  if (p < 1) { // LIFELINE SWEEP: a teal line sweeps left -> right, the new photo is behind it (left)
    const x = lerp(-60, W + 60, p);
    shot(ctx, prev, t);
    ctx.save(); ctx.beginPath(); ctx.rect(0, 0, x, H); ctx.clip(); shot(ctx, cur, t); ctx.restore();
    ctx.fillStyle = C.acc; ctx.fillRect(x - 6, 0, 12, H); ctx.fillStyle = 'rgba(46,196,182,0.25)'; ctx.fillRect(x - 30, 0, 60, H);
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
  if (!S.cap) return;
  const ca = i === 0 ? 1 : clamp((t - S.t - 0.12) / 0.22);
  ctx.save(); ctx.globalAlpha = ca; const f2 = M.fitSize(ctx, S.cap, 800, UI, W - 2 * s.x - 60, 46, 0.03);
  ctx.font = font(f2, 800, UI); const cw = ctx.measureText(S.cap).width + 3 * S.cap.length + 44; ctx.fillStyle = 'rgba(18,12,8,0.68)'; M.rrect(ctx, cx - cw / 2, top + 222 - f2 * 0.36 - 34, cw, 68, 12); ctx.fill(); ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 8; text(ctx, S.cap, cx, top + 222, font(f2, 800, UI), C.white, 'center', 3); ctx.restore();
}
// ---------------------------------------------------------------- end card
function endCard(ctx, t) {
  ctx.drawImage(BG, 0, 0);
  const p = E.outCubic(prog(t, EC - 0.05, EC + 0.35)); ctx.save(); M.zoomAbout(ctx, 1.15 - 0.15 * p, cx, H / 2); ctx.globalAlpha = p;
  text(ctx, 'NAOMI WHITEHEAD  ·  116', cx, 330, font(38, 800, UI), C.accL, 'center', 3);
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
    text(ctx, 'Send this to the friend whose', 50, -4, font(44, 800, UI), C.white, 'center');
    text(ctx, "grandma is unstoppable", 50, 56, font(42, 800, UI), C.accL, 'center');
    ctx.restore(); }
  text(ctx, 'Sources: Guinness World Records · LongeviQuest · NPR', cx, 1545, font(25, 700, UI), 'rgba(180,190,208,0.9)', 'center');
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
  ctx.fillStyle = 'rgba(18,12,8,0.9)'; M.rrect(ctx, cx - 425, BAR_Y - h / 2, 850, h, 18); ctx.fill();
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
  [B(tBorn - 0.1), 'rewind', 'whoosh', { len: 0.5, from: 1500, to: 400 }], [B(tTit), 'titanic', 'pop'],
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
    const r = d.createRadialGradient(cx, 700, 40, cx, 700, 900); r.addColorStop(0, 'rgba(46,196,182,0.10)'); r.addColorStop(1, 'rgba(46,196,182,0)'); d.fillStyle = r; d.fillRect(0, 0, W, H);
    for (let i = 0; i < 220; i++) { d.fillStyle = `rgba(255,255,255,${0.1 + 0.5 * M.hash01(i, 77)})`; d.fillRect(M.hash01(i, 71) * W, M.hash01(i, 73) * H, 2.5, 2.5); } },
  draw(ctx, u, t) {
    if (t < EC) {
      if (!photos(ctx, t)) ctx.drawImage(BG, 0, 0);
      hud(ctx, t); card(ctx, t);
    } else endCard(ctx, t);
    subtitles(ctx, t);
  },
});
