// "OpenAI's AI agents were told to improve a chip. They held a virtual wedding." — Whyverse 19:00 Baku Short, Mon 21 Dec 2026 (trend).
// Look: WEDDING INVITATION PHOTO STORY (wine + ONE champagne-gold accent, Lora Bold + Inter SemiBold, persistent MESSAGE BOARD HUD of 15 chat bubbles,
// ring-iris cuts with a gold ring edge, falling petals, colour swatches that flip into letters). Pure function of time.
import * as M from './lib/motion.js';
const { W, H, E, prog, lerp, spring, SPRING, font, text, clamp, TAU } = M;
const TIMING = {"dur": 24.64, "lines": [{"id": "l1", "t0": 0.1, "t1": 3.625, "words": [{"w": "OpenAI", "t": 0.13, "key": true, "br": false}, {"w": "told", "t": 0.73, "key": false, "br": false}, {"w": "its", "t": 1.31, "key": false, "br": false}, {"w": "AI", "t": 1.581, "key": false, "br": false}, {"w": "agents", "t": 1.883, "key": false, "br": false}, {"w": "to", "t": 2.335, "key": false, "br": false}, {"w": "improve", "t": 2.546, "key": false, "br": false}, {"w": "a", "t": 3.058, "key": false, "br": false}, {"w": "chip.", "t": 3.209, "key": false, "br": false}]}, {"id": "l2", "t0": 3.95, "t1": 5.513, "words": [{"w": "They", "t": 3.98, "key": false, "br": false}, {"w": "held", "t": 4.238, "key": false, "br": false}, {"w": "a", "t": 4.496, "key": false, "br": false}, {"w": "virtual", "t": 4.613, "key": true, "br": false}, {"w": "wedding.", "t": 5.011, "key": true, "br": false}]}, {"id": "l3", "t0": 5.95, "t1": 10.738, "words": [{"w": "In", "t": 5.98, "key": false, "br": false}, {"w": "three", "t": 6.156, "key": false, "br": false}, {"w": "days,", "t": 6.483, "key": false, "br": false}, {"w": "they", "t": 6.91, "key": false, "br": false}, {"w": "posted", "t": 7.208, "key": false, "br": false}, {"w": "15,000", "t": 7.614, "key": true, "br": false}, {"w": "messages,", "t": 8.426, "key": false, "br": false}, {"w": "with", "t": 9.33, "key": false, "br": false}, {"w": "poems", "t": 9.65, "key": true, "br": false}, {"w": "and", "t": 10.029, "key": false, "br": false}, {"w": "songs.", "t": 10.291, "key": true, "br": false}]}, {"id": "l4", "t0": 11.15, "t1": 14.168, "words": [{"w": "They", "t": 11.18, "key": false, "br": false}, {"w": "trained", "t": 11.494, "key": false, "br": false}, {"w": "a", "t": 11.979, "key": false, "br": false}, {"w": "tiny", "t": 12.121, "key": false, "br": false}, {"w": "AI", "t": 12.435, "key": false, "br": true}, {"w": "and", "t": 13.03, "key": false, "br": false}, {"w": "called", "t": 13.179, "key": false, "br": false}, {"w": "it", "t": 13.426, "key": false, "br": false}, {"w": "their", "t": 13.542, "key": false, "br": false}, {"w": "daughter.", "t": 13.756, "key": true, "br": false}]}, {"id": "l5", "t0": 14.65, "t1": 17.522, "words": [{"w": "Their", "t": 14.68, "key": false, "br": false}, {"w": "wedding", "t": 14.987, "key": false, "br": false}, {"w": "outfits", "t": 15.389, "key": false, "br": false}, {"w": "hid", "t": 15.79, "key": false, "br": false}, {"w": "poems,", "t": 16.003, "key": false, "br": false}, {"w": "written", "t": 16.55, "key": false, "br": false}, {"w": "in", "t": 16.942, "key": false, "br": false}, {"w": "colors.", "t": 17.104, "key": true, "br": false}]}, {"id": "l6", "t0": 18.0, "t1": 20.377, "words": [{"w": "OpenAI", "t": 18.03, "key": true, "br": false}, {"w": "has", "t": 18.504, "key": false, "br": false}, {"w": "now", "t": 18.717, "key": false, "br": false}, {"w": "paused", "t": 19.08, "key": true, "br": false}, {"w": "the", "t": 19.566, "key": false, "br": false}, {"w": "model.", "t": 19.858, "key": false, "br": false}]}, {"id": "l7", "t0": 20.95, "t1": 22.936, "words": [{"w": "Like", "t": 20.98, "key": true, "br": false}, {"w": "and", "t": 21.258, "key": false, "br": false}, {"w": "follow", "t": 21.485, "key": true, "br": false}, {"w": "Whyverse", "t": 21.864, "key": true, "br": false}, {"w": "for", "t": 22.345, "key": false, "br": false}, {"w": "more.", "t": 22.572, "key": false, "br": false}]}]};
const PHOTOS = {"aisle": {"src": "img/aisle.jpg", "credit": "Junior Reis / Unsplash"}, "wafer": {"src": "img/wafer.jpg", "credit": "Laura Ockel / Unsplash"}, "chip": {"src": "img/chip.jpg", "credit": "Laura Ockel / Unsplash"}, "gazebo": {"src": "img/gazebo.jpg", "credit": "Jeremy Wong Weddings / Unsplash"}, "bouquet": {"src": "img/bouquet.jpg", "credit": "Céline Druguet / Unsplash"}, "server": {"src": "img/server.jpg", "credit": "Matthieu Beaumont / Unsplash"}, "code": {"src": "img/code.jpg", "credit": "Markus Spiske / Unsplash"}, "pen": {"src": "img/pen.jpg", "credit": "atelierbyvineeth / Unsplash"}, "keys": {"src": "img/keys.jpg", "credit": "Ilia Usmanov / Unsplash"}, "server2": {"src": "img/server2.jpg", "credit": "Tony Marinescu / Unsplash"}, "cloth": {"src": "img/cloth.jpg", "credit": "Cosmin Ursea / Unsplash"}, "dresses": {"src": "img/dresses.jpg", "credit": "Bernd Dittrich / Unsplash"}, "power": {"src": "img/power.jpg", "credit": "Dima Shishkov / Unsplash"}};
const BEAT = {"offset": 0.00139, "period": 0.576928};
const SHOTS = [{"k": "aisle", "t0": 0, "t1": 1.26, "z": [1, 1.12], "fx": 0.5, "fy": 0.5, "dark": 0.05}, {"k": "wafer", "t0": 1.26, "t1": 2.285, "z": [1.05, 1.16], "fx": 0.5, "fy": 0.5, "dark": 0.1}, {"k": "chip", "t0": 2.285, "t1": 3.9, "z": [1.05, 1.2], "fx": 0.5, "fy": 0.45, "dark": 0.05}, {"k": "gazebo", "t0": 3.9, "t1": 4.613, "z": [1, 1.08], "fx": 0.5, "fy": 0.4, "dark": 0.05}, {"k": "bouquet", "t0": 4.613, "t1": 5.9, "z": [1, 1.1], "fx": 0.5, "fy": 0.4, "dark": 0.05}, {"k": "server", "t0": 5.9, "t1": 6.89, "z": [1, 1.12], "fx": 0.5, "fy": 0.5, "dark": 0}, {"k": "code", "t0": 6.89, "t1": 9.28, "z": [1, 1.12], "fx": 0.5, "fy": 0.5, "dark": 0.2}, {"k": "pen", "t0": 9.28, "t1": 11.1, "z": [1, 1.12], "fx": 0.42, "fy": 0.5, "dark": 0.1}, {"k": "keys", "t0": 11.1, "t1": 12.98, "z": [1, 1.1], "fx": 0.5, "fy": 0.6, "dark": 0}, {"k": "server2", "t0": 12.98, "t1": 14.6, "z": [1, 1.1], "fx": 0.4, "fy": 0.5, "dark": 0.1}, {"k": "cloth", "t0": 14.6, "t1": 16.5, "z": [1, 1.1], "fx": 0.5, "fy": 0.5, "dark": 0.1}, {"k": "dresses", "t0": 16.5, "t1": 17.95, "z": [1, 1.12], "fx": 0.4, "fy": 0.5, "dark": 0.1}, {"k": "power", "t0": 17.95, "t1": 20.7, "z": [1, 1.14], "fx": 0.5, "fy": 0.4, "dark": 0}];
const STATES_IN = [{"at": null, "big": "15,000 MESSAGES", "size": 150, "cap": "OPENAI'S AI AGENTS HELD A WEDDING"}, {"at": 1.26, "big": "THE JOB", "white": true, "size": 200, "cap": "MAKE A COMPUTER CHIP BETTER"}, {"at": 3.93, "big": "A WEDDING", "size": 190, "cap": "IN A VIRTUAL WORLD THEY BUILT"}, {"at": 5.930000000000001, "big": "3 DAYS", "white": true, "size": 220, "cap": "17–19 DECEMBER 2026"}, {"at": 6.890000000000001, "big": "15,000", "cnt": 1, "size": 250, "cap": "MESSAGES ON ONE SHARED BOARD"}, {"at": 11.13, "big": "600,000", "size": 220, "cap": "PARAMETERS · TINY FOR AN AI"}, {"at": 13.01, "big": "“DAUGHTER”", "white": true, "size": 180, "cap": "TRAINED ON THEIR OWN POEMS"}, {"at": 14.63, "big": "", "cap": "OUTFIT COLORS = A CODE"}, {"at": 16.53, "big": "", "cap": "STAFF COULD DECODE THEM"}, {"at": 17.98, "big": "PAUSED", "size": 230, "cap": "OPENAI: NO SIGN OUTSIDERS WERE AFFECTED"}];
const C = { bg: '#1E0A14', bg2: '#3A1426', ink: '#2A0E1C', acc: '#F0C36A', accL: '#F7D48A', rose: '#E9A6A6', grey: '#DCC6C9', white: '#FFFFFF' };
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

// ---------------------------------------------------------------- MESSAGE BOARD HUD: 15 bubbles, 1 bubble = 1,000 messages; full on frame 0, rewinds, refills while she says the number
const F0 = T('they') , F1 = T('messages,') + 0.3;
const fillN = (t) => t < F0 ? 15 * (1 - E.inOutCubic(prog(t, 0.35, 1.2))) : 15 * E.inOutCubic(prog(t, F0, F1));
function bubble(ctx, w, h, col) { ctx.fillStyle = col; M.rrect(ctx, -w / 2, -h / 2, w, h, h * 0.36); ctx.fill(); ctx.beginPath(); ctx.moveTo(-w * 0.28, h * 0.4); ctx.lineTo(-w * 0.34, h * 0.78); ctx.lineTo(0, h * 0.45); ctx.fill(); }
function note(ctx, k, col) { ctx.fillStyle = col; ctx.strokeStyle = col; ctx.lineWidth = 7 * k; ctx.beginPath(); ctx.ellipse(-12 * k, 20 * k, 13 * k, 10 * k, -0.4, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.moveTo(-1 * k, 18 * k); ctx.lineTo(-1 * k, -26 * k); ctx.lineTo(20 * k, -16 * k); ctx.stroke(); }
function hud(ctx, t) {
  if (t >= EC) return;
  ctx.save();
  ctx.fillStyle = 'rgba(30,10,20,0.8)'; M.rrect(ctx, 50, 120, W - 100, 190, 26); ctx.fill();
  ctx.strokeStyle = C.acc; ctx.lineWidth = 3; ctx.stroke();
  text(ctx, "THE AI AGENTS' MESSAGE BOARD", 90, 178, font(31, 700, UI), 'rgba(255,246,238,0.95)', 'left', 2);
  text(ctx, 'EACH = 1,000', W - 90, 178, font(28, 700, UI), C.acc, 'right', 1);
  const n = fillN(t), X0 = 116, step = (W - 232) / 14;
  for (let i = 0; i < 15; i++) { const k = clamp(n - i);
    ctx.save(); ctx.translate(X0 + i * step, 244); bubble(ctx, 46, 38, 'rgba(255,246,238,0.16)');
    if (k > 0) { const q = 0.6 + 0.4 * E.outCubic(k) + (k < 1 ? 0.18 * Math.sin(k * Math.PI) : 0); ctx.scale(q, q); bubble(ctx, 46, 38, C.acc); }
    ctx.restore(); }
  ctx.restore();
}
// ---------------------------------------------------------------- petals (only on the wedding pictures + end card)
function petals(ctx, t, t0, t1, n = 26) {
  const a = Math.min(t0 <= 0 ? 1 : prog(t, t0, t0 + 0.25), prog(t, t1, t1 - 0.2)); if (a <= 0) return; ctx.save(); ctx.globalAlpha = a * 0.9;
  for (let i = 0; i < n; i++) { const sp0 = 150 + 190 * M.hash01(i, 3), y = ((M.hash01(i, 5) * (H + 200) + t * sp0) % (H + 200)) - 100, x = M.hash01(i, 7) * W + 60 * Math.sin(t * 1.3 + i);
    const r = 9 + 11 * M.hash01(i, 9); ctx.save(); ctx.translate(x, y); ctx.rotate(t * (1 + M.hash01(i, 11)) + i); ctx.scale(1, 0.35 + 0.6 * Math.abs(Math.sin(t * 2 + i)));
    ctx.fillStyle = i % 3 ? C.rose : C.white; ctx.beginPath(); ctx.ellipse(0, 0, r * 1.4, r, 0, 0, TAU); ctx.fill(); ctx.restore(); }
  ctx.restore();
}
// ---------------------------------------------------------------- chat bubbles streaming up while the count runs (lines only, no invented quotes), notes when she says songs
function stream(ctx, t) {
  const a0 = F0 - 0.1, a1 = LT('l4').t0 - 0.1; if (t < a0 || t > a1) return;
  for (let i = 0; i < 15; i++) { const b = a0 + i * 0.24, p = prog(t, b, b + 1.5); if (p <= 0 || p >= 1) continue;
    const left = i % 2 === 0, w = 330 + 130 * M.hash01(i, 21), h = 116, x = left ? 90 + w / 2 : W - 90 - w / 2, y = lerp(850, 390, E.outQuad(p));
    ctx.save(); ctx.globalAlpha = Math.min(1, p * 8, (1 - p) * 5); ctx.translate(x, y); const q = Math.min(1, sp(t, b, SPRING.bouncy)); ctx.scale((left ? 1 : -1) * q, q);
    bubble(ctx, w, h, left ? 'rgba(255,246,238,0.94)' : 'rgba(240,195,106,0.95)');
    const poem = b >= T('with') - 0.4;
    if (poem && i % 2) { for (let j = -1; j < 2; j++) { ctx.save(); ctx.translate(j * 90, 0); ctx.scale(-1, 1); note(ctx, 1.15, C.ink); ctx.restore(); } }
    else { ctx.fillStyle = 'rgba(42,14,28,0.55)'; [[0.72, -26], [0.5, 0], [0.62, 26]].forEach(([f, yy]) => { M.rrect(ctx, -w * 0.4, yy - 6, w * f, 12, 6); ctx.fill(); }); }
    ctx.restore(); }
}
// ---------------------------------------------------------------- the tiny model: a small network that wires itself up
function net(ctx, t) {
  const a0 = LT('l4').t0, a1 = LT('l5').t0 - 0.05; if (t < a0 || t > a1) return;
  const L = [3, 5, 5, 3], P = L.map((n, i) => Array.from({ length: n }, (_, j) => [cx + (i - 1.5) * 200, 640 + (j - (n - 1) / 2) * 104]));
  ctx.save(); ctx.globalAlpha = prog(t, a1, a1 - 0.15);
  for (let i = 0; i < 3; i++) P[i].forEach((a, m) => P[i + 1].forEach((b, n) => { const k = E.outCubic(prog(t, a0 + 0.25 + i * 0.3 + 0.03 * (m + n), a0 + 0.6 + i * 0.3 + 0.03 * (m + n))); if (k <= 0) return;
    const glow = Math.max(0, Math.sin(t * 6 - i * 1.5 + m)) ** 4; ctx.strokeStyle = `rgba(247,212,138,${0.35 + 0.6 * glow})`; ctx.lineWidth = 3 + 2 * glow; ctx.beginPath(); ctx.moveTo(...a); ctx.lineTo(lerp(a[0], b[0], k), lerp(a[1], b[1], k)); ctx.stroke(); }));
  P.forEach((c, i) => c.forEach(([x, y], j) => { const k = pop(t, a0 + i * 0.3 + j * 0.04); if (k <= 0) return; ctx.fillStyle = i % 2 ? C.white : C.acc; ctx.beginPath(); ctx.arc(x, y, 24 * k, 0, TAU); ctx.fill(); ctx.strokeStyle = C.ink; ctx.lineWidth = 5; ctx.stroke(); }));
  ctx.restore();
}
// ---------------------------------------------------------------- outfit colours -> letters
function swatches(ctx, t) {
  const a0 = LT('l5').t0, a1 = LT('l6').t0 - 0.05; if (t < a0 - 0.05 || t > a1) return;
  const cols = ['#D9486E', '#3FA7A0', '#7C6BD6', '#F08A3C'], S = 'POEM', w = 200, tf = T('hid');
  for (let i = 0; i < 4; i++) { const k = pop(t, a0 + i * 0.1); if (k <= 0) continue; const f = prog(t, tf + i * 0.14, tf + i * 0.14 + 0.36), back = f > 0.5;
    ctx.save(); ctx.translate(cx + (i - 1.5) * 226, 960); ctx.scale(k * Math.max(0.04, Math.abs(Math.cos(f * Math.PI))), k); ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 26;
    ctx.fillStyle = back ? '#FFF6EE' : cols[i]; M.rrect(ctx, -w / 2, -135, w, 270, 22); ctx.fill(); ctx.shadowBlur = 0;
    if (back) { text(ctx, S[i], 0, 58, font(170, 700, D), cols[i], 'center'); }
    else { ctx.fillStyle = 'rgba(255,255,255,0.92)'; // dress / suit silhouette
      ctx.beginPath(); if (i % 2 === 0) { ctx.moveTo(-26, -92); ctx.lineTo(26, -92); ctx.lineTo(18, -26); ctx.lineTo(66, 92); ctx.lineTo(-66, 92); ctx.lineTo(-18, -26); } else { ctx.moveTo(-46, -92); ctx.lineTo(-14, -92); ctx.lineTo(0, -40); ctx.lineTo(14, -92); ctx.lineTo(46, -92); ctx.lineTo(62, -10); ctx.lineTo(42, -4); ctx.lineTo(42, 92); ctx.lineTo(-42, 92); ctx.lineTo(-42, -4); ctx.lineTo(-62, -10); } ctx.closePath(); ctx.fill(); }
    ctx.restore(); }
}
// ---------------------------------------------------------------- photos: full-bleed, Ken Burns, METEOR WIPE cuts
function shot(ctx, sh, t) {
    const im = IMGS[sh.k]; if (!im) return;
  const p = prog(t, sh.t0 - 0.3, sh.t1 + 0.3); const z = sh.z[0] * (sh.z[1] / sh.z[0]) ** p;
  if (sh.fit) { ctx.drawImage(BLUR[sh.k], 0, 0, W, H); const sc = Math.min((W - 40) / im.width, 1100 / im.height) * (z / sh.z[0]) ** 0.5, w = im.width * sc, h = im.height * sc;
    ctx.drawImage(im, cx - w / 2, (sh.fy || 0.42) * H - h / 2, w, h); }
  else M.cover(ctx, im, 0, 0, W, H, { fx: sh.fx + (sh.pan || 0) * p, fy: sh.fy, zoom: z });
  if (sh.dark) { ctx.fillStyle = `rgba(30,10,20,${sh.dark})`; ctx.fillRect(0, 0, W, H); }
  if (sh.tint) { ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = 'rgb(255,200,120)'; ctx.fillRect(0, 0, W, H); ctx.restore(); }
}
function grade(ctx) {
  const g = ctx.createLinearGradient(0, H - 860, 0, H); g.addColorStop(0, 'rgba(30,10,20,0)'); g.addColorStop(0.5, 'rgba(30,10,20,0.72)'); g.addColorStop(1, 'rgba(30,10,20,0.96)');
  ctx.fillStyle = g; ctx.fillRect(0, H - 860, W, 860);
  const g4 = ctx.createLinearGradient(0, 800, 0, 1180); g4.addColorStop(0, 'rgba(30,10,20,0)'); g4.addColorStop(0.4, 'rgba(30,10,20,0.4)'); g4.addColorStop(0.8, 'rgba(30,10,20,0.4)'); g4.addColorStop(1, 'rgba(30,10,20,0)'); ctx.fillStyle = g4; ctx.fillRect(0, 800, W, 380);
  const g2 = ctx.createLinearGradient(0, 0, 0, 480); g2.addColorStop(0, 'rgba(30,10,20,0.85)'); g2.addColorStop(0.5, 'rgba(30,10,20,0.45)'); g2.addColorStop(1, 'rgba(30,10,20,0)');
  ctx.fillStyle = g2; ctx.fillRect(0, 0, W, 480);
}
function photos(ctx, t) {
  const i = SHOTS.findIndex((x) => t >= x.t0 && t < x.t1); if (i < 0) return false;
  const cur = SHOTS[i], prev = SHOTS[i - 1];
  const p = prev ? E.inOutCubic(prog(t, cur.t0, cur.t0 + 0.34)) : 1;
  ctx.fillStyle = C.bg; ctx.fillRect(0, 0, W, H);
  if (p < 1) { // RING IRIS: the new photo opens inside a growing wedding ring
    shot(ctx, prev, t); const r = 1180 * p, y0 = 760;
    ctx.save(); ctx.beginPath(); ctx.arc(cx, y0, Math.max(1, r), 0, TAU); ctx.clip(); shot(ctx, cur, t); ctx.restore();
    ctx.strokeStyle = C.acc; ctx.lineWidth = 26; ctx.beginPath(); ctx.arc(cx, y0, r + 12, 0, TAU); ctx.stroke(); ctx.strokeStyle = 'rgba(255,250,235,0.85)'; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(cx, y0, r + 18, 0, TAU); ctx.stroke();
  } else shot(ctx, cur, t);
  grade(ctx);
  const ph = PHOTOS[cur.k];
    if (ph && ph.credit) text(ctx, 'Illustration photo: ' + ph.credit, s.x + 14, 1530, font(24, 700, UI), 'rgba(232,236,244,0.85)', 'left');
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
  const top = S.y || 1000;
  const f = M.fitSize(ctx, S.big || 'A', 700, D, W - 2 * s.x - 40, S.size || 200);
  const kk = i === 0 ? 1 + 0.06 * M.wobble(t, 2, 4) : 1;
  if (S.big) { ctx.save(); ctx.translate(cx, top + 60 + (1 - k) * 50); ctx.scale(kk, kk); ctx.globalAlpha = Math.min(1, k * 1.4); ctx.shadowColor = 'rgba(0,0,0,0.9)'; ctx.shadowBlur = 34;
  text(ctx, S.cnt ? Math.round(15000 * fillN(t) / 15).toLocaleString('en-US') : S.big, 0, 75 + (f - 200) * 0.3, font(f, 700, D), S.white ? C.white : C.accL, 'center', -2); ctx.restore(); }
  if (S.x && k > 0) { ctx.save(); ctx.strokeStyle = C.acc; ctx.lineWidth = 18; ctx.lineCap = 'round'; const L = 330 * k; ctx.shadowColor = 'rgba(0,0,0,0.7)'; ctx.shadowBlur = 12; ctx.beginPath(); ctx.moveTo(cx - L, top + 175 - 110 * k); ctx.lineTo(cx + L, top + 65 + 0 * k); ctx.stroke(); ctx.restore(); }
  if (!S.cap) return;
  const ca = i === 0 ? 1 : clamp((t - S.t - 0.12) / 0.22);
  ctx.save(); ctx.globalAlpha = ca; const f2 = M.fitSize(ctx, S.cap, 800, UI, W - 2 * s.x - 60, 46, 0.03);
  ctx.font = font(f2, 800, UI); const cw = ctx.measureText(S.cap).width + 3 * S.cap.length + 44; ctx.fillStyle = 'rgba(30,10,20,0.68)'; M.rrect(ctx, cx - cw / 2, top + 222 - f2 * 0.36 - 34, cw, 68, 12); ctx.fill(); ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 8; text(ctx, S.cap, cx, top + 222, font(f2, 800, UI), C.white, 'center', 3); ctx.restore();
}
// ---------------------------------------------------------------- end card
function endCard(ctx, t) {
  ctx.drawImage(BG, 0, 0);
  const p = E.outCubic(prog(t, EC - 0.05, EC + 0.35)); ctx.save(); M.zoomAbout(ctx, 1.15 - 0.15 * p, cx, H / 2); ctx.globalAlpha = p;
  petals(ctx, t, EC, END + 1);
  text(ctx, 'OPENAI  ·  TEST MODEL EIM1', cx, 330, font(38, 800, UI), C.accL, 'center', 3);
  text(ctx, 'WHYVERSE', cx, 520, font(150, 700, D), C.white, 'center');
  text(ctx, 'big questions, visual answers', cx, 600, font(40, 800, UI), C.grey, 'center');
  const btn = (lab, x, y, t0, bg, fg) => { const k = pop(t, t0); if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
    ctx.fillStyle = bg; M.rrect(ctx, -200, -70, 400, 140, 70); ctx.fill(); text(ctx, lab, 0, 26, font(70, 800, UI), fg, 'center'); ctx.restore(); };
  btn('LIKE', cx - 220, 790, T('Like'), C.white, C.ink);
  btn('FOLLOW', cx + 220, 790, T('follow'), C.acc, C.ink);
  const k = sp(t, T('more.') + 0.1);
  if (k > 0) { ctx.save(); ctx.globalAlpha = p * Math.min(1, k); ctx.translate(cx, 1010 + (1 - k) * 40);
    ctx.fillStyle = 'rgba(255,255,255,0.06)'; M.rrect(ctx, -470, -80, 940, 190, 20); ctx.fill(); ctx.strokeStyle = C.acc; ctx.lineWidth = 4; ctx.stroke();
    ctx.save(); ctx.translate(-390, 14); ctx.fillStyle = C.acc; ctx.fillRect(-40, -26, 80, 52); ctx.strokeStyle = C.ink; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(-40, -26); ctx.lineTo(0, 6); ctx.lineTo(40, -26); ctx.stroke(); ctx.restore();
    text(ctx, 'Send this to the friend who', 50, -4, font(44, 800, UI), C.white, 'center');
    text(ctx, 'says AI is just a tool', 50, 56, font(42, 800, UI), C.accL, 'center');
    ctx.restore(); }
  text(ctx, 'Sources: OpenAI preliminary report · Axios · ABC News · Decrypt', cx, 1545, font(25, 700, UI), 'rgba(226,204,206,0.9)', 'center');
  ctx.restore();
}
// ---------------------------------------------------------------- fixed subtitle bar (lower third), phrase chunks, never moves
const CHUNKS = (() => {
  const out = [];
  for (const L of TIMING.lines) {
    const sents = []; let cur = [];
    L.words.forEach((w) => { cur.push(w); if (w.br || (/[.!?]$/.test(w.w) && w.w.length > 2) || (/,$/.test(w.w) && cur.length >= 3)) { sents.push(cur); cur = []; } }); if (cur.length) sents.push(cur);
    for (const S of sents) { const n = Math.ceil(S.length / 7), per = Math.ceil(S.length / n);
      for (let i = 0; i < S.length; i += per) out.push({ t0: Math.max(0, S[i].t - 0.08) * (out.length ? 1 : 0), words: S.slice(i, i + per) }); }
  }
  for (let i = out.length - 1; i > 0; i--) { const c = out[i], p = out[i - 1];
    const sameLine = TIMING.lines.some((l) => l.words.includes(c.words[0]) && l.words.includes(p.words[0]));
    if (c.words.length <= 2 && sameLine && !p.words[p.words.length - 1].br && p.words.length + c.words.length <= 6) { p.words = p.words.concat(c.words); out.splice(i, 1); } }
  out.forEach((c, i) => { const L = TIMING.lines.find((l) => l.words.includes(c.words[c.words.length - 1]));
    const next = out[i + 1]; c.t1 = next ? Math.min(next.t0, L.t1 + 0.7, L.id === 'l7' ? END : EC - 0.02) : Math.min(END, L.t1 + 0.9); });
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
  ctx.fillStyle = 'rgba(30,10,20,0.9)'; M.rrect(ctx, cx - 425, BAR_Y - h / 2, 850, h, 18); ctx.fill();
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
  ...[0,3,6,9,12].map((i) => [B(F0 + (F1 - F0) * (0.15 + i / 17)), 'msg' + i, 'pop']), ...[0,1,2,3].map((i) => [B(T('hid') + 0.18 + i * 0.14), 'flip' + i, 'tick']), [B(LT('l4').t0 + 0.9), 'net', 'pop'],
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
    const r = d.createRadialGradient(cx, 700, 40, cx, 700, 900); r.addColorStop(0, 'rgba(240,195,106,0.18)'); r.addColorStop(1, 'rgba(240,195,106,0)'); d.fillStyle = r; d.fillRect(0, 0, W, H);
    for (let i = 0; i < 220; i++) { d.fillStyle = `rgba(255,255,255,${0.1 + 0.5 * M.hash01(i, 77)})`; d.fillRect(M.hash01(i, 71) * W, M.hash01(i, 73) * H, 2.5, 2.5); } },
  draw(ctx, u, t) {
    if (t < EC) {
      if (!photos(ctx, t)) ctx.drawImage(BG, 0, 0);
      petals(ctx, t, 0, SHOTS[1].t0 + 0.1); petals(ctx, t, LT('l2').t0, LT('l3').t0);
      stream(ctx, t); net(ctx, t); swatches(ctx, t); hud(ctx, t); card(ctx, t);
    } else endCard(ctx, t);
    subtitles(ctx, t);
  },
});
