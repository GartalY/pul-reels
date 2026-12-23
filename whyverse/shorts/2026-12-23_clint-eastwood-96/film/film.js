// "Clint Eastwood has died at 96." — Whyverse 19:00 Baku Short, Wed 23 Dec 2026 (trend, sober tribute).
// Look: WESTERN FILM-STRIP PHOTO STORY — black + warm sand, ONE sunset-gold accent, Lora Bold (display) + Inter SemiBold (UI),
// persistent 35 mm FILM-STRIP HUD (sprockets crawl, rolling YEAR counter on a 1930→2030 rail), slow full-bleed Ken Burns,
// projector "frame slip" cuts (the new frame rolls up with a sprocket edge), film grain + gate weave. Pure function of time.
import * as M from './lib/motion.js';
const { W, H, E, prog, lerp, spring, SPRING, font, text, clamp, TAU } = M;
const BEAT = { offset: 0.00041, period: 0.468785 };
const C = { bg: '#0E0C0A', bg2: '#2A2016', acc: '#E9A23B', accL: '#FFC566', sand: '#EFE2C8', grey: '#CBBFA8', white: '#FFFFFF' };
const D = 'Display', UI = 'UI';
const s = M.FORMAT.safe, cx = W / 2;
const sp = (t, t0, cfg = SPRING.snappy) => (t < t0 ? 0 : spring(t - t0, cfg));
const pop = (t, t0) => Math.min(1.06, sp(t, t0, SPRING.bouncy));
const B = (t) => (t - BEAT.offset) / BEAT.period;
// voice timing (Kokoro af_heart 0.92): one subtitle sentence/clause per screen
const LN = { l1: [0.3, 2.343], l2: [3.243, 7.66], l3: [8.56, 11.594], l4: [12.494, 17.208], l5: [18.108, 22.05], l6: [22.95, 24.83] };
const END = 26.9;
const EC = LN.l6[0] - 0.35;
const SUBS = [
  { t0: 0.0, t1: 2.95, w: 'Clint Eastwood has died at *ninety-six.*' },
  { t0: 3.15, t1: 6.04, w: 'The world knew him as *Dirty Harry,*' },
  { t0: 6.04, t1: 8.3, w: 'the tough cop of *1971.*' },
  { t0: 8.45, t1: 12.3, w: 'Then he directed *forty films,* and won *four Oscars.*' },
  { t0: 12.4, t1: 17.9, w: 'In 1986, he was even elected *mayor* of Carmel, California.' },
  { t0: 18.0, t1: 20.3, w: 'He made his last film at *ninety-four,*' },
  { t0: 20.3, t1: EC - 0.02, w: 'and died peacefully in Carmel.' },
  { t0: EC + 0.1, t1: END, w: 'Like and follow *Whyverse* for more.' },
];
const L6 = LN.l6, l6t = (f) => L6[0] + (L6[1] - L6[0]) * f;
const T_LIKE = l6t(0.0), T_FOLLOW = l6t(0.22), T_MORE = L6[1];
// five pictures, each the subject the voice is naming
const PHOTOS = {
  p1: { src: 'img/p1.jpg', credit: 'Fanny Bouton / Wikimedia Commons, CC BY-SA 1.0' },
  p2: { src: 'img/p2.jpg', credit: 'NBC press photo, c. 1971 / Wikimedia Commons, public domain' },
  p3: { src: 'img/p3.jpg', credit: 'Yann de la marne / Wikimedia Commons, CC BY 2.0' },
  p4: { src: 'img/p4.jpg', credit: 'White House Photographic Office, 1987 / public domain' },
  p5: { src: 'img/p5.jpg', credit: 'Lance Cpl. Melissa I. Ugalde, USMC, 2019 / public domain' },
};
const SHOTS = [
  { k: 'p1', t0: 0, t1: 3.15, fx: 0.4, fy: 0.3, z: [1.0, 1.08] },
  { k: 'p2', t0: 3.15, t1: 8.45, fx: 0.45, fy: 0.3, z: [1.0, 1.12] },
  { k: 'p3', t0: 8.45, t1: 12.4, fx: 0.56, fy: 0.3, z: [1.0, 1.1] },
  { k: 'p4', t0: 12.4, t1: 18.0, fx: 0.48, fy: 0.3, z: [1.0, 1.12] },
  { k: 'p5', t0: 18.0, t1: EC, fx: 0.64, fy: 0.4, z: [1.25, 1.38] },
];
// one decorative big text per picture (each ≥ 2 s)
const CARDS = [
  { t0: 0, t1: 3.15, big: '96', size: 340, cap: 'CLINT EASTWOOD · 1930–2026' },
  { t0: 3.3, t1: 8.45, big: '1971', size: 260, cap: '“DIRTY HARRY”' },
  { t0: 8.6, t1: 12.4, big: '40 FILMS', size: 200, cap: 'DIRECTED · 4 OSCARS' },
  { t0: 12.55, t1: 18.0, big: 'MAYOR', size: 220, cap: 'CARMEL, CALIFORNIA · 1986–88' },
  { t0: 18.15, t1: EC, big: '94', size: 300, cap: 'HIS LAST FILM · “JUROR #2” · 2024' },
];
const YEARS = [[0, 2026], [3.15, 1971], [8.45, 1971], [10.4, 2004], [12.4, 1986], [18.0, 2024], [20.3, 2026]];
const BAR_Y = 1400;
let IMGS = {}, BG = null;

// ---------------------------------------------------------------- FILM-STRIP HUD: sprockets crawl, year rolls on a 1930 → 2030 rail
const Y0 = 1930, Y1 = 2030;
function yearAt(t) {
  let y = YEARS[0][1];
  for (let i = 1; i < YEARS.length; i++) { const [tb, yb] = YEARS[i], ya = YEARS[i - 1][1]; if (t >= tb) y = t < tb + 0.8 ? lerp(ya, yb, E.inOutCubic(prog(t, tb, tb + 0.8))) : yb; }
  return y;
}
function sprockets(ctx, x0, x1, y, h, off) {
  ctx.fillStyle = 'rgba(239,226,200,0.85)';
  for (let x = x0 - 60 + (off % 60); x < x1; x += 60) if (x > x0 - 30) M.rrect(ctx, Math.max(x0, x), y, Math.min(30, x1 - x), h, 5), ctx.fill();
}
function hud(ctx, t) {
  if (t >= EC) return;
  ctx.save();
  ctx.fillStyle = 'rgba(14,12,10,0.86)'; ctx.fillRect(0, 110, W, 220);
  sprockets(ctx, 0, W, 122, 22, t * 40); sprockets(ctx, 0, W, 296, 22, t * 40);
  text(ctx, 'CLINT EASTWOOD', 70, 200, font(52, 700, D), C.sand, 'left');
  text(ctx, '1930 – 2026', 70, 246, font(28, 700, UI), C.grey, 'left', 3);
  const y = yearAt(t), X0 = 520, X1 = W - 250, rx = (yy) => lerp(X0, X1, (yy - Y0) / (Y1 - Y0));
  ctx.strokeStyle = 'rgba(239,226,200,0.35)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(X0, 222); ctx.lineTo(X1, 222); ctx.stroke();
  for (let d = 1930; d <= 2030; d += 20) { const x = rx(d); ctx.fillStyle = 'rgba(239,226,200,0.6)'; ctx.fillRect(x - 1.5, 212, 3, 20);
    if (d > 1930 && d < 2030) text(ctx, "'" + String(d).slice(2), x, 266, font(22, 700, UI), 'rgba(239,226,200,0.7)', 'center'); }
  ctx.strokeStyle = C.acc; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(X0, 222); ctx.lineTo(rx(y), 222); ctx.stroke();
  ctx.fillStyle = C.accL; ctx.beginPath(); ctx.arc(rx(y), 222, 12, 0, TAU); ctx.fill();
  text(ctx, String(Math.round(y)), W - 60, 246, font(72, 700, D), C.accL, 'right');
  ctx.restore();
}
// ---------------------------------------------------------------- photos: full-bleed, slow Ken Burns, FRAME-SLIP cuts
function shot(ctx, sh, t) {
  const im = IMGS[sh.k]; if (!im) return;
  const p = prog(t, sh.t0 - 0.3, sh.t1 + 0.3); const z = sh.z[0] * (sh.z[1] / sh.z[0]) ** p;
  M.cover(ctx, im, 0, 0, W, H, { fx: sh.fx, fy: sh.fy, zoom: z });
}
function grade(ctx) {
  const g = ctx.createLinearGradient(0, H - 1000, 0, H); g.addColorStop(0, 'rgba(14,12,10,0)'); g.addColorStop(0.45, 'rgba(14,12,10,0.7)'); g.addColorStop(1, 'rgba(14,12,10,0.97)');
  ctx.fillStyle = g; ctx.fillRect(0, H - 1000, W, 1000);
  const g2 = ctx.createLinearGradient(0, 0, 0, 480); g2.addColorStop(0, 'rgba(14,12,10,0.85)'); g2.addColorStop(1, 'rgba(14,12,10,0)');
  ctx.fillStyle = g2; ctx.fillRect(0, 0, W, 480);
  ctx.save(); ctx.globalCompositeOperation = 'soft-light'; ctx.fillStyle = 'rgba(233,162,59,0.22)'; ctx.fillRect(0, 0, W, H); ctx.restore(); // warm western grade
}
function photos(ctx, t) {
  const i = SHOTS.findIndex((x) => t >= x.t0 && t < x.t1); if (i < 0) return false;
  const cur = SHOTS[i], prev = SHOTS[i - 1];
  const p = prev ? E.inOutCubic(prog(t, cur.t0, cur.t0 + 0.5)) : 1;
  ctx.fillStyle = C.bg; ctx.fillRect(0, 0, W, H);
  if (p < 1) { // frame slip: old frame rides up and out, new frame rolls up from below, joined by a sprocket band
    const off = H * (1 - p);
    ctx.save(); ctx.translate(0, off - H); shot(ctx, prev, t); ctx.restore();
    ctx.save(); ctx.translate(0, off); shot(ctx, cur, t); ctx.restore();
    ctx.fillStyle = '#050403'; ctx.fillRect(0, off - 40, W, 80); sprockets(ctx, 0, W, off - 14, 28, 0);
  } else shot(ctx, cur, t);
  grade(ctx);
  const ph = PHOTOS[cur.k];
  if (ph && p > 0.95) text(ctx, 'Photo: ' + ph.credit, s.x + 14, 1545, font(23, 700, UI), 'rgba(239,226,200,0.85)', 'left');
  return true;
}
// ---------------------------------------------------------------- one big decorative text per picture
function card(ctx, t) {
  const S = CARDS.find((c) => t >= c.t0 && t < c.t1); if (!S) return;
  const first = S.t0 === 0;
  const k = first ? 1 : E.outCubic(prog(t, S.t0, S.t0 + 0.35));
  const out = 1 - E.inCubic(prog(t, S.t1 - 0.25, S.t1));
  const top = 1025;
  const f = M.fitSize(ctx, S.big, 700, D, W - 2 * s.x - 40, S.size);
  ctx.save(); ctx.globalAlpha = Math.min(1, k * 1.3) * out; ctx.translate(cx, top + 60 + (1 - k) * 40);
  ctx.shadowColor = 'rgba(0,0,0,0.9)'; ctx.shadowBlur = 36;
  text(ctx, S.big, 0, 75 + (f - 200) * 0.3, font(f, 700, D), C.accL, 'center', -2); ctx.restore();
  const ca = (first ? 1 : clamp((t - S.t0 - 0.15) / 0.25)) * out;
  ctx.save(); ctx.globalAlpha = ca; const f2 = M.fitSize(ctx, S.cap, 800, UI, W - 2 * s.x - 60, 42, 0.03);
  ctx.font = font(f2, 800, UI); const cw = ctx.measureText(S.cap).width + 3 * S.cap.length + 44;
  ctx.fillStyle = 'rgba(14,12,10,0.78)'; M.rrect(ctx, cx - cw / 2, top + 228 - f2 * 0.36 - 34, cw, 68, 10); ctx.fill();
  text(ctx, S.cap, cx, top + 228, font(f2, 800, UI), C.white, 'center', 3); ctx.restore();
}
// ---------------------------------------------------------------- end card
function endCard(ctx, t) {
  ctx.drawImage(BG, 0, 0);
  const p = E.outCubic(prog(t, EC - 0.05, EC + 0.4)); ctx.save(); M.zoomAbout(ctx, 1.1 - 0.1 * p, cx, H / 2); ctx.globalAlpha = p;
  sprockets(ctx, 0, W, 150, 26, t * 30); sprockets(ctx, 0, W, 1700, 26, -t * 30);
  text(ctx, 'CLINT EASTWOOD  ·  1930–2026', cx, 330, font(40, 800, UI), C.accL, 'center', 3);
  text(ctx, 'WHYVERSE', cx, 520, font(150, 700, D), C.white, 'center');
  text(ctx, 'big questions, visual answers', cx, 600, font(40, 800, UI), C.grey, 'center');
  const btn = (lab, x, y, t0, bg, fg) => { const k = pop(t, t0); if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
    ctx.fillStyle = bg; M.rrect(ctx, -200, -70, 400, 140, 70); ctx.fill(); text(ctx, lab, 0, 26, font(70, 800, UI), fg, 'center'); ctx.restore(); };
  btn('LIKE', cx - 220, 790, T_LIKE, C.sand, C.bg);
  btn('FOLLOW', cx + 220, 790, T_FOLLOW, C.acc, C.bg);
  const k = sp(t, T_MORE + 0.05);
  if (k > 0) { ctx.save(); ctx.globalAlpha = p * Math.min(1, k); ctx.translate(cx, 1010 + (1 - k) * 40);
    ctx.fillStyle = 'rgba(14,12,10,0.88)'; M.rrect(ctx, -470, -80, 940, 190, 20); ctx.fill(); ctx.strokeStyle = C.acc; ctx.lineWidth = 4; ctx.stroke();
    ctx.save(); ctx.translate(-390, 14); ctx.fillStyle = C.acc; ctx.fillRect(-40, -26, 80, 52); ctx.strokeStyle = C.sand; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(-40, -26); ctx.lineTo(0, 6); ctx.lineTo(40, -26); ctx.stroke(); ctx.restore();
    text(ctx, 'Send this to the friend who', 50, -4, font(42, 800, UI), C.white, 'center');
    text(ctx, 'still quotes Dirty Harry', 50, 56, font(42, 800, UI), C.accL, 'center');
    ctx.restore(); }
  ctx.fillStyle = 'rgba(14,12,10,0.8)'; M.rrect(ctx, 120, 1525, W - 240, 50, 12); ctx.fill();
  text(ctx, 'Sources: CBS News · ABC News · ABC7 · NPR', cx, 1559, font(25, 700, UI), 'rgba(239,226,200,0.92)', 'center');
  ctx.restore();
}
// ---------------------------------------------------------------- fixed subtitle bar: one sentence per screen, never moves
const SUBW = SUBS.map((c) => { const out = []; let key = false;
  c.w.split(' ').forEach((w) => { const a = w.startsWith('*'), b = w.endsWith('*') || /\*[.,]$/.test(w);
    if (a) key = true; out.push({ w: w.replace(/\*/g, ''), key }); if (b) key = false; }); return { ...c, words: out }; });
function subtitles(ctx, t) {
  const c = SUBW.find((x) => t >= x.t0 && t < x.t1); if (!c) return;
  const gap = 16, maxW = 780; let fs = 60, widths, lines;
  for (; fs >= 42; fs -= 2) { ctx.font = font(fs, 800, UI);
    widths = c.words.map((w) => ctx.measureText(w.w).width);
    const total = widths.reduce((a, b) => a + b, 0) + gap * (c.words.length - 1);
    lines = [[0, c.words.length]]; let bd = total;
    if (total > maxW) { let best = 1; bd = 1e9; for (let k = 1; k < c.words.length; k++) { const a = widths.slice(0, k).reduce((p, q) => p + q, 0) + gap * (k - 1);
        const b = total - a - gap; const d = Math.max(a, b); if (d < bd) { bd = d; best = k; } } lines = [[0, best], [best, c.words.length]]; }
    if (bd <= maxW) break; }
  const lh = 74, h = lines.length * lh + 40;
  ctx.fillStyle = 'rgba(14,12,10,0.9)'; M.rrect(ctx, cx - 440, BAR_Y - h / 2, 880, h, 16); ctx.fill();
  ctx.fillStyle = C.acc; ctx.fillRect(cx - 440, BAR_Y - h / 2 + 14, 6, h - 28);
  lines.forEach(([a, b], li) => {
    const lw = widths.slice(a, b).reduce((p, q) => p + q, 0) + gap * (b - a - 1); let x = cx - lw / 2;
    const y = BAR_Y - h / 2 + 20 + lh * li + 54;
    for (let i = a; i < b; i++) { const w = c.words[i]; ctx.fillStyle = w.key ? C.accL : C.white; ctx.textAlign = 'left'; ctx.fillText(w.w, x, y); x += widths[i] + gap; }
  });
}
const HITS = [
  [B(0.03), 'hook', 'thud'],
  ...SHOTS.slice(1).map((x) => [B(x.t0), 'cut', 'whoosh', { len: 0.4, from: 900, to: 350 }]),
  [B(EC - 0.05), 'end', 'whoosh', { len: 0.35, from: 350, to: 900 }], [B(T_LIKE), 'LIKE', 'click'], [B(T_FOLLOW), 'FOLLOW', 'pop'], [B(T_MORE + 0.05), 'send', 'click'],
];
const images = {}; for (const k of Object.keys(PHOTOS)) images[k] = PHOTOS[k].src;
M.film({
  fonts: [font(40, 700, D), font(40, 800, UI)], samples: 4, images, hits: HITS,
  init(ctx, IMG) { IMGS = IMG;
    BG = document.createElement('canvas'); BG.width = W; BG.height = H; const d = BG.getContext('2d');
    const g = d.createLinearGradient(0, 0, 0, H); g.addColorStop(0, C.bg); g.addColorStop(1, C.bg2); d.fillStyle = g; d.fillRect(0, 0, W, H);
    const r = d.createRadialGradient(cx, 700, 40, cx, 700, 950); r.addColorStop(0, 'rgba(233,162,59,0.18)'); r.addColorStop(1, 'rgba(233,162,59,0)'); d.fillStyle = r; d.fillRect(0, 0, W, H); },
  draw(ctx, u, t) {
    if (t < EC) {
      if (!photos(ctx, t)) ctx.drawImage(BG, 0, 0);
      hud(ctx, t); card(ctx, t);
    } else endCard(ctx, t);
    subtitles(ctx, t);
  },
  post(ctx, u, t) { // film grain (seeded, per frame)
    const f = Math.floor(t * 30); ctx.save(); ctx.globalAlpha = 0.06;
    for (let i = 0; i < 900; i++) { ctx.fillStyle = M.hash01(i, f) > 0.5 ? '#fff' : '#000'; ctx.fillRect(M.hash01(i, f + 7) * W, M.hash01(i, f + 13) * H, 3, 3); }
    ctx.restore();
  },
});
