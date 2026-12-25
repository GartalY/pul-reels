// "Britain just had its warmest Christmas night on record." — Whyverse 19:00 Baku Short, Fri 25 Dec 2026 (trend).
// Look: THERMOMETER NIGHT — ink-blue dusk, amber warmth (turns ice-blue for 1878), Lora Bold numbers + Inter SemiBold,
// persistent mercury thermometer HUD + rolling date, "mercury" wipes (rise = warm, fall = cold). Pure function of time.
import * as M from './lib/motion.js';
import COAST from './coast.js';
const { W, H, E, prog, lerp, spring, SPRING, font, text, clamp, TAU } = M;
const BEAT = { offset: 0.00041, period: 0.468785 };
const C = { bg: '#0B1120', bg2: '#1B2742', acc: '#FFB23E', ice: '#8AD8FF', snow: '#FFF9EE', grey: '#B9C3D6', white: '#FFFFFF' };
const D = 'Display', UI = 'UI';
const s = M.FORMAT.safe, cx = W / 2;
const sp = (t, t0, cfg = SPRING.snappy) => (t < t0 ? 0 : spring(t - t0, cfg));
const pop = (t, t0) => Math.min(1.06, sp(t, t0, SPRING.bouncy));
const B = (t) => (t - BEAT.offset) / BEAT.period;

const END = 27.6, EC = 23.72, COLD = 15.5;
const SUBS = [
  { t0: 0.0, t1: 3.38, w: 'Britain just had its *warmest Christmas night* on record.' },
  { t0: 3.46, t1: 5.92, w: 'The village of *Abergwyngregyn,* Wales,' },
  { t0: 5.96, t1: 8.6, w: 'never fell below *12.8 degrees.*' },
  { t0: 8.68, t1: 11.82, w: 'That’s warmer than an *average July night* in the UK.' },
  { t0: 11.9, t1: 15.5, w: 'The reason: mild air streaming in *from the Atlantic.*' },
  { t0: 15.58, t1: 17.9, w: 'But on *Christmas\u00a0Day 1878,*' },
  { t0: 17.96, t1: 21.6, w: 'Gainford, England, hit *−18.3 degrees.*' },
  { t0: 21.68, t1: EC, w: 'That’s *31 degrees* colder.' },
  { t0: EC + 0.14, t1: END, w: 'Like and follow *Whyverse* for more.' },
];
const T_LIKE = 23.95, T_FOLLOW = 24.4, T_MORE = 24.85;
const PHOTOS = {
  p1: { src: 'img/p1.jpg', credit: 'Abergwyngregyn, 2024 · Llywelyn2000, CC BY-SA 4.0' },
  p2: { src: 'img/p2.jpg', credit: 'Abergwyngregyn, 2024 · Llywelyn2000, CC BY-SA 4.0' },
  p3: { src: 'img/p3.jpg', credit: 'Satellite image, 24 Dec 2026 · NASA Worldview' },
  p4: { src: 'img/p4.jpg', credit: 'Gainford, 2013 · Stanley Howe, CC BY-SA 2.0' },
};
const SHOTS = [
  { k: 'p1', t0: 0, t1: 5.94, fx: 0.5, fy: 0.5, z: [1.0, 1.12] },
  { k: 'p2', t0: 5.94, t1: 11.86, fx: 0.52, fy: 0.5, z: [1.0, 1.12] },
  { k: 'p3', t0: 11.86, t1: COLD, z: [1.0, 1.08] },
  { k: 'p4', t0: COLD, t1: EC, fx: 0.55, fy: 0.5, z: [1.0, 1.12] },
];
let IMGS = {}, BG = null;

// ---------------------------------------------------------------- thermometer HUD
const TEMPS = [[0, 12.8], [COLD + 0.1, 12.8], [19.4, 12.8], [21.0, -18.3], [30, -18.3]];
function tempAt(t) {
  if (t < 19.4) return 12.8 + 0.18 * Math.sin(t * 2.1) * (t > 0.3 ? 1 : 0);
  return lerp(12.8, -18.3, E.inOutCubic(prog(t, 19.4, 21.0)));
}
const TX = 916, TY0 = 380, TY1 = 850; // +20 .. −20
const ty = (c) => lerp(TY1, TY0, (c + 20) / 40);
function hud(ctx, t) {
  if (t >= EC) return;
  const v = tempAt(t), cold = v < 0 ? 1 : 0, col = M.mix ? (cold ? C.ice : C.acc) : C.acc;
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.55)'; ctx.shadowBlur = 22;
  ctx.fillStyle = 'rgba(11,17,32,0.72)'; M.rrect(ctx, TX - 112, TY0 - 46, 164, TY1 - TY0 + 160, 40); ctx.fill(); ctx.restore();
  for (let c = -20; c <= 20; c += 5) { const y = ty(c), big = c % 10 === 0; ctx.strokeStyle = 'rgba(255,249,238,0.75)'; ctx.lineWidth = big ? 4 : 2.5;
    ctx.beginPath(); ctx.moveTo(TX - 24, y); ctx.lineTo(TX - (big ? 44 : 36), y); ctx.stroke();
    if (big) text(ctx, c < 0 ? `−${-c}` : String(c), TX - 52, y + 10, font(29, 700, UI), C.snow, 'right'); }
  ctx.fillStyle = 'rgba(255,249,238,0.22)'; M.rrect(ctx, TX - 14, TY0 - 18, 28, TY1 - TY0 + 60, 14); ctx.fill();
  ctx.fillStyle = col; M.rrect(ctx, TX - 14, ty(v), 28, TY1 + 50 - ty(v), 14); ctx.fill();
  ctx.beginPath(); ctx.arc(TX, TY1 + 62, 34, 0, TAU); ctx.fill();
  // payoff: this year's mark stays, a bracket measures the gap
  const g = E.outCubic(prog(t, 21.7, 22.2));
  if (t > 19.4) { ctx.strokeStyle = C.acc; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(TX - 22, ty(12.8)); ctx.lineTo(TX + 22, ty(12.8)); ctx.stroke(); }
  if (g > 0) { ctx.strokeStyle = C.white; ctx.lineWidth = 7; ctx.lineCap = 'round'; const X = TX - 140, a = ty(12.8), b = lerp(a, ty(-18.3), g);
    ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.8)'; ctx.shadowBlur = 14; ctx.beginPath(); ctx.moveTo(X + 22, a); ctx.lineTo(X, a); ctx.lineTo(X, b); ctx.lineTo(X + 22, b); ctx.stroke(); ctx.shadowBlur = 36; ctx.globalAlpha = g; text(ctx, '31°', X - 30, (ty(12.8) + ty(-18.3)) / 2 + 96, font(290, 700, D), C.white, 'right', -4); text(ctx, 'COLDER', X - 60, (ty(12.8) + ty(-18.3)) / 2 + 172, font(56, 800, UI), C.acc, 'right', 6); ctx.restore(); }
}
const SDATE = [[0, 2026], [COLD, 1878]];
function stamp(ctx, t) {
  if (t >= EC) return;
  const y = Math.round(lerp(SDATE[0][1], SDATE[1][1], E.inOutCubic(prog(t, COLD, COLD + 1.0))));
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.85)'; ctx.shadowBlur = 20;
  text(ctx, 'CHRISTMAS', s.x + 14, 222, font(40, 800, UI), t < COLD + 0.3 ? C.acc : C.ice, 'left', 6);
  text(ctx, String(y), s.x + 8, 326, font(116, 700, D), C.white, 'left', 0); ctx.restore();
}
// ---------------------------------------------------------------- photos
const GEO = { w: 1620, h: 2880 };
const LL = (lon, lat) => [((lon + 17) / 21) * GEO.w, ((62 - lat) / 23) * GEO.h];
// satellite: only the sun-lit part of the pass (south of ~55.6 N)
function satView(p) { const z = lerp(1.0, 1.07, p), h = 1720 / z, w = h * W / H; const x0 = 622 + (967 - w) * 0.5, y0 = 800 + (1720 - h) * 0.2; return { x0, y0, k: W / w, w, h }; }
function path(ctx, V, r) { ctx.beginPath(); r.forEach(([lo, la], i) => { const [x, y] = LL(lo, la); const X = (x - V.x0) * V.k, Y = (y - V.y0) * V.k; i ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y); }); ctx.closePath(); }
const FLOWS = [[[-10.2, 45.2], [-6.6, 48.2], [-4.0, 52.9]], [[-7.2, 42.9], [-4.4, 46.6], [-2.0, 51.3]], [[-10.4, 48.6], [-8.4, 50.2], [-7.4, 52.6]]];
function shot(ctx, sh, t) {
  const im = IMGS[sh.k]; const p = prog(t, sh.t0 - 0.3, sh.t1 + 0.4); const z = sh.z[0] * (sh.z[1] / sh.z[0]) ** p;
  if (sh.k !== 'p3') { M.cover(ctx, im, 0, 0, W, H, { fx: sh.fx, fy: sh.fy, zoom: z });
    if (sh.k === 'p4') { ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = '#9CC4EC'; ctx.fillRect(0, 0, W, H); ctx.restore(); }
    return; }
  const V = satView(p); ctx.drawImage(im, V.x0, V.y0, V.w, V.h, 0, 0, W, H);
  ctx.fillStyle = 'rgba(11,17,32,0.36)'; ctx.fillRect(0, 0, W, H);
  for (const c of COAST) { const uk = c.n === 'United Kingdom'; path(ctx, V, c.r); if (uk) { ctx.fillStyle = 'rgba(255,178,62,0.42)'; ctx.fill(); }
    ctx.strokeStyle = uk ? C.white : 'rgba(255,255,255,0.6)'; ctx.lineWidth = uk ? 5 : 3; ctx.lineJoin = 'round'; ctx.stroke(); }
  // warm streams, Atlantic -> UK
  FLOWS.forEach((f, i) => { const k = E.inOutCubic(prog(t, sh.t0 + 0.45 + i * 0.18, sh.t0 + 1.9 + i * 0.18)); if (k <= 0) return;
    const P = f.map(([lo, la]) => { const [x, y] = LL(lo, la); return [(x - V.x0) * V.k, (y - V.y0) * V.k]; });
    const len = Math.hypot(P[2][0] - P[0][0], P[2][1] - P[0][1]), kl = Math.max(0, k - 44 / len); const q = (u) => [0, 1].map((j) => (1 - u) ** 2 * P[0][j] + 2 * u * (1 - u) * P[1][j] + u * u * P[2][j]);
    ctx.save(); ctx.strokeStyle = C.acc; ctx.lineWidth = 22; ctx.lineCap = 'butt'; ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 16;
    ctx.beginPath(); for (let n = 0; n <= 40; n++) { const [x, y] = q((n / 40) * kl); n ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke();
    const a = q(k), b = q(Math.max(0, k - 0.06)), an = Math.atan2(a[1] - b[1], a[0] - b[0]);
    ctx.fillStyle = C.acc; ctx.translate(a[0], a[1]); ctx.rotate(an); ctx.beginPath(); ctx.moveTo(14, 0); ctx.lineTo(-52, -40); ctx.lineTo(-52, 40); ctx.fill(); ctx.restore(); });
}
function grade(ctx, k) {
  const c = '11,17,32';
  const g = ctx.createLinearGradient(0, H - 1020, 0, H); g.addColorStop(0, `rgba(${c},0)`); g.addColorStop(0.42, `rgba(${c},0.66)`); g.addColorStop(1, `rgba(${c},0.96)`);
  ctx.fillStyle = g; ctx.fillRect(0, H - 1020, W, 1020);
  const g2 = ctx.createLinearGradient(0, 0, 0, 480); g2.addColorStop(0, `rgba(${c},0.85)`); g2.addColorStop(0.6, `rgba(${c},0.5)`); g2.addColorStop(1, `rgba(${c},0)`);
  ctx.fillStyle = g2; ctx.fillRect(0, 0, W, 480);
}
function photos(ctx, t) {
  const i = SHOTS.findIndex((x) => t >= x.t0 && t < x.t1); if (i < 0) return;
  const cur = SHOTS[i], prev = SHOTS[i - 1];
  const p = prev ? E.inOutCubic(prog(t, cur.t0, cur.t0 + 0.6)) : 1;
  if (p < 1) { // mercury wipe: rises for warm pictures, falls for the cold one
    const fall = cur.k === 'p4', y = fall ? H * p : H * (1 - p);
    shot(ctx, prev, t); grade(ctx, prev.k);
    ctx.save(); ctx.beginPath(); fall ? ctx.rect(0, 0, W, y) : ctx.rect(0, y, W, H - y); ctx.clip(); shot(ctx, cur, t); grade(ctx, cur.k); ctx.restore();
    ctx.fillStyle = fall ? C.ice : C.acc; ctx.fillRect(0, y - 7, W, 14);
  } else { shot(ctx, cur, t); grade(ctx, cur.k); }
  if (p > 0.95) { ctx.save(); ctx.shadowColor = '#000'; ctx.shadowBlur = 8; text(ctx, PHOTOS[cur.k].credit, s.x + 14, 1545, font(24, 700, UI), 'rgba(255,249,238,0.95)', 'left'); ctx.restore(); }
}
// ---------------------------------------------------------------- one big decorative element per picture
const CARDS = [
  { t0: 0, t1: 5.94, big: '12.8°C', size: 270, cap: 'WARMEST UK CHRISTMAS NIGHT ON RECORD', c: C.acc },
  { t0: 19.5, t1: 21.62, big: '−18.3°C', size: 250, cap: 'COLDEST UK CHRISTMAS DAY · 1878', c: C.ice },
];
function card(ctx, t) {
  const S = CARDS.find((c) => t >= c.t0 && t < c.t1); if (!S) return;
  const first = S.t0 === 0, k = first ? 1 : E.outCubic(prog(t, S.t0, S.t0 + 0.35)), out = 1 - E.inCubic(prog(t, S.t1 - 0.25, S.t1));
  const f = M.fitSize(ctx, S.big, 700, D, W - 2 * s.x - 40, S.size);
  ctx.save(); ctx.globalAlpha = Math.min(1, k * 1.3) * out; ctx.translate(cx, (1 - k) * 40);
  ctx.shadowColor = 'rgba(0,0,0,0.9)'; ctx.shadowBlur = 40; text(ctx, S.big, 0, 1190, font(f, 700, D), S.c, 'center', -3); ctx.restore();
  ctx.save(); ctx.globalAlpha = (first ? 1 : clamp((t - S.t0 - 0.15) / 0.25)) * out; const f2 = M.fitSize(ctx, S.cap, 800, UI, W - 2 * s.x - 60, 44, 0.05);
  ctx.shadowColor = '#000'; ctx.shadowBlur = 16; text(ctx, S.cap, cx, 1268, font(f2, 800, UI), C.white, 'center', 2); ctx.restore();
}
function compare(ctx, t) { // average July night vs this Christmas night, bars to scale from 0 °C
  const T = 8.7; if (t < T || t >= 11.86) return; const out = 1 - E.inCubic(prog(t, 11.6, 11.86));
  const rows = [['AVERAGE UK JULY NIGHT', 11.0, '11.0°C', C.snow, 0.0], ['THIS CHRISTMAS NIGHT, WALES', 12.8, '12.8°C', C.acc, 0.3]];
  const X = s.x + 20, full = 610 / 12.8; ctx.save(); ctx.globalAlpha = out;
  rows.forEach(([lab, v, n, col, d], i) => { const y = 1052 + i * 142, k = E.outCubic(prog(t, T + d, T + d + 0.8)), a = clamp((t - T - d) / 0.25); if (a <= 0) return;
    ctx.save(); ctx.globalAlpha = out * a; ctx.shadowColor = '#000'; ctx.shadowBlur = 14; text(ctx, lab, X, y, font(33, 800, UI), C.white, 'left', 1.5); ctx.restore();
    ctx.fillStyle = 'rgba(255,249,238,0.18)'; ctx.fillRect(X, y + 18, 610, 66); ctx.fillStyle = col; ctx.fillRect(X, y + 18, v * full * k, 66);
    ctx.save(); ctx.globalAlpha = out * a; ctx.shadowColor = '#000'; ctx.shadowBlur = 16; text(ctx, n, X + 632, y + 76, font(74, 700, D), col, 'left', -1); ctx.restore(); });
  ctx.restore();
}
// ---------------------------------------------------------------- end card
function endCard(ctx, t) {
  ctx.drawImage(BG, 0, 0);
  const p = E.outCubic(prog(t, EC - 0.05, EC + 0.4)); ctx.save(); M.zoomAbout(ctx, 1.1 - 0.1 * p, cx, H / 2); ctx.globalAlpha = p;
  text(ctx, 'Whyverse', cx, 480, font(170, 700, D), C.white, 'center');
  text(ctx, 'big questions, visual answers', cx, 566, font(40, 800, UI), C.grey, 'center');
  const btn = (lab, x, y, t0, bg, fg) => { const k = pop(t, t0); if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
    ctx.fillStyle = bg; M.rrect(ctx, -200, -70, 400, 140, 70); ctx.fill(); text(ctx, lab, 0, 26, font(70, 800, UI), fg, 'center'); ctx.restore(); };
  btn('LIKE', cx - 220, 790, T_LIKE, C.snow, C.bg);
  btn('FOLLOW', cx + 220, 790, T_FOLLOW, C.acc, C.bg);
  const k = sp(t, T_MORE);
  if (k > 0) { ctx.save(); ctx.globalAlpha = p * Math.min(1, k); ctx.translate(cx, 1010 + (1 - k) * 40);
    ctx.fillStyle = 'rgba(11,17,32,0.88)'; M.rrect(ctx, -470, -80, 940, 190, 20); ctx.fill(); ctx.strokeStyle = C.acc; ctx.lineWidth = 4; ctx.stroke();
    ctx.save(); ctx.translate(-390, 14); ctx.fillStyle = C.acc; ctx.fillRect(-40, -26, 80, 52); ctx.strokeStyle = C.bg; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(-40, -26); ctx.lineTo(0, 6); ctx.lineTo(40, -26); ctx.stroke(); ctx.restore();
    text(ctx, 'Send this to the friend who', 50, -4, font(42, 800, UI), C.white, 'center');
    text(ctx, 'was hoping for a white Christmas', 50, 56, font(42, 800, UI), C.acc, 'center');
    ctx.restore(); }
  text(ctx, 'Sources: Met Office · Nation.Cymru · PA Media', cx, 1559, font(27, 700, UI), 'rgba(255,249,238,0.92)', 'center');
  ctx.restore();
}
// ---------------------------------------------------------------- fixed subtitle bar
const BAR_Y = 1400;
const SUBW = SUBS.map((c) => { const out = []; let key = false;
  c.w.split(' ').forEach((w) => { const a = w.startsWith('*'), b = w.endsWith('*');
    if (a) key = true; out.push({ w: w.replace(/\*/g, ''), key }); if (b) key = false; }); return { ...c, words: out }; });
function subtitles(ctx, t) {
  const c = SUBW.find((x) => t >= x.t0 && t < x.t1); if (!c) return;
  const gap = 16, maxW = 790; let fs = 60, widths, lines;
  for (; fs >= 42; fs -= 2) { ctx.font = font(fs, 800, UI);
    widths = c.words.map((w) => ctx.measureText(w.w).width);
    const total = widths.reduce((a, b) => a + b, 0) + gap * (c.words.length - 1);
    lines = [[0, c.words.length]]; let bd = total;
    if (total > maxW) { let best = 1; bd = 1e9; for (let k = 1; k < c.words.length; k++) { const a = widths.slice(0, k).reduce((p, q) => p + q, 0) + gap * (k - 1);
        const b = total - a - gap; const d = Math.max(a, b); if (d < bd) { bd = d; best = k; } } lines = [[0, best], [best, c.words.length]]; }
    if (bd <= maxW) break; }
  const lh = 74, h = lines.length * lh + 40, col = t >= COLD && t < EC ? C.ice : C.acc;
  ctx.fillStyle = 'rgba(11,17,32,0.9)'; M.rrect(ctx, cx - 440, BAR_Y - h / 2, 880, h, 16); ctx.fill();
  ctx.fillStyle = col; ctx.fillRect(cx - 440, BAR_Y - h / 2 + 14, 6, h - 28);
  lines.forEach(([a, b], li) => {
    const lw = widths.slice(a, b).reduce((p, q) => p + q, 0) + gap * (b - a - 1); let x = cx - lw / 2;
    const y = BAR_Y - h / 2 + 20 + lh * li + 54; ctx.font = font(fs, 800, UI);
    for (let i = a; i < b; i++) { const w = c.words[i]; ctx.fillStyle = w.key ? col : C.white; ctx.textAlign = 'left'; ctx.fillText(w.w, x, y); x += widths[i] + gap; }
  });
}
const HITS = [
  [B(0.03), 'hook', 'thud'],
  ...SHOTS.slice(1).map((x) => [B(x.t0), 'cut', 'whoosh', x.k === 'p4' ? { len: 0.45, from: 900, to: 300 } : { len: 0.45, from: 350, to: 900 }]),
  [B(8.72), 'bar', 'click'], [B(19.5), 'mercury falls', 'whoosh', { len: 0.8, from: 900, to: 220 }], [B(21.72), 'gap', 'click'],
  [B(EC - 0.05), 'end', 'whoosh', { len: 0.35, from: 350, to: 900 }], [B(T_LIKE), 'LIKE', 'click'], [B(T_FOLLOW), 'FOLLOW', 'pop'], [B(T_MORE), 'send', 'click'],
];
const images = {}; for (const k of Object.keys(PHOTOS)) images[k] = PHOTOS[k].src;
M.film({
  fonts: [font(40, 700, D), font(40, 800, UI)], samples: (t) => (SHOTS.some((x) => x.t0 > 0 && t > x.t0 - 0.02 && t < x.t0 + 0.65) ? 8 : 2), images, hits: HITS,
  init(ctx, IMG) { IMGS = IMG;
    BG = document.createElement('canvas'); BG.width = W; BG.height = H; const d = BG.getContext('2d');
    const g = d.createLinearGradient(0, 0, 0, H); g.addColorStop(0, C.bg); g.addColorStop(0.7, C.bg2); g.addColorStop(1, '#4A3A3A'); d.fillStyle = g; d.fillRect(0, 0, W, H); },
  draw(ctx, u, t) {
    if (t < EC) { photos(ctx, t); stamp(ctx, t); hud(ctx, t); card(ctx, t); compare(ctx, t); } else endCard(ctx, t);
    subtitles(ctx, t);
  },
});
