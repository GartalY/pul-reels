// "826 851 ilmə" — @bilirdinizmi_az 18:30 animated reel, Fri 4 Dec 2026 (trend), NO voice (ElevenLabs credits used up) — subtitle bar carries it.
// The portrait carpet President Ilham Aliyev gave Donald Trump on 1 Dec (White House) was woven at Azerkhalcha's Guba workshop:
// 826 851 knots, 48% silk, 4 weavers (one only on the face), 5 Jun–15 Sep; design based on the Karabakh «Əjdahalı» carpet;
// CNN first wrote 'Persian-style rug', then corrected it. FULL-SCREEN photos (12, all different), ONE fixed subtitle bar, one decoration at a time.
import * as M from './lib/motion.js';
const { W, H, FORMAT, E, prog, lerp, spring, SPRING, font, text, rrect, shake, hash01, clamp, TAU } = M;

const TIMING = {"dur": 27.6, "chunks": [{"t0": 0, "text": "826 851 ilmə!", "keys": ["826 851"], "t1": 1.9}, {"t0": 1.9, "text": "Trampa hədiyyə olunan xalça", "keys": ["Trampa", "xalça"], "t1": 4.1}, {"t0": 4.1, "text": "Qubada toxunub.", "keys": ["Qubada"], "t1": 5.8}, {"t0": 5.8, "text": "4 usta 3 aydan çox işləyib.", "keys": ["4", "3"], "t1": 8.2}, {"t0": 8.2, "text": "Onlardan biri", "keys": ["biri"], "t1": 9.5}, {"t0": 9.5, "text": "yalnız Trampın üzünü toxuyub.", "keys": ["yalnız", "üzünü"], "t1": 11.7}, {"t0": 11.7, "text": "İplərin 48 faizi ipəkdir.", "keys": ["48", "ipəkdir."], "t1": 13.9}, {"t0": 13.9, "text": "Naxışı Qarabağın", "keys": ["Qarabağın"], "t1": 15.4}, {"t0": 15.4, "text": "«Əjdahalı» xalçasına əsaslanır.", "keys": ["«Əjdahalı»"], "t1": 17.5}, {"t0": 17.5, "text": "CNN əvvəl onu", "keys": ["CNN"], "t1": 18.9}, {"t0": 18.9, "text": "«fars üslublu xalça» adlandırdı.", "keys": ["«fars", "üslublu"], "t1": 21.2}, {"t0": 21.2, "text": "Sonra xəbərə düzəliş etdi.", "keys": ["düzəliş"], "t1": 23.3}, {"t0": 23.3, "text": "Bəyən və izlə —", "keys": ["Bəyən", "izlə"], "t1": 25.0}, {"t0": 25.0, "text": "hər gün bilmədiyin bir fakt!", "keys": ["fakt!"], "t1": 27.6}]};
const CROPS = {"hook": {"small": true, "cy": 830, "z0": 1.0, "z1": 1.08}, "duo": {"fx": 0.5}, "quba": {"fx": 0.33}, "loom": {"fx": 0.5}, "loom2": {"fx": 0.5}, "face": {"crop": [250, 620, 720, 310], "small": true, "cy": 780, "z0": 1.2, "z1": 1.32}, "silk": {"fx": 0.5}, "ajd": {"fx": 0.5, "fy": 0.4}, "wh": {"fx": 0.5}, "trump": {"fx": 0.5, "fy": 0.1}, "museum": {"fx": 0.5}, "end": {"fx": 0.45}}
;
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
const S = { A: 0, B: C0(1), C: C0(3), D: C0(6), E: C0(7), F: C0(9), G: C0(12) };
const T = { quba: C0(2), loom2: C0(3) + 1.3, face: C0(4), cnn2: C0(10), fix: C0(11) };
const KNOTS = 826851;
const HITS = [
  [B(0.02), 'hook', 'thud'], [B(0.9), 'İLMƏ', 'impact'],
  WH(S.B, 600, 2200), [B(S.B + 0.15), 'names', 'whoosh', { len: 0.3, from: 1600, to: 500 }],
  CUT(T.quba, 'quba'), [B(T.quba + 0.12), 'QUBA', 'thud'],
  WH(S.C, 2200, 600), [B(S.C + 0.15), '4 USTA', 'impact'], [B(S.C + 0.4), 'days', 'tick', { n: 10, len: 1.4 }], CUT(T.loom2, 'loom2'),
  WH(T.face, 600, 2200), [B(T.face + 1.35), 'YALNIZ ÜZ', 'thud'],
  WH(S.D, 600, 2200), [B(S.D + 0.2), '48%', 'tick', { n: 8, len: 1.0 }], [B(S.D + 1.3), '48 hit', 'impact'],
  WH(S.E, 2200, 600), [B(S.E + 0.15), 'ƏJDAHALI', 'whoosh', { len: 0.3, from: 1600, to: 500 }],
  WH(S.F, 600, 2200), [B(S.F + 0.12), 'CNN', 'thud'], CUT(T.cnn2, 'cnn2'), [B(T.cnn2 + 0.15), 'FARS ✗', 'impact'],
  CUT(T.fix, 'fix'), [B(T.fix + 0.12), 'DÜZƏLİŞ', 'thud'],
  WH(S.G, 2200, 600), [B(S.G + 0.05), 'BƏYƏN', 'click'], [B(S.G + 0.6), 'İZLƏ', 'thud'], [B(S.G + 1.4), 'send line', 'tick'],
];
const fmt = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, NB);

// A: hook — 826 851 knots counting up on frame 0 (final number from frame 0 in small digits under it), the carpet named
function sHook(ctx, t, IMG) {
  full(ctx, IMG.hook, t, -0.2, P('hook', { z0: 1.0, z1: 1.08, dur: 2.2 }));
  const kH = t < 0.22 ? lerp(1.04, 1, E.outBack(prog(t, 0, 0.22))) : 1;
  ctx.save(); shake(ctx, B(t), B(0.9), 12, 3, 0.2); ctx.translate(cx, 250); ctx.scale(kH, kH);
  rrect(ctx, -470, -175, 940, 350, 36); ctx.fillStyle = C.gold; ctx.fill(); outline(ctx, 8);
  const sc = 1 + 0.12 * Math.exp(-Math.max(0, t - 0.9) * 7) * (t > 0.9);
  ctx.save(); ctx.translate(0, -40); ctx.scale(sc, sc); text(ctx, fmt(KNOTS) + NB + 'İLMƏ', 0, 0, font(124, 800, D), C.ink, 'center'); ctx.restore();
  text(ctx, 'TRAMPIN PORTRETİ', 0, 62, font(66, 800, D), C.red, 'center');
  text(ctx, 'QUBADA TOXUNUB', 0, 135, font(52, 800, D), C.ink, 'center');
  ctx.restore();
}

// B: Aliyev + Trump (names) → Quba
function sWho(ctx, t, IMG) {
  if (t < T.quba) { full(ctx, IMG.duo, t, S.B, P('duo', { z0: 1.0, z1: 1.12, dur: 2.2 }));
    label(ctx, 'İLHAM ƏLİYEV · DONALD TRAMP', 'Ağ Ev, 1 dekabr 2026', pop(t, S.B + 0.12)); }
  else { full(ctx, IMG.quba, t, T.quba, P('quba', { z0: 1.0, z1: 1.14, dur: 1.8 }));
    stamp(ctx, 'QUBA', cx, 560, 130, pop(t, T.quba + 0.08), { rot: -0.04, sub: '«Azərxalça» emalatxanası' }); }
}

// C: 4 weavers, 5 Jun → 15 Sep: day counter 0 → 102
function sWork(ctx, t, IMG) {
  if (t < T.loom2) full(ctx, IMG.loom, t, S.C, P('loom', { z0: 1.0, z1: 1.12, dur: 1.5 }));
  else full(ctx, IMG.loom2, t, T.loom2, P('loom2', { z0: 1.0, z1: 1.12, dur: 1.3 }));
  const k = pop(t, S.C + 0.1); if (k <= 0) return;
  const q = E.inOutCubic(prog(t, S.C + 0.4, S.C + 1.8)), d = Math.round(102 * q);
  ctx.save(); ctx.translate(cx, 520); ctx.scale(Math.min(1, k), Math.min(1, k));
  rrect(ctx, -440, -230, 880, 460, 36); ctx.fillStyle = 'rgba(3,10,16,0.82)'; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = C.gold; ctx.stroke();
  text(ctx, '4 USTA', 0, -110, font(120, 800, D), C.gold, 'center');
  const x0 = -360, x1 = 360, y = 20; ctx.strokeStyle = 'rgba(255,255,255,0.35)'; ctx.lineWidth = 14; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(x1, y); ctx.stroke(); ctx.strokeStyle = C.gold; ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(lerp(x0, x1, q) + 0.01, y); ctx.stroke();
  text(ctx, '5 iyun', x0, 90, font(46, 700, UI), C.white, 'left'); text(ctx, '15 sentyabr', x1, 90, font(46, 700, UI), C.white, 'right');
  text(ctx, `${d} gün`, 0, 185, font(72, 800, D), C.white, 'center');
  ctx.restore();
}

// D: "one of them only the face" — close-up of the portrait, YALNIZ ÜZ stamp
function sFace(ctx, t, IMG) {
  full(ctx, IMG.face, t, T.face, P('face', { dur: 3.5 }));
  const kS = pop(t, T.face + 1.3);
  if (kS > 0) { ctx.save(); shake(ctx, B(t), B(T.face + 1.35), 8, 3, 0.2); stamp(ctx, 'YALNIZ ÜZ', cx, 330, 120, kS, { bg: C.red, fg: C.white, rot: -0.05, sub: '1 usta' }); ctx.restore(); }
}

// E: silk 48 % — ring fills to 48
function sSilk(ctx, t, IMG) {
  full(ctx, IMG.silk, t, S.D, P('silk', { z0: 1.0, z1: 1.12, dur: 2.2, dim: 0.25 }));
  const k = Math.min(1, sp(t, S.D + 0.1)); if (k <= 0) return;
  const q = E.outCubic(prog(t, S.D + 0.2, S.D + 1.3)), v = Math.round(48 * q), R = 230;
  ctx.save(); ctx.translate(cx, 600); ctx.scale(k, k);
  ctx.beginPath(); ctx.arc(0, 0, R + 40, 0, TAU); ctx.fillStyle = 'rgba(3,10,16,0.8)'; ctx.fill();
  ctx.lineWidth = 50; ctx.strokeStyle = 'rgba(255,255,255,0.22)'; ctx.beginPath(); ctx.arc(0, 0, R, 0, TAU); ctx.stroke();
  ctx.strokeStyle = C.gold; ctx.lineCap = 'butt'; ctx.beginPath(); ctx.arc(0, 0, R, -TAU / 4, -TAU / 4 + TAU * 0.48 * q); ctx.stroke();
  const sc = 1 + 0.15 * Math.exp(-Math.max(0, t - S.D - 1.3) * 7) * (t > S.D + 1.3);
  ctx.save(); ctx.scale(sc, sc); text(ctx, `${v}%`, 0, 30, font(150, 800, D), C.white, 'center'); ctx.restore();
  text(ctx, 'İPƏK', 0, 120, font(60, 800, D), C.gold, 'center');
  ctx.restore();
}

// F: design — Karabakh «Əjdahalı» carpet
function sDesign(ctx, t, IMG) {
  full(ctx, IMG.ajd, t, S.E, P('ajd', { z0: 1.0, z1: 1.16, dur: 3.6 }));
  label(ctx, '«ƏJDAHALI» XALÇASI', 'Qarabağ məktəbi', pop(t, S.E + 0.12));
}

// G: CNN «fars üslublu» ✗ → correction
function sCnn(ctx, t, IMG) {
  if (t < T.cnn2) { full(ctx, IMG.wh, t, S.F, P('wh', { z0: 1.0, z1: 1.12, dur: 1.6 }));
    stamp(ctx, 'CNN', cx, 560, 140, pop(t, S.F + 0.08), { bg: C.white, fg: C.ink, rot: 0.03, sub: 'Amerika telekanalı' }); }
  else if (t < T.fix) { full(ctx, IMG.trump, t, T.cnn2, P('trump', { z0: 1.0, z1: 1.12, dur: 2.3 }));
    const kS = pop(t, T.cnn2 + 0.12);
    if (kS > 0) { ctx.save(); shake(ctx, B(t), B(T.cnn2 + 0.15), 8, 3, 0.2); stamp(ctx, '«FARS ÜSLUBLU»', cx, 520, 96, kS, { bg: C.red, fg: C.white, rot: -0.04, sub: 'səhv' }); ctx.restore();
      const p = E.outCubic(prog(t, T.cnn2 + 0.5, T.cnn2 + 0.8)); if (p > 0) { ctx.save(); ctx.translate(cx, 520); ctx.strokeStyle = C.white; ctx.lineWidth = 16; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(-400, -20); ctx.lineTo(lerp(-400, 400, p), -20 + 0.0); ctx.stroke(); ctx.restore(); } } }
  else { full(ctx, IMG.museum, t, T.fix, P('museum', { z0: 1.0, z1: 1.12, dur: 2.1 }));
    stamp(ctx, 'DÜZƏLİŞ', cx, 540, 120, pop(t, T.fix + 0.1), { rot: 0.04, sub: 'indi: «böyük xalça»' }); }
}

// H: end card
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
    text(ctx, 'Qubalı dostuna', 45, -10, font(52, 800, UI), C.ink, 'center'); text(ctx, 'göndər', 45, 50, font(52, 800, UI), C.ink, 'center'); ctx.restore(); }
}

M.film({
  fonts: [font(40, 800, D), font(40, 800, UI), font(40, 700, UI)],
  images: {"hook": "assets/hook.jpg", "duo": "assets/duo.jpg", "quba": "assets/quba.jpg", "loom": "assets/loom.jpg", "loom2": "assets/loom2.jpg", "face": "assets/face.jpg", "silk": "assets/silk.jpg", "ajd": "assets/ajd.jpg", "wh": "assets/wh.jpg", "trump": "assets/trump.jpg", "museum": "assets/museum.jpg", "end": "assets/end.jpg"},
  hits: HITS,
  draw(ctx, u, t, IMG) {
    const seq = [[0, sHook], [S.B, sWho], [S.C, sWork], [T.face, sFace], [S.D, sSilk], [S.E, sDesign], [S.F, sCnn], [S.G, sEnd]];
    let j = 1; while (j < seq.length && t >= seq[j][0] + 0.2) j++;
    if (j >= seq.length) sEnd(ctx, t, IMG);
    else whip(ctx, t, seq[j][0], () => seq[j - 1][1](ctx, t, IMG), () => seq[j][1](ctx, t, IMG), 0.3);
    subtitles(ctx, t);
  },
  post(ctx, u, t) { for (let i = 0; i < 120; i++) { ctx.fillStyle = `rgba(240,230,210,${0.012 + 0.02 * hash01(i, 9)})`;
    ctx.fillRect(hash01(i, Math.floor(t * 30)) * W, hash01(i + 5, Math.floor(t * 30) + 1) * H, 2, 2); } },
});
