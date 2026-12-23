// «Tolunay 2018-dən bəri Yerə belə yaxın olmayıb» — @bilirdinizmi_az 18:30 animated reel, Wed 23 Dec 2026 (trend), voice = Arif (ElevenLabs, atempo 0.92, 0.35 s sentence pauses).
// Superay: full 24 Dec 05:28 Baku, perigee ~12:30 Baku ~356 650 km = closest full moon since 2018; Baku moonrise 23 Dec 16:21; horizon "giant moon" = illusion.
// CALM PACE (Gartal 22 Dec): 4 photos + end card, one sentence per screen, one decoration per photo, slow Ken Burns, soft dissolves.
import * as M from './lib/motion.js';
const { W, H, FORMAT, E, prog, lerp, spring, SPRING, font, text, rrect, hash01, clamp, TAU } = M;

const TIMING = {"dur": 26.11, "chunks": [{"t0": 0.0, "text": "Tolunay 2018-dən bəri|Yerə belə yaxın olmayıb!", "keys": ["2018-dən", "yaxın"], "w": 0, "t1": 4.353}, {"t0": 4.353, "text": "Bu gecə ilin son superayıdır.", "keys": ["superayıdır"], "w": 10, "t1": 6.963}, {"t0": 6.963, "text": "Bakıda Ay artıq səmadadır.", "keys": ["Bakıda"], "w": 15, "t1": 9.574}, {"t0": 9.574, "text": "Sabah səhər tam dolu olacaq.", "keys": ["tam", "dolu"], "w": 19, "t1": 11.837}, {"t0": 11.837, "text": "Günorta məsafə təxminən|357 min kilometr olacaq.", "keys": ["357", "min"], "w": 24, "t1": 16.187}, {"t0": 16.187, "text": "Amma üfüqdə nəhəng görünən|Ay gözün aldanmasıdır.", "keys": ["aldanmasıdır"], "w": 34, "t1": 20.624}, {"t0": 20.624, "text": "Bəyən və izlə —|hər gün bilmədiyin bir fakt!", "keys": ["Bəyən", "izlə", "fakt"], "w": 41, "t1": 26.11}], "words": [{"text": "Tolunay", "start": 0.15, "end": 0.672}, {"text": "iki", "start": 0.846, "end": 0.933}, {"text": "min", "start": 1.02, "end": 1.107}, {"text": "on", "start": 1.193, "end": 1.237}, {"text": "səkkizdən", "start": 1.28, "end": 1.889}, {"text": "bəri", "start": 1.918, "end": 2.15}, {"text": "Yerə", "start": 2.237, "end": 2.498}, {"text": "belə", "start": 2.672, "end": 2.933}, {"text": "yaxın", "start": 2.976, "end": 3.28}, {"text": "olmayıb!", "start": 3.367, "end": 4.063}, {"text": "Bu", "start": 4.413, "end": 4.456}, {"text": "gecə", "start": 4.543, "end": 4.891}, {"text": "ilin", "start": 5.065, "end": 5.326}, {"text": "son", "start": 5.499, "end": 5.673}, {"text": "superayıdır.", "start": 5.76, "end": 6.673}, {"text": "Bakıda", "start": 7.023, "end": 7.545}, {"text": "Ay", "start": 7.718, "end": 7.892}, {"text": "artıq", "start": 7.979, "end": 8.24}, {"text": "səmadadır.", "start": 8.327, "end": 9.284}, {"text": "Sabah", "start": 9.634, "end": 9.894}, {"text": "səhər", "start": 9.981, "end": 10.329}, {"text": "tam", "start": 10.503, "end": 10.764}, {"text": "dolu", "start": 10.808, "end": 11.025}, {"text": "olacaq.", "start": 11.068, "end": 11.547}, {"text": "Günorta", "start": 11.897, "end": 12.332}, {"text": "məsafə", "start": 12.376, "end": 12.854}, {"text": "təxminən", "start": 12.897, "end": 13.55}, {"text": "üç", "start": 13.593, "end": 13.724}, {"text": "yüz", "start": 13.767, "end": 13.897}, {"text": "əlli", "start": 13.984, "end": 14.071}, {"text": "yeddi", "start": 14.158, "end": 14.419}, {"text": "min", "start": 14.506, "end": 14.593}, {"text": "kilometr", "start": 14.68, "end": 15.115}, {"text": "olacaq.", "start": 15.158, "end": 15.897}, {"text": "Amma", "start": 16.247, "end": 16.421}, {"text": "üfüqdə", "start": 16.508, "end": 17.03}, {"text": "nəhəng", "start": 17.117, "end": 17.552}, {"text": "görünən", "start": 17.595, "end": 18.074}, {"text": "Ay", "start": 18.16, "end": 18.334}, {"text": "gözün", "start": 18.682, "end": 18.943}, {"text": "aldanmasıdır.", "start": 19.03, "end": 20.64}, {"text": "Bəyən", "start": 20.684, "end": 21.075}, {"text": "və", "start": 21.249, "end": 21.336}, {"text": "izlə", "start": 21.423, "end": 21.858}, {"text": "hər", "start": 22.263, "end": 22.38}, {"text": "gün", "start": 22.466, "end": 22.727}, {"text": "bilmədiyin", "start": 22.814, "end": 23.336}, {"text": "bir", "start": 23.423, "end": 23.51}, {"text": "fakt!", "start": 23.597, "end": 24.206}]};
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
  const sz2 = Math.max(48, size * 0.46);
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
    if (lines.length <= 2 || size < 50) break; size -= 4;
  }
  if (brk > 0) { const n = ch.text.slice(0, brk).split(' ').length; lines = [words.slice(0, n), words.slice(n)];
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
const S = { A: 0, B: C0(2), C: C0(4), D: C0(5), L: C0(6) };
const WH = (t, from, to) => [B(t), 'whoosh', 'whoosh', { len: 0.5, from, to, gain: 0.5 }];
const kmT0 = wt(27) - 0.05, kmT1 = wt(32) + 0.1;
const HITS = [
  [B(0.02), 'hook', 'thud'],
  WH(S.B, 900, 300), [B(wt(19) - 0.05), '05:28', 'click'],
  WH(S.C, 300, 900), ...[0, 1, 2, 3, 4].map((i) => [B(lerp(kmT0, kmT1, i / 4)), 'km ' + i, 'tick']), [B(kmT1 + 0.02), '357', 'thud'],
  WH(S.D, 900, 300), [B(wt(39) - 0.05), 'illusion', 'click'],
  WH(S.L, 300, 900), [B(S.L + 0.05), 'BƏYƏN', 'click'], [B(S.L + 0.6), 'İZLƏ', 'click'], [B(S.L + 1.3), 'send line', 'tick'],
];

// A (0 → s3): the supermoon itself; hook on frame 0
function sHook(ctx, t, IMG) {
  full(ctx, IMG.P1, t, 0, { z0: 1.0, z1: 1.1, dur: 7, fx: 0.5, fy: 0.5, grad: 0.6 });
  const k = 1 + 0.06 * Math.exp(-t * 6);
  big(ctx, '2018-DƏN BƏRİ', cx, 300, 128, C.gold, k, { sw: 0.1 });
  big(ctx, 'ƏN YAXIN TOLUNAY', cx, 440, 96, C.white, k, { sw: 0.12 });
  big(ctx, 'SUPERAY · BU GECƏ', cx, 545, 62, C.moon, 1, { fam: UI, wt: 700, sw: 0.16 });
}
// B (s3–s4): Baku, the Moon already up → TAM DOLU 05:28
function sBaku(ctx, t, IMG) {
  full(ctx, IMG.P2, t, S.B, { z0: 1.0, z1: 1.12, dur: 3.2, fx: 0.4, fx1: 0.97, fy: 0.5, fy1: 0.4, filt: 'brightness(1.3)' });
  const kS = pop(t, wt(19) - 0.1), kL = Math.min(1, pop(t, S.B + 0.25)) * (1 - clamp((t - (wt(19) - 0.3)) / 0.25));
  label(ctx, 'BAKI', 'Ay doğdu · 16:21', kL, 1105);
  stamp(ctx, 'TAM DOLU · 05:28', cx, 900, 92, kS, { sub: 'sabah, 24 dekabr' });
}
// C (s5): Earth and Moon → 357 000 km counter
function sDist(ctx, t, IMG) {
  full(ctx, IMG.P3, t, S.C, { z0: 1.0, z1: 1.1, dur: 4.8, fx: 0.5, fy: 0.5 });
  const p = E.outCubic(prog(t, kmT0, kmT1)), v = Math.round(357 * p);
  const k = Math.min(1, pop(t, kmT0 - 0.15)), k2 = Math.min(1, pop(t, S.C + 0.3));
  big(ctx, `${Math.max(1, v)}\u00a0000 KM`, cx, 820, 150, C.gold, k * (1 + 0.06 * Math.exp(-Math.max(0, t - kmT1) * 7) * (t > kmT1)), { sw: 0.08 });
  big(ctx, 'Yer ↔ Ay · 24 dekabr, günorta', cx, 930, 58, C.white, k2, { fam: UI, wt: 700, sw: 0.16 });
}
// D (s6): moon on the horizon → OPTİK İLLÜZİYA
function sRise(ctx, t, IMG) {
  full(ctx, IMG.P4, t, S.D, { z0: 1.0, z1: 1.2, dur: 4.8, fx: 0.5, fy: 0.3, fy1: 0.22, filt: 'brightness(1.35)' });
  stamp(ctx, 'OPTİK İLLÜZİYA', cx, 860, 96, pop(t, wt(39) - 0.1), { sub: 'Ayın ölçüsü dəyişmir', rot: 0.03 });
}
// L: end card
function sEnd(ctx, t, IMG) {
  const t0 = S.L;
  full(ctx, IMG.P1, t, t0, { z0: 1.15, z1: 1.3, dur: 6, fx: 0.5, fy: 0.5, dim: 0.5, filt: 'blur(10px)' });
  big(ctx, '@bilirdinizmi_az', cx, 560, 96, C.white, 1, { sw: 0.1 });
  const kB = pop(t, t0 - 0.05), kI = pop(t, t0 + 0.55);
  if (kB > 0) { ctx.save(); ctx.translate(cx - 215, 780); ctx.scale(kB, kB); ctx.rotate(-0.05);
    rrect(ctx, -195, -75, 390, 150, 40); ctx.fillStyle = C.chalk; ctx.fill(); outline(ctx, 6);
    ctx.save(); ctx.translate(-128, 4); ctx.beginPath(); ctx.moveTo(0, 30); ctx.bezierCurveTo(-60, -10, -40, -60, 0, -32); ctx.bezierCurveTo(40, -60, 60, -10, 0, 30);
    ctx.fillStyle = '#E8384F'; ctx.fill(); ctx.restore();
    text(ctx, 'BƏYƏN', 48, 24, font(64, 800, D), C.ink, 'center'); ctx.restore(); }
  if (kI > 0) { ctx.save(); ctx.translate(cx + 215, 780); ctx.scale(kI, kI); ctx.rotate(0.05);
    rrect(ctx, -195, -75, 390, 150, 40); ctx.fillStyle = C.gold; ctx.fill(); outline(ctx, 6);
    ctx.save(); ctx.translate(-115, 4); ctx.lineWidth = 12; ctx.strokeStyle = C.ink; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(-26, 0); ctx.lineTo(26, 0); ctx.moveTo(0, -26); ctx.lineTo(0, 26); ctx.stroke(); ctx.restore();
    text(ctx, 'İZLƏ', 40, 24, font(64, 800, D), C.ink, 'center'); ctx.restore(); }
  const kS = pop(t, t0 + 1.35);
  if (kS > 0) { ctx.save(); ctx.translate(cx, 1010); ctx.scale(Math.min(1, kS), Math.min(1, kS));
    rrect(ctx, -440, -88, 880, 176, 34); ctx.fillStyle = C.paper; ctx.fill(); outline(ctx, 5);
    ctx.save(); ctx.translate(-355, 0); envelope(ctx, 0, 0, 90); ctx.restore();
    text(ctx, 'Səmanı sevən', 45, -10, font(56, 800, UI), C.ink, 'center'); text(ctx, 'dostuna göndər', 45, 56, font(56, 800, UI), C.ink, 'center'); ctx.restore(); }
}

M.film({
  fonts: [font(40, 800, D), font(40, 800, UI), font(40, 700, UI)],
  images: {"P1": "assets/P1.jpg", "P2": "assets/P2.jpg", "P3": "assets/P3.jpg", "P4": "assets/P4.jpg"},
  hits: HITS,
  draw(ctx, u, t, IMG) {
    const seq = [[0, sHook], [S.B, sBaku], [S.C, sDist], [S.D, sRise], [S.L, sEnd]];
    let j = 1; while (j < seq.length && t >= seq[j][0] + 0.25) j++;
    if (j >= seq.length) sEnd(ctx, t, IMG);
    else dissolve(ctx, t, seq[j][0], () => seq[j - 1][1](ctx, t, IMG), () => seq[j][1](ctx, t, IMG), 0.45);
    subtitles(ctx, t);
  },
  post(ctx, u, t) { for (let i = 0; i < 90; i++) { ctx.fillStyle = `rgba(240,230,210,${0.01 + 0.015 * hash01(i, 9)})`;
    ctx.fillRect(hash01(i, Math.floor(t * 30)) * W, hash01(i + 5, Math.floor(t * 30) + 1) * H, 2, 2); } },
});
