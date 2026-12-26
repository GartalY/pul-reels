// «Azərbaycan Dəmir Yolları: 12 milyon sərnişin» — @bilirdinizmi_az 18:30 animated reel, Sat 26 Dec 2026 (trend), voice = Arif (raw mp3, highpass 60 + atempo 0.92 only).
// ADY passengers, mln: 2021 2.8, 2022 5.2, 2023 7.1, 2024 8.5, 2025 10, 2026 ≈12 (APA/Report 25 Dec). Population 10.26 mln (1 Jan 2026). Trips, not people.
// CALM PACE (Gartal 22 Dec): 4 pictures + end card, one sentence per screen, one decoration per picture, slow Ken Burns, soft dissolves.
import * as M from './lib/motion.js';
const { W, H, FORMAT, E, prog, lerp, spring, SPRING, font, text, rrect, hash01, clamp, TAU } = M;

const TIMING = {"dur": 28.58, "chunks": [{"t0": 0.0, "text": "12 milyon sərnişin!", "keys": ["12 milyon"], "w": 0, "t1": 2.478}, {"t0": 2.478, "text": "Bu, Azərbaycanın|əhalisindən çoxdur.", "keys": ["əhalisindən", "çoxdur"], "w": 4, "t1": 5.553}, {"t0": 5.553, "text": "Azərbaycan Dəmir Yolları|bu ilin rəqəmini açıqladı.", "keys": ["Dəmir", "Yolları"], "w": 8, "t1": 9.038}, {"t0": 9.038, "text": "Amma burada hər gediş|ayrıca sayılır.", "keys": ["gediş", "ayrıca"], "w": 15, "t1": 12.14}, {"t0": 12.14, "text": "2021-ci ildə, pandemiya vaxtı,|cəmi 2,8 milyon idi.", "keys": ["2,8 milyon"], "w": 21, "t1": 17.66}, {"t0": 17.66, "text": "Dekabrın 28-də Xırdalan–Sumqayıt|qatarları da qayıdır.", "keys": ["28-də", "Xırdalan–Sumqayıt"], "w": 34, "t1": 22.309}, {"t0": 22.309, "text": "Bəyən və izlə —|hər gün bilmədiyin bir fakt!", "keys": ["Bəyən", "izlə", "fakt"], "w": 41, "t1": 28.58}], "words": [{"text": "On", "start": 0.15, "end": 0.411}, {"text": "iki", "start": 0.541, "end": 0.672}, {"text": "milyon", "start": 0.759, "end": 1.107}, {"text": "sərnişin!", "start": 1.193, "end": 1.844}, {"text": "Bu,", "start": 2.578, "end": 2.872}, {"text": "Azərbaycanın", "start": 2.959, "end": 3.654}, {"text": "əhalisindən", "start": 3.741, "end": 4.393}, {"text": "çoxdur.", "start": 4.437, "end": 4.89}, {"text": "Azərbaycan", "start": 5.653, "end": 6.202}, {"text": "Dəmir", "start": 6.289, "end": 6.55}, {"text": "Yolları", "start": 6.593, "end": 7.072}, {"text": "bu", "start": 7.115, "end": 7.159}, {"text": "ilin", "start": 7.246, "end": 7.42}, {"text": "rəqəmini", "start": 7.507, "end": 7.941}, {"text": "açıqladı.", "start": 7.985, "end": 8.428}, {"text": "Amma", "start": 9.138, "end": 9.359}, {"text": "burada", "start": 9.446, "end": 9.967}, {"text": "hər", "start": 10.011, "end": 10.141}, {"text": "gediş", "start": 10.228, "end": 10.663}, {"text": "ayrıca", "start": 10.75, "end": 11.098}, {"text": "sayılır.", "start": 11.185, "end": 11.45}, {"text": "İki", "start": 12.24, "end": 12.341}, {"text": "min", "start": 12.428, "end": 12.515}, {"text": "iyirmi", "start": 12.602, "end": 12.82}, {"text": "birdə,", "start": 12.863, "end": 13.472}, {"text": "pandemiya", "start": 13.515, "end": 13.993}, {"text": "vaxtı,", "start": 14.08, "end": 14.776}, {"text": "cəmi", "start": 14.863, "end": 15.211}, {"text": "iki", "start": 15.298, "end": 15.472}, {"text": "milyon", "start": 15.559, "end": 15.907}, {"text": "səkkiz", "start": 15.95, "end": 16.254}, {"text": "yüz", "start": 16.341, "end": 16.458}, {"text": "min", "start": 16.515, "end": 16.602}, {"text": "idi.", "start": 16.733, "end": 16.837}, {"text": "Dekabrın", "start": 17.76, "end": 18.193}, {"text": "iyirmi", "start": 18.28, "end": 18.498}, {"text": "səkkizində", "start": 18.541, "end": 19.411}, {"text": "Xırdalan–Sumqayıt", "start": 19.454, "end": 20.454}, {"text": "qatarları", "start": 20.498, "end": 20.976}, {"text": "da", "start": 21.063, "end": 21.15}, {"text": "qayıdır.", "start": 21.208, "end": 21.482}, {"text": "Bəyən", "start": 22.409, "end": 22.915}, {"text": "və", "start": 23.002, "end": 23.089}, {"text": "izlə", "start": 23.176, "end": 23.524}, {"text": "—", "start": 23.959, "end": 23.988}, {"text": "hər", "start": 24.016, "end": 24.133}, {"text": "gün", "start": 24.22, "end": 24.48}, {"text": "bilmədiyin", "start": 24.654, "end": 25.263}, {"text": "bir", "start": 25.307, "end": 25.35}, {"text": "fakt!", "start": 25.437, "end": 25.983}]};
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
const S = { A: 0, B: C0(2), C: C0(4), D: C0(5), L: C0(6) };
const WH = (t, from, to) => [B(t), 'whoosh', 'whoosh', { len: 0.5, from, to, gain: 0.5 }];
const T2 = wt(4) - 0.1, T4 = wt(15) - 0.1;
const K1 = wt(15) + 0.2, K2 = wt(16) + 0.3, K3 = wt(18) - 0.15;   // tickets, result (≥ 1.8 s on screen)
const P0 = wt(4) + 0.1, P1t = wt(5) + 0.45, Q0 = wt(5) + 0.45, Q1 = wt(7) + 0.1;
const RW = S.C + 0.35, R21 = wt(27) + 0.1;                  // bars: 2026 → back to 2021
const HITS = [
  [B(0.02), 'hook', 'thud'], [B(Q1), 'çoxdur', 'thud'],
  WH(S.B, 900, 300), [B(K1), '1-ci gediş', 'click'], [B(K2), '2-ci gediş', 'click'],
  WH(S.C, 300, 900), [B(wt(28)), '2,8', 'thud'],
  WH(S.D, 900, 300), [B(wt(37)), 'Xırdalan–Sumqayıt', 'click'],
  WH(S.L, 300, 900), [B(S.L + 0.15), 'BƏYƏN', 'click'], [B(S.L + 0.75), 'İZLƏ', 'click'], [B(S.L + 1.5), 'send line', 'tick'],
];
const tIn = (t, a) => clamp((t - a - 0.05) / 0.2), tOut = (t, b) => 1 - clamp((t - (b - 0.36)) / 0.16);
const NB = '\u00a0';
function shade(ctx, y1, k, o) { const g = ctx.createLinearGradient(0, 0, 0, y1); g.addColorStop(0, `rgba(3,8,16,${k})`); g.addColorStop(0.7, `rgba(3,8,16,${k * 0.75})`); g.addColorStop(1, 'rgba(3,8,16,0)'); ctx.save(); ctx.globalAlpha = o; ctx.fillStyle = g; ctx.fillRect(0, 0, W, y1); ctx.restore(); }
function tag(ctx, str, y, size, o, fg = C.ink, bg = C.gold) { if (o <= 0) return; ctx.save(); ctx.globalAlpha = o; ctx.font = font(size, 800, D); const w = ctx.measureText(str).width + size; rrect(ctx, cx - w / 2, y, w, size * 1.45, 22); ctx.fillStyle = bg; ctx.fill(); outline(ctx, 6); text(ctx, str, cx, y + size * 1.08, font(size, 800, D), fg, 'center'); ctx.restore(); }

// A (s1–s2): ADY double-decker train in Baku; hook on frame 0, then passengers against population
function sHook(ctx, t, IMG) {
  full(ctx, IMG.P1, t, 0, { z0: 1.0, z1: 1.12, dur: S.B + 0.5, fx: 0.9, fx1: 0.95, fy: 0.2, grad: 0.5 });
  const o = tOut(t, S.B); if (o <= 0) return; shade(ctx, 700, 0.34, 1);
  const k = 1 + 0.05 * Math.exp(-t * 6), o1 = o * (1 - clamp((t - T2) / 0.2)), o2 = o * clamp((t - T2 - 0.15) / 0.25);
  if (o1 > 0) { big(ctx, '12 MİLYON', cx, 360, 190, C.gold, k, { sw: 0.08, alpha: o1 }); big(ctx, 'SƏRNİŞİN', cx, 510, 140, C.white, k, { sw: 0.1, alpha: o1 }); tag(ctx, 'AZƏRBAYCAN QATARLARI', 570, 70, o1); }
  if (o2 > 0) [['ÖLKƏNİN ƏHALİSİ', 10.26, '10,26', 230, '#DCE6EE', P0 - 0.25, P1t], ['QATARLARDA SƏRNİŞİN', 12, '≈' + NB + '12', 450, C.gold, Q0, Q1]].forEach(([nm, v, lb, y, col, a, b]) => {
    const vis = o2 * clamp((t - a + 0.2) / 0.25), p = E.inOutCubic(prog(t, a, b)); if (vis <= 0) return;
    const x0 = 80, w = Math.max(30, 920 * v / 12 * p); ctx.save(); ctx.globalAlpha = vis; ctx.textAlign = 'left'; ctx.lineJoin = 'round'; ctx.font = font(66, 800, D); ctx.lineWidth = 9; ctx.strokeStyle = C.ink; ctx.strokeText(nm, x0, y); ctx.fillStyle = C.white; ctx.fillText(nm, x0, y);
    rrect(ctx, x0, y + 24, w, 112, 16); ctx.fillStyle = col; ctx.fill(); outline(ctx, 5);
    if (p > 0.55) { ctx.globalAlpha = vis * clamp((p - 0.55) / 0.3); ctx.font = font(82, 800, D); ctx.textAlign = 'right'; ctx.fillStyle = C.ink; ctx.fillText(lb + NB + 'MLN', x0 + w - 28, y + 110); } ctx.restore(); });
}

// B (s3–s4): passengers at the Baku platform (APA); ADY logo, then "one person, two trips = two passengers"
function sTrip(ctx, t, IMG) {
  full(ctx, IMG.P2, t, S.B, { z0: 1.0, z1: 1.1, dur: S.C - S.B + 0.5, fx: 0.5, fy: 0.35, grad: 0.7 });
  const o = tIn(t, S.B) * tOut(t, S.C + 0.12); if (o <= 0) return;
  const o1 = o * (1 - clamp((t - T4) / 0.2)), o2 = o * clamp((t - T4 - 0.15) / 0.25);
  if (o1 > 0) { const L = IMG.LOGO; ctx.save(); ctx.globalAlpha = o1; const w = 760, h = 300, y = 170;
    rrect(ctx, cx - w / 2, y, w, h, 34); ctx.fillStyle = '#FFFFFF'; ctx.fill(); outline(ctx, 5);
    if (L) { const s = Math.min((w - 110) / L.width, (h - 80) / L.height); ctx.drawImage(L, cx - L.width * s / 2, y + h / 2 - L.height * s / 2, L.width * s, L.height * s); }
    ctx.restore(); }
  if (o2 > 0) { shade(ctx, 620, 0.6, o2);
    big(ctx, 'EYNİ ADAM', cx, 215, 92, C.white, 1, { sw: 0.12, alpha: o2 });
    [[-245, '1 GEDİŞ', K1], [245, '1 GEDİŞ', K2]].forEach(([dx, s, a]) => { const q = E.outCubic(prog(t, a - 0.15, a + 0.25)); if (q <= 0) return;
      ctx.save(); ctx.globalAlpha = o2 * q; ctx.translate(cx + dx, 330 + (1 - q) * 30); const w = 400, h = 140; rrect(ctx, -w / 2, -h / 2, w, h, 20); ctx.fillStyle = C.paper; ctx.fill(); outline(ctx, 6);
      ctx.setLineDash([10, 9]); ctx.lineWidth = 4; ctx.strokeStyle = C.rock; ctx.beginPath(); ctx.moveTo(-w / 2 + 52, -h / 2 + 10); ctx.lineTo(-w / 2 + 52, h / 2 - 10); ctx.stroke(); ctx.setLineDash([]);
      text(ctx, s, 24, 25, font(70, 800, D), C.ink, 'center'); ctx.restore(); });
    const q = clamp((t - K2) / 0.25); if (q > 0) big(ctx, '+', cx, 360, 92, C.white, q, { sw: 0.14, alpha: o2 });
    const r = E.outCubic(prog(t, K3, K3 + 0.35)); if (r > 0) big(ctx, '=' + NB + '2 SƏRNİŞİN', cx, 530, 124, C.gold, lerp(0.92, 1, r), { sw: 0.1, alpha: o2 * r }); }
}

// C (s5): Baku station at night; the bars run back from 2026 to 2021
const YR = [[2021, 2.8, '2,8'], [2022, 5.2, '5,2'], [2023, 7.1, '7,1'], [2024, 8.5, '8,5'], [2025, 10, '10'], [2026, 12, '≈12']];
function sYears(ctx, t, IMG) {
  full(ctx, IMG.P3, t, S.C, { z0: 1.0, z1: 1.08, dur: S.D - S.C + 0.5, fx: 0.5, fy: 0.0, grad: 0.5 });
  const o = tIn(t, S.C) * tOut(t, S.D); if (o <= 0) return;
  ctx.save(); ctx.globalAlpha = o; const g = ctx.createLinearGradient(0, 560, 0, 720); g.addColorStop(0, 'rgba(3,8,16,0)'); g.addColorStop(1, 'rgba(3,8,16,0.62)'); ctx.fillStyle = g; ctx.fillRect(0, 560, W, H - 560); ctx.restore();
  const y0 = 1155, bw = 142, gp = 20, x0 = cx - (6 * bw + 5 * gp) / 2, mh = 400;
  YR.forEach(([yr, v, lb], i) => { const a = lerp(RW, R21 - 0.45, (5 - i) / 5), p = E.outCubic(prog(t, a, a + 0.55)); if (p <= 0) return;
    const f = i === 0 ? clamp((t - R21) / 0.3) : 0, dimm = i === 0 ? 1 : 1 - 0.45 * clamp((t - R21) / 0.4), x = x0 + i * (bw + gp), h = mh * v / 12 * p;
    ctx.save(); ctx.globalAlpha = o * dimm * clamp(p * 3); rrect(ctx, x, y0 - h, bw, h, 12); ctx.fillStyle = i === 0 ? C.gold : '#DCE6EE'; ctx.fill(); outline(ctx, 5); ctx.restore();
    big(ctx, String(yr), x + bw / 2, y0 + 62, 58, i === 0 ? C.gold : C.white, 1, { sw: 0.12, alpha: o * dimm * clamp(p * 3) });
    ctx.fontKerning = 'none'; big(ctx, lb, x + bw / 2, y0 - h - 22, lerp(66, 118, f), i === 0 ? C.gold : C.white, 1, { sw: 0.12, alpha: o * dimm * clamp(p * 3) }); ctx.fontKerning = 'auto'; });
  shade(ctx, 420, 0.55, o); big(ctx, 'SƏRNİŞİN SAYI', cx, 235, 100, C.white, 1, { sw: 0.1, alpha: o }); big(ctx, 'milyon, illər üzrə', cx, 318, 60, C.gold, 1, { sw: 0.12, fam: UI, wt: 700, alpha: o });
}

// D (s6): the Sumqayıt train standing at Xırdalan (its display reads "Sumqayıt")
function sBack(ctx, t, IMG) {
  full(ctx, IMG.P4, t, S.D, { z0: 1.02, z1: 1.14, dur: S.L - S.D + 0.5, fx: 0.6, fy: 0.25, grad: 0.6 });
  const o = tIn(t, S.D) * tOut(t, S.L); if (o <= 0) return; shade(ctx, 560, 0.5, o);
  big(ctx, '28 DEKABR', cx, 300, 174, C.gold, lerp(0.94, 1, E.outCubic(prog(t, S.D, S.D + 0.5))), { sw: 0.08, alpha: o });
  tag(ctx, 'XIRDALAN – SUMQAYIT', 355, 74, o * clamp((t - wt(37) + 0.15) / 0.25));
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
    text(ctx, 'Hər gün qatarla gedən', 45, -10, font(56, 800, UI), C.ink, 'center'); text(ctx, 'dostuna göndər', 45, 56, font(56, 800, UI), C.ink, 'center'); ctx.restore(); }
}

M.film({
  fonts: [font(40, 800, D), font(40, 800, UI), font(40, 700, UI)],
  images: {"P1": "assets/P1.jpg", "P2": "assets/P2.jpg", "P3": "assets/P3.jpg", "P4": "assets/P4.jpg", "P5": "assets/P5.jpg", "LOGO": "assets/LOGO.png"},
  hits: HITS,
  draw(ctx, u, t, IMG) {
    const seq = [[0, sHook], [S.B, sTrip], [S.C, sYears], [S.D, sBack], [S.L, sEnd]];
    let j = 1; while (j < seq.length && t >= seq[j][0] + 0.25) j++;
    if (j >= seq.length) sEnd(ctx, t, IMG);
    else dissolve(ctx, t, seq[j][0], () => seq[j - 1][1](ctx, t, IMG), () => seq[j][1](ctx, t, IMG), 0.45);
    subtitles(ctx, t);
  },
  post(ctx, u, t) { for (let i = 0; i < 90; i++) { ctx.fillStyle = `rgba(240,230,210,${0.01 + 0.015 * hash01(i, 9)})`;
    ctx.fillRect(hash01(i, Math.floor(t * 30)) * W, hash01(i + 5, Math.floor(t * 30) + 1) * H, 2, 2); } },
});
