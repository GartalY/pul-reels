// "NORAD took nearly 440,000 Santa calls last Christmas." — Whyverse 19:00 Baku Short, Thu 24 Dec 2026 (trend).
// Look: CHRISTMAS RADAR ROOM — pine-green night, snow, ONE Santa-red accent, Inter Display Bold + Inter SemiBold,
// persistent radar-scope HUD (sweep + sleigh blip + year), radar-sweep wipes between full-bleed photos. Pure function of time.
import * as M from './lib/motion.js';
const { W, H, E, prog, lerp, spring, SPRING, font, text, clamp, TAU } = M;
const BEAT = { offset: 0.00041, period: 0.468785 };
const C = { bg: '#06170F', bg2: '#0D3021', acc: '#E5322D', accL: '#FF6A5E', snow: '#F4FAF6', grey: '#B9D0C3', line: '#7FBF9F', white: '#FFFFFF' };
const D = 'Display', UI = 'UI';
const s = M.FORMAT.safe, cx = W / 2;
const sp = (t, t0, cfg = SPRING.snappy) => (t < t0 ? 0 : spring(t - t0, cfg));
const pop = (t, t0) => Math.min(1.06, sp(t, t0, SPRING.bouncy));
const B = (t) => (t - BEAT.offset) / BEAT.period;

// voice timing (Kokoro af_heart 0.92): one subtitle sentence/clause per screen
const END = 28.2, EC = 24.3;
const SUBS = [
  { t0: 0.0, t1: 4.8, w: 'NORAD took nearly *440,000* Santa calls last Christmas.' },
  { t0: 4.95, t1: 7.2, w: 'It all began with one *wrong number.*' },
  { t0: 7.3, t1: 12.2, w: 'In 1955, a child called *U.S. air defense* by mistake.' },
  { t0: 12.35, t1: 14.38, w: 'Colonel *Harry Shoup* recalled saying:' },
  { t0: 14.42, t1: 16.7, w: '“Ho, ho, ho! *I am Santa.”*' },
  { t0: 16.82, t1: 20.75, w: 'Tonight, over *a thousand volunteers* are answering the phones.' },
  { t0: 20.87, t1: EC, w: 'And NORAD says its satellites can spot *Rudolph’s nose.*' },
  { t0: EC + 0.2, t1: END, w: 'Like and follow *Whyverse* for more.' },
];
const T_LIKE = 24.6, T_FOLLOW = 25.05, T_MORE = 26.45;
const PHOTOS = {
  p1: { src: 'img/p1.jpg', credit: 'Volunteers, 2012 · U.S. Department of Defense, public domain' },
  p2: { src: 'img/p2.jpg', credit: '1955 Sears ad · via NORAD Public Affairs, public domain' },
  p3: { src: 'img/p3.jpg', credit: 'U.S. Air Force / NORAD file photo, public domain' },
  p4: { src: 'img/p4.jpg', credit: 'Volunteers, earlier year · Maj. Michael Humphreys, public domain' },
  p5: { src: 'img/p5.jpg', credit: 'NORAD Tracks Santa website, 2023 · public domain' },
};
const SHOTS = [
  { k: 'p1', t0: 0, t1: 4.85, fx: 0.89, fy: 0.5, z: [1.0, 1.08] },
  { k: 'p2', t0: 4.85, t1: 12.25, fx: 0.5, fy: 0.5, z: [1.0, 1.1] },
  { k: 'p3', t0: 12.25, t1: 16.72, fx: 0.5, fy: 0.3, z: [1.0, 1.08] },
  { k: 'p4', t0: 16.72, t1: 20.78, fx: 0.72, fy: 0.5, z: [1.0, 1.08] },
  { k: 'p5', t0: 20.78, t1: EC, fx: 0.36, fy: 0.5, z: [1.0, 1.1] },
];
const CARDS = [
  { t0: 0, t1: 4.85, big: '440,000', size: 250, cap: 'CALLS ASKING FOR SANTA · CHRISTMAS EVE 2025' },
  { t0: 12.85, t1: 16.72, big: 'COL. SHOUP', size: 170, cap: 'ON DUTY IN COLORADO SPRINGS · 1955' },
  { t0: 17.3, t1: 20.78, big: '1,000+', size: 240, cap: 'VOLUNTEERS THIS YEAR' },
];
const YEARS = [[0, 2025], [4.85, 1955], [16.72, 2026], [30, 2026]];
const BAR_Y = 1400;
let IMGS = {}, BG = null;

// ---------------------------------------------------------------- HUD: logo + radar scope + year
function scope(ctx, x, y, r, t) {
  ctx.save(); ctx.translate(x, y);
  ctx.fillStyle = 'rgba(6,23,15,0.95)'; ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.fill();
  const a = t * 1.5 - 1.2;
  for (let i = 0; i < 26; i++) { ctx.fillStyle = `rgba(127,191,159,${0.32 * (1 - i / 26)})`; ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, r, a - (i + 1) * 0.045, a - i * 0.045); ctx.fill(); }
  ctx.strokeStyle = 'rgba(127,191,159,0.6)'; ctx.lineWidth = 2.5;
  for (const q of [0.36, 0.68]) { ctx.beginPath(); ctx.arc(0, 0, r * q, 0, TAU); ctx.stroke(); }
  ctx.beginPath(); ctx.moveTo(-r, 0); ctx.lineTo(r, 0); ctx.moveTo(0, -r); ctx.lineTo(0, r); ctx.stroke();
  ctx.strokeStyle = C.snow; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.stroke();
  const p = t / END, bx = lerp(-0.62, 0.6, p) * r, by = (0.35 - 0.75 * Math.sin(p * 3.0)) * r * 0.8;
  const ba = Math.atan2(by, bx), age = (((a - ba) % TAU) + TAU) % TAU, gl = 0.55 + 0.45 * Math.exp(-age * 0.8);
  ctx.globalAlpha = gl; ctx.fillStyle = C.accL; ctx.beginPath(); ctx.arc(bx, by, 10, 0, TAU); ctx.fill();
  ctx.restore();
}
function yearAt(t) {
  let y = YEARS[0][1];
  for (let i = 1; i < YEARS.length; i++) { const [tb, yb] = YEARS[i], ya = YEARS[i - 1][1]; if (t >= tb) y = lerp(ya, yb, E.inOutCubic(prog(t, tb, tb + 0.9))); }
  return Math.round(y);
}
function hud(ctx, t) {
  if (t >= EC) return;
  const lw = 400, lh = lw * 474 / 1100;
  ctx.drawImage(IMGS.logo, 56, 140, lw, lh);
  scope(ctx, W - 160, 226, 92, t);
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.8)'; ctx.shadowBlur = 18;
  text(ctx, String(yearAt(t)), W - 280, 262, font(100, 700, D), C.white, 'right', -2); ctx.restore();
}
// ---------------------------------------------------------------- photos: full-bleed, slow Ken Burns, RADAR-SWEEP cuts
function shot(ctx, sh, t) {
  const im = IMGS[sh.k]; const p = prog(t, sh.t0 - 0.3, sh.t1 + 0.3); const z = sh.z[0] * (sh.z[1] / sh.z[0]) ** p;
  if (sh.k === 'p2') { // the ad fills the width, then a slow push to the printed number
    ctx.fillStyle = '#FFFFFF'; ctx.fillRect(0, 0, W, H);
    const q = E.inOutCubic(prog(t, 6.6, 9.4)), w = lerp(1000, 1520, q), h = w * 1743 / 1400;
    const x = lerp(40, -470, q), y = lerp(355, 200, q) - 14 * p;
    ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.drawImage(im, x, y, w, h); ctx.restore();
    ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = '#F1E7D0'; ctx.fillRect(0, 0, W, H); ctx.restore();
    const c = E.inOutCubic(prog(t, 9.3, 10.1));
    if (c > 0) { ctx.save(); ctx.strokeStyle = C.acc; ctx.lineWidth = 13; ctx.lineCap = 'round'; ctx.translate(x + w * ADX, y + h * ADY); ctx.rotate(-0.3); ctx.beginPath(); ctx.ellipse(0, 0, w * 0.155, w * 0.05, 0, -2.4, -2.4 + TAU * 1.03 * c); ctx.stroke(); ctx.restore(); }
    return;
  }
  M.cover(ctx, im, 0, 0, W, H, { fx: sh.fx, fy: sh.fy, zoom: z });
}
const ADX = 0.738, ADY = 0.412;
function grade(ctx, k) {
  const m = k === 'p2' ? 0.9 : 1;
  const g = ctx.createLinearGradient(0, H - 1000, 0, H); g.addColorStop(0, 'rgba(6,23,15,0)'); g.addColorStop(0.45, `rgba(6,23,15,${0.72 * (k === 'p2' ? 0.55 : 1)})`); g.addColorStop(1, 'rgba(6,23,15,0.97)');
  ctx.fillStyle = g; ctx.fillRect(0, H - 1000, W, 1000);
  const g2 = ctx.createLinearGradient(0, 0, 0, 520); g2.addColorStop(0, `rgba(6,23,15,${0.9 * m})`); g2.addColorStop(0.6, `rgba(6,23,15,${0.62 * m})`); g2.addColorStop(1, 'rgba(6,23,15,0)');
  ctx.fillStyle = g2; ctx.fillRect(0, 0, W, 520);
}
function noseLock(ctx, t) { // radar lock on the lead reindeer of NORAD's own map
  const k = E.outCubic(prog(t, 22.2, 22.8)); if (k <= 0) return;
  const sh = SHOTS[4], p = prog(t, sh.t0 - 0.3, sh.t1 + 0.3), z = sh.z[0] * (sh.z[1] / sh.z[0]) ** p;
  const [x, y] = nosePos(z); const r = lerp(170, 62, k);
  ctx.save(); ctx.translate(x, y); ctx.globalAlpha = k; ctx.strokeStyle = C.acc; ctx.lineWidth = 8; ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.stroke();
  for (let i = 0; i < 4; i++) { ctx.rotate(TAU / 4); ctx.beginPath(); ctx.moveTo(r - 16, 0); ctx.lineTo(r + 26, 0); ctx.stroke(); }
  const pu = 0.5 + 0.5 * Math.sin(t * 6); ctx.fillStyle = C.acc; ctx.beginPath(); ctx.arc(0, 0, 11 + 4 * pu, 0, TAU); ctx.fill(); ctx.restore();
}
const NX = 0.2773, NY = 0.471; // lead reindeer, fraction of the screenshot
function nosePos(z) { const iw = 1440, ih = 1236, sc = Math.max(W / iw, H / ih) * z, vw = W / sc, vh = H / sc; const sx = (iw - vw) * SHOTS[4].fx, sy = (ih - vh) * SHOTS[4].fy; return [(NX * iw - sx) * sc, (NY * ih - sy) * sc]; }
function photos(ctx, t) {
  const i = SHOTS.findIndex((x) => t >= x.t0 && t < x.t1); if (i < 0) return false;
  const cur = SHOTS[i], prev = SHOTS[i - 1];
  const p = prev ? E.inOutCubic(prog(t, cur.t0, cur.t0 + 0.6)) : 1;
  if (p < 1) { // a radar sweep around the scope reveals the new picture
    shot(ctx, prev, t); grade(ctx, prev.k);
    const a0 = -Math.PI / 2, a = a0 + TAU * p, X = cx, Y = 900;
    ctx.save(); ctx.beginPath(); ctx.moveTo(X, Y); ctx.arc(X, Y, 1600, a0, a); ctx.closePath(); ctx.clip(); shot(ctx, cur, t); grade(ctx, cur.k); ctx.restore();
    ctx.strokeStyle = 'rgba(244,250,246,0.35)'; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(X, Y); ctx.lineTo(X + Math.cos(a) * 1600, Y + Math.sin(a) * 1600); ctx.stroke();
  } else { shot(ctx, cur, t); grade(ctx, cur.k); if (cur.k === 'p5') noseLock(ctx, t); }
  if (p > 0.95) { ctx.save(); ctx.shadowColor = '#000'; ctx.shadowBlur = 8; text(ctx, PHOTOS[cur.k].credit, s.x + 14, 1545, font(24, 700, UI), 'rgba(244,250,246,0.95)', 'left'); ctx.restore(); }
  return true;
}
function snow(ctx, t, n = 70, al = 0.75) {
  ctx.save(); ctx.fillStyle = C.snow;
  for (let i = 0; i < n; i++) { const z = 0.4 + 0.6 * M.hash01(i, 3), y = ((M.hash01(i, 1) * 2000 + t * 95 * z) % 2000) - 40, x = M.hash01(i, 2) * W + 26 * Math.sin(t * 0.8 + i);
    ctx.globalAlpha = al * z; ctx.beginPath(); ctx.arc(x, y, 5.5 * z, 0, TAU); ctx.fill(); }
  ctx.restore();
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
  text(ctx, S.big, 0, 75 + (f - 200) * 0.3, font(f, 700, D), C.white, 'center', -2); ctx.restore();
  const ca = (first ? 1 : clamp((t - S.t0 - 0.15) / 0.25)) * out;
  ctx.save(); ctx.globalAlpha = ca; const f2 = M.fitSize(ctx, S.cap, 800, UI, W - 2 * s.x - 60, 42, 0.03);
  ctx.font = font(f2, 800, UI); const cw = ctx.measureText(S.cap).width + 3 * S.cap.length + 44;
  ctx.fillStyle = 'rgba(6,23,15,0.78)'; M.rrect(ctx, cx - cw / 2, top + 228 - f2 * 0.36 - 34, cw, 68, 10); ctx.fill();
  text(ctx, S.cap, cx, top + 228, font(f2, 800, UI), C.white, 'center', 3); ctx.restore();
}
// ---------------------------------------------------------------- end card
function endCard(ctx, t) {
  ctx.drawImage(BG, 0, 0); snow(ctx, t, 90, 0.6);
  const p = E.outCubic(prog(t, EC - 0.05, EC + 0.4)); ctx.save(); M.zoomAbout(ctx, 1.1 - 0.1 * p, cx, H / 2); ctx.globalAlpha = p;
  text(ctx, 'WHYVERSE', cx, 470, font(150, 700, D), C.white, 'center');
  text(ctx, 'big questions, visual answers', cx, 560, font(40, 800, UI), C.grey, 'center');
  const btn = (lab, x, y, t0, bg, fg) => { const k = pop(t, t0); if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
    ctx.fillStyle = bg; M.rrect(ctx, -200, -70, 400, 140, 70); ctx.fill(); text(ctx, lab, 0, 26, font(70, 800, UI), fg, 'center'); ctx.restore(); };
  btn('LIKE', cx - 220, 790, T_LIKE, C.snow, C.bg);
  btn('FOLLOW', cx + 220, 790, T_FOLLOW, C.acc, C.white);
  const k = sp(t, T_MORE + 0.05);
  if (k > 0) { ctx.save(); ctx.globalAlpha = p * Math.min(1, k); ctx.translate(cx, 1010 + (1 - k) * 40);
    ctx.fillStyle = 'rgba(6,23,15,0.88)'; M.rrect(ctx, -470, -80, 940, 190, 20); ctx.fill(); ctx.strokeStyle = C.acc; ctx.lineWidth = 4; ctx.stroke();
    ctx.save(); ctx.translate(-390, 14); ctx.fillStyle = C.acc; ctx.fillRect(-40, -26, 80, 52); ctx.strokeStyle = C.snow; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(-40, -26); ctx.lineTo(0, 6); ctx.lineTo(40, -26); ctx.stroke(); ctx.restore();
    text(ctx, 'Send this to the friend who', 50, -4, font(42, 800, UI), C.white, 'center');
    text(ctx, 'still tracks Santa', 50, 56, font(42, 800, UI), C.accL, 'center');
    ctx.restore(); }
  ctx.fillStyle = 'rgba(6,23,15,0.8)'; M.rrect(ctx, 120, 1525, W - 240, 50, 12); ctx.fill();
  text(ctx, 'Sources: AP · PinkNews · NORAD · History.com', cx, 1559, font(25, 700, UI), 'rgba(244,250,246,0.92)', 'center');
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
  ctx.fillStyle = 'rgba(6,23,15,0.9)'; M.rrect(ctx, cx - 440, BAR_Y - h / 2, 880, h, 16); ctx.fill();
  ctx.fillStyle = C.acc; ctx.fillRect(cx - 440, BAR_Y - h / 2 + 14, 6, h - 28);
  lines.forEach(([a, b], li) => {
    const lw = widths.slice(a, b).reduce((p, q) => p + q, 0) + gap * (b - a - 1); let x = cx - lw / 2;
    const y = BAR_Y - h / 2 + 20 + lh * li + 54;
    for (let i = a; i < b; i++) { const w = c.words[i]; ctx.fillStyle = w.key ? C.accL : C.white; ctx.textAlign = 'left'; ctx.fillText(w.w, x, y); x += widths[i] + gap; }
  });
}
const HITS = [
  [B(0.03), 'hook', 'thud'],
  ...SHOTS.slice(1).map((x) => [B(x.t0), 'cut', 'whoosh', { len: 0.4, from: 900, to: 350 }]), [B(9.4), 'circle', 'whoosh', { len: 0.35, from: 500, to: 900 }], [B(22.5), 'lock', 'click'],
  [B(EC - 0.05), 'end', 'whoosh', { len: 0.35, from: 350, to: 900 }], [B(T_LIKE), 'LIKE', 'click'], [B(T_FOLLOW), 'FOLLOW', 'pop'], [B(T_MORE + 0.05), 'send', 'click'],
];
const images = {}; for (const k of Object.keys(PHOTOS)) images[k] = PHOTOS[k].src; images.logo = 'img/logo.png';
M.film({
  fonts: [font(40, 700, D), font(40, 800, UI)], samples: (t) => (SHOTS.some((x) => x.t0 > 0 && t > x.t0 - 0.02 && t < x.t0 + 0.65) ? 10 : 3), images, hits: HITS,
  init(ctx, IMG) { IMGS = IMG;
    BG = document.createElement('canvas'); BG.width = W; BG.height = H; const d = BG.getContext('2d');
    const g = d.createLinearGradient(0, 0, 0, H); g.addColorStop(0, C.bg); g.addColorStop(1, C.bg2); d.fillStyle = g; d.fillRect(0, 0, W, H);
    const r = d.createRadialGradient(cx, 700, 40, cx, 700, 950); r.addColorStop(0, 'rgba(127,191,159,0.18)'); r.addColorStop(1, 'rgba(127,191,159,0)'); d.fillStyle = r; d.fillRect(0, 0, W, H); },
  draw(ctx, u, t) {
    if (t < EC) {
      if (!photos(ctx, t)) ctx.drawImage(BG, 0, 0);
      snow(ctx, t); hud(ctx, t); card(ctx, t);
    } else endCard(ctx, t);
    subtitles(ctx, t);
  },
});
