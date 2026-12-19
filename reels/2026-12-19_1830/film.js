// "Ramiz Rövşən 80" — @bilirdinizmi_az 18:30 animated reel, Sat 19 Dec 2026 (trend), voice = Arif (ElevenLabs, atempo 0.92, 0.3 s sentence pauses).
// Xalq şairi Ramiz Rövşən turned 80 (15 Dec), «Şöhrət» order (14 Dec decree), children's poems after grandchildren; twist: screenplay of «Babamızın babasının babası» (1981).
import * as M from './lib/motion.js';
const { W, H, FORMAT, E, prog, lerp, spring, SPRING, font, text, rrect, shake, hash01, clamp, TAU } = M;

const TIMING = {"dur": 27.4, "chunks": [{"t0": 0.0, "text": "Səksən yaşında|Ramiz Rövşən:", "keys": ["Səksən", "Ramiz", "Rövşən"], "w": 0, "t1": 2.742}, {"t0": 2.742, "text": "«Səksən yaşa çatmağı|arzulamışdım».", "keys": ["arzulamışdım"], "w": 4, "t1": 5.433}, {"t0": 5.433, "text": "Xalq şairinin|bu həftə", "keys": ["Xalq", "şairinin"], "w": 8, "t1": 7.042}, {"t0": 7.042, "text": "səksən yaşı|tamam oldu.", "keys": ["səksən"], "w": 12, "t1": 8.994}, {"t0": 8.994, "text": "On dörd dekabrda", "keys": ["On", "dörd", "dekabrda"], "w": 16, "t1": 10.124}, {"t0": 10.124, "text": "ona «Şöhrət» ordeni|verildi.", "keys": ["Şöhrət", "ordeni"], "w": 19, "t1": 12.511}, {"t0": 12.511, "text": "Uşaq şeirlərini|nəvələri doğulandan sonra", "keys": ["Uşaq", "şeirlərini", "nəvələri"], "w": 23, "t1": 14.989}, {"t0": 14.989, "text": "yazmağa başlayıb.", "keys": ["başlayıb"], "w": 28, "t1": 16.55}, {"t0": 16.55, "text": "Çoxu bilmir:", "keys": ["bilmir"], "w": 30, "t1": 17.579}, {"t0": 17.579, "text": "«Babamızın babasının|babası» filminin", "keys": ["Babamızın", "babasının", "babası"], "w": 32, "t1": 19.898}, {"t0": 19.898, "text": "ssenarisini də|o yazıb.", "keys": ["ssenarisini"], "w": 36, "t1": 22.198}, {"t0": 22.198, "text": "Bəyən və izlə —", "keys": ["Bəyən", "izlə"], "w": 40, "t1": 23.698}, {"t0": 23.698, "text": "hər gün bilmədiyin bir fakt!", "keys": ["fakt"], "w": 43, "t1": 27.4}], "words": [{"text": "Səksən", "start": 0.15, "end": 0.541}, {"text": "yaşında", "start": 0.585, "end": 1.107}, {"text": "Ramiz", "start": 1.193, "end": 1.715}, {"text": "Rövşən:", "start": 1.802, "end": 2.759}, {"text": "«Səksən", "start": 2.802, "end": 3.223}, {"text": "yaşa", "start": 3.28, "end": 3.454}, {"text": "çatmağı", "start": 3.541, "end": 3.976}, {"text": "arzulamışdım».", "start": 4.02, "end": 5.449}, {"text": "Xalq", "start": 5.493, "end": 5.71}, {"text": "şairinin", "start": 5.797, "end": 6.319}, {"text": "bu", "start": 6.406, "end": 6.493}, {"text": "həftə", "start": 6.58, "end": 7.015}, {"text": "səksən", "start": 7.102, "end": 7.449}, {"text": "yaşı", "start": 7.536, "end": 7.71}, {"text": "tamam", "start": 7.797, "end": 8.058}, {"text": "oldu.", "start": 8.145, "end": 8.754}, {"text": "On", "start": 9.054, "end": 9.141}, {"text": "dörd", "start": 9.228, "end": 9.358}, {"text": "dekabrda", "start": 9.402, "end": 10.097}, {"text": "ona", "start": 10.184, "end": 10.619}, {"text": "«Şöhrət»", "start": 10.648, "end": 11.01}, {"text": "ordeni", "start": 11.054, "end": 11.358}, {"text": "verildi.", "start": 11.402, "end": 12.271}, {"text": "Uşaq", "start": 12.571, "end": 12.832}, {"text": "şeirlərini", "start": 12.919, "end": 13.615}, {"text": "nəvələri", "start": 13.658, "end": 14.136}, {"text": "doğulandan", "start": 14.223, "end": 14.745}, {"text": "sonra", "start": 14.832, "end": 15.006}, {"text": "yazmağa", "start": 15.049, "end": 15.441}, {"text": "başlayıb.", "start": 15.528, "end": 16.566}, {"text": "Çoxu", "start": 16.61, "end": 16.827}, {"text": "bilmir:", "start": 16.914, "end": 17.61}, {"text": "«Babamızın", "start": 17.639, "end": 18.305}, {"text": "babasının", "start": 18.392, "end": 19.001}, {"text": "babası»", "start": 19.088, "end": 19.493}, {"text": "filminin", "start": 19.552, "end": 19.871}, {"text": "ssenarisini", "start": 19.958, "end": 20.566}, {"text": "də", "start": 20.683, "end": 20.914}, {"text": "o", "start": 20.958, "end": 21.001}, {"text": "yazıb.", "start": 21.045, "end": 22.215}, {"text": "Bəyən", "start": 22.258, "end": 22.823}, {"text": "və", "start": 22.853, "end": 22.91}, {"text": "izlə", "start": 22.997, "end": 23.693}, {"text": "hər", "start": 23.758, "end": 23.867}, {"text": "gün", "start": 24.041, "end": 24.302}, {"text": "bilmədiyin", "start": 24.388, "end": 24.91}, {"text": "bir", "start": 24.997, "end": 25.084}, {"text": "fakt!", "start": 25.128, "end": 25.693}]};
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
const S = { A: 0, B: C0(1), C: C0(2), D: C0(3), E: C0(4), F: wt(20) - 0.12, G: C0(6), G2: C0(7), H: C0(8), I: C0(9), J: C0(10), L: C0(11) };
const card = (ctx, w, h, edge = C.gold) => { rrect(ctx, -w / 2, -h / 2, w, h, 40); ctx.fillStyle = 'rgba(3,10,16,0.88)'; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = edge; ctx.stroke(); };
const hit = (t, t0, a = 0.18) => (t < t0 ? 1 : 1 + a * Math.exp(-(t - t0) * 8));
const HITS = [
  [B(0.02), 'hook 80', 'thud'],
  WH(S.B, 600, 2200), [B(S.B + 0.15), 'quote', 'click'],
  WH(S.C, 2200, 600), [B(S.C + 0.15), 'XALQ ŞAİRİ', 'thud'],
  WH(S.D, 600, 2200), [B(S.D + 0.1), 'years run', 'tick'], [B(wt(12)), '80 lands', 'impact'],
  WH(S.E, 2200, 600), [B(S.E + 0.12), '14 DEKABR', 'thud'],
  WH(S.F, 600, 2200), [B(wt(20) + 0.02), 'ŞÖHRƏT', 'impact'],
  WH(S.G, 2200, 600), [B(S.G + 0.15), 'UŞAQ ŞEİRLƏRİ', 'thud'],
  WH(S.G2, 600, 2200), [B(S.G2 + 0.12), 'BABA ŞAİR', 'click'],
  WH(S.H, 2200, 600), [B(S.H + 0.1), '?', 'tick'],
  WH(S.I, 600, 2200), [B(S.I + 0.15), 'film', 'thud'],
  WH(S.J, 2200, 600), [B(wt(36) + 0.05), 'SSENARİ', 'impact'],
  WH(S.L, 600, 2200), [B(S.L + 0.05), 'BƏYƏN', 'click'], [B(S.L + 0.6), 'İZLƏ', 'thud'], [B(S.L + 1.4), 'send line', 'tick'],
];
const photo = (ctx, img, t, t0, o) => full(ctx, img, t, t0, o);
const SM = (crop, o = {}) => ({ crop, small: true, cy: 600, z0: 1.0, z1: 1.08, dur: 2.4, ...o });
// A: hook — 80 + RAMİZ RÖVŞƏN on frame 0 (Commons portrait)
function sHook(ctx, t, IMG) {
  photo(ctx, IMG.rovshan, t, -0.3, { crop: [700, 260, 1000, 1500], z0: 1.04, z1: 1.16, dur: 3.2, fx: 0.5, fy: 0.25, dim: 0.25 });
  const k = hit(t, 0.02, 0.08);
  ctx.save(); ctx.translate(cx, 720); ctx.scale(k, k);
  big(ctx, '80', 0, 150, 300, C.gold, 1, { sw: 0.06 });
  big(ctx, 'YAŞINDA', 0, 250, 80, C.white, 1, { sw: 0.12 });
  big(ctx, 'RAMİZ RÖVŞƏN', 0, 395, 110, C.white, 1, { sw: 0.1 });
  ctx.restore();
}
// B: «quote» — AZƏRTAC interview
function sQuote(ctx, t, IMG) {
  photo(ctx, IMG.az_wave, t, S.B, SM([90, 0, 700, 630]));
  const q = pop(t, S.B + 0.15); if (q <= 0) return;
  ctx.save(); ctx.translate(cx, 1115); ctx.scale(Math.min(1, q), Math.min(1, q)); card(ctx, 760, 150);
  big(ctx, '«', -300, 50, 150, C.gold, 1, { sw: 0.05 }); text(ctx, 'AZƏRTAC · 18 dekabr', 40, 20, font(60, 800, UI), C.white, 'center'); ctx.restore();
}
// C: Old City — Xalq şairi, Bakı 1946
function sCity(ctx, t, IMG) {
  photo(ctx, IMG.oldtown, t, S.C, { z0: 1.0, z1: 1.12, dur: 1.8, fx: 0.5, fy: 0.45, dim: 0.1 });
  label(ctx, 'XALQ ŞAİRİ', '15 dekabr 1946 · Bakıda doğulub', pop(t, S.C + 0.15));
}
// D: years 1946 → 2026 graphic, 80 lands on «səksən»
function sYears(ctx, t, IMG) {
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, C.deep); g.addColorStop(1, C.night); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  const p = E.outCubic(prog(t, S.D + 0.05, wt(12))), yr = Math.round(1946 + 80 * p);
  big(ctx, String(yr), cx, 330, 150, C.white, 1, { sw: 0.07 });
  const x0 = 140, x1 = W - 140, y = 520; ctx.fillStyle = 'rgba(244,238,226,0.25)'; ctx.fillRect(x0, y - 6, x1 - x0, 12);
  ctx.fillStyle = C.gold; ctx.fillRect(x0, y - 6, (x1 - x0) * p, 12);
  for (let i = 0; i <= 8; i++) { const x = x0 + (x1 - x0) * i / 8, on = p >= i / 8 - 1e-3; ctx.beginPath(); ctx.arc(x, y, on ? 18 : 12, 0, TAU); ctx.fillStyle = on ? C.gold : 'rgba(244,238,226,0.35)'; ctx.fill(); }
  text(ctx, '1946', x0, y + 90, font(54, 700, UI), C.chalk, 'center'); text(ctx, '2026', x1, y + 90, font(54, 700, UI), C.chalk, 'center');
  const age = Math.round(80 * p), k = hit(t, wt(12), 0.2);
  ctx.save(); ctx.translate(cx, 880); ctx.scale(k, k); big(ctx, String(age), 0, 0, 280, age === 80 ? C.gold : C.chalk, 1, { sw: 0.06 });
  text(ctx, 'yaş', 0, 110, font(70, 800, D), C.white, 'center'); ctx.restore();
}
// E: 14 DEKABR — minister's visit
function sDate(ctx, t, IMG) {
  photo(ctx, IMG.az_greet, t, S.E, SM([0, 0, 700, 630]));
  stamp(ctx, '14 DEKABR', cx, 1090, 110, pop(t, S.E + 0.12), { sub: 'Prezident sərəncamı', rot: -0.04 });
}
// F: «ŞÖHRƏT» ORDENİ
function sOrder(ctx, t, IMG) {
  photo(ctx, IMG.az_diploma, t, S.F, SM([200, 0, 700, 630]));
  stamp(ctx, '«ŞÖHRƏT» ORDENİ', cx, 1090, 78, pop(t, wt(20) + 0.02), { rot: 0.04 });
}
// G: children's poems
function sKids(ctx, t, IMG) {
  photo(ctx, IMG.az_table, t, S.G, SM([40, 0, 700, 630]));
  label(ctx, 'UŞAQ ŞEİRLƏRİ', 'nəvələri doğulandan sonra', pop(t, S.G + 0.15));
}
function sKids2(ctx, t, IMG) {
  photo(ctx, IMG.az_hall, t, S.G2, SM([245, 0, 700, 630]));
  stamp(ctx, 'BABA ŞAİR', cx, 1090, 100, pop(t, S.G2 + 0.12), { rot: -0.04 });
}
// H: projector — the secret
function sSecret(ctx, t, IMG) {
  photo(ctx, IMG.projector, t, S.H, { z0: 1.0, z1: 1.14, dur: 1.3, fx: 0.5, fy: 0.4, dim: 0.15 });
  const q = pop(t, S.H + 0.1); if (q <= 0) return; const k = Math.min(1, q) * hit(t, S.H + 0.1, 0.1);
  ctx.save(); ctx.translate(cx, 640); ctx.scale(k, k); card(ctx, 380, 380); big(ctx, '?', 0, 105, 300, C.gold, 1, { sw: 0.05 }); ctx.restore();
}
// I: the film
function sFilm(ctx, t, IMG) {
  photo(ctx, IMG.azfilm, t, S.I, { crop: [300, 0, 1500, 1640], z0: 1.0, z1: 1.1, dur: 2.4, fx: 0.5, fy: 0.5, dim: 0.1 });
  const q = pop(t, S.I + 0.15); if (q <= 0) return; const k = Math.min(1, q);
  ctx.save(); ctx.translate(cx + (1 - k) * -120, 900); ctx.globalAlpha = k; card(ctx, 880, 420);
  big(ctx, '«BABAMIZIN', 0, -80, 96, C.white, 1, { sw: 0.08 }); big(ctx, 'BABASININ', 0, 22, 96, C.white, 1, { sw: 0.08 }); big(ctx, 'BABASI»', 0, 124, 96, C.white, 1, { sw: 0.08 });
  stamp(ctx, 'FİLM · 1981', 0, -235, 60, 1, { rot: -0.03 }); ctx.restore();
}
// J: payoff — he wrote the screenplay
function sWriter(ctx, t, IMG) {
  photo(ctx, IMG.az_laugh, t, S.J, SM([80, 0, 700, 630]));
  stamp(ctx, 'SSENARİ:', cx, 1080, 96, pop(t, wt(36) + 0.05), { sub: 'Ramiz Rövşən', rot: -0.04 });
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
    text(ctx, 'Şeir sevən', 45, -10, font(56, 800, UI), C.ink, 'center'); text(ctx, 'dostuna göndər', 45, 56, font(56, 800, UI), C.ink, 'center'); ctx.restore(); }
}



M.film({
  fonts: [font(40, 800, D), font(40, 800, UI), font(40, 700, UI)],
  images: {"az_diploma": "assets/az_diploma.jpg", "az_greet": "assets/az_greet.jpg", "az_hall": "assets/az_hall.jpg", "az_laugh": "assets/az_laugh.jpg", "az_table": "assets/az_table.jpg", "az_wave": "assets/az_wave.jpg", "azfilm": "assets/azfilm.jpg", "oldtown": "assets/oldtown.jpg", "projector": "assets/projector.jpg", "rovshan": "assets/rovshan.jpg"},
  hits: HITS,
  draw(ctx, u, t, IMG) {
    const seq = [[0, sHook], [S.B, sQuote], [S.C, sCity], [S.D, sYears], [S.E, sDate], [S.F, sOrder], [S.G, sKids], [S.G2, sKids2], [S.H, sSecret], [S.I, sFilm], [S.J, sWriter], [S.L, sEnd]];
    let j = 1; while (j < seq.length && t >= seq[j][0] + 0.2) j++;
    if (j >= seq.length) sEnd(ctx, t, IMG);
    else whip(ctx, t, seq[j][0], () => seq[j - 1][1](ctx, t, IMG), () => seq[j][1](ctx, t, IMG), 0.3);
    subtitles(ctx, t);
  },
  post(ctx, u, t) { for (let i = 0; i < 120; i++) { ctx.fillStyle = `rgba(240,230,210,${0.012 + 0.02 * hash01(i, 9)})`;
    ctx.fillRect(hash01(i, Math.floor(t * 30)) * W, hash01(i + 5, Math.floor(t * 30) + 1) * H, 2, 2); } },
});
