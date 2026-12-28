// "Trump won't sign the AI chip bill. It becomes law anyway." — Whyverse 19:00 Baku Short, Mon 28 Dec 2026 (trend).
// Look: LAW ON PARCHMENT — cream paper, black ink, one red-ink accent, Inter Display Bold + Inter SemiBold, a persistent
// ten-day calendar strip with an empty signature line, page-turn wipes, red-ink underlines on the real Constitution. Pure function of time.
import * as M from './lib/motion.js';
const { W, H, E, prog, lerp, spring, SPRING, font, text, clamp, TAU } = M;
const BEAT = { offset: 0.00041, period: 0.468785 };
const C = { bg: '#15130F', paper: '#F5ECD7', ink: '#1C1A17', red: '#B81D24', grey: '#6E6657', white: '#FFF9EA' };
const D = 'Display', UI = 'UI';
const s = M.FORMAT.safe, cx = W / 2;
const sp = (t, t0, cfg = SPRING.snappy) => (t < t0 ? 0 : spring(t - t0, cfg));
const pop = (t, t0) => Math.min(1.06, sp(t, t0, SPRING.bouncy));
const B = (t) => (t - BEAT.offset) / BEAT.period;

const END = 25.65, EC = 23.06;
const SUBS = [
  { t0: 0.0, t1: 2.45, w: 'Trump won\u2019t sign the *AI chip bill.*' },
  { t0: 2.49, t1: 4.13, w: 'It becomes law *anyway.*' },
  { t0: 4.19, t1: 7.36, w: 'It blocks *Nvidia\u2019s best AI chips* from China.' },
  { t0: 7.421, t1: 10.711, w: 'The House passed\u00a0it, *331 to zero.*' },
  { t0: 10.791, t1: 14.461, w: 'The Constitution gives a president *ten days* to decide.' },
  { t0: 14.551, t1: 17.991, w: 'No signature, no veto, and the bill *becomes law.*' },
  { t0: 18.081, t1: EC, w: 'One president let this happen *283 times:* Grover\u00a0Cleveland.' },
  { t0: EC, t1: END, w: 'Like and follow *Whyverse* for more.' },
];
const T_LIKE = 23.21, T_FOLLOW = 23.56, T_MORE = 24.0;
const SHOTS = [
  { k: 'p1', t0: 0.0, t1: 4.25, credit: 'Official portrait · Daniel Torok / White House', a: { x: 0.52, y: 0.3657, w: 0.94, cy: 612 }, b: { x: 0.52, y: 0.3657, w: 0.84, cy: 612 } },
  { k: 'p2', t0: 4.25, t1: 7.481, credit: 'Nvidia, Santa Clara · Will Buckner, CC BY 2.0', a: { x: 0.45, y: 0.36, w: 0.425, cy: 700 }, b: { x: 0.45, y: 0.36, w: 0.385, cy: 700 } },
  { k: 'p3', t0: 7.481, t1: 10.851, credit: 'US Capitol, home of the House · Unsplash', a: { x: 0.43, y: 0.4661, w: 0.80, cy: 930 }, b: { x: 0.43, y: 0.4661, w: 0.72, cy: 930 } },
  { k: 'p4', t0: 10.851, t1: 18.141, credit: 'US Constitution, Article I, Section 7 · National Archives', a: { x: 0.5, y: 0.2, w: 0.5, cy: 700 }, b: { x: 0.5, y: 0.2, w: 0.5, cy: 700 } },
  { k: 'p5', t0: 18.141, t1: EC, credit: 'Grover Cleveland · National Archives', a: { x: 0.47, y: 0.33, w: 0.76, cy: 700 }, b: { x: 0.47, y: 0.33, w: 0.67, cy: 700 } },
];
let IMGS = {}, BG = null;
function view(sh, t) { const e = prog(t, sh.t0 - 0.2, sh.t1 + 0.4), p = E.inOutSine ? E.inOutSine(e) : e, im = IMGS[sh.k];
  const w = sh.a.w * (sh.b.w / sh.a.w) ** p, k = W / (w * im.width), x = lerp(sh.a.x, sh.b.x, p), y = lerp(sh.a.y, sh.b.y, p), cy = lerp(sh.a.cy, sh.b.cy, p);
  return { k, X: (fx) => cx + (fx - x) * im.width * k, Y: (fy) => cy + (fy - y) * im.height * k }; }
// p4: the real sentence. Fractions of the prepared p4 (3020 wide, 420 px extended on top).
const P4 = { w: 3020, h: 3030, ten: [2352, 3012, 838], law: [815, 1303, 900] };
function view4(sh, t) { const im = IMGS.p4, q = E.inOutCubic(prog(t, 14.161, 15.561)), z = prog(t, sh.t0 - 0.2, sh.t1 + 0.3);
  const w = lerp(lerp(858, 830, prog(t, 10.661, 14.161)), lerp(860, 760, prog(t, 14.861, 18.161)), q), k = W / w, x = lerp(2588, 1080, q), y = lerp(790, 860, q);
  return { k, X: (px) => cx + (px - x) * k, Y: (py) => 740 + (py - y) * k, z }; }
function inkline(ctx, x0, x1, y, q, lw) { if (q <= 0) return; ctx.save(); ctx.strokeStyle = C.red; ctx.lineWidth = lw; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath();
  for (let i = 0; i <= 40; i++) { const u = i / 40 * q, X = lerp(x0, x1, u), Y = y + Math.sin(u * 5.2) * 5 - u * 6; ctx[i ? 'lineTo' : 'moveTo'](X, Y); } ctx.stroke(); ctx.restore(); }
function wash(ctx, v, r, q) { if (q <= 0) return; ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = '#FFD2C2'; const x0 = v.X(r[0]) - 14, x1 = v.X(r[1]) + 10; ctx.fillRect(x0, v.Y(r[2] - 40), (x1 - x0) * q, 50 * v.k); ctx.restore(); }
function shot(ctx, sh, t) { const im = IMGS[sh.k]; ctx.fillStyle = C.bg; ctx.fillRect(0, 0, W, H);
  if (sh.k === 'p4') { const v = view4(sh, t); ctx.drawImage(im, v.X(0), v.Y(0), im.width * v.k, im.height * v.k);
    const a = E.inOutSine(prog(t, 12.261, 13.161)), b = E.inOutSine(prog(t, 15.861, 16.761)); wash(ctx, v, P4.ten, a); wash(ctx, v, P4.law, b);
    inkline(ctx, v.X(P4.ten[0]), v.X(P4.ten[1]), v.Y(P4.ten[2] + 13), a, 11); inkline(ctx, v.X(P4.law[0]), v.X(P4.law[1]), v.Y(P4.law[2] + 13), b, 11); return; }
  const v = view(sh, t); ctx.drawImage(im, v.X(0), v.Y(0), im.width * v.k, im.height * v.k); if (sh.k === 'p3') tally(ctx, t); }
// one mark per yes vote: 331 marks, 48 per row
function tally(ctx, t) { const n = Math.round(331 * E.inOutSine(prog(t, 7.761, 9.961))); ctx.save(); ctx.fillStyle = C.ink; const c = 42, dx = 21.6, x0 = cx - (c - 1) * dx / 2;
  for (let i = 0; i < n; i++) ctx.fillRect(x0 + (i % c) * dx - 5, 388 + Math.floor(i / c) * 31, 10, 22); ctx.restore(); }
function grade(ctx) { const c = '21,19,15';
  const g = ctx.createLinearGradient(0, H - 960, 0, H); g.addColorStop(0, `rgba(${c},0)`); g.addColorStop(0.3, `rgba(${c},0.72)`); g.addColorStop(0.55, `rgba(${c},0.92)`); g.addColorStop(1, `rgba(${c},0.93)`);
  ctx.fillStyle = g; ctx.fillRect(0, H - 960, W, 960);
  const g2 = ctx.createLinearGradient(0, 0, 0, 300); g2.addColorStop(0, `rgba(${c},0.55)`); g2.addColorStop(1, `rgba(${c},0)`); ctx.fillStyle = g2; ctx.fillRect(0, 0, W, 300); }
// page turn: a sheet of cream paper sweeps right to left and the new picture follows it
function photos(ctx, t) {
  const i = SHOTS.findIndex((x) => t >= x.t0 - 0.15 && t < x.t1 - (x.t1 === EC ? -0.5 : 0.15)); if (i < 0) return;
  const cur = SHOTS[i], prev = SHOTS[i - 1], q = prev ? prog(t, cur.t0 - 0.15, cur.t0 + 0.6) : 1;
  if (q < 1) { const p = E.inOutCubic(q), bw = 330, e = lerp(W + 60, -bw - 160, p), sl = 90; shot(ctx, prev, t);
    ctx.save(); ctx.beginPath(); ctx.moveTo(e + bw + sl, 0); ctx.lineTo(W + 600, 0); ctx.lineTo(W + 600, H); ctx.lineTo(e + bw - sl, H); ctx.closePath(); ctx.clip(); shot(ctx, cur, t); ctx.restore(); grade(ctx); sheet(ctx, e, bw, sl);
  } else { shot(ctx, cur, t); grade(ctx); }
  if (q >= 1) { ctx.save(); ctx.shadowColor = '#000'; ctx.shadowBlur = 8; text(ctx, cur.credit, s.x + 14, 1552, font(26, 600, UI), 'rgba(255,249,234,0.9)', 'left'); ctx.restore(); }
}
function sheet(ctx, e, bw, sl) { ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 50; ctx.beginPath(); ctx.moveTo(e + sl, -40); ctx.lineTo(e + bw + sl, -40); ctx.lineTo(e + bw - sl, H + 40); ctx.lineTo(e - sl, H + 40); ctx.closePath();
  const g = ctx.createLinearGradient(e - sl, 0, e + bw + sl, 0); g.addColorStop(0, '#FFF8E6'); g.addColorStop(0.55, C.paper); g.addColorStop(1, '#C9B98F'); ctx.fillStyle = g; ctx.fill(); ctx.shadowBlur = 0; ctx.clip();
  ctx.strokeStyle = C.red; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(e + sl + 46, -40); ctx.lineTo(e - sl + 46, H + 40); ctx.stroke(); ctx.restore(); }
// ---------------------------------------------------------------- persistent HUD: the ten-day rule + an empty signature line
const DAY0 = 0.5, DAY1 = 17.16;
function hud(ctx, t) { if (t >= EC) return; ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.4)'; ctx.shadowBlur = 18; ctx.fillStyle = C.paper; M.rrect(ctx, 62, 172, W - 124, 178, 14); ctx.fill(); ctx.shadowBlur = 0;
  text(ctx, 'A president has 10 days', 92, 220, font(36, 600, UI), C.ink, 'left');
  const n = prog(t, DAY0, DAY1) * 10, bw = 50, gap = 9;
  for (let i = 0; i < 10; i++) { const x = 92 + i * (bw + gap), y = 244, k = clamp((n - i) * 1.6); ctx.strokeStyle = C.ink; ctx.lineWidth = 3; ctx.strokeRect(x, y, bw, 78); text(ctx, String(i + 1), x + bw / 2, y + 52, font(34, 700, D), C.ink, 'center');
    if (k > 0) { ctx.strokeStyle = C.red; ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x + 7, y + 69); ctx.lineTo(x + 7 + (bw - 14) * k, y + 69 - 60 * k); ctx.stroke(); } }
  const lx = 716, rx = W - 96, k = sp(t, DAY1, SPRING.snappy);
  text(ctx, 'Signature', lx, 220, font(30, 600, UI), C.grey, 'left'); ctx.strokeStyle = C.ink; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(lx, 318); ctx.lineTo(rx, 318); ctx.stroke(); text(ctx, '\u00d7', lx + 4, 308, font(38, 600, UI), C.grey, 'left');
  if (k > 0) { ctx.save(); ctx.translate((lx + rx) / 2 + 16, 276); ctx.rotate(-0.07); const z = 1.3 - 0.46 * Math.min(1, k); ctx.scale(z, z); ctx.globalAlpha = Math.min(1, k * 1.5); ctx.fillStyle = C.paper; ctx.strokeStyle = C.red; ctx.lineWidth = 7; M.rrect(ctx, -92, -42, 184, 84, 10); ctx.fill(); ctx.stroke(); text(ctx, 'LAW', 0, 21, font(62, 700, D), C.red, 'center'); ctx.restore(); }
  ctx.restore(); }
// ---------------------------------------------------------------- one big decorative element per picture
const cnt = (t, a, b, n) => String(Math.round(n * E.outCubic(prog(t, a, b))));
const CARDS = [
  { t0: 0.0, t1: 4.08, big: '331\u20130', size: 250, cap: 'the House vote for the bill Trump won\u2019t sign' },
  { t0: 4.93, t1: 7.68, big: 'No licenses', size: 168, cap: 'for top AI chips to companies in China' },
  { t0: 8.011, t1: 10.681, big: (t) => cnt(t, 7.961, 9.961, 331), size: 230, cap: 'yes votes, 0 against, on 21 December' },
  { t0: 11.861, t1: 14.211, big: '10 days', size: 220, cap: 'Sundays don\u2019t count' },
  { t0: 15.561, t1: 17.961, big: 'It\u2019s law', size: 190, cap: 'as long as Congress is still in session' },
  { t0: 18.761, t1: EC, big: (t) => cnt(t, 18.761, 20.861, 283), size: 230, cap: 'Grover Cleveland\u2019s first term, 1885\u20131889' },
];
function card(ctx, t) { const S = CARDS.find((c) => t >= c.t0 && t < c.t1); if (!S) return; const first = S.t0 === 0;
  const k = first ? 1 : E.outCubic(prog(t, S.t0, S.t0 + 0.4)), out = S.t1 === EC ? 1 : 1 - E.inCubic(prog(t, S.t1 - 0.25, S.t1));
  ctx.save(); ctx.globalAlpha = Math.min(1, k * 1.3) * out; ctx.translate(0, (1 - k) * 46); ctx.shadowColor = 'rgba(0,0,0,0.95)'; ctx.shadowBlur = 40;
  text(ctx, typeof S.big === 'function' ? S.big(t) : S.big, cx, 1172, font(S.size, 700, D), C.white, 'center', -4); ctx.shadowBlur = 16;
  const f = M.fitSize(ctx, S.cap, 600, UI, W - 2 * s.x - 40, 46); text(ctx, S.cap, cx, 1270, font(f, 600, UI), C.white, 'center'); ctx.restore(); }
// ---------------------------------------------------------------- end card
function endCard(ctx, t) {
  const q = E.inOutCubic(prog(t, EC - 0.34, EC)); if (q < 1) { photos(ctx, t); hud(ctx, t); card(ctx, t); } ctx.save(); if (q < 1) { ctx.beginPath(); ctx.rect(lerp(W, 0, q), 0, W, H); ctx.clip(); } ctx.drawImage(BG, 0, 0);
  text(ctx, 'Whyverse', cx, 480, font(180, 700, D), C.ink, 'center', -5); inkline(ctx, cx - 330, cx + 330, 530, E.inOutSine(prog(t, EC, EC + 0.6)), 12);
  text(ctx, 'big questions, visual answers', cx, 610, font(42, 600, UI), C.grey, 'center');
  const btn = (lab, x, t0, bg) => { const k = pop(t, t0); if (k <= 0) return; ctx.save(); ctx.translate(x, 800); ctx.scale(k, k); ctx.fillStyle = bg; M.rrect(ctx, -205, -72, 410, 144, 20); ctx.fill(); text(ctx, lab, 0, 25, font(70, 700, D), C.white, 'center'); ctx.restore(); };
  btn('LIKE', cx - 225, T_LIKE, C.ink); btn('FOLLOW', cx + 225, T_FOLLOW, C.red);
  const k = sp(t, T_MORE); if (k > 0) { ctx.save(); ctx.globalAlpha = Math.min(1, k); ctx.translate(cx, 1050 + (1 - k) * 40);
    ctx.fillStyle = C.red; ctx.fillRect(-44, -112, 88, 58); ctx.strokeStyle = C.paper; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(-44, -112); ctx.lineTo(0, -76); ctx.lineTo(44, -112); ctx.stroke();
    text(ctx, 'Send this to the friend who thinks', 0, 20, font(52, 700, D), C.ink, 'center'); text(ctx, 'every law needs a signature', 0, 88, font(52, 700, D), C.red, 'center'); ctx.restore(); }
  text(ctx, 'Sources: ABC News · Al Jazeera · Roll Call · Ford Library', cx, 1552, font(27, 600, UI), C.grey, 'center'); ctx.restore(); }
// ---------------------------------------------------------------- fixed subtitle bar
const BAR_Y = 1400;
const SUBW = SUBS.map((c) => { const out = []; let key = false; c.w.split(' ').forEach((w) => { const a = w.startsWith('*'), b = w.endsWith('*'); if (a) key = true; out.push({ w: w.replace(/\*/g, ''), key }); if (b) key = false; }); return { ...c, words: out }; });
function subtitles(ctx, t) {
  const c = SUBW.find((x) => t >= x.t0 && t < x.t1); if (!c) return; const gap = 15, maxW = 830; let fs = 58, widths, lines;
  for (; fs >= 42; fs -= 2) { ctx.font = font(fs, 600, UI); widths = c.words.map((w) => ctx.measureText(w.w).width); const total = widths.reduce((a, b) => a + b, 0) + gap * (c.words.length - 1); lines = [[0, c.words.length]]; let bd = total;
    if (total > maxW) { let best = 1; bd = 1e9; for (let k = 1; k < c.words.length; k++) { const a = widths.slice(0, k).reduce((p, q) => p + q, 0) + gap * (k - 1), b = total - a - gap, d = Math.max(a, b); if (d < bd) { bd = d; best = k; } } lines = [[0, best], [best, c.words.length]]; }
    if (bd <= maxW) break; }
  const lh = 72, h = lines.length * lh + 40; ctx.fillStyle = t >= EC ? '#1C1A17' : C.paper; M.rrect(ctx, cx - 455, BAR_Y - h / 2, 910, h, 14); ctx.fill();
  lines.forEach(([a, b], li) => { const lw = widths.slice(a, b).reduce((p, q) => p + q, 0) + gap * (b - a - 1); let x = cx - lw / 2; const y = BAR_Y - h / 2 + 20 + lh * li + 53; ctx.font = font(fs, 600, UI);
    for (let i = a; i < b; i++) { const w = c.words[i]; ctx.fillStyle = t >= EC ? (w.key ? '#FF8A7A' : C.white) : (w.key ? C.red : C.ink); ctx.textAlign = 'left'; ctx.fillText(w.w, x, y); x += widths[i] + gap; } });
}
const HITS = [
  [B(0.03), 'hook', 'thud'],
  ...SHOTS.slice(1).map((x) => [B(x.t0 + 0.1), 'cut', 'whoosh', { len: 0.45, from: 350, to: 900 }]),
  ...CARDS.slice(1).map((c) => [B(c.t0 + 0.05), 'card', 'click']),
  [B(DAY1 + 0.08), 'LAW stamp', 'thud'],
  [B(EC - 0.2), 'end', 'whoosh', { len: 0.35, from: 350, to: 900 }], [B(T_LIKE + 0.05), 'LIKE', 'click'], [B(T_FOLLOW), 'FOLLOW', 'pop'], [B(T_MORE), 'send', 'click'],
];
const images = {}; for (const x of SHOTS) images[x.k] = `img/${x.k}.jpg`;
M.film({
  fonts: [font(40, 700, D), font(40, 600, UI)], samples: (t) => (SHOTS.some((x) => x.t0 > 0 && t > x.t0 - 0.16 && t < x.t0 + 0.62) || (t > 14.16 && t < 15.56) ? 8 : 2), images, hits: HITS,
  init(ctx, IMG) { IMGS = IMG; BG = document.createElement('canvas'); BG.width = W; BG.height = H; const d = BG.getContext('2d'); d.fillStyle = C.paper; d.fillRect(0, 0, W, H);
    d.strokeStyle = 'rgba(110,102,87,0.16)'; d.lineWidth = 3; for (let y = 300; y < H; y += 92) { d.beginPath(); d.moveTo(0, y); d.lineTo(W, y); d.stroke(); } d.strokeStyle = 'rgba(184,29,36,0.35)'; d.lineWidth = 5; d.beginPath(); d.moveTo(64, 0); d.lineTo(64, H); d.stroke(); },
  draw(ctx, u, t) { if (t < EC - 0.34) { photos(ctx, t); hud(ctx, t); card(ctx, t); } else { endCard(ctx, t); } subtitles(ctx, t); },
});
