// "50 qat xəmir" — @bilirdinizmi_az 18:30 animated reel, Sat 5 Dec 2026 (trend), NO voice (ElevenLabs credits used up) — subtitle bar carries it.
// UNESCO (21st session, Xiamen) inscribed pakhlava/baklava (joint bid Azerbaijan + Türkiye); Baku pakhlava 10–12 layers, Quba up to 50;
// some Greeks call it theirs; AZ list: Novruz 2009, lavash 2016, dolma 2017, tea 2022, pakhlava 2026. FULL-SCREEN photos, ONE fixed subtitle bar.
import * as M from './lib/motion.js';
const { W, H, FORMAT, E, prog, lerp, spring, SPRING, font, text, rrect, shake, hash01, clamp, TAU } = M;

const TIMING = {"dur": 27.8, "chunks": [{"t0": 0.0, "text": "50 qat xəmir!", "keys": ["50", "qat"], "t1": 1.9}, {"t0": 1.9, "text": "Paxlava UNESCO-nun", "keys": ["Paxlava"], "t1": 3.6}, {"t0": 3.6, "text": "irs siyahısına düşdü.", "keys": ["irs"], "t1": 5.4}, {"t0": 5.4, "text": "Müraciəti Azərbaycan və Türkiyə", "keys": ["Azərbaycan", "Türkiyə"], "t1": 7.7}, {"t0": 7.7, "text": "birlikdə verib.", "keys": ["birlikdə"], "t1": 9.1}, {"t0": 9.1, "text": "Bakı paxlavası 10–12 qat olur.", "keys": ["Bakı", "10–12 qat"], "t1": 11.6}, {"t0": 11.6, "text": "Qubada isə qatlar 50-yə çatır!", "keys": ["Qubada", "50-yə"], "t1": 14.2}, {"t0": 14.2, "text": "Bəzi yunanlar isə", "keys": ["yunanlar"], "t1": 15.9}, {"t0": 15.9, "text": "paxlavanı özlərininki sayır.", "keys": ["özlərininki"], "t1": 17.8}, {"t0": 17.8, "text": "Amma UNESCO sahib seçmir.", "keys": ["sahib", "seçmir."], "t1": 19.8}, {"t0": 19.8, "text": "Novruz, lavaş, dolma, çay.", "keys": ["Novruz,", "lavaş,", "dolma,", "çay."], "t1": 22.0}, {"t0": 22.0, "text": "İndi də paxlava!", "keys": ["paxlava!"], "t1": 23.6}, {"t0": 23.6, "text": "Bəyən və izlə —", "keys": ["Bəyən", "izlə"], "t1": 25.2}, {"t0": 25.2, "text": "hər gün bilmədiyin bir fakt!", "keys": ["fakt!"], "t1": 27.8}]};
const CROPS = {"hook": {"fx": 0.5}, "xiamen": {"fx": 0.45}, "unesco": {"fx": 0.62}, "unesco2": {"fx": 0.6}, "azpax": {"fx": 0.5}, "trtray": {"fx": 0.5}, "bakupax": {"fx": 0.5}, "quba2": {"fx": 0.5, "fy": 0.35}, "pist": {"fx": 0.5}, "athens": {"fx": 0.3}, "grbakl": {"fx": 0.5}, "novruz": {"crop": [560, 760, 720, 560], "small": true, "cy": 700, "z0": 1.0, "z1": 1.06}, "lavash": {"crop": [0, 520, 1900, 760], "small": true, "cy": 700, "z0": 1.0, "z1": 1.06}, "dolma": {"fx": 0.5}, "tea": {"fx": 0.5}, "sweets": {"fx": 0.5}, "grfest": {"fx": 0.5}};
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
const S = { A: 0, B: C0(1), C: C0(3), D: C0(5), E: C0(6), F: C0(7), G: C0(9), H: C0(10), I: C0(12) };
const T = { irs: C0(2), tr: C0(3) + 1.55, q50: C0(6) + 1.1, gr: C0(8) };
const LIST = [['novruz', 'NOVRUZ', 2009], ['lavash', 'LAVAŞ', 2016], ['dolma', 'DOLMA', 2017], ['tea', 'ÇAY', 2022], ['sweets', 'PAXLAVA', 2026]];
const LT = [S.H, S.H + 0.55, S.H + 1.1, S.H + 1.65, C0(11)];
const HITS = [
  [B(0.02), 'hook', 'thud'], [B(0.75), '50', 'impact'],
  WH(S.B, 600, 2200), [B(S.B + 0.15), 'UNESCO', 'whoosh', { len: 0.3, from: 1600, to: 500 }],
  CUT(T.irs, 'irs'), [B(T.irs + 0.12), 'İRS', 'thud'],
  WH(S.C, 2200, 600), [B(S.C + 0.12), 'AZ', 'thud'], CUT(T.tr, 'tr'), [B(T.tr + 0.12), 'AZ+TR', 'impact'],
  WH(S.D, 600, 2200), [B(S.D + 0.3), 'layers', 'tick', { n: 8, len: 1.0 }],
  WH(S.E, 2200, 600), [B(S.E + 0.1), 'QUBA', 'thud'], CUT(T.q50, 'q50'), [B(T.q50 + 0.15), 'count', 'tick', { n: 12, len: 1.1 }], [B(T.q50 + 1.3), '50 hit', 'impact'],
  WH(S.F, 600, 2200), [B(S.F + 0.15), 'GR', 'whoosh', { len: 0.3, from: 1600, to: 500 }], CUT(T.gr, 'gr'), [B(T.gr + 0.12), 'BİZİMDİR', 'impact'],
  WH(S.G, 2200, 600), [B(S.G + 0.12), 'SAHİB', 'thud'],
  ...LT.map((x, i) => (i === 0 ? WH(x, 600, 2200) : CUT(x, 'list' + i))), [B(C0(11) + 0.12), 'PAXLAVA', 'impact'],
  WH(S.I, 2200, 600), [B(S.I + 0.05), 'BƏYƏN', 'click'], [B(S.I + 0.6), 'İZLƏ', 'thud'], [B(S.I + 1.4), 'send line', 'tick'],
];

// pastry-layer stack: n thin golden sheets, the top ones dropping in
function layers(ctx, x, y, w, h, n, nMax) {
  const gap = h / nMax;
  for (let i = 0; i < n; i++) { const yy = y + h - (i + 1) * gap;
    ctx.fillStyle = i % 2 ? '#F2C46B' : '#E0A33E'; rrect(ctx, x - w / 2, yy, w, Math.max(3, gap * 0.72), Math.min(8, gap * 0.3)); ctx.fill(); }
}
function counterCard(ctx, t, t0, y, title, from, to, label, nMax, { dur = 1.1, show = null } = {}) {
  const k = Math.min(1, sp(t, t0)); if (k <= 0) return;
  const q = E.outCubic(prog(t, t0 + 0.15, t0 + 0.15 + dur)), v = Math.round(lerp(from, to, q));
  ctx.save(); ctx.translate(cx, y); ctx.scale(k, k);
  rrect(ctx, -460, -330, 920, 660, 40); ctx.fillStyle = 'rgba(3,10,16,0.84)'; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = C.gold; ctx.stroke();
  text(ctx, title, 0, -240, font(76, 800, D), C.gold, 'center');
  layers(ctx, -250, -175, 300, 420, v, nMax);
  const fin = show && q >= 1, sc = 1 + 0.15 * Math.exp(-Math.max(0, t - t0 - 0.15 - dur) * 7) * (t > t0 + 0.15 + dur);
  ctx.save(); ctx.translate(200, 50); ctx.scale(sc, sc); text(ctx, fin ? show : String(v), 0, 0, font(fin ? 120 : 190, 800, D), C.white, 'center'); ctx.restore();
  text(ctx, label, 200, 150, font(52, 800, D), C.gold, 'center');
  ctx.restore();
}

// A: hook — 50 QAT XƏMİR on frame 0, layers stacking behind the number, PAXLAVA · UNESCO named
function sHook(ctx, t, IMG) {
  full(ctx, IMG.hook, t, -0.2, P('hook', { z0: 1.0, z1: 1.08, dur: 2.2 }));
  const kH = t < 0.22 ? lerp(1.04, 1, E.outBack(prog(t, 0, 0.22))) : 1;
  ctx.save(); shake(ctx, B(t), B(0.75), 12, 3, 0.2); ctx.translate(cx, 300); ctx.scale(kH, kH);
  rrect(ctx, -455, -215, 910, 430, 36); ctx.fillStyle = C.gold; ctx.fill(); outline(ctx, 8);
  const sc = 1 + 0.12 * Math.exp(-Math.max(0, t - 0.75) * 7) * (t > 0.75);
  ctx.save(); ctx.translate(0, -55); ctx.scale(sc, sc); text(ctx, '50' + NB + 'QAT XƏMİR', 0, 0, font(106, 800, D), C.ink, 'center'); ctx.restore();
  // little layer strip under the number, filling 0→50 in 0.7 s (decor, the number is already final)
  const n = Math.round(50 * E.outCubic(prog(t, 0.05, 0.75)));
  for (let i = 0; i < 50; i++) { ctx.fillStyle = i < n ? (i % 2 ? '#B8741A' : '#7A4A10') : 'rgba(0,0,0,0.12)'; ctx.fillRect(-388 + i * 15.6, 0, 10, 26); }
  text(ctx, 'PAXLAVA', 0, 105, font(78, 800, D), C.red, 'center');
  text(ctx, 'UNESCO İRS SİYAHISINDA', 0, 175, font(50, 800, D), C.ink, 'center');
  ctx.restore();
}

// B: UNESCO session in Xiamen → the list
function sUnesco(ctx, t, IMG) {
  if (t < T.irs) { full(ctx, IMG.xiamen, t, S.B, P('xiamen', { z0: 1.0, z1: 1.14, dur: 1.8 }));
    label(ctx, 'UNESCO · 21-ci SESSİYA', 'Syamen, Çin · dekabr 2026', pop(t, S.B + 0.12)); }
  else { full(ctx, IMG.unesco, t, T.irs, P('unesco', { z0: 1.0, z1: 1.12, dur: 1.9 }));
    stamp(ctx, 'İRS SİYAHISI', cx, 560, 110, pop(t, T.irs + 0.08), { rot: -0.04, sub: 'qeyri-maddi mədəni irs' }); }
}

// C: joint bid — Azerbaijan, then + Türkiye
function sBid(ctx, t, IMG) {
  if (t < T.tr) { full(ctx, IMG.azpax, t, S.C, P('azpax', { z0: 1.0, z1: 1.12, dur: 1.6 }));
    stamp(ctx, 'AZƏRBAYCAN', cx, 520, 116, pop(t, S.C + 0.1), { bg: C.sea, fg: C.ink, rot: -0.04 }); }
  else { full(ctx, IMG.trtray, t, T.tr, P('trtray', { z0: 1.0, z1: 1.12, dur: 2.0 }));
    const kS = pop(t, T.tr + 0.1);
    if (kS > 0) { ctx.save(); shake(ctx, B(t), B(T.tr + 0.12), 8, 3, 0.2); stamp(ctx, 'AZƏRBAYCAN + TÜRKİYƏ', cx, 520, 78, kS, { rot: 0.03, sub: 'birgə müraciət' }); ctx.restore(); } }
}

// D: Baku pakhlava 10–12 layers
function sBaku(ctx, t, IMG) {
  full(ctx, IMG.bakupax, t, S.D, P('bakupax', { z0: 1.0, z1: 1.14, dur: 2.5 }));
  counterCard(ctx, t, S.D + 0.1, 560, 'BAKI PAXLAVASI', 0, 12, 'QAT', 50, { dur: 0.9, show: '10–12' });
}

// E: Quba → up to 50 layers
function sQuba(ctx, t, IMG) {
  if (t < T.q50) { full(ctx, IMG.quba2, t, S.E, P('quba2', { z0: 1.0, z1: 1.12, dur: 1.2 }));
    stamp(ctx, 'QUBA', cx, 520, 140, pop(t, S.E + 0.06), { rot: -0.04, sub: 'Quba paxlavası' }); }
  else { full(ctx, IMG.pist, t, T.q50, P('pist', { z0: 1.0, z1: 1.14, dur: 1.6 }));
    counterCard(ctx, t, T.q50 + 0.05, 560, 'QUBA PAXLAVASI', 0, 50, 'QATA QƏDƏR', 50, { dur: 1.1 }); }
}

// F: Greece — "it's ours"
function sGreece(ctx, t, IMG) {
  if (t < T.gr) { full(ctx, IMG.athens, t, S.F, P('athens', { z0: 1.0, z1: 1.12, dur: 1.8 }));
    label(ctx, 'YUNANISTAN', 'Afina', pop(t, S.F + 0.12)); }
  else { full(ctx, IMG.grbakl, t, T.gr, P('grbakl', { z0: 1.0, z1: 1.12, dur: 1.9 }));
    const kS = pop(t, T.gr + 0.1);
    if (kS > 0) { ctx.save(); shake(ctx, B(t), B(T.gr + 0.12), 8, 3, 0.2); stamp(ctx, '«BİZİMDİR!»', cx, 520, 120, kS, { bg: C.red, fg: C.white, rot: -0.05, sub: 'bəzi yunanlar' }); ctx.restore(); } }
}

// G: UNESCO doesn't pick an owner
function sOwner(ctx, t, IMG) {
  full(ctx, IMG.unesco2, t, S.G, P('unesco2', { z0: 1.0, z1: 1.12, dur: 2.0 }));
  stamp(ctx, 'SAHİB SEÇMİR', cx, 520, 112, pop(t, S.G + 0.1), { rot: 0.04, sub: 'UNESCO irsi tanıyır' });
}

// H: list 1/5 … 5/5 — Azerbaijan's food & tradition entries
function sList(ctx, t, IMG) {
  let i = 0; while (i < LT.length - 1 && t >= LT[i + 1]) i++;
  const [k, name, yr] = LIST[i];
  full(ctx, IMG[k], t, LT[i], P(k, { z0: 1.0, z1: 1.1, dur: i === 4 ? 1.6 : 0.6 }));
  const kL = i === 4 ? pop(t, LT[i] + 0.05) : 1;
  label(ctx, name, `${yr} · ${i + 1}/5`, kL, 1105);
  // progress dots (part of the same name plate group, top)
  ctx.save(); ctx.translate(cx, 300);
  for (let j = 0; j < 5; j++) { ctx.beginPath(); ctx.arc((j - 2) * 70, 0, j === i ? 22 : 16, 0, TAU); ctx.fillStyle = j <= i ? C.gold : 'rgba(255,255,255,0.35)'; ctx.fill(); outline(ctx, 4); }
  ctx.restore();
}

// H: end card
function sEnd(ctx, t, IMG) {
  const t0 = S.G;
  full(ctx, IMG.grfest, t, t0, P('grfest', { z0: 1.0, z1: 1.1, dur: 5, dim: 0.55 }));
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
    text(ctx, 'Şirniyyat sevən', 45, -10, font(52, 800, UI), C.ink, 'center'); text(ctx, 'dostuna göndər', 45, 50, font(52, 800, UI), C.ink, 'center'); ctx.restore(); }
}

M.film({
  fonts: [font(40, 800, D), font(40, 800, UI), font(40, 700, UI)],
  images: {"hook": "assets/hook.jpg", "xiamen": "assets/xiamen.jpg", "unesco": "assets/unesco.jpg", "unesco2": "assets/unesco2.jpg", "azpax": "assets/azpax.jpg", "trtray": "assets/trtray.jpg", "bakupax": "assets/bakupax.jpg", "quba2": "assets/quba2.jpg", "pist": "assets/pist.jpg", "athens": "assets/athens.jpg", "grbakl": "assets/grbakl.jpg", "novruz": "assets/novruz.jpg", "lavash": "assets/lavash.jpg", "dolma": "assets/dolma.jpg", "tea": "assets/tea.jpg", "sweets": "assets/sweets.jpg", "grfest": "assets/grfest.jpg"},
  hits: HITS,
  draw(ctx, u, t, IMG) {
    const seq = [[0, sHook], [S.B, sUnesco], [S.C, sBid], [S.D, sBaku], [S.E, sQuba], [S.F, sGreece], [S.G, sOwner], [S.H, sList], [S.I, sEnd]];
    let j = 1; while (j < seq.length && t >= seq[j][0] + 0.2) j++;
    if (j >= seq.length) sEnd(ctx, t, IMG);
    else whip(ctx, t, seq[j][0], () => seq[j - 1][1](ctx, t, IMG), () => seq[j][1](ctx, t, IMG), 0.3);
    subtitles(ctx, t);
  },
  post(ctx, u, t) { for (let i = 0; i < 120; i++) { ctx.fillStyle = `rgba(240,230,210,${0.012 + 0.02 * hash01(i, 9)})`;
    ctx.fillRect(hash01(i, Math.floor(t * 30)) * W, hash01(i + 5, Math.floor(t * 30) + 1) * H, 2, 2); } },
});
