// "9 yaşlı Sabah 103 yaşlı Vilyarreala qarşı" — @bilirdinizmi_az 18:30 animated reel, Tue 8 Dec 2026 (trend), NO voice (ElevenLabs credits used up until 13 Dec) — subtitle bar carries it.
// UCL league phase MD6: Villarreal v Sabah tonight 21:45 Baku. Sabah (2017) first UCL season, 5 games 3 pts; Villarreal (1923) beat Man United 11:10 on pens in the 2021 Europa League final.
// FULL-SCREEN photos, ONE fixed subtitle bar, max one decoration at a time.
import * as M from './lib/motion.js';
const { W, H, FORMAT, E, prog, lerp, spring, SPRING, font, text, rrect, shake, hash01, clamp, TAU } = M;

const TIMING = {"dur": 26.0, "chunks": [{"t0": 0.0, "text": "9 yaşlı Sabah", "keys": ["9", "Sabah"], "t1": 1.4}, {"t0": 1.4, "text": "103 yaşlı Vilyarreala qarşı!", "keys": ["103", "Vilyarreala"], "t1": 3.0}, {"t0": 3.0, "text": "Bu axşam Çempionlar Liqasında", "keys": ["Çempionlar", "Liqasında"], "t1": 4.8}, {"t0": 4.8, "text": "Sabah Vilyarrealın qonağıdır.", "keys": ["Vilyarrealın"], "t1": 6.5}, {"t0": 6.5, "text": "Bu, Sabahın ilk", "keys": ["ilk"], "t1": 7.9}, {"t0": 7.9, "text": "Çempionlar Liqası mövsümüdür.", "keys": ["mövsümüdür."], "t1": 9.5}, {"t0": 9.5, "text": "5 oyunda 3 xal toplayıb.", "keys": ["5", "3", "xal"], "t1": 11.7}, {"t0": 11.7, "text": "Amma Vilyarreal 2021-də", "keys": ["2021-də"], "t1": 13.2}, {"t0": 13.2, "text": "Mançester Yunaytedi", "keys": ["Mançester", "Yunaytedi"], "t1": 14.6}, {"t0": 14.6, "text": "penaltilərlə 11:10 udub,", "keys": ["11:10"], "t1": 16.9}, {"t0": 16.9, "text": "Avropa Liqasını qazanıb.", "keys": ["Avropa", "Liqasını"], "t1": 18.8}, {"t0": 18.8, "text": "Oyun saat 21:45-də başlayır.", "keys": ["21:45-də"], "t1": 21.0}, {"t0": 21.0, "text": "Bəyən və izlə —", "keys": ["Bəyən", "izlə"], "t1": 22.7}, {"t0": 22.7, "text": "hər gün bilmədiyin bir fakt!", "keys": ["fakt!"], "t1": 26.0}]};
const CROPS = {"hook": {"crop": [220, 0, 760, 1350]}, "stad": {"fx": 0.5}, "match": {"fx": 0.5}, "baku": {"small": true, "cy": 660, "bright": 0.45}, "ucl": {"fx": 0.5}, "pts": {"small": true, "cy": 640, "bright": 0.4}, "town": {"fx": 0.5}, "gdansk": {"crop": [600, 900, 1176, 2091]}, "rulli": {"crop": [860, 0, 1294, 2300]}, "el": {"fx": 0.5}, "kick": {"fx": 0.5}, "end": {"fx": 0.5}};
const NAMES = {"stad": "Estadio de la Cerámica · İspaniya", "match": "Vilyarrealın ləqəbi", "baku": "Bakı · 25 noyabr 2026", "town": "təxminən 50 min nəfər yaşayır", "gdansk": "Avropa Liqası finalı", "rulli": "Vilyarrealın qapıçısı · 2021"};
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
  if (k <= 0) return; const q = Math.min(1, k), sc = lerp(1.8, 1, q) * (k > 1 ? k : 1);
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
function full(ctx, img, t, t0, { crop = null, z0 = 1.0, z1 = 1.12, dur = 3, fx = 0.5, fy = 0.5, panX = 0, dim = 0, grad = 1, small = false, cy = 680, bright = 0.45 } = {}) {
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
    ctx.drawImage(img, sx, sy, sw, sh, ox, oy, dw, dh);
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
const S = { A: 0, B: C0(2), C: C0(3), D: C0(4), E: C0(5), F: C0(6), G: C0(7), H: C0(8), I: C0(9), J: C0(10), K: C0(11), L: C0(12) };
const PEN = S.I + 0.85;
const HITS = [
  [B(0.02), 'hook', 'thud'], [B(C0(1)), '103', 'impact'],
  WH(S.B, 600, 2200), [B(S.B + 0.1), 'stadium', 'tick'],
  WH(S.C, 2200, 600), [B(S.C + 0.1), 'nickname', 'thud'],
  WH(S.D, 600, 2200), [B(S.D + 0.1), 'Baku', 'tick'],
  WH(S.E, 2200, 600), [B(S.E + 0.1), 'stamp', 'impact'],
  WH(S.F, 600, 2200), ...[0, 1, 2, 3, 4].map((i) => [B(S.F + 0.2 + i * 0.25), 'game ' + i, 'tick']), [B(S.F + 0.5), '3 pts', 'thud'],
  WH(S.G, 2200, 600), [B(S.G + 0.1), 'town', 'tick'],
  WH(S.H, 600, 2200), [B(S.H + 0.1), '2021', 'thud'],
  WH(S.I, 2200, 600), [B(S.I + 0.1), 'Rulli', 'tick'], [B(PEN), 'pens', 'type', { n: 10, len: 0.9 }], [B(PEN + 1.0), '11:10', 'impact'],
  WH(S.J, 600, 2200), [B(S.J + 0.1), 'cup', 'impact'],
  WH(S.K, 2200, 600), [B(S.K + 0.1), 'clock', 'thud'],
  WH(S.L, 600, 2200), [B(S.L + 0.05), 'BƏYƏN', 'click'], [B(S.L + 0.6), 'İZLƏ', 'thud'], [B(S.L + 1.4), 'send line', 'tick'],
];
function card(ctx, w, h, edge = C.gold) { rrect(ctx, -w / 2, -h / 2, w, h, 40); ctx.fillStyle = 'rgba(3,10,16,0.88)'; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = edge; ctx.stroke(); }

// A: hook — 9 YAŞ vs 103 YAŞ, both named, on frame 0 (no slide-in)
function sHook(ctx, t, IMG) {
  full(ctx, IMG.hook, t, -0.2, P('hook', { z0: 1.0, z1: 1.08, dur: 3.2, dim: 0.1 }));
  const t1 = C0(1);
  ctx.save(); shake(ctx, B(t), B(t1), 12, 3, 0.2); ctx.translate(cx, 640);
  rrect(ctx, -490, -300, 980, 600, 40); ctx.fillStyle = 'rgba(3,10,16,0.9)'; ctx.fill(); ctx.lineWidth = 7; ctx.strokeStyle = C.gold; ctx.stroke();
  text(ctx, 'ÇEMPİONLAR LİQASI · BU AXŞAM', 0, -215, font(48, 800, D), C.gold, 'center');
  // left: Sabah
  text(ctx, '9' + NB + 'YAŞ', -240, -40, font(124, 800, D), C.white, 'center');
  text(ctx, 'SABAH', -240, 50, font(66, 800, D), C.gold, 'center');
  text(ctx, '2017', -240, 110, font(44, 700, UI), C.chalk, 'center');
  text(ctx, 'vs', -10, 10, font(56, 800, D), C.red, 'center');
  // right: Villarreal, slams in on the 2nd phrase
  const k = t < t1 - 0.05 ? 0.35 : 1 + 0.18 * Math.exp(-Math.max(0, t - t1) * 8);
  ctx.save(); ctx.translate(240, 20); ctx.scale(k, k); ctx.globalAlpha = t < t1 - 0.05 ? 0.35 : 1;
  text(ctx, '103' + NB + 'YAŞ', 0, -60, font(116, 800, D), C.white, 'center');
  text(ctx, 'VİLYARREAL', 0, 30, font(62, 800, D), C.gold, 'center');
  text(ctx, '1923', 0, 90, font(44, 700, UI), C.chalk, 'center'); ctx.restore();
  text(ctx, '21:45 · Bakı vaxtı', 0, 245, font(50, 800, UI), C.white, 'center');
  ctx.restore();
}
function sStad(ctx, t, IMG) { full(ctx, IMG.stad, t, S.B, P('stad', { z0: 1.0, z1: 1.14, dur: 1.8 })); label(ctx, 'VİLYARREAL', NAMES.stad, pop(t, S.B + 0.1)); }
function sMatch(ctx, t, IMG) { full(ctx, IMG.match, t, S.C, P('match', { z0: 1.0, z1: 1.12, dur: 1.7 })); label(ctx, '«SARI SUALTI QAYIQ»', NAMES.match, pop(t, S.C + 0.1)); }
function sBaku(ctx, t, IMG) { full(ctx, IMG.baku, t, S.D, P('baku', { z0: 1.0, z1: 1.12, dur: 1.4 })); label(ctx, 'SABAH – BARSELONA', NAMES.baku, pop(t, S.D + 0.1)); }
function sUcl(ctx, t, IMG) { full(ctx, IMG.ucl, t, S.E, P('ucl', { z0: 1.0, z1: 1.14, dur: 1.6, dim: 0.15 })); stamp(ctx, 'İLK MÖVSÜM', cx, 640, 110, pop(t, S.E + 0.1), { sub: 'Çempionlar Liqası · Sabah' }); }
// F: 5 games, 3 points — 5 circles tick in, the win lights green, points jump to 3
function sPts(ctx, t, IMG) {
  full(ctx, IMG.pts, t, S.F, P('pts', { z0: 1.0, z1: 1.12, dur: 2.2, dim: 0.3 }));
  const k = pop(t, S.F + 0.05); if (k <= 0) return;
  ctx.save(); ctx.translate(cx, 640); ctx.scale(k, k); card(ctx, 900, 520);
  text(ctx, '5 OYUN', 0, -150, font(72, 800, D), C.white, 'center');
  for (let i = 0; i < 5; i++) { const ti = S.F + 0.2 + i * 0.25, ki = t >= ti ? pop(t, ti) : 0; if (ki <= 0) continue;
    ctx.save(); ctx.translate(-320 + i * 160, -20); ctx.scale(ki, ki); ctx.beginPath(); ctx.arc(0, 0, 58, 0, TAU);
    ctx.fillStyle = i === 1 ? '#2FBF5A' : 'rgba(255,255,255,0.18)'; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = i === 1 ? C.white : 'rgba(255,255,255,0.4)'; ctx.stroke();
    if (i === 1) text(ctx, '2:0', 0, 16, font(44, 800, D), C.white, 'center'); ctx.restore(); }
  const p = t >= S.F + 0.5 ? 3 : 0, sc = t >= S.F + 0.5 ? 1 + 0.2 * Math.exp(-(t - S.F - 0.5) * 8) : 1;
  ctx.save(); ctx.translate(0, 150); ctx.scale(sc, sc); text(ctx, p + NB + 'XAL', 0, 30, font(120, 800, D), C.gold, 'center'); ctx.restore();
  text(ctx, 'ilk qələbə: 2:0 Slaviya', 0, 235, font(40, 700, UI), C.chalk, 'center');
  ctx.restore();
}
function sTown(ctx, t, IMG) { full(ctx, IMG.town, t, S.G, P('town', { z0: 1.0, z1: 1.12, dur: 1.6, panX: 0.2 })); label(ctx, 'VİLA-REAL', NAMES.town, pop(t, S.G + 0.1)); }
function sGdansk(ctx, t, IMG) { full(ctx, IMG.gdansk, t, S.H, P('gdansk', { z0: 1.0, z1: 1.12, dur: 1.5 })); label(ctx, 'QDANSK · 2021', NAMES.gdansk, pop(t, S.H + 0.1)); }
// I: Rulli, then the shoot-out board 11:10 (VIL 11/11, MU 10/11 — last one missed)
function sPens(ctx, t, IMG) {
  full(ctx, IMG.rulli, t, S.I, P('rulli', { z0: 1.0, z1: 1.12, dur: 2.4, dim: t >= PEN ? 0.35 : 0 }));
  if (t < PEN - 0.05) { label(ctx, 'XERONİMO RULLİ', NAMES.rulli, pop(t, S.I + 0.1)); return; }
  const k = pop(t, PEN - 0.05); ctx.save(); ctx.translate(cx, 660); ctx.scale(k, k); card(ctx, 960, 560);
  text(ctx, 'PENALTİLƏR', 0, -200, font(56, 800, D), C.gold, 'center');
  const rows = [['VİL', 11, 11], ['MU', 10, 11]];
  rows.forEach(([lab, sc, n], r) => { const y = -90 + r * 110; text(ctx, lab, -400, y + 18, font(48, 800, D), C.white, 'center');
    for (let i = 0; i < n; i++) { const ti = PEN + 0.05 + i * 0.08 + r * 0.04; if (t < ti) continue; const miss = i >= sc;
      ctx.beginPath(); ctx.arc(-310 + i * 66, y, 24, 0, TAU); ctx.fillStyle = miss ? C.red : '#2FBF5A'; ctx.fill();
      if (miss) { ctx.lineWidth = 7; ctx.strokeStyle = C.white; ctx.beginPath(); ctx.moveTo(-310 + i * 66 - 11, y - 11); ctx.lineTo(-310 + i * 66 + 11, y + 11); ctx.moveTo(-310 + i * 66 + 11, y - 11); ctx.lineTo(-310 + i * 66 - 11, y + 11); ctx.stroke(); } } });
  const s2 = t >= PEN + 1.0 ? 1 + 0.2 * Math.exp(-(t - PEN - 1.0) * 8) : 0;
  if (s2 > 0) { ctx.save(); ctx.translate(0, 190); ctx.scale(s2, s2); text(ctx, '11:10', 0, 40, font(140, 800, D), C.gold, 'center'); ctx.restore(); }
  ctx.restore();
}
function sCup(ctx, t, IMG) { full(ctx, IMG.el, t, S.J, P('el', { z0: 1.0, z1: 1.14, dur: 1.9, dim: 0.15 })); stamp(ctx, 'AVROPA LİQASI', cx, 640, 100, pop(t, S.J + 0.1), { sub: 'Vilyarreal · qalib · 2021' }); }
function sKick(ctx, t, IMG) {
  full(ctx, IMG.kick, t, S.K, P('kick', { z0: 1.0, z1: 1.12, dur: 2.2, dim: 0.3 }));
  const k = pop(t, S.K + 0.08); if (k <= 0) return;
  ctx.save(); ctx.translate(cx, 640); ctx.scale(k, k); card(ctx, 880, 480);
  text(ctx, 'VİLYARREAL – SABAH', 0, -130, font(66, 800, D), C.white, 'center');
  const sc = 1 + 0.12 * Math.exp(-Math.max(0, t - S.K - 0.1) * 8);
  ctx.save(); ctx.scale(sc, sc); text(ctx, '21:45', 0, 60, font(170, 800, D), C.gold, 'center'); ctx.restore();
  text(ctx, 'bu axşam · Bakı vaxtı', 0, 170, font(48, 700, UI), C.chalk, 'center');
  ctx.restore();
}
// L: end card
function sEnd(ctx, t, IMG) {
  const t0 = S.L;
  full(ctx, IMG.end, t, t0, P('end', { z0: 1.0, z1: 1.1, dur: 5, dim: 0.6 }));
  big(ctx, '@bilirdinizmi_az', cx, 610, 80, C.chalk, 1, { sw: 0.1 });
  const kQ = pop(t, t0 + 0.1);
  if (kQ > 0) { ctx.save(); ctx.translate(cx, 470); ctx.scale(kQ, kQ); text(ctx, 'Hesab neçə olacaq?', 0, 0, font(76, 800, D), C.gold, 'center'); ctx.restore(); }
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
    text(ctx, 'Futbolsevər', 45, -10, font(52, 800, UI), C.ink, 'center'); text(ctx, 'dostuna göndər', 45, 50, font(52, 800, UI), C.ink, 'center'); ctx.restore(); }
}

M.film({
  fonts: [font(40, 800, D), font(40, 800, UI), font(40, 700, UI)],
  images: {"hook": "assets/hook.jpg", "stad": "assets/stad.jpg", "match": "assets/match.jpg", "baku": "assets/baku.jpg", "ucl": "assets/ucl.jpg", "pts": "assets/pts.jpg", "town": "assets/town.jpg", "gdansk": "assets/gdansk.jpg", "rulli": "assets/rulli.jpg", "el": "assets/el.jpg", "kick": "assets/kick.jpg", "end": "assets/end.jpg"},
  hits: HITS,
  draw(ctx, u, t, IMG) {
    const seq = [[0, sHook], [S.B, sStad], [S.C, sMatch], [S.D, sBaku], [S.E, sUcl], [S.F, sPts], [S.G, sTown], [S.H, sGdansk], [S.I, sPens], [S.J, sCup], [S.K, sKick], [S.L, sEnd]];
    let j = 1; while (j < seq.length && t >= seq[j][0] + 0.2) j++;
    if (j >= seq.length) sEnd(ctx, t, IMG);
    else whip(ctx, t, seq[j][0], () => seq[j - 1][1](ctx, t, IMG), () => seq[j][1](ctx, t, IMG), 0.3);
    if (!NOBAR) subtitles(ctx, t);
  },
  post(ctx, u, t) { for (let i = 0; i < 120; i++) { ctx.fillStyle = `rgba(240,230,210,${0.012 + 0.02 * hash01(i, 9)})`;
    ctx.fillRect(hash01(i, Math.floor(t * 30)) * W, hash01(i + 5, Math.floor(t * 30) + 1) * H, 2, 2); } },
});
