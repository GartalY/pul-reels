// "İki yarım metr! Xəzər dənizi otuz ildə bu qədər enib." — @bilirdinizmi_az 18:30 animated reel, Mon 30 Nov 2026 (DATA ANIMATION day), Arif voice, no music.
// Data (facts/2026-11-30.json reel_1830): 1977 −29.0 m record low; 1978–1995 rose 2.4 m (1995 −26.6); 2005 −26.9; 2023 ≈ −28.8; Jan 2026 −29.1 (below 1977);
// −2.5 m since 1995 (Reuters); causes warming/evaporation + less Volga inflow (Volga = 80%+ of inflow); model: a further 9–18 m by 2100 (Prange et al. 2020).
// GARTAL 30 Nov: FULL-SCREEN photos (no frames). VIEWER FEEDBACK 24 Nov: ONE fixed subtitle bar (y 1252-1442), max ONE other text element at a time.
import * as M from './lib/motion.js';
const { W, H, FORMAT, E, prog, lerp, spring, SPRING, font, text, rrect, shake, hash01, clamp, TAU } = M;

const TIMING = {"dur": 28.59, "chunks": [{"t0": 0.0, "text": "İki yarım metr!", "keys": ["metr!"], "t1": 2.153}, {"t0": 2.153, "text": "Xəzər dənizi otuz ildə", "keys": ["Xəzər"], "t1": 3.849}, {"t0": 3.849, "text": "bu qədər enib.", "keys": ["enib."], "t1": 5.323}, {"t0": 5.323, "text": "Doxsanıncı illərdə dəniz", "keys": ["Doxsanıncı"], "t1": 6.888}, {"t0": 6.888, "text": "əksinə, qalxırdı.", "keys": ["qalxırdı."], "t1": 8.811}, {"t0": 8.811, "text": "İndi isə səviyyə", "keys": ["səviyyə"], "t1": 10.188}, {"t0": 10.188, "text": "tarixi minimumdan da aşağıdır.", "keys": ["minimumdan"], "t1": 12.618}, {"t0": 12.618, "text": "Səbəb istiləşmədir:", "keys": ["istiləşmədir:"], "t1": 14.357}, {"t0": 14.357, "text": "su daha çox buxarlanır,", "keys": ["buxarlanır,"], "t1": 16.183}, {"t0": 16.183, "text": "Volqa isə az su gətirir.", "keys": ["Volqa"], "t1": 18.657}, {"t0": 18.657, "text": "Alimlərin modelinə görə,", "keys": ["Alimlərin"], "t1": 20.266}, {"t0": 20.266, "text": "əsrin sonunadək", "keys": ["sonunadək"], "t1": 21.411}, {"t0": 21.411, "text": "daha çox enə bilər.", "keys": ["enə"], "t1": 23.45}, {"t0": 23.45, "text": "Bəyən və izlə —", "keys": ["Bəyən", "izlə"], "t1": 25.102}, {"t0": 25.102, "text": "hər gün bilmədiyin bir fakt!", "keys": ["fakt!"], "t1": 28.59}], "words": [["İki", 0.0], ["yarım", 0.522], ["metr!", 1.087], ["Xəzər", 2.213], ["dənizi", 2.648], ["otuz", 3.3], ["ildə", 3.604], ["bu", 3.909], ["qədər", 4.039], ["enib.", 4.387], ["Doxsanıncı", 5.383], ["illərdə", 6.078], ["dəniz", 6.557], ["əksinə,", 6.948], ["qalxırdı.", 7.527], ["İndi", 8.871], ["isə", 9.161], ["səviyyə", 9.683], ["tarixi", 10.248], ["minimumdan", 10.857], ["da", 11.291], ["aşağıdır.", 11.378], ["Səbəb", 12.678], ["istiləşmədir:", 13.2], ["su", 14.417], ["daha", 14.678], ["çox", 14.939], ["buxarlanır,", 15.157], ["Volqa", 16.243], ["isə", 16.678], ["az", 17.113], ["su", 17.287], ["gətirir.", 17.461], ["Alimlərin", 18.717], ["modelinə", 19.37], ["görə,", 19.761], ["əsrin", 20.326], ["sonunadək", 20.804], ["daha", 21.471], ["çox", 21.674], ["enə", 21.891], ["bilər.", 22.109], ["Bəyən", 23.51], ["və", 24.061], ["izlə", 24.235], ["—", 25.104], ["hər", 25.162], ["gün", 25.452], ["bilmədiyin", 25.8], ["bir", 26.322], ["fakt!", 26.583]]};
const CROPS = {"bulvar": {"crop": [1150, 0, 720, 1280]}, "orbit": {"crop": [300, 0, 1375, 2444]}, "shrink": {"crop": [540, 0, 845, 1502]}, "sat": {"crop": [500, 0, 1015, 1804]}, "surf": {"crop": [700, 0, 720, 1280]}, "modis": {"crop": [900, 0, 1224, 2177]}, "sunset": {"crop": [0, 300, 1920, 3413]}, "volga": {"crop": [480, 0, 703, 1250]}, "shore": {"crop": [60, 0, 1440, 2560]}, "esa": {"crop": [0, 200, 1660, 2752]}, "endbg": {"crop": [150, 0, 1620, 2879]}};
const C = {
  night: '#04121C', deep: '#0B2436', chalk: '#F4EEE2', white: '#FFFFFF', ink: '#061018', gold: '#FFC629', red: '#FF4D3D',
  sea: '#2FB8D6', paper: '#F3EBDA', rock: '#3A4A55', grid: 'rgba(160,220,240,0.16)',
};
const D = 'Display', UI = 'UI';
const s = FORMAT.safe, cx = s.x + s.w / 2;
const TOP = s.y;
const sp = (t, t0, cfg = SPRING.snappy) => (t < t0 ? 0 : spring(t - t0, cfg));
const pop = (t, t0) => Math.min(1.08, sp(t, t0, SPRING.bouncy));
const out = (t, t1, d = 0.14) => 1 - E.inCubic(clamp((t - t1) / d));
const TW = (i) => TIMING.words[i][1];
const CH = TIMING.chunks;
const S = { A: 0, B: CH[3].t0, C: CH[5].t0, D: CH[7].t0, E: CH[10].t0, F: CH[13].t0 };
const B = (t) => t / 0.5;
const WH = (t, from, to) => [B(t), 'whip', 'whoosh', { len: 0.3, from, to }];
const NB = ' ';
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
  if (sub) { ctx.font = font(Math.max(36, size * 0.36), 700, UI); w = Math.max(w, ctx.measureText(sub).width + size * 0.8); }
  const sz2 = Math.max(36, size * 0.36), h = size * 1.5 + (sub ? sz2 * 1.5 : 0), y0 = -h / 2;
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

// FULL-BLEED photo (Gartal 30 Nov): fills 1080x1920, log Ken-Burns zoom 1.00→1.12, punch-in on its cut, gradients for the bar/top text.
function full(ctx, img, t, t0, { crop = null, z0 = 1.0, z1 = 1.12, dur = 3, fx = 0.5, fy = 0.5, panX = 0, dim = 0, grad = 1 } = {}) {
  if (!img) { ctx.fillStyle = C.deep; ctx.fillRect(0, 0, W, H); return; }
  const p = clamp((t - t0) / dur), z = z0 * (z1 / z0) ** p, punch = 1 + 0.05 * Math.exp(-Math.max(0, t - t0) * 9);
  const [sx, sy, sw, sh] = crop || [0, 0, img.width, img.height];
  const sc = Math.max(W / sw, H / sh) * z * punch, dw = sw * sc, dh = sh * sc;
  const ox = (W - dw) * clamp(fx + panX * (p - 0.5)), oy = (H - dh) * fy;
  ctx.drawImage(img, sx, sy, sw, sh, ox, oy, dw, dh);
  if (dim > 0) { ctx.fillStyle = `rgba(2,10,16,${dim})`; ctx.fillRect(0, 0, W, H); }
  if (grad > 0) { const g = ctx.createLinearGradient(0, 1000, 0, H); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, `rgba(0,0,0,${0.75 * grad})`); ctx.fillStyle = g; ctx.fillRect(0, 1000, W, H - 1000);
    const g2 = ctx.createLinearGradient(0, 0, 0, 380); g2.addColorStop(0, `rgba(0,0,0,${0.4 * grad})`); g2.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g2; ctx.fillRect(0, 0, W, 380); }
}
// clean lower label on the photo (no box frame): name + small sub, above the subtitle bar
function label(ctx, name, sub, k, y = 1140) {
  if (k <= 0) return; const q = Math.min(1, k);
  ctx.save(); ctx.globalAlpha = q; ctx.translate(cx + (1 - q) * -120, y);
  ctx.fillStyle = C.gold; ctx.fillRect(-260, -96, 520 * q, 8);
  big(ctx, name, 0, -18, 84, C.white, 1, { sw: 0.12 });
  if (sub) big(ctx, sub, 0, 42, 40, C.gold, 1, { fam: UI, wt: 700, sw: 0.18 });
  ctx.restore();
}

// ---------------------------------------------------------------- SUBTITLE BAR (fixed, lower third, phrases)
function subtitles(ctx, t) {
  const y0 = BAR0, y1 = BAR1;
  ctx.save(); rrect(ctx, 36, y0, W - 72, y1 - y0, 26); ctx.fillStyle = 'rgba(3,10,16,0.86)'; ctx.fill();
  ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(255,198,41,0.55)'; ctx.stroke(); ctx.restore();
  const ch = CH.find((c) => t >= c.t0 && t < c.t1); if (!ch) return;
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
  lines.forEach((ln, li) => {
    const tw = ln.reduce((q, w) => q + ctx.measureText(w).width, 0) + sw * (ln.length - 1); let x = W / 2 - tw / 2;
    ln.forEach((w) => { ctx.lineWidth = size * 0.14; ctx.strokeStyle = C.ink; ctx.strokeText(w, x, yc + li * lh);
      ctx.fillStyle = ch.keys.includes(w) ? C.gold : C.white; ctx.fillText(w, x, yc + li * lh); x += ctx.measureText(w).width + sw; });
  });
  ctx.restore();
}

// ---------------------------------------------------------------- THE CHART (DATA ANIMATION): Caspian level, m (below ocean level)
const DATA = [[1977, -29.0], [1995, -26.6], [2005, -26.9], [2023, -28.8], [2026, -29.1]];
function levelAt(yr) {
  if (yr <= DATA[0][0]) return DATA[0][1];
  for (let i = 1; i < DATA.length; i++) if (yr <= DATA[i][0]) { const [a, va] = DATA[i - 1], [b, vb] = DATA[i]; return lerp(va, vb, E.inOutSine((yr - a) / (b - a))); }
  return DATA[DATA.length - 1][1];
}
const fmt = (v, d = 1) => (v < 0 ? '−' : '+') + Math.abs(v).toFixed(d).replace('.', ',');
function chart(ctx, t, view, yrNow, { k = 1, showRec = 0, proj = 0 } = {}) {
  if (k <= 0) return;
  const L = 170, R = 980, T = 520, Bt = 1080;
  const X = (yr) => L + (R - L) * (yr - view.x0) / (view.x1 - view.x0);
  const Y = (v) => T + (Bt - T) * (view.v0 - v) / (view.v0 - view.v1);
  ctx.save(); ctx.globalAlpha = Math.min(1, k);
  rrect(ctx, 40, 390, W - 80, 810, 34); ctx.fillStyle = 'rgba(3,14,22,0.8)'; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(47,184,214,0.5)'; ctx.stroke();
  const step = view.v0 - view.v1 > 9 ? 5 : 1;
  ctx.save(); ctx.beginPath(); ctx.rect(L - 4, T - 30, R - L + 40, Bt - T + 34); ctx.clip();
  for (let v = Math.ceil(view.v1 / step) * step; v <= view.v0; v += step) { const y = Y(v); ctx.fillStyle = C.grid; ctx.fillRect(L, y - 1, R - L, 2); }
  ctx.restore();
  for (let v = Math.ceil(view.v1 / step) * step; v <= view.v0; v += step) {
    const y = Y(v); if (y < T - 10 || y > Bt + 10) continue; text(ctx, fmt(v, 0), L - 18, y + 12, font(40, 800, UI), 'rgba(230,245,250,0.9)', 'right');
  }
  const xt = view.x1 - view.x0 > 70 ? [1977, 2026, 2100] : [1977, 1995, 2026];
  for (const yr of xt) { const x = X(yr); if (x < L - 5 || x > R + 30) continue; text(ctx, String(yr), x, Bt + 50, font(38, 800, UI), 'rgba(230,245,250,0.9)', 'center'); }
  if (showRec > 0) { const y = Y(-29.0); ctx.save(); ctx.setLineDash([22, 14]); ctx.lineWidth = 5; ctx.strokeStyle = C.red;
    ctx.beginPath(); ctx.moveTo(L, y); ctx.lineTo(L + (R - L) * Math.min(1, showRec), y); ctx.stroke(); ctx.setLineDash([]);
    ctx.globalAlpha = Math.min(1, k) * clamp(showRec * 2 - 1); text(ctx, '1977 rekordu', L + 12, y + 44, font(38, 800, UI), C.red, 'left'); ctx.restore(); }
  if (proj > 0) { const x0 = X(2026), x1 = lerp(x0, X(2100), Math.min(1, proj)), y0 = Y(-29.1), q = Math.min(1, proj);
    ctx.save(); ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, lerp(y0, Y(-29.1 - 9), q)); ctx.lineTo(x1, lerp(y0, Y(-29.1 - 18), q)); ctx.closePath();
    ctx.fillStyle = 'rgba(255,77,61,0.3)'; ctx.fill(); ctx.setLineDash([16, 12]); ctx.lineWidth = 4; ctx.strokeStyle = C.red; ctx.stroke(); ctx.restore(); }
  const pts = [];
  for (let yr = DATA[0][0]; yr <= yrNow + 1e-6; yr += 0.25) pts.push([X(yr), Y(levelAt(yr))]);
  pts.push([X(yrNow), Y(levelAt(yrNow))]);
  ctx.save(); ctx.beginPath(); ctx.moveTo(pts[0][0], Bt); pts.forEach(([x, y]) => ctx.lineTo(x, y)); ctx.lineTo(pts[pts.length - 1][0], Bt); ctx.closePath();
  const g = ctx.createLinearGradient(0, T, 0, Bt); g.addColorStop(0, 'rgba(47,184,214,0.55)'); g.addColorStop(1, 'rgba(47,184,214,0.05)'); ctx.fillStyle = g; ctx.fill();
  ctx.beginPath(); pts.forEach(([x, y], i) => ctx[i ? 'lineTo' : 'moveTo'](x, y)); ctx.lineWidth = 10; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.strokeStyle = C.sea; ctx.stroke(); ctx.restore();
  const [hx, hy] = pts[pts.length - 1]; ctx.beginPath(); ctx.arc(hx, hy, 18 + 4 * Math.sin(t * 8), 0, TAU); ctx.fillStyle = C.white; ctx.fill(); outline(ctx, 6, C.sea);
  text(ctx, 'XƏZƏRİN SƏVİYYƏSİ, metr', cx, 470, font(42, 800, D), C.chalk, 'center');
  text(ctx, 'təxmini · Naurozbayeva və b. 2025, Reuters, report.az', cx, proj > 0 ? 1158 : 1170, font(26, 700, UI), 'rgba(220,240,248,0.75)', 'center');
  if (proj > 0) text(ctx, 'proqnoz: model, Prange və b. 2020', cx, 1188, font(26, 700, UI), 'rgba(255,170,160,0.9)', 'center');
  ctx.restore();
}
// running readout: year + level (the ONE text element while the chart is up)
function readout(ctx, yr, k) {
  if (k <= 0) return; const v = levelAt(yr);
  ctx.save(); ctx.translate(cx, TOP + 60); ctx.scale(Math.min(1, k), Math.min(1, k));
  rrect(ctx, -330, -70, 660, 128, 30); ctx.fillStyle = C.gold; ctx.fill(); outline(ctx, 7);
  text(ctx, `${Math.round(yr)}: ${fmt(v)}${NB}m`, 0, 24, font(72, 800, D), C.ink, 'center'); ctx.restore();
}

// ---------------------------------------------------------------- HITS (sfx.mjs voices them; non-melodic only)
const CUT = (t, l) => [B(t - 0.02), l, 'click'];
const HITS = [
  [B(0.02), 'hook', 'thud'], [B(TW(2) + 0.05), 'metr', 'impact'],
  CUT(TW(3) - 0.05, 'orbit'), [B(TW(3) + 0.1), 'name', 'whoosh', { len: 0.3, from: 1600, to: 500 }],
  CUT(TW(7) - 0.05, 'shrink'), [B(TW(9)), 'enib stamp', 'thud'],
  WH(S.B, 600, 2200), [B(S.B + 0.2), 'counter', 'tick', { n: 10, len: 1.2 }],
  CUT(TW(14) - 0.05, 'surf'), [B(TW(14) + 0.15), '+2,4', 'impact'],
  WH(S.C, 2200, 600), [B(S.C + 0.2), 'counter2', 'tick', { n: 14, len: 2.0 }], [B(TW(19) + 0.25), 'record', 'impact'],
  WH(S.D, 600, 2200), CUT(TW(27) - 0.05, 'shore'), [B(TW(27)), 'steam', 'whoosh', { len: 0.6, from: 400, to: 1800 }],
  CUT(TW(28) - 0.05, 'volga'), [B(TW(28) + 0.15), 'Volqa', 'thud'],
  WH(S.E, 2200, 600), [B(TW(36)), 'proj', 'whoosh', { len: 0.8, from: 1400, to: 300 }], [B(TW(40)), 'model', 'thud'],
  WH(S.F, 600, 2200), [B(TW(42)), 'BƏYƏN', 'click'], [B(TW(44)), 'İZLƏ', 'thud'], [B(TW(48)), 'send line', 'tick'],
];

// ---------------------------------------------------------------- A: hook — 2,5 m; the Caspian (named); it has dropped
function sHook(ctx, t, IMG) {
  const tX = TW(3) - 0.05, tE = TW(7) - 0.05;
  if (t < tX) full(ctx, IMG.bulvar, t, -0.3, { ...CROPS.bulvar, z0: 1.0, z1: 1.12, dur: 2.6 });
  else if (t < tE) full(ctx, IMG.orbit, t, tX, { ...CROPS.orbit, z0: 1.0, z1: 1.15, dur: 2 });
  else full(ctx, IMG.shrink, t, tE, { ...CROPS.shrink, z0: 1.0, z1: 1.14, dur: 2.2 });
  const kH = (t < 0.22 ? lerp(1.03, 1, E.outBack(prog(t, 0, 0.22))) : 1) * out(t, tX - 0.12);
  if (kH > 0) { ctx.save(); shake(ctx, B(t), B(TW(2) + 0.05), 10, 3, 0.2); ctx.translate(cx, 560); ctx.scale(kH, kH);
    rrect(ctx, -420, -240, 840, 450, 36); ctx.fillStyle = C.gold; ctx.fill(); outline(ctx, 8);
    text(ctx, `−2,5${NB}METR`, 0, -30, font(146, 800, D), C.ink, 'center');
    text(ctx, 'XƏZƏR 30 İLDƏ', 0, 100, font(84, 800, D), C.ink, 'center');
    text(ctx, 'dəniz səviyyəsi · 1995 → 2026', 0, 172, font(40, 700, UI), C.rock, 'center'); ctx.restore(); }
  label(ctx, 'XƏZƏR DƏNİZİ', 'kosmosdan görünüş', pop(t, tX + 0.12) * out(t, tE - 0.1));
  if (t >= tE) stamp(ctx, `−2,5${NB}M`, cx, 520, 150, pop(t, TW(9) - 0.05), { bg: C.gold, rot: -0.05, sub: '1995 → 2026 · Reuters' });
}

// ---------------------------------------------------------------- B: the 1990s — the sea ROSE (1977 → 1995)
const VIEW = { x0: 1974, x1: 2029, v0: -25.5, v1: -30.0 };
function sRise(ctx, t, IMG) {
  const t0 = S.B, tS = TW(14) - 0.05;
  if (t < tS) {
    full(ctx, IMG.sat, t, t0, { ...CROPS.sat, z0: 1.0, z1: 1.08, dur: 4, dim: 0.3 });
    const yr = lerp(1977, 1995, E.inOutCubic(prog(t, t0 + 0.2, tS - 0.1)));
    const kc = sp(t, t0 - 0.05);
    ctx.save(); ctx.translate(0, (1 - Math.min(1, kc)) * 220); chart(ctx, t, VIEW, yr, { k: kc }); ctx.restore();
    readout(ctx, yr, pop(t, t0 + 0.1));
  } else {
    full(ctx, IMG.surf, t, tS, { ...CROPS.surf, z0: 1.0, z1: 1.12, dur: 2 });
    const k = pop(t, tS + 0.12);
    if (k > 0) { ctx.save(); shake(ctx, B(t), B(tS + 0.15), 8, 3, 0.2); stamp(ctx, `+2,4${NB}M`, cx, 520, 150, k, { rot: 0.04, sub: '1977 → 1995: dəniz qalxırdı' }); ctx.restore(); }
  }
}

// ---------------------------------------------------------------- C: now — below the 1977 record (1995 → 2026)
function sNow(ctx, t, IMG) {
  const t0 = S.C, tR = TW(19) - 0.05;
  full(ctx, IMG.modis, t, t0, { ...CROPS.modis, z0: 1.0, z1: 1.12, dur: 4, dim: 0.3 });
  const yr = lerp(1995, 2026, E.inOutCubic(prog(t, t0 + 0.1, tR + 0.2)));
  chart(ctx, t, VIEW, yr, { k: 1, showRec: E.outCubic(prog(t, t0 + 0.3, t0 + 1.1)) });
  readout(ctx, yr, out(t, tR + 0.15));
  const k = pop(t, tR + 0.3);
  if (k > 0) { ctx.save(); shake(ctx, B(t), B(tR + 0.3), 10, 3, 0.2); stamp(ctx, 'TARİXİ MİNİMUM', cx, TOP + 60, 84, k, { bg: C.red, fg: C.white, rot: -0.03 }); ctx.restore(); }
}

// ---------------------------------------------------------------- D: why — warming / evaporation, and the Volga brings less water
function steam(ctx, t, t0, k) {
  if (k <= 0) return;
  for (let i = 0; i < 70; i++) { const life = 2.2, ph = (Math.max(0, t - t0) * 0.9 + hash01(i, 3) * life) % life, q = ph / life;
    const x = hash01(i, 1) * W + 60 * Math.sin(t * 1.3 + i), y = 1180 - q * 900; const r = 30 + 90 * q;
    ctx.fillStyle = `rgba(255,240,225,${0.12 * k * Math.sin(Math.PI * q)})`; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill(); }
}
function thermo(ctx, x, y, k, fillQ) {
  if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
  rrect(ctx, -34, -190, 68, 300, 34); ctx.fillStyle = C.chalk; ctx.fill(); outline(ctx, 7);
  ctx.beginPath(); ctx.arc(0, 140, 62, 0, TAU); ctx.fillStyle = C.chalk; ctx.fill(); outline(ctx, 7);
  ctx.beginPath(); ctx.arc(0, 140, 44, 0, TAU); ctx.fillStyle = C.red; ctx.fill();
  const hh = 250 * fillQ; ctx.fillStyle = C.red; ctx.fillRect(-16, 110 - hh, 32, hh + 10);
  ctx.restore();
}
function sWhy(ctx, t, IMG) {
  const t0 = S.D, tB = TW(27) - 0.05, tV = TW(28) - 0.05;
  if (t < tV) {
    if (t < tB) full(ctx, IMG.sunset, t, t0, { ...CROPS.sunset, z0: 1.0, z1: 1.14, dur: 2.2 });
    else full(ctx, IMG.shore, t, tB, { ...CROPS.shore, z0: 1.0, z1: 1.14, dur: 2 });
    steam(ctx, t, tB - 0.3, E.outCubic(prog(t, tB - 0.3, tB + 0.5)));
    const kI = pop(t, t0 + 0.15) * out(t, tB - 0.1);
    if (kI > 0) { thermo(ctx, 190, 560, Math.min(1, kI), E.outCubic(prog(t, t0 + 0.3, t0 + 1.4))); stamp(ctx, 'İSTİLƏŞMƏ', cx + 90, 560, 100, kI, { bg: C.gold, rot: -0.03 }); }
    stamp(ctx, 'BUXARLANMA', cx, 560, 104, pop(t, tB + 0.08), { bg: C.chalk, rot: 0.03, sub: 'su havaya qalxır' });
  } else {
    full(ctx, IMG.volga, t, tV, { ...CROPS.volga, z0: 1.0, z1: 1.14, dur: 2.4 });
    label(ctx, 'VOLQA', 'Xəzərin suyunun 80%-dən çoxu', pop(t, tV + 0.12));
  }
}

// ---------------------------------------------------------------- E: payoff — the model: it may drop much further by 2100
function sFuture(ctx, t, IMG) {
  const t0 = S.E, tP = TW(36) - 0.05, tM = TW(40) - 0.05;
  full(ctx, IMG.esa, t, t0, { ...CROPS.esa, z0: 1.0, z1: 1.16, dur: 5, dim: 0.35 });
  const zq = E.inOutCubic(prog(t, t0 + 0.1, tP + 0.3));
  const view = { x0: VIEW.x0, x1: lerp(VIEW.x1, 2104, zq), v0: lerp(VIEW.v0, -24, zq), v1: lerp(VIEW.v1, -50, zq) };
  chart(ctx, t, view, 2026, { k: sp(t, t0 - 0.05), showRec: 1, proj: E.inOutCubic(prog(t, tP, tP + 1.3)) });
  readout(ctx, 2026, pop(t, t0 + 0.05) * out(t, tM - 0.1));
  stamp(ctx, `2100: DAHA 9–18${NB}M?`, cx, TOP + 60, 80, pop(t, tM + 0.05), { bg: C.red, fg: C.white, rot: -0.03 });
}

// ---------------------------------------------------------------- F: end card
function sEnd(ctx, t, IMG) {
  const t0 = S.F;
  full(ctx, IMG.endbg, t, t0, { ...CROPS.endbg, z0: 1.0, z1: 1.1, dur: 5, dim: 0.5 });
  const kb = Math.min(1, pop(t, t0));
  ctx.save(); ctx.translate(cx, 560); ctx.scale(kb, kb); ctx.lineWidth = 16; ctx.lineCap = 'round'; ctx.strokeStyle = C.sea;
  for (let r = 0; r < 3; r++) { ctx.beginPath(); for (let x = -200; x <= 200; x += 8) { const y = r * 46 - 46 + 18 * Math.sin(x / 40 + (t - t0) * 4 + r); x === -200 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); } ctx.globalAlpha = 1 - r * 0.25; ctx.stroke(); }
  ctx.restore();
  big(ctx, '@bilirdinizmi_az', cx, 800, 80, C.chalk, 1, { sw: 0.1 });
  const kB = pop(t, TW(42) - 0.05), kI = pop(t, TW(44) - 0.05);
  const pulse = (x) => 1 + 0.05 * Math.sin((t - x) * 5) * (t > x + 0.6);
  if (kB > 0) { ctx.save(); ctx.translate(cx - 215, 945); ctx.scale(kB * pulse(TW(42)), kB * pulse(TW(42))); ctx.rotate(-0.05);
    rrect(ctx, -195, -75, 390, 150, 40); ctx.fillStyle = C.chalk; ctx.fill(); outline(ctx, 6);
    ctx.save(); ctx.translate(-110, 4); ctx.beginPath(); ctx.moveTo(0, 30); ctx.bezierCurveTo(-60, -10, -40, -60, 0, -32); ctx.bezierCurveTo(40, -60, 60, -10, 0, 30);
    ctx.fillStyle = '#E8384F'; ctx.fill(); ctx.restore();
    text(ctx, 'BƏYƏN', 40, 24, font(64, 800, D), C.ink, 'center'); ctx.restore(); }
  if (kI > 0) { ctx.save(); ctx.translate(cx + 215, 945); ctx.scale(kI * pulse(TW(44) + 0.4), kI * pulse(TW(44) + 0.4)); ctx.rotate(0.05);
    rrect(ctx, -195, -75, 390, 150, 40); ctx.fillStyle = C.gold; ctx.fill(); outline(ctx, 6);
    ctx.save(); ctx.translate(-115, 4); ctx.lineWidth = 12; ctx.strokeStyle = C.ink; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(-26, 0); ctx.lineTo(26, 0); ctx.moveTo(0, -26); ctx.lineTo(0, 26); ctx.stroke(); ctx.restore();
    text(ctx, 'İZLƏ', 40, 24, font(64, 800, D), C.ink, 'center'); ctx.restore(); }
  const kS = pop(t, TW(46) - 0.05);
  if (kS > 0) { ctx.save(); ctx.translate(cx, 1120); ctx.scale(kS, kS);
    rrect(ctx, -420, -72, 840, 144, 34); ctx.fillStyle = C.paper; ctx.fill(); outline(ctx, 5);
    const wig = 0.18 * Math.sin((t - TW(46)) * 8) * (t > TW(50) + 0.3 ? Math.exp(-((t - TW(50) - 0.3) % 1.6) * 3) : 0);
    ctx.save(); ctx.translate(-335, 0); ctx.rotate(wig); envelope(ctx, 0, 0, 90); ctx.restore();
    text(ctx, 'Xəzəri sevən', 45, -10, font(52, 800, UI), C.ink, 'center'); text(ctx, 'dostuna göndər', 45, 50, font(52, 800, UI), C.ink, 'center'); ctx.restore(); }
}

M.film({
  fonts: [font(40, 800, D), font(40, 800, UI), font(40, 700, UI)],
  images: {"bulvar": "assets/bulvar.jpg", "orbit": "assets/orbit.jpg", "shrink": "assets/shrink.jpg", "sat": "assets/sat.jpg", "surf": "assets/surf.jpg", "modis": "assets/modis.jpg", "sunset": "assets/sunset.jpg", "volga": "assets/volga.jpg", "shore": "assets/shore.jpg", "endbg": "assets/endbg.jpg", "esa": "assets/esa.jpg"},
  hits: HITS,
  draw(ctx, u, t, IMG) {
    const seq = [[0, sHook], [S.B, sRise], [S.C, sNow], [S.D, sWhy], [S.E, sFuture], [S.F, sEnd]];
    let j = 1; while (j < seq.length && t >= seq[j][0] + 0.2) j++;
    if (j >= seq.length) sEnd(ctx, t, IMG);
    else whip(ctx, t, seq[j][0], () => seq[j - 1][1](ctx, t, IMG), () => seq[j][1](ctx, t, IMG), 0.3);
    subtitles(ctx, t);
  },
  post(ctx, u, t) { for (let i = 0; i < 120; i++) { ctx.fillStyle = `rgba(240,230,210,${0.012 + 0.02 * hash01(i, 9)})`;
    ctx.fillRect(hash01(i, Math.floor(t * 30)) * W, hash01(i + 5, Math.floor(t * 30) + 1) * H, 2, 2); } },
});
