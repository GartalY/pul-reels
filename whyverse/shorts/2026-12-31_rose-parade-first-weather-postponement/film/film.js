// "For the first time ever, weather has postponed America's Rose Parade." — Whyverse 19:00 Baku Short, Thu 31 Dec 2026 (trend).
// Look: RAIN CHECK — parade cream, rose red, leaf green; Lora Bold + Inter SemiBold; a persistent parade ticket whose status line
// rolls over, umbrella-shaped wipes between full-screen pictures, drawn rain streaks on the storm pictures.
import * as M from './lib/motion.js';
const { W, H, E, prog, lerp, spring, SPRING, font, text } = M;
const BEAT = { offset: 0.00041, period: 0.468785 };
const C = { night: '#1C1A2B', sand: '#FFF3E2', ink: '#2A1B26', coral: '#C8203F', gold: '#FFD25E', teal: '#2F7D4F', grey: '#75606A', white: '#FFFAF1' };
const D = 'Display', UI = 'UI';
const s = M.FORMAT.safe, cx = W / 2;
const sp = (t, t0, cfg = SPRING.snappy) => (t < t0 ? 0 : spring(t - t0, cfg));
const B = (t) => (t - BEAT.offset) / BEAT.period;
const END = 35.6, EC = 31.69;
const SUBS = [
  { t0: 0.0, t1: 4.52, w: "For the *first time ever,* weather has postponed America's Rose Parade." },
  { t0: 4.56, t1: 9.68, w: "California's famous flower parade has welcomed the New Year *since 1890.*" },
  { t0: 9.72, t1: 12.9, w: 'But a *dangerous storm* is heading for Los\u00a0Angeles,' },
  { t0: 12.94, t1: 15.84, w: 'and organizers say Friday is *not safe.*' },
  { t0: 15.88, t1: 20.6, w: 'World War Two cancelled the parade *three times,* and the pandemic *once.*' },
  { t0: 20.65, t1: 22.4, w: 'Rain had *never* stopped it.' },
  { t0: 22.44, t1: 26.0, w: 'In *2006,* the bands marched through a\u00a0downpour.' },
  { t0: 26.05, t1: 29.51, w: 'Now the floats, covered in *real flowers,* have to wait.' },
  { t0: 29.55, t1: EC, w: 'The new plan is *Saturday morning.*' },
  { t0: EC, t1: END, w: 'Like and follow *Whyverse* for more.' },
];
const T_LIKE = 31.85, T_FOLLOW = 32.25, T_MORE = 32.7;
// a/b: focus point (fractions of the picture), visible width, screen y of the focus.
const SHOTS = [
  { k: 'p1', t0: 0.0, t1: 4.56, credit: 'Rose Parade 2017 · Prayitno, CC BY 2.0', a: { x: 0.5, y: 0.404, w: 0.985, cy: 690 }, b: { x: 0.5, y: 0.404, w: 0.965, cy: 655 } },
  { k: 'p2', t0: 4.56, t1: 9.72, credit: 'Rose Parade carriage, about 1895\u201399 · CHS / USC, public domain', a: { x: 0.33, y: 0.41, w: 0.62, cy: 760 }, b: { x: 0.52, y: 0.41, w: 0.6, cy: 760 } },
  { k: 'p3', t0: 9.72, t1: 15.88, credit: 'Satellite picture, 31 December 2026, 11:26 UTC · NOAA', a: { x: 0.55, y: 0.509, w: 0.66, cy: 1010 }, b: { x: 0.585, y: 0.509, w: 0.52, cy: 1010 } },
  { k: 'p4', t0: 15.88, t1: 20.65, credit: 'Rose Parade float, 1930 · Los Angeles Times, CC BY 4.0', a: { x: 0.44, y: 0.4065, w: 0.52, cy: 720 }, b: { x: 0.42, y: 0.4065, w: 0.46, cy: 720 } },
  { k: 'p5', t0: 20.65, t1: 26.05, credit: 'Rose Parade, 2 January 2006 · Reybroeke614, CC BY-SA 4.0', a: { x: 0.5, y: 0.397, w: 1.0, cy: 730 }, b: { x: 0.52, y: 0.397, w: 0.9, cy: 730 } },
  { k: 'p6', t0: 26.05, t1: EC, credit: 'Rose Parade 2017 · Prayitno, CC BY 2.0', a: { x: 0.5, y: 0.465, w: 0.96, cy: 1010 }, b: { x: 0.48, y: 0.44, w: 0.88, cy: 960 } },
];
let IMGS = {}, BG = null;
function shot(ctx, sh, t) { const q = E.inOutSine(prog(t, sh.t0 - 0.4, sh.t1 + 0.5)), im = IMGS[sh.k]; ctx.fillStyle = C.night; ctx.fillRect(0, 0, W, H);
  const w = sh.a.w * (sh.b.w / sh.a.w) ** q, k = W / (w * im.width), x = lerp(sh.a.x, sh.b.x, q), y = lerp(sh.a.y, sh.b.y, q), cy = lerp(sh.a.cy, sh.b.cy, q);
  ctx.drawImage(im, cx - x * im.width * k, cy - y * im.height * k, im.width * k, im.height * k); }
function grade(ctx) { const c = '28,20,34'; const g = ctx.createLinearGradient(0, H - 980, 0, H); g.addColorStop(0, `rgba(${c},0)`); g.addColorStop(0.28, `rgba(${c},0.5)`); g.addColorStop(0.55, `rgba(${c},0.74)`); g.addColorStop(1, `rgba(${c},0.82)`);
  ctx.fillStyle = g; ctx.fillRect(0, H - 980, W, 980); const g2 = ctx.createLinearGradient(0, 0, 0, 340); g2.addColorStop(0, `rgba(${c},0.6)`); g2.addColorStop(1, `rgba(${c},0)`); ctx.fillStyle = g2; ctx.fillRect(0, 0, W, 340); }
// an umbrella seen from above: eight scalloped panels, used as the wipe
function brolly(ctx, r, a) { ctx.beginPath(); for (let i = 0; i < 8; i++) { const p = a + i * Math.PI / 4, q = p + Math.PI / 4, m = p + Math.PI / 8; if (!i) ctx.moveTo(Math.cos(p) * r, Math.sin(p) * r); ctx.quadraticCurveTo(Math.cos(m) * r * 0.86, Math.sin(m) * r * 0.86, Math.cos(q) * r, Math.sin(q) * r); } ctx.closePath(); }
function umbrella(ctx, p, next) { const r = 1900 * p, a = -0.5 + p * 0.9; if (r < 2) return; ctx.save(); ctx.translate(cx, 860);
  const rim = lerp(0.35, 0.2, p), out = r * (1 + rim); ctx.save(); brolly(ctx, out, a); ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 40; ctx.fillStyle = C.coral; ctx.fill(); ctx.shadowBlur = 0; ctx.clip(); ctx.fillStyle = C.sand;
  for (let i = 0; i < 8; i += 2) { ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, out + 9, a + i * Math.PI / 4, a + (i + 1) * Math.PI / 4); ctx.closePath(); ctx.fill(); } ctx.restore();
  ctx.save(); brolly(ctx, r, a); ctx.clip(); ctx.rotate(0); ctx.translate(-cx, -860); next(); ctx.restore(); ctx.restore(); }
// drawn rain, clearly graphic
function rain(ctx, t, a) { if (a <= 0) return; ctx.save(); ctx.strokeStyle = `rgba(214,232,255,${0.8 * a})`; ctx.lineCap = 'round'; for (let i = 0; i < 70; i++) { const z = 0.5 + M.hash01(i, 3), v = 1500 * z, y = ((M.hash01(i, 5) * 2200 + t * v) % 2200) - 140, x = M.hash01(i, 9) * 1500 - 60 - y * 0.16, l = 70 * z; ctx.lineWidth = 2.2 + 2.4 * z; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - l * 0.16, y + l); ctx.stroke(); } ctx.restore(); }
const TR = 0.7;
function pin(ctx, t) { const k = sp(t, 10.6, SPRING.bouncy); if (k <= 0) return; const sh = SHOTS[2], q = E.inOutSine(prog(t, sh.t0 - 0.4, sh.t1 + 0.5)), w = sh.a.w * (sh.b.w / sh.a.w) ** q, x = cx + (0.617 - lerp(sh.a.x, sh.b.x, q)) * W / w, y = 1010;
  ctx.save(); ctx.translate(x, y); ctx.strokeStyle = C.gold; ctx.lineWidth = 7; ctx.beginPath(); ctx.arc(0, 0, 40 * Math.min(1.1, k), 0, 7); ctx.stroke(); const r = ((t - 10.6) * 0.7) % 1; ctx.globalAlpha = 1 - r; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(0, 0, 40 + r * 60, 0, 7); ctx.stroke(); ctx.globalAlpha = Math.min(1, k); ctx.shadowColor = '#000'; ctx.shadowBlur = 18; text(ctx, 'Los Angeles', 0, -70, font(50, 600, UI), C.gold, 'center'); ctx.restore(); }
function photos(ctx, t) {
  let i = SHOTS.findIndex((x) => t >= x.t0 - 0.3 && t < x.t1 - 0.3); if (i < 0) i = SHOTS.length - 1;
  const cur = SHOTS[i], prev = SHOTS[i - 1], q = prev ? prog(t, cur.t0 - 0.3, cur.t0 - 0.3 + TR) : 1;
  const G = (sh) => () => { shot(ctx, sh, t); if (sh.k === 'p1' || sh.k === 'p3') rain(ctx, t, sh.k === 'p1' ? 1 : 0.8); grade(ctx); if (sh.k === 'p3') pin(ctx, t); };
  if (q < 1) { G(prev)(); umbrella(ctx, E.inOutSine(q) ** 1.5, G(cur)); return; }
  G(cur)(); ctx.save(); ctx.globalAlpha = prev ? prog(t, cur.t0 + 0.4, cur.t0 + 0.7) : 1; text(ctx, cur.credit, cx, 1548, font(27, 600, UI), 'rgba(255,249,236,0.88)', 'center'); ctx.restore();
}
// ---------------------------------------------------------------- persistent HUD: the parade ticket
const ST = [[0, 'postponed', C.coral], [4.7, 'since 1890', C.teal], [12.9, 'not on 1 January', C.coral], [16.0, 'cancelled 4 times', C.coral], [20.8, 'stopped by rain: 0', C.teal], [26.2, 'waiting', C.coral], [29.75, 'plan: 2 January', C.teal]];
function hud(ctx, t) { const y = 172, h = 120; let i = 0; while (i < ST.length - 1 && t >= ST[i + 1][0]) i++;
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.4)'; ctx.shadowBlur = 18; ctx.fillStyle = C.sand; ctx.beginPath(); ctx.moveTo(62, y); ctx.lineTo(W - 62, y); ctx.lineTo(W - 62, y + 38); ctx.arc(W - 62, y + 60, 22, -Math.PI / 2, Math.PI / 2, true); ctx.lineTo(W - 62, y + h); ctx.lineTo(62, y + h); ctx.lineTo(62, y + 82); ctx.arc(62, y + 60, 22, Math.PI / 2, -Math.PI / 2, true); ctx.closePath(); ctx.fill(); ctx.shadowBlur = 0;
  text(ctx, 'Rose Parade', 108, y + 77, font(50, 700, D), C.ink, 'left'); ctx.strokeStyle = C.grey; ctx.lineWidth = 3; ctx.setLineDash([9, 9]); ctx.beginPath(); ctx.moveTo(432, y + 14); ctx.lineTo(432, y + h - 14); ctx.stroke(); ctx.setLineDash([]);
  ctx.beginPath(); ctx.rect(440, y, W - 520, h); ctx.clip(); const p = i ? E.outCubic(prog(t, ST[i][0], ST[i][0] + 0.4)) : 1; if (p < 1) text(ctx, ST[i - 1][1], 706, y + 77 - p * h, font(48, 600, UI), ST[i - 1][2], 'center'); text(ctx, ST[i][1], 706, y + 77 + (1 - p) * h, font(48, 600, UI), ST[i][2], 'center'); ctx.restore(); }
// ---------------------------------------------------------------- one big decorative element per picture
const CARDS = [
  { t0: 0.0, t1: 4.3, big: 'Postponed', size: 206, cap: 'by weather, for the first time since 1890' },
  { t0: 5.6, t1: 9.45, big: '1890', size: 250, cap: 'the first Rose Parade, in Pasadena' },
  { t0: 16.4, t1: 20.4, big: '4 times', size: 230, cap: 'cancelled: 1942, 1943, 1945 and 2021' },
  { t0: 22.6, t1: 25.8, big: '2006', size: 250, cap: 'marching on in heavy rain' },
  { t0: 29.72, t1: EC, big: 'Saturday', size: 230, cap: '2 January, says Pasadena\u2019s mayor, if nothing changes' },
];
function card(ctx, t) { const S = CARDS.find((c) => t >= c.t0 && t < c.t1); if (!S) return;
  const k = S.t0 === 0 ? 1 : E.outCubic(prog(t, S.t0, S.t0 + 0.4)), out = S.t1 === EC ? 1 : 1 - E.inCubic(prog(t, S.t1 - 0.25, S.t1));
  ctx.save(); ctx.globalAlpha = Math.min(1, k * 1.3) * out; ctx.translate(0, (1 - k) * 46); ctx.shadowColor = 'rgba(0,18,24,0.95)'; ctx.shadowBlur = 40;
  text(ctx, S.big, cx, 1170, font(S.size, 700, D), C.white, 'center', -5); ctx.shadowBlur = 16;
  const f = M.fitSize(ctx, S.cap, 600, UI, W - 2 * s.x - 40, 48); text(ctx, S.cap, cx, 1268, font(f, 600, UI), C.gold, 'center'); ctx.restore(); }
// ---------------------------------------------------------------- end card
function endCard(ctx, t) { const p = E.inOutCubic(prog(t, EC - 0.45, EC + 0.05)); if (p < 1) { photos(ctx, t); hud(ctx, t); card(ctx, t); }
  ctx.save(); ctx.translate((1 - p) * W, 0); ctx.drawImage(BG, 0, 0);
  text(ctx, 'Whyverse', cx, 500, font(186, 700, D), C.ink, 'center', -4); text(ctx, 'big questions, visual answers', cx, 590, font(42, 600, UI), C.grey, 'center');
  const btn = (lab, x, t0, bg) => { const k = Math.min(1.05, sp(t, t0, SPRING.bouncy)); if (k <= 0) return; ctx.save(); ctx.translate(x, 800); ctx.scale(k, k); ctx.fillStyle = bg; M.rrect(ctx, -205, -72, 410, 144, 72); ctx.fill(); text(ctx, lab, 0, 23, font(64, 600, UI), C.white, 'center'); ctx.restore(); };
  btn('LIKE', cx - 225, T_LIKE, C.teal); btn('FOLLOW', cx + 225, T_FOLLOW, C.coral);
  const k = sp(t, T_MORE); if (k > 0) { ctx.save(); ctx.globalAlpha = Math.min(1, k); ctx.translate(cx, 1090 + (1 - k) * 40);
    ctx.fillStyle = C.coral; ctx.fillRect(-46, -124, 92, 62); ctx.strokeStyle = C.sand; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(-46, -124); ctx.lineTo(0, -86); ctx.lineTo(46, -124); ctx.stroke();
    text(ctx, 'Send this to the friend', 0, 20, font(60, 700, D), C.ink, 'center'); text(ctx, 'whose plans get rained on', 0, 96, font(60, 700, D), C.coral, 'center'); ctx.restore(); }
  text(ctx, 'Sources: ABC7 · Fox 11 Los Angeles · Yahoo News · Wikipedia', cx, 1548, font(29, 600, UI), C.grey, 'center'); ctx.restore(); }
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
