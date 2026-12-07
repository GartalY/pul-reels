// "1 qrup, 2 qardaş" — @bilirdinizmi_az 18:30 animated reel, Mon 7 Dec 2026 (trend), NO voice (ElevenLabs credits used up) — subtitle bar carries it.
// EURO 2028 qualifying draw (6 Dec, Belfast): Azerbaijan in Group I with Türkiye, Slovakia, San Marino + loser of Belgium–Germany (NL QF, March 2027).
// Flashback: 12 Oct 2010, Baku, Azerbaijan 1:0 Türkiye. FULL-SCREEN photos, ONE fixed subtitle bar, group counter on top.
import * as M from './lib/motion.js';
const { W, H, FORMAT, E, prog, lerp, spring, SPRING, font, text, rrect, shake, hash01, clamp, TAU } = M;

const TIMING = {"dur": 26.0, "chunks": [{"t0": 0.0, "text": "1 qrup, 2 qardaş!", "keys": ["qrup,", "qardaş!"], "t1": 2.3}, {"t0": 2.3, "text": "Avro-2028 seçməsində Azərbaycan", "keys": ["Avro-2028", "Azərbaycan"], "t1": 4.2}, {"t0": 4.2, "text": "Türkiyə ilə bir qrupa düşdü.", "keys": ["Türkiyə"], "t1": 6.4}, {"t0": 6.4, "text": "Qrupda Slovakiya", "keys": ["Slovakiya"], "t1": 7.7}, {"t0": 7.7, "text": "və San-Marino da var.", "keys": ["San-Marino"], "t1": 9.5}, {"t0": 9.5, "text": "4-cü rəqib hələ bəlli deyil.", "keys": ["4-cü", "rəqib"], "t1": 11.6}, {"t0": 11.6, "text": "Ya Almaniya gələcək,", "keys": ["Almaniya"], "t1": 13.1}, {"t0": 13.1, "text": "ya Belçika.", "keys": ["Belçika."], "t1": 14.5}, {"t0": 14.5, "text": "2010-cu ildə Azərbaycan Bakıda", "keys": ["2010-cu", "Bakıda"], "t1": 16.4}, {"t0": 16.4, "text": "Türkiyəni 1:0 udmuşdu.", "keys": ["1:0"], "t1": 18.6}, {"t0": 18.6, "text": "Seçmə oyunları 2027-ci ilin martında başlayır.", "keys": ["martında"], "t1": 21.2}, {"t0": 21.2, "text": "Bəyən və izlə —", "keys": ["Bəyən", "izlə"], "t1": 22.9}, {"t0": 22.9, "text": "hər gün bilmədiyin bir fakt!", "keys": ["fakt!"], "t1": 26.0}]};
const CROPS = {"hook": {"fx": 0.5}, "avro": {"fx": 0.5}, "q4": {"crop": [0, 0, 750, 555], "small": true, "cy": 640}, "ger": {"crop": [280, 0, 1400, 2489]}, "bel": {"crop": [560, 0, 1150, 2044]}, "smr": {"fx": 0.5}, "svk": {"fx": 0.55}, "y2010": {"fx": 0.5}, "start": {"fx": 0.5, "fy": 0.4}, "end": {"fx": 0.5}, "tur": {"crop": [0, 0, 552, 1370], "small": true, "cy": 1590, "bright": 0.4}};
const NAMES = {"tur": "Arda Güler", "svk": "Slovakiya millisi", "smr": "Serravalle stadionu", "ger": "Jamal Musiala", "bel": "Kevin De Bruyne"};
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
const WH = (t, from, to) => [B(t), 'whip', 'whoosh', { len: 0.3, from, to }];
const NB = ' ';
const NOBAR = false;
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
const S = { A: 0, B: C0(1), C: C0(2), D: C0(3), E: C0(4), F: C0(5), G: C0(6), H: C0(7), I: C0(8), J: C0(10), K: C0(11) };
const T = { score: C0(9) };
const HITS = [
  [B(0.02), 'hook', 'thud'], [B(0.45), 'flags meet', 'impact'],
  WH(S.B, 600, 2200), [B(S.B + 0.15), 'AZ slot', 'tick'],
  WH(S.C, 2200, 600), [B(S.C + 0.15), 'TR slot', 'thud'],
  WH(S.D, 600, 2200), [B(S.D + 0.15), 'SVK slot', 'tick'],
  WH(S.E, 2200, 600), [B(S.E + 0.15), 'SMR slot', 'tick'],
  WH(S.F, 600, 2200), [B(S.F + 0.15), '?', 'impact'],
  WH(S.G, 2200, 600), [B(S.G + 0.1), 'GER', 'thud'],
  WH(S.H, 600, 2200), [B(S.H + 0.1), 'BEL', 'thud'],
  WH(S.I, 2200, 600), [B(S.I + 0.15), '2010', 'type', { n: 6, len: 0.6 }],
  CUT(T.score, 'score'), [B(T.score + 0.15), '1:0', 'impact'],
  WH(S.J, 600, 2200), [B(S.J + 0.2), 'calendar', 'tick', { n: 4, len: 0.8 }], [B(S.J + 1.1), 'MART', 'thud'],
  WH(S.K, 2200, 600), [B(S.K + 0.05), 'BƏYƏN', 'click'], [B(S.K + 0.6), 'İZLƏ', 'thud'], [B(S.K + 1.4), 'send line', 'tick'],
];

function card(ctx, x, y, w, h, k) { ctx.save(); ctx.translate(x, y); ctx.scale(k, k); rrect(ctx, -w / 2, -h / 2, w, h, 40); ctx.fillStyle = 'rgba(3,10,16,0.86)'; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = C.gold; ctx.stroke(); }

// code-drawn flags (no logos): crescent = white disc minus offset disc in the field colour
function starPath(ctx, x, y, n, r1, r2, rot = -Math.PI / 2) { ctx.beginPath(); for (let i = 0; i < n * 2; i++) { const r = i % 2 ? r2 : r1, a = rot + i * Math.PI / n; ctx.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); } ctx.closePath(); }
function flagAZ(ctx, x, y, w) {
  const h = w / 2; ctx.save(); ctx.translate(x - w / 2, y - h / 2);
  ctx.fillStyle = '#00B5E2'; ctx.fillRect(0, 0, w, h / 3); ctx.fillStyle = '#EF3340'; ctx.fillRect(0, h / 3, w, h / 3); ctx.fillStyle = '#509E2F'; ctx.fillRect(0, 2 * h / 3, w, h / 3);
  const r = h * 0.15; ctx.fillStyle = C.white; ctx.beginPath(); ctx.arc(w / 2 - r * 0.25, h / 2, r, 0, TAU); ctx.fill();
  ctx.fillStyle = '#EF3340'; ctx.beginPath(); ctx.arc(w / 2 + r * 0.05, h / 2, r * 0.8, 0, TAU); ctx.fill();
  ctx.fillStyle = C.white; starPath(ctx, w / 2 + r * 0.95, h / 2, 8, r * 0.5, r * 0.25); ctx.fill();
  ctx.lineWidth = 5; ctx.strokeStyle = C.ink; ctx.strokeRect(0, 0, w, h); ctx.restore();
}
function flagTR(ctx, x, y, w) {
  const h = w * 2 / 3; ctx.save(); ctx.translate(x - w / 2, y - h / 2);
  ctx.fillStyle = '#E30A17'; ctx.fillRect(0, 0, w, h);
  const r = h * 0.25, ccx = w * 0.4; ctx.fillStyle = C.white; ctx.beginPath(); ctx.arc(ccx, h / 2, r, 0, TAU); ctx.fill();
  ctx.fillStyle = '#E30A17'; ctx.beginPath(); ctx.arc(ccx + r * 0.25, h / 2, r * 0.8, 0, TAU); ctx.fill();
  ctx.fillStyle = C.white; starPath(ctx, ccx + r * 1.1, h / 2, 5, r * 0.5, r * 0.2, Math.PI); ctx.fill();
  ctx.lineWidth = 5; ctx.strokeStyle = C.ink; ctx.strokeRect(0, 0, w, h); ctx.restore();
}

// GROUP COUNTER (progress, top): I QRUPU, 5 slots fill as each team is named
const SLOTS = [['AZE', S.B + 0.1], ['TÜR', S.C + 0.1], ['SVK', S.D + 0.1], ['SMR', S.E + 0.1], ['?', S.F + 0.1]];
function counter(ctx, t) {
  if (t < S.B - 0.1 || t >= S.I - 0.15) return;
  const k = Math.min(1, sp(t, S.B - 0.1)); const y = 275;
  ctx.save(); ctx.globalAlpha = k; ctx.translate(W / 2, y - (1 - k) * 60);
  rrect(ctx, -455, -62, 910, 124, 30); ctx.fillStyle = 'rgba(3,10,16,0.82)'; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(255,198,41,0.6)'; ctx.stroke();
  text(ctx, 'I QRUPU', -350, 14, font(40, 800, D), C.gold, 'center');
  const n = SLOTS.filter(([, t0]) => t >= t0).length;
  SLOTS.forEach(([lab, t0], i) => { const x = -190 + i * 140, on = t >= t0, ki = on ? pop(t, t0) : 1;
    const q = lab === '?' ? (t >= S.H ? 'BEL' : t >= S.G ? 'GER' : '?') : lab;
    ctx.save(); ctx.translate(x, 0); ctx.scale(ki, ki); rrect(ctx, -64, -42, 128, 84, 18);
    ctx.fillStyle = on ? (i === 0 ? C.gold : lab === '?' ? C.red : C.chalk) : 'rgba(255,255,255,0.10)'; ctx.fill();
    text(ctx, on ? q : '', 0, 16, font(42, 800, D), i === 0 || lab !== '?' ? C.ink : C.white, 'center'); ctx.restore(); });
  ctx.restore();
}

// A: hook — 1 QRUP · 2 QARDAŞ, AZ + TR flags slam together; Avro-2028 named on frame 0
function sHook(ctx, t, IMG) {
  full(ctx, IMG.hook, t, -0.2, P('hook', { z0: 1.0, z1: 1.08, dur: 2.6, dim: 0.15 }));
  ctx.save(); shake(ctx, B(t), B(0.45), 12, 3, 0.2); ctx.translate(cx, 620);
  rrect(ctx, -480, -330, 960, 700, 40); ctx.fillStyle = C.gold; ctx.fill(); outline(ctx, 8);
  text(ctx, 'AVRO-2028 SEÇMƏSİ', 0, -245, font(60, 800, D), C.red, 'center');
  const sc = 1 + 0.12 * Math.exp(-Math.max(0, t - 0.45) * 7) * (t > 0.45);
  ctx.save(); ctx.scale(sc, sc); text(ctx, '1' + NB + 'QRUP', 0, -120, font(128, 800, D), C.ink, 'center');
  text(ctx, '2' + NB + 'QARDAŞ', 0, 15, font(128, 800, D), C.ink, 'center'); ctx.restore();
  const m = t <= 0 ? 1 : E.outBack(prog(t, 0, 0.45)), off = lerp(0, 0, m);
  const dx = 0.12 * (1 - Math.min(1, m));
  flagAZ(ctx, -170 - dx * 500 + off, 175, 260); flagTR(ctx, 170 + dx * 500, 175, 230);
  text(ctx, 'AZƏRBAYCAN', -170, 300, font(44, 800, D), C.ink, 'center'); text(ctx, 'TÜRKİYƏ', 170, 300, font(44, 800, D), C.ink, 'center');
  ctx.restore();
}
// B: Avro-2028 qualifying, Baku Olympic Stadium
function sAvro(ctx, t, IMG) { full(ctx, IMG.avro, t, S.B, P('avro', { z0: 1.0, z1: 1.14, dur: 2.0 })); label(ctx, 'AVRO-2028', 'seçmə püşkü · I qrupu', pop(t, S.B + 0.1)); }
function sTur(ctx, t, IMG) { full(ctx, IMG.tur, t, S.C, P('tur', { z0: 1.0, z1: 1.12, dur: 2.2 })); label(ctx, 'TÜRKİYƏ', NAMES.tur, pop(t, S.C + 0.1)); }
function sSvk(ctx, t, IMG) { full(ctx, IMG.svk, t, S.D, P('svk', { z0: 1.0, z1: 1.12, dur: 1.4 })); label(ctx, 'SLOVAKİYA', NAMES.svk, pop(t, S.D + 0.08)); }
function sSmr(ctx, t, IMG) { full(ctx, IMG.smr, t, S.E, P('smr', { z0: 1.0, z1: 1.12, dur: 1.8 })); label(ctx, 'SAN-MARİNO', NAMES.smr, pop(t, S.E + 0.08)); }
// F: 4th opponent unknown: loser of Belgium–Germany
function sQ4(ctx, t, IMG) {
  full(ctx, IMG.q4, t, S.F, P('q4', { z0: 1.0, z1: 1.12, dur: 2.1, dim: 0.35 }));
  const k = pop(t, S.F + 0.08); if (k <= 0) return;
  ctx.save(); ctx.translate(cx, 700); ctx.scale(k, k); ctx.rotate(-0.03);
  rrect(ctx, -440, -260, 880, 520, 40); ctx.fillStyle = 'rgba(3,10,16,0.88)'; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = C.red; ctx.stroke();
  text(ctx, '4-CÜ RƏQİB', 0, -150, font(76, 800, D), C.white, 'center');
  const q = 1 + 0.15 * Math.sin((t - S.F) * 6); ctx.save(); ctx.translate(0, 40); ctx.scale(q, q); text(ctx, '?', 0, 50, font(210, 800, D), C.red, 'center'); ctx.restore();
  text(ctx, 'Belçika – Almaniya', 0, 175, font(52, 800, UI), C.gold, 'center');
  text(ctx, 'oyununun məğlubu · mart 2027', 0, 232, font(42, 700, UI), C.chalk, 'center');
  ctx.restore();
}
function sGer(ctx, t, IMG) { full(ctx, IMG.ger, t, S.G, P('ger', { z0: 1.0, z1: 1.12, dur: 1.5 })); label(ctx, 'ALMANİYA?', NAMES.ger, pop(t, S.G + 0.08)); }
function sBel(ctx, t, IMG) { full(ctx, IMG.bel, t, S.H, P('bel', { z0: 1.0, z1: 1.12, dur: 1.4 })); label(ctx, 'BELÇİKA?', NAMES.bel, pop(t, S.H + 0.08)); }
// I: flashback 2010, Baku: stamp, then scoreboard 1:0
function sFlash(ctx, t, IMG) {
  ctx.save(); ctx.filter = 'sepia(0.55) contrast(1.05)'; full(ctx, IMG.y2010, t, S.I, P('y2010', { z0: 1.0, z1: 1.16, dur: 4.1 })); ctx.restore();
  if (t < T.score) { stamp(ctx, '12 OKTYABR 2010', cx, 620, 96, pop(t, S.I + 0.1), { bg: C.paper, fg: C.ink, rot: -0.05, sub: 'Avro-2012 seçməsi · Bakı' }); return; }
  const k = pop(t, T.score + 0.02); if (k <= 0) return;
  ctx.save(); ctx.translate(cx, 640); ctx.scale(k, k);
  rrect(ctx, -480, -230, 960, 460, 36); ctx.fillStyle = 'rgba(3,10,16,0.9)'; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = C.gold; ctx.stroke();
  flagAZ(ctx, -300, -100, 210); flagTR(ctx, 300, -100, 180);
  const sc = 1 + 0.2 * Math.exp(-Math.max(0, t - T.score - 0.15) * 7) * (t > T.score + 0.15);
  ctx.save(); ctx.translate(0, -60); ctx.scale(sc, sc); text(ctx, '1:0', 0, 40, font(190, 800, D), C.gold, 'center'); ctx.restore();
  text(ctx, 'AZƏRBAYCAN', -300, 110, font(52, 800, D), C.white, 'center'); text(ctx, 'TÜRKİYƏ', 300, 110, font(52, 800, D), C.white, 'center');
  text(ctx, 'Bakı · 2010', 0, 190, font(46, 700, UI), C.gold, 'center');
  ctx.restore();
}
// J: start March 2027 — calendar flips
function sStart(ctx, t, IMG) {
  full(ctx, IMG.start, t, S.J, P('start', { z0: 1.0, z1: 1.12, dur: 2.6 }));
  const k = pop(t, S.J + 0.05); if (k <= 0) return;
  ctx.save(); ctx.translate(cx, 640); ctx.scale(k, k); ctx.rotate(0.03);
  rrect(ctx, -300, -280, 600, 560, 36); ctx.fillStyle = C.chalk; ctx.fill(); outline(ctx, 7);
  rrect(ctx, -300, -280, 600, 150, 36); ctx.fillStyle = C.red; ctx.fill(); ctx.fillRect(-300, -170, 600, 40);
  for (const x of [-170, 170]) { ctx.beginPath(); ctx.arc(x, -280, 22, 0, TAU); ctx.fillStyle = C.ink; ctx.fill(); }
  const months = ['DEKABR', 'YANVAR', 'FEVRAL', 'MART']; const i = Math.min(3, Math.floor(prog(t, S.J + 0.2, S.J + 1.1) * 3.999));
  text(ctx, '2027', 0, -180, font(70, 800, D), C.white, 'center');
  const sc = i === 3 ? 1 + 0.15 * Math.exp(-Math.max(0, t - S.J - 1.1) * 7) : 1;
  ctx.save(); ctx.scale(sc, sc); text(ctx, months[i], 0, 40, font(130, 800, D), i === 3 ? C.red : C.ink, 'center'); ctx.restore();
  text(ctx, 'seçmə başlayır', 0, 170, font(54, 800, UI), C.rock, 'center');
  ctx.restore();
}
// K: end card
function sEnd(ctx, t, IMG) {
  const t0 = S.K;
  full(ctx, IMG.end, t, t0, P('end', { z0: 1.0, z1: 1.1, dur: 5, dim: 0.55 }));
  big(ctx, '@bilirdinizmi_az', cx, 610, 80, C.chalk, 1, { sw: 0.1 });
  const kQ = pop(t, t0 + 0.1);
  if (kQ > 0) { ctx.save(); ctx.translate(cx, 470); ctx.scale(kQ, kQ); text(ctx, 'Almaniya, yoxsa Belçika?', 0, 0, font(70, 800, D), C.gold, 'center'); ctx.restore(); }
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
    rrect(ctx, -440, -72, 880, 144, 34); ctx.fillStyle = C.paper; ctx.fill(); outline(ctx, 5);
    const wig = 0.18 * Math.sin((t - t0) * 8) * (t > t0 + 2 ? Math.exp(-((t - t0 - 2) % 1.6) * 3) : 0);
    ctx.save(); ctx.translate(-355, 0); ctx.rotate(wig); envelope(ctx, 0, 0, 90); ctx.restore();
    text(ctx, 'Futbolsevər', 45, -10, font(52, 800, UI), C.ink, 'center'); text(ctx, 'dostuna göndər', 45, 50, font(52, 800, UI), C.ink, 'center'); ctx.restore(); }
}

M.film({
  fonts: [font(40, 800, D), font(40, 800, UI), font(40, 700, UI)],
  images: {"hook": "assets/hook.jpg", "avro": "assets/avro.jpg", "tur": "assets/tur.jpg", "svk": "assets/svk.jpg", "smr": "assets/smr.jpg", "q4": "assets/q4.jpg", "ger": "assets/ger.jpg", "bel": "assets/bel.jpg", "y2010": "assets/y2010.jpg", "start": "assets/start.jpg", "end": "assets/end.jpg"},
  hits: HITS,
  draw(ctx, u, t, IMG) {
    const seq = [[0, sHook], [S.B, sAvro], [S.C, sTur], [S.D, sSvk], [S.E, sSmr], [S.F, sQ4], [S.G, sGer], [S.H, sBel], [S.I, sFlash], [S.J, sStart], [S.K, sEnd]];
    let j = 1; while (j < seq.length && t >= seq[j][0] + 0.2) j++;
    if (j >= seq.length) sEnd(ctx, t, IMG);
    else whip(ctx, t, seq[j][0], () => seq[j - 1][1](ctx, t, IMG), () => seq[j][1](ctx, t, IMG), 0.3);
    counter(ctx, t);
    if (!NOBAR) subtitles(ctx, t);
  },
  post(ctx, u, t) { for (let i = 0; i < 120; i++) { ctx.fillStyle = `rgba(240,230,210,${0.012 + 0.02 * hash01(i, 9)})`;
    ctx.fillRect(hash01(i, Math.floor(t * 30)) * W, hash01(i + 5, Math.floor(t * 30) + 1) * H, 2, 2); } },
});
