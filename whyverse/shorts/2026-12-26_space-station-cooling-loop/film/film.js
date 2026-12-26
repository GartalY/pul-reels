// "The Space Station has lost one of its two cooling loops." — Whyverse 19:00 Baku Short, Sat 26 Dec 2026 (trend).
// Look: COOLANT SCHEMATIC — real NASA photos on black, mint coolant line-art (coral = failed / hot), Inter Display Bold +
// Inter SemiBold, a persistent two-loop HUD whose dots flow or stand still, radiator-slat wipes. Pure function of time.
import * as M from './lib/motion.js';
const { W, H, E, prog, lerp, spring, SPRING, font, text, clamp, TAU } = M;
const BEAT = { offset: 0.00041, period: 0.468785 };
const C = { bg: '#06080A', mint: '#6FF2C8', hot: '#FF6A4D', snow: '#F4FBF8', grey: '#A9B8B3', white: '#FFFFFF' };
const D = 'Display', UI = 'UI';
const s = M.FORMAT.safe, cx = W / 2;
const sp = (t, t0, cfg = SPRING.snappy) => (t < t0 ? 0 : spring(t - t0, cfg));
const pop = (t, t0) => Math.min(1.06, sp(t, t0, SPRING.bouncy));
const B = (t) => (t - BEAT.offset) / BEAT.period;

const END = 25.8, EC = 21.8;
const SUBS = [
  { t0: 0.0, t1: 3.72, w: 'The Space Station has lost *one of its two cooling loops.*' },
  { t0: 3.78, t1: 6.4, w: 'But *space is freezing,* so why cool it?' },
  { t0: 6.46, t1: 9.36, w: 'Because space has *no air* to carry heat away.' },
  { t0: 9.42, t1: 12.97, w: 'So ammonia pumps push the heat out to *giant radiators.*' },
  { t0: 13.03, t1: 16.36, w: 'On Christmas Eve, *a stuck clamp* stalled the repair.' },
  { t0: 16.42, t1: EC, w: 'On Sunday, astronauts plan to go back for the *354-kilogram\u00a0pump.*' },
  { t0: EC + 0.12, t1: END, w: 'Like and follow *Whyverse* for more.' },
];
const T_LIKE = 22.05, T_FOLLOW = 22.5, T_MORE = 22.95;
// box: [x0, y0, w] of the part of the photo that fills the frame width (fractions), top: canvas y of the photo's top edge
const SHOTS = [
  { k: 'p1', t0: 0, t1: 6.36, credit: 'Archive photo, Nov 2021 · NASA', a: { x: 0.5, y: 0.42, w: 0.60, cy: 760 }, b: { x: 0.5, y: 0.40, w: 0.52, cy: 760 } },
  { k: 'p2', t0: 6.36, t1: 12.96, credit: 'Archive photo, Nov 2021 · NASA', a: { x: 0.5, y: 0.5, w: 0.47, cy: 850 }, b: { x: 0.5, y: 0.47, w: 0.41, cy: 800 } },
  { k: 'p3', t0: 12.96, t1: 16.36, credit: 'Archive: pump swap, 24 Dec 2013 · NASA', a: { x: 0.52, y: 0.5, w: 0.88, cy: 735 }, b: { x: 0.52, y: 0.5, w: 0.78, cy: 735 } },
  { k: 'p4', t0: 16.36, t1: EC, credit: 'Archive: moving a pump, July 2011 · NASA', a: { x: 0.5, y: 0.5, w: 0.375, cy: 960 }, b: { x: 0.483, y: 0.58, w: 0.26, cy: 700 } },
];
let IMGS = {}, BG = null;
function view(sh, t) { const e = prog(t, sh.t0 - 0.2, sh.t1 + 0.4), p = E.inOutSine ? E.inOutSine(e) : e, im = IMGS[sh.k];
  const w = sh.a.w * (sh.b.w / sh.a.w) ** p, k = W / (w * im.width), x = lerp(sh.a.x, sh.b.x, p), y = lerp(sh.a.y, sh.b.y, p), cy = lerp(sh.a.cy, sh.b.cy, p);
  return { k, X: (fx) => cx + (fx - x) * im.width * k, Y: (fy) => cy + (fy - y) * im.height * k }; }
function shot(ctx, sh, t) { const im = IMGS[sh.k], v = view(sh, t); ctx.fillStyle = C.bg; ctx.fillRect(0, 0, W, H);
  ctx.drawImage(im, v.X(0), v.Y(0), im.width * v.k, im.height * v.k);
  if (sh.k === 'p2') heat(ctx, v, t);
  if (sh.k === 'p3') { ctx.fillStyle = 'rgba(6,8,10,0.24)'; ctx.fillRect(0, 0, W, H); } }
// heat leaving the two radiator wings as wide soft waves (from the moment the voice says it)
const WINGS = [[0.337, 0.395], [0.655, 0.395]];
function heat(ctx, v, t) { const T = 10.2; if (t < T) return;
  WINGS.forEach(([fx, fy], i) => { const x = v.X(fx), y = v.Y(fy); for (let n = 0; n < 4; n++) { const q = (((t - T) * 0.42 + n / 4 + i * 0.1) % 1), on = clamp((t - T - q * 0) / 0.5); const r = 45 + q * 330, a = (1 - q) * Math.min(1, q * 5) * 0.9 * on;
      ctx.save(); ctx.globalAlpha = a; ctx.strokeStyle = C.hot; ctx.lineWidth = 13 - 7 * q; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(x, y, r, -Math.PI / 2 - 0.62, -Math.PI / 2 + 0.62); ctx.stroke(); ctx.restore(); } }); }
function grade(ctx) { const c = '6,8,10';
  const g = ctx.createLinearGradient(0, H - 940, 0, H); g.addColorStop(0, `rgba(${c},0)`); g.addColorStop(0.42, `rgba(${c},0.72)`); g.addColorStop(0.62, `rgba(${c},1)`); g.addColorStop(1, `rgba(${c},1)`);
  ctx.fillStyle = g; ctx.fillRect(0, H - 940, W, 940);
  const g2 = ctx.createLinearGradient(0, 0, 0, 520); g2.addColorStop(0, `rgba(${c},0.92)`); g2.addColorStop(0.65, `rgba(${c},0.6)`); g2.addColorStop(1, `rgba(${c},0)`);
  ctx.fillStyle = g2; ctx.fillRect(0, 0, W, 520); }
function photos(ctx, t) {
  const i = SHOTS.findIndex((x) => t >= x.t0 - 0.3 && t < x.t1 - (x.t1 === EC ? 0 : 0.3)); if (i < 0) return;
  const cur = SHOTS[i], prev = SHOTS[i - 1], q = prev ? prog(t, cur.t0 - 0.3, cur.t0 + 0.4) : 1;
  if (q < 1) { shot(ctx, prev, t); const N = 6, h = H / N; // radiator slats unfold left -> right, top slat first
    ctx.save(); ctx.beginPath(); const ed = []; for (let n = 0; n < N; n++) { const p = E.inOutCubic(clamp((q - n * 0.07) / 0.65)); ctx.rect(0, n * h, W * p, h + 1); ed.push([W * p, n * h]); } ctx.clip(); shot(ctx, cur, t); ctx.restore();
    ctx.fillStyle = C.mint; ed.forEach(([x, y]) => { if (x > 0 && x < W) ctx.fillRect(x - 5, y, 10, h); });
  } else shot(ctx, cur, t);
  grade(ctx);
  if (q > 0.95) { ctx.save(); ctx.shadowColor = '#000'; ctx.shadowBlur = 8; text(ctx, cur.credit, s.x + 14, 1552, font(26, 600, UI), 'rgba(244,251,248,0.9)', 'left'); ctx.restore(); }
}
// ---------------------------------------------------------------- persistent HUD: two coolant loops
function loop(ctx, x, y, w, h, ok, t, lab, st) {
  const col = ok ? C.mint : C.hot, r = h / 2, P = 2 * (w - h) + TAU * r;
  const at = (d) => { d = ((d % P) + P) % P; const L = w - h; if (d < L) return [x + r + d, y]; d -= L; if (d < Math.PI * r) { const a = -Math.PI / 2 + d / r; return [x + w - r + Math.cos(a) * r, y + r + Math.sin(a) * r]; } d -= Math.PI * r; if (d < L) return [x + w - r - d, y + h]; d -= L; const a = Math.PI / 2 + d / r; return [x + r + Math.cos(a) * r, y + r + Math.sin(a) * r]; };
  ctx.fillStyle = 'rgba(6,8,10,0.72)'; M.rrect(ctx, x, y, w, h, r); ctx.fill();
  ctx.strokeStyle = ok ? 'rgba(111,242,200,0.32)' : 'rgba(255,106,77,0.42)'; ctx.lineWidth = 16; M.rrect(ctx, x, y, w, h, r); ctx.stroke();
  const N = 14, off = ok ? t * 150 : 0; ctx.fillStyle = col; for (let i = 0; i < N; i++) { const [a, b] = at((i / N) * P + off); ctx.beginPath(); ctx.arc(a, b, ok ? 7 : 5, 0, TAU); ctx.globalAlpha = ok ? 1 : 0.65; ctx.fill(); } ctx.globalAlpha = 1;
  text(ctx, lab, x + w / 2, y + 62, font(38, 700, D), C.white, 'center'); text(ctx, st, x + w / 2, y + 106, font(33, 600, UI), col, 'center');
}
function hud(ctx, t) { if (t >= EC) return; const w = 430, y = 190; loop(ctx, cx - w - 14, y, w, 136, true, t, 'Loop A', 'running'); loop(ctx, cx + 14, y, w, 136, false, t, 'Loop B', 'down since 21 Dec'); }
// ---------------------------------------------------------------- one big decorative element per picture
const CARDS = [
  { t0: 0, t1: 3.72, big: '1 of 2', size: 250, cap: 'cooling loops down on the Space Station', c: C.hot },
  { t0: 3.95, t1: 6.2, big: 'Crew safe', size: 170, cap: 'says NASA. The other loop works normally', c: C.mint },
  { t0: 6.9, t1: 9.5, big: 'No air', size: 230, cap: 'nothing out there to carry heat away', c: C.white },
  { t0: 10.3, t1: 12.7, big: '23 m', size: 230, cap: 'the length of one radiator (76 ft)', c: C.white },
  { t0: 13.4, t1: 16.1, big: 'Stuck', size: 230, cap: 'one of four ammonia lines would not open', c: C.hot },
  { t0: 17.0, t1: EC, big: '354 kg', size: 250, cap: 'pump (780 lb). Next spacewalk: 27 Dec', c: C.mint },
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
    text(ctx, 'Send this to the friend', 0, 20, font(58, 700, D), C.white, 'center'); text(ctx, 'who thinks space is cold', 0, 92, font(58, 700, D), C.mint, 'center'); ctx.restore(); }
  text(ctx, 'Sources: NASA · The Next Web · TechTimes', cx, 1552, font(27, 600, UI), 'rgba(244,251,248,0.9)', 'center'); ctx.restore(); }
// ---------------------------------------------------------------- fixed subtitle bar
const BAR_Y = 1400;
const SUBW = SUBS.map((c) => { const out = []; let key = false; c.w.split(' ').forEach((w) => { const a = w.startsWith('*'), b = w.endsWith('*'); if (a) key = true; out.push({ w: w.replace(/\*/g, ''), key }); if (b) key = false; }); return { ...c, words: out }; });
function subtitles(ctx, t) {
  const c = SUBW.find((x) => t >= x.t0 && t < x.t1); if (!c) return; const gap = 15, maxW = 830; let fs = 58, widths, lines;
  for (; fs >= 42; fs -= 2) { ctx.font = font(fs, 600, UI); widths = c.words.map((w) => ctx.measureText(w.w).width); const total = widths.reduce((a, b) => a + b, 0) + gap * (c.words.length - 1); lines = [[0, c.words.length]]; let bd = total;
    if (total > maxW) { let best = 1; bd = 1e9; for (let k = 1; k < c.words.length; k++) { const a = widths.slice(0, k).reduce((p, q) => p + q, 0) + gap * (k - 1), b = total - a - gap, d = Math.max(a, b); if (d < bd) { bd = d; best = k; } } lines = [[0, best], [best, c.words.length]]; }
    if (bd <= maxW) break; }
  const lh = 72, h = lines.length * lh + 40; ctx.fillStyle = 'rgba(16,24,26,0.94)'; M.rrect(ctx, cx - 455, BAR_Y - h / 2, 910, h, 20); ctx.fill();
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
    d.strokeStyle = 'rgba(111,242,200,0.13)'; d.lineWidth = 26; for (let i = 0; i < 7; i++) { M.rrect(d, -300 + i * 60, 1640 + i * 60, W + 600 - i * 120, 1300, 340 - i * 40); d.stroke(); } },
  draw(ctx, u, t) { if (t < EC) { photos(ctx, t); hud(ctx, t); card(ctx, t); } else endCard(ctx, t); subtitles(ctx, t); },
});
