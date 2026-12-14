// "8 qaz quyusu Amerikada" — @bilirdinizmi_az 18:30 animated reel, Mon 14 Dec 2026 (trend), NO voice (ElevenLabs free credits: 154 left).
// SOCAR + bp agreement, Miami 13 Dec 2026: 8 gas wells in Louisiana; bpx (bp) operates/drills, SOCAR takes a non-operated share.
// Twist: Bibiheybət oil well 1846, 13 years before the Drake well (1859). Facts only, no praise (AZ POLITICS RULE).
// FULL-SCREEN photos, ONE fixed subtitle bar, max one decoration at a time.
import * as M from './lib/motion.js';
const { W, H, FORMAT, E, prog, lerp, spring, SPRING, font, text, rrect, shake, hash01, clamp, TAU } = M;

const TIMING = {"dur": 26.5, "chunks": [{"t0": 0.0, "text": "Amerikada 8 qaz quyusu —", "keys": ["8", "qaz"], "t1": 2.3}, {"t0": 2.3, "text": "onlarda Azərbaycanın|da payı var!", "keys": ["Azərbaycanın", "payı"], "t1": 4.8}, {"t0": 4.8, "text": "SOCAR və bp|Mayamidə saziş imzaladı.", "keys": ["SOCAR", "bp"], "t1": 7.6}, {"t0": 7.6, "text": "Luizianadakı quyuları|bp qazacaq,", "keys": ["Luizianadakı", "bp"], "t1": 10.0}, {"t0": 10.0, "text": "SOCAR isə pay alır.", "keys": ["SOCAR", "pay"], "t1": 12.0}, {"t0": 12.0, "text": "Ən maraqlısı:", "keys": ["maraqlısı:"], "t1": 13.4}, {"t0": 13.4, "text": "Bibiheybətdə neft quyusu|1846-cı ildə qazılıb.", "keys": ["Bibiheybətdə", "1846-cı"], "t1": 16.6}, {"t0": 16.6, "text": "Amerikadakı Dreyk quyusundan", "keys": ["Dreyk"], "t1": 18.6}, {"t0": 18.6, "text": "13 il əvvəl!", "keys": ["13", "il"], "t1": 20.4}, {"t0": 20.4, "text": "Bəyən və izlə —", "keys": ["Bəyən", "izlə"], "t1": 21.9}, {"t0": 21.9, "text": "hər gün bilmədiyin bir fakt!", "keys": ["fakt!"], "t1": 26.5}]};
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
const WH = (t, from, to) => [B(t), 'whip', 'whoosh', { len: 0.3, from, to }];
const NB = ' ';
const NOBAR = false;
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
  if (sub) { ctx.font = font(Math.max(40, size * 0.38), 700, UI); w = Math.max(w, ctx.measureText(sub).width + size * 0.8); }
  const sz2 = Math.max(40, size * 0.38), h = size * 1.5 + (sub ? sz2 * 1.5 : 0), y0 = -h / 2;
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
const S = { A: 0, A2: C0(1), B: C0(2), B2: C0(2) + 1.4, C: C0(3), D: C0(4), E: C0(5), F: C0(6), F2: C0(6) + 1.7, G: C0(7), G2: C0(7) + 1.1, H: C0(8), L: C0(9) };
const card = (ctx, w, h, edge = C.gold) => { rrect(ctx, -w / 2, -h / 2, w, h, 40); ctx.fillStyle = 'rgba(3,10,16,0.88)'; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = edge; ctx.stroke(); };
const hit = (t, t0, a = 0.18) => (t < t0 ? 1 : 1 + a * Math.exp(-(t - t0) * 8));
const WELLT = (i) => 0.35 + i * 0.13;
const HITS = [
  [B(0.02), 'hook', 'thud'], ...Array.from({ length: 8 }, (_, i) => [B(WELLT(i)), 'well ' + (i + 1), 'tick']),
  WH(S.A2, 600, 2200), [B(S.A2 + 0.15), 'PAYI VAR', 'impact'],
  WH(S.B, 2200, 600), [B(S.B + 0.12), 'SOCAR + bp', 'thud'], WH(S.B2, 600, 2200), [B(S.B2 + 0.12), 'SAZİŞ', 'impact'],
  WH(S.C, 2200, 600), [B(S.C + 0.12), 'Luiziana', 'tick'], [B(S.C + 1.25), 'bp qazır', 'thud'],
  WH(S.D, 600, 2200), [B(S.D + 0.12), 'SOCAR', 'thud'], [B(S.D + 1.0), 'pay', 'impact'],
  WH(S.E, 2200, 600), [B(S.E + 0.12), '1887', 'tick'],
  WH(S.F, 600, 2200), [B(S.F + 0.15), 'rewind', 'whoosh'], [B(S.F + 1.3), '1846', 'impact'],
  WH(S.F2, 2200, 600), [B(S.F2 + 0.12), 'Bibiheybət', 'tick'],
  WH(S.G, 600, 2200), [B(S.G + 0.12), 'Drake', 'thud'], WH(S.G2, 2200, 600), [B(S.G2 + 0.12), 'E. Drake', 'tick'],
  WH(S.H, 2200, 600), [B(S.H + 0.2), '1846', 'tick'], [B(S.H + 0.9), '1859', 'tick'], [B(S.H + 1.15), '13 İL', 'impact'],
  WH(S.L, 600, 2200), [B(S.L + 0.05), 'BƏYƏN', 'click'], [B(S.L + 0.6), 'İZLƏ', 'thud'], [B(S.L + 1.4), 'send line', 'tick'],
];
function derrick(ctx, x, y, h, col = C.white) {
  ctx.save(); ctx.translate(x, y); ctx.beginPath(); ctx.moveTo(-h * 0.32, 0); ctx.lineTo(0, -h); ctx.lineTo(h * 0.32, 0);
  ctx.moveTo(-h * 0.22, -h * 0.32); ctx.lineTo(h * 0.22, -h * 0.32); ctx.moveTo(-h * 0.12, -h * 0.64); ctx.lineTo(h * 0.12, -h * 0.64);
  ctx.moveTo(-h * 0.22, -h * 0.32); ctx.lineTo(h * 0.12, -h * 0.64); ctx.moveTo(h * 0.22, -h * 0.32); ctx.lineTo(-h * 0.12, -h * 0.64);
  ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.lineWidth = h * 0.13; ctx.strokeStyle = C.ink; ctx.stroke(); ctx.lineWidth = h * 0.07; ctx.strokeStyle = col; ctx.stroke(); ctx.restore();
}
// A: hook — 8 QAZ QUYUSU AMERİKADA on frame 0 (Haynesville rig, Louisiana) + 8 derricks counting up
function sHook(ctx, t, IMG) {
  full(ctx, IMG.rig, t, -0.3, { z0: 1.35, z1: 1.55, dur: 2.8, fx: 0.47, fy: 0.5, dim: 0.25 });
  big(ctx, 'AMERİKADA', cx, 230, 96, C.white, 1, { sw: 0.1 });
  const k = hit(t, 0.02, 0.1);
  ctx.save(); ctx.translate(cx, 540); ctx.scale(k, k);
  big(ctx, '8', -200, 150, 400, C.gold, 1, { sw: 0.07 });
  big(ctx, 'QAZ', 150, 20, 150, C.white, 1, { sw: 0.09 }); big(ctx, 'QUYUSU', 150, 160, 120, C.white, 1, { sw: 0.1 });
  ctx.restore();
  for (let i = 0; i < 8; i++) { const q = pop(t, WELLT(i)); if (q <= 0) continue; ctx.save(); ctx.translate(cx + (i - 3.5) * 112, 1075); ctx.scale(q, q); derrick(ctx, 0, 0, 120, i < 8 ? C.gold : C.white); ctx.restore(); }
  big(ctx, 'SOCAR + bp · LUİZİANA', cx, 1190, 56, C.chalk, 1, { fam: UI, wt: 700, sw: 0.14 });
}
// A2: Azerbaijan has a share — Flame Towers + AZ-flag stamp
function flagStamp(ctx, x, y, k) {
  if (k <= 0) return; const q = Math.min(1, k), sc = lerp(1.4, 1, q) * (k > 1 ? k : 1);
  ctx.save(); ctx.translate(x, y); ctx.rotate(-0.05); ctx.scale(sc, sc);
  const w = 760, h = 300; rrect(ctx, -w / 2, -h / 2, w, h, 40); ctx.save(); ctx.clip();
  ['#00B5E2', '#EF3340', '#509E2F'].forEach((c, i) => { ctx.fillStyle = c; ctx.fillRect(-w / 2, -h / 2 + i * h / 3, w, h / 3 + 1); }); ctx.restore();
  rrect(ctx, -w / 2, -h / 2, w, h, 40); outline(ctx, 8);
  big(ctx, 'AZƏRBAYCANIN', 0, -22, 84, C.white, 1, { sw: 0.14 }); big(ctx, 'DA PAYI VAR', 0, 88, 96, C.white, 1, { sw: 0.14 });
  ctx.restore();
}
function sShare(ctx, t, IMG) { full(ctx, IMG.flame, t, S.A2, { z0: 1.0, z1: 1.25, dur: 2.5, fx: 0.4, fy: 0.3 }); flagStamp(ctx, cx, 700, pop(t, S.A2 + 0.12)); }
// B: SOCAR + bp in Miami
function sMiami(ctx, t, IMG) { full(ctx, IMG.mia_bay, t, S.B, { z0: 1.0, z1: 1.12, dur: 1.6, fx: 0.72, fy: 0.5 }); label(ctx, 'SOCAR + bp', 'Mayami · 13 dekabr 2026', pop(t, S.B + 0.1)); }
function sDeal(ctx, t, IMG) { full(ctx, IMG.mia_night, t, S.B2, { z0: 1.0, z1: 1.12, dur: 1.6, fx: 0.42, fy: 0.5 });
  stamp(ctx, 'SAZİŞ', cx, 600, 150, pop(t, S.B2 + 0.1), { sub: '8 qaz quyusu · Luiziana', rot: -0.05 }); }
// C: Louisiana — map (EIA), then "bp qazır"
function sLouisiana(ctx, t, IMG) {
  full(ctx, IMG.hmap, t, S.C, { crop: [200, 150, 980, 800], small: true, z0: 1.0, z1: 1.1, dur: 2.4, cy: 640, bright: 0.35 });
  if (t < S.C + 1.2) label(ctx, 'LUİZİANA, ABŞ', 'Haynesville qaz yatağı', pop(t, S.C + 0.1));
  else stamp(ctx, 'QAZIMA: bp', cx, 1060, 104, pop(t, S.C + 1.25), { sub: 'bitməsi: 2027', rot: -0.04 });
}
// D: SOCAR takes a share — SOCAR Tower + pie
function sSocar(ctx, t, IMG) {
  full(ctx, IMG.oilrocks, t, S.D, { z0: 1.0, z1: 1.12, dur: 2.0, fx: 0.35, fy: 0.5, panX: 0.3 });
  if (t < S.D + 0.95) { label(ctx, 'SOCAR', 'Neft Daşları · Xəzər', pop(t, S.D + 0.1)); return; }
  const q = pop(t, S.D + 1.0); if (q <= 0) return; ctx.save(); ctx.translate(cx, 920); ctx.scale(q, q);
  ctx.beginPath(); ctx.arc(0, 0, 190, 0, TAU); ctx.fillStyle = C.chalk; ctx.fill(); outline(ctx, 8);
  const p = E.outCubic(prog(t, S.D + 1.0, S.D + 1.5)); ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, 190, -Math.PI / 2, -Math.PI / 2 + TAU * 0.3 * p); ctx.closePath(); ctx.fillStyle = C.gold; ctx.fill(); outline(ctx, 8);
  ctx.restore(); big(ctx, 'PAY', cx + 230, 760, 110, C.gold, Math.min(1, q), { sw: 0.12 });
}
// E: "Ən maraqlısı" — Baku gusher, 1887 (A. Michon)
const MICH = [900, 560, 1200, 2133];
function sGusher(ctx, t, IMG) { full(ctx, IMG.michon, t, S.E, { crop: MICH, z0: 1.0, z1: 1.12, dur: 1.5, fy: 0.3, filt: 'contrast(1.25) brightness(0.95)' }); label(ctx, 'BAKI NEFTİ', '1887-ci ilin fotosu', pop(t, S.E + 0.1)); }
// F: Bibiheybət — year counter rewinds 2026 -> 1846
function sBibi(ctx, t, IMG) {
  full(ctx, IMG.bibi, t, S.F, { z0: 1.0, z1: 1.12, dur: 1.9, fy: 0.3, dim: 0.15 });
  const p = E.inOutCubic(prog(t, S.F + 0.15, S.F + 1.3)), yr = Math.round(lerp(2026, 1846, p));
  const k = hit(t, S.F + 1.3, 0.16); ctx.save(); ctx.translate(cx, 640); ctx.scale(k, k); card(ctx, 760, 330);
  big(ctx, String(yr), 0, 80, 230, p >= 1 ? C.gold : C.white, 1, { sw: 0.06 }); ctx.restore();
}
function sOilfield(ctx, t, IMG) { full(ctx, IMG.bibi2023, t, S.F2, { z0: 1.0, z1: 1.12, dur: 1.6, fx: 0.45, fy: 0.4 }); label(ctx, 'BİBİHEYBƏT, BAKI', 'bu gün', pop(t, S.F2 + 0.1)); }
// G: Drake well, Titusville 1859
function sDrake(ctx, t, IMG) { full(ctx, IMG.drake, t, S.G, { z0: 1.0, z1: 1.1, dur: 1.2, fx: 0.55, fy: 0.4 }); label(ctx, 'DREYK QUYUSU', 'Pensilvaniya, ABŞ · 1859', pop(t, S.G + 0.1)); }
function sEdrake(ctx, t, IMG) { full(ctx, IMG.edrake, t, S.G2, { z0: 1.0, z1: 1.1, dur: 1.2, fx: 0.5, fy: 0.25 }); label(ctx, 'EDVİN DREYK', 'amerikalı neftçi', pop(t, S.G2 + 0.1)); }
// H: timeline 1846 BAKI -> 1859 ABŞ, 13 İL
function sGap(ctx, t, IMG) {
  full(ctx, IMG.drake_today, t, S.H, { z0: 1.0, z1: 1.1, dur: 1.9, fy: 0.5, dim: 0.45 });
  const k = pop(t, S.H + 0.05); if (k <= 0) return; ctx.save(); ctx.translate(cx, 820); ctx.scale(Math.min(1, k), Math.min(1, k)); card(ctx, 960, 400);
  const x0 = -320, x1 = 320, p = E.inOutCubic(prog(t, S.H + 0.25, S.H + 0.9));
  ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.strokeStyle = 'rgba(244,238,226,0.25)'; ctx.beginPath(); ctx.moveTo(x0, 10); ctx.lineTo(x1, 10); ctx.stroke();
  ctx.strokeStyle = C.gold; ctx.beginPath(); ctx.moveTo(x0, 10); ctx.lineTo(lerp(x0, x1, p), 10); ctx.stroke();
  const node = (x, yr, city, t0, col) => { const q = pop(t, t0); if (q <= 0) return; ctx.save(); ctx.translate(x, 10); ctx.scale(q, q);
    ctx.beginPath(); ctx.arc(0, 0, 30, 0, TAU); ctx.fillStyle = col; ctx.fill(); outline(ctx, 6);
    text(ctx, yr, 0, -60, font(84, 800, D), C.white, 'center'); text(ctx, city, 0, 105, font(56, 800, UI), col, 'center'); ctx.restore(); };
  node(x0, '1846', 'BAKI', S.H + 0.2, C.gold); node(x1, '1859', 'ABŞ', S.H + 0.9, C.chalk);
  const q = pop(t, S.H + 1.15); if (q > 0) { ctx.save(); ctx.translate(0, 290); ctx.rotate(-0.05); ctx.scale(q, q); rrect(ctx, -170, -62, 340, 124, 24); ctx.fillStyle = C.red; ctx.fill(); outline(ctx, 6);
    text(ctx, '13 İL', 0, 34, font(96, 800, D), C.white, 'center'); ctx.restore(); }
  ctx.restore();
}
// L: end card
function sEnd(ctx, t, IMG) {
  const t0 = S.L;
  full(ctx, IMG.flame_night, t, t0, { z0: 1.0, z1: 1.12, dur: 6.6, dim: 0.55, fx: 0.4, filt: 'blur(5px)' });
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
    text(ctx, 'Neftçi', 45, -10, font(56, 800, UI), C.ink, 'center'); text(ctx, 'dostuna göndər', 45, 56, font(56, 800, UI), C.ink, 'center'); ctx.restore(); }
}


M.film({
  fonts: [font(40, 800, D), font(40, 800, UI), font(40, 700, UI)],
  images: {"bibi": "assets/bibi.jpg", "bibi2023": "assets/bibi2023.jpg", "drake": "assets/drake.jpg", "drake_today": "assets/drake_today.jpg", "edrake": "assets/edrake.jpg", "flame": "assets/flame.jpg", "flame_night": "assets/flame_night.jpg", "hmap": "assets/hmap.jpg", "mia_bay": "assets/mia_bay.jpg", "mia_night": "assets/mia_night.jpg", "michon": "assets/michon.jpg", "oilrocks": "assets/oilrocks.jpg", "rig": "assets/rig.jpg"},
  hits: HITS,
  draw(ctx, u, t, IMG) {
    const seq = [[0, sHook], [S.A2, sShare], [S.B, sMiami], [S.B2, sDeal], [S.C, sLouisiana], [S.D, sSocar], [S.E, sGusher], [S.F, sBibi], [S.F2, sOilfield], [S.G, sDrake], [S.G2, sEdrake], [S.H, sGap], [S.L, sEnd]];
    let j = 1; while (j < seq.length && t >= seq[j][0] + 0.2) j++;
    if (j >= seq.length) sEnd(ctx, t, IMG);
    else whip(ctx, t, seq[j][0], () => seq[j - 1][1](ctx, t, IMG), () => seq[j][1](ctx, t, IMG), 0.3);
    subtitles(ctx, t);
  },
  post(ctx, u, t) { for (let i = 0; i < 120; i++) { ctx.fillStyle = `rgba(240,230,210,${0.012 + 0.02 * hash01(i, 9)})`;
    ctx.fillRect(hash01(i, Math.floor(t * 30)) * W, hash01(i + 5, Math.floor(t * 30) + 1) * H, 2, 2); } },
});
