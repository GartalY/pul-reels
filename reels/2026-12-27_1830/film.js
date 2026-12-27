// «Aydın Süleymanlı – Maqnus Karlsen: 5:46» — @bilirdinizmi_az 18:30 animated reel, Sun 27 Dec 2026 (trend), voice = Arif (raw mp3, highpass 60 + atempo 0.92 only).
// World Rapid Ch., Istanbul, 26 Dec 2026, round 5: draw. Carlsen spent 5:46 of 15:00 on one move (World Chess). Day 1: both 4/5. June (Hong Kong, team ch.): Süleymanlı won.
// CALM PACE (Gartal 22 Dec): 4 pictures + end card, one sentence per screen, one decoration per picture, slow Ken Burns, soft dissolves.
import * as M from './lib/motion.js';
const { W, H, FORMAT, E, prog, lerp, spring, SPRING, font, text, rrect, hash01, clamp, TAU } = M;

const TIMING = {"dur": 28.06, "chunks": [{"t0": 0.0, "text": "5 dəqiqə 46 saniyə!", "keys": ["5 dəqiqə", "46 saniyə"], "w": 0, "t1": 2.756}, {"t0": 2.756, "text": "Maqnus Karlsen bir gediş üçün|bu qədər fikirləşdi.", "keys": ["Maqnus", "Karlsen"], "w": 5, "t1": 6.332}, {"t0": 6.332, "text": "Rəqibi 21 yaşlı bakılı|Aydın Süleymanlı idi.", "keys": ["Aydın", "Süleymanlı"], "w": 13, "t1": 10.54}, {"t0": 10.54, "text": "Dünən İstanbulda,|sürətli şahmat üzrə", "keys": ["İstanbulda", "sürətli", "şahmat"], "w": 21, "t1": 12.998}, {"t0": 12.998, "text": "dünya çempionatında|heç-heçə etdilər.", "keys": ["heç-heçə"], "w": 26, "t1": 15.757}, {"t0": 15.757, "text": "İlk gündən sonra|xalları bərabər idi.", "keys": ["bərabər"], "w": 30, "t1": 18.544}, {"t0": 18.544, "text": "İyunda isə Aydın|Karlseni udmuşdu!", "keys": ["udmuşdu"], "w": 36, "t1": 21.887}, {"t0": 21.887, "text": "Bəyən və izlə —|hər gün bilmədiyin bir fakt!", "keys": ["Bəyən", "izlə", "fakt"], "w": 41, "t1": 28.06}], "words": [{"text": "Beş", "start": 0.15, "end": 0.498}, {"text": "dəqiqə", "start": 0.585, "end": 1.02}, {"text": "qırx", "start": 1.063, "end": 1.28}, {"text": "altı", "start": 1.367, "end": 1.628}, {"text": "saniyə!", "start": 1.715, "end": 2.213}, {"text": "Maqnus", "start": 2.856, "end": 3.307}, {"text": "Karlsen", "start": 3.393, "end": 3.915}, {"text": "bir", "start": 4.002, "end": 4.176}, {"text": "gediş", "start": 4.263, "end": 4.524}, {"text": "üçün", "start": 4.567, "end": 4.698}, {"text": "bu", "start": 4.785, "end": 4.828}, {"text": "qədər", "start": 4.872, "end": 5.103}, {"text": "fikirləşdi.", "start": 5.133, "end": 5.735}, {"text": "Rəqibi", "start": 6.432, "end": 6.985}, {"text": "iyirmi", "start": 7.246, "end": 7.55}, {"text": "bir", "start": 7.593, "end": 7.68}, {"text": "yaşlı", "start": 7.767, "end": 8.115}, {"text": "bakılı", "start": 8.246, "end": 8.637}, {"text": "Aydın", "start": 8.724, "end": 9.072}, {"text": "Süleymanlı", "start": 9.159, "end": 9.68}, {"text": "idi.", "start": 9.811, "end": 9.887}, {"text": "Dünən", "start": 10.64, "end": 10.924}, {"text": "İstanbulda,", "start": 10.967, "end": 11.88}, {"text": "sürətli", "start": 11.967, "end": 12.402}, {"text": "şahmat", "start": 12.489, "end": 12.837}, {"text": "üzrə", "start": 12.88, "end": 13.054}, {"text": "dünya", "start": 13.098, "end": 13.359}, {"text": "çempionatında", "start": 13.446, "end": 14.228}, {"text": "heç-heçə", "start": 14.315, "end": 14.707}, {"text": "etdilər.", "start": 14.75, "end": 15.045}, {"text": "İlk", "start": 15.857, "end": 16.08}, {"text": "gündən", "start": 16.124, "end": 16.428}, {"text": "sonra", "start": 16.515, "end": 16.776}, {"text": "xalları", "start": 16.863, "end": 17.211}, {"text": "bərabər", "start": 17.298, "end": 17.733}, {"text": "idi.", "start": 17.863, "end": 17.954}, {"text": "İyunda", "start": 18.644, "end": 19.063}, {"text": "isə", "start": 19.15, "end": 19.411}, {"text": "Aydın", "start": 19.672, "end": 20.107}, {"text": "Karlseni", "start": 20.28, "end": 20.802}, {"text": "udmuşdu!", "start": 20.889, "end": 21.322}, {"text": "Bəyən", "start": 21.987, "end": 22.48}, {"text": "və", "start": 22.567, "end": 22.654}, {"text": "izlə", "start": 22.741, "end": 23.089}, {"text": "—", "start": 23.437, "end": 23.466}, {"text": "hər", "start": 23.495, "end": 23.698}, {"text": "gün", "start": 23.785, "end": 23.959}, {"text": "bilmədiyin", "start": 24.133, "end": 24.654}, {"text": "bir", "start": 24.741, "end": 24.828}, {"text": "fakt!", "start": 24.915, "end": 25.461}]};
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
const S = { A: 0, B: C0(2), C: C0(3), D: C0(5), L: C0(7) };
const WH = (t, from, to) => [B(t), 'whoosh', 'whoosh', { len: 0.5, from, to, gain: 0.5 }];
const T2 = wt(5) - 0.1, TB = wt(8), TJ = C0(6) - 0.05, KH = wt(28) - 0.3, TW = wt(39);
const HITS = [
  [B(0.02), 'hook', 'thud'], [B(0.75), 'saat', 'tick'], [B(1.75), 'saat', 'tick'], [B(3.75), 'saat', 'tick'], [B(4.75), 'saat', 'tick'],
  WH(S.B, 900, 300), WH(S.C, 300, 900), [B(KH), 'heç-heçə', 'thud'],
  WH(S.D, 900, 300), [B(wt(34)), '4 – 4', 'click'], [B(TW), '1 – 0', 'thud'],
  WH(S.L, 300, 900), [B(S.L + 0.15), 'BƏYƏN', 'click'], [B(S.L + 0.75), 'İZLƏ', 'click'], [B(S.L + 1.5), 'send line', 'tick'],
];
const tIn = (t, a) => clamp((t - a - 0.05) / 0.2), tOut = (t, b) => 1 - clamp((t - (b - 0.36)) / 0.16);
const NB = '\u00a0';
function shade(ctx, y1, k, o) { const g = ctx.createLinearGradient(0, 0, 0, y1); g.addColorStop(0, `rgba(3,8,16,${k})`); g.addColorStop(0.7, `rgba(3,8,16,${k * 0.75})`); g.addColorStop(1, 'rgba(3,8,16,0)'); ctx.save(); ctx.globalAlpha = o; ctx.fillStyle = g; ctx.fillRect(0, 0, W, y1); ctx.restore(); }
function tag(ctx, str, y, size, o, fg = C.ink, bg = C.gold) { if (o <= 0) return; ctx.save(); ctx.globalAlpha = o; ctx.font = font(size, 800, D); const w = ctx.measureText(str).width + size; rrect(ctx, cx - w / 2, y, w, size * 1.45, 22); ctx.fillStyle = bg; ctx.fill(); outline(ctx, 6); text(ctx, str, cx, y + size * 1.08, font(size, 800, D), fg, 'center'); ctx.restore(); }

// A (s1–s2): Carlsen at the board; the clock 5:46 on frame 0, then how much of the 15 minutes it was
function sHook(ctx, t, IMG) {
  full(ctx, IMG.P1, t, 0, { z0: 1.0, z1: 1.1, dur: S.B + 0.5, fx: 0.46, fy: 0.62, grad: 0.4 });
  const o = tOut(t, S.B); if (o <= 0) return;
  const k = 1 + 0.05 * Math.exp(-t * 6);
  big(ctx, '5:46', cx, 335, 270, C.gold, k, { sw: 0.07, alpha: o });
  const o1 = o * (1 - clamp((t - T2) / 0.2)), o2 = o * clamp((t - T2 - 0.15) / 0.25);
  tag(ctx, 'KARLSENİN 1 GEDİŞİ', 385, 76, o1);
  if (o2 > 0) { const x = 90, w = W - 180, y = 385, h = 74, p = E.inOutCubic(prog(t, T2 + 0.3, TB + 0.5)) * 346 / 900;
    ctx.save(); ctx.globalAlpha = o2; rrect(ctx, x, y, w, h, 20); ctx.fillStyle = 'rgba(244,238,226,0.92)'; ctx.fill();
    ctx.save(); rrect(ctx, x, y, w, h, 20); ctx.clip(); ctx.fillStyle = C.gold; ctx.fillRect(x, y, w * p, h); ctx.restore(); rrect(ctx, x, y, w, h, 20); outline(ctx, 6); ctx.restore();
    big(ctx, 'OYUN VAXTI: 15 DƏQİQƏ', cx, 545, 74, C.white, 1, { sw: 0.12, alpha: o2 }); }
}
// B (s3): Aydın Süleymanlı thinking at the board
function sAydin(ctx, t, IMG) {
  full(ctx, IMG.P2, t, S.B, { z0: 1.0, z1: 1.08, dur: S.C - S.B + 0.5, fx: 0.5, fy: 0.1, grad: 0.5 });
  label(ctx, 'AYDIN SÜLEYMANLI', '21 yaş · Bakı', tIn(t, S.B + 0.2) * tOut(t, S.C), 1110);
}
// C (s4): the playing hall in Istanbul, the draw
function sHall(ctx, t, IMG) {
  full(ctx, IMG.P3, t, S.C, { z0: 1.0, z1: 1.08, dur: S.D - S.C + 0.5, fx: 0.7, fx1: 0.95, fy: 0.5, grad: 0.8 });
  const o = tIn(t, S.C) * tOut(t, S.D); if (o <= 0) return; shade(ctx, 640, 0.5, o);
  big(ctx, 'İSTANBUL', cx, 270, 150, C.white, 1, { sw: 0.09, alpha: o }); big(ctx, 'dünya çempionatı, 5-ci tur', cx, 365, 72, C.gold, 1, { fam: UI, wt: 700, sw: 0.13, alpha: o });
  const q = E.outCubic(prog(t, KH, KH + 0.35)); if (q > 0) { tag(ctx, 'HEÇ-HEÇƏ', 430, 104, o * q); }
}
// D (s5–s6): Aydın's portrait; day-1 score, then the June win
function board(ctx, head, a, b, o, win) { if (o <= 0) return; ctx.save(); ctx.globalAlpha = o;
  const x = 60, y = 830, w = W - 120, h = 350; rrect(ctx, x, y, w, h, 30); ctx.fillStyle = 'rgba(3,8,16,0.82)'; ctx.fill();
  ctx.fillStyle = C.gold; ctx.fillRect(x + 30, y, w - 60, 8); text(ctx, head, cx, y + 82, font(62, 800, D), C.gold, 'center');
  [['SÜLEYMANLI', a, 0], ['KARLSEN', b, 1]].forEach(([n, v, i]) => { const yy = y + 190 + i * 108; if (win && i === 0) { rrect(ctx, x + 24, yy - 74, w - 48, 98, 18); ctx.fillStyle = C.gold; ctx.fill(); }
    const col = win && i === 0 ? C.ink : C.white; text(ctx, n, x + 60, yy, font(72, 800, D), col, 'left'); text(ctx, v, x + w - 60, yy, font(82, 800, D), col, 'right'); });
  ctx.restore(); }
function sScore(ctx, t, IMG) {
  full(ctx, IMG.P4, t, S.D, { z0: 1.0, z1: 1.08, dur: S.L - S.D + 0.5, fx: 0.42, fy: 0.0, grad: 0.4 });
  const o = tIn(t, S.D) * tOut(t, S.L), x = clamp((t - TJ) / 0.25);
  board(ctx, 'İLK GÜN: 5 OYUN', '4 xal', '4 xal', o * (1 - x), false);
  board(ctx, 'İYUN, HONKONQ', t > TW ? '1' : '–', t > TW ? '0' : '–', o * x, t > TW);
}
// L: end card
function sEnd(ctx, t, IMG) {
  const t0 = S.L;
  full(ctx, IMG.P5, t, t0, { z0: 1.02, z1: 1.1, dur: 6, fx: 0.5, fy: 0.3, dim: 0.34 });
  big(ctx, '@bilirdinizmi_az', cx, 560, 96, C.white, 1, { sw: 0.1 });
  const kB = pop(t, t0 + 0.1), kI = pop(t, t0 + 0.55);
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
    text(ctx, 'Şahmat oynayan', 45, -10, font(56, 800, UI), C.ink, 'center'); text(ctx, 'dostuna göndər', 45, 56, font(56, 800, UI), C.ink, 'center'); ctx.restore(); }
}

M.film({
  fonts: [font(40, 800, D), font(40, 800, UI), font(40, 700, UI)],
  images: {"P1": "assets/P1.jpg", "P2": "assets/P2.jpg", "P3": "assets/P3.jpg", "P4": "assets/P4.jpg", "P5": "assets/P5.jpg"},
  hits: HITS,
  draw(ctx, u, t, IMG) {
    const seq = [[0, sHook], [S.B, sAydin], [S.C, sHall], [S.D, sScore], [S.L, sEnd]];
    let j = 1; while (j < seq.length && t >= seq[j][0] + 0.25) j++;
    if (j >= seq.length) sEnd(ctx, t, IMG);
    else dissolve(ctx, t, seq[j][0], () => seq[j - 1][1](ctx, t, IMG), () => seq[j][1](ctx, t, IMG), 0.45);
    subtitles(ctx, t);
  },
  post(ctx, u, t) { for (let i = 0; i < 90; i++) { ctx.fillStyle = `rgba(240,230,210,${0.01 + 0.015 * hash01(i, 9)})`;
    ctx.fillRect(hash01(i, Math.floor(t * 30)) * W, hash01(i + 5, Math.floor(t * 30) + 1) * H, 2, 2); } },
});
