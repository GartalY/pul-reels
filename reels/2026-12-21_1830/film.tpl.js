// «Van zəlzələsi: 7, yoxsa 5,7?» — @bilirdinizmi_az 18:30 animated reel, Mon 21 Dec 2026 (trend, sober), voice = Arif (ElevenLabs, atempo 0.92, 0.3 s sentence pauses).
// Muradiyə (Van) 20 Dec 2026 01:36 Baku: M 5,7 (AFAD); 7 bal at the epicentre, up to 3–4 bal in Naxçıvan. 2011: AZ rescuers saved 12. Map water: Natural Earth (public domain); no borders drawn.
import * as M from './lib/motion.js';
const { W, H, FORMAT, E, prog, lerp, spring, SPRING, font, text, rrect, shake, hash01, clamp, TAU } = M;

const TIMING = __TIMING__;
const C = {
  night: '#04121C', deep: '#0B2436', chalk: '#F4EEE2', white: '#FFFFFF', ink: '#061018', gold: '#FFC629', red: '#FF4D3D',
  sea: '#2FB8D6', paper: '#F3EBDA', rock: '#3A4A55', blue: '#1F5FBF',
};
const D = 'Display', UI = 'UI';
const s = FORMAT.safe, cx = W / 2;
const sp = (t, t0, cfg = SPRING.snappy) => (t < t0 ? 0 : spring(t - t0, cfg));
const pop = (t, t0) => Math.min(1.08, sp(t, t0, SPRING.bouncy));
const CH = TIMING.chunks;
const C0 = (i) => CH[i].t0;
const B = (t) => t / 0.5;
const WD = TIMING.words; const wt = (i) => WD[i].start;
const WH = (t, from, to) => [B(t), 'whip', 'whoosh', { len: 0.3, from, to }];
const BAR0 = 1252, BAR1 = 1442;

// ---------------------------------------------------------------- helpers
function outline(ctx, w = 6, col = C.ink) { ctx.lineWidth = w; ctx.strokeStyle = col; ctx.lineJoin = 'round'; ctx.stroke(); }
function big(ctx, str, x, y, size, col, k, { stroke = C.ink, fam = D, wt = 800, sw = 0.1 } = {}) {
  if (k <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
  ctx.font = font(size, wt, fam); ctx.textAlign = 'center'; ctx.lineJoin = 'round';
  if (stroke) { ctx.lineWidth = size * sw; ctx.strokeStyle = stroke; ctx.strokeText(str, 0, 0); }
  ctx.fillStyle = col; ctx.fillText(str, 0, 0); ctx.restore();
}
function stamp(ctx, label, x, y, size, k, { bg = C.gold, fg = C.ink, rot = -0.04, edge = C.ink, sub = '' } = {}) {
  if (k <= 0) return; const q = Math.min(1, k), sc = lerp(1.4, 1, q) * (k > 1 ? k : 1);
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(sc, sc);
  ctx.font = font(size, 800, D); let w = ctx.measureText(label).width + size * 1.1;
  if (sub) { ctx.font = font(Math.max(50, size * 0.4), 700, UI); w = Math.max(w, ctx.measureText(sub).width + size * 0.8); }
  const sz2 = Math.max(50, size * 0.4), h = size * 1.5 + (sub ? sz2 * 1.5 : 0), y0 = -h / 2;
  rrect(ctx, -w / 2, y0, w, h, size * 0.22); ctx.fillStyle = bg; ctx.fill(); outline(ctx, 7, edge);
  text(ctx, label, 0, y0 + size * 1.08, font(size, 800, D), fg, 'center');
  if (sub) text(ctx, sub, 0, y0 + size * 1.2 + sz2 * 1.15, font(sz2, 700, UI), fg === C.white ? C.white : C.rock, 'center');
  ctx.restore();
}
function whip(ctx, t, t0, a, b, dur = 0.3) {
  const p = E.inOutCubic(prog(t, t0 - dur * 0.55, t0 + dur * 0.45));
  if (p <= 0) return a(); if (p >= 1) return b();
  const clip = () => { ctx.beginPath(); ctx.rect(0, 0, W, H); ctx.clip(); };
  ctx.save(); ctx.translate(-p * W, 0); clip(); a(); ctx.restore(); ctx.save(); ctx.translate((1 - p) * W, 0); clip(); b(); ctx.restore();
}
function envelope(ctx, x, y, w) {
  const h = w * 0.68; ctx.save(); ctx.translate(x, y);
  rrect(ctx, -w / 2, -h / 2, w, h, 6); ctx.fillStyle = C.chalk; ctx.fill(); outline(ctx, 4);
  ctx.beginPath(); ctx.moveTo(-w / 2 + 3, -h / 2 + 3); ctx.lineTo(0, h * 0.08); ctx.lineTo(w / 2 - 3, -h / 2 + 3); outline(ctx, 4); ctx.restore();
}

// FULL-BLEED photo: fills 1080x1920, log Ken-Burns zoom, punch-in on its cut. Small photos: blurred copy behind + sharp on top.
function full(ctx, img, t, t0, { crop = null, z0 = 1.0, z1 = 1.12, dur = 3, fx = 0.5, fy = 0.5, panX = 0, dim = 0, grad = 1, small = false, cy = 680, bright = 0.45, filt = '', fw = 1 } = {}) {
  if (!img) { ctx.fillStyle = C.deep; ctx.fillRect(0, 0, W, H); return; }
  const p = clamp((t - t0) / dur), z = z0 * (z1 / z0) ** p, punch = 1 + 0.05 * Math.exp(-Math.max(0, t - t0) * 9);
  const [sx, sy, sw, sh] = crop || [0, 0, img.width, img.height];
  if (small) {
    const sc0 = Math.max(W / sw, H / sh) * 1.1; ctx.save(); ctx.filter = `blur(28px) brightness(${bright})`;
    ctx.drawImage(img, sx, sy, sw, sh, (W - sw * sc0) / 2, (H - sh * sc0) / 2, sw * sc0, sh * sc0); ctx.restore();
    const sc = (W * fw / sw) * z * punch, dw = sw * sc, dh = sh * sc;
    ctx.drawImage(img, sx, sy, sw, sh, (W - dw) / 2, cy - dh / 2, dw, dh);
  } else {
    const sc = Math.max(W / sw, H / sh) * z * punch, dw = sw * sc, dh = sh * sc;
    const ox = (W - dw) * clamp(fx + panX * (p - 0.5)), oy = (H - dh) * fy;
    if (filt) ctx.filter = filt; ctx.drawImage(img, sx, sy, sw, sh, ox, oy, dw, dh); ctx.filter = 'none';
  }
  if (dim > 0) { ctx.fillStyle = `rgba(2,10,16,${dim})`; ctx.fillRect(0, 0, W, H); }
  if (grad > 0) { const g = ctx.createLinearGradient(0, 1000, 0, H); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, `rgba(0,0,0,${0.75 * grad})`); ctx.fillStyle = g; ctx.fillRect(0, 1000, W, H - 1000);
    const g2 = ctx.createLinearGradient(0, 0, 0, 380); g2.addColorStop(0, `rgba(0,0,0,${0.4 * grad})`); g2.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g2; ctx.fillRect(0, 0, W, 380); }
}
// clean lower label on the photo (no box frame): name + small sub, above the subtitle bar
function label(ctx, name, sub, k, y = 1105) {
  if (k <= 0) return; const q = Math.min(1, k);
  ctx.save(); ctx.globalAlpha = q; ctx.translate(cx + (1 - q) * -120, y);
  let ns = 92; ctx.font = font(ns, 800, D); while (ctx.measureText(name).width > W - 200 && ns > 50) { ns -= 4; ctx.font = font(ns, 800, D); }
  const w = Math.max(ctx.measureText(name).width, sub ? (ctx.font = font(54, 700, UI), ctx.measureText(sub).width) : 0) + 90;
  rrect(ctx, -w / 2, -118, w, sub ? 196 : 140, 26); ctx.fillStyle = 'rgba(3,10,16,0.74)'; ctx.fill();
  ctx.fillStyle = C.gold; ctx.fillRect(-w / 2 + 30, -118, (w - 60) * q, 8);
  big(ctx, name, 0, -20, ns, C.white, 1, { sw: 0.08 });
  if (sub) big(ctx, sub, 0, 50, 54, C.gold, 1, { fam: UI, wt: 700, sw: 0.12 });
  ctx.restore();
}

// ---------------------------------------------------------------- SUBTITLE BAR (fixed, lower third, phrases)
function subtitles(ctx, t) {
  const y0 = BAR0, y1 = BAR1;
  ctx.save(); rrect(ctx, 36, y0, W - 72, y1 - y0, 26); ctx.fillStyle = 'rgba(3,10,16,0.86)'; ctx.fill();
  ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(255,198,41,0.55)'; ctx.stroke(); ctx.restore();
  const ch = CH.find((c) => t >= c.t0 && t < c.t1) || (t >= CH[CH.length - 1].t1 ? CH[CH.length - 1] : null); if (!ch) return;
  const a = ch.t0 <= 0 ? 1 : clamp((t - ch.t0) / 0.08);
  const brk = ch.text.indexOf('|'), words = ch.text.replace('|', ' ').split(' '); const maxW = W - 72 - 80;
  let size = 76, lines;
  for (;;) {
    ctx.font = font(size, 800, D); const sw = ctx.measureText(' ').width; lines = [[]]; let lw = 0;
    for (const w of words) { const ww = ctx.measureText(w).width;
      if (lines[lines.length - 1].length && lw + sw + ww > maxW) { lines.push([]); lw = 0; }
      lw += (lines[lines.length - 1].length ? sw : 0) + ww; lines[lines.length - 1].push(w); }
    if (lines.length <= 2 || size < 50) break; size -= 4;
  }
  if (lines.length === 2) { // balanced split: no orphan word on line 2
    const ww = (a) => ctx.measureText(a.join(' ')).width; let best = null;
    for (let i = 1; i < words.length; i++) { const m = Math.max(ww(words.slice(0, i)), ww(words.slice(i))); if (m <= maxW && (!best || m < best[0])) best = [m, i]; }
    if (brk > 0) best = [0, ch.text.slice(0, brk).split(' ').length];
    if (best) lines = [words.slice(0, best[1]), words.slice(best[1])];
  }
  ctx.save(); ctx.globalAlpha = a; ctx.font = font(size, 800, D); ctx.textAlign = 'left'; ctx.lineJoin = 'round';
  const sw = ctx.measureText(' ').width, lh = size * 1.18, yc = (y0 + y1) / 2 - ((lines.length - 1) * lh) / 2 + size * 0.36;
  const strip = (w) => w.replace(/[«»:,.!?—]/g, '');
  lines.forEach((ln, li) => {
    const tw = ln.reduce((q, w) => q + ctx.measureText(w).width, 0) + sw * (ln.length - 1); let x = W / 2 - tw / 2;
    ln.forEach((w) => { ctx.lineWidth = size * 0.14; ctx.strokeStyle = C.ink; ctx.strokeText(w, x, yc + li * lh);
      ctx.fillStyle = ch.keys.some((k) => strip(k) === strip(w)) ? C.gold : C.white; ctx.fillText(w, x, yc + li * lh); x += ctx.measureText(w).width + sw; });
  });
  ctx.restore();
}



// ---------------------------------------------------------------- shots
const LAKES = __LAKES__;
const S = { A: 0, B: wt(4) - 0.35, C: C0(2), D: C0(3), E: C0(4), F: C0(5), G: C0(6), H: C0(7), I: C0(8), J: wt(36) - 0.06, K: wt(38) - 0.06, L: C0(10) };
const hit = (t, t0, a = 0.18) => (t < t0 ? 1 : 1 + a * Math.exp(-(t - t0) * 8));
const QUAKE = '#FF6A3D';
const HITS = [
  [B(0.02), 'hook', 'thud'], [B(wt(2) + 0.02), '7', 'thud'],
  WH(S.B, 600, 1800), [B(wt(4) + 0.02), '5,7?', 'thud'],
  WH(S.C, 1800, 600), [B(wt(9) + 0.02), 'tick 7', 'tick'], [B(wt(11) + 0.02), 'tick 5,7', 'thud'],
  WH(S.D, 600, 1800), [B(S.D + 0.15), 'MAQNITUDA', 'click'],
  WH(S.E, 1800, 600), [B(wt(19) + 0.05), '5,7 lands', 'thud'],
  WH(S.F, 600, 1800), [B(S.F + 0.15), 'BAL', 'click'], [B(wt(24)), 'ground shakes', 'sub'],
  WH(S.G, 1800, 600), [B(wt(27) + 0.02), '7 bal', 'thud'],
  WH(S.H, 600, 1800), [B(S.H + 0.1), 'rings', 'sub'], [B(wt(29)), 'Naxçıvan 3–4', 'thud'],
  [B(S.I + 0.1), 'map pulls out', 'whoosh'], [B(S.I + 0.35), 'route', 'tick'], [B(S.J - 0.25), 'lands Van', 'tick'],
  WH(S.J, 1800, 600), [B(S.J + 0.3), '200', 'thud'],
  WH(S.K, 600, 1800), [B(wt(40)), 'lights', 'tick'], [B(wt(42)), '12', 'thud'],
  WH(S.L, 1800, 600), [B(S.L + 0.05), 'BƏYƏN', 'click'], [B(S.L + 0.7), 'İZLƏ', 'click'], [B(S.L + 1.4), 'send line', 'tick'],
];
// ground tremor: deterministic sum of sines, amp in px
const trem = (t, a) => [a * (Math.sin(t * 71) + 0.6 * Math.sin(t * 113 + 1)) * 0.6, a * (Math.sin(t * 83 + 2) + 0.6 * Math.sin(t * 131)) * 0.6];
function shaken(ctx, t, a, fn) { const [x, y] = trem(t, a); ctx.save(); ctx.translate(W / 2 + x, H / 2 + y); ctx.scale(1.03, 1.03); ctx.translate(-W / 2, -H / 2); fn(); ctx.restore(); }
// seismograph trace running right -> left; amp(ts) is the quake envelope in px at sample time ts
function trace(ctx, t, y, amp, col = QUAKE, lw = 8, head = W - 90, speed = 420) {
  ctx.save(); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  const path = () => { ctx.beginPath(); for (let x = 0; x <= head; x += 4) { const ts = t - (head - x) / speed, a = amp(ts);
    const v = Math.sin(ts * 47) * 0.6 + Math.sin(ts * 81 + 1.3) * 0.5 + Math.sin(ts * 23 + 0.5) * 0.35; const yy = y + a * v; x ? ctx.lineTo(x, yy) : ctx.moveTo(x, yy); } };
  path(); ctx.lineWidth = lw + 8; ctx.strokeStyle = 'rgba(6,16,24,0.7)'; ctx.stroke(); path(); ctx.lineWidth = lw; ctx.strokeStyle = col; ctx.stroke();
  const a = amp(t), v = Math.sin(t * 47) * 0.6 + Math.sin(t * 81 + 1.3) * 0.5 + Math.sin(t * 23 + 0.5) * 0.35;
  ctx.beginPath(); ctx.arc(head, y + a * v, 17, 0, TAU); ctx.fillStyle = C.white; ctx.fill(); outline(ctx, 6); ctx.restore();
}
function check(ctx, x, y, r, k) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.fillStyle = '#2FB36B'; ctx.fill(); outline(ctx, 6);
  ctx.beginPath(); ctx.moveTo(-r * 0.45, r * 0.02); ctx.lineTo(-r * 0.1, r * 0.38); ctx.lineTo(r * 0.5, -r * 0.36); ctx.lineWidth = r * 0.24; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.strokeStyle = C.white; ctx.stroke(); ctx.restore(); }
// A: hook on frame 0 — VAN ZƏLZƏLƏSİ / 7 yoxsa 5,7? / Naxçıvanda da hiss olundu
function sHook(ctx, t, IMG) {
  shaken(ctx, t, 9 * Math.exp(-t * 1.6), () => full(ctx, IMG.seis, t, -0.3, { z0: 1.02, z1: 1.14, dur: 3, fx: 0.42, fy: 0.5, dim: 0.42 }));
  trace(ctx, t + 3, 300, (ts) => 14 + 120 * Math.exp(-Math.max(0, ts - 1.6) * 1.1) * (ts > 1.6 ? 1 : 0.1));
  big(ctx, 'VAN ZƏLZƏLƏSİ', cx, 590, 118, C.white, hit(t, 0.02, 0.05), { sw: 0.12 });
  big(ctx, '7', 195, 910, 330, C.gold, hit(t, wt(2) + 0.02, 0.16), { sw: 0.06 });
  big(ctx, 'yoxsa', 432, 868, 80, C.white, 1, { sw: 0.13 });
  big(ctx, '5,7?', 800, 910, 226, C.gold, 1, { sw: 0.07 });
  big(ctx, 'Naxçıvanda da hiss olundu', cx, 1075, 68, C.white, 1, { fam: UI, wt: 700, sw: 0.14 });
}
// B: Lake Van — 5,7?
function sAsk(ctx, t, IMG) {
  full(ctx, IMG.snow, t, S.B, { z0: 1.0, z1: 1.12, dur: 2.2, fx: 0.52, fy: 0.5, panX: 0.12, dim: 0.12 });
  big(ctx, '5,7?', cx, 1000, 360, C.gold, Math.min(1, pop(t, wt(4) - 0.05)) * hit(t, wt(6), 0.08), { sw: 0.07 });
}
// C: both are right
function sBoth(ctx, t, IMG) {
  full(ctx, IMG.castle, t, S.C, { z0: 1.0, z1: 1.12, dur: 2.3, fx: 0.55, fy: 0.4, dim: 0.3 });
  const row = (y, n, u, t0, tc) => { const q = Math.min(1, pop(t, t0)); if (q <= 0) return; ctx.save(); ctx.translate((1 - q) * -300, 0); ctx.globalAlpha = q;
    rrect(ctx, 90, y - 135, W - 180, 270, 44); ctx.fillStyle = 'rgba(3,10,16,0.82)'; ctx.fill();
    big(ctx, n, 270, y + 72, 200, C.gold, 1, { sw: 0.06 }); ctx.textAlign = 'left'; text(ctx, u, 430, y + 26, font(u.length > 5 ? 58 : 92, 800, D), C.white, 'left');
    check(ctx, 900, y, 60, pop(t, tc)); ctx.restore(); };
  row(560, '7', 'BAL', S.C + 0.05, wt(9)); row(880, '5,7', 'MAQNİTUDA', S.C + 0.3, wt(11));
}
// D: magnitude = the quake's own power (bulb switches on)
function sMag(ctx, t, IMG) {
  const on = E.outCubic(prog(t, S.D + 0.1, wt(15) + 0.2)), fl = 1 - 0.12 * Math.abs(Math.sin(t * 19)) * (1 - on);
  full(ctx, IMG.bulb, t, S.D, { z0: 1.05, z1: 1.16, dur: 2.5, fx: 0.5, fy: 0.45, filt: `brightness(${(0.55 + 0.6 * on) * fl})` });
  const g = ctx.createRadialGradient(cx, 640, 20, cx, 640, 620); g.addColorStop(0, `rgba(255,214,110,${0.62 * on * fl})`); g.addColorStop(0.35, `rgba(255,180,60,${0.25 * on * fl})`); g.addColorStop(1, 'rgba(255,170,40,0)');
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = g; ctx.fillRect(0, 0, W, 1300); ctx.restore();
  label(ctx, 'MAQNİTUDA', 'zəlzələnin öz gücü', pop(t, S.D + 0.15));
}
// E: one number, 5,7
function sNum(ctx, t, IMG) {
  full(ctx, IMG.device, t, S.E, { z0: 1.02, z1: 1.14, dur: 2, fx: 0.42, fy: 0.45, dim: 0.35 });
  const p = E.outCubic(prog(t, S.E + 0.05, wt(19) + 0.05)), v = Math.round(57 * p) / 10;
  big(ctx, v.toFixed(1).replace('.', ','), cx, 830, 400, C.gold, hit(t, wt(19) + 0.05, 0.12), { sw: 0.06 });
  big(ctx, 'hər yerdə eyni rəqəm', cx, 1050, 78, C.white, 1, { fam: UI, wt: 700, sw: 0.14 });
}
// F: bal = how the ground shakes here
function sBal(ctx, t, IMG) {
  const a = E.inOutCubic(prog(t, wt(23), wt(24) + 0.2)) * (1 - 0.55 * prog(t, wt(25), S.G));
  shaken(ctx, t, 15 * a, () => full(ctx, IMG.city, t, S.F, { z0: 1.02, z1: 1.16, dur: 3.2, fx: 0.5, fy: 0.2, dim: 0.08 }));
  trace(ctx, t, 620, (ts) => 6 + 170 * E.inOutCubic(prog(ts, wt(23), wt(24) + 0.2)) * (1 - 0.55 * prog(ts, wt(25), S.G)));
  label(ctx, 'BAL', 'yer necə silkələnir', pop(t, S.F + 0.15));
}
// G: epicentre — 7 bal
function sCentre(ctx, t, IMG) {
  shaken(ctx, t, 12 * Math.exp(-Math.max(0, t - S.G) * 1.2), () => full(ctx, IMG.falls, t, S.G, { z0: 1.0, z1: 1.1, dur: 1.5, fx: 0.6, fy: 0.5, dim: 0.12 }));
  big(ctx, '7 BAL', cx, 860, 280, C.gold, Math.min(1, pop(t, wt(27) - 0.1)) * hit(t, wt(27), 0.1), { sw: 0.07 });
  big(ctx, 'Muradiyə · Van', cx, 1000, 84, C.white, Math.min(1, pop(t, S.G + 0.1)), { fam: UI, wt: 700, sw: 0.14 });
}
// H + I: one map, camera pulls out. No borders, only water and place dots.
const P = { mur: [43.77, 38.99], nax: [45.41, 39.21], van: [43.38, 38.49], bak: [49.87, 40.41] };
function sMap(ctx, t, IMG) {
  const z = E.inOutCubic(prog(t, S.I - 0.1, S.I + 0.55)), p1 = prog(t, S.H, S.I);
  const sc = 430 * (1 + 0.05 * p1) * (150 / 430) ** z, lo = lerp(44.6, 46.62, z), la = lerp(39.0, 39.2, z), k = Math.cos(39.3 * Math.PI / 180);
  const X = (q) => [cx + (q[0] - lo) * k * sc, 690 - (q[1] - la) * sc];
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#16384A'); g.addColorStop(1, '#0A1F2C'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = 'rgba(244,238,226,0.07)'; ctx.lineWidth = 2; for (let a = 38; a < 55; a++) { const x = X([a, 39])[0]; ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); } for (let b = 30; b < 48; b++) { const y = X([45, b])[1]; ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
  for (const l of LAKES) { ctx.beginPath(); l.p.forEach((q, i) => { const [x, y] = X(q); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }); ctx.closePath(); ctx.fillStyle = '#2C7C9C'; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(180,230,245,0.5)'; ctx.stroke(); }
  const M0 = X(P.mur), N = X(P.nax), V = X(P.van), K = X(P.bak), dist = Math.hypot(N[0] - M0[0], N[1] - M0[1]);
  const tH = wt(29), sp0 = dist / (tH - S.H - 0.1);
  ctx.save(); ctx.globalAlpha = 1 - z;
  for (let i = 0; i < 6; i++) { const r = (t - S.H - 0.1 - i * 0.32) * sp0; if (r <= 0) continue; const f = clamp(r / dist); if (r > dist * 1.5) continue;
    ctx.beginPath(); ctx.arc(M0[0], M0[1], r, 0, TAU); ctx.lineWidth = lerp(16, 5, f); ctx.strokeStyle = `rgba(255,${Math.round(lerp(90, 200, f))},${Math.round(lerp(50, 60, f))},${lerp(0.95, 0.3, f) * (1 - clamp((r - dist) / (dist * 0.5)))})`; ctx.stroke(); }
  const node = (Q, num, name, r, col, kk, dy) => { if (kk <= 0) return; ctx.save(); ctx.translate(Q[0], Q[1]); ctx.scale(kk, kk); ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.fillStyle = col; ctx.fill(); outline(ctx, 7);
    big(ctx, num, 0, r * 0.18, num.length > 1 ? r * 0.8 : r, C.ink, 1, { stroke: null }); big(ctx, 'bal', 0, r * 0.64, 50, C.ink, 1, { stroke: null, fam: UI, wt: 800 }); big(ctx, name, 0, dy, 66, C.white, 1, { sw: 0.16 }); ctx.restore(); };
  const [jx] = trem(t, 5 * Math.exp(-Math.max(0, t - tH) * 2) * (t > tH));
  node(M0, '7', 'VAN', 112, QUAKE, 1, 196); node([N[0] + jx, N[1]], '3–4', 'NAXÇIVAN', 112, C.gold, Math.min(1.05, pop(t, tH - 0.05)), 196);
  if (t < tH) { ctx.beginPath(); ctx.arc(N[0], N[1], 16, 0, TAU); ctx.fillStyle = C.chalk; ctx.fill(); outline(ctx, 5); }
  ctx.restore();
  if (z > 0) { ctx.save(); ctx.globalAlpha = z;
    big(ctx, '2011', cx, 400, 210, C.gold, 1, { sw: 0.07 });
    const r = E.inOutCubic(prog(t, S.I + 0.35, S.J - 0.2)), mx = (K[0] + V[0]) / 2, my = Math.min(K[1], V[1]) - 170, at = (q) => [(1 - q) ** 2 * K[0] + 2 * q * (1 - q) * mx + q * q * V[0], (1 - q) ** 2 * K[1] + 2 * q * (1 - q) * my + q * q * V[1]];
    ctx.beginPath(); for (let i = 0; i <= 60; i++) { const [x, y] = at(r * i / 60); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.strokeStyle = C.gold; ctx.stroke();
    for (const [Q, n, al] of [[K, 'BAKI', 0], [V, 'VAN', 0]]) { ctx.beginPath(); ctx.arc(Q[0], Q[1], 24, 0, TAU); ctx.fillStyle = C.white; ctx.fill(); outline(ctx, 6); big(ctx, n, Q[0] + al, Q[1] + 104, 72, C.white, 1, { sw: 0.16 }); }
    const [hx, hy] = at(r); ctx.beginPath(); ctx.arc(hx, hy, 22, 0, TAU); ctx.fillStyle = C.gold; ctx.fill(); outline(ctx, 6);
    ctx.restore(); }
}
// J: 200+ rescuers
function sTeam(ctx, t, IMG) {
  full(ctx, IMG.lake, t, S.J, { z0: 1.0, z1: 1.12, dur: 1.7, fx: 0.62, fy: 0.5, panX: 0.15, dim: 0.22 });
  big(ctx, '200-dən çox', cx, 850, 156, C.gold, Math.min(1, pop(t, S.J + 0.08)) * hit(t, S.J + 0.3, 0.06), { sw: 0.08 });
  big(ctx, 'azərbaycanlı xilasedici', cx, 975, 78, C.white, 1, { fam: UI, wt: 700, sw: 0.14 });
}
// K: twelve lights
function sTwelve(ctx, t, IMG) {
  full(ctx, IMG.bokeh, t, S.K, { z0: 1.05, z1: 1.18, dur: 2.5, fx: 0.5, fy: 0.5, filt: 'blur(10px) brightness(0.55)' });
  const a = S.K + 0.12, b = wt(41) + 0.1; let n = 0;
  for (let i = 0; i < 12; i++) { const ti = lerp(a, b, i / 11), q = clamp((t - ti) / 0.18), x = cx + ((i % 6) - 2.5) * 150, y = 400 + Math.floor(i / 6) * 160; if (t >= ti) n = i + 1;
    ctx.beginPath(); ctx.arc(x, y, 30, 0, TAU); ctx.fillStyle = 'rgba(255,255,255,0.16)'; ctx.fill(); if (q <= 0) continue;
    const g = ctx.createRadialGradient(x, y, 4, x, y, 88); g.addColorStop(0, `rgba(255,236,170,${q})`); g.addColorStop(0.35, `rgba(255,200,80,${0.75 * q})`); g.addColorStop(1, 'rgba(255,170,40,0)'); ctx.fillStyle = g; ctx.fillRect(x - 90, y - 90, 180, 180);
    ctx.beginPath(); ctx.arc(x, y, 30 * (1 + 0.04 * Math.sin(t * 4 + i)), 0, TAU); ctx.fillStyle = `rgba(255,244,205,${q})`; ctx.fill(); }
  big(ctx, String(Math.max(1, n)), cx, 960, 320, C.gold, hit(t, b, 0.12), { sw: 0.06 });
  big(ctx, 'nəfər xilas edildi', cx, 1090, 84, C.white, 1, { fam: UI, wt: 700, sw: 0.14 });
}
// L: end card
function sEnd(ctx, t, IMG) {
  const t0 = S.L;
  full(ctx, IMG.momine, t, t0, { z0: 1.0, z1: 1.2, dur: 4.4, fx: 0.5, fy: 0.45, dim: 0.42 });
  big(ctx, '@bilirdinizmi_az', cx, 560, 96, C.white, 1, { sw: 0.1 });
  const kB = pop(t, t0 - 0.05), kI = pop(t, t0 + 0.55);
  const pulse = (x) => 1 + 0.03 * Math.sin((t - x) * 4) * (t > x + 0.6);
  if (kB > 0) { ctx.save(); ctx.translate(cx - 215, 780); ctx.scale(kB * pulse(t0), kB * pulse(t0)); ctx.rotate(-0.05);
    rrect(ctx, -195, -75, 390, 150, 40); ctx.fillStyle = C.chalk; ctx.fill(); outline(ctx, 6);
    ctx.save(); ctx.translate(-128, 4); ctx.beginPath(); ctx.moveTo(0, 30); ctx.bezierCurveTo(-60, -10, -40, -60, 0, -32); ctx.bezierCurveTo(40, -60, 60, -10, 0, 30);
    ctx.fillStyle = '#E8384F'; ctx.fill(); ctx.restore();
    text(ctx, 'BƏYƏN', 48, 24, font(64, 800, D), C.ink, 'center'); ctx.restore(); }
  if (kI > 0) { ctx.save(); ctx.translate(cx + 215, 780); ctx.scale(kI * pulse(t0 + 0.9), kI * pulse(t0 + 0.9)); ctx.rotate(0.05);
    rrect(ctx, -195, -75, 390, 150, 40); ctx.fillStyle = C.gold; ctx.fill(); outline(ctx, 6);
    ctx.save(); ctx.translate(-115, 4); ctx.lineWidth = 12; ctx.strokeStyle = C.ink; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(-26, 0); ctx.lineTo(26, 0); ctx.moveTo(0, -26); ctx.lineTo(0, 26); ctx.stroke(); ctx.restore();
    text(ctx, 'İZLƏ', 40, 24, font(64, 800, D), C.ink, 'center'); ctx.restore(); }
  const kS = pop(t, t0 + 1.35);
  if (kS > 0) { ctx.save(); ctx.translate(cx, 1000); ctx.scale(kS, kS);
    rrect(ctx, -440, -88, 880, 176, 34); ctx.fillStyle = C.paper; ctx.fill(); outline(ctx, 5);
    const wig = 0.18 * Math.sin((t - t0) * 8) * (t > t0 + 2 ? Math.exp(-((t - t0 - 2) % 1.6) * 3) : 0);
    ctx.save(); ctx.translate(-355, 0); ctx.rotate(wig); envelope(ctx, 0, 0, 90); ctx.restore();
    text(ctx, 'Naxçıvanda yaxını olan', 45, -10, font(56, 800, UI), C.ink, 'center'); text(ctx, 'dostuna göndər', 45, 56, font(56, 800, UI), C.ink, 'center'); ctx.restore(); }
}



M.film({
  fonts: [font(40, 800, D), font(40, 800, UI), font(40, 700, UI)],
  images: __IMAGES__,
  hits: HITS,
  draw(ctx, u, t, IMG) {
    const seq = [[0, sHook], [S.B, sAsk], [S.C, sBoth], [S.D, sMag], [S.E, sNum], [S.F, sBal], [S.G, sCentre], [S.H, sMap], [S.J, sTeam], [S.K, sTwelve], [S.L, sEnd]];
    let j = 1; while (j < seq.length && t >= seq[j][0] + 0.2) j++;
    if (j >= seq.length) sEnd(ctx, t, IMG);
    else whip(ctx, t, seq[j][0], () => seq[j - 1][1](ctx, t, IMG), () => seq[j][1](ctx, t, IMG), 0.3);
    subtitles(ctx, t);
  },
  post(ctx, u, t) { for (let i = 0; i < 120; i++) { ctx.fillStyle = `rgba(240,230,210,${0.012 + 0.02 * hash01(i, 9)})`;
    ctx.fillRect(hash01(i, Math.floor(t * 30)) * W, hash01(i + 5, Math.floor(t * 30) + 1) * H, 2, 2); } },
});
