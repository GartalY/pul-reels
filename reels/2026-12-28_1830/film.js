// «60 yox, 50 km/saat: yeni yol hərəkəti qanun layihəsi» — @bilirdinizmi_az 18:30 animated reel, Mon 28 Dec 2026 (trend), voice = Arif (raw mp3, highpass 60 + atempo 0.92 only).
// Bill «Yol hərəkəti haqqında»: FIRST READING passed 28 Dec 2026 (APA, Report, Trend). NOT law yet, today's limit is still 60.
// CALM PACE (Gartal 22 Dec): 5 pictures + end card, one sentence per screen, one decoration per picture, slow Ken Burns, soft dissolves.
import * as M from './lib/motion.js';
const { W, H, FORMAT, E, prog, lerp, spring, SPRING, font, text, rrect, hash01, clamp, TAU } = M;

const TIMING = {"dur": 28.95, "chunks": [{"t0": 0.0, "text": "Sürücülər, diqqət!", "keys": ["Sürücülər", "diqqət"], "w": 0, "t1": 2.051}, {"t0": 2.051, "text": "Saatda 60 yox,|50 kilometr!", "keys": ["60", "50 kilometr"], "w": 2, "t1": 5.186}, {"t0": 5.186, "text": "Yeni «Yol hərəkəti|haqqında» qanun layihəsi", "keys": ["Yol", "hərəkəti", "haqqında"], "w": 7, "t1": 8.015}, {"t0": 8.015, "text": "şəhər və kəndlərdə|sürət həddini azaldır.", "keys": ["azaldır"], "w": 13, "t1": 11.054}, {"t0": 11.054, "text": "Bu gün Milli Məclis onu|birinci oxunuşda qəbul etdi.", "keys": ["birinci", "oxunuşda"], "w": 19, "t1": 14.734}, {"t0": 14.734, "text": "Pulsuz avtomagistralda isə|hədd 120-yə qalxır.", "keys": ["120-yə"], "w": 28, "t1": 18.57}, {"t0": 18.57, "text": "Qanun təsdiqlənsə, gələn ilin|iyulunda qüvvəyə minəcək.", "keys": ["təsdiqlənsə", "iyulunda"], "w": 35, "t1": 22.784}, {"t0": 22.784, "text": "Bəyən və izlə —|hər gün bilmədiyin bir fakt!", "keys": ["Bəyən", "izlə", "fakt"], "w": 42, "t1": 28.95}], "words": [{"text": "Sürücülər,", "start": 0.15, "end": 0.933}, {"text": "diqqət!", "start": 1.02, "end": 1.5}, {"text": "Saatda", "start": 2.151, "end": 2.611}, {"text": "altmış", "start": 2.741, "end": 3.046}, {"text": "yox,", "start": 3.133, "end": 3.654}, {"text": "əlli", "start": 3.698, "end": 3.915}, {"text": "kilometr!", "start": 4.002, "end": 4.595}, {"text": "Yeni", "start": 5.286, "end": 5.593}, {"text": "«Yol", "start": 5.68, "end": 5.854}, {"text": "hərəkəti", "start": 5.941, "end": 6.376}, {"text": "haqqında»", "start": 6.42, "end": 6.811}, {"text": "qanun", "start": 6.854, "end": 7.159}, {"text": "layihəsi", "start": 7.246, "end": 7.767}, {"text": "şəhər", "start": 8.115, "end": 8.376}, {"text": "və", "start": 8.463, "end": 8.521}, {"text": "kəndlərdə", "start": 8.55, "end": 9.159}, {"text": "sürət", "start": 9.202, "end": 9.507}, {"text": "həddini", "start": 9.536, "end": 9.941}, {"text": "azaldır.", "start": 10.028, "end": 10.391}, {"text": "Bu", "start": 11.154, "end": 11.254}, {"text": "gün", "start": 11.272, "end": 11.446}, {"text": "Milli", "start": 11.533, "end": 11.793}, {"text": "Məclis", "start": 11.88, "end": 12.315}, {"text": "onu", "start": 12.402, "end": 12.576}, {"text": "birinci", "start": 12.663, "end": 12.924}, {"text": "oxunuşda", "start": 13.011, "end": 13.446}, {"text": "qəbul", "start": 13.533, "end": 13.793}, {"text": "etdi.", "start": 13.88, "end": 14.11}, {"text": "Pulsuz", "start": 14.834, "end": 15.211}, {"text": "avtomagistralda", "start": 15.298, "end": 16.08}, {"text": "isə", "start": 16.167, "end": 16.341}, {"text": "hədd", "start": 16.602, "end": 16.95}, {"text": "yüz", "start": 17.037, "end": 17.211}, {"text": "iyirmiyə", "start": 17.254, "end": 17.559}, {"text": "qalxır.", "start": 17.646, "end": 17.939}, {"text": "Qanun", "start": 18.67, "end": 18.976}, {"text": "təsdiqlənsə,", "start": 19.063, "end": 20.02}, {"text": "gələn", "start": 20.107, "end": 20.367}, {"text": "ilin", "start": 20.411, "end": 20.715}, {"text": "iyulunda", "start": 20.759, "end": 21.15}, {"text": "qüvvəyə", "start": 21.237, "end": 21.585}, {"text": "minəcək.", "start": 21.672, "end": 21.982}, {"text": "Bəyən", "start": 22.884, "end": 23.35}, {"text": "və", "start": 23.437, "end": 23.524}, {"text": "izlə", "start": 23.611, "end": 24.046}, {"text": "—", "start": 24.393, "end": 24.423}, {"text": "hər", "start": 24.451, "end": 24.567}, {"text": "gün", "start": 24.654, "end": 24.915}, {"text": "bilmədiyin", "start": 25.002, "end": 25.524}, {"text": "bir", "start": 25.611, "end": 25.698}, {"text": "fakt!", "start": 25.785, "end": 26.349}]};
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
const S = { A: 0, B: C0(2), C: C0(4), D: C0(5), E: C0(6), L: C0(7) };
const WH = (t, from, to) => [B(t), 'whoosh', 'whoosh', { len: 0.5, from, to, gain: 0.5 }];
const T60 = wt(4) - 0.05, T50 = wt(5) - 0.05, TST = wt(21) - 0.1, T120 = wt(32) - 0.05, TCAL = wt(37) - 0.05;
const HITS = [
  [B(0.02), 'hook', 'thud'], [B(T60), '60 yox', 'click'], [B(T50), '50', 'thud'],
  WH(S.B, 900, 300), WH(S.C, 300, 900), [B(TST), 'birinci oxunuş', 'thud'],
  WH(S.D, 900, 300), [B(T120), '120', 'thud'], WH(S.E, 300, 900), [B(TCAL), '1 iyul', 'click'],
  WH(S.L, 900, 300), [B(S.L + 0.15), 'BƏYƏN', 'click'], [B(S.L + 0.75), 'İZLƏ', 'click'], [B(S.L + 1.5), 'send line', 'tick'],
];
const tIn = (t, a) => clamp((t - a - 0.05) / 0.2), tOut = (t, b) => 1 - clamp((t - (b - 0.36)) / 0.16);
function tag(ctx, str, y, size, o, fg = C.ink, bg = C.gold, cx = W / 2) { if (o <= 0) return; ctx.save(); ctx.globalAlpha = o; ctx.font = font(size, 800, D); const w = ctx.measureText(str).width + size; rrect(ctx, cx - w / 2, y, w, size * 1.45, 22); ctx.fillStyle = bg; ctx.fill(); outline(ctx, 6); text(ctx, str, cx, y + size * 1.08, font(size, 800, D), fg, 'center'); ctx.restore(); }
// speed-limit sign (red ring, black number)
function sign(ctx, num, x, y, r, k, { alpha = 1, strike = 0 } = {}) {
  if (k <= 0 || alpha <= 0) return; ctx.save(); ctx.globalAlpha = alpha; ctx.translate(x, y); ctx.scale(k, k);
  ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 40; ctx.shadowOffsetY = 14;
  ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.fillStyle = C.white; ctx.fill(); ctx.shadowColor = 'transparent';
  ctx.beginPath(); ctx.arc(0, 0, r * 0.955, 0, TAU); ctx.fillStyle = '#D5152B'; ctx.fill();
  ctx.beginPath(); ctx.arc(0, 0, r * 0.76, 0, TAU); ctx.fillStyle = C.white; ctx.fill();
  const sz = r * (num.length > 2 ? 0.76 : 1.0); ctx.font = font(sz, 800, D); ctx.textAlign = 'center'; ctx.fillStyle = '#0B0B0D'; ctx.fillText(num, 0, sz * 0.355);
  if (strike > 0.04) { const L = r * 1.08; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-L, L * 0.62); ctx.lineTo(lerp(-L, L, strike), lerp(L * 0.62, -L * 0.62, strike));
    ctx.lineWidth = r * 0.24; ctx.strokeStyle = C.white; ctx.stroke(); ctx.lineWidth = r * 0.15; ctx.strokeStyle = C.ink; ctx.stroke(); }
  ctx.restore();
}
function arrow(ctx, x, y, w, o) { if (o <= 0) return; ctx.save(); ctx.globalAlpha = o; ctx.translate(x, y); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  for (const [lw, c] of [[44, C.ink], [26, C.gold]]) { ctx.beginPath(); ctx.moveTo(-w / 2, 0); ctx.lineTo(w / 2, 0); ctx.moveTo(w / 2 - 38, -40); ctx.lineTo(w / 2, 0); ctx.lineTo(w / 2 - 38, 40); ctx.lineWidth = lw; ctx.strokeStyle = c; ctx.stroke(); }
  ctx.restore(); }

// A (s1–s2): Moscow Avenue, Baku; frame 0 = 60 → 50, then 60 is struck out and 50 grows
function sHook(ctx, t, IMG) {
  full(ctx, IMG.P1, t, 0, { z0: 1.0, z1: 1.1, dur: S.B + 0.5, fx: 0.5, fy: 0.3, grad: 0.7 });
  const o = tOut(t, S.B); if (o <= 0) return;
  tag(ctx, 'SÜRÜCÜLƏR, DİQQƏT!', 190, 84, o);
  const p = E.inOutCubic(prog(t, T50 - 0.1, T50 + 0.45)), st = E.outCubic(prog(t, T60, T60 + 0.35)), k = 1 + 0.05 * Math.exp(-t * 6);
  sign(ctx, '60', lerp(258, 210, p), lerp(600, 560, p), lerp(195, 145, p), k, { alpha: o, strike: st });
  sign(ctx, '50', lerp(822, 762, p), lerp(600, 640, p), lerp(195, 270, p), k + 0.03 * Math.exp(-Math.max(0, t - T50 - 0.4) * 7) * (t > T50 + 0.4 ? 1 : 0), { alpha: o });
  arrow(ctx, lerp(540, 424, p), lerp(600, 580, p), lerp(88, 64, p), o);
  tag(ctx, 'İNDİ', lerp(840, 750, p), 60, o, C.ink, C.white, lerp(258, 210, p)); tag(ctx, 'LAYİHƏDƏ', lerp(840, 965, p), 60, o, C.ink, C.white, lerp(822, 762, p));
}
// B (s3–s4): a Baku street; the law's name plate
function sStreet(ctx, t, IMG) {
  full(ctx, IMG.P2, t, S.B, { z0: 1.0, z1: 1.09, dur: S.C - S.B + 0.5, fx: 0.5, fy: 0.5, grad: 0.7 });
  const o = tIn(t, S.B + 0.1) * tOut(t, S.C); if (o <= 0) return;
  stamp(ctx, 'QANUN LAYİHƏSİ', cx, 330, 104, o, { rot: 0, sub: '1998-ci ilin qanununun yerinə' });
}
// C (s5): Milli Məclis building
function sMeclis(ctx, t, IMG) {
  full(ctx, IMG.P3, t, S.C, { z0: 1.0, z1: 1.08, dur: S.D - S.C + 0.5, fx: 0.5, fy: 0.5, grad: 0.5 });
  const o = tIn(t, TST) * tOut(t, S.D); if (o > 0) stamp(ctx, 'BİRİNCİ OXUNUŞ', cx, 330, 100, o, { rot: -0.03, sub: '28 dekabr 2026' });
}
// D (s6): toll-free motorway, 110 → 120
function sMotor(ctx, t, IMG) {
  full(ctx, IMG.P4, t, S.D, { z0: 1.0, z1: 1.09, dur: S.E - S.D + 0.5, fx: 0.5, fy: 0.5, grad: 0.7 });
  const o = tIn(t, S.D) * tOut(t, S.E); if (o <= 0) return;
  const p = E.inOutCubic(prog(t, T120 - 0.1, T120 + 0.45));
  tag(ctx, 'PULSUZ AVTOMAGİSTRAL', 190, 76, o);
  sign(ctx, '110', lerp(258, 210, p), lerp(570, 540, p), lerp(195, 145, p), 1, { alpha: o, strike: p });
  sign(ctx, '120', lerp(822, 762, p), lerp(570, 610, p), lerp(195, 270, p), 1, { alpha: o });
  arrow(ctx, lerp(540, 424, p), lerp(570, 560, p), lerp(88, 64, p), o);
}
// E (s7): calendar page
function sCal(ctx, t, IMG) {
  full(ctx, IMG.P5, t, S.E, { z0: 1.0, z1: 1.08, dur: S.L - S.E + 0.5, fx: 0.5, fy: 0.5, grad: 0.5, dim: 0.15 });
  const o = tOut(t, S.L), k = E.outCubic(prog(t, S.E + 0.2, S.E + 0.65)); if (o * k <= 0) return;
  ctx.save(); ctx.globalAlpha = o * k; ctx.translate(cx, 560 + (1 - k) * -70);
  ctx.shadowColor = 'rgba(0,0,0,0.55)'; ctx.shadowBlur = 50; ctx.shadowOffsetY = 18; rrect(ctx, -300, -330, 600, 690, 44); ctx.fillStyle = C.white; ctx.fill(); ctx.shadowColor = 'transparent';
  ctx.save(); rrect(ctx, -300, -330, 600, 690, 44); ctx.clip(); ctx.fillStyle = '#D5152B'; ctx.fillRect(-300, -330, 600, 170); ctx.restore(); rrect(ctx, -300, -330, 600, 690, 44); outline(ctx, 7);
  for (const x of [-160, 160]) { rrect(ctx, x - 16, -375, 32, 90, 16); ctx.fillStyle = C.chalk; ctx.fill(); outline(ctx, 6); }
  text(ctx, 'İYUL 2027', 0, -208, font(96, 800, D), C.white, 'center'); text(ctx, '1', 0, 155, font(380, 800, D), C.ink, 'center');
  ctx.fillStyle = C.gold; ctx.fillRect(-260, 215, 520, 110); text(ctx, 'təsdiqlənsə', 0, 293, font(74, 800, D), C.ink, 'center'); ctx.restore();
}
// L: end card
function sEnd(ctx, t, IMG) {
  const t0 = S.L;
  full(ctx, IMG.P6, t, t0, { z0: 1.02, z1: 1.1, dur: 6, fx: 0.5, fy: 0.3, dim: 0.42 });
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
    text(ctx, 'Maşını sürətli sürən', 45, -10, font(56, 800, UI), C.ink, 'center'); text(ctx, 'dostuna göndər', 45, 56, font(56, 800, UI), C.ink, 'center'); ctx.restore(); }
}

M.film({
  fonts: [font(40, 800, D), font(40, 800, UI), font(40, 700, UI)],
  images: {"P1": "assets/P1.jpg", "P2": "assets/P2.jpg", "P3": "assets/P3.jpg", "P4": "assets/P4.jpg", "P5": "assets/P5.jpg", "P6": "assets/P6.jpg"},
  hits: HITS,
  draw(ctx, u, t, IMG) {
    const seq = [[0, sHook], [S.B, sStreet], [S.C, sMeclis], [S.D, sMotor], [S.E, sCal], [S.L, sEnd]];
    let j = 1; while (j < seq.length && t >= seq[j][0] + 0.25) j++;
    if (j >= seq.length) sEnd(ctx, t, IMG);
    else dissolve(ctx, t, seq[j][0], () => seq[j - 1][1](ctx, t, IMG), () => seq[j][1](ctx, t, IMG), 0.45);
    subtitles(ctx, t);
  },
  post(ctx, u, t) { for (let i = 0; i < 90; i++) { ctx.fillStyle = `rgba(240,230,210,${0.01 + 0.015 * hash01(i, 9)})`;
    ctx.fillRect(hash01(i, Math.floor(t * 30)) * W, hash01(i + 5, Math.floor(t * 30) + 1) * H, 2, 2); } },
});
