// "64 million people are under flood watches for this storm." — Whyverse 19:00 Baku Short, Sun 27 Dec 2026 (trend).
// Look: ISOBARS — today's real NOAA satellite picture, slate + storm yellow, Lora Bold + Inter SemiBold, a persistent
// storm-track HUD (Carolinas -> New York -> New England), isobar-ring wipes, brass barometer. Pure function of time.
import * as M from './lib/motion.js';
const { W, H, E, prog, lerp, spring, SPRING, font, text, clamp, TAU } = M;
const BEAT = { offset: 0.00041, period: 0.468785 };
const C = { bg: '#0D121C', mint: '#FFC933', hot: '#FFC933', snow: '#F3F6FB', grey: '#AEB9CB', white: '#FFFFFF' };
const D = 'Display', UI = 'UI';
const s = M.FORMAT.safe, cx = W / 2;
const sp = (t, t0, cfg = SPRING.snappy) => (t < t0 ? 0 : spring(t - t0, cfg));
const pop = (t, t0) => Math.min(1.06, sp(t, t0, SPRING.bouncy));
const B = (t) => (t - BEAT.offset) / BEAT.period;

const END = 25.0, EC = 20.07;
const SUBS = [
  { t0: 0.0, t1: 4.12, w: '*64 million people* are under flood watches for this storm.' },
  { t0: 4.18, t1: 6.95, w: 'And tonight, it could become a *bomb\u00a0cyclone.*' },
  { t0: 7.02, t1: 11.05, w: 'That means its pressure crashes *24\u00a0millibars* in one day.' },
  { t0: 11.12, t1: 14.05, w: 'The deeper it falls, *the harder the wind blows.*' },
  { t0: 14.11, t1: 16.98, w: 'Forecasters say this one is *right on the line.*' },
  { t0: 17.05, t1: EC, w: 'But New York should get *heavy rain,* not a blizzard.' },
  { t0: EC + 0.1, t1: END, w: 'Like and follow *Whyverse* for more.' },
];
const T_LIKE = 20.3, T_FOLLOW = 20.75, T_MORE = 21.25;
const SHOTS = [
  { k: 'p1', t0: 0, t1: 6.95, credit: 'Satellite picture, today 11:31 UTC · NOAA GOES-19', a: { x: 0.5, y: 0.4258, w: 0.92, cy: 838 }, b: { x: 0.5, y: 0.4258, w: 0.875, cy: 834 } },
  { k: 'p2', t0: 6.95, t1: 11.05, credit: 'Negus barometer, New York, c. 1900 · Wikimedia', a: { x: 0.505, y: 0.4128, w: 0.93, cy: 790 }, b: { x: 0.505, y: 0.4128, w: 0.875, cy: 790 } },
  { k: 'p3', t0: 11.05, t1: 16.98, credit: 'Archive: the bomb cyclone of 4 Jan 2018 · NOAA', a: { x: 0.46, y: 0.3986, w: 0.54, cy: 760 }, b: { x: 0.46, y: 0.3939, w: 0.44, cy: 760 } },
  { k: 'p4', t0: 16.98, t1: EC, credit: 'Archive: rain in New York · Owen Byrne, CC BY 2.0', a: { x: 0.60, y: 0.4432, w: 0.40, cy: 870 }, b: { x: 0.655, y: 0.4432, w: 0.375, cy: 870 } },
];
let IMGS = {}, BG = null;
function view(sh, t) { const e = prog(t, sh.t0 - 0.2, sh.t1 + 0.4), p = E.inOutSine ? E.inOutSine(e) : e, im = IMGS[sh.k];
  const w = sh.a.w * (sh.b.w / sh.a.w) ** p, k = W / (w * im.width), x = lerp(sh.a.x, sh.b.x, p), y = lerp(sh.a.y, sh.b.y, p), cy = lerp(sh.a.cy, sh.b.cy, p);
  return { k, X: (fx) => cx + (fx - x) * im.width * k, Y: (fy) => cy + (fy - y) * im.height * k }; }
function shot(ctx, sh, t) { const im = IMGS[sh.k], v = view(sh, t); ctx.fillStyle = C.bg; ctx.fillRect(0, 0, W, H);
  ctx.drawImage(im, v.X(0), v.Y(0), im.width * v.k, im.height * v.k);
  if (sh.k === 'p1') track(ctx, v, t); if (sh.k === 'p2') needle(ctx, v, t); if (sh.k === 'p3') winds(ctx, v, t); if (sh.k === 'p4') rain(ctx, t); }
function swirl(ctx, x, y, r, a, col, lw) { ctx.save(); ctx.translate(x, y); ctx.rotate(-a); ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.lineCap = 'round';
  for (let n = 0; n < 2; n++) { ctx.beginPath(); for (let i = 0; i <= 26; i++) { const q = i / 26, an = n * Math.PI + q * 3.6, rr = r * (0.22 + 0.78 * q); const f = i ? 'lineTo' : 'moveTo'; ctx[f](Math.cos(an) * rr, Math.sin(an) * rr); } ctx.stroke(); }
  ctx.fillStyle = col; ctx.beginPath(); ctx.arc(0, 0, r * 0.16, 0, TAU); ctx.fill(); ctx.restore(); }
// forecast track (WPC, 27 Dec): Carolina coast tonight -> off the mid-Atlantic Monday -> Cape Cod Tuesday. Fractions of the cropped p1.
const TR = [[0.462, 0.4879], [0.560, 0.4183], [0.660, 0.326], [0.745, 0.2446]];
const trk = (q) => { const f = clamp(q) * 3, i = Math.min(2, Math.floor(f)), u = f - i, P = (k) => TR[Math.max(0, Math.min(3, k))]; return [0, 1].map((c) => { const [a, b, d, e] = [P(i - 1)[c], P(i)[c], P(i + 1)[c], P(i + 2)[c]]; return 0.5 * (2 * b + (d - a) * u + (2 * a - 5 * b + 4 * d - e) * u * u + (3 * b - a - 3 * d + e) * u * u * u); }); };
const CITIES = [['Washington', 0.337, 0.3285, -1], ['New York', 0.480, 0.279, -1], ['Boston', 0.688, 0.211, -1]];
function track(ctx, v, t) { const q = E.inOutCubic(prog(t, 4.3, 6.6));
  ctx.save(); ctx.strokeStyle = C.mint; ctx.shadowColor = '#000'; ctx.shadowBlur = 10; ctx.lineWidth = 11; ctx.lineCap = 'round'; ctx.setLineDash([1, 26]); ctx.globalAlpha = 0.95; ctx.beginPath(); for (let i = 0; i <= 60; i++) { const [a, b] = trk(q * i / 60); ctx[i ? 'lineTo' : 'moveTo'](v.X(a), v.Y(b)); } ctx.stroke(); ctx.restore();
  const [a, b] = trk(0), x = v.X(a), y = v.Y(b);
  for (let n = 0; n < 3; n++) { const p = (t * 0.33 + n / 3) % 1; ctx.save(); ctx.globalAlpha = (1 - p) * 0.55; ctx.strokeStyle = C.mint; ctx.lineWidth = 4; ctx.beginPath(); ctx.ellipse(x, y, 60 + p * 150, 50 + p * 120, -0.5, 0, TAU); ctx.stroke(); ctx.restore(); }
  ctx.save(); ctx.shadowColor = '#000'; ctx.shadowBlur = 18; swirl(ctx, x, y, 66 + 10 * prog(t, 4.3, 6.6), t * 1.5, C.mint, 13); ctx.restore();
  CITIES.forEach(([n, fx, fy, d]) => { const cxx = v.X(fx), cy = v.Y(fy); ctx.save(); ctx.shadowColor = '#000'; ctx.shadowBlur = 14; ctx.fillStyle = C.white; ctx.beginPath(); ctx.arc(cxx, cy, 11, 0, TAU); ctx.fill(); text(ctx, n, cxx + d * 24, cy + 13, font(38, 600, UI), C.white, d < 0 ? 'right' : 'left'); ctx.restore(); }); }
// needle: 24 mb = 0.71 inHg, i.e. from 30.0 to 29.3 on this dial (about 55 degrees per inch)
function needle(ctx, v, t) { ctx.fillStyle = 'rgba(13,18,28,0.18)'; ctx.fillRect(0, 0, W, H); const px = v.X(0.505), py = v.Y(0.414), L = 0.345 * IMGS.p2.width * v.k, q = E.inOutCubic(prog(t, 8.3, 10.3)), w = q >= 1 ? 0.012 * Math.exp(-(t - 10.3) * 3) * Math.sin((t - 10.3) * 16) : 0, a = -q * 0.71 * 55 * Math.PI / 180 + w;
  ctx.save(); ctx.translate(px, py); ctx.fillStyle = 'rgba(255,201,51,0.42)'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, L * 0.98, -Math.PI / 2 + a, -Math.PI / 2); ctx.closePath(); ctx.fill(); ctx.rotate(a);
  ctx.shadowColor = 'rgba(0,0,0,0.55)'; ctx.shadowBlur = 14; ctx.shadowOffsetX = 5; ctx.shadowOffsetY = 7; ctx.fillStyle = '#B3261E'; ctx.beginPath(); ctx.moveTo(-9, 90); ctx.lineTo(-7, -L + 80); ctx.lineTo(-26, -L + 80); ctx.lineTo(0, -L); ctx.lineTo(26, -L + 80); ctx.lineTo(7, -L + 80); ctx.lineTo(9, 90); ctx.closePath(); ctx.fill(); ctx.beginPath(); ctx.arc(0, 0, 40, 0, TAU); ctx.fillStyle = C.bg; ctx.fill(); ctx.restore(); }
// wind streaks turning anticlockwise around the eye of the 2018 storm
function winds(ctx, v, t) { const x = v.X(0.452), y = v.Y(0.392); ctx.save(); ctx.lineCap = 'round'; const on = prog(t, 11.1, 11.7); for (let i = 0; i < 22; i++) { const h = Math.abs(Math.sin(i * 127.1 + 3) * 43758.5) % 1, r = 110 + i * 19, om = 1.1 * Math.pow(150 / r, 0.5), a = h * TAU - (t - 11) * om, len = 0.5; for (let k = 0; k < 10; k++) { ctx.globalAlpha = (1 - k / 10) * 0.75 * on; ctx.strokeStyle = C.mint; ctx.lineWidth = 7 - k * 0.55; ctx.lineCap = k ? 'butt' : 'round'; ctx.beginPath(); ctx.ellipse(x, y, r, r * 0.92, 0, a + k * len / 10, a + (k + 1.08) * len / 10); ctx.stroke(); } } ctx.restore(); }
function rain(ctx, t) { ctx.save(); ctx.strokeStyle = '#DDE9FF'; ctx.lineCap = 'round'; for (let i = 0; i < 90; i++) { const z = 0.5 + ((i * 37) % 50) / 100, y = ((i * 197.3 + t * 1500 * z) % 1500) - 100, x = ((i * 313.7) % 1200) - 60 - y * 0.08; ctx.globalAlpha = 0.10 + 0.2 * (z - 0.5); ctx.lineWidth = 2 + z; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 5 * z, y + 62 * z); ctx.stroke(); } ctx.restore(); }
function grade(ctx) { const c = '13,18,28';
  const g = ctx.createLinearGradient(0, H - 940, 0, H); g.addColorStop(0, `rgba(${c},0)`); g.addColorStop(0.42, `rgba(${c},0.72)`); g.addColorStop(0.62, `rgba(${c},0.86)`); g.addColorStop(1, `rgba(${c},0.80)`);
  ctx.fillStyle = g; ctx.fillRect(0, H - 940, W, 940);
  const g2 = ctx.createLinearGradient(0, 0, 0, 430); g2.addColorStop(0, `rgba(${c},0.8)`); g2.addColorStop(0.65, `rgba(${c},0.45)`); g2.addColorStop(1, `rgba(${c},0)`);
  ctx.fillStyle = g2; ctx.fillRect(0, 0, W, 430); }
function photos(ctx, t) {
  const i = SHOTS.findIndex((x) => t >= x.t0 - 0.3 && t < x.t1 - (x.t1 === EC ? 0 : 0.3)); if (i < 0) return;
  const cur = SHOTS[i], prev = SHOTS[i - 1], q = prev ? prog(t, cur.t0 - 0.3, cur.t0 + 0.4) : 1;
  if (q < 1) { shot(ctx, prev, t); const p = E.inOutCubic(q), R = p * 1250, y0 = 780; // isobar rings open from the middle
    ctx.save(); ctx.beginPath(); ctx.arc(cx, y0, Math.max(1, R), 0, TAU); ctx.clip(); shot(ctx, cur, t); ctx.restore();
    ctx.save(); ctx.strokeStyle = C.mint; for (let n = 0; n < 4; n++) { const r = R + n * 62 * p; if (r < 8) continue; ctx.globalAlpha = 1 - n * 0.23; ctx.lineWidth = 12 - n * 2.5; ctx.beginPath(); ctx.arc(cx, y0, r, 0, TAU); ctx.stroke(); } ctx.restore();
  } else shot(ctx, cur, t);
  grade(ctx);
  if (q > 0.95) { ctx.save(); ctx.shadowColor = '#000'; ctx.shadowBlur = 8; text(ctx, cur.credit, s.x + 14, 1552, font(26, 600, UI), 'rgba(244,251,248,0.9)', 'left'); ctx.restore(); }
}
// ---------------------------------------------------------------- persistent HUD: where the storm goes, when
const STOPS = [['Tonight', 'Carolinas'], ['Monday', 'New York'], ['Tuesday', 'New England']];
function hud(ctx, t) { if (t >= EC) return; const x0 = 216, x1 = W - 216, y = 226; ctx.save(); ctx.fillStyle = 'rgba(13,18,28,0.80)'; M.rrect(ctx, 62, 172, W - 124, 178, 30); ctx.fill();
  const q = prog(t, 0, EC); ctx.lineCap = 'round'; ctx.lineWidth = 8; ctx.strokeStyle = 'rgba(243,246,251,0.28)'; ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(x1, y); ctx.stroke(); const x = lerp(x0, x1, q); ctx.strokeStyle = C.mint; ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(x, y); ctx.stroke();
  STOPS.forEach(([a, b], i) => { const sx = lerp(x0, x1, i / 2); ctx.fillStyle = q >= i / 2 - 0.01 ? C.mint : C.grey; ctx.beginPath(); ctx.arc(sx, y, 13, 0, TAU); ctx.fill(); text(ctx, a, sx, 290, font(36, 600, UI), C.white, 'center'); text(ctx, b, sx, 329, font(30, 600, UI), C.grey, 'center'); });
  ctx.fillStyle = C.bg; ctx.beginPath(); ctx.arc(x, y, 36, 0, TAU); ctx.fill(); swirl(ctx, x, y, 28, t * 2.4, C.mint, 7); ctx.restore(); }
// ---------------------------------------------------------------- one big decorative element per picture
const CARDS = [
  { t0: 0, t1: 4.12, big: '64 million', size: 196, cap: 'people under flood watches (US, NWS)', c: C.mint },
  { t0: 4.3, t1: 6.75, big: 'Tonight', size: 190, cap: 'rapid strengthening possible off North Carolina', c: C.white },
  { t0: 8.2, t1: 10.85, big: '\u221224 mb', size: 210, cap: 'in 24 hours: the classic bomb cyclone rule', c: C.mint },
  { t0: 11.5, t1: 13.95, big: '40+ mph', size: 200, cap: 'gusts forecast along the coast', c: C.mint },
  { t0: 14.3, t1: 16.8, big: 'On the line', size: 180, cap: 'it may or may not reach the mark', c: C.white },
  { t0: 17.4, t1: EC, big: '1\u20132 inches', size: 180, cap: 'of rain forecast, Washington to New York', c: C.mint },
];
function card(ctx, t) { const S = CARDS.find((c) => t >= c.t0 && t < c.t1); if (!S) return; const first = S.t0 === 0;
  const k = first ? 1 : E.outCubic(prog(t, S.t0, S.t0 + 0.4)), out = S.t1 === EC ? 1 : 1 - E.inCubic(prog(t, S.t1 - 0.25, S.t1));
  ctx.save(); ctx.globalAlpha = Math.min(1, k * 1.3) * out; ctx.translate(0, (1 - k) * 46); ctx.shadowColor = 'rgba(0,0,0,0.95)'; ctx.shadowBlur = 40;
  text(ctx, S.big, cx, 1172, font(S.size, 700, D), S.c, 'center', -4); ctx.shadowBlur = 16;
  const f = M.fitSize(ctx, S.cap, 600, UI, W - 2 * s.x - 40, 46); text(ctx, S.cap, cx, 1270, font(f, 600, UI), C.white, 'center'); ctx.restore(); }
// ---------------------------------------------------------------- end card
function endCard(ctx, t) {
  ctx.drawImage(BG, 0, 0); const p = E.outCubic(prog(t, EC - 0.05, EC + 0.4)); ctx.save(); M.zoomAbout(ctx, 1.08 - 0.08 * p, cx, H / 2); ctx.globalAlpha = p;
  text(ctx, 'Whyverse', cx, 480, font(176, 700, D), C.white, 'center', -3);
  text(ctx, 'big questions, visual answers', cx, 562, font(42, 600, UI), C.grey, 'center');
  const btn = (lab, x, t0, bg) => { const k = pop(t, t0); if (k <= 0) return; ctx.save(); ctx.translate(x, 790); ctx.scale(k, k); ctx.fillStyle = bg; M.rrect(ctx, -205, -72, 410, 144, 72); ctx.fill(); text(ctx, lab, 0, 25, font(70, 700, D), C.bg, 'center'); ctx.restore(); };
  btn('LIKE', cx - 225, T_LIKE, C.snow); btn('FOLLOW', cx + 225, T_FOLLOW, C.mint);
  const k = sp(t, T_MORE); if (k > 0) { ctx.save(); ctx.globalAlpha = p * Math.min(1, k); ctx.translate(cx, 1040 + (1 - k) * 40);
    ctx.fillStyle = C.mint; ctx.fillRect(-44, -112, 88, 58); ctx.strokeStyle = C.bg; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(-44, -112); ctx.lineTo(0, -76); ctx.lineTo(44, -112); ctx.stroke();
    text(ctx, 'Send this to the friend', 0, 20, font(58, 700, D), C.white, 'center'); text(ctx, 'who is flying home tomorrow', 0, 92, font(58, 700, D), C.mint, 'center'); ctx.restore(); }
  text(ctx, 'Sources: NWS / NOAA · Yahoo News · FOX Weather', cx, 1552, font(27, 600, UI), 'rgba(244,251,248,0.9)', 'center'); ctx.restore(); }
// ---------------------------------------------------------------- fixed subtitle bar
const BAR_Y = 1400;
const SUBW = SUBS.map((c) => { const out = []; let key = false; c.w.split(' ').forEach((w) => { const a = w.startsWith('*'), b = w.endsWith('*'); if (a) key = true; out.push({ w: w.replace(/\*/g, ''), key }); if (b) key = false; }); return { ...c, words: out }; });
function subtitles(ctx, t) {
  const c = SUBW.find((x) => t >= x.t0 && t < x.t1); if (!c) return; const gap = 15, maxW = 830; let fs = 58, widths, lines;
  for (; fs >= 42; fs -= 2) { ctx.font = font(fs, 600, UI); widths = c.words.map((w) => ctx.measureText(w.w).width); const total = widths.reduce((a, b) => a + b, 0) + gap * (c.words.length - 1); lines = [[0, c.words.length]]; let bd = total;
    if (total > maxW) { let best = 1; bd = 1e9; for (let k = 1; k < c.words.length; k++) { const a = widths.slice(0, k).reduce((p, q) => p + q, 0) + gap * (k - 1), b = total - a - gap, d = Math.max(a, b); if (d < bd) { bd = d; best = k; } } lines = [[0, best], [best, c.words.length]]; }
    if (bd <= maxW) break; }
  const lh = 72, h = lines.length * lh + 40; ctx.fillStyle = 'rgba(16,22,34,0.94)'; M.rrect(ctx, cx - 455, BAR_Y - h / 2, 910, h, 20); ctx.fill();
  lines.forEach(([a, b], li) => { const lw = widths.slice(a, b).reduce((p, q) => p + q, 0) + gap * (b - a - 1); let x = cx - lw / 2; const y = BAR_Y - h / 2 + 20 + lh * li + 53; ctx.font = font(fs, 600, UI);
    for (let i = a; i < b; i++) { const w = c.words[i]; ctx.fillStyle = w.key ? C.mint : C.white; ctx.textAlign = 'left'; ctx.fillText(w.w, x, y); x += widths[i] + gap; } });
}
const HITS = [
  [B(0.03), 'hook', 'thud'],
  ...SHOTS.slice(1).map((x) => [B(x.t0), 'cut', 'whoosh', { len: 0.45, from: 350, to: 900 }]),
  ...CARDS.slice(1).map((c) => [B(c.t0 + 0.05), 'card', 'click']),
  [B(EC - 0.05), 'end', 'whoosh', { len: 0.35, from: 350, to: 900 }], [B(T_LIKE), 'LIKE', 'click'], [B(T_FOLLOW), 'FOLLOW', 'pop'], [B(T_MORE), 'send', 'click'],
];
const images = {}; for (const x of SHOTS) images[x.k] = `img/${x.k}.jpg`;
M.film({
  fonts: [font(40, 700, D), font(40, 600, UI)], samples: (t) => (SHOTS.some((x) => x.t0 > 0 && t > x.t0 - 0.32 && t < x.t0 + 0.42) ? 8 : 2), images, hits: HITS,
  init(ctx, IMG) { IMGS = IMG; BG = document.createElement('canvas'); BG.width = W; BG.height = H; const d = BG.getContext('2d'); d.fillStyle = C.bg; d.fillRect(0, 0, W, H);
    d.strokeStyle = 'rgba(255,201,51,0.13)'; d.lineWidth = 7; for (let i = 0; i < 13; i++) { d.beginPath(); d.ellipse(W * 0.72, H * 0.74, 90 + i * 105, 60 + i * 92, -0.5, 0, TAU); d.stroke(); } },
  draw(ctx, u, t) { if (t < EC) { photos(ctx, t); hud(ctx, t); card(ctx, t); } else endCard(ctx, t); subtitles(ctx, t); },
});
