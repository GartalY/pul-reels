// «Biləsuvar günəş stansiyası: 943 000 panel» — @bilirdinizmi_az 18:30 animated reel, Fri 25 Dec 2026 (trend), voice = Arif (raw mp3, highpass 60 + atempo 0.92 only).
// Opened 24 Dec 2026: 445 MW, 943,000+ panels, 1,454 ha (≈ 2,036 pitches of 105x68 m), single-axis trackers; earlier AZ solar total ≈ 382 MW.
// CALM PACE (Gartal 22 Dec): 4 pictures + end card, one sentence per screen, one decoration per picture, slow Ken Burns, soft dissolves.
import * as M from './lib/motion.js';
const { W, H, FORMAT, E, prog, lerp, spring, SPRING, font, text, rrect, hash01, clamp, TAU } = M;

const TIMING = {"dur": 27.98, "chunks": [{"t0": 0.0, "text": "943 000 panel!", "keys": ["943 000"], "w": 0, "t1": 2.675}, {"t0": 2.675, "text": "Dünən Biləsuvarda Cənubi Qafqazın|ən böyük günəş stansiyası açıldı.", "keys": ["Biləsuvarda", "ən", "böyük"], "w": 6, "t1": 7.694}, {"t0": 7.694, "text": "Sahəsi təxminən 2 000|futbol meydançası qədərdir.", "keys": ["2 000"], "w": 15, "t1": 11.701}, {"t0": 11.701, "text": "Panellər yerində durmur,|günəşin ardınca dönür.", "keys": ["dönür"], "w": 22, "t1": 15.409}, {"t0": 15.409, "text": "Bu stansiya təkbaşına", "keys": ["təkbaşına"], "w": 28, "t1": 17.146}, {"t0": 17.146, "text": "ölkənin əvvəlki bütün günəş|stansiyalarının cəmindən güclüdür.", "keys": ["cəmindən", "güclüdür"], "w": 31, "t1": 22.0}, {"t0": 22.0, "text": "Bəyən və izlə —|hər gün bilmədiyin bir fakt!", "keys": ["Bəyən", "izlə", "fakt"], "w": 38, "t1": 27.98}], "words": [{"text": "Doqquz", "start": 0.15, "end": 0.672}, {"text": "yüz", "start": 0.759, "end": 0.846}, {"text": "qırx", "start": 0.933, "end": 1.107}, {"text": "üç", "start": 1.28, "end": 1.454}, {"text": "min", "start": 1.541, "end": 1.628}, {"text": "panel!", "start": 1.715, "end": 2.191}, {"text": "Dünən", "start": 2.775, "end": 3.283}, {"text": "Biləsuvarda", "start": 3.326, "end": 4.065}, {"text": "Cənubi", "start": 4.239, "end": 4.587}, {"text": "Qafqazın", "start": 4.674, "end": 5.283}, {"text": "ən", "start": 5.37, "end": 5.543}, {"text": "böyük", "start": 5.63, "end": 5.891}, {"text": "günəş", "start": 5.978, "end": 6.239}, {"text": "stansiyası", "start": 6.283, "end": 6.674}, {"text": "açıldı.", "start": 6.761, "end": 7.243}, {"text": "Sahəsi", "start": 7.794, "end": 8.502}, {"text": "təxminən", "start": 8.546, "end": 9.198}, {"text": "iki", "start": 9.328, "end": 9.459}, {"text": "min", "start": 9.546, "end": 9.633}, {"text": "futbol", "start": 9.72, "end": 10.067}, {"text": "meydançası", "start": 10.111, "end": 10.633}, {"text": "qədərdir.", "start": 10.676, "end": 11.177}, {"text": "Panellər", "start": 11.801, "end": 12.504}, {"text": "yerində", "start": 12.591, "end": 12.939}, {"text": "durmur,", "start": 13.026, "end": 13.548}, {"text": "günəşin", "start": 13.635, "end": 14.07}, {"text": "ardınca", "start": 14.2, "end": 14.591}, {"text": "dönür.", "start": 14.649, "end": 14.941}, {"text": "Bu", "start": 15.509, "end": 15.811}, {"text": "stansiya", "start": 15.898, "end": 16.333}, {"text": "təkbaşına", "start": 16.42, "end": 17.202}, {"text": "ölkənin", "start": 17.246, "end": 17.724}, {"text": "əvvəlki", "start": 17.811, "end": 18.42}, {"text": "bütün", "start": 18.507, "end": 18.854}, {"text": "günəş", "start": 18.941, "end": 19.202}, {"text": "stansiyalarının", "start": 19.246, "end": 19.985}, {"text": "cəmindən", "start": 20.014, "end": 20.507}, {"text": "güclüdür.", "start": 20.55, "end": 21.036}, {"text": "Bəyən", "start": 22.1, "end": 22.422}, {"text": "və", "start": 22.509, "end": 22.639}, {"text": "izlə", "start": 22.683, "end": 23.03}, {"text": "—", "start": 23.378, "end": 23.408}, {"text": "hər", "start": 23.436, "end": 23.596}, {"text": "gün", "start": 23.639, "end": 23.9}, {"text": "bilmədiyin", "start": 23.987, "end": 24.422}, {"text": "bir", "start": 24.509, "end": 24.596}, {"text": "fakt!", "start": 24.683, "end": 25.227}]};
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
const S = { A: 0, B: C0(2), C: C0(3), D: C0(4), L: C0(6) };
const WH = (t, from, to) => [B(t), 'whoosh', 'whoosh', { len: 0.5, from, to, gain: 0.5 }];
const Z0 = S.B + 0.1, Z1 = wt(20) + 0.1;                    // one pitch → 2 000 pitches
const TR0 = S.C - 0.25, TR1 = S.D + 0.25;                    // sun crosses the sky
const G1a = wt(28) + 0.05, G1b = wt(30) + 0.35, G2a = wt(32) - 0.05, G2b = wt(35) + 0.2;
const HITS = [
  [B(0.02), 'hook', 'thud'], [B(wt(8) + 0.05), 'ən böyüyü', 'click'],
  WH(S.B, 900, 300), [B(Z1 + 0.05), '2 000', 'thud'],
  WH(S.C, 300, 900),
  WH(S.D, 900, 300), [B(G1b), '445', 'thud'], [B(G2b), '382', 'click'],
  WH(S.L, 300, 900), [B(S.L + 0.15), 'BƏYƏN', 'click'], [B(S.L + 0.75), 'İZLƏ', 'click'], [B(S.L + 1.5), 'send line', 'tick'],
];
// text leaves before the dissolve and arrives after it, so two headlines never overlap
const tIn = (t, a) => clamp((t - a - 0.05) / 0.2), tOut = (t, b) => 1 - clamp((t - (b - 0.36)) / 0.16);
const NB = '\u00a0';

// A (s1–s2): the real Biləsuvar panel rows; hook on frame 0
function sHook(ctx, t, IMG) {
  full(ctx, IMG.P1, t, 0, { z0: 1.1, z1: 1.3, dur: 8.2, fx: 0.0, fx1: 1.0, fy: 0.72, grad: 0.8 });
  const o = tOut(t, S.B); if (o <= 0) return; const k = 1 + 0.05 * Math.exp(-t * 6);
  // s1: the number; s2 ("…ən böyük…"): the superlative takes its place, the place name stays
  const sw2 = wt(8) - 0.15, o1 = o * (1 - clamp((t - sw2) / 0.2)), o2 = o * clamp((t - sw2 - 0.15) / 0.25);
  if (o1 > 0) { big(ctx, '943' + NB + '000', cx, 390, 222, C.gold, k, { sw: 0.07, alpha: o1 }); big(ctx, 'GÜNƏŞ PANELİ', cx, 520, 104, C.white, k, { sw: 0.1, alpha: o1 }); }
  if (o2 > 0) { big(ctx, 'CƏNUBİ QAFQAZIN', cx, 310, 104, C.white, 1, { sw: 0.1, alpha: o2 }); big(ctx, 'ƏN BÖYÜYÜ', cx, 516, 158, C.gold, lerp(0.94, 1, E.outCubic(prog(t, sw2 + 0.15, sw2 + 0.6))), { sw: 0.08, alpha: o2 }); }
  // place tag: the region in a gold band, stays through both sentences
  ctx.save(); ctx.globalAlpha = o; ctx.font = font(92, 800, D); const w = ctx.measureText('BİLƏSUVAR').width + 90;
  rrect(ctx, cx - w / 2, 590, w, 136, 24); ctx.fillStyle = C.gold; ctx.fill(); outline(ctx, 6); text(ctx, 'BİLƏSUVAR', cx, 692, font(92, 800, D), C.ink, 'center'); ctx.restore();
}

// B (s3): one football pitch → camera pulls back to exactly 40 × 50 = 2 000 pitches
const COLS = 40, ROWS = 50, CW = 25.4, CHH = 16.45, FY = 822;
function pitch(ctx, x, y, w, h, i, j) {
  const gp = Math.max(0.9, w * 0.03); ctx.fillStyle = '#17401F'; ctx.fillRect(x, y, w, h); x += gp; y += gp; w -= 2 * gp; h -= 2 * gp;
  ctx.fillStyle = (i + j) % 2 ? '#43A64C' : '#3A9644'; ctx.fillRect(x, y, w, h);
  if (w > 60) for (let q = 0; q < 10; q += 2) { ctx.fillStyle = 'rgba(255,255,255,0.055)'; ctx.fillRect(x + w * q / 10, y, w / 10, h); }
  const m = w * 0.045, lw = Math.max(0.55, w * 0.008); ctx.strokeStyle = 'rgba(246,250,240,0.95)'; ctx.lineWidth = lw;
  ctx.strokeRect(x + m, y + m, w - 2 * m, h - 2 * m); ctx.beginPath(); ctx.moveTo(x + w / 2, y + m); ctx.lineTo(x + w / 2, y + h - m); ctx.stroke();
  if (w > 45) { ctx.beginPath(); ctx.arc(x + w / 2, y + h / 2, w * 0.087, 0, TAU); ctx.stroke();
    const pw = w * 0.143, ph = h * 0.54; ctx.strokeRect(x + m, y + h / 2 - ph / 2, pw, ph); ctx.strokeRect(x + w - m - pw, y + h / 2 - ph / 2, pw, ph);
    const gw = w * 0.05, gh = h * 0.25; ctx.strokeRect(x + m, y + h / 2 - gh / 2, gw, gh); ctx.strokeRect(x + w - m - gw, y + h / 2 - gh / 2, gw, gh); }
}
function sPitch(ctx, t, IMG) {
  full(ctx, IMG.P1, t, S.B, { z0: 1.3, z1: 1.4, dur: 5, fx: 0.4, fy: 0.75, dim: 0.62, filt: 'blur(10px)' });
  const p = E.inOutSine(prog(t, Z0, Z1)), hold = E.inOutSine(prog(t, Z1, S.C + 0.3)), z = 37 * (1 / 37) ** p * lerp(1, 0.985, hold);
  const w = CW * z, h = CHH * z, c0 = 20, r0 = 25;           // pitch (20,25) starts centred
  const ax = lerp(cx - w / 2, cx, p) - lerp(0, 0, p), ay = lerp(FY - h / 2, FY, p);
  ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, H); ctx.clip();
  for (let j = 0; j < ROWS; j++) for (let i = 0; i < COLS; i++) {
    const x = ax + (i - c0) * w, y = ay + (j - r0) * h; if (x > W || y > H || x + w < 0 || y + h < 0) continue; pitch(ctx, x, y, w + 0.4, h + 0.4, i, j); }
  ctx.restore();
  const o = tIn(t, S.B) * tOut(t, S.C); if (o <= 0) return;
  const g = ctx.createLinearGradient(0, 0, 0, 470); g.addColorStop(0, 'rgba(3,8,16,0.85)'); g.addColorStop(0.7, 'rgba(3,8,16,0.6)'); g.addColorStop(1, 'rgba(3,8,16,0)'); ctx.save(); ctx.globalAlpha = o; ctx.fillStyle = g; ctx.fillRect(0, 0, W, 470); ctx.restore();
  const zq = 37 * (1 / 37) ** E.inOutSine(prog(Math.floor(t * 10 + 1e-6) / 10, Z0, Z1)), n = p >= 1 ? 2000 : Math.max(1, Math.round(Math.min(COLS, W / (CW * zq)) * Math.min(ROWS, H / (CHH * zq)))), kk = 1 + 0.08 * (t > Z1 ? Math.exp(-(t - Z1) * 6) : 0);
  big(ctx, (p >= 1 ? '≈' + NB : '') + (n >= 1000 ? Math.floor(n / 1000) + NB + String(n % 1000).padStart(3, '0') : String(n)), cx, 250, 170, C.gold, kk, { sw: 0.09, alpha: o });
  big(ctx, 'FUTBOL MEYDANÇASI', cx, 346, 80, C.white, 1, { sw: 0.12, alpha: o });
}

// C (s4): single-axis trackers seen along their rows (looking south: east = left, west = right), the panels face the sun all day
const mix = (a, b, p) => a.map((v, i) => Math.round(lerp(v, b[i], p)));
const rgb = (c, a = 1) => `rgba(${c[0]},${c[1]},${c[2]},${a})`;
function sTrack(ctx, t) {
  const p = E.inOutSine(prog(t, TR0 + 0.2, TR1 - 0.35)), s = lerp(-1, 1, p), day = 1 - s * s;     // s: −1 morning … +1 evening
  const HZ = 800, F = 900, camH = 3.7, hub = 1.75, hw = 2.05;
  const warm = s < 0 ? [255, 190, 120] : [255, 150, 90], top = mix([42, 72, 128], [52, 132, 214], day), low = mix(warm, [186, 222, 246], day);
  let g = ctx.createLinearGradient(0, 0, 0, HZ); g.addColorStop(0, rgb(top)); g.addColorStop(1, rgb(low)); ctx.fillStyle = g; ctx.fillRect(0, 0, W, HZ + 2);
  const sx = cx + s * 400, sy = 690 - 270 * day; const sg = ctx.createRadialGradient(sx, sy, 20, sx, sy, 330);
  sg.addColorStop(0, 'rgba(255,244,200,0.95)'); sg.addColorStop(0.22, 'rgba(255,224,130,0.5)'); sg.addColorStop(1, 'rgba(255,214,110,0)'); ctx.fillStyle = sg; ctx.fillRect(0, 0, W, HZ);
  ctx.beginPath(); ctx.arc(sx, sy, 78, 0, TAU); ctx.fillStyle = '#FFE071'; ctx.fill();
  // low hills + ground
  ctx.fillStyle = rgb(mix([88, 92, 104], [112, 138, 150], day)); ctx.beginPath(); ctx.moveTo(0, HZ + 4); for (let x = 0; x <= W; x += 30) ctx.lineTo(x, HZ - 16 - 14 * Math.sin(x * 0.006 + 1) - 7 * Math.sin(x * 0.017)); ctx.lineTo(W, HZ + 4); ctx.fill();
  g = ctx.createLinearGradient(0, HZ, 0, H); g.addColorStop(0, rgb(mix([120, 108, 78], [150, 150, 96], day))); g.addColorStop(1, rgb(mix([66, 58, 40], [92, 86, 50], day))); ctx.fillStyle = g; ctx.fillRect(0, HZ, W, H - HZ);
  const P = (x, y, zz) => [cx + F * x / zz, HZ + F * (camH - y) / zz];
  const poly = (pts, fill) => { ctx.beginPath(); pts.forEach((q, i) => (i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]))); ctx.closePath(); ctx.fillStyle = fill; ctx.fill(); };
  const a = s * 0.86, tx = Math.cos(a) * hw, ty = -Math.sin(a) * hw;   // panel normal = (sin a, cos a) → points at the sun
  const near = 4.3, far = 60;
  for (const r of [-7, 7, -6, 6, -5, 5, -4, 4, -3, 3, -2, 2, -1, 1, 0]) {
    const X = r * 5.6, shx = -s * 1.9;
    poly([P(X - tx + shx, 0, 2.6), P(X + tx + shx, 0, 2.6), P(X + tx + shx, 0, far), P(X - tx + shx, 0, far)], 'rgba(20,18,10,0.28)');
    for (let zz = 44; zz >= near; zz -= 6) { const b0 = P(X, 0, zz + 0.4), b1 = P(X, hub, zz + 0.4), pw = F * 0.13 / zz; ctx.fillStyle = '#8D949A'; ctx.fillRect(b0[0] - pw / 2, b1[1], pw, b0[1] - b1[1]); }
    const L = (zz) => P(X - tx, hub - ty, zz), R = (zz) => P(X + tx, hub + ty, zz);
    const seeTop = (0 - X) * Math.sin(a) + (camH - hub) * Math.cos(a) > 0;                        // which face the camera sees
    const q0 = L(near), q1 = R(near), q2 = R(far), q3 = L(far); const gp = ctx.createLinearGradient(0, q0[1] + 1, 0, HZ);
    if (seeTop) { gp.addColorStop(0, rgb(mix([22, 38, 84], [26, 58, 128], day))); gp.addColorStop(1, rgb(mix([96, 108, 150], [104, 150, 214], day))); } else { gp.addColorStop(0, '#6E7680'); gp.addColorStop(1, '#9AA2AA'); }
    poly([q0, q1, q2, q3], gp);
    ctx.strokeStyle = seeTop ? 'rgba(214,230,250,0.75)' : 'rgba(40,46,54,0.5)';
    for (let zz = near; zz < 40; zz += 1.15) { ctx.lineWidth = Math.max(0.5, 14 / zz); const l = L(zz), rr = R(zz); ctx.beginPath(); ctx.moveTo(l[0], l[1]); ctx.lineTo(rr[0], rr[1]); ctx.stroke(); }
    if (seeTop) for (const f of [1 / 6, 2 / 6, 3 / 6, 4 / 6, 5 / 6]) { ctx.lineWidth = f === 0.5 ? 2.4 : 1; ctx.beginPath(); const u = lerp(-1, 1, f), n0 = P(X + tx * u, hub + ty * u, near), n1 = P(X + tx * u, hub + ty * u, far); ctx.moveTo(n0[0], n0[1]); ctx.lineTo(n1[0], n1[1]); ctx.stroke(); }
    ctx.lineWidth = r === 0 ? 7 : 4; ctx.strokeStyle = '#DDE4EA'; ctx.beginPath(); ctx.moveTo(q0[0], q0[1]); ctx.lineTo(q1[0], q1[1]); ctx.stroke();
  }
  const o = tIn(t, S.C) * tOut(t, S.D); if (o <= 0) return;
  const g2 = ctx.createLinearGradient(0, 0, 0, 420); g2.addColorStop(0, 'rgba(3,8,16,0.5)'); g2.addColorStop(1, 'rgba(3,8,16,0)'); ctx.fillStyle = g2; ctx.fillRect(0, 0, W, 420);
  // day progress: səhər → günorta → axşam
  const xs = [cx - 340, cx, cx + 340]; ctx.save(); ctx.globalAlpha = o; ctx.lineCap = 'round';
  for (const [lw, col, x1] of [[20, C.ink, xs[2]], [10, 'rgba(255,255,255,0.55)', xs[2]], [10, C.gold, lerp(xs[0], xs[2], p)]]) { ctx.lineWidth = lw; ctx.strokeStyle = col; ctx.beginPath(); ctx.moveTo(xs[0], 300); ctx.lineTo(x1, 300); ctx.stroke(); }
  ctx.beginPath(); ctx.arc(lerp(xs[0], xs[2], p), 300, 24, 0, TAU); ctx.fillStyle = C.gold; ctx.fill(); outline(ctx, 6); ctx.restore();
  ['SƏHƏR', 'GÜNORTA', 'AXŞAM'].forEach((lb, i) => { const on = Math.max(0, 1 - Math.abs(p * 2 - i) * 1.4); big(ctx, lb, xs[i], 238, 66, on > 0.3 ? C.gold : C.white, 1 + 0.12 * on, { sw: 0.13, alpha: o }); });
}

// D (s5): the station building with its real sign + capacity bars 445 vs ≈382
function sBars(ctx, t, IMG) {
  full(ctx, IMG.P2, t, S.D, { z0: 1.0, z1: 1.07, dur: 7, fx: 0.5, fy: 0.55 });
  const o = tIn(t, S.D) * tOut(t, S.L); if (o <= 0) return;
  const x0 = 90, full5 = 900, rows = [['BİLƏSUVAR', 445, 200, C.gold, G1a, G1b, ''], ['ƏVVƏLKİ BÜTÜN STANSİYALAR', 382, 410, '#DCE6EE', G2a, G2b, '≈' + NB]];
  ctx.save(); ctx.globalAlpha = o; const g = ctx.createLinearGradient(0, 0, 0, 660); g.addColorStop(0, 'rgba(3,8,16,0.5)'); g.addColorStop(0.5, 'rgba(3,8,16,0.34)'); g.addColorStop(0.8, 'rgba(3,8,16,0.12)'); g.addColorStop(1, 'rgba(3,8,16,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, 660); ctx.restore();
  rows.forEach(([nm, v, y, col, a, b, pre]) => {
    const vis = o * clamp((t - a + 0.25) / 0.25), p = E.inOutCubic(prog(t, a, b)); if (vis <= 0) return;
    ctx.save(); ctx.globalAlpha = vis; ctx.textAlign = 'left'; ctx.lineJoin = 'round'; ctx.font = font(60, 800, D); ctx.lineWidth = 8; ctx.strokeStyle = C.ink; ctx.strokeText(nm, x0, y); ctx.fillStyle = C.white; ctx.fillText(nm, x0, y);
    const w = Math.max(30, full5 * v / 445 * p); rrect(ctx, x0, y + 22, w, 104, 16); ctx.fillStyle = col; ctx.fill(); outline(ctx, 5);
    ctx.font = font(78, 800, D); const s1 = pre + Math.round(v * E.inOutCubic(prog(p >= 1 ? t : Math.floor(t * 10 + 1e-6) / 10, a, b))) + NB + 'MVt', tw = ctx.measureText(s1).width; if (w > tw + 50) { ctx.fillStyle = C.ink; ctx.fillText(s1, x0 + w - tw - 26, y + 102); } ctx.restore();
  });
}
// L: end card
function sEnd(ctx, t, IMG) {
  const t0 = S.L;
  full(ctx, IMG.P3, t, t0, { z0: 1.05, z1: 1.14, dur: 6.5, fx: 0.5, fy: 0.5, dim: 0.16 });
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
    text(ctx, 'Biləsuvarlı', 45, -10, font(56, 800, UI), C.ink, 'center'); text(ctx, 'dostuna göndər', 45, 56, font(56, 800, UI), C.ink, 'center'); ctx.restore(); }
}

M.film({
  fonts: [font(40, 800, D), font(40, 800, UI), font(40, 700, UI)],
  images: {"P1": "assets/P1.jpg", "P2": "assets/P2.jpg", "P3": "assets/P3.jpg"},
  hits: HITS,
  draw(ctx, u, t, IMG) {
    const seq = [[0, sHook], [S.B, sPitch], [S.C, sTrack], [S.D, sBars], [S.L, sEnd]];
    let j = 1; while (j < seq.length && t >= seq[j][0] + 0.25) j++;
    if (j >= seq.length) sEnd(ctx, t, IMG);
    else dissolve(ctx, t, seq[j][0], () => seq[j - 1][1](ctx, t, IMG), () => seq[j][1](ctx, t, IMG), 0.45);
    subtitles(ctx, t);
  },
  post(ctx, u, t) { for (let i = 0; i < 90; i++) { ctx.fillStyle = `rgba(240,230,210,${0.01 + 0.015 * hash01(i, 9)})`;
    ctx.fillRect(hash01(i, Math.floor(t * 30)) * W, hash01(i + 5, Math.floor(t * 30) + 1) * H, 2, 2); } },
});
