// "1 600 il itkin" — @bilirdinizmi_az 18:30 animated reel, Thu 3 Dec 2026 (trend), NO voice (ElevenLabs credits used up) — captions carry it.
// Greek archaeologist Kalliopi Limneos-Papakosta CLAIMS a 41x37 m building ~10 m under Shallalat Gardens, Alexandria, is Alexander the
// Great's tomb complex. No remains, not peer-reviewed. Twist: in Nizami's «İskəndərnamə» İskəndər comes to Bərdə (Queen Nüşabə).
// FULL-SCREEN photos (13, all different), ONE fixed subtitle bar (y 1252-1442), max ONE other text element at a time.
import * as M from './lib/motion.js';
const { W, H, FORMAT, E, prog, lerp, spring, SPRING, font, text, rrect, shake, hash01, clamp, TAU } = M;

const TIMING = {"dur": 27.5, "chunks": [{"t0": 0.0, "text": "1 600 il itkin qalan məzar", "keys": ["1 600", "itkin"], "t1": 2.3}, {"t0": 2.3, "text": "parkın altında ola bilər.", "keys": ["parkın", "altında"], "t1": 4.3}, {"t0": 4.3, "text": "Yunan arxeoloq deyir ki,", "keys": ["arxeoloq"], "t1": 6.1}, {"t0": 6.1, "text": "bu, Makedoniyalı İskəndərin məzarıdır.", "keys": ["Makedoniyalı", "İskəndərin"], "t1": 8.7}, {"t0": 8.7, "text": "Misirin İsgəndəriyyə şəhərində,", "keys": ["İsgəndəriyyə"], "t1": 10.6}, {"t0": 10.6, "text": "10 metr dərinlikdə", "keys": ["10", "metr"], "t1": 12.2}, {"t0": 12.2, "text": "nəhəng bina tapılıb.", "keys": ["bina"], "t1": 14.0}, {"t0": 14.0, "text": "Amma insan qalığı tapılmayıb,", "keys": ["tapılmayıb,"], "t1": 16.0}, {"t0": 16.0, "text": "sübut hələ yoxdur.", "keys": ["sübut", "yoxdur."], "t1": 17.6}, {"t0": 17.6, "text": "Maraqlısı budur:", "keys": ["Maraqlısı"], "t1": 19.0}, {"t0": 19.0, "text": "Nizami «İskəndərnamə»də", "keys": ["Nizami", "«İskəndərnamə»də"], "t1": 20.9}, {"t0": 20.9, "text": "İskəndəri Bərdəyə gətirib.", "keys": ["Bərdəyə"], "t1": 23.0}, {"t0": 23.0, "text": "Bəyən və izlə —", "keys": ["Bəyən", "izlə"], "t1": 24.6}, {"t0": 24.6, "text": "hər gün bilmədiyin bir fakt!", "keys": ["fakt!"], "t1": 27.5}]};
const CROPS = {"hook": {"fx": 0.55, "fy": 0.1}, "park": {"fx": 0.62}, "fall": {"fx": 0.62}, "bust": {"fx": 0.5, "fy": 0.12}, "horse": {"fx": 0.5, "fy": 0.2}, "city": {"fx": 0.5}, "depth": {"fx": 0.5}, "mosaic": {"fx": 0.5}, "night": {"fx": 0.35}, "nizami": {"fx": 0.5, "fy": 0.2}, "book": {"crop": [540, 40, 620, 820], "small": true, "cy": 760, "z0": 1.0, "z1": 1.06}, "barda": {"fx": 0.5, "fy": 0.15}, "end": {"fx": 0.5}};
const C = {
  night: '#04121C', deep: '#0B2436', chalk: '#F4EEE2', white: '#FFFFFF', ink: '#061018', gold: '#FFC629', red: '#FF4D3D',
  sea: '#2FB8D6', paper: '#F3EBDA', rock: '#3A4A55', blue: '#1F5FBF',
};
const D = 'Display', UI = 'UI';
const s = FORMAT.safe, cx = s.x + s.w / 2;
const sp = (t, t0, cfg = SPRING.snappy) => (t < t0 ? 0 : spring(t - t0, cfg));
const pop = (t, t0) => Math.min(1.08, sp(t, t0, SPRING.bouncy));
const CH = TIMING.chunks;
const C0 = (i) => CH[i].t0;
const B = (t) => t / 0.5;
const WH = (t, from, to) => [B(t), 'whip', 'whoosh', { len: 0.3, from, to }];
const NB = ' ';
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
  if (k <= 0) return; const q = Math.min(1, k), sc = lerp(1.8, 1, q) * (k > 1 ? k : 1);
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(sc, sc);
  ctx.font = font(size, 800, D); let w = ctx.measureText(label).width + size * 1.1;
  if (sub) { ctx.font = font(Math.max(40, size * 0.38), 700, UI); w = Math.max(w, ctx.measureText(sub).width + size * 0.8); }
  const sz2 = Math.max(40, size * 0.38), h = size * 1.5 + (sub ? sz2 * 1.5 : 0), y0 = -h / 2;
  rrect(ctx, -w / 2, y0, w, h, size * 0.22); ctx.fillStyle = bg; ctx.fill(); outline(ctx, 7, edge);
  text(ctx, label, 0, y0 + size * 1.08, font(size, 800, D), fg, 'center');
  if (sub) text(ctx, sub, 0, y0 + size * 1.2 + sz2 * 1.15, font(sz2, 700, UI), fg === C.white ? C.white : C.rock, 'center');
  ctx.restore();
}
function whip(ctx, t, t0, a, b, dur = 0.3) {
  const p = E.inOutCubic(prog(t, t0 - dur * 0.55, t0 + dur * 0.45));
  if (p <= 0) return a(); if (p >= 1) return b();
  ctx.save(); ctx.translate(-p * W, 0); a(); ctx.restore(); ctx.save(); ctx.translate((1 - p) * W, 0); b(); ctx.restore();
}
function envelope(ctx, x, y, w) {
  const h = w * 0.68; ctx.save(); ctx.translate(x, y);
  rrect(ctx, -w / 2, -h / 2, w, h, 6); ctx.fillStyle = C.chalk; ctx.fill(); outline(ctx, 4);
  ctx.beginPath(); ctx.moveTo(-w / 2 + 3, -h / 2 + 3); ctx.lineTo(0, h * 0.08); ctx.lineTo(w / 2 - 3, -h / 2 + 3); outline(ctx, 4); ctx.restore();
}

// FULL-BLEED photo: fills 1080x1920, log Ken-Burns zoom, punch-in on its cut. Small photos: blurred copy behind + sharp on top.
function full(ctx, img, t, t0, { crop = null, z0 = 1.0, z1 = 1.12, dur = 3, fx = 0.5, fy = 0.5, panX = 0, dim = 0, grad = 1, small = false, cy = 680, bright = 0.45 } = {}) {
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
    ctx.drawImage(img, sx, sy, sw, sh, ox, oy, dw, dh);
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
  const w = Math.max(ctx.measureText(name).width, sub ? (ctx.font = font(48, 700, UI), ctx.measureText(sub).width) : 0) + 90;
  rrect(ctx, -w / 2, -118, w, sub ? 196 : 140, 26); ctx.fillStyle = 'rgba(3,10,16,0.74)'; ctx.fill();
  ctx.fillStyle = C.gold; ctx.fillRect(-w / 2 + 30, -118, (w - 60) * q, 8);
  big(ctx, name, 0, -20, ns, C.white, 1, { sw: 0.08 });
  if (sub) big(ctx, sub, 0, 48, 48, C.gold, 1, { fam: UI, wt: 700, sw: 0.12 });
  ctx.restore();
}

// ---------------------------------------------------------------- SUBTITLE BAR (fixed, lower third, phrases)
function subtitles(ctx, t) {
  const y0 = BAR0, y1 = BAR1;
  ctx.save(); rrect(ctx, 36, y0, W - 72, y1 - y0, 26); ctx.fillStyle = 'rgba(3,10,16,0.86)'; ctx.fill();
  ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(255,198,41,0.55)'; ctx.stroke(); ctx.restore();
  const ch = CH.find((c) => t >= c.t0 && t < c.t1) || (t >= CH[CH.length - 1].t1 ? CH[CH.length - 1] : null); if (!ch) return;
  const a = ch.t0 <= 0 ? 1 : clamp((t - ch.t0) / 0.08);
  const words = ch.text.split(' '); const maxW = W - 72 - 80;
  let size = 76, lines;
  for (;;) {
    ctx.font = font(size, 800, D); const sw = ctx.measureText(' ').width; lines = [[]]; let lw = 0;
    for (const w of words) { const ww = ctx.measureText(w).width;
      if (lines[lines.length - 1].length && lw + sw + ww > maxW) { lines.push([]); lw = 0; }
      lw += (lines[lines.length - 1].length ? sw : 0) + ww; lines[lines.length - 1].push(w); }
    if (lines.length <= 2 || size < 50) break; size -= 4;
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
const P = (k, o = {}) => ({ ...o, ...(CROPS[k] || {}) });
const CUT = (t, l) => [B(t - 0.02), l, 'click'];
const S = { A: 0, B: C0(2), C: C0(4), D: C0(7), E: C0(9), G: C0(12) };
const T = { park: C0(1), bust: C0(3), horse: C0(3) + 1.35, depth: C0(5), bld: C0(6), night: C0(8), book: C0(10), barda: C0(11) };
const HITS = [
  [B(0.02), 'hook', 'thud'], [B(0.75), 'İTKİN', 'impact'],
  CUT(T.park, 'park'), [B(T.park + 0.12), 'PARKIN ALTINDA?', 'thud'],
  WH(S.B, 600, 2200), [B(S.B + 0.15), 'name', 'whoosh', { len: 0.3, from: 1600, to: 500 }],
  CUT(T.bust, 'bust'), [B(T.bust + 0.12), 'İSKƏNDƏR', 'thud'], CUT(T.horse, 'horse'), [B(T.horse + 0.15), 'İDDİA', 'impact'],
  WH(S.C, 2200, 600), [B(S.C + 0.12), 'city', 'whoosh', { len: 0.3, from: 1400, to: 500 }],
  CUT(T.depth, 'depth'), [B(T.depth + 0.15), 'counter', 'tick', { n: 10, len: 1.2 }], [B(T.bld + 0.05), 'bina', 'thud'], [B(T.bld + 0.7), '41x37', 'click'],
  WH(S.D, 600, 2200), [B(S.D + 0.15), 'QALIQ YOX', 'impact'], CUT(T.night, 'night'), [B(T.night + 0.12), 'SÜBUT YOX', 'thud'],
  WH(S.E, 2200, 600), [B(S.E + 0.15), 'NİZAMİ', 'whoosh', { len: 0.3, from: 1600, to: 500 }], CUT(T.book, 'book'), [B(T.book + 0.12), 'kitab', 'thud'],
  CUT(T.barda, 'barda'), [B(T.barda + 0.12), 'BƏRDƏ', 'impact'],
  WH(S.G, 2200, 600), [B(S.G + 0.05), 'BƏYƏN', 'click'], [B(S.G + 0.6), 'İZLƏ', 'thud'], [B(S.G + 1.4), 'send line', 'tick'],
];

// A: hook — 1 600 years lost; Alexander named on frame 0 (card under his face on the mosaic) → the park
function sHook(ctx, t, IMG) {
  if (t < T.park) {
    full(ctx, IMG.hook, t, -0.2, P('hook', { z0: 1.0, z1: 1.1, dur: 2.6 }));
    const kH = t < 0.22 ? lerp(1.03, 1, E.outBack(prog(t, 0, 0.22))) : 1;
    ctx.save(); shake(ctx, B(t), B(0.75), 12, 3, 0.2); ctx.translate(cx, 1010); ctx.scale(kH, kH);
    rrect(ctx, -460, -200, 920, 400, 36); ctx.fillStyle = C.gold; ctx.fill(); outline(ctx, 8);
    text(ctx, `1${NB}600${NB}İL`, 0, -70, font(130, 800, D), C.ink, 'center');
    const sc = 1 + 0.16 * Math.exp(-Math.max(0, t - 0.75) * 7) * (t > 0.75);
    ctx.save(); ctx.translate(0, 55); ctx.scale(sc, sc); text(ctx, 'İTKİN MƏZAR', 0, 0, font(104, 800, D), C.red, 'center'); ctx.restore();
    text(ctx, 'MAKEDONİYALI İSKƏNDƏR', 0, 150, font(56, 800, D), C.ink, 'center');
    ctx.restore();
  } else {
    full(ctx, IMG.park, t, T.park, P('park', { z0: 1.0, z1: 1.12, dur: 2.2 }));
    stamp(ctx, 'PARKIN ALTINDA?', cx, 520, 90, pop(t, T.park + 0.08), { rot: -0.04, sub: 'Şallalat parkı, İsgəndəriyyə' });
  }
}

// B: the archaeologist's claim → Alexander (bust, mosaic) → "İDDİA" stamp
function sClaim(ctx, t, IMG) {
  if (t < T.bust) { full(ctx, IMG.fall, t, S.B, P('fall', { z0: 1.0, z1: 1.12, dur: 2 }));
    label(ctx, 'KALLİOPİ LİMNEOS-PAPAKOSTA', 'yunan arxeoloq · 2007-dən qazır', pop(t, S.B + 0.12)); }
  else if (t < T.horse) { full(ctx, IMG.bust, t, T.bust, P('bust', { z0: 1.0, z1: 1.1, dur: 1.5 }));
    label(ctx, 'MAKEDONİYALI İSKƏNDƏR', 'e.ə. 356–323', pop(t, T.bust + 0.08)); }
  else { full(ctx, IMG.horse, t, T.horse, P('horse', { z0: 1.0, z1: 1.12, dur: 1.4 }));
    const kS = pop(t, T.horse + 0.12);
    if (kS > 0) { ctx.save(); shake(ctx, B(t), B(T.horse + 0.15), 8, 3, 0.2); stamp(ctx, 'İDDİA', cx, 1050, 120, kS, { bg: C.red, fg: C.white, rot: -0.05, sub: 'hələ yoxlanılmayıb' }); ctx.restore(); } }
}

// C: Alexandria → depth cross-section: 0 → 10 m, then the 41 × 37 m building
function sDepth(ctx, t, IMG) {
  if (t < T.depth) { full(ctx, IMG.city, t, S.C, P('city', { z0: 1.0, z1: 1.12, dur: 2 }));
    label(ctx, 'İSGƏNDƏRİYYƏ', 'Misir', pop(t, S.C + 0.1)); return; }
  full(ctx, IMG.depth, t, T.depth, P('depth', { z0: 1.0, z1: 1.08, dur: 3.4, dim: 0.35 }));
  const k = Math.min(1, sp(t, T.depth)); if (k <= 0) return;
  const top = 330, bot = 1180, gx = 90, gw = W - 180;
  ctx.save(); ctx.globalAlpha = k;
  // soil block
  const g = ctx.createLinearGradient(0, top, 0, bot); g.addColorStop(0, 'rgba(120,86,52,0.92)'); g.addColorStop(1, 'rgba(46,30,18,0.96)');
  ctx.fillStyle = g; rrect(ctx, gx, top, gw, bot - top, 22); ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = C.ink; ctx.stroke();
  // grass line + trees on top
  ctx.fillStyle = '#3E8E3A'; ctx.fillRect(gx, top, gw, 22);
  for (let i = 0; i < 5; i++) { const x = gx + 120 + i * 190; ctx.fillStyle = '#2F6B2C'; ctx.beginPath(); ctx.arc(x, top - 46, 42, 0, TAU); ctx.fill(); ctx.fillStyle = '#4A3424'; ctx.fillRect(x - 6, top - 10, 12, 12); }
  text(ctx, 'PARK', gx + gw - 30, top - 20, font(40, 800, UI), C.white, 'right');
  // depth ruler + falling marker
  const q = E.inOutCubic(prog(t, T.depth + 0.15, T.depth + 1.35)), ytop = top + 22, y10 = 980, ym = lerp(ytop, y10, q);
  ctx.strokeStyle = C.white; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(gx + 70, ytop); ctx.lineTo(gx + 70, y10); ctx.stroke();
  for (let i = 0; i <= 10; i++) { const y = lerp(ytop, y10, i / 10); ctx.beginPath(); ctx.moveTo(gx + 70, y); ctx.lineTo(gx + (i % 5 ? 92 : 108), y); ctx.stroke(); }
  ctx.fillStyle = C.gold; ctx.beginPath(); ctx.moveTo(gx + 36, ym - 18); ctx.lineTo(gx + 64, ym); ctx.lineTo(gx + 36, ym + 18); ctx.closePath(); ctx.fill();
  const m = Math.round(10 * q);
  text(ctx, `${m}${NB}m`, cx + 40, 640 - (t >= T.bld ? 0 : 0), font(t >= T.bld ? 0.01 : 170, 800, D), C.gold, 'center');
  // building outline draws itself at 10 m
  if (t >= T.bld) {
    const p = E.outCubic(prog(t, T.bld, T.bld + 0.7)), bx = 300, by = 760, bw = 560, bh = 220;
    ctx.save(); ctx.strokeStyle = C.gold; ctx.lineWidth = 12; ctx.lineJoin = 'round';
    const per = 2 * (bw + bh), L = per * p; ctx.setLineDash([L, per]); ctx.strokeRect(bx, by, bw, bh); ctx.restore();
    ctx.fillStyle = `rgba(255,198,41,${0.22 * p})`; ctx.fillRect(bx, by, bw, bh);
    text(ctx, `10${NB}m`, gx + 130, y10 + 70, font(56, 800, D), C.gold, 'left');
    const kD = pop(t, T.bld + 0.7);
    if (kD > 0) { ctx.save(); ctx.translate(bx + bw / 2, by - 70); ctx.scale(kD, kD); text(ctx, `41${NB}×${NB}37${NB}m`, 0, 0, font(96, 800, D), C.white, 'center'); ctx.restore(); }
  }
  ctx.restore();
}

// D: the catch — no remains, no proof
function sCatch(ctx, t, IMG) {
  if (t < T.night) { full(ctx, IMG.mosaic, t, S.D, P('mosaic', { z0: 1.0, z1: 1.12, dur: 2.1, dim: 0.25 }));
    const kS = pop(t, S.D + 0.12);
    if (kS > 0) { ctx.save(); shake(ctx, B(t), B(S.D + 0.15), 8, 3, 0.2); stamp(ctx, 'QALIQ YOXDUR', cx, 600, 112, kS, { bg: C.red, fg: C.white, rot: -0.04 }); ctx.restore(); } }
  else { full(ctx, IMG.night, t, T.night, P('night', { z0: 1.0, z1: 1.12, dur: 1.8 }));
    stamp(ctx, 'SÜBUT YOXDUR', cx, 560, 108, pop(t, T.night + 0.1), { rot: 0.04, sub: 'Misir komissiya yaradıb' }); }
}

// E: twist — Nizami's «İskəndərnamə» brings İskəndər to Bərdə
function sTwist(ctx, t, IMG) {
  if (t < T.book) { full(ctx, IMG.nizami, t, S.E, P('nizami', { z0: 1.0, z1: 1.12, dur: 1.6 }));
    label(ctx, 'NİZAMİ GƏNCƏVİ', 'XII əsr şairi', pop(t, S.E + 0.12)); }
  else if (t < T.barda) { full(ctx, IMG.book, t, T.book, P('book', { dur: 2 }));
    label(ctx, '«İSKƏNDƏRNAMƏ»', 'İskəndər və Nüşabə · miniatür', pop(t, T.book + 0.08)); }
  else { full(ctx, IMG.barda, t, T.barda, P('barda', { z0: 1.0, z1: 1.14, dur: 2.3 }));
    label(ctx, 'BƏRDƏ, AZƏRBAYCAN', 'Nüşabənin şəhəri', pop(t, T.barda + 0.1)); }
}

// G: end card
function sEnd(ctx, t, IMG) {
  const t0 = S.G;
  full(ctx, IMG.end, t, t0, P('end', { z0: 1.0, z1: 1.1, dur: 5, dim: 0.55 }));
  big(ctx, '@bilirdinizmi_az', cx, 760, 80, C.chalk, 1, { sw: 0.1 });
  const kB = pop(t, t0 - 0.05), kI = pop(t, t0 + 0.55);
  const pulse = (x) => 1 + 0.05 * Math.sin((t - x) * 5) * (t > x + 0.6);
  if (kB > 0) { ctx.save(); ctx.translate(cx - 215, 915); ctx.scale(kB * pulse(t0), kB * pulse(t0)); ctx.rotate(-0.05);
    rrect(ctx, -195, -75, 390, 150, 40); ctx.fillStyle = C.chalk; ctx.fill(); outline(ctx, 6);
    ctx.save(); ctx.translate(-110, 4); ctx.beginPath(); ctx.moveTo(0, 30); ctx.bezierCurveTo(-60, -10, -40, -60, 0, -32); ctx.bezierCurveTo(40, -60, 60, -10, 0, 30);
    ctx.fillStyle = '#E8384F'; ctx.fill(); ctx.restore();
    text(ctx, 'BƏYƏN', 40, 24, font(64, 800, D), C.ink, 'center'); ctx.restore(); }
  if (kI > 0) { ctx.save(); ctx.translate(cx + 215, 915); ctx.scale(kI * pulse(t0 + 0.9), kI * pulse(t0 + 0.9)); ctx.rotate(0.05);
    rrect(ctx, -195, -75, 390, 150, 40); ctx.fillStyle = C.gold; ctx.fill(); outline(ctx, 6);
    ctx.save(); ctx.translate(-115, 4); ctx.lineWidth = 12; ctx.strokeStyle = C.ink; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(-26, 0); ctx.lineTo(26, 0); ctx.moveTo(0, -26); ctx.lineTo(0, 26); ctx.stroke(); ctx.restore();
    text(ctx, 'İZLƏ', 40, 24, font(64, 800, D), C.ink, 'center'); ctx.restore(); }
  const kS = pop(t, t0 + 1.35);
  if (kS > 0) { ctx.save(); ctx.translate(cx, 1100); ctx.scale(kS, kS);
    rrect(ctx, -440, -72, 880, 144, 34); ctx.fillStyle = C.paper; ctx.fill(); outline(ctx, 5);
    const wig = 0.18 * Math.sin((t - t0) * 8) * (t > t0 + 2 ? Math.exp(-((t - t0 - 2) % 1.6) * 3) : 0);
    ctx.save(); ctx.translate(-355, 0); ctx.rotate(wig); envelope(ctx, 0, 0, 90); ctx.restore();
    text(ctx, 'Bərdəli dostuna', 45, -10, font(52, 800, UI), C.ink, 'center'); text(ctx, 'göndər', 45, 50, font(52, 800, UI), C.ink, 'center'); ctx.restore(); }
}

M.film({
  fonts: [font(40, 800, D), font(40, 800, UI), font(40, 700, UI)],
  images: {"hook": "assets/hook.jpg", "park": "assets/park.jpg", "fall": "assets/fall.jpg", "bust": "assets/bust.jpg", "horse": "assets/horse.jpg", "city": "assets/city.jpg", "depth": "assets/depth.jpg", "mosaic": "assets/mosaic.jpg", "night": "assets/night.jpg", "nizami": "assets/nizami.jpg", "book": "assets/book.jpg", "barda": "assets/barda.jpg", "end": "assets/end.jpg"},
  hits: HITS,
  draw(ctx, u, t, IMG) {
    const seq = [[0, sHook], [S.B, sClaim], [S.C, sDepth], [S.D, sCatch], [S.E, sTwist], [S.G, sEnd]];
    let j = 1; while (j < seq.length && t >= seq[j][0] + 0.2) j++;
    if (j >= seq.length) sEnd(ctx, t, IMG);
    else whip(ctx, t, seq[j][0], () => seq[j - 1][1](ctx, t, IMG), () => seq[j][1](ctx, t, IMG), 0.3);
    subtitles(ctx, t);
  },
  post(ctx, u, t) { for (let i = 0; i < 120; i++) { ctx.fillStyle = `rgba(240,230,210,${0.012 + 0.02 * hash01(i, 9)})`;
    ctx.fillRect(hash01(i, Math.floor(t * 30)) * W, hash01(i + 5, Math.floor(t * 30) + 1) * H, 2, 2); } },
});
