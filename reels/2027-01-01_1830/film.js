// Eldəniz Zeynalov, born New Year's night 1936/37, named by Səməd Vurğun — @bilirdinizmi_az 18:30, Fri 1 Jan 2027 (trend), voice = Arif (raw mp3, highpass 60 + atempo 0.92 only).
// He has died: "olardı", never "90 yaşında". No photo is labelled with a film title or a year of its own.
// CALM PACE (Gartal 22 Dec): 5 pictures, one sentence per screen, one decoration per picture, slow Ken Burns, soft dissolves.
import * as M from './lib/motion.js';
const { W, H, FORMAT, E, prog, lerp, spring, SPRING, font, text, rrect, hash01, clamp, TAU } = M;

const TIMING = {"dur": 28.92, "chunks": [{"t0": 0.0, "text": "90 il əvvəl,|Yeni il gecəsi doğulan", "keys": ["90 il"], "w": 0, "t1": 2.659}, {"t0": 2.659, "text": "Eldəniz Zeynalovun adını|Səməd Vurğun qoyub!", "keys": ["Eldəniz", "Zeynalovun", "Səməd", "Vurğun"], "w": 7, "t1": 6.123}, {"t0": 6.123, "text": "Bu sevimli aktyor|13 yaşında səhnəyə çıxdı,", "keys": ["13 yaşında"], "w": 13, "t1": 9.307}, {"t0": 9.307, "text": "«Bir cənub şəhərində» filmindəki|Tofiq rolu ilə isə məşhurlaşdı.", "keys": ["Tofiq"], "w": 21, "t1": 13.693}, {"t0": 13.693, "text": "Bu gün onun|90 yaşı tamam olardı.", "keys": ["90 yaşı"], "w": 30, "t1": 16.689}, {"t0": 16.689, "text": "Dostu, aktyor Mikayıl Mirzə də|yanvarın 1-də,", "keys": ["Mikayıl", "Mirzə"], "w": 37, "t1": 20.284}, {"t0": 20.284, "text": "düz 10 il sonra|doğulmuşdu.", "keys": ["10 il"], "w": 44, "t1": 22.559}, {"t0": 22.559, "text": "Bəyən və izlə —|hər gün bilmədiyin bir fakt!", "keys": ["Bəyən", "izlə", "fakt"], "w": 49, "t1": 28.92}], "words": [{"text": "Doxsan", "start": 0.15, "end": 0.585}, {"text": "il", "start": 0.672, "end": 0.759}, {"text": "əvvəl,", "start": 0.846, "end": 1.454}, {"text": "Yeni", "start": 1.498, "end": 1.715}, {"text": "il", "start": 1.759, "end": 1.802}, {"text": "gecəsi", "start": 1.889, "end": 2.237}, {"text": "doğulan", "start": 2.324, "end": 2.672}, {"text": "Eldəniz", "start": 2.759, "end": 3.193}, {"text": "Zeynalovun", "start": 3.237, "end": 3.802}, {"text": "adını", "start": 3.889, "end": 4.324}, {"text": "Səməd", "start": 4.498, "end": 4.846}, {"text": "Vurğun", "start": 4.889, "end": 5.193}, {"text": "qoyub!", "start": 5.28, "end": 5.602}, {"text": "Bu", "start": 6.223, "end": 6.323}, {"text": "sevimli", "start": 6.363, "end": 6.798}, {"text": "aktyor", "start": 6.928, "end": 7.32}, {"text": "on", "start": 7.407, "end": 7.58}, {"text": "üç", "start": 7.624, "end": 7.754}, {"text": "yaşında", "start": 7.798, "end": 8.189}, {"text": "səhnəyə", "start": 8.233, "end": 8.624}, {"text": "çıxdı,", "start": 8.711, "end": 9.32}, {"text": "Bir", "start": 9.407, "end": 9.493}, {"text": "cənub", "start": 9.58, "end": 9.841}, {"text": "şəhərində", "start": 9.928, "end": 10.407}, {"text": "filmindəki", "start": 10.45, "end": 11.146}, {"text": "Tofiq", "start": 11.32, "end": 11.667}, {"text": "rolu", "start": 11.754, "end": 11.928}, {"text": "ilə", "start": 12.015, "end": 12.16}, {"text": "isə", "start": 12.218, "end": 12.363}, {"text": "məşhurlaşdı.", "start": 12.407, "end": 13.098}, {"text": "Bu", "start": 13.793, "end": 13.893}, {"text": "gün", "start": 13.967, "end": 14.315}, {"text": "onun", "start": 14.402, "end": 14.663}, {"text": "doxsan", "start": 14.75, "end": 15.098}, {"text": "yaşı", "start": 15.185, "end": 15.446}, {"text": "tamam", "start": 15.533, "end": 15.707}, {"text": "olardı.", "start": 15.793, "end": 16.133}, {"text": "Dostu,", "start": 16.789, "end": 17.485}, {"text": "aktyor", "start": 17.615, "end": 17.92}, {"text": "Mikayıl", "start": 17.963, "end": 18.354}, {"text": "Mirzə", "start": 18.441, "end": 18.702}, {"text": "də", "start": 18.789, "end": 19.05}, {"text": "yanvarın", "start": 19.18, "end": 19.572}, {"text": "birində,", "start": 19.659, "end": 20.267}, {"text": "düz", "start": 20.384, "end": 20.615}, {"text": "on", "start": 20.659, "end": 20.702}, {"text": "il", "start": 20.789, "end": 20.963}, {"text": "sonra", "start": 21.05, "end": 21.311}, {"text": "doğulmuşdu.", "start": 21.398, "end": 21.922}, {"text": "Bəyən", "start": 22.659, "end": 23.176}, {"text": "və", "start": 23.35, "end": 23.437}, {"text": "izlə", "start": 23.524, "end": 23.872}, {"text": "hər", "start": 24.364, "end": 24.48}, {"text": "gün", "start": 24.654, "end": 24.915}, {"text": "bilmədiyin", "start": 25.002, "end": 25.524}, {"text": "bir", "start": 25.611, "end": 25.698}, {"text": "fakt!", "start": 25.741, "end": 26.323}]};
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
const S = { A: 0, B: wt(9) - 0.1, C: C0(2), D: C0(4), E: C0(5), L: C0(7) };
const WH = (t, from, to) => [B(t), 'whoosh', 'whoosh', { len: 0.5, from, to, gain: 0.5 }];
const T13 = wt(16) - 0.1, T90 = S.D + 0.35, T47 = wt(42) - 0.1, TV = S.B + 0.2;
const HITS = [
  [B(0.02), 'hook', 'thud'], WH(S.B, 900, 300), [B(TV), 'Vurğun', 'click'],
  WH(S.C, 300, 900), [B(T13), '13 yaş', 'thud'], WH(S.D, 900, 300), [B(T90), '1937', 'click'], WH(S.E, 300, 900), [B(T47), '1947', 'click'],
  WH(S.L, 900, 300), [B(S.L + 0.15), 'BƏYƏN', 'click'], [B(S.L + 0.75), 'İZLƏ', 'click'], [B(S.L + 1.5), 'send line', 'tick'],
];
const tIn = (t, a) => clamp((t - a - 0.05) / 0.2), tOut = (t, b) => 1 - clamp((t - (b - 0.36)) / 0.16);
function tag(ctx, str, y, size, o, fg = C.ink, bg = C.gold, cx = W / 2) { if (o <= 0) return; ctx.save(); ctx.globalAlpha = o; ctx.font = font(size, 800, D); const w = ctx.measureText(str).width + size; rrect(ctx, cx - w / 2, y, w, size * 1.45, 22); ctx.fillStyle = bg; ctx.fill(); outline(ctx, 6); text(ctx, str, cx, y + size * 1.08, font(size, 800, D), fg, 'center'); ctx.restore(); }
// A: portrait; hook on frame 0
function sHook(ctx, t, IMG) {
  full(ctx, IMG.P1, t, 0, { z0: 1.0, z1: 1.06, dur: S.B + 0.5, fy: 0.35 });
  const o = tOut(t, S.B); if (o <= 0) return;
  big(ctx, '90 İL ƏVVƏL', cx, 300, 146, C.gold, 1 + 0.05 * Math.exp(-t * 6), { alpha: o });
  tag(ctx, 'ELDƏNİZ ZEYNALOV', 350, 88, o);
}
// B: Səməd Vurğun
function sVurgun(ctx, t, IMG) {
  full(ctx, IMG.P2, t, S.B, { z0: 1.0, z1: 1.06, dur: S.C - S.B + 0.5, fy: 0.1 });
  const o = tOut(t, S.C); if (o > 0) { ctx.save(); ctx.globalAlpha = o; label(ctx, 'SƏMƏD VURĞUN', '', E.outCubic(prog(t, TV - 0.1, TV + 0.3)), 1150); ctx.restore(); }
}
// C: young Eldəniz (stage at 13, then the film role); the film is named only in the subtitle
function sYoung(ctx, t, IMG) {
  full(ctx, IMG.P3, t, S.C, { z0: 1.0, z1: 1.12, dur: S.D - S.C + 0.5, fy: 0.4 });
  const o = tIn(t, T13) * tOut(t, C0(3) + 0.9); if (o > 0) stamp(ctx, '13 YAŞINDA', cx, 265, 130, o, { rot: 0, sub: 'səhnədə' });
}
// D: his birthday
function s90(ctx, t, IMG) {
  full(ctx, IMG.P4, t, S.D, { z0: 1.0, z1: 1.07, dur: S.E - S.D + 0.5, fy: 0.4 });
  const o = tIn(t, T90) * tOut(t, S.E); if (o > 0) stamp(ctx, '1 YANVAR 1937', cx, 265, 110, o, { rot: 0, sub: 'Eldəniz Zeynalov' });
}
// E: Mikayıl Mirzə, same birthday ten years later
function sMirze(ctx, t, IMG) {
  full(ctx, IMG.P5, t, S.E, { z0: 1.0, z1: 1.08, dur: S.L - S.E + 0.5, fy: 0.4 });
  const o = tIn(t, S.E + 0.3) * tOut(t, S.L); if (o > 0) stamp(ctx, '1 YANVAR 1947', cx, 265, 110, o, { rot: 0, sub: 'Mikayıl Mirzə' });
}
// L: end card
function sEnd(ctx, t, IMG) {
  const t0 = S.L;
  full(ctx, IMG.P1, t, t0, { z0: 1.0, z1: 1.06, dur: 6, fx: 0.5, fy: 0.35, dim: 0.22 });
  big(ctx, '@bilirdinizmi_az', cx, 190, 92, C.white, 1, { sw: 0.1 });
  const kB = pop(t, t0 + 0.1), kI = pop(t, t0 + 0.55);
  if (kB > 0) { ctx.save(); ctx.translate(cx - 215, 320); ctx.scale(kB, kB); ctx.rotate(-0.05);
    rrect(ctx, -195, -75, 390, 150, 40); ctx.fillStyle = C.chalk; ctx.fill(); outline(ctx, 6);
    ctx.save(); ctx.translate(-128, 4); ctx.beginPath(); ctx.moveTo(0, 30); ctx.bezierCurveTo(-60, -10, -40, -60, 0, -32); ctx.bezierCurveTo(40, -60, 60, -10, 0, 30);
    ctx.fillStyle = '#E8384F'; ctx.fill(); ctx.restore();
    text(ctx, 'BƏYƏN', 48, 24, font(64, 800, D), C.ink, 'center'); ctx.restore(); }
  if (kI > 0) { ctx.save(); ctx.translate(cx + 215, 320); ctx.scale(kI, kI); ctx.rotate(0.05);
    rrect(ctx, -195, -75, 390, 150, 40); ctx.fillStyle = C.gold; ctx.fill(); outline(ctx, 6);
    ctx.save(); ctx.translate(-115, 4); ctx.lineWidth = 12; ctx.strokeStyle = C.ink; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(-26, 0); ctx.lineTo(26, 0); ctx.moveTo(0, -26); ctx.lineTo(0, 26); ctx.stroke(); ctx.restore();
    text(ctx, 'İZLƏ', 40, 24, font(64, 800, D), C.ink, 'center'); ctx.restore(); }
  const kS = pop(t, t0 + 1.35);
  if (kS > 0) { ctx.save(); ctx.translate(cx, 510); ctx.scale(Math.min(1, kS), Math.min(1, kS));
    rrect(ctx, -440, -88, 880, 176, 34); ctx.fillStyle = C.paper; ctx.fill(); outline(ctx, 5);
    ctx.save(); ctx.translate(-355, 0); envelope(ctx, 0, 0, 90); ctx.restore();
    text(ctx, 'Köhnə filmlərimizi sevən', 45, -10, font(56, 800, UI), C.ink, 'center'); text(ctx, 'valideyninə göndər', 45, 56, font(56, 800, UI), C.ink, 'center'); ctx.restore(); }
}

M.film({
  fonts: [font(40, 800, D), font(40, 800, UI), font(40, 700, UI)],
  images: {"P1": "assets/P1.jpg", "P2": "assets/P2.jpg", "P3": "assets/P3.jpg", "P4": "assets/P4.jpg", "P5": "assets/P5.jpg"},
  hits: HITS,
  draw(ctx, u, t, IMG) {
    const seq = [[0, sHook], [S.B, sVurgun], [S.C, sYoung], [S.D, s90], [S.E, sMirze], [S.L, sEnd]];
    let j = 1; while (j < seq.length && t >= seq[j][0] + 0.25) j++;
    if (j >= seq.length) sEnd(ctx, t, IMG);
    else dissolve(ctx, t, seq[j][0], () => seq[j - 1][1](ctx, t, IMG), () => seq[j][1](ctx, t, IMG), 0.45);
    subtitles(ctx, t);
  },
  post(ctx, u, t) { for (let i = 0; i < 90; i++) { ctx.fillStyle = `rgba(240,230,210,${0.01 + 0.015 * hash01(i, 9)})`;
    ctx.fillRect(hash01(i, Math.floor(t * 30)) * W, hash01(i + 5, Math.floor(t * 30) + 1) * H, 2, 2); } },
});
