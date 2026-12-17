// "Saatda 100 km" — @bilirdinizmi_az 18:30 animated reel, Thu 17 Dec 2026 (trend), voice = Arif (ElevenLabs, atempo 0.92, 0.3 s sentence pauses).
// Orange wind warning for Baku, Absheron + 10 areas, 17–18 Dec (Milli Hidrometeorologiya Xidməti): NW wind up to 20.8–28.4 m/s (≈100 km/h).
// Twist: not a record — 5 Aug 2019, 40 m/s in Baku and Sumqayıt. FULL-SCREEN photos, ONE fixed subtitle bar, max one decoration at a time.
import * as M from './lib/motion.js';
const { W, H, FORMAT, E, prog, lerp, spring, SPRING, font, text, rrect, shake, hash01, clamp, TAU } = M;

const TIMING = {"dur": 26.0, "chunks": [{"t0": 0.0, "text": "Saatda 100 kilometr!", "keys": ["100", "kilometr!"], "w": 0, "t1": 2.177}, {"t0": 2.177, "text": "Bakıya narıncı külək|xəbərdarlığı verilib.", "keys": ["narıncı", "xəbərdarlığı"], "w": 3, "t1": 5.26}, {"t0": 5.26, "text": "Bu gün və sabah külək", "keys": ["Bu", "gün", "sabah"], "w": 8, "t1": 6.738}, {"t0": 6.738, "text": "saniyədə 28 metrə qədər|əsə bilər.", "keys": ["28", "metrə"], "w": 13, "t1": 9.82}, {"t0": 9.82, "text": "Bakıya «küləklər şəhəri»|deyirlər.", "keys": ["«küləklər", "şəhəri»"], "w": 20, "t1": 12.424}, {"t0": 12.424, "text": "Amma bu, rekord deyil.", "keys": ["rekord", "deyil."], "w": 24, "t1": 14.294}, {"t0": 14.294, "text": "2019-da Bakıda külək", "keys": ["2019-da"], "w": 28, "t1": 16.55}, {"t0": 16.55, "text": "saniyədə 40 metrə|çatmışdı.", "keys": ["40", "metrə"], "w": 34, "t1": 19.154}, {"t0": 19.154, "text": "Ağaclardan uzaq dur!", "keys": ["Ağaclardan", "uzaq"], "w": 38, "t1": 21.149}, {"t0": 21.149, "text": "Bəyən və izlə —", "keys": ["Bəyən", "izlə"], "w": 41, "t1": 22.655}, {"t0": 22.655, "text": "hər gün bilmədiyin bir fakt!", "keys": ["fakt!"], "w": 44, "t1": 26.0}], "words": [{"text": "Saatda", "start": 0.15, "end": 0.759}, {"text": "yüz", "start": 0.846, "end": 1.02}, {"text": "kilometr!", "start": 1.107, "end": 1.802}, {"text": "Bakıya", "start": 2.237, "end": 2.672}, {"text": "narıncı", "start": 2.759, "end": 3.15}, {"text": "külək", "start": 3.193, "end": 3.454}, {"text": "xəbərdarlığı", "start": 3.541, "end": 4.237}, {"text": "verilib.", "start": 4.324, "end": 5.02}, {"text": "Bu", "start": 5.32, "end": 5.406}, {"text": "gün", "start": 5.493, "end": 5.667}, {"text": "və", "start": 5.711, "end": 5.841}, {"text": "sabah", "start": 5.928, "end": 6.276}, {"text": "külək", "start": 6.363, "end": 6.711}, {"text": "saniyədə", "start": 6.798, "end": 7.32}, {"text": "iyirmi", "start": 7.406, "end": 7.624}, {"text": "səkkiz", "start": 7.667, "end": 8.015}, {"text": "metrə", "start": 8.102, "end": 8.363}, {"text": "qədər", "start": 8.406, "end": 8.624}, {"text": "əsə", "start": 8.667, "end": 8.841}, {"text": "bilər.", "start": 8.885, "end": 9.58}, {"text": "Bakıya", "start": 9.88, "end": 10.358}, {"text": "küləklər", "start": 10.445, "end": 10.923}, {"text": "şəhəri", "start": 10.967, "end": 11.315}, {"text": "deyirlər.", "start": 11.402, "end": 12.184}, {"text": "Amma", "start": 12.484, "end": 12.658}, {"text": "bu,", "start": 12.832, "end": 13.093}, {"text": "rekord", "start": 13.223, "end": 13.528}, {"text": "deyil.", "start": 13.615, "end": 14.31}, {"text": "İki", "start": 14.354, "end": 14.74}, {"text": "min", "start": 14.827, "end": 14.871}, {"text": "on", "start": 14.914, "end": 15.001}, {"text": "doqquzda", "start": 15.088, "end": 15.697}, {"text": "Bakıda", "start": 15.784, "end": 16.131}, {"text": "külək", "start": 16.218, "end": 16.566}, {"text": "saniyədə", "start": 16.61, "end": 17.262}, {"text": "qırx", "start": 17.291, "end": 17.436}, {"text": "metrə", "start": 17.523, "end": 17.827}, {"text": "çatmışdı.", "start": 17.871, "end": 19.17}, {"text": "Ağaclardan", "start": 19.214, "end": 19.866}, {"text": "uzaq", "start": 19.953, "end": 20.214}, {"text": "dur!", "start": 20.301, "end": 21.179}, {"text": "Bəyən", "start": 21.209, "end": 21.614}, {"text": "və", "start": 21.701, "end": 21.788}, {"text": "izlə", "start": 21.875, "end": 22.223}, {"text": "hər", "start": 22.715, "end": 22.831}, {"text": "gün", "start": 22.918, "end": 23.179}, {"text": "bilmədiyin", "start": 23.266, "end": 23.788}, {"text": "bir", "start": 23.875, "end": 23.962}, {"text": "fakt!", "start": 24.049, "end": 24.744}]};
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
function full(ctx, img, t, t0, { crop = null, z0 = 1.0, z1 = 1.12, dur = 3, fx = 0.5, fy = 0.5, panX = 0, dim = 0, grad = 1, small = false, cy = 680, bright = 0.45, filt = '' } = {}) {
  if (!img) { ctx.fillStyle = C.deep; ctx.fillRect(0, 0, W, H); return; }
  const p = clamp((t - t0) / dur), z = z0 * (z1 / z0) ** p, punch = 1 + 0.05 * Math.exp(-Math.max(0, t - t0) * 9);
  const [sx, sy, sw, sh] = crop || [0, 0, img.width, img.height];
  if (small) {
    const sc0 = Math.max(W / sw, H / sh) * 1.1; ctx.save(); ctx.filter = `blur(28px) brightness(${bright})`;
    ctx.drawImage(img, sx, sy, sw, sh, (W - sw * sc0) / 2, (H - sh * sc0) / 2, sw * sc0, sh * sc0); ctx.restore();
    const sc = (W / sw) * z * punch, dw = sw * sc, dh = sh * sc;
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
const S = { A: 0, B: C0(1), B2: wt(6) - 0.1, C: C0(2), D: C0(3), D2: wt(16) - 0.1, E: C0(4), E2: wt(22) - 0.05, F: C0(5), G: C0(6), G2: C0(7), H: C0(8), L: C0(9) };
const card = (ctx, w, h, edge = C.gold) => { rrect(ctx, -w / 2, -h / 2, w, h, 40); ctx.fillStyle = 'rgba(3,10,16,0.88)'; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = edge; ctx.stroke(); };
const hit = (t, t0, a = 0.18) => (t < t0 ? 1 : 1 + a * Math.exp(-(t - t0) * 8));
const OR = '#FF8A1F';
const HITS = [
  [B(0.02), 'hook', 'thud'], [B(wt(1)), 'needle 100', 'whoosh', { len: 0.5 }],
  WH(S.B, 600, 2200), [B(wt(4)), 'NARINCI', 'impact'],
  WH(S.B2, 2200, 600), [B(S.B2 + 0.15), 'Abşeron', 'tick'],
  WH(S.C, 600, 2200), [B(S.C + 0.12), '17–18 dekabr', 'thud'],
  WH(S.D, 2200, 600), [B(wt(14)), 'count 28', 'tick'], [B(wt(15) + 0.25), '28', 'impact'],
  WH(S.D2, 600, 2200), [B(S.D2 + 0.12), '100 km', 'whoosh', { len: 0.4 }],
  WH(S.E, 2200, 600), [B(S.E + 0.12), 'BAKI', 'thud'], WH(S.E2, 600, 2200),
  WH(S.F, 2200, 600), [B(wt(26)), 'REKORD DEYİL', 'impact'],
  WH(S.G, 600, 2200), [B(S.G + 0.12), '2019', 'thud'],
  WH(S.G2, 2200, 600), [B(S.G2 + 0.2), 'bar 28', 'tick'], [B(wt(35)), 'bar 40', 'impact'],
  WH(S.H, 600, 2200), [B(wt(38) + 0.1), 'AĞACLAR', 'thud'],
  WH(S.L, 2200, 600), [B(S.L + 0.05), 'BƏYƏN', 'click'], [B(S.L + 0.6), 'İZLƏ', 'thud'], [B(S.L + 1.4), 'send line', 'tick'],
];
// persistent wind: thin streaks blowing across every photo (north-west wind → left to right, slight downward)
function wind(ctx, t, k = 1) {
  ctx.save(); ctx.lineCap = 'round';
  for (let i = 0; i < 26; i++) {
    const sp = 900 + 700 * hash01(i, 3), len = 120 + 260 * hash01(i, 4), y0 = 120 + 1080 * hash01(i, 5);
    const x = ((t * sp + hash01(i, 6) * 3000) % 2600) - 500, y = y0 + 0.12 * x;
    ctx.globalAlpha = k * (0.10 + 0.22 * hash01(i, 7)); ctx.lineWidth = 2 + 3 * hash01(i, 8); ctx.strokeStyle = '#FFFFFF';
    ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + len * 0.5, y + 8 * Math.sin(t * 6 + i), x + len, y + len * 0.12); ctx.stroke();
  }
  ctx.restore();
}
const gust = (t) => [Math.sin(t * 2.3) * 6 + Math.sin(t * 5.1) * 3, Math.sin(t * 3.7) * 3]; // camera sway in the wind
function photo(ctx, img, t, t0, o) { const [gx, gy] = gust(t); ctx.save(); ctx.translate(gx, gy); full(ctx, img, t, t0, { ...o }); ctx.restore(); }
// speedometer arc 0..120 km/saat, needle sweeps to 100
function gauge(ctx, t, x, y, r, val, max, lab) {
  ctx.save(); ctx.translate(x, y); const a0 = Math.PI * 0.8, a1 = Math.PI * 2.2;
  ctx.lineWidth = 26; ctx.lineCap = 'round'; ctx.strokeStyle = 'rgba(255,255,255,0.25)'; ctx.beginPath(); ctx.arc(0, 0, r, a0, a1); ctx.stroke();
  const f = clamp(val / max), g = ctx.createLinearGradient(-r, 0, r, 0); g.addColorStop(0, C.gold); g.addColorStop(0.6, OR); g.addColorStop(1, C.red);
  ctx.strokeStyle = g; ctx.beginPath(); ctx.arc(0, 0, r, a0, lerp(a0, a1, f)); ctx.stroke();
  for (let i = 0; i <= 6; i++) { const a = lerp(a0, a1, i / 6); ctx.lineWidth = 6; ctx.strokeStyle = C.white; ctx.beginPath(); ctx.moveTo(Math.cos(a) * (r - 40), Math.sin(a) * (r - 40)); ctx.lineTo(Math.cos(a) * (r - 62), Math.sin(a) * (r - 62)); ctx.stroke(); }
  const a = lerp(a0, a1, f) + 0.02 * Math.sin(t * 40) * (f > 0.8); ctx.rotate(a); rrect(ctx, -12, -9, r - 50, 18, 9); ctx.fillStyle = C.red; ctx.fill(); outline(ctx, 4); ctx.rotate(-a);
  ctx.beginPath(); ctx.arc(0, 0, 26, 0, TAU); ctx.fillStyle = C.chalk; ctx.fill(); outline(ctx, 5);
  if (lab) text(ctx, lab, 0, r * 0.62, font(44, 700, UI), C.white, 'center');
  ctx.restore();
}
// A: hook — SAATDA 100 KM on frame 0 over the stormy skyline + speedometer
function sHook(ctx, t, IMG) {
  photo(ctx, IMG.skyline, t, -0.3, { crop: [1410, 0, 1125, 2000], z0: 1.15, z1: 1.32, dur: 2.6, fx: 0.5, fy: 0.4, dim: 0.42 });
  wind(ctx, t, 1.2);
  const k = hit(t, 0.02, 0.08);
  ctx.save(); ctx.translate(cx, 300); ctx.scale(k, k);
  big(ctx, 'SAATDA', 0, 0, 110, C.white, 1, { sw: 0.1 });
  big(ctx, '100 KM', 0, 250, 270, C.gold, 1, { sw: 0.07 });
  ctx.restore();
  gauge(ctx, t, cx, 870, 190, 100 * E.outCubic(prog(t, 0.15, wt(2))), 120, 'km/saat');
  big(ctx, 'BAKIYA NARINCI KÜLƏK', cx, 1130, 70, C.white, 1, { sw: 0.12 });
  big(ctx, 'XƏBƏRDARLIĞI', cx, 1212, 70, OR, 1, { sw: 0.12 });
}
// B: orange warning stamp over the grey boulevard
function sWarn(ctx, t, IMG) {
  photo(ctx, IMG.boulevard, t, S.B, { z0: 1.0, z1: 1.14, dur: 1.9, fx: 0.62, fy: 0.5, dim: 0.1 }); wind(ctx, t);
  stamp(ctx, 'NARINCI', cx, 640, 150, pop(t, wt(4)), { bg: OR, fg: C.ink, sub: 'külək xəbərdarlığı', rot: -0.05 });
}
// B2: Absheron from space — where the warning applies
function sAbsh(ctx, t, IMG) {
  photo(ctx, IMG.esa_baku, t, S.B2, { z0: 1.05, z1: 1.2, dur: 1.6, fx: 0.5, fy: 0.45 });
  label(ctx, 'BAKI, ABŞERON', '+ daha 10 bölgə', pop(t, S.B2 + 0.15));
}
// C: today and tomorrow — storm clouds over Baku Bulvar (Samir Rəsulov, PD)
function sDays(ctx, t, IMG) {
  photo(ctx, IMG.bulvar_pd, t, S.C, { z0: 1.0, z1: 1.12, dur: 1.6, fx: 0.62, fy: 0.5 }); wind(ctx, t);
  stamp(ctx, '17–18 DEKABR', cx, 620, 110, pop(t, S.C + 0.12), { sub: 'bu gün və sabah', rot: 0.04 });
}
// D: 28 m/san counter over the stormy sea
function sSpeed(ctx, t, IMG) {
  photo(ctx, IMG.seafoam, t, S.D, { z0: 1.0, z1: 1.15, dur: 1.8, fx: 0.5, fy: 0.5, dim: 0.2 }); wind(ctx, t, 1.3);
  const q = pop(t, S.D + 0.1); if (q <= 0) return; const v = Math.round(28.4 * E.outCubic(prog(t, S.D + 0.05, wt(15) + 0.25)));
  ctx.save(); ctx.translate(cx, 640); ctx.scale(Math.min(1, q) * hit(t, wt(15) + 0.25, 0.15), Math.min(1, q) * hit(t, wt(15) + 0.25, 0.15)); card(ctx, 760, 420, OR);
  big(ctx, String(Math.min(28, v)), 0, 80, 250, C.gold, 1, { sw: 0.06 });
  text(ctx, 'metr / saniyə', 0, 160, font(54, 700, UI), C.white, 'center'); ctx.restore();
}
// D2: what 28 m/s means — ≈100 km/h, a forecast ("əsə bilər")
function sMeans(ctx, t, IMG) {
  photo(ctx, IMG.tree, t, S.D2, { z0: 1.05, z1: 1.2, dur: 1.6, fx: 0.55, fy: 0.5, dim: 0.15 }); wind(ctx, t, 1.4);
  stamp(ctx, '≈ 100 km/saat', cx, 640, 100, pop(t, S.D2 + 0.12), { bg: C.chalk, sub: 'proqnoz: əsə bilər', rot: -0.03 });
}
// E: "küləklər şəhəri" — the flag on Baku's flagpole
function sCity(ctx, t, IMG) {
  photo(ctx, IMG.flagpole, t, S.E, { z0: 1.0, z1: 1.14, dur: 1.5, fx: 0.5, fy: 0.25 }); wind(ctx, t);
  label(ctx, 'BAKI', '«Küləklər şəhəri»', pop(t, S.E + 0.12));
}
function sOld(ctx, t, IMG) { photo(ctx, IMG.oldcity, t, S.E2, { z0: 1.0, z1: 1.12, dur: 1.4, fx: 0.5, fy: 0.4 }); wind(ctx, t, 0.8); }
// F: twist — 28 is NOT the record
function sTwist(ctx, t, IMG) {
  photo(ctx, IMG.flame_aerial, t, S.F, { z0: 1.0, z1: 1.12, dur: 1.9, fx: 0.5, fy: 0.4, dim: 0.35 }); wind(ctx, t);
  const q = Math.min(1, pop(t, S.F + 0.08)); if (q <= 0) return;
  ctx.save(); ctx.translate(cx, 560); ctx.scale(q, q); big(ctx, '28 m/san', 0, 40, 150, C.white, 1, { sw: 0.08 });
  const p = E.outCubic(prog(t, wt(26), wt(26) + 0.25)); ctx.lineWidth = 22; ctx.lineCap = 'round'; ctx.strokeStyle = C.red;
  ctx.beginPath(); ctx.moveTo(-330, -70); ctx.lineTo(lerp(-330, 330, p), lerp(-70, 90, p)); ctx.stroke(); ctx.restore();
  stamp(ctx, 'REKORD DEYİL', cx, 820, 100, pop(t, wt(26)), { bg: C.red, fg: C.white, rot: -0.06 });
}
// G: 5 Aug 2019 — the bay
function s2019(ctx, t, IMG) {
  photo(ctx, IMG.bay, t, S.G, { z0: 1.0, z1: 1.14, dur: 2.3, fx: 0.5, fy: 0.45, dim: 0.1 }); wind(ctx, t);
  label(ctx, '5 AVQUST 2019', 'Bakı və Sumqayıt', pop(t, S.G + 0.12));
}
// G2: bars 28 vs 40
function sBars(ctx, t, IMG) {
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, C.deep); g.addColorStop(1, C.night); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); wind(ctx, t, 0.6);
  text(ctx, 'metr / saniyə', cx, 210, font(56, 700, UI), C.chalk, 'center');
  const base = 1120, top = 300, sc = (top - base) / 45;
  const bar = (x, v, p, col, lab, sub) => { const h = -sc * v * p; rrect(ctx, x - 150, base - h, 300, h, 18); ctx.fillStyle = col; ctx.fill(); outline(ctx, 6);
    if (p > 0.05) big(ctx, String(Math.round(v * p)), x, base - h - 30, 130, C.white, 1, { sw: 0.08 });
    text(ctx, lab, x, base + 70, font(58, 800, D), C.white, 'center'); text(ctx, sub, x, base + 120, font(40, 700, UI), C.chalk, 'center'); };
  bar(cx - 210, 28.4, E.outCubic(prog(t, S.G2 + 0.15, S.G2 + 0.6)), OR, '17–18 DEK', 'proqnoz');
  bar(cx + 210, 40, E.outBack ? E.outCubic(prog(t, wt(35) - 0.15, wt(35) + 0.35)) : 0, C.red, '2019', '5 avqust');
  ctx.fillStyle = C.chalk; ctx.fillRect(120, base, W - 240, 6);
}
// H: safety — stay away from trees (FHN)
function sSafe(ctx, t, IMG) {
  photo(ctx, IMG.tree2, t, S.H, { z0: 1.0, z1: 1.14, dur: 2.0, fx: 0.55, fy: 0.5, dim: 0.15 }); wind(ctx, t, 1.3);
  const q = pop(t, wt(38) + 0.1); if (q <= 0) return; const k = Math.min(1, q);
  ctx.save(); ctx.translate(cx, 470); ctx.scale(k, k); ctx.beginPath(); ctx.moveTo(0, -120); ctx.lineTo(130, 110); ctx.lineTo(-130, 110); ctx.closePath();
  ctx.fillStyle = C.gold; ctx.fill(); ctx.lineJoin = 'round'; outline(ctx, 10);
  ctx.fillStyle = C.ink; rrect(ctx, -12, -50, 24, 100, 10); ctx.fill(); ctx.beginPath(); ctx.arc(0, 80, 14, 0, TAU); ctx.fill(); ctx.restore();
  stamp(ctx, 'AĞACLARDAN UZAQ DUR', cx, 790, 76, q, { bg: C.chalk, sub: 'FHN · təcili: 112', rot: -0.03 });
}
function endBg(ctx, t, t0) {
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, C.deep); g.addColorStop(1, C.night); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ctx.save(); ctx.globalAlpha = 0.35; ctx.lineWidth = 10; ctx.strokeStyle = C.gold; ctx.setLineDash([36, 18]); ctx.lineDashOffset = -t * 80;
  for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(-50, 240 + i * 520); ctx.lineTo(W + 50, 160 + i * 520); ctx.stroke(); } ctx.restore();
}
// L: end card
function sEnd(ctx, t, IMG) {
  const t0 = S.L;
  endBg(ctx, t, t0);
  big(ctx, '@bilirdinizmi_az', cx, 610, 80, C.chalk, 1, { sw: 0.1 });
  const kQ = pop(t, t0 + 0.1);
  if (kQ > 0) { ctx.save(); ctx.translate(cx, 470); ctx.scale(kQ, kQ); big(ctx, 'Bunu bilirdin?', 0, 0, 80, C.gold, 1, { sw: 0.1 }); ctx.restore(); }
  const kB = pop(t, t0 - 0.05), kI = pop(t, t0 + 0.55);
  const pulse = (x) => 1 + 0.05 * Math.sin((t - x) * 5) * (t > x + 0.6);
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
    text(ctx, 'Bakıda yaşayan', 45, -10, font(56, 800, UI), C.ink, 'center'); text(ctx, 'dostuna göndər', 45, 56, font(56, 800, UI), C.ink, 'center'); ctx.restore(); }
}



M.film({
  fonts: [font(40, 800, D), font(40, 800, UI), font(40, 700, UI)],
  images: {"bay": "assets/bay.jpg", "boulevard": "assets/boulevard.jpg", "bulvar_pd": "assets/bulvar_pd.jpg", "esa_baku": "assets/esa_baku.jpg", "flagpole": "assets/flagpole.jpg", "flame_aerial": "assets/flame_aerial.jpg", "oldcity": "assets/oldcity.jpg", "seafoam": "assets/seafoam.jpg", "skyline": "assets/skyline.jpg", "tree": "assets/tree.jpg", "tree2": "assets/tree2.jpg"},
  hits: HITS,
  draw(ctx, u, t, IMG) {
    const seq = [[0, sHook], [S.B, sWarn], [S.B2, sAbsh], [S.C, sDays], [S.D, sSpeed], [S.D2, sMeans], [S.E, sCity], [S.E2, sOld], [S.F, sTwist], [S.G, s2019], [S.G2, sBars], [S.H, sSafe], [S.L, sEnd]];
    let j = 1; while (j < seq.length && t >= seq[j][0] + 0.2) j++;
    if (j >= seq.length) sEnd(ctx, t, IMG);
    else whip(ctx, t, seq[j][0], () => seq[j - 1][1](ctx, t, IMG), () => seq[j][1](ctx, t, IMG), 0.3);
    subtitles(ctx, t);
  },
  post(ctx, u, t) { for (let i = 0; i < 120; i++) { ctx.fillStyle = `rgba(240,230,210,${0.012 + 0.02 * hash01(i, 9)})`;
    ctx.fillRect(hash01(i, Math.floor(t * 30)) * W, hash01(i + 5, Math.floor(t * 30) + 1) * H, 2, 2); } },
});
