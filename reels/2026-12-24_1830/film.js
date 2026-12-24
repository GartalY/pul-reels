// «Minimum əməkhaqqı 400 → 500 manat» — @bilirdinizmi_az 18:30 animated reel, Thu 24 Dec 2026 (trend), voice = Arif (raw mp3, highpass 60 + atempo 0.92 only).
// Decree 23 Dec 2026: 400 → 500 AZN gross from 1 Jan 2027; 130 AZN in 2018; net 436.50 in the private non-oil sector.
// CALM PACE (Gartal 22 Dec): 4 pictures + end card, one sentence per screen, one decoration per picture, slow Ken Burns, soft dissolves.
import * as M from './lib/motion.js';
const { W, H, FORMAT, E, prog, lerp, spring, SPRING, font, text, rrect, hash01, clamp, TAU } = M;

const TIMING = {"dur": 25.38, "chunks": [{"t0": 0.0, "text": "400 manatdan 500 manata!", "keys": ["500"], "w": 0, "t1": 2.901}, {"t0": 2.901, "text": "Yanvarın 1-dən Azərbaycanda|minimum əməkhaqqı artır.", "keys": ["minimum", "əməkhaqqı"], "w": 6, "t1": 6.937}, {"t0": 6.937, "text": "2018-ci ildə bu,|130 manat idi.", "keys": ["130"], "w": 12, "t1": 10.419}, {"t0": 10.419, "text": "Amma 500 manat vergi və|sığorta çıxılmamış məbləğdir.", "keys": ["vergi", "sığorta"], "w": 22, "t1": 14.568}, {"t0": 14.568, "text": "Özəl sektorda ələ təxminən|436 manat çatacaq.", "keys": ["436"], "w": 31, "t1": 18.78}, {"t0": 18.78, "text": "Bəyən və izlə —|hər gün bilmədiyin bir fakt!", "keys": ["Bəyən", "izlə", "fakt"], "w": 41, "t1": 25.38}], "words": [{"text": "Dörd", "start": 0.15, "end": 0.411}, {"text": "yüz", "start": 0.498, "end": 0.585}, {"text": "manatdan", "start": 0.672, "end": 1.28}, {"text": "beş", "start": 1.367, "end": 1.541}, {"text": "yüz", "start": 1.628, "end": 1.715}, {"text": "manata!", "start": 1.802, "end": 2.279}, {"text": "Yanvarın", "start": 3.001, "end": 3.457}, {"text": "birindən", "start": 3.543, "end": 4.065}, {"text": "Azərbaycanda", "start": 4.152, "end": 4.935}, {"text": "minimum", "start": 5.022, "end": 5.37}, {"text": "əməkhaqqı", "start": 5.457, "end": 5.978}, {"text": "artır.", "start": 6.109, "end": 6.376}, {"text": "İki", "start": 7.037, "end": 7.198}, {"text": "min", "start": 7.241, "end": 7.285}, {"text": "on", "start": 7.372, "end": 7.459}, {"text": "səkkizinci", "start": 7.502, "end": 8.067}, {"text": "ildə", "start": 8.198, "end": 8.502}, {"text": "bu,", "start": 8.589, "end": 8.85}, {"text": "yüz", "start": 8.893, "end": 8.98}, {"text": "otuz", "start": 9.024, "end": 9.285}, {"text": "manat", "start": 9.372, "end": 9.633}, {"text": "idi.", "start": 9.763, "end": 9.914}, {"text": "Amma", "start": 10.519, "end": 10.939}, {"text": "beş", "start": 11.113, "end": 11.287}, {"text": "yüz", "start": 11.33, "end": 11.461}, {"text": "manat", "start": 11.548, "end": 11.809}, {"text": "vergi", "start": 11.896, "end": 12.157}, {"text": "və", "start": 12.243, "end": 12.33}, {"text": "sığorta", "start": 12.417, "end": 12.765}, {"text": "çıxılmamış", "start": 12.852, "end": 13.374}, {"text": "məbləğdir.", "start": 13.461, "end": 14.016}, {"text": "Özəl", "start": 14.668, "end": 14.985}, {"text": "sektorda", "start": 15.028, "end": 15.55}, {"text": "ələ", "start": 15.593, "end": 15.811}, {"text": "təxminən", "start": 15.854, "end": 16.42}, {"text": "dörd", "start": 16.507, "end": 16.68}, {"text": "yüz", "start": 16.767, "end": 16.884}, {"text": "otuz", "start": 16.941, "end": 17.115}, {"text": "altı", "start": 17.202, "end": 17.376}, {"text": "manat", "start": 17.463, "end": 17.637}, {"text": "çatacaq.", "start": 17.724, "end": 18.178}, {"text": "Bəyən", "start": 18.88, "end": 19.378}, {"text": "və", "start": 19.465, "end": 19.552}, {"text": "izlə", "start": 19.639, "end": 20.074}, {"text": "—", "start": 20.335, "end": 20.364}, {"text": "hər", "start": 20.392, "end": 20.509}, {"text": "gün", "start": 20.596, "end": 20.857}, {"text": "bilmədiyin", "start": 20.943, "end": 21.465}, {"text": "bir", "start": 21.552, "end": 21.639}, {"text": "fakt!", "start": 21.726, "end": 22.276}]};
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
const S = { A: 0, B: C0(2), C: C0(3), D: C0(4), L: C0(5) };
const WH = (t, from, to) => [B(t), 'whoosh', 'whoosh', { len: 0.5, from, to, gain: 0.5 }];
const NOTE5 = wt(4), kmT0 = wt(35) - 0.1, kmT1 = wt(38) + 0.15;
const BARS = [['2018', 130], ['2019', 250], ['2022', 300], ['2023', 345], ['2025', 400], ['2027', 500]];
const barT = (i) => (i === 0 ? S.B + 0.15 : wt(15) + 0.2 + (i - 1) * 0.2);
const HITS = [
  [B(0.02), 'hook', 'thud'], [B(NOTE5 + 0.12), '5th note', 'thud'],
  WH(S.B, 900, 300), [B(barT(0)), '130', 'click'], ...[1, 2, 3, 4].map((i) => [B(barT(i)), 'bar ' + i, 'tick']),
  WH(S.C, 300, 900), [B(wt(26) - 0.05), 'vergi', 'click'],
  WH(S.D, 900, 300), ...[0, 1, 2, 3].map((i) => [B(lerp(kmT0, kmT1, i / 4)), 'net ' + i, 'tick']), [B(kmT1 + 0.02), '436,50', 'thud'],
  WH(S.L, 300, 900), [B(S.L + 0.15), 'BƏYƏN', 'click'], [B(S.L + 0.75), 'İZLƏ', 'click'], [B(S.L + 1.5), 'send line', 'tick'],
];

// A (s1–s2): four 100-manat notes, the 5th drops on "beş yüz"; hook on frame 0
// text leaves before the dissolve and arrives after it, so two headlines never overlap
const tIn = (t, a) => clamp((t - a - 0.05) / 0.2), tOut = (t, b) => 1 - clamp((t - (b - 0.36)) / 0.16);
function sHook(ctx, t, IMG) {
  full(ctx, IMG.P1, t, 0, { z0: 1.25, z1: 1.4, dur: 8, fx: 0.2, fy: 0.5, dim: 0.42, filt: 'blur(14px) saturate(1.3)' });
  const n = IMG.P1, w = 850, h = w * n.height / n.width, z = lerp(1, 1.05, E.inOutSine(clamp(t / 7.5)));
  ctx.save(); ctx.translate(cx, 905); ctx.scale(z, z); ctx.translate(-cx, -905);
  for (let i = 0; i < 5; i++) {
    const p = i < 4 ? 1 : E.outCubic(prog(t, NOTE5 - 0.2, NOTE5 + 0.15)); if (p <= 0) continue;
    ctx.save(); ctx.globalAlpha = Math.min(1, p * 2); ctx.translate(cx + (i - 2) * 9, 780 + i * 56 - (1 - p) * 260);
    ctx.rotate((hash01(i, 3) - 0.5) * 0.05 + (1 - p) * 0.12);
    ctx.shadowColor = 'rgba(0,0,0,0.55)'; ctx.shadowBlur = 26; ctx.shadowOffsetY = 10; ctx.drawImage(n, -w / 2, -h / 2, w, h); ctx.restore();
  }
  ctx.restore();
  const k = 1 + 0.05 * Math.exp(-t * 6), k5 = 1 + 0.12 * (t > NOTE5 ? Math.exp(-(t - NOTE5) * 5) : 0);
  const o = tOut(t, S.B); if (o > 0) {
  big(ctx, '400', cx - 300, 300, 190, C.white, k, { sw: 0.09, alpha: o });
  ctx.save(); ctx.globalAlpha = o; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; for (const [lw, col] of [[42, C.ink], [22, C.gold]]) { ctx.lineWidth = lw; ctx.strokeStyle = col; ctx.beginPath(); ctx.moveTo(cx - 65, 234); ctx.lineTo(cx + 60, 234); ctx.moveTo(cx + 18, 192); ctx.lineTo(cx + 60, 234); ctx.lineTo(cx + 18, 276); ctx.stroke(); } ctx.restore();
  big(ctx, '500', cx + 300, 300, 190, C.gold, k * k5, { sw: 0.09, alpha: o });
  big(ctx, 'MANAT', cx, 408, 82, C.white, k, { sw: 0.12, alpha: o });
  big(ctx, 'MİNİMUM ƏMƏKHAQQI', cx, 522, 82, C.white, k, { sw: 0.12, alpha: o }); }
}
// B (s3): growing bars 130 (2018) → 500 (2027)
function sBars(ctx, t, IMG) {
  full(ctx, IMG.P2, t, S.B, { z0: 1.05, z1: 1.15, dur: 5, fx: 0.42, fy: 0.5, dim: 0.5, filt: 'blur(5px)' });
  const o = tIn(t, S.B) * tOut(t, S.C); if (o <= 0) return;
  big(ctx, 'MİNİMUM ƏMƏKHAQQI', cx, 250, 82, C.white, 1, { sw: 0.1, alpha: o });
  big(ctx, 'manatla', cx, 325, 54, C.moon, 1, { fam: UI, wt: 700, sw: 0.12, alpha: o });
  const base = 1130, full5 = 640, bw = 132, gap = 28, x0 = cx - (6 * bw + 5 * gap) / 2;
  ctx.save(); ctx.globalAlpha = o; ctx.fillStyle = C.chalk; ctx.fillRect(x0 - 14, base, 6 * bw + 5 * gap + 28, 6);
  BARS.forEach(([yr, v], i) => {
    const p = E.outCubic(prog(t, barT(i) - 0.05, barT(i) + 0.55)), x = x0 + i * (bw + gap), h = full5 * v / 500 * p, hi = i === 0 || i === 5;
    if (h > 2) { rrect(ctx, x, base - h, bw, h, Math.min(14, h / 2)); ctx.fillStyle = hi ? C.gold : '#7FA6A0'; ctx.globalAlpha = o; ctx.fill(); }
    if (p > 0.02) big(ctx, String(Math.round(v * p)), x + bw / 2, base - h - 20, hi ? 78 : 62, hi ? C.gold : C.white, 1, { sw: 0.12, alpha: o * Math.min(1, p * 3) });
    big(ctx, yr, x + bw / 2, base + 66, 54, C.white, 1, { fam: UI, wt: 700, sw: 0.12, alpha: o });
  }); ctx.restore();
}
// C (s4): calculator + manat; small photo → large feathered band on its own blurred copy
let band = null;
function sTax(ctx, t, IMG) {
  const im = IMG.P3; full(ctx, im, t, S.C, { z0: 1.1, z1: 1.18, dur: 5, fx: 0.6, dim: 0.25, filt: 'blur(26px)' });
  const y0 = 330, bh = 930; if (!band) { band = document.createElement('canvas'); band.width = W; band.height = bh; }
  const g = band.getContext('2d'), p = E.inOutSine(clamp((t - S.C + 0.25) / 4.8)), sc = bh / im.height * lerp(1.0, 1.05, p);
  g.globalCompositeOperation = 'source-over'; g.clearRect(0, 0, W, bh); g.drawImage(im, (W - im.width * sc) * lerp(0.62, 0.92, p), (bh - im.height * sc) / 2, im.width * sc, im.height * sc);
  g.globalCompositeOperation = 'destination-in'; const m = g.createLinearGradient(0, 0, 0, bh); m.addColorStop(0, 'rgba(0,0,0,0)'); m.addColorStop(0.1, '#000'); m.addColorStop(0.92, '#000'); m.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = m; g.fillRect(0, 0, W, bh);
  ctx.drawImage(band, 0, y0);
  stamp(ctx, 'VERGİ + SIĞORTA', cx, 262, 92, pop(t, wt(26) - 0.1) * (tOut(t, S.D) >= 1 ? 1 : tOut(t, S.D)), { sub: 'hələ çıxılmayıb' });
}
// D (s5): wallet with manat → take-home counter 500 → 436,50
function sNet(ctx, t, IMG) {
  full(ctx, IMG.P4, t, S.D, { z0: 1.0, z1: 1.1, dur: 5, fx: 0.33, fy: 0.5 });
  const p = E.outCubic(prog(t, kmT0, kmT1)), v = 500 - 63.5 * p, k = Math.min(1, pop(t, wt(33) - 0.1)), o = tOut(t, S.L);
  const str = (p >= 1 ? '436,50' : String(Math.round(v)));
  big(ctx, str + '\u00a0MANAT', cx, 290, 136, C.gold, k * (1 + 0.06 * Math.exp(-Math.max(0, t - kmT1) * 7) * (t > kmT1)), { sw: 0.1, alpha: o });
  big(ctx, 'ələ çatan · özəl qeyri-neft sektoru', cx, 385, 56, C.white, Math.min(1, pop(t, kmT1 - 0.1)), { fam: UI, wt: 700, sw: 0.16, alpha: o });
}
// L: end card
function sEnd(ctx, t, IMG) {
  const t0 = S.L;
  full(ctx, IMG.P4, t, t0, { z0: 1.1, z1: 1.2, dur: 6.5, fx: 0.33, fy: 0.5, dim: 0.55, filt: 'blur(9px)' });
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
    text(ctx, 'Yeni işə başlayan', 45, -10, font(56, 800, UI), C.ink, 'center'); text(ctx, 'dostuna göndər', 45, 56, font(56, 800, UI), C.ink, 'center'); ctx.restore(); }
}

M.film({
  fonts: [font(40, 800, D), font(40, 800, UI), font(40, 700, UI)],
  images: {"P1": "assets/P1.jpg", "P2": "assets/P2.jpg", "P3": "assets/P3.jpg", "P4": "assets/P4.jpg"},
  hits: HITS,
  draw(ctx, u, t, IMG) {
    const seq = [[0, sHook], [S.B, sBars], [S.C, sTax], [S.D, sNet], [S.L, sEnd]];
    let j = 1; while (j < seq.length && t >= seq[j][0] + 0.25) j++;
    if (j >= seq.length) sEnd(ctx, t, IMG);
    else dissolve(ctx, t, seq[j][0], () => seq[j - 1][1](ctx, t, IMG), () => seq[j][1](ctx, t, IMG), 0.45);
    subtitles(ctx, t);
  },
  post(ctx, u, t) { for (let i = 0; i < 90; i++) { ctx.fillStyle = `rgba(240,230,210,${0.01 + 0.015 * hash01(i, 9)})`;
    ctx.fillRect(hash01(i, Math.floor(t * 30)) * W, hash01(i + 5, Math.floor(t * 30) + 1) * H, 2, 2); } },
});
