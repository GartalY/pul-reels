// "55 santimetr qar!" — @bilirdinizmi_az 18:30 animated reel, Wed 9 Dec 2026 (trend), NO voice (ElevenLabs credits used up until 13 Dec) — subtitle bar carries it.
// Winter storm: Əlibəy (Zaqatala) 55 sm, Sarıbaş (Qax) 50 sm (MHX 9 Dec 10:00); 8 Dec AZAL Bakı–Naxçıvan flight returned (wind); Baku 11 Dec 2002 50 sm.
// FULL-SCREEN photos, ONE fixed subtitle bar, max one decoration at a time.
import * as M from './lib/motion.js';
const { W, H, FORMAT, E, prog, lerp, spring, SPRING, font, text, rrect, shake, hash01, clamp, TAU } = M;

const TIMING = {"dur": 26.0, "chunks": [{"t0": 0.0, "text": "55 santimetr qar!", "keys": ["55", "santimetr"], "t1": 1.6}, {"t0": 1.6, "text": "Bu səhər Zaqatalanın", "keys": ["Zaqatalanın"], "t1": 3.0}, {"t0": 3.0, "text": "Əlibəy kəndində", "keys": ["Əlibəy"], "t1": 4.0}, {"t0": 4.0, "text": "qar yarım metri keçdi.", "keys": ["yarım", "metri"], "t1": 5.8}, {"t0": 5.8, "text": "Qaxda isə qar", "keys": ["Qaxda"], "t1": 7.0}, {"t0": 7.0, "text": "50 santimetrə çatıb.", "keys": ["50"], "t1": 8.6}, {"t0": 8.6, "text": "Dünən güclü külək", "keys": ["külək"], "t1": 10.0}, {"t0": 10.0, "text": "Naxçıvana uçan təyyarəni", "keys": ["Naxçıvana"], "t1": 11.5}, {"t0": 11.5, "text": "geri qaytardı.", "keys": ["geri"], "t1": 12.8}, {"t0": 12.8, "text": "Bəs Bakı?", "keys": ["Bakı?"], "t1": 14.2}, {"t0": 14.2, "text": "Paytaxtın son onilliklərin", "keys": ["onilliklərin"], "t1": 15.7}, {"t0": 15.7, "text": "ən güclü qarı", "keys": ["ən", "güclü"], "t1": 16.9}, {"t0": 16.9, "text": "2002-ci ildə yağıb:", "keys": ["2002-ci"], "t1": 18.4}, {"t0": 18.4, "text": "50 santimetr!", "keys": ["50", "santimetr!"], "t1": 20.0}, {"t0": 20.0, "text": "Bəyən və izlə —", "keys": ["Bəyən", "izlə"], "t1": 21.7}, {"t0": 21.7, "text": "hər gün bilmədiyin bir fakt!", "keys": ["fakt!"], "t1": 26.0}]};
const CROPS = {"agcay": {"fx": 0.45}, "ilisu_fizuli": {"fx": 0.5}, "ilisu_hamam": {"fx": 0.5}, "xazna": {"fx": 0.62}, "azal05": {"fx": 0.55}, "azal80": {"fx": 0.6}, "us_street": {"fx": 0.5}, "us_cars": {"fx": 0.5}, "bakusnow1": {"fx": 0.5}, "us_flame": {"fx": 0.5}, "us_pine": {"fx": 0.5}};
const NAMES = {"qax": "Sarıbaş kəndində 50 sm qar", "cars": "paytaxtda qar günü"};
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
  ctx.save(); ctx.translate(-p * W, 0); a(); ctx.restore(); ctx.save(); ctx.translate((1 - p) * W, 0); b(); ctx.restore();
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
  const w = Math.max(ctx.measureText(name).width, sub ? (ctx.font = font(48, 700, UI), ctx.measureText(sub).width) : 0) + 90;
  rrect(ctx, -w / 2, -118, w, sub ? 196 : 140, 26); ctx.fillStyle = 'rgba(3,10,16,0.74)'; ctx.fill();
  ctx.fillStyle = C.gold; ctx.fillRect(-w / 2 + 30, -118, (w - 60) * q, 8);
  big(ctx, name, 0, -20, ns, C.white, 1, { sw: 0.08 });
  if (sub) big(ctx, sub, 0, 48, 48, C.gold, 1, { fam: UI, wt: 700, sw: 0.12 });
  ctx.restore();
}

// ---------------------------------------------------------------- SUBTITLE BAR (fixed, lower third, phrases)
function subtitles(ctx, t) {
  const y0 = BAR0, y1 = BAR1;
  ctx.save(); rrect(ctx, 36, y0, W - 72, y1 - y0, 26); ctx.fillStyle = 'rgba(3,10,16,0.86)'; ctx.fill();
  ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(255,198,41,0.55)'; ctx.stroke(); ctx.restore();
  const ch = CH.find((c) => t >= c.t0 && t < c.t1) || (t >= CH[CH.length - 1].t1 ? CH[CH.length - 1] : null); if (!ch) return;
  const a = ch.t0 <= 0 ? 1 : clamp((t - ch.t0) / 0.08);
  const words = ch.text.split(' '); const maxW = W - 72 - 80;
  let size = 76, lines;
  for (;;) {
    ctx.font = font(size, 800, D); const sw = ctx.measureText(' ').width; lines = [[]]; let lw = 0;
    for (const w of words) { const ww = ctx.measureText(w).width;
      if (lines[lines.length - 1].length && lw + sw + ww > maxW) { lines.push([]); lw = 0; }
      lw += (lines[lines.length - 1].length ? sw : 0) + ww; lines[lines.length - 1].push(w); }
    if (lines.length <= 2 || size < 50) break; size -= 4;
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
// ---------------------------------------------------------------- shots
const P = (k, o = {}) => ({ ...o, ...(CROPS[k] || {}) });
const S = { A: 0, B: C0(1), C: C0(3), D: C0(4), E: C0(5), F: C0(6), G: C0(7), H: C0(9), I: C0(10), J: C0(11), K: C0(12), L: C0(14) };
const SNOW = '#EAF4FF', ICE = '#8FD3FF';
const HITS = [
  [B(0.02), 'hook', 'thud'], [B(0.5), 'sm', 'impact'],
  WH(S.B, 600, 2200), [B(S.B + 0.2), 'pin Zaqatala', 'tick'], [B(S.B + 0.9), 'pin Baku', 'tick'],
  WH(S.C, 2200, 600), [B(S.C + 0.1), 'ruler', 'type', { n: 8, len: 1.0 }], [B(S.C + 1.15), '55', 'impact'],
  WH(S.D, 600, 2200), [B(S.D + 0.1), 'Qax', 'tick'],
  WH(S.E, 2200, 600), [B(S.E + 0.15), 'bar1', 'tick'], [B(S.E + 0.45), 'bar2', 'tick'], [B(S.E + 0.9), '50', 'thud'],
  WH(S.F, 600, 2200), [B(S.F + 0.1), 'wind', 'whoosh', { len: 0.6 }], [B(S.F + 0.4), 'stamp wind', 'impact'],
  WH(S.G, 2200, 600), [B(S.G + 0.2), 'route', 'tick'], [B(S.G + 1.6), 'u-turn', 'whoosh', { len: 0.4 }], [B(S.G + 2.0), 'GERİ', 'impact'],
  WH(S.H, 600, 2200), [B(S.H + 0.1), 'Baku?', 'thud'],
  WH(S.I, 2200, 600), WH(S.J, 600, 2200),
  WH(S.K, 2200, 600), [B(S.K + 0.1), '2002', 'thud'], [B(C0(13)), '50 sm', 'impact'],
  WH(S.L, 600, 2200), [B(S.L + 0.05), 'BƏYƏN', 'click'], [B(S.L + 0.6), 'İZLƏ', 'thud'], [B(S.L + 1.4), 'send line', 'tick'],
];
function card(ctx, w, h, edge = C.gold) { rrect(ctx, -w / 2, -h / 2, w, h, 40); ctx.fillStyle = 'rgba(3,10,16,0.88)'; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = edge; ctx.stroke(); }
// falling snow overlay (seeded, pure function of t)
function snowfall(ctx, t, n = 90, a = 0.85) {
  for (let i = 0; i < n; i++) { const r = 2 + 5 * hash01(i, 3), sp2 = 90 + 160 * hash01(i, 4);
    const y = ((hash01(i, 1) * H + t * sp2) % (H + 40)) - 20, x = (hash01(i, 2) * W + 40 * Math.sin(t * 1.3 + i)) % W;
    ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fillStyle = `rgba(255,255,255,${a * (0.5 + 0.5 * hash01(i, 5))})`; ctx.fill(); }
}

// A: hook — 55 SM QAR, named (Zaqatala · Əlibəy) on frame 0
function sHook(ctx, t, IMG) {
  full(ctx, IMG.ilisu_fizuli, t, -0.2, P('ilisu_fizuli', { z0: 1.0, z1: 1.1, dur: 2.2, dim: 0.1 }));
  snowfall(ctx, t);
  ctx.save(); shake(ctx, B(t), B(0.5), 12, 3, 0.2); ctx.translate(cx, 620);
  rrect(ctx, -470, -320, 940, 640, 40); ctx.fillStyle = 'rgba(3,10,16,0.88)'; ctx.fill(); ctx.lineWidth = 7; ctx.strokeStyle = ICE; ctx.stroke();
  text(ctx, 'BU SƏHƏR · 9 DEKABR', 0, -225, font(50, 800, D), ICE, 'center');
  const k = t < 0.5 ? 1 : 1 + 0.15 * Math.exp(-(t - 0.5) * 8);
  ctx.save(); ctx.translate(0, 0); ctx.scale(k, k); text(ctx, '55' + NB + 'SM', 0, 40, font(250, 800, D), C.white, 'center'); ctx.restore();
  text(ctx, 'QAR', 0, 140, font(84, 800, D), ICE, 'center');
  text(ctx, 'ZAQATALA · ƏLİBƏY KƏNDİ', 0, 250, font(54, 800, UI), C.gold, 'center');
  ctx.restore();
}
// B: NASA satellite map of the region, pins on Zaqatala–Qax and Baku
function sMap(ctx, t, IMG) {
  const img = IMG.modis2; if (!img) return;
  const sc0 = Math.max(W / img.width, H / img.height) * 1.1; ctx.save(); ctx.filter = 'blur(26px) brightness(0.4)';
  ctx.drawImage(img, (W - img.width * sc0) / 2, (H - img.height * sc0) / 2, img.width * sc0, img.height * sc0); ctx.restore();
  const MX = 120, MW = 1640; const z = 1.0 * (1.06) ** clamp((t - S.B) / 2.4), sc = (W / MW) * z, dw = img.width * sc, dh = img.height * sc, ox = (W - MW * sc) / 2, oy = 640 - dh / 2;
  ctx.save(); ctx.beginPath(); ctx.rect(0, oy, W, dh); ctx.clip(); ctx.drawImage(img, ox - MX * sc, oy, dw, dh); ctx.restore();
  text(ctx, 'BÖYÜK QAFQAZ · NASA PEYK ŞƏKLİ', cx, oy - 40, font(42, 800, UI), C.chalk, 'center');
  const pin = (px, py, name, t0, col, dx = 0) => { const k = pop(t, t0); if (k <= 0) return; const x = ox + (px - MX) * sc, y = oy + py * sc;
    ctx.save(); ctx.translate(x, y); ctx.beginPath(); ctx.arc(0, 0, 70 * k, 0, TAU); ctx.lineWidth = 6; ctx.strokeStyle = col; ctx.stroke();
    ctx.beginPath(); ctx.arc(0, 0, 12, 0, TAU); ctx.fillStyle = col; ctx.fill(); ctx.scale(k, k);
    big(ctx, name, dx, -95, 66, C.white, 1, { sw: 0.16 }); ctx.restore(); };
  pin(330, 330, 'ZAQATALA · QAX', S.B + 0.2, ICE, 230);
  pin(1600, 870, 'BAKI', S.B + 0.9, C.gold);
}
// C: ruler — snow rises 0 → 55 sm, the 50 sm "yarım metr" line
function sRuler(ctx, t, IMG) {
  full(ctx, IMG.agcay, t, S.C, P('agcay', { z0: 1.0, z1: 1.12, dur: 1.8, dim: 0.35, filt: 'saturate(0.15) brightness(1.15)' }));
  snowfall(ctx, t, 60, 0.6);
  const p = E.outCubic(prog(t, S.C + 0.1, S.C + 1.15)), v = Math.round(55 * p);
  const x0 = 300, yb = 1130, pxcm = 11;
  ctx.save(); rrect(ctx, x0 - 70, yb - 70 * pxcm - 30, 140, 70 * pxcm + 60, 24); ctx.fillStyle = 'rgba(3,10,16,0.8)'; ctx.fill();
  for (let c = 0; c <= 70; c += 5) { const y = yb - c * pxcm; ctx.fillStyle = C.chalk; ctx.fillRect(x0 - 50, y - 2, c % 10 ? 30 : 50, 4);
    if (c % 10 === 0) text(ctx, String(c), x0 + 30, y + 14, font(36, 700, UI), C.chalk, 'center'); }
  ctx.fillStyle = SNOW; ctx.globalAlpha = 0.95; ctx.fillRect(x0 - 50, yb - 55 * pxcm * p, 50, 55 * pxcm * p); ctx.globalAlpha = 1;
  // 50 sm line
  const y50 = yb - 50 * pxcm; ctx.setLineDash([18, 12]); ctx.lineWidth = 5; ctx.strokeStyle = C.gold; ctx.beginPath(); ctx.moveTo(x0 + 70, y50); ctx.lineTo(W - 90, y50); ctx.stroke(); ctx.setLineDash([]);
  text(ctx, 'YARIM METR', 690, y50 - 22, font(48, 800, D), C.gold, 'center');
  const k = t >= S.C + 1.15 ? 1 + 0.2 * Math.exp(-(t - S.C - 1.15) * 8) : 1;
  ctx.save(); ctx.translate(690, 860); ctx.scale(k, k); big(ctx, v + NB + 'SM', 0, 0, 190, C.white, 1, { sw: 0.08 }); ctx.restore();
  text(ctx, 'Əlibəy kəndi', 690, 950, font(50, 800, UI), ICE, 'center');
  ctx.restore();
}
function sQax(ctx, t, IMG) { full(ctx, IMG.ilisu_hamam, t, S.D, P('ilisu_hamam', { z0: 1.0, z1: 1.12, dur: 1.4 })); snowfall(ctx, t, 50, 0.6); label(ctx, 'QAX RAYONU', NAMES.qax, pop(t, S.D + 0.1)); }
// E: two bars — Əlibəy 55, Sarıbaş 50
function sBars(ctx, t, IMG) {
  full(ctx, IMG.xazna, t, S.E, P('xazna', { z0: 1.0, z1: 1.1, dur: 1.8, dim: 0.3, filt: 'saturate(0.35)' }));
  const k = pop(t, S.E + 0.05); if (k <= 0) return;
  ctx.save(); ctx.translate(cx, 640); ctx.scale(k, k); card(ctx, 940, 560, ICE);
  text(ctx, 'QAR · BU SƏHƏR', 0, -195, font(56, 800, D), ICE, 'center');
  [['ƏLİBƏY', 'Zaqatala', 55, S.E + 0.15], ['SARIBAŞ', 'Qax', 50, S.E + 0.45]].forEach(([n, r, v, t0], i) => {
    const y = -70 + i * 170, q = E.outCubic(prog(t, t0, t0 + 0.45)), len = 560 * (v / 55) * q;
    text(ctx, n, -420, y - 6, font(52, 800, D), C.white, 'left'); text(ctx, r, -420, y + 48, font(42, 700, UI), C.chalk, 'left');
    rrect(ctx, -110, y - 40, Math.max(1, len), 70, 18); ctx.fillStyle = i ? ICE : SNOW; ctx.fill();
    if (q > 0.05) { const s2 = i === 1 && t >= S.E + 0.9 ? 1 + 0.2 * Math.exp(-(t - S.E - 0.9) * 8) : 1; ctx.save(); ctx.translate(-110 + len - 20, y + 18); ctx.scale(s2, s2); text(ctx, Math.round(v * q) + ' sm', 0, 0, font(52, 800, D), C.ink, 'right'); ctx.restore(); }
  });
  ctx.restore();
}
// F: strong wind — streaks across the plane photo + stamp
function sWind(ctx, t, IMG) {
  full(ctx, IMG.azal05, t, S.F, P('azal05', { z0: 1.0, z1: 1.12, dur: 1.4, dim: 0.2, panX: 0.3 }));
  ctx.save(); ctx.lineCap = 'round';
  for (let i = 0; i < 26; i++) { const y = 150 + hash01(i, 7) * 1000, len = 160 + 260 * hash01(i, 8), sp2 = 1400 + 900 * hash01(i, 9);
    const x = ((hash01(i, 6) * (W + 600) + (t - S.F) * sp2) % (W + 600)) - 300; ctx.globalAlpha = 0.25 + 0.4 * hash01(i, 10);
    ctx.lineWidth = 3 + 4 * hash01(i, 11); ctx.strokeStyle = C.white; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + len, y + 20 * Math.sin(i)); ctx.stroke(); }
  ctx.restore();
  stamp(ctx, 'GÜCLÜ KÜLƏK', cx, 600, 96, pop(t, S.F + 0.4), { bg: C.chalk, sub: 'dünən · 8 dekabr' });
}
// G: Bakı → Naxçıvan route, plane turns back
function sFlight(ctx, t, IMG) {
  full(ctx, IMG.azal80, t, S.G, P('azal80', { z0: 1.0, z1: 1.12, dur: 2.8, dim: 0.35 }));
  const k = pop(t, S.G + 0.05); if (k <= 0) return;
  ctx.save(); ctx.translate(cx, 620); ctx.scale(k, k); card(ctx, 960, 560, C.gold);
  text(ctx, 'AZAL · BAKI → NAXÇIVAN', 0, -200, font(52, 800, D), C.gold, 'center');
  const ax = 370, bx = -370, yy = 40, arc = (u) => [lerp(ax, bx, u), yy - Math.sin(u * Math.PI) * 170];
  ctx.setLineDash([16, 14]); ctx.lineWidth = 5; ctx.strokeStyle = 'rgba(255,255,255,0.45)'; ctx.beginPath();
  for (let u = 0; u <= 1.001; u += 0.02) { const [x, y] = arc(u); u ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke(); ctx.setLineDash([]);
  [[ax, 'BAKI'], [bx, 'NAXÇIVAN']].forEach(([x, n]) => { ctx.beginPath(); ctx.arc(x, yy, 16, 0, TAU); ctx.fillStyle = C.white; ctx.fill(); text(ctx, n, x, yy + 74, font(50, 800, UI), C.white, 'center'); });
  // plane: out to 0.55, then back home
  const go = E.inOutCubic(prog(t, S.G + 0.2, S.G + 1.6)) * 0.55, back = E.inOutCubic(prog(t, S.G + 1.7, S.G + 2.6));
  const u = go * (1 - back); const [px, py] = arc(u); const [qx, qy] = arc(Math.min(1, u + (back > 0 ? -0.02 : 0.02)));
  ctx.save(); ctx.translate(px, py); ctx.rotate(Math.atan2(qy - py, qx - px)); ctx.fillStyle = C.gold;
  ctx.beginPath(); ctx.moveTo(34, 0); ctx.lineTo(-20, -12); ctx.lineTo(-24, 0); ctx.lineTo(-20, 12); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(6, 0); ctx.lineTo(-10, -32); ctx.lineTo(-16, -30); ctx.lineTo(-8, 0); ctx.lineTo(-16, 30); ctx.lineTo(-10, 32); ctx.closePath(); ctx.fill(); ctx.restore();
  const g = t >= S.G + 2.0 ? Math.min(1.08, pop(t, S.G + 2.0)) : 0;
  if (g > 0) { ctx.save(); ctx.translate(0, 200); ctx.scale(g, g); text(ctx, 'GERİ QAYITDI', 0, 20, font(76, 800, D), C.red, 'center'); ctx.restore(); }
  ctx.restore();
}
function sAsk(ctx, t, IMG) { full(ctx, IMG.us_street, t, S.H, P('us_street', { z0: 1.0, z1: 1.14, dur: 1.4 })); snowfall(ctx, t, 60, 0.6); stamp(ctx, 'BƏS BAKI?', cx, 620, 140, pop(t, S.H + 0.1), { bg: C.gold }); }
function sCars(ctx, t, IMG) { full(ctx, IMG.us_cars, t, S.I, P('us_cars', { z0: 1.0, z1: 1.12, dur: 1.5, panX: 0.25 })); snowfall(ctx, t, 50, 0.6); label(ctx, 'BAKI', NAMES.cars, pop(t, S.I + 0.1)); }
function sPark(ctx, t, IMG) { full(ctx, IMG.bakusnow1, t, S.J, P('bakusnow1', { z0: 1.0, z1: 1.12, dur: 1.2 })); snowfall(ctx, t, 50, 0.6); }
// K: payoff — Baku 2002, 50 sm
function sRecord(ctx, t, IMG) {
  full(ctx, IMG.us_flame, t, S.K, P('us_flame', { z0: 1.0, z1: 1.14, dur: 3.1, dim: 0.3 }));
  snowfall(ctx, t, 70, 0.7);
  const k = pop(t, S.K + 0.05); if (k <= 0) return; const t50 = C0(13);
  ctx.save(); ctx.translate(cx, 620); ctx.scale(k, k); card(ctx, 900, 600, C.gold);
  text(ctx, 'BAKI · 11 DEKABR', 0, -205, font(58, 800, D), C.gold, 'center');
  const s1 = 1 + 0.1 * Math.exp(-Math.max(0, t - S.K - 0.1) * 8);
  ctx.save(); ctx.translate(0, -40); ctx.scale(s1, s1); text(ctx, '2002', 0, 50, font(170, 800, D), C.white, 'center'); ctx.restore();
  if (t >= t50 - 0.02) { const s2 = 1 + 0.25 * Math.exp(-(t - t50) * 8); ctx.save(); ctx.translate(0, 190); ctx.scale(s2, s2); text(ctx, '50' + NB + 'SM QAR', 0, 30, font(104, 800, D), ICE, 'center'); ctx.restore(); }
  else text(ctx, 'son onilliklərin ən güclü qarı', 0, 180, font(52, 800, UI), C.chalk, 'center');
  ctx.restore();
}
// L: end card
function sEnd(ctx, t, IMG) {
  const t0 = S.L;
  full(ctx, IMG.us_pine, t, t0, P('us_pine', { z0: 1.0, z1: 1.1, dur: 6, dim: 0.5 }));
  snowfall(ctx, t, 70, 0.6);
  big(ctx, '@bilirdinizmi_az', cx, 610, 80, C.chalk, 1, { sw: 0.1 });
  const kQ = pop(t, t0 + 0.1);
  if (kQ > 0) { ctx.save(); ctx.translate(cx, 470); ctx.scale(kQ, kQ); big(ctx, 'Sizdə qar yağdı?', 0, 0, 80, C.gold, 1, { sw: 0.1 }); ctx.restore(); }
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
    rrect(ctx, -440, -72, 880, 144, 34); ctx.fillStyle = C.paper; ctx.fill(); outline(ctx, 5);
    const wig = 0.18 * Math.sin((t - t0) * 8) * (t > t0 + 2 ? Math.exp(-((t - t0 - 2) % 1.6) * 3) : 0);
    ctx.save(); ctx.translate(-355, 0); ctx.rotate(wig); envelope(ctx, 0, 0, 90); ctx.restore();
    text(ctx, 'Zaqatalalı, qaxlı', 45, -10, font(52, 800, UI), C.ink, 'center'); text(ctx, 'dostuna göndər', 45, 50, font(52, 800, UI), C.ink, 'center'); ctx.restore(); }
}

M.film({
  fonts: [font(40, 800, D), font(40, 800, UI), font(40, 700, UI)],
  images: {"agcay": "assets/agcay.jpg", "modis2": "assets/modis2.jpg", "ilisu_fizuli": "assets/ilisu_fizuli.jpg", "ilisu_hamam": "assets/ilisu_hamam.jpg", "xazna": "assets/xazna.jpg", "azal05": "assets/azal05.jpg", "azal80": "assets/azal80.jpg", "us_street": "assets/us_street.jpg", "us_cars": "assets/us_cars.jpg", "bakusnow1": "assets/bakusnow1.jpg", "us_flame": "assets/us_flame.jpg", "us_pine": "assets/us_pine.jpg"},
  hits: HITS,
  draw(ctx, u, t, IMG) {
    const seq = [[0, sHook], [S.B, sMap], [S.C, sRuler], [S.D, sQax], [S.E, sBars], [S.F, sWind], [S.G, sFlight], [S.H, sAsk], [S.I, sCars], [S.J, sPark], [S.K, sRecord], [S.L, sEnd]];
    let j = 1; while (j < seq.length && t >= seq[j][0] + 0.2) j++;
    if (j >= seq.length) sEnd(ctx, t, IMG);
    else whip(ctx, t, seq[j][0], () => seq[j - 1][1](ctx, t, IMG), () => seq[j][1](ctx, t, IMG), 0.3);
    if (!NOBAR) subtitles(ctx, t);
  },
  post(ctx, u, t) { for (let i = 0; i < 120; i++) { ctx.fillStyle = `rgba(240,230,210,${0.012 + 0.02 * hash01(i, 9)})`;
    ctx.fillRect(hash01(i, Math.floor(t * 30)) * W, hash01(i + 5, Math.floor(t * 30) + 1) * H, 2, 2); } },
});
