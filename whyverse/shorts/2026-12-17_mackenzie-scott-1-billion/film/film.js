// "MacKenzie Scott gives $1 billion to Feeding America" — Whyverse 19:00 Baku Short, Thu 17 Dec 2026. Look: HARVEST AMBER (warm charcoal-brown + one amber
// accent, persistent FOOD BANK GRID HUD (25 dots = 250+ food banks) that turns into a lifetime-giving meter, CRATE LIFT cuts, City Harvest bar chart).
// Facts: AP via PBS/WSB 15 Dec, Forbes 15 Dec, Chronicle of Philanthropy 15 Dec. Template from 16 Dec Avengers. Pure function of time.
import * as M from './lib/motion.js';
const { W, H, E, prog, lerp, spring, SPRING, font, text, clamp, TAU } = M;
const TIMING = {"dur": 25.29, "lines": [{"id": "l1", "t0": 0.1, "t1": 3.992, "words": [{"w": "MacKenzie", "t": 0.13, "key": true, "br": false}, {"w": "Scott", "t": 0.733, "key": true, "br": true}, {"w": "just", "t": 1.107, "key": false, "br": false}, {"w": "gave", "t": 1.423, "key": false, "br": false}, {"w": "$1", "t": 1.739, "key": true, "br": false}, {"w": "billion", "t": 2.428, "key": true, "br": false}, {"w": "to", "t": 2.917, "key": false, "br": false}, {"w": "fight", "t": 3.118, "key": false, "br": false}, {"w": "hunger.", "t": 3.491, "key": true, "br": false}]}, {"id": "l2", "t0": 4.5, "t1": 6.287, "words": [{"w": "It's", "t": 4.53, "key": false, "br": false}, {"w": "her", "t": 4.747, "key": false, "br": false}, {"w": "biggest", "t": 4.964, "key": true, "br": false}, {"w": "known", "t": 5.373, "key": false, "br": false}, {"w": "gift", "t": 5.687, "key": false, "br": false}, {"w": "ever.", "t": 5.952, "key": false, "br": false}]}, {"id": "l3", "t0": 6.75, "t1": 10.91, "words": [{"w": "It", "t": 6.78, "key": false, "br": false}, {"w": "goes", "t": 7.003, "key": false, "br": false}, {"w": "to", "t": 7.352, "key": false, "br": false}, {"w": "over", "t": 7.575, "key": false, "br": false}, {"w": "250", "t": 7.925, "key": true, "br": false}, {"w": "food", "t": 8.688, "key": false, "br": false}, {"w": "banks,", "t": 9.037, "key": false, "br": true}, {"w": "no", "t": 9.473, "key": false, "br": false}, {"w": "strings", "t": 9.695, "key": true, "br": false}, {"w": "attached.", "t": 10.236, "key": false, "br": false}]}, {"id": "l4", "t0": 11.5, "t1": 15.266, "words": [{"w": "New", "t": 11.53, "key": false, "br": false}, {"w": "York's", "t": 11.782, "key": false, "br": false}, {"w": "food", "t": 12.146, "key": false, "br": false}, {"w": "bank", "t": 12.453, "key": false, "br": false}, {"w": "visits", "t": 12.761, "key": false, "br": false}, {"w": "nearly", "t": 13.181, "key": false, "br": false}, {"w": "doubled", "t": 13.601, "key": true, "br": false}, {"w": "since", "t": 14.076, "key": false, "br": false}, {"w": "2019.", "t": 14.44, "key": false, "br": false}]}, {"id": "l5", "t0": 15.75, "t1": 19.089, "words": [{"w": "In", "t": 15.78, "key": false, "br": false}, {"w": "total,", "t": 15.983, "key": false, "br": false}, {"w": "she", "t": 16.38, "key": false, "br": false}, {"w": "has", "t": 16.641, "key": false, "br": false}, {"w": "given", "t": 16.902, "key": false, "br": false}, {"w": "over", "t": 17.279, "key": false, "br": false}, {"w": "$26", "t": 17.598, "key": true, "br": false}, {"w": "billion.", "t": 18.526, "key": true, "br": false}]}, {"id": "l6", "t0": 20.0, "t1": 21.986, "words": [{"w": "Like", "t": 20.03, "key": true, "br": false}, {"w": "and", "t": 20.31, "key": false, "br": false}, {"w": "follow", "t": 20.54, "key": true, "br": false}, {"w": "Whyverse", "t": 20.922, "key": true, "br": false}, {"w": "for", "t": 21.406, "key": false, "br": false}, {"w": "more.", "t": 21.636, "key": false, "br": false}]}]};
const PHOTOS = {"usda00": {"src": "img/usda00.jpg", "name": "Central Pennsylvania Food Bank", "credit": "USDA / public domain"}, "canned": {"src": "img/canned.jpg", "name": "", "credit": "Jacob McGowin / Unsplash"}, "usda02": {"src": "img/usda02.jpg", "name": "", "credit": "USDA / public domain"}, "usda01": {"src": "img/usda01.jpg", "name": "", "credit": "USDA / public domain"}, "warehouse": {"src": "img/warehouse.jpg", "name": "", "credit": "Alvin David / Unsplash"}, "usda04": {"src": "img/usda04.jpg", "name": "", "credit": "USDA / public domain"}, "usda06": {"src": "img/usda06.jpg", "name": "", "credit": "USDA / public domain"}, "timessq": {"src": "img/timessq.jpg", "name": "New York City", "credit": "Andre Benz / Unsplash"}, "flatiron": {"src": "img/flatiron.jpg", "name": "", "credit": "Andre Benz / Unsplash"}, "cans": {"src": "img/cans.jpg", "name": "", "credit": "Donna Spearman / Unsplash"}, "bars": {"name": "", "credit": ""}};
const BEAT = {"offset": 0.00091, "period": 0.652197};
const SHOTS = [{"k": "usda00", "t0": 0, "t1": 1.689, "z": [1.0, 1.1], "fx": 0.62, "fy": 0.45, "dark": 0.05, "fit": 0, "tint": 0}, {"k": "canned", "t0": 1.689, "t1": 3.068, "z": [1.05, 1.18], "fx": 0.5, "fy": 0.5, "dark": 0.1, "fit": 0, "tint": 0}, {"k": "usda02", "t0": 3.068, "t1": 4.48, "z": [1.0, 1.1], "fx": 0.5, "fy": 0.5, "dark": 0.1, "fit": 0, "tint": 0}, {"k": "usda01", "t0": 4.48, "t1": 5.932, "z": [1.0, 1.1], "fx": 0.45, "fy": 0.5, "dark": 0.05, "fit": 0, "tint": 0}, {"k": "warehouse", "t0": 5.932, "t1": 7.825, "z": [1.0, 1.1], "fx": 0.5, "fy": 0.6, "dark": 0.05, "fit": 0, "tint": 0}, {"k": "usda04", "t0": 7.825, "t1": 9.423, "z": [1.0, 1.12], "fx": 0.55, "fy": 0.5, "dark": 0.05, "fit": 0, "tint": 0}, {"k": "usda06", "t0": 9.423, "t1": 11.48, "z": [1.0, 1.1], "fx": 0.35, "fy": 0.4, "dark": 0.05, "fit": 0, "tint": 0}, {"k": "timessq", "t0": 11.48, "t1": 12.711, "z": [1.0, 1.12], "fx": 0.5, "fy": 0.5, "dark": 0.05, "fit": 0, "tint": 0}, {"k": "bars", "t0": 12.711, "t1": 15.73, "z": [1, 1], "fx": 0.5, "fy": 0.5, "dark": 0, "fit": 0, "tint": 0}, {"k": "flatiron", "t0": 15.73, "t1": 17.548, "z": [1.0, 1.1], "fx": 0.5, "fy": 0.45, "dark": 0.3, "fit": 0, "tint": 0}, {"k": "cans", "t0": 17.548, "t1": 19.75, "z": [1.0, 1.12], "fx": 0.4, "fy": 0.55, "dark": 0.1, "fit": 0, "tint": 0}];
const STATES_IN = [{"at": null, "big": "$1 BILLION", "size": 260, "cap": "MACKENZIE SCOTT · TO FIGHT HUNGER"}, {"at": 3.068, "big": "FEEDING AMERICA", "white": true, "size": 150, "cap": "THE US FOOD-BANK NETWORK"}, {"at": 4.48, "big": "BIGGEST GIFT", "size": 170, "cap": "HER LARGEST PUBLICLY DISCLOSED"}, {"at": 5.932, "big": "A RECORD", "white": true, "size": 200, "cap": "FEEDING AMERICA'S LARGEST EVER"}, {"at": 7.825, "big": "250+", "size": 300, "cap": "FOOD BANKS ACROSS THE US"}, {"at": 9.423, "big": "NO STRINGS", "size": 200, "cap": "UNRESTRICTED · + $75M MORE"}, {"at": 11.48, "big": "NEW YORK", "white": true, "size": 200, "cap": "CITY HARVEST GETS $8.5M"}, {"at": 12.710999999999999, "hide": true}, {"at": 15.73, "big": "MACKENZIE SCOTT", "white": true, "size": 150, "cap": "PHILANTHROPIST"}, {"at": 17.548, "big": "$26 BILLION+", "size": 200, "cap": "GIVEN AWAY SINCE 2019"}];
const C = { bg: '#120D0A', bg2: '#2A1A10', ink: '#140E08', acc: '#FFB238', accL: '#FFD27F', grey: '#DED2C6', white: '#FFFFFF' };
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
let IMGS = {}, BG = null; const BLUR = {};

// ---------------------------------------------------------------- FOOD BANK GRID: persistent HUD, 25 dots = 250+ food banks, lit on "250"
const tFill0 = T('250') - 0.1, tFill1 = T('banks,') + 0.25, NDOT = 25;
const lit = (t) => Math.floor(NDOT * E.outCubic(prog(t, tFill0, tFill1)));
const tLife0 = T('$26') - 0.3, tLife1 = T('billion.') + 0.3;
function hud(ctx, t) {
  if (t >= EC) return;
  ctx.save();
  ctx.fillStyle = 'rgba(18,13,10,0.7)'; M.rrect(ctx, 50, 120, W - 100, 200, 26); ctx.fill();
  const life = t >= tLife0 - 0.05;
  const head = life ? 'SCOTT\u2019S GIVING SINCE 2019' : 'FEEDING AMERICA \u00b7 THE GIFT';
  text(ctx, head, cx, 172, font(34, 800, UI), 'rgba(245,236,226,0.95)', 'center', 3);
  if (!life) {
    const n = lit(t), X0 = 120, step = (W - 240) / (NDOT - 1);
    for (let i = 0; i < NDOT; i++) { const on = i < n || t < tFill0 - 0.2; const k = on && t >= tFill0 - 0.2 && i === n - 1 && n < NDOT ? 1.35 : 1;
      ctx.fillStyle = on ? C.acc : 'rgba(245,236,226,0.22)'; ctx.beginPath(); ctx.arc(X0 + i * step, 232, 11 * k, 0, TAU); ctx.fill(); }
    const lab = t < tFill0 - 0.2 ? '250+ FOOD BANKS \u00b7 $1,000,000,000' : (n >= NDOT ? '250+' : String(n * 10)) + ' FOOD BANKS \u00b7 NO STRINGS';
    text(ctx, lab, cx, 292, font(30, 800, UI), C.accL, 'center', 2);
  } else {
    const v = lerp(1, 26, E.inOutSine(prog(t, tLife0, tLife1))), X0 = 120, X1 = W - 120;
    ctx.fillStyle = 'rgba(245,236,226,0.18)'; M.rrect(ctx, X0, 220, X1 - X0, 24, 12); ctx.fill();
    ctx.fillStyle = C.acc; M.rrect(ctx, X0, 220, Math.max(24, (X1 - X0) * v / 26), 24, 12); ctx.fill();
    text(ctx, '$' + Math.round(v) + 'B+', cx, 298, font(46, 700, D), C.accL, 'center');
  }
  ctx.restore();
}
// ---------------------------------------------------------------- the data chart: City Harvest (New York) pantry + soup-kitchen visits
const BARS = [['2019', 'VISITS IN NEW YORK CITY', 25], ['2025', 'VISITS IN NEW YORK CITY', 45]];
function bars(ctx, t, t0) {
  ctx.drawImage(BG, 0, 0);
  text(ctx, 'FOOD PANTRY + SOUP KITCHEN VISITS', cx, 470, font(36, 800, UI), C.grey, 'center', 3);
  const BX = 120, BW = W - 240, top = 600;
  BARS.forEach(([n, sub, v], i) => {
    const k = E.outCubic(prog(t, t0 + 0.35 * i, t0 + 0.35 * i + 1.0)), y = top + i * 260, w = BW * (v / 48) * k;
    text(ctx, n, BX, y, font(64, 700, D), i === 1 ? C.accL : C.white, 'left');
    ctx.fillStyle = i === 1 ? C.acc : 'rgba(245,236,226,0.72)'; M.rrect(ctx, BX, y + 30, Math.max(8, w), 96, 16); ctx.fill();
    if (k > 0.05) text(ctx, Math.floor(v * k) + 'M', BX + Math.max(8, w) - 22, y + 104, font(66, 700, D), C.ink, 'right');
  });
  const kx = sp(t, t0 + 1.4); if (kx > 0) { ctx.save(); ctx.translate(W - 230, 560); ctx.scale(kx, kx); ctx.rotate(-0.08); ctx.fillStyle = C.white; M.rrect(ctx, -150, -46, 300, 92, 46); ctx.fill(); text(ctx, 'NEARLY 2\u00d7', 0, 18, font(48, 800, UI), C.ink, 'center'); ctx.restore(); }
  text(ctx, 'Source: City Harvest, via AP (15 Dec 2026)', cx, 1215, font(26, 700, UI), 'rgba(222,210,198,0.9)', 'center');
}
// ---------------------------------------------------------------- photos: full-bleed, Ken Burns, METEOR WIPE cuts
function shot(ctx, sh, t) {
  if (sh.k === 'bars') { bars(ctx, t, sh.t0); return; }
  const im = IMGS[sh.k]; if (!im) return;
  const p = prog(t, sh.t0 - 0.3, sh.t1 + 0.3); const z = sh.z[0] * (sh.z[1] / sh.z[0]) ** p;
  if (sh.fit) { ctx.drawImage(BLUR[sh.k], 0, 0, W, H); const sc = Math.min((W - 40) / im.width, 1100 / im.height) * (z / sh.z[0]) ** 0.5, w = im.width * sc, h = im.height * sc;
    ctx.drawImage(im, cx - w / 2, (sh.fy || 0.42) * H - h / 2, w, h); }
  else M.cover(ctx, im, 0, 0, W, H, { fx: sh.fx + (sh.pan || 0) * p, fy: sh.fy, zoom: z });
  if (sh.dark) { ctx.fillStyle = `rgba(18,13,10,${sh.dark})`; ctx.fillRect(0, 0, W, H); }
  if (sh.tint) { ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = 'rgb(255,200,120)'; ctx.fillRect(0, 0, W, H); ctx.restore(); }
}
function grade(ctx) {
  const g = ctx.createLinearGradient(0, H - 860, 0, H); g.addColorStop(0, 'rgba(18,13,10,0)'); g.addColorStop(0.5, 'rgba(18,13,10,0.72)'); g.addColorStop(1, 'rgba(18,13,10,0.96)');
  ctx.fillStyle = g; ctx.fillRect(0, H - 860, W, 860);
  const g4 = ctx.createLinearGradient(0, 800, 0, 1180); g4.addColorStop(0, 'rgba(18,13,10,0)'); g4.addColorStop(0.4, 'rgba(18,13,10,0.4)'); g4.addColorStop(0.8, 'rgba(18,13,10,0.4)'); g4.addColorStop(1, 'rgba(18,13,10,0)'); ctx.fillStyle = g4; ctx.fillRect(0, 800, W, 380);
  const g2 = ctx.createLinearGradient(0, 0, 0, 480); g2.addColorStop(0, 'rgba(18,13,10,0.85)'); g2.addColorStop(0.5, 'rgba(18,13,10,0.45)'); g2.addColorStop(1, 'rgba(18,13,10,0)');
  ctx.fillStyle = g2; ctx.fillRect(0, 0, W, 480);
}
function photos(ctx, t) {
  const i = SHOTS.findIndex((x) => t >= x.t0 && t < x.t1); if (i < 0) return false;
  const cur = SHOTS[i], prev = SHOTS[i - 1];
  const p = prev ? E.inOutCubic(prog(t, cur.t0, cur.t0 + 0.34)) : 1;
  ctx.fillStyle = C.bg; ctx.fillRect(0, 0, W, H);
  if (p < 1) { // CRATE LIFT: the new photo pushes the old one up out of frame (both on screen), amber seam
    const y = lerp(H, 0, p);
    ctx.save(); ctx.translate(0, y - H); shot(ctx, prev, t); ctx.restore();
    ctx.save(); ctx.translate(0, y); ctx.beginPath(); ctx.rect(0, 0, W, H); ctx.clip(); shot(ctx, cur, t); ctx.restore();
    ctx.fillStyle = C.acc; ctx.fillRect(0, y - 7, W, 14);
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
  ctx.font = font(f2, 800, UI); const cw = ctx.measureText(S.cap).width + 3 * S.cap.length + 44; ctx.fillStyle = 'rgba(18,13,10,0.68)'; M.rrect(ctx, cx - cw / 2, top + 222 - f2 * 0.36 - 34, cw, 68, 12); ctx.fill(); ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 8; text(ctx, S.cap, cx, top + 222, font(f2, 800, UI), C.white, 'center', 3); ctx.restore();
}
// ---------------------------------------------------------------- end card
function endCard(ctx, t) {
  ctx.drawImage(BG, 0, 0);
  const p = E.outCubic(prog(t, EC - 0.05, EC + 0.35)); ctx.save(); M.zoomAbout(ctx, 1.15 - 0.15 * p, cx, H / 2); ctx.globalAlpha = p;
  text(ctx, 'MACKENZIE SCOTT  ·  $1 BILLION', cx, 330, font(38, 800, UI), C.accL, 'center', 3);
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
    text(ctx, 'volunteers at a food bank', 50, 56, font(42, 800, UI), C.accL, 'center');
    ctx.restore(); }
  text(ctx, 'Sources: AP · Forbes · Chronicle of Philanthropy', cx, 1545, font(25, 700, UI), 'rgba(180,190,208,0.9)', 'center');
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
  ctx.fillStyle = 'rgba(18,13,10,0.9)'; M.rrect(ctx, cx - 425, BAR_Y - h / 2, 850, h, 18); ctx.fill();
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
  ...[0,5,10,15,20,24].map((i) => [B(tFill0 + (tFill1 - tFill0) * (i / NDOT)), 'dot' + i, 'tick']), [B(tLife0), 'life', 'whoosh', { len: 0.35, from: 500, to: 1400 }], [B(tLife1 - 0.1), 'life26', 'pop'],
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
