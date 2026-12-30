// Zeynəb Xanlarova, 90: concert at about 50 °C in Yemen; first diploma = pedagogical school — @bilirdinizmi_az 18:30, Wed 30 Dec 2026 (trend), voice = Arif (raw mp3, highpass 60 + atempo 0.92 only).
// The concert was NOT at age 90 and its year is unknown: 90 and 50° never share a screen; no photo is labelled Yemen.
// CALM PACE (Gartal 22 Dec): 5 pictures + end card, one sentence per screen, one decoration per picture, slow Ken Burns, soft dissolves.
import * as M from './lib/motion.js';
const { W, H, FORMAT, E, prog, lerp, spring, SPRING, font, text, rrect, hash01, clamp, TAU } = M;

const TIMING = {"dur": 28.12, "chunks": [{"t0": 0.0, "text": "Zeynəb Xanlarova təxminən|50 dərəcə istidə konsert verib!", "keys": ["Zeynəb", "Xanlarova", "50 dərəcə"], "w": 0, "t1": 4.52}, {"t0": 4.52, "text": "Bu, Yəməndə,|açıq səma altında olub.", "keys": ["Yəməndə"], "w": 8, "t1": 7.599}, {"t0": 7.599, "text": "Bu həftə onun|90 yaşı tamam oldu", "keys": ["90 yaşı"], "w": 14, "t1": 10.015}, {"t0": 10.015, "text": "və Prezident ona|«Şərəf» ordenini təqdim etdi.", "keys": ["Şərəf", "ordenini"], "w": 21, "t1": 13.358}, {"t0": 13.358, "text": "Amma müğənnilik onun|ilk peşəsi deyildi.", "keys": ["ilk", "peşəsi"], "w": 28, "t1": 16.521}, {"t0": 16.521, "text": "Əvvəlcə pedaqoji|məktəbi bitirmişdi,", "keys": ["pedaqoji", "məktəbi"], "w": 34, "t1": 18.98}, {"t0": 18.98, "text": "5 il sonra isə|operada oxuyurdu.", "keys": ["5 il", "operada"], "w": 38, "t1": 21.76}, {"t0": 21.76, "text": "Bəyən və izlə —|hər gün bilmədiyin bir fakt!", "keys": ["Bəyən", "izlə", "fakt"], "w": 44, "t1": 28.12}], "words": [{"text": "Zeynəb", "start": 0.15, "end": 0.585}, {"text": "Xanlarova", "start": 0.672, "end": 1.28}, {"text": "təxminən", "start": 1.367, "end": 1.976}, {"text": "əlli", "start": 2.063, "end": 2.324}, {"text": "dərəcə", "start": 2.411, "end": 2.715}, {"text": "istidə", "start": 2.759, "end": 3.193}, {"text": "konsert", "start": 3.237, "end": 3.628}, {"text": "verib!", "start": 3.715, "end": 4.024}, {"text": "Bu,", "start": 4.62, "end": 5.046}, {"text": "Yəməndə,", "start": 5.089, "end": 5.828}, {"text": "açıq", "start": 5.872, "end": 6.133}, {"text": "səma", "start": 6.176, "end": 6.437}, {"text": "altında", "start": 6.524, "end": 6.872}, {"text": "olub.", "start": 6.915, "end": 7.033}, {"text": "Bu", "start": 7.699, "end": 7.799}, {"text": "həftə", "start": 7.854, "end": 8.202}, {"text": "onun", "start": 8.289, "end": 8.55}, {"text": "doxsan", "start": 8.593, "end": 8.898}, {"text": "yaşı", "start": 8.985, "end": 9.246}, {"text": "tamam", "start": 9.333, "end": 9.507}, {"text": "oldu", "start": 9.593, "end": 9.854}, {"text": "və", "start": 10.115, "end": 10.289}, {"text": "Prezident", "start": 10.376, "end": 10.985}, {"text": "ona", "start": 11.159, "end": 11.333}, {"text": "Şərəf", "start": 11.42, "end": 11.68}, {"text": "ordenini", "start": 11.767, "end": 12.202}, {"text": "təqdim", "start": 12.246, "end": 12.55}, {"text": "etdi.", "start": 12.637, "end": 12.848}, {"text": "Amma", "start": 13.458, "end": 13.793}, {"text": "müğənnilik", "start": 13.88, "end": 14.489}, {"text": "onun", "start": 14.576, "end": 14.924}, {"text": "ilk", "start": 15.011, "end": 15.098}, {"text": "peşəsi", "start": 15.185, "end": 15.62}, {"text": "deyildi.", "start": 15.663, "end": 16.031}, {"text": "Əvvəlcə", "start": 16.621, "end": 17.211}, {"text": "pedaqoji", "start": 17.298, "end": 17.646}, {"text": "məktəbi", "start": 17.733, "end": 18.08}, {"text": "bitirmişdi,", "start": 18.167, "end": 19.037}, {"text": "beş", "start": 19.08, "end": 19.211}, {"text": "il", "start": 19.298, "end": 19.385}, {"text": "sonra", "start": 19.472, "end": 19.733}, {"text": "isə", "start": 19.82, "end": 19.993}, {"text": "operada", "start": 20.254, "end": 20.602}, {"text": "oxuyurdu.", "start": 20.689, "end": 21.075}, {"text": "Bəyən", "start": 21.86, "end": 22.454}, {"text": "və", "start": 22.541, "end": 22.628}, {"text": "izlə", "start": 22.715, "end": 23.15}, {"text": "—", "start": 23.498, "end": 23.541}, {"text": "hər", "start": 23.585, "end": 23.759}, {"text": "gün", "start": 23.846, "end": 24.107}, {"text": "bilmədiyin", "start": 24.15, "end": 24.715}, {"text": "bir", "start": 24.802, "end": 24.889}, {"text": "fakt!", "start": 24.976, "end": 25.522}]};
const C = { night: '#050B16', deep: '#0B1A2E', chalk: '#F4EEE2', white: '#FFFFFF', ink: '#061018', gold: '#FFC629', moon: '#F3E6C4', paper: '#F3EBDA', rock: '#3A4A55' };
const D = 'Display', UI = 'UI';
const cx = W / 2;
const sp = (t, t0, cfg = SPRING.snappy) => (t < t0 ? 0 : spring(t - t0, cfg));
const pop = (t, t0) => Math.min(1.06, sp(t, t0, SPRING.bouncy));
const CH = TIMING.chunks;
const C0 = (i) => CH[i].t0;
const B = (t) => t / 0.5;
const WD = TIMING.words; const wt = (i) => WD[i].start;
const BAR0 = 1252, BAR1 = 1442;

function outline(ctx, w = 6, col = C.ink) { ctx.lineWidth = w; ctx.strokeStyle = col; ctx.lineJoin = 'round'; ctx.stroke(); }
function big(ctx, str, x, y, size, col, k, { stroke = C.ink, fam = D, wt = 800, sw = 0.1, alpha = 1 } = {}) {
  if (k <= 0) return;
  ctx.save(); ctx.globalAlpha = alpha * Math.min(1, k); ctx.translate(x, y); ctx.scale(k, k);
  ctx.font = font(size, wt, fam); ctx.textAlign = 'center'; ctx.lineJoin = 'round';
  if (stroke) { ctx.lineWidth = size * sw; ctx.strokeStyle = stroke; ctx.strokeText(str, 0, 0); }
  ctx.fillStyle = col; ctx.fillText(str, 0, 0); ctx.restore();
}
function stamp(ctx, label, x, y, size, k, { bg = C.gold, fg = C.ink, rot = -0.03, sub = '' } = {}) {
  if (k <= 0) return; const q = Math.min(1, k), sc = lerp(1.25, 1, q) * (k > 1 ? k : 1);
  ctx.save(); ctx.globalAlpha = q; ctx.translate(x, y); ctx.rotate(rot); ctx.scale(sc, sc);
  ctx.font = font(size, 800, D); let w = ctx.measureText(label).width + size * 1.1;
  const sz2 = Math.max(48, size * 0.55);
  if (sub) { ctx.font = font(sz2, 700, UI); w = Math.max(w, ctx.measureText(sub).width + size * 0.8); }
  const h = size * 1.5 + (sub ? sz2 * 1.5 : 0), y0 = -h / 2;
  rrect(ctx, -w / 2, y0, w, h, size * 0.22); ctx.fillStyle = bg; ctx.fill(); outline(ctx, 7);
  text(ctx, label, 0, y0 + size * 1.08, font(size, 800, D), fg, 'center');
  if (sub) text(ctx, sub, 0, y0 + size * 1.2 + sz2 * 1.15, font(sz2, 700, UI), C.rock, 'center');
  ctx.restore();
}
// soft dissolve with a slight push: new photo is already moving on its first frame
function dissolve(ctx, t, t0, a, b, dur = 0.45) {
  const p = E.inOutCubic(prog(t, t0 - dur * 0.5, t0 + dur * 0.5));
  if (p <= 0) return a(); if (p >= 1) return b();
  a(); ctx.save(); ctx.globalAlpha = p; b(); ctx.restore();
}
function envelope(ctx, x, y, w) {
  const h = w * 0.68; ctx.save(); ctx.translate(x, y);
  rrect(ctx, -w / 2, -h / 2, w, h, 6); ctx.fillStyle = C.chalk; ctx.fill(); outline(ctx, 4);
  ctx.beginPath(); ctx.moveTo(-w / 2 + 3, -h / 2 + 3); ctx.lineTo(0, h * 0.08); ctx.lineTo(w / 2 - 3, -h / 2 + 3); outline(ctx, 4); ctx.restore();
}
// FULL-BLEED photo, slow log Ken Burns (z0→z1 over dur), optional horizontal pan px0→px1 (0..1 of the free width)
function full(ctx, img, t, t0, { z0 = 1.0, z1 = 1.1, dur = 6, fx = 0.5, fy = 0.5, fx1 = null, fy1 = null, dim = 0, grad = 1, filt = '' } = {}) {
  if (!img) { ctx.fillStyle = C.deep; ctx.fillRect(0, 0, W, H); return; }
  const p = E.inOutSine(clamp((t - t0) / dur)), z = z0 * (z1 / z0) ** p;
  const sc = Math.max(W / img.width, H / img.height) * z, dw = img.width * sc, dh = img.height * sc;
  const ox = (W - dw) * lerp(fx, fx1 ?? fx, p), oy = (H - dh) * lerp(fy, fy1 ?? fy, p);
  if (filt) ctx.filter = filt; ctx.drawImage(img, ox, oy, dw, dh); ctx.filter = 'none';
  if (dim > 0) { ctx.fillStyle = `rgba(2,6,14,${dim})`; ctx.fillRect(0, 0, W, H); }
  if (grad > 0) { const g = ctx.createLinearGradient(0, 1000, 0, H); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, `rgba(0,0,0,${0.7 * grad})`); ctx.fillStyle = g; ctx.fillRect(0, 1000, W, H - 1000);
    const g2 = ctx.createLinearGradient(0, 0, 0, 560); g2.addColorStop(0, `rgba(0,0,0,${0.55 * grad})`); g2.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g2; ctx.fillRect(0, 0, W, 560); }
}
function label(ctx, name, sub, k, y = 1105) {
  if (k <= 0) return; const q = Math.min(1, k);
  ctx.save(); ctx.globalAlpha = q; ctx.translate(cx + (1 - q) * -80, y);
  ctx.font = font(88, 800, D); const nw = ctx.measureText(name).width; ctx.font = font(54, 700, UI);
  const w = Math.max(nw, sub ? ctx.measureText(sub).width : 0) + 90;
  rrect(ctx, -w / 2, -118, w, sub ? 196 : 140, 26); ctx.fillStyle = 'rgba(3,8,16,0.74)'; ctx.fill();
  ctx.fillStyle = C.gold; ctx.fillRect(-w / 2 + 30, -118, (w - 60) * q, 8);
  big(ctx, name, 0, -20, 88, C.white, 1, { sw: 0.08 });
  if (sub) big(ctx, sub, 0, 50, 54, C.gold, 1, { fam: UI, wt: 700, sw: 0.12 });
  ctx.restore();
}

// ---------------------------------------------------------------- SUBTITLE BAR (fixed, one sentence per screen)
function subtitles(ctx, t) {
  const y0 = BAR0, y1 = BAR1;
  ctx.save(); rrect(ctx, 36, y0, W - 72, y1 - y0, 26); ctx.fillStyle = 'rgba(3,8,16,0.86)'; ctx.fill();
  ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(255,198,41,0.55)'; ctx.stroke(); ctx.restore();
  const ch = CH.find((c) => t >= c.t0 && t < c.t1) || (t >= CH[CH.length - 1].t1 ? CH[CH.length - 1] : null); if (!ch) return;
  const a = ch.t0 <= 0 ? 1 : clamp((t - ch.t0) / 0.12);
  const brk = ch.text.indexOf('|'), words = ch.text.replace('|', ' ').split(' '); const maxW = W - 72 - 80;
  let size = 76, lines;
  for (;;) {
    ctx.font = font(size, 800, D); const sw = ctx.measureText(' ').width; lines = [[]]; let lw = 0;
    for (const w of words) { const ww = ctx.measureText(w).width;
      if (lines[lines.length - 1].length && lw + sw + ww > maxW) { lines.push([]); lw = 0; }
      lw += (lines[lines.length - 1].length ? sw : 0) + ww; lines[lines.length - 1].push(w); }
    if (lines.length === 1 || (lines.length === 2 && (words.length > 5 || size < 62)) || size < 50) break; size -= 2;
  }
  if (brk > 0) { size = 76; const n = ch.text.slice(0, brk).split(' ').length; lines = [words.slice(0, n), words.slice(n)];
    ctx.font = font(size, 800, D); while (Math.max(...lines.map((l) => ctx.measureText(l.join(' ')).width)) > maxW && size > 50) { size -= 4; ctx.font = font(size, 800, D); } }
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
const S = { A: 0, B: C0(1), C: C0(2), D: C0(4), E: C0(6), L: C0(7) };
const WH = (t, from, to) => [B(t), 'whoosh', 'whoosh', { len: 0.5, from, to, gain: 0.5 }];
const T50 = wt(3), TY = wt(9), T90 = wt(17) - 0.1, TPED = wt(35) - 0.1, TOP = S.E + 0.25;
const HITS = [
  [B(0.02), 'hook', 'thud'], [B(T50), '50°', 'click'],
  WH(S.B, 900, 300), [B(TY + 0.35), 'Yəmən', 'thud'], WH(S.C, 300, 900), [B(T90), '90 yaş', 'click'],
  WH(S.D, 900, 300), [B(TPED), 'pedaqoji məktəb', 'thud'], WH(S.E, 300, 900), [B(TOP), 'opera', 'click'],
  WH(S.L, 900, 300), [B(S.L + 0.15), 'BƏYƏN', 'click'], [B(S.L + 0.75), 'İZLƏ', 'click'], [B(S.L + 1.5), 'send line', 'tick'],
];
const tIn = (t, a) => clamp((t - a - 0.05) / 0.2), tOut = (t, b) => 1 - clamp((t - (b - 0.36)) / 0.16);
function tag(ctx, str, y, size, o, fg = C.ink, bg = C.gold, cx = W / 2) { if (o <= 0) return; ctx.save(); ctx.globalAlpha = o; ctx.font = font(size, 800, D); const w = ctx.measureText(str).width + size; rrect(ctx, cx - w / 2, y, w, size * 1.45, 22); ctx.fillStyle = bg; ctx.fill(); outline(ctx, 6); text(ctx, str, cx, y + size * 1.08, font(size, 800, D), fg, 'center'); ctx.restore(); }
function thermo(ctx, x, y, h, lvl, o) { // bulb thermometer, lvl 0..1
  if (o <= 0) return; ctx.save(); ctx.globalAlpha = o; ctx.translate(x, y); const w = 64, r = 66;
  ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 30;
  rrect(ctx, -w / 2 - 9, -h - 9, w + 18, h + 18, w); ctx.fillStyle = C.ink; ctx.fill(); ctx.beginPath(); ctx.arc(0, 26, r + 9, 0, TAU); ctx.fill(); ctx.shadowColor = 'transparent';
  rrect(ctx, -w / 2, -h, w, h, w / 2); ctx.fillStyle = C.white; ctx.fill(); ctx.beginPath(); ctx.arc(0, 26, r, 0, TAU); ctx.fillStyle = C.white; ctx.fill();
  ctx.beginPath(); ctx.arc(0, 26, r - 13, 0, TAU); ctx.fillStyle = '#E3262E'; ctx.fill();
  const top = -lerp(20, h - 40, lvl); rrect(ctx, -w / 2 + 14, top, w - 28, 26 - top, (w - 28) / 2); ctx.fill();
  ctx.lineWidth = 5; ctx.strokeStyle = C.ink; ctx.lineCap = 'round'; for (let i = 0; i < 6; i++) { const yy = -h + 44 + i * (h - 80) / 6; ctx.beginPath(); ctx.moveTo(w / 2 + 16, yy); ctx.lineTo(w / 2 + (i % 2 ? 30 : 42), yy); ctx.strokeStyle = C.white; ctx.stroke(); }
  ctx.restore();
}
// A (s1): on stage, singing; hook on frame 0
function sHook(ctx, t, IMG) {
  full(ctx, IMG.P1, t, 0, { z0: 1.0, z1: 1.08, dur: S.B + 0.5, fx: 0.06, fx1: 0.2, fy: 0.2, grad: 1 });
  const o = tOut(t, S.B); if (o <= 0) return;
  tag(ctx, 'ZEYNƏB XANLAROVA', 170, 88, o);
  const p = E.outCubic(prog(t, 0, T50 + 0.4)), k = 1 + 0.05 * Math.exp(-t * 6) + (t > T50 ? 0.06 * Math.exp(-(t - T50) * 5) : 0);
  thermo(ctx, 150, 1110, 400, lerp(0.62, 0.96, p), o);
  big(ctx, '≈50°', 620, 1000, 330, C.gold, k, { alpha: o });
  big(ctx, 'İSTİDƏ KONSERT', 620, 1140, 92, C.white, 1, { alpha: o, sw: 0.14 });
}
// B (s2): map Bakı → Yəmən. Points follow the same Ken Burns as full()
const MZ = [1.0, 1.05];
function mp(t, x, y) { const p = E.inOutSine(clamp((t - S.B) / (S.C - S.B + 0.5))), z = MZ[0] * (MZ[1] / MZ[0]) ** p, sc = W / 1188 * z; return [(W - 1188 * sc) * 0.5 + x * sc, (H - 2112 * sc) * 0.4 + y * sc]; }
function sMap(ctx, t, IMG) {
  full(ctx, IMG.P2, t, S.B, { z0: MZ[0], z1: MZ[1], dur: S.C - S.B + 0.5, fx: 0.5, fy: 0.4, grad: 0.4 });
  const o = tOut(t, S.C), [ax, ay] = mp(t, 668, 432), [bx, by] = mp(t, 606, 1150), q = E.inOutCubic(prog(t, S.B + 0.15, TY + 0.45));
  if (o <= 0) return; ctx.save(); ctx.globalAlpha = o; const mx = ax + 230, my = (ay + by) / 2, P = (u) => [(1 - u) ** 2 * ax + 2 * u * (1 - u) * mx + u * u * bx, (1 - u) ** 2 * ay + 2 * u * (1 - u) * my + u * u * by];
  ctx.lineCap = 'round'; for (const [lw, c] of [[20, C.ink], [11, C.white]]) { ctx.beginPath(); for (let i = 0; i <= 60 * q; i++) { const [x, y] = P(i / 60); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.lineWidth = lw; ctx.strokeStyle = c; ctx.stroke(); }
  const dot = (x, y, c, r) => { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fillStyle = c; ctx.fill(); outline(ctx, 7); };
  dot(ax, ay, C.white, 20); const kq = pop(t, TY + 0.35);
  if (kq > 0) for (let i = 0; i < 2; i++) { const w = ((t - TY) * 0.6 + i * 0.5) % 1; ctx.beginPath(); ctx.arc(bx, by, 30 + 150 * w, 0, TAU); ctx.lineWidth = 9; ctx.strokeStyle = `rgba(255,198,41,${0.9 * (1 - w)})`; ctx.stroke(); }
  dot(bx, by, C.white, 20 * Math.min(1, q * 1.2)); ctx.restore();
  tag(ctx, 'BAKI', ay - 190, 78, o, C.ink, C.white, ax - 40);
  if (kq > 0) { ctx.save(); ctx.translate(bx - 40, by - 135); ctx.scale(kq, kq); tag(ctx, 'YƏMƏN', -78, 104, o, C.ink, C.gold, 0); ctx.restore(); }
}
// C (s3–s4): the order being presented, 29 Dec 2026
function sOrder(ctx, t, IMG) {
  full(ctx, IMG.P3, t, S.C, { z0: 1.0, z1: 1.07, dur: S.D - S.C + 0.5, fx: 0.5, fy: 0.45, grad: 0.7 });
  const o = tIn(t, T90) * tOut(t, S.D); if (o > 0) stamp(ctx, '90 YAŞ', 290, 1075, 120, o, { rot: -0.03, sub: '28 dekabr' });
}
// D (s5–s6): young portrait
function sYoung(ctx, t, IMG) {
  full(ctx, IMG.P4, t, S.D, { z0: 1.0, z1: 1.1, dur: S.E - S.D + 0.5, fx: 0.5, fy: 0.4, grad: 0.8 });
  const o = tIn(t, TPED) * tOut(t, S.E); if (o > 0) stamp(ctx, 'PEDAQOJİ MƏKTƏB', cx, 235, 92, o, { rot: 0, sub: '1956-cı il' });
}
// E (s7): Opera and Ballet Theatre, Baku
function sOpera(ctx, t, IMG) {
  full(ctx, IMG.P5, t, S.E, { z0: 1.0, z1: 1.07, dur: S.L - S.E + 0.5, fx: 0.5, fy: 0.5, grad: 0.8 });
  const o = tIn(t, TOP - 0.1) * tOut(t, S.L); if (o > 0) stamp(ctx, 'OPERA TEATRI', cx, 250, 104, o, { rot: 0, sub: '1961-ci ildən' });
}
// L: end card
function sEnd(ctx, t, IMG) {
  const t0 = S.L;
  full(ctx, IMG.P6, t, t0, { z0: 1.02, z1: 1.1, dur: 6, fx: 0.5, fy: 0.1, dim: 0.22 });
  big(ctx, '@bilirdinizmi_az', cx, 330, 96, C.white, 1, { sw: 0.1 });
  const kB = pop(t, t0 + 0.1), kI = pop(t, t0 + 0.55);
  if (kB > 0) { ctx.save(); ctx.translate(cx - 215, 925); ctx.scale(kB, kB); ctx.rotate(-0.05);
    rrect(ctx, -195, -75, 390, 150, 40); ctx.fillStyle = C.chalk; ctx.fill(); outline(ctx, 6);
    ctx.save(); ctx.translate(-128, 4); ctx.beginPath(); ctx.moveTo(0, 30); ctx.bezierCurveTo(-60, -10, -40, -60, 0, -32); ctx.bezierCurveTo(40, -60, 60, -10, 0, 30);
    ctx.fillStyle = '#E8384F'; ctx.fill(); ctx.restore();
    text(ctx, 'BƏYƏN', 48, 24, font(64, 800, D), C.ink, 'center'); ctx.restore(); }
  if (kI > 0) { ctx.save(); ctx.translate(cx + 215, 925); ctx.scale(kI, kI); ctx.rotate(0.05);
    rrect(ctx, -195, -75, 390, 150, 40); ctx.fillStyle = C.gold; ctx.fill(); outline(ctx, 6);
    ctx.save(); ctx.translate(-115, 4); ctx.lineWidth = 12; ctx.strokeStyle = C.ink; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(-26, 0); ctx.lineTo(26, 0); ctx.moveTo(0, -26); ctx.lineTo(0, 26); ctx.stroke(); ctx.restore();
    text(ctx, 'İZLƏ', 40, 24, font(64, 800, D), C.ink, 'center'); ctx.restore(); }
  const kS = pop(t, t0 + 1.35);
  if (kS > 0) { ctx.save(); ctx.translate(cx, 1125); ctx.scale(Math.min(1, kS), Math.min(1, kS));
    rrect(ctx, -440, -88, 880, 176, 34); ctx.fillStyle = C.paper; ctx.fill(); outline(ctx, 5);
    ctx.save(); ctx.translate(-355, 0); envelope(ctx, 0, 0, 90); ctx.restore();
    text(ctx, 'Zeynəb Xanlarovanı', 45, -10, font(56, 800, UI), C.ink, 'center'); text(ctx, 'sevən anana göndər', 45, 56, font(56, 800, UI), C.ink, 'center'); ctx.restore(); }
}

M.film({
  fonts: [font(40, 800, D), font(40, 800, UI), font(40, 700, UI)],
  images: {"P1": "assets/P1.jpg", "P2": "assets/P2.jpg", "P3": "assets/P3.jpg", "P4": "assets/P4.jpg", "P5": "assets/P5.jpg", "P6": "assets/P6.jpg"},
  hits: HITS,
  draw(ctx, u, t, IMG) {
    const seq = [[0, sHook], [S.B, sMap], [S.C, sOrder], [S.D, sYoung], [S.E, sOpera], [S.L, sEnd]];
    let j = 1; while (j < seq.length && t >= seq[j][0] + 0.25) j++;
    if (j >= seq.length) sEnd(ctx, t, IMG);
    else dissolve(ctx, t, seq[j][0], () => seq[j - 1][1](ctx, t, IMG), () => seq[j][1](ctx, t, IMG), 0.45);
    subtitles(ctx, t);
  },
  post(ctx, u, t) { for (let i = 0; i < 90; i++) { ctx.fillStyle = `rgba(240,230,210,${0.01 + 0.015 * hash01(i, 9)})`;
    ctx.fillRect(hash01(i, Math.floor(t * 30)) * W, hash01(i + 5, Math.floor(t * 30) + 1) * H, 2, 2); } },
});
