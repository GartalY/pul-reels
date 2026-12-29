// "It took Cuba and America 54 years to restore ties. They lasted eleven." — Whyverse 19:00 Baku Short, Tue 29 Dec 2026 (trend).
// Look: THE BROKEN LINE — sea teal, warm sand and coral, Lora Bold + Inter SemiBold; a persistent to-scale timeline whose line is solid
// while the two countries have relations and broken while they don't. Pictures tear in two on a break and close together on the reopening.
import * as M from './lib/motion.js';
const { W, H, E, prog, lerp, spring, SPRING, font, text, clamp } = M;
const BEAT = { offset: 0.00041, period: 0.468785 };
const C = { night: '#0B2A33', sand: '#F4E7CF', ink: '#10262D', coral: '#E4573D', gold: '#FFC861', teal: '#1F8A8C', grey: '#5F7378', white: '#FFF9EC' };
const D = 'Display', UI = 'UI';
const s = M.FORMAT.safe, cx = W / 2;
const sp = (t, t0, cfg = SPRING.snappy) => (t < t0 ? 0 : spring(t - t0, cfg));
const B = (t) => (t - BEAT.offset) / BEAT.period;
const END = 37.3, EC = 34.38;
const SUBS = [
  { t0: 0.0, t1: 3.88, w: 'It took Cuba and America *54 years* to restore ties.' },
  { t0: 3.93, t1: 5.32, w: 'They lasted *eleven.*' },
  { t0: 5.36, t1: 8.98, w: 'On Monday, hours after a US strike on\u00a0Havana,' },
  { t0: 9.0, t1: 11.6, w: 'Cuba *broke off* diplomatic relations.' },
  { t0: 11.64, t1: 14.44, w: 'The previous break came in *1961,*' },
  { t0: 14.48, t1: 17.86, w: 'when President *Eisenhower* closed the embassy in Havana.' },
  { t0: 17.91, t1: 21.3, w: 'But the two countries *never completely stopped talking.*' },
  { t0: 21.36, t1: 26.14, w: 'From *1977,* American diplomats worked in that same building,' },
  { t0: 26.18, t1: 27.74, w: 'under *Swiss protection.*' },
  { t0: 27.8, t1: 30.42, w: 'The embassy reopened in *2015.*' },
  { t0: 30.48, t1: EC, w: '*Now,* Cuba has told American diplomats to leave again.' },
  { t0: EC, t1: END, w: 'Like and follow *Whyverse* for more.' },
];
const T_LIKE = 34.55, T_FOLLOW = 34.95, T_MORE = 35.4;
// a/b: focus point (fractions of the picture), visible width, screen y of the focus. cut: how it takes over.
const SHOTS = [
  { k: 'p1', t0: 0.0, t1: 5.36, credit: 'Rodr\u00edguez and Kerry, 20 July 2015 · US State Department', a: { x: 0.497, y: 0.2581, w: 0.6, cy: 450 }, b: { x: 0.497, y: 0.2581, w: 0.555, cy: 450 } },
  { k: 'p2', t0: 5.36, t1: 11.64, cut: 'tear', credit: 'File photo, 2017 · Presidencia El Salvador, CC0', a: { x: 0.45, y: 0.3286, w: 0.47, cy: 640 }, b: { x: 0.46, y: 0.3199, w: 0.40, cy: 640 } },
  { k: 'p3', t0: 11.64, t1: 17.91, cut: 'tear', credit: 'Official portrait, 1959 · White House', a: { x: 0.5, y: 0.2659, w: 1.0, cy: 500 }, b: { x: 0.5, y: 0.2659, w: 0.92, cy: 500 } },
  { k: 'p4', t0: 17.91, t1: 21.36, cut: 'pan', credit: 'US mission, Havana, 2010 · Escla, CC BY-SA 3.0', a: { x: 0.5, y: 0.3990, w: 0.62, cy: 700 }, b: { x: 0.58, y: 0.3990, w: 0.6, cy: 700 } },
  { k: 'p5', t0: 21.36, t1: 27.8, cut: 'pan', credit: 'US mission, Havana, 2010 · Escla, CC BY-SA 3.0', a: { x: 0.55, y: 0.3646, w: 0.68, cy: 700 }, b: { x: 0.57, y: 0.3646, w: 0.62, cy: 700 } },
  { k: 'p6', t0: 27.8, t1: EC, cut: 'join', credit: 'US embassy, Havana, 14 August 2015 · US State Department', a: { x: 0.52, y: 0.3620, w: 0.66, cy: 700 }, b: { x: 0.6, y: 0.3620, w: 0.62, cy: 700 } },
];
let IMGS = {}, BG = null;
function shot(ctx, sh, t) { const q = E.inOutSine(prog(t, sh.t0 - 0.4, sh.t1 + 0.5)), im = IMGS[sh.k]; ctx.fillStyle = C.night; ctx.fillRect(0, 0, W, H);
  const w = sh.a.w * (sh.b.w / sh.a.w) ** q, k = W / (w * im.width), x = lerp(sh.a.x, sh.b.x, q), y = lerp(sh.a.y, sh.b.y, q), cy = lerp(sh.a.cy, sh.b.cy, q);
  ctx.drawImage(im, cx - x * im.width * k, cy - y * im.height * k, im.width * k, im.height * k); }
function grade(ctx) { const c = '8,30,37'; const g = ctx.createLinearGradient(0, H - 980, 0, H); g.addColorStop(0, `rgba(${c},0)`); g.addColorStop(0.28, `rgba(${c},0.66)`); g.addColorStop(0.55, `rgba(${c},0.9)`); g.addColorStop(1, `rgba(${c},0.94)`);
  ctx.fillStyle = g; ctx.fillRect(0, H - 980, W, 980); const g2 = ctx.createLinearGradient(0, 0, 0, 340); g2.addColorStop(0, `rgba(${c},0.6)`); g2.addColorStop(1, `rgba(${c},0)`); ctx.fillStyle = g2; ctx.fillRect(0, 0, W, 340); }
// a torn edge from top to bottom; the two halves share it
const TEAR = Array.from({ length: 25 }, (_, i) => [cx + 150 - i * 12.5 + (M.hash01(i, 7) - 0.5) * 74, -40 + i * (H + 80) / 24]);
function half(ctx, side, dx, draw) { const path = () => { ctx.beginPath(); TEAR.forEach(([x, y], i) => ctx[i ? 'lineTo' : 'moveTo'](x + dx, y)); const o = side < 0 ? -900 : W + 900; ctx.lineTo(o + dx, H + 40); ctx.lineTo(o + dx, -40); ctx.closePath(); };
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.55)'; ctx.shadowBlur = 46; ctx.fillStyle = C.sand; path(); ctx.fill(); ctx.shadowBlur = 0; path(); ctx.clip(); ctx.save(); ctx.translate(dx, 0); draw(); ctx.restore();
  ctx.strokeStyle = C.sand; ctx.lineWidth = 20; ctx.lineJoin = 'round'; ctx.beginPath(); TEAR.forEach(([x, y], i) => ctx[i ? 'lineTo' : 'moveTo'](x + dx, y)); ctx.stroke(); ctx.restore(); }
const TR = 0.8;
function photos(ctx, t) {
  let i = SHOTS.findIndex((x) => t >= x.t0 - 0.3 && t < x.t1 - 0.3); if (i < 0) i = SHOTS.length - 1;
  const cur = SHOTS[i], prev = SHOTS[i - 1], q = prev ? prog(t, cur.t0 - 0.3, cur.t0 - 0.3 + TR) : 1;
  const G = (sh) => () => { shot(ctx, sh, t); grade(ctx); };
  if (q >= 1) { G(cur)(); ctx.save(); ctx.globalAlpha = prev ? prog(t, cur.t0 + 0.5, cur.t0 + 0.8) : 1; text(ctx, cur.credit, cx, 1548, font(27, 600, UI), 'rgba(255,249,236,0.88)', 'center'); ctx.restore(); return; }
  const p = E.inOutCubic(q);
  if (cur.cut === 'tear') { G(cur)(); half(ctx, -1, -p * 820, G(prev)); half(ctx, 1, p * 820, G(prev)); }
  else if (cur.cut === 'join') { G(prev)(); half(ctx, -1, -(1 - p) * 820, G(cur)); half(ctx, 1, (1 - p) * 820, G(cur)); }
  else { ctx.save(); ctx.translate(-p * W, 0); G(prev)(); ctx.restore(); ctx.save(); ctx.translate((1 - p) * W, 0); ctx.beginPath(); ctx.rect(0, 0, W, H); ctx.clip(); G(cur)(); ctx.restore(); ctx.fillStyle = C.sand; ctx.fillRect((1 - p) * W - 7, 0, 14, H); }
}
// ---------------------------------------------------------------- persistent HUD: the line, to scale
const YK = [[0.5, 1961], [3.3, 2015], [3.98, 2015], [4.8, 2026.99], [11.6, 2026.99], [13.3, 1961], [21.4, 1961], [22.9, 1977.7], [27.8, 1977.7], [29.2, 2015.55], [30.5, 2015.55], [31.6, 2026.99]];
const year = (t) => { for (let i = 1; i < YK.length; i++) if (t < YK[i][0]) return lerp(YK[i - 1][1], YK[i][1], E.inOutSine(prog(t, YK[i - 1][0], YK[i][0]))); return 2026.99; };
const yx = (y) => 104 + (y - 1954) / (2029 - 1954) * 872;
function hud(ctx, t) { const y = year(t), L = 270;
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.4)'; ctx.shadowBlur = 18; ctx.fillStyle = C.sand; M.rrect(ctx, 62, 172, W - 124, 186, 18); ctx.fill(); ctx.shadowBlur = 0;
  text(ctx, 'Cuba\u2013US relations', 98, 224, font(36, 600, UI), C.ink, 'left');
  const st = y >= 2026.9 ? ['broken off', C.coral] : y >= 2015.5 ? ['restored', C.teal] : y >= 1977.6 ? ['none, but talking', C.coral] : ['none', C.coral];
  text(ctx, st[0], W - 98, 224, font(36, 600, UI), st[1], 'right');
  ctx.lineCap = 'butt'; ctx.lineWidth = 12; ctx.strokeStyle = C.teal; const seg = (a, b) => { ctx.beginPath(); ctx.moveTo(yx(a), L); ctx.lineTo(yx(b), L); ctx.stroke(); };
  seg(1954, 1961); seg(2015.55, 2026.99); ctx.strokeStyle = C.coral; ctx.setLineDash([14, 12]); seg(1961.4, 2015.2); ctx.setLineDash([]);
  for (const [v, l] of [[1961, '1961'], [1977.7, '1977'], [2015.55, '2015'], [2026.99, '2026']]) { ctx.fillStyle = C.ink; ctx.fillRect(yx(v) - 2, L - 15, 4, 30); text(ctx, l, yx(v), 332, font(34, 600, UI), Math.abs(y - v) < 0.3 ? C.coral : C.ink, 'center'); }
  ctx.fillStyle = C.white; ctx.strokeStyle = C.ink; ctx.lineWidth = 7; ctx.beginPath(); ctx.arc(yx(y), L, 15, 0, 7); ctx.fill(); ctx.stroke(); ctx.restore(); }
// ---------------------------------------------------------------- one big decorative element per picture
const CARDS = [
  { t0: 0.0, t1: 3.92, big: '54 years', size: 236, cap: 'without diplomatic relations' },
  { t0: 3.92, t1: 5.1, big: '11 years', size: 236, cap: 'with them, until this Monday' },
  { t0: 8.95, t1: 11.36, big: 'Ties cut', size: 220, cap: 'Foreign Minister Bruno Rodr\u00edguez, 28 December' },
  { t0: 12.7, t1: 17.6, big: '1961', size: 186, cap: 'President Dwight D. Eisenhower' },
  { t0: 22.0, t1: 27.5, big: '1977', size: 250, cap: 'US Interests Section, Havana' },
  { t0: 28.4, t1: 30.75, big: '2015', size: 250, cap: 'the US flag goes up in Havana again' },
];
function card(ctx, t) { const S = CARDS.find((c) => t >= c.t0 && t < c.t1); if (!S) return;
  const k = S.t0 === 0 ? 1 : E.outCubic(prog(t, S.t0, S.t0 + 0.4)), out = S.t1 === EC || S.t1 === 3.92 ? 1 : 1 - E.inCubic(prog(t, S.t1 - 0.25, S.t1));
  ctx.save(); ctx.globalAlpha = Math.min(1, k * 1.3) * out; ctx.translate(0, (1 - k) * 46); ctx.shadowColor = 'rgba(0,18,24,0.95)'; ctx.shadowBlur = 40;
  text(ctx, S.big, cx, 1172, font(S.size, 700, D), C.white, 'center', -5); ctx.shadowBlur = 16;
  const f = M.fitSize(ctx, S.cap, 600, UI, W - 2 * s.x - 40, 48); text(ctx, S.cap, cx, 1268, font(f, 600, UI), C.gold, 'center'); ctx.restore(); }
// ---------------------------------------------------------------- end card
function endCard(ctx, t) { const p = E.inOutCubic(prog(t, EC - 0.45, EC + 0.05)); if (p < 1) { photos(ctx, t); hud(ctx, t); card(ctx, t); }
  ctx.save(); ctx.translate((1 - p) * W, 0); ctx.drawImage(BG, 0, 0);
  text(ctx, 'Whyverse', cx, 500, font(186, 700, D), C.ink, 'center', -4); text(ctx, 'big questions, visual answers', cx, 590, font(42, 600, UI), C.grey, 'center');
  const btn = (lab, x, t0, bg) => { const k = Math.min(1.05, sp(t, t0, SPRING.bouncy)); if (k <= 0) return; ctx.save(); ctx.translate(x, 800); ctx.scale(k, k); ctx.fillStyle = bg; M.rrect(ctx, -205, -72, 410, 144, 72); ctx.fill(); text(ctx, lab, 0, 23, font(64, 600, UI), C.white, 'center'); ctx.restore(); };
  btn('LIKE', cx - 225, T_LIKE, C.teal); btn('FOLLOW', cx + 225, T_FOLLOW, C.coral);
  const k = sp(t, T_MORE); if (k > 0) { ctx.save(); ctx.globalAlpha = Math.min(1, k); ctx.translate(cx, 1090 + (1 - k) * 40);
    ctx.fillStyle = C.coral; ctx.fillRect(-46, -124, 92, 62); ctx.strokeStyle = C.sand; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(-46, -124); ctx.lineTo(0, -86); ctx.lineTo(46, -124); ctx.stroke();
    text(ctx, 'Send this to the friend', 0, 20, font(60, 700, D), C.ink, 'center'); text(ctx, 'who loves Cold War history', 0, 96, font(60, 700, D), C.coral, 'center'); ctx.restore(); }
  text(ctx, 'Sources: Al Jazeera · CBS News · US Office of the Historian', cx, 1548, font(29, 600, UI), C.grey, 'center'); ctx.restore(); }
// ---------------------------------------------------------------- fixed subtitle bar
const BAR_Y = 1400;
const SUBW = SUBS.map((c) => { const out = []; let key = false; c.w.split(' ').forEach((w) => { const a = w.startsWith('*'), b = w.endsWith('*'); if (a) key = true; out.push({ w: w.replace(/\*/g, ''), key }); if (b) key = false; }); return { ...c, words: out }; });
function subtitles(ctx, t) {
  const c = SUBW.find((x) => t >= x.t0 && t < x.t1); if (!c) return; const gap = 15, maxW = 830; let fs = 58, widths, lines;
  for (; fs >= 42; fs -= 2) { ctx.font = font(fs, 600, UI); widths = c.words.map((w) => ctx.measureText(w.w).width); const total = widths.reduce((a, b) => a + b, 0) + gap * (c.words.length - 1); lines = [[0, c.words.length]]; let bd = total;
    if (total > maxW) { let best = 1; bd = 1e9; for (let k = 1; k < c.words.length; k++) { const a = widths.slice(0, k).reduce((p, q) => p + q, 0) + gap * (k - 1), b = total - a - gap, d = Math.max(a, b); if (d < bd) { bd = d; best = k; } } lines = [[0, best], [best, c.words.length]]; }
    if (bd <= maxW) break; }
  const lh = 72, h = lines.length * lh + 40; ctx.fillStyle = C.night; M.rrect(ctx, cx - 455, BAR_Y - h / 2, 910, h, 14); ctx.fill(); ctx.fillStyle = C.coral; ctx.fillRect(cx - 455, BAR_Y - h / 2 + 16, 7, h - 32);
  lines.forEach(([a, b], li) => { const lw = widths.slice(a, b).reduce((p, q) => p + q, 0) + gap * (b - a - 1); let x = cx - lw / 2; const y = BAR_Y - h / 2 + 20 + lh * li + 53; ctx.font = font(fs, 600, UI);
    for (let i = a; i < b; i++) { const w = c.words[i]; ctx.fillStyle = w.key ? C.gold : C.white; ctx.textAlign = 'left'; ctx.fillText(w.w, x, y); x += widths[i] + gap; } });
}
const HITS = [
  ...SHOTS.slice(1).map((x) => [B(x.t0 + 0.12), 'cut', 'whoosh', { len: 0.5, from: 260, to: 700, gain: 0.16 }]),
  ...CARDS.slice(1).map((c) => [B(c.t0 + 0.1), 'card', 'click', { gain: 0.14 }]),
  [B(EC - 0.1), 'end', 'whoosh', { len: 0.4, from: 260, to: 700, gain: 0.16 }], [B(T_LIKE + 0.05), 'LIKE', 'click', { gain: 0.14 }], [B(T_FOLLOW), 'FOLLOW', 'click', { gain: 0.14 }], [B(T_MORE), 'send', 'click', { gain: 0.14 }],
];
const images = {}; for (const x of SHOTS) images[x.k] = `img/${x.k}.jpg`;
M.film({
  fonts: [font(40, 700, D), font(40, 600, UI)], samples: (t) => (SHOTS.some((x) => x.t0 > 0 && t > x.t0 - 0.32 && t < x.t0 + 0.52) || (t > EC - 0.47 && t < EC + 0.07) ? 6 : 1), images, hits: HITS,
  init(ctx, IMG) { IMGS = IMG; BG = document.createElement('canvas'); BG.width = W; BG.height = H; const d = BG.getContext('2d'); d.fillStyle = C.sand; d.fillRect(0, 0, W, H);
    d.fillStyle = C.teal; d.beginPath(); d.moveTo(0, H); d.lineTo(0, 1660); for (let x = 0; x <= W; x += 20) d.lineTo(x, 1660 + Math.sin(x / 90) * 16); d.lineTo(W, H); d.fill(); },
  draw(ctx, u, t) { if (t < EC - 0.45) { photos(ctx, t); hud(ctx, t); card(ctx, t); } else endCard(ctx, t); subtitles(ctx, t); },
});
