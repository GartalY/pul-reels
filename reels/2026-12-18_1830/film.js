// "45 alim" — @bilirdinizmi_az 18:30 animated reel, Fri 18 Dec 2026 (trend), voice = Arif (ElevenLabs, atempo 0.92, 0.3 s sentence pauses).
// Stanford–Elsevier Top 2% (2026 single-year): 45 researchers at AZ institutions, AZ 81st of 169, Khazar 15, BSU 7. Twist: Landau entered Baku University at 14.
import * as M from './lib/motion.js';
const { W, H, FORMAT, E, prog, lerp, spring, SPRING, font, text, rrect, shake, hash01, clamp, TAU } = M;

const TIMING = {"dur": 26.6, "chunks": [{"t0": 0.0, "text": "Stanford siyahısı:|dünyanın ən çox", "keys": ["Stanford"], "w": 0, "t1": 2.873}, {"t0": 2.873, "text": "istinad olunan|alimləri arasında", "keys": ["istinad", "olunan"], "w": 5, "t1": 4.96}, {"t0": 4.96, "text": "45 nəfər|Azərbaycanda çalışır.", "keys": ["45", "nəfər"], "w": 9, "t1": 7.781}, {"t0": 7.781, "text": "Azərbaycan 169 ölkə|arasında 81-cidir.", "keys": ["169", "81-cidir."], "w": 14, "t1": 12.255}, {"t0": 12.255, "text": "Ən çox alim|Xəzər Universitetindəndir.", "keys": ["Xəzər", "Universitetindəndir."], "w": 22, "t1": 15.294}, {"t0": 15.294, "text": "Fizikadan Nobel alan|Lev Landau da", "keys": ["Nobel", "Lev", "Landau"], "w": 27, "t1": 17.815}, {"t0": 17.815, "text": "14 yaşında Bakıda|universitetə daxil olub.", "keys": ["14", "yaşında"], "w": 33, "t1": 21.246}, {"t0": 21.246, "text": "Bəyən və izlə —", "keys": ["Bəyən", "izlə"], "w": 40, "t1": 22.898}, {"t0": 22.898, "text": "hər gün bilmədiyin bir fakt!", "keys": ["fakt!"], "w": 44, "t1": 26.6}], "words": [{"text": "Stanford", "start": 0.15, "end": 0.759}, {"text": "siyahısı:", "start": 0.802, "end": 1.715}, {"text": "dünyanın", "start": 1.802, "end": 2.411}, {"text": "ən", "start": 2.454, "end": 2.585}, {"text": "çox", "start": 2.672, "end": 2.846}, {"text": "istinad", "start": 2.933, "end": 3.367}, {"text": "olunan", "start": 3.411, "end": 3.715}, {"text": "alimləri", "start": 3.802, "end": 4.237}, {"text": "arasında", "start": 4.367, "end": 4.846}, {"text": "qırx", "start": 5.02, "end": 5.193}, {"text": "beş", "start": 5.28, "end": 5.454}, {"text": "nəfər", "start": 5.541, "end": 5.802}, {"text": "Azərbaycanda", "start": 5.889, "end": 6.585}, {"text": "çalışır.", "start": 6.672, "end": 7.754}, {"text": "Azərbaycan", "start": 7.841, "end": 8.798}, {"text": "yüz", "start": 8.841, "end": 8.972}, {"text": "altmış", "start": 9.059, "end": 9.32}, {"text": "doqquz", "start": 9.406, "end": 9.667}, {"text": "ölkə", "start": 9.754, "end": 9.972}, {"text": "arasında", "start": 10.015, "end": 10.624}, {"text": "səksən", "start": 10.667, "end": 10.972}, {"text": "birincidir.", "start": 11.059, "end": 12.015}, {"text": "Ən", "start": 12.315, "end": 12.445}, {"text": "çox", "start": 12.532, "end": 12.706}, {"text": "alim", "start": 12.793, "end": 13.141}, {"text": "Xəzər", "start": 13.315, "end": 13.576}, {"text": "Universitetindəndir.", "start": 13.749, "end": 15.267}, {"text": "Fizikadan", "start": 15.354, "end": 15.962}, {"text": "Nobel", "start": 16.079, "end": 16.31}, {"text": "alan", "start": 16.441, "end": 16.571}, {"text": "Lev", "start": 16.658, "end": 16.832}, {"text": "Landau", "start": 17.006, "end": 17.354}, {"text": "da", "start": 17.571, "end": 17.789}, {"text": "on", "start": 17.875, "end": 17.962}, {"text": "dörd", "start": 18.049, "end": 18.223}, {"text": "yaşında", "start": 18.31, "end": 18.832}, {"text": "Bakıda", "start": 18.875, "end": 19.18}, {"text": "universitetə", "start": 19.267, "end": 19.789}, {"text": "daxil", "start": 19.832, "end": 20.136}, {"text": "olub.", "start": 20.18, "end": 21.006}, {"text": "Bəyən", "start": 21.306, "end": 21.741}, {"text": "və", "start": 21.915, "end": 22.002}, {"text": "izlə", "start": 22.088, "end": 22.523}, {"text": "—", "start": 22.871, "end": 22.915}, {"text": "hər", "start": 22.958, "end": 23.132}, {"text": "gün", "start": 23.219, "end": 23.567}, {"text": "bilmədiyin", "start": 23.654, "end": 24.175}, {"text": "bir", "start": 24.262, "end": 24.349}, {"text": "fakt!", "start": 24.436, "end": 25.045}]};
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
const WD = TIMING.words; const wt = (i) => WD[i].start;
const WH = (t, from, to) => [B(t), 'whip', 'whoosh', { len: 0.3, from, to }];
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
  if (k <= 0) return; const q = Math.min(1, k), sc = lerp(1.4, 1, q) * (k > 1 ? k : 1);
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(sc, sc);
  ctx.font = font(size, 800, D); let w = ctx.measureText(label).width + size * 1.1;
  if (sub) { ctx.font = font(Math.max(50, size * 0.4), 700, UI); w = Math.max(w, ctx.measureText(sub).width + size * 0.8); }
  const sz2 = Math.max(50, size * 0.4), h = size * 1.5 + (sub ? sz2 * 1.5 : 0), y0 = -h / 2;
  rrect(ctx, -w / 2, y0, w, h, size * 0.22); ctx.fillStyle = bg; ctx.fill(); outline(ctx, 7, edge);
  text(ctx, label, 0, y0 + size * 1.08, font(size, 800, D), fg, 'center');
  if (sub) text(ctx, sub, 0, y0 + size * 1.2 + sz2 * 1.15, font(sz2, 700, UI), fg === C.white ? C.white : C.rock, 'center');
  ctx.restore();
}
function whip(ctx, t, t0, a, b, dur = 0.3) {
  const p = E.inOutCubic(prog(t, t0 - dur * 0.55, t0 + dur * 0.45));
  if (p <= 0) return a(); if (p >= 1) return b();
  const clip = () => { ctx.beginPath(); ctx.rect(0, 0, W, H); ctx.clip(); };
  ctx.save(); ctx.translate(-p * W, 0); clip(); a(); ctx.restore(); ctx.save(); ctx.translate((1 - p) * W, 0); clip(); b(); ctx.restore();
}
function envelope(ctx, x, y, w) {
  const h = w * 0.68; ctx.save(); ctx.translate(x, y);
  rrect(ctx, -w / 2, -h / 2, w, h, 6); ctx.fillStyle = C.chalk; ctx.fill(); outline(ctx, 4);
  ctx.beginPath(); ctx.moveTo(-w / 2 + 3, -h / 2 + 3); ctx.lineTo(0, h * 0.08); ctx.lineTo(w / 2 - 3, -h / 2 + 3); outline(ctx, 4); ctx.restore();
}

// FULL-BLEED photo: fills 1080x1920, log Ken-Burns zoom, punch-in on its cut. Small photos: blurred copy behind + sharp on top.
function full(ctx, img, t, t0, { crop = null, z0 = 1.0, z1 = 1.12, dur = 3, fx = 0.5, fy = 0.5, panX = 0, dim = 0, grad = 1, small = false, cy = 680, bright = 0.45, filt = '' } = {}) {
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
    if (filt) ctx.filter = filt; ctx.drawImage(img, sx, sy, sw, sh, ox, oy, dw, dh); ctx.filter = 'none';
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
  const w = Math.max(ctx.measureText(name).width, sub ? (ctx.font = font(54, 700, UI), ctx.measureText(sub).width) : 0) + 90;
  rrect(ctx, -w / 2, -118, w, sub ? 196 : 140, 26); ctx.fillStyle = 'rgba(3,10,16,0.74)'; ctx.fill();
  ctx.fillStyle = C.gold; ctx.fillRect(-w / 2 + 30, -118, (w - 60) * q, 8);
  big(ctx, name, 0, -20, ns, C.white, 1, { sw: 0.08 });
  if (sub) big(ctx, sub, 0, 50, 54, C.gold, 1, { fam: UI, wt: 700, sw: 0.12 });
  ctx.restore();
}

// ---------------------------------------------------------------- SUBTITLE BAR (fixed, lower third, phrases)
function subtitles(ctx, t) {
  const y0 = BAR0, y1 = BAR1;
  ctx.save(); rrect(ctx, 36, y0, W - 72, y1 - y0, 26); ctx.fillStyle = 'rgba(3,10,16,0.86)'; ctx.fill();
  ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(255,198,41,0.55)'; ctx.stroke(); ctx.restore();
  const ch = CH.find((c) => t >= c.t0 && t < c.t1) || (t >= CH[CH.length - 1].t1 ? CH[CH.length - 1] : null); if (!ch) return;
  const a = ch.t0 <= 0 ? 1 : clamp((t - ch.t0) / 0.08);
  const brk = ch.text.indexOf('|'), words = ch.text.replace('|', ' ').split(' '); const maxW = W - 72 - 80;
  let size = 76, lines;
  for (;;) {
    ctx.font = font(size, 800, D); const sw = ctx.measureText(' ').width; lines = [[]]; let lw = 0;
    for (const w of words) { const ww = ctx.measureText(w).width;
      if (lines[lines.length - 1].length && lw + sw + ww > maxW) { lines.push([]); lw = 0; }
      lw += (lines[lines.length - 1].length ? sw : 0) + ww; lines[lines.length - 1].push(w); }
    if (lines.length <= 2 || size < 50) break; size -= 4;
  }
  if (lines.length === 2) { // balanced split: no orphan word on line 2
    const ww = (a) => ctx.measureText(a.join(' ')).width; let best = null;
    for (let i = 1; i < words.length; i++) { const m = Math.max(ww(words.slice(0, i)), ww(words.slice(i))); if (m <= maxW && (!best || m < best[0])) best = [m, i]; }
    if (brk > 0) best = [0, ch.text.slice(0, brk).split(' ').length];
    if (best) lines = [words.slice(0, best[1]), words.slice(best[1])];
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
const S = { A: 0, B: C0(1), C: C0(2), C2: wt(12) - 0.12, D: C0(3), D2: wt(20) + 0.55, E: C0(4), E2: wt(26) + 0.25, F: C0(5), F2: wt(30) - 0.12, G: C0(6), G2: wt(37) - 0.1, L: C0(7) };
const card = (ctx, w, h, edge = C.gold) => { rrect(ctx, -w / 2, -h / 2, w, h, 40); ctx.fillStyle = 'rgba(3,10,16,0.88)'; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = edge; ctx.stroke(); };
const hit = (t, t0, a = 0.18) => (t < t0 ? 1 : 1 + a * Math.exp(-(t - t0) * 8));
const HITS = [
  [B(0.02), 'hook 45', 'thud'],
  WH(S.B, 600, 2200), [B(S.B + 0.12), 'TOP 2%', 'impact'],
  WH(S.C, 2200, 600), [B(S.C + 0.1), 'count 45', 'tick'], [B(wt(12)), '45 lands', 'impact'],
  WH(S.C2, 600, 2200),
  WH(S.D, 2200, 600), [B(S.D + 0.3), 'dots', 'tick'], [B(wt(20)), '81 lights', 'impact'],
  WH(S.D2, 600, 2200), [B(S.D2 + 0.1), '81-ci yer', 'thud'],
  WH(S.E, 2200, 600), [B(S.E + 0.15), 'Xəzər', 'thud'],
  WH(S.E2, 600, 2200), [B(S.E2 + 0.2), 'bar 15', 'tick'], [B(S.E2 + 0.55), 'bar 7', 'tick'],
  WH(S.F, 2200, 600), [B(S.F + 0.15), 'LANDAU', 'thud'],
  WH(S.F2, 600, 2200), [B(S.F2 + 0.12), 'NOBEL', 'impact'],
  WH(S.G, 2200, 600), [B(wt(34) - 0.05), '14 YAŞ', 'impact'],
  WH(S.G2, 600, 2200), [B(S.G2 + 0.15), '1922', 'thud'],
  WH(S.L, 2200, 600), [B(S.L + 0.05), 'BƏYƏN', 'click'], [B(S.L + 0.6), 'İZLƏ', 'thud'], [B(S.L + 1.4), 'send line', 'tick'],
];
const photo = (ctx, img, t, t0, o) => full(ctx, img, t, t0, o);
// A: hook — 45 ALİM on frame 0, Stanford's Hoover Tower
function sHook(ctx, t, IMG) {
  photo(ctx, IMG.hoover, t, -0.3, { z0: 1.12, z1: 1.28, dur: 3.2, fx: 0.5, fy: 0.3, dim: 0.45 });
  const k = hit(t, 0.02, 0.08);
  ctx.save(); ctx.translate(cx, 330); ctx.scale(k, k);
  big(ctx, 'STANFORD SİYAHISI', 0, 0, 78, C.white, 1, { sw: 0.12 });
  big(ctx, '45 ALİM', 0, 270, 220, C.gold, 1, { sw: 0.07 });
  big(ctx, 'dünyanın ən çox istinad olunan', 0, 392, 60, C.white, 1, { fam: UI, wt: 700, sw: 0.14 });
  big(ctx, 'alimləri arasında — Azərbaycanda', 0, 464, 60, C.white, 1, { fam: UI, wt: 700, sw: 0.14 });
  ctx.restore();
}
// B: Green Library — TOP 2% stamp
function sTop(ctx, t, IMG) {
  photo(ctx, IMG.greenlib, t, S.B, { z0: 1.0, z1: 1.14, dur: 2.1, fx: 0.5, fy: 0.35, dim: 0.15 });
  stamp(ctx, 'TOP 2%', cx, 600, 140, pop(t, S.B + 0.12), { sub: 'Stanford · Elsevier, 2026', rot: -0.04 });
}
// C + C2: lab photos with the 45 counter (same counter on both, no re-pop on C2)
function counter(ctx, t, q) {
  if (q <= 0) return; const v = Math.round(45 * E.outCubic(prog(t, S.C + 0.05, wt(12))));
  const h = hit(t, wt(12), 0.15); ctx.save(); ctx.translate(cx, 620); ctx.scale(Math.min(1, q) * h, Math.min(1, q) * h); card(ctx, 720, 440);
  big(ctx, String(v), 0, 70, 260, C.gold, 1, { sw: 0.06 });
  text(ctx, 'alim · Azərbaycanda', 0, 160, font(58, 700, UI), C.white, 'center'); ctx.restore();
}
function sLab(ctx, t, IMG) { photo(ctx, IMG.lab_baku, t, S.C, { z0: 1.0, z1: 1.14, dur: 1.6, fx: 0.5, fy: 0.4, dim: 0.2 }); counter(ctx, t, pop(t, S.C + 0.1)); }
function sLab2(ctx, t, IMG) { photo(ctx, IMG.lab_nci, t, S.C2, { z0: 1.05, z1: 1.18, dur: 2.0, fx: 0.5, fy: 0.4, dim: 0.15 }); counter(ctx, t, 1); }
// D: 169 countries as dots, Azerbaijan = 81st lights up
function sDots(ctx, t, IMG) {
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, C.deep); g.addColorStop(1, C.night); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  big(ctx, '169 ÖLKƏ', cx, 250, 120, C.white, 1, { sw: 0.08 });
  const cols = 13, r = 26, gap = 70, x0 = cx - ((cols - 1) * gap) / 2, y0 = 360;
  const fillT = prog(t, S.D + 0.05, wt(18)), lit = t >= wt(20) - 0.05;
  for (let i = 0; i < 169; i++) {
    const c = i % cols, rr = Math.floor(i / cols), x = x0 + c * gap, y = y0 + rr * gap;
    const on = i / 169 < fillT; if (!on) { ctx.beginPath(); ctx.arc(x, y, r * 0.35, 0, TAU); ctx.fillStyle = 'rgba(255,255,255,0.12)'; ctx.fill(); continue; }
    const az = i === 80; const sc = az && lit ? 1.25 * hit(t, wt(20), 0.5) : 1;
    ctx.beginPath(); ctx.arc(x, y, r * sc, 0, TAU); ctx.fillStyle = az && lit ? C.gold : 'rgba(244,238,226,0.55)'; ctx.fill();
    if (az && lit) { ctx.lineWidth = 6; ctx.strokeStyle = C.ink; ctx.stroke(); }
  }
  if (lit) { const k = pop(t, wt(20)); const i = 80, x = x0 + (i % cols) * gap, y = y0 + Math.floor(i / cols) * gap;
    ctx.save(); ctx.translate(x, y - 84); ctx.scale(Math.min(1, k), Math.min(1, k)); rrect(ctx, -90, -62, 180, 104, 22); ctx.fillStyle = C.gold; ctx.fill(); outline(ctx, 5);
    text(ctx, '81', 0, 22, font(76, 800, D), C.ink, 'center'); ctx.restore(); }
}
// D2: Baku — 81-ci yer
function sRank(ctx, t, IMG) {
  photo(ctx, IMG.flame, t, S.D2, { z0: 1.0, z1: 1.12, dur: 1.8, fx: 0.5, fy: 0.35, dim: 0.2 });
  stamp(ctx, '81-ci YER', cx, 620, 130, pop(t, S.D2 + 0.1), { sub: 'Azərbaycan · 169 ölkə arasında', rot: 0.04 });
}
// E: Khazar University
function sKhazar(ctx, t, IMG) {
  photo(ctx, IMG.khazar, t, S.E, { z0: 1.0, z1: 1.14, dur: 1.9, fx: 0.5, fy: 0.45, dim: 0.05, small: true, cy: 640 });
  label(ctx, 'XƏZƏR UNİVERSİTETİ', 'ən çox alim buradadır', pop(t, S.E + 0.15));
}
// E2: bars — Xəzər 15, BDU 7
function sBars(ctx, t, IMG) {
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, C.deep); g.addColorStop(1, C.night); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  text(ctx, 'siyahıdakı alim sayı', cx, 230, font(66, 700, UI), C.chalk, 'center');
  const base = 1080, sc = 46;
  const bar = (x, v, p, col, lab) => { const h = sc * v * p; rrect(ctx, x - 150, base - h, 300, h, 18); ctx.fillStyle = col; ctx.fill(); outline(ctx, 6);
    if (p > 0.05) big(ctx, String(Math.round(v * p)), x, base - h - 30, 130, C.white, 1, { sw: 0.08 });
    text(ctx, lab, x, base + 80, font(64, 800, D), C.white, 'center'); };
  bar(cx - 210, 15, E.outCubic(prog(t, S.E2 + 0.15, S.E2 + 0.55)), C.gold, 'XƏZƏR');
  bar(cx + 210, 7, E.outCubic(prog(t, S.E2 + 0.5, S.E2 + 0.85)), C.sea, 'BDU');
  ctx.fillStyle = C.chalk; ctx.fillRect(120, base, W - 240, 6);
}
// F: Landau (Nobel Foundation portrait)
function sLandau(ctx, t, IMG) {
  photo(ctx, IMG.landau_nobel, t, S.F, { z0: 1.0, z1: 1.12, dur: 1.5, fx: 0.5, fy: 0.25 });
  label(ctx, 'LEV LANDAU', '1908 · Bakıda doğulub', pop(t, S.F + 0.15));
}
// F2: Landau younger — NOBEL 1962 stamp
function sNobel(ctx, t, IMG) {
  photo(ctx, IMG.landau_young, t, S.F2, { crop: [0, 0, 900, 640], z0: 1.0, z1: 1.1, dur: 1.4, small: true, cy: 600 });
  label(ctx, '', '', 0);
  stamp(ctx, 'NOBEL · 1962', cx, 1060, 96, pop(t, S.F2 + 0.12), { sub: 'fizika', rot: -0.04 });
  label(ctx, '', '', 0);
}
// G: Baku University — 14 YAŞ
function sAge(ctx, t, IMG) {
  photo(ctx, IMG.bsu_first, t, S.G, { z0: 1.0, z1: 1.14, dur: 1.5, fx: 0.5, fy: 0.4, dim: 0.25 });
  const q = pop(t, wt(34) - 0.05); if (q <= 0) return;
  ctx.save(); ctx.translate(cx, 560); const k = Math.min(1, q) * hit(t, wt(34), 0.12); ctx.scale(k, k); card(ctx, 640, 420);
  big(ctx, '14', 0, 70, 260, C.gold, 1, { sw: 0.06 }); text(ctx, 'yaşında tələbə', 0, 160, font(58, 700, UI), C.white, 'center'); ctx.restore();
}
// G2: Baku University yard — 1922
function sUni(ctx, t, IMG) {
  photo(ctx, IMG.bsu_yard, t, S.G2, { z0: 1.0, z1: 1.12, dur: 2.0, fx: 0.5, fy: 0.5 });
  label(ctx, 'BAKI UNİVERSİTETİ', '1922 · Landau buraya daxil olub', pop(t, S.G2 + 0.15));
}

function endBg(ctx, t, t0) {
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, C.deep); g.addColorStop(1, C.night); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ctx.save(); ctx.globalAlpha = 0.35; ctx.lineWidth = 10; ctx.strokeStyle = C.gold; ctx.setLineDash([36, 18]); ctx.lineDashOffset = -t * 80;
  for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(-50, 240 + i * 520); ctx.lineTo(W + 50, 160 + i * 520); ctx.stroke(); } ctx.restore();
}
// L: end card
function sEnd(ctx, t, IMG) {
  const t0 = S.L;
  endBg(ctx, t, t0);
  big(ctx, '@bilirdinizmi_az', cx, 610, 80, C.chalk, 1, { sw: 0.1 });
  const kQ = pop(t, t0 + 0.1);
  if (kQ > 0) { ctx.save(); ctx.translate(cx, 470); ctx.scale(kQ, kQ); big(ctx, 'Bunu bilirdin?', 0, 0, 80, C.gold, 1, { sw: 0.1 }); ctx.restore(); }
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
    rrect(ctx, -440, -88, 880, 176, 34); ctx.fillStyle = C.paper; ctx.fill(); outline(ctx, 5);
    const wig = 0.18 * Math.sin((t - t0) * 8) * (t > t0 + 2 ? Math.exp(-((t - t0 - 2) % 1.6) * 3) : 0);
    ctx.save(); ctx.translate(-355, 0); ctx.rotate(wig); envelope(ctx, 0, 0, 90); ctx.restore();
    text(ctx, 'Alim olmaq istəyən', 45, -10, font(56, 800, UI), C.ink, 'center'); text(ctx, 'dostuna göndər', 45, 56, font(56, 800, UI), C.ink, 'center'); ctx.restore(); }
}



M.film({
  fonts: [font(40, 800, D), font(40, 800, UI), font(40, 700, UI)],
  images: {"bsu_first": "assets/bsu_first.jpg", "bsu_yard": "assets/bsu_yard.jpg", "flame": "assets/flame.jpg", "greenlib": "assets/greenlib.jpg", "hoover": "assets/hoover.jpg", "khazar": "assets/khazar.jpg", "lab_baku": "assets/lab_baku.jpg", "lab_nci": "assets/lab_nci.jpg", "landau_nobel": "assets/landau_nobel.jpg", "landau_young": "assets/landau_young.jpg"},
  hits: HITS,
  draw(ctx, u, t, IMG) {
    const seq = [[0, sHook], [S.B, sTop], [S.C, sLab], [S.C2, sLab2], [S.D, sDots], [S.D2, sRank], [S.E, sKhazar], [S.E2, sBars], [S.F, sLandau], [S.F2, sNobel], [S.G, sAge], [S.G2, sUni], [S.L, sEnd]];
    let j = 1; while (j < seq.length && t >= seq[j][0] + 0.2) j++;
    if (j >= seq.length) sEnd(ctx, t, IMG);
    else whip(ctx, t, seq[j][0], () => seq[j - 1][1](ctx, t, IMG), () => seq[j][1](ctx, t, IMG), 0.3);
    subtitles(ctx, t);
  },
  post(ctx, u, t) { for (let i = 0; i < 120; i++) { ctx.fillStyle = `rgba(240,230,210,${0.012 + 0.02 * hash01(i, 9)})`;
    ctx.fillRect(hash01(i, Math.floor(t * 30)) * W, hash01(i + 5, Math.floor(t * 30) + 1) * H, 2, 2); } },
});
