// "Rəşid Məmmədəliyev — Masters qızılı" — @bilirdinizmi_az 18:30 animated reel, Sun 20 Dec 2026 (trend), voice = Arif (ElevenLabs, atempo 0.92, 0.3 s sentence pauses).
// IJF World Judo Masters, Dushanbe, 19 Dec 2026: −73 kg gold, final vs Kazbek Naguchev (UAE) decided by one yuko; last AZ −73 kg Masters gold: Rüstəm Orucov 2018; Oct 2026 bronze at the Baku Worlds.
import * as M from './lib/motion.js';
const { W, H, FORMAT, E, prog, lerp, spring, SPRING, font, text, rrect, shake, hash01, clamp, TAU } = M;

const TIMING = {"dur": 26.0, "chunks": [{"t0": 0.0, "text": "Səkkiz illik gözləmə|bitdi!", "keys": ["Səkkiz", "illik"], "w": 0, "t1": 2.564}, {"t0": 2.564, "text": "Rəşid Məmmədəliyev|cüdo üzrə", "keys": ["Rəşid", "Məmmədəliyev"], "w": 4, "t1": 4.434}, {"t0": 4.434, "text": "Dünya Masters turnirini|qazandı.", "keys": ["Masters", "qazandı"], "w": 8, "t1": 6.995}, {"t0": 6.995, "text": "Yetmiş üç kiloqramda|Masters qızılı", "keys": ["Yetmiş", "üç", "qızılı"], "w": 12, "t1": 9.213}, {"t0": 9.213, "text": "Azərbaycana son dəfə", "keys": ["Azərbaycana"], "w": 17, "t1": 10.691}, {"t0": 10.691, "text": "iki min on səkkizdə|gəlmişdi.", "keys": ["iki", "min", "on", "səkkizdə"], "w": 20, "t1": 12.817}, {"t0": 12.817, "text": "Finalı cəmi|bir yuko həll etdi.", "keys": ["bir", "yuko"], "w": 25, "t1": 15.552}, {"t0": 15.552, "text": "İki ay əvvəl|Bakıda bürünc almışdı.", "keys": ["Bakıda", "bürünc"], "w": 31, "t1": 18.157}, {"t0": 18.157, "text": "İndi isə Düşənbədə|qızıl!", "keys": ["Düşənbədə", "qızıl"], "w": 37, "t1": 20.848}, {"t0": 20.848, "text": "Bəyən və izlə —", "keys": ["Bəyən", "izlə"], "w": 41, "t1": 22.37}, {"t0": 22.37, "text": "hər gün bilmədiyin bir fakt!", "keys": ["fakt"], "w": 45, "t1": 26.0}], "words": [{"text": "Səkkiz", "start": 0.15, "end": 0.672}, {"text": "illik", "start": 0.759, "end": 0.933}, {"text": "gözləmə", "start": 1.02, "end": 1.411}, {"text": "bitdi!", "start": 1.454, "end": 2.324}, {"text": "Rəşid", "start": 2.624, "end": 2.929}, {"text": "Məmmədəliyev", "start": 3.016, "end": 3.798}, {"text": "cüdo", "start": 3.842, "end": 4.059}, {"text": "üzrə", "start": 4.146, "end": 4.407}, {"text": "Dünya", "start": 4.494, "end": 4.842}, {"text": "Masters", "start": 4.929, "end": 5.364}, {"text": "turnirini", "start": 5.494, "end": 5.798}, {"text": "qazandı.", "start": 5.885, "end": 6.755}, {"text": "Yetmiş", "start": 7.055, "end": 7.273}, {"text": "üç", "start": 7.36, "end": 7.476}, {"text": "kiloqramda", "start": 7.534, "end": 8.142}, {"text": "Masters", "start": 8.316, "end": 8.751}, {"text": "qızılı", "start": 8.794, "end": 9.186}, {"text": "Azərbaycana", "start": 9.273, "end": 10.055}, {"text": "son", "start": 10.142, "end": 10.229}, {"text": "dəfə", "start": 10.316, "end": 10.664}, {"text": "iki", "start": 10.751, "end": 10.838}, {"text": "min", "start": 10.925, "end": 11.012}, {"text": "on", "start": 11.099, "end": 11.142}, {"text": "səkkizdə", "start": 11.186, "end": 11.62}, {"text": "gəlmişdi.", "start": 11.664, "end": 12.703}, {"text": "Finalı", "start": 12.877, "end": 13.138}, {"text": "cəmi", "start": 13.312, "end": 13.746}, {"text": "bir", "start": 13.833, "end": 13.92}, {"text": "yuko", "start": 14.007, "end": 14.268}, {"text": "həll", "start": 14.312, "end": 14.529}, {"text": "etdi.", "start": 14.616, "end": 15.569}, {"text": "İki", "start": 15.612, "end": 15.743}, {"text": "ay", "start": 15.83, "end": 15.917}, {"text": "əvvəl", "start": 16.003, "end": 16.351}, {"text": "Bakıda", "start": 16.409, "end": 16.699}, {"text": "bürünc", "start": 16.786, "end": 17.047}, {"text": "almışdı.", "start": 17.134, "end": 17.917}, {"text": "İndi", "start": 18.217, "end": 18.521}, {"text": "isə", "start": 18.608, "end": 18.782}, {"text": "Düşənbədə", "start": 18.956, "end": 19.565}, {"text": "qızıl!", "start": 19.652, "end": 20.864}, {"text": "Bəyən", "start": 20.908, "end": 21.386}, {"text": "və", "start": 21.473, "end": 21.56}, {"text": "izlə", "start": 21.647, "end": 21.995}, {"text": "—", "start": 22.343, "end": 22.386}, {"text": "hər", "start": 22.43, "end": 22.603}, {"text": "gün", "start": 22.69, "end": 22.951}, {"text": "bilmədiyin", "start": 22.995, "end": 23.56}, {"text": "bir", "start": 23.647, "end": 23.734}, {"text": "fakt!", "start": 23.777, "end": 24.343}]};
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
function full(ctx, img, t, t0, { crop = null, z0 = 1.0, z1 = 1.12, dur = 3, fx = 0.5, fy = 0.5, panX = 0, dim = 0, grad = 1, small = false, cy = 680, bright = 0.45, filt = '', fw = 1 } = {}) {
  if (!img) { ctx.fillStyle = C.deep; ctx.fillRect(0, 0, W, H); return; }
  const p = clamp((t - t0) / dur), z = z0 * (z1 / z0) ** p, punch = 1 + 0.05 * Math.exp(-Math.max(0, t - t0) * 9);
  const [sx, sy, sw, sh] = crop || [0, 0, img.width, img.height];
  if (small) {
    const sc0 = Math.max(W / sw, H / sh) * 1.1; ctx.save(); ctx.filter = `blur(28px) brightness(${bright})`;
    ctx.drawImage(img, sx, sy, sw, sh, (W - sw * sc0) / 2, (H - sh * sc0) / 2, sw * sc0, sh * sc0); ctx.restore();
    const sc = (W * fw / sw) * z * punch, dw = sw * sc, dh = sh * sc;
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
const S = { A: 0, B: C0(1), C: C0(2), D: wt(11) - 0.12, E: C0(3), F: C0(4), G: C0(5), H: C0(6), I: C0(7), J: C0(8), L: C0(9) };
const card = (ctx, w, h, edge = C.gold) => { rrect(ctx, -w / 2, -h / 2, w, h, 40); ctx.fillStyle = 'rgba(3,10,16,0.88)'; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = edge; ctx.stroke(); };
const hit = (t, t0, a = 0.18) => (t < t0 ? 1 : 1 + a * Math.exp(-(t - t0) * 8));
const BRONZE = '#C9803F', GOLDC = C.gold;
const HITS = [
  [B(0.02), 'hook 8 İL', 'thud'],
  WH(S.B, 600, 2200), [B(S.B + 0.15), 'name', 'click'],
  WH(S.C, 2200, 600), [B(S.C + 0.12), 'DÜNYA MASTERS', 'thud'],
  WH(S.D, 600, 2200), [B(wt(11) + 0.02), 'QIZIL medal', 'thud'],
  WH(S.E, 2200, 600), [B(S.E + 0.12), '-73', 'thud'],
  WH(S.F, 600, 2200), [B(S.F + 0.15), 'ORUCOV', 'click'],
  WH(S.G, 2200, 600), [B(S.G + 0.1), 'years run', 'tick'], [B(wt(23) + 0.3), '8 lands', 'tick'],
  WH(S.H, 600, 2200), [B(S.H + 0.12), 'FİNAL', 'thud'], [B(wt(28) + 0.02), 'YUKO', 'thud'],
  WH(S.I, 2200, 600), [B(wt(35) + 0.02), 'BÜRÜNC', 'thud'],
  WH(S.J, 600, 2200), [B(wt(40) + 0.02), 'QIZIL flip', 'thud'],
  WH(S.L, 2200, 600), [B(S.L + 0.05), 'BƏYƏN', 'click'], [B(S.L + 0.6), 'İZLƏ', 'thud'], [B(S.L + 1.4), 'send line', 'tick'],
];
const photo = (ctx, img, t, t0, o) => full(ctx, img, t, t0, o);
// medal: disc + ribbon, colour lerps bronze -> gold with mix m
function hex2(c) { return [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16)); }
function mixc(a, b, m) { const A = hex2(a), Bc = hex2(b); return `rgb(${A.map((v, i) => Math.round(lerp(v, Bc[i], m))).join(',')})`; }
function medal(ctx, x, y, r, k, m = 1, word = '', spin = 0) {
  if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
  ctx.fillStyle = '#1F5FBF'; ctx.beginPath(); ctx.moveTo(-r * 0.55, -r * 2.1); ctx.lineTo(-r * 0.15, -r * 0.7); ctx.lineTo(r * 0.15, -r * 0.7); ctx.lineTo(r * 0.55, -r * 2.1); ctx.closePath(); ctx.fill(); outline(ctx, 6);
  ctx.fillStyle = '#E8384F'; ctx.fillRect(-r * 0.12, -r * 2.1, r * 0.24, r * 1.3);
  ctx.save(); ctx.scale(Math.cos(spin) || 0.001, 1);
  const col = mixc(BRONZE, GOLDC, m), g = ctx.createRadialGradient(-r * 0.3, -r * 0.3, r * 0.1, 0, 0, r);
  g.addColorStop(0, mixc('#F2C79A', '#FFF3B0', m)); g.addColorStop(1, col);
  ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.fillStyle = g; ctx.fill(); outline(ctx, 8);
  ctx.beginPath(); ctx.arc(0, 0, r * 0.78, 0, TAU); ctx.lineWidth = 5; ctx.strokeStyle = 'rgba(6,16,24,0.45)'; ctx.stroke();
  if (word) big(ctx, word, 0, r * 0.16, r * 0.42, C.ink, 1, { stroke: null });
  ctx.restore(); ctx.restore();
}
// A: hook — 8 İL / GÖZLƏMƏ BİTDİ! / RƏŞİD MƏMMƏDƏLİYEV on frame 0 (AZERTAC Masters photo, fist up)
function sHook(ctx, t, IMG) {
  photo(ctx, IMG.masters, t, -0.3, { crop: [572, 0, 350, 440], small: true, fw: 0.92, cy: 650, z0: 1.0, z1: 1.06, dur: 3, bright: 0.4 });
  const g = ctx.createLinearGradient(0, 700, 0, 1250); g.addColorStop(0, 'rgba(2,10,16,0)'); g.addColorStop(1, 'rgba(2,10,16,0.85)'); ctx.fillStyle = g; ctx.fillRect(0, 700, W, 560);
  const k = hit(t, 0.02, 0.08);
  ctx.save(); ctx.translate(cx, 900); ctx.scale(k, k);
  big(ctx, '8 İL', 0, 0, 230, C.gold, 1, { sw: 0.06 });
  big(ctx, 'GÖZLƏMƏ BİTDİ!', 0, 110, 92, C.white, 1, { sw: 0.12 });
  big(ctx, 'RƏŞİD MƏMMƏDƏLİYEV', 0, 225, 82, C.white, 1, { sw: 0.12 });
  ctx.restore();
}
// B: name — IJF portrait
function sName(ctx, t, IMG) {
  photo(ctx, IMG.ijf, t, S.B, { small: true, fw: 0.9, cy: 610, z0: 1.0, z1: 1.06, dur: 2, bright: 0.4 });
  label(ctx, 'RƏŞİD MƏMMƏDƏLİYEV', 'Azərbaycan · cüdo · −73 kq', pop(t, S.B + 0.15));
}
// C: Dushanbe — World Masters
function sMasters(ctx, t, IMG) {
  photo(ctx, IMG.dush_eve, t, S.C, { z0: 1.0, z1: 1.12, dur: 1.6, fx: 0.45, fy: 0.5, dim: 0.15 });
  stamp(ctx, 'DÜNYA MASTERS', cx, 1060, 96, pop(t, S.C + 0.12), { sub: 'Düşənbə · 19 dekabr', rot: -0.04 });
}
// D: qazandı — gold medal over the team hug
function sWin(ctx, t, IMG) {
  photo(ctx, IMG.hug, t, S.D, { z0: 1.0, z1: 1.1, dur: 1.3, fx: 0.55, fy: 0.5, dim: 0.15, small: true, cy: 640, fw: 1.6 });
  const k = pop(t, wt(11) + 0.02); const sw = Math.max(0, 1 - (t - wt(11)) * 2.2) * 2.6;
  medal(ctx, cx, 860, 190, Math.min(1, k) * hit(t, wt(11) + 0.02, 0.1), 1, 'QIZIL', sw);
}
// E: −73 kq — Azerbaijan judo team (Konya)
function sKg(ctx, t, IMG) {
  photo(ctx, IMG.konya, t, S.E, { z0: 1.0, z1: 1.12, dur: 2.2, fx: 0.5, fy: 0.3, dim: 0.2 });
  const q = pop(t, S.E + 0.12); if (q <= 0) return; const k = Math.min(1, q) * hit(t, S.E + 0.12, 0.08);
  ctx.save(); ctx.translate(cx, 1000); ctx.scale(k, k); card(ctx, 640, 300); big(ctx, '−73 KQ', 0, 50, 150, C.gold, 1, { sw: 0.06 }); ctx.restore();
}
// F: Rüstəm Orucov — the last −73 kg Masters gold
function sOrujov(ctx, t, IMG) {
  photo(ctx, IMG.orujov, t, S.F, { crop: [150, 0, 1600, 2239], z0: 1.02, z1: 1.12, dur: 1.6, fx: 0.5, fy: 0.15, dim: 0.1 });
  label(ctx, 'RÜSTƏM ORUCOV', 'son Masters qızılı · −73 kq', pop(t, S.F + 0.15));
}
// G: 2018 -> 2026, 8 il
function sYears(ctx, t, IMG) {
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, C.deep); g.addColorStop(1, C.night); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  const tEnd = wt(23) + 0.3, p = E.outCubic(prog(t, S.G + 0.1, tEnd)), yr = Math.round(2018 + 8 * p);
  big(ctx, String(yr), cx, 340, 170, C.white, 1, { sw: 0.07 });
  const x0 = 140, x1 = W - 140, y = 520; ctx.fillStyle = 'rgba(244,238,226,0.25)'; ctx.fillRect(x0, y - 6, x1 - x0, 12);
  ctx.fillStyle = C.gold; ctx.fillRect(x0, y - 6, (x1 - x0) * p, 12);
  for (let i = 0; i <= 8; i++) { const x = x0 + (x1 - x0) * i / 8, on = p >= i / 8 - 1e-3; ctx.beginPath(); ctx.arc(x, y, on ? 18 : 12, 0, TAU); ctx.fillStyle = on ? C.gold : 'rgba(244,238,226,0.35)'; ctx.fill(); }
  text(ctx, '2018', x0, y + 90, font(54, 700, UI), C.chalk, 'center'); text(ctx, '2026', x1, y + 90, font(54, 700, UI), C.chalk, 'center');
  const n = Math.round(8 * p), k = hit(t, tEnd, 0.2);
  ctx.save(); ctx.translate(cx, 930); ctx.scale(k, k); big(ctx, String(n), 0, 0, 300, n === 8 ? C.gold : C.chalk, 1, { sw: 0.06 });
  text(ctx, 'il', 0, 110, font(80, 800, D), C.white, 'center'); ctx.restore();
}
// H: final scoreboard — one yuko
function flag(ctx, x, y, w, h, cols) { cols.forEach((c, i) => { ctx.fillStyle = c; ctx.fillRect(x, y + (h / cols.length) * i, w, h / cols.length + 0.5); }); ctx.strokeStyle = C.ink; ctx.lineWidth = 3; ctx.strokeRect(x, y, w, h); }
function sFinal(ctx, t, IMG) {
  photo(ctx, IMG.univ, t, S.H, { crop: [210, 0, 460, 564], z0: 1.0, z1: 1.08, dur: 2.7, fx: 0.5, fy: 0.4, filt: 'blur(14px) brightness(0.45)' });
  const q = pop(t, S.H + 0.12); if (q <= 0) return; const k = Math.min(1, q);
  const yk = prog(t, wt(28), wt(28) + 0.12), hk = hit(t, wt(28) + 0.02, 0.35);
  ctx.save(); ctx.translate(cx, 760); ctx.scale(k * 1.08, k * 1.08);
  rrect(ctx, -470, -330, 940, 660, 36); ctx.fillStyle = 'rgba(3,10,16,0.92)'; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = C.gold; ctx.stroke();
  big(ctx, 'FİNAL · −73 KQ', 0, -235, 64, C.gold, 1, { fam: UI, wt: 800, sw: 0.1 });
  text(ctx, 'Y', 330, -150, font(54, 800, UI), C.chalk, 'center');
  // row 1 — AZE
  ctx.fillStyle = 'rgba(255,255,255,0.06)'; ctx.fillRect(-440, -120, 880, 190);
  flag(ctx, -415, -60, 105, 72, ['#00B5E2', '#EF3340', '#509E2F']);
  text(ctx, 'MƏMMƏDƏLİYEV', -285, -5, font(64, 800, D), C.white, 'left'); text(ctx, 'Azərbaycan', -285, 50, font(48, 700, UI), C.chalk, 'left');
  ctx.save(); ctx.translate(330, -20); ctx.scale(hk, hk); big(ctx, yk > 0.5 ? '1' : '0', 0, 38, 120, yk > 0.5 ? C.gold : C.chalk, 1, { sw: 0.06 }); ctx.restore();
  // row 2 — UAE
  ctx.fillStyle = 'rgba(255,255,255,0.06)'; ctx.fillRect(-440, 95, 880, 190);
  ctx.save(); flag(ctx, -415, 155, 105, 72, ['#00843D', '#FFFFFF', '#000000']); ctx.fillStyle = '#EF3340'; ctx.fillRect(-415, 155, 28, 72); ctx.restore();
  text(ctx, 'NAQUÇEV', -285, 210, font(64, 800, D), C.white, 'left'); text(ctx, 'BƏƏ', -285, 265, font(48, 700, UI), C.chalk, 'left');
  big(ctx, '0', 330, 233, 120, C.chalk, 1, { sw: 0.06 });
  ctx.restore();
}
// I: Baku — bronze two months ago
function sBronze(ctx, t, IMG) {
  photo(ctx, IMG.baku, t, S.I, { z0: 1.0, z1: 1.12, dur: 2.6, fx: 0.62, fy: 0.5, dim: 0.15, filt: 'saturate(0.6)' });
  const k = pop(t, wt(35) + 0.02);
  medal(ctx, cx, 760, 150, Math.min(1, pop(t, S.I + 0.15)), 0, '');
  stamp(ctx, 'BÜRÜNC', cx, 1070, 96, k, { bg: BRONZE, sub: 'Bakı · oktyabr 2026', rot: -0.04 });
}
// J: payoff — Dushanbe, bronze flips to gold
function sGold(ctx, t, IMG) {
  photo(ctx, IMG.dush_fount, t, S.J, { z0: 1.0, z1: 1.14, dur: 2.7, fx: 0.5, fy: 0.5, dim: 0.25 });
  const tf = wt(40), m = E.inOutCubic(prog(t, tf - 0.2, tf + 0.15)), spin = Math.PI * 2 * E.inOutCubic(prog(t, tf - 0.25, tf + 0.2));
  medal(ctx, cx, 740, 210, Math.min(1, pop(t, S.J + 0.1)) * hit(t, tf + 0.05, 0.15), m, m > 0.5 ? 'QIZIL' : '', spin);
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
    text(ctx, 'Cüdo sevən', 45, -10, font(56, 800, UI), C.ink, 'center'); text(ctx, 'dostuna göndər', 45, 56, font(56, 800, UI), C.ink, 'center'); ctx.restore(); }
}



M.film({
  fonts: [font(40, 800, D), font(40, 800, UI), font(40, 700, UI)],
  images: {"baku": "assets/baku.jpg", "dush_eve": "assets/dush_eve.jpg", "dush_fount": "assets/dush_fount.jpg", "hug": "assets/hug.jpg", "ijf": "assets/ijf.jpg", "konya": "assets/konya.jpg", "masters": "assets/masters.jpg", "orujov": "assets/orujov.jpg", "univ": "assets/univ.jpg"},
  hits: HITS,
  draw(ctx, u, t, IMG) {
    const seq = [[0, sHook], [S.B, sName], [S.C, sMasters], [S.D, sWin], [S.E, sKg], [S.F, sOrujov], [S.G, sYears], [S.H, sFinal], [S.I, sBronze], [S.J, sGold], [S.L, sEnd]];
    let j = 1; while (j < seq.length && t >= seq[j][0] + 0.2) j++;
    if (j >= seq.length) sEnd(ctx, t, IMG);
    else whip(ctx, t, seq[j][0], () => seq[j - 1][1](ctx, t, IMG), () => seq[j][1](ctx, t, IMG), 0.3);
    subtitles(ctx, t);
  },
  post(ctx, u, t) { for (let i = 0; i < 120; i++) { ctx.fillStyle = `rgba(240,230,210,${0.012 + 0.02 * hash01(i, 9)})`;
    ctx.fillRect(hash01(i, Math.floor(t * 30)) * W, hash01(i + 5, Math.floor(t * 30) + 1) * H, 2, 2); } },
});
