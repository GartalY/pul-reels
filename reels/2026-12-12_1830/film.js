// "117 il yaşadı" — @bilirdinizmi_az 18:30 animated reel, Sat 12 Dec 2026 (trend), NO voice (ElevenLabs credits used up until 13 Dec).
// Ethel Caterham (1909–2026), world's oldest living person, died 10 Dec aged 117 y 111 d; record = Jeanne Calment 122; Lerik's Şirəli Müslümov 168 = unproven claim.
// FULL-SCREEN photos, ONE fixed subtitle bar, max one decoration at a time.
import * as M from './lib/motion.js';
const { W, H, FORMAT, E, prog, lerp, spring, SPRING, font, text, rrect, shake, hash01, clamp, TAU } = M;

const TIMING = {"dur": 26.2, "chunks": [{"t0": 0.0, "text": "117 il yaşadı,", "keys": ["117", "il"], "t1": 1.9}, {"t0": 1.9, "text": "6 hökmdarın|dövrünü gördü!", "keys": ["6", "hökmdarın"], "t1": 4.2}, {"t0": 4.2, "text": "İngiltərəli|Ethel Caterham", "keys": ["Ethel", "Caterham"], "t1": 6.2}, {"t0": 6.2, "text": "yuxuda dünyasını dəyişdi.", "keys": ["yuxuda"], "t1": 8.3}, {"t0": 8.3, "text": "O, dünyanın ən yaşlı|sakini idi.", "keys": ["ən", "yaşlı"], "t1": 10.6}, {"t0": 10.6, "text": "Sirri: heç kimlə|mübahisə etmə.", "keys": ["mübahisə", "etmə."], "t1": 13.0}, {"t0": 13.0, "text": "Tarixi rekord|122 ildir.", "keys": ["122"], "t1": 15.2}, {"t0": 15.2, "text": "Lerikli|Şirəli Müslümovun", "keys": ["Lerikli", "Şirəli", "Müslümovun"], "t1": 17.2}, {"t0": 17.2, "text": "168 yaşı isə", "keys": ["168"], "t1": 18.9}, {"t0": 18.9, "text": "sübut olunmayıb.", "keys": ["sübut", "olunmayıb."], "t1": 21.0}, {"t0": 21.0, "text": "Bəyən və izlə —", "keys": ["Bəyən", "izlə"], "t1": 22.6}, {"t0": 22.6, "text": "hər gün bilmədiyin bir fakt!", "keys": ["fakt!"], "t1": 26.2}]};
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
const S = { A: 0, B: C0(1), C: C0(2), D: C0(3), E: C0(4), F: C0(5), G: C0(6), G2: C0(6) + 1.1, H: C0(7), H2: C0(7) + 1.0, I: C0(8), J: C0(9), J2: C0(9) + 1.0, L: C0(10) };
const GREY = '#9AA7B0';
const card = (ctx, w, h, edge = C.gold) => { rrect(ctx, -w / 2, -h / 2, w, h, 40); ctx.fillStyle = 'rgba(3,10,16,0.88)'; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = edge; ctx.stroke(); };
const hit = (t, t0, a = 0.18) => (t < t0 ? 1 : 1 + a * Math.exp(-(t - t0) * 8));
const REIGN = [1901, 1910, 1936, 1936.9, 1952, 2022]; // Edward VII, George V, Edward VIII, George VI, Elizabeth II, Charles III
const HITS = [
  [B(0.02), 'hook', 'thud'], [B(0.6), '111 gün', 'tick'],
  WH(S.B, 600, 2200), ...REIGN.map((_, i) => [B(S.B + 0.35 + i * 0.22), 'crown ' + (i + 1), 'tick']), [B(S.B + 1.8), '6', 'impact'],
  WH(S.C, 2200, 600), [B(S.C + 0.15), 'name', 'thud'],
  WH(S.D, 600, 2200), [B(S.D + 0.2), 'Lightwater', 'tick'],
  WH(S.E, 2200, 600), [B(S.E + 0.15), '№1', 'impact'],
  WH(S.F, 600, 2200), [B(S.F + 0.2), 'bubble', 'click'],
  WH(S.G, 2200, 600), [B(S.G + 0.15), 'Calment', 'tick'], WH(S.G2, 600, 2200), [B(S.G2 + 0.1), '122', 'impact'],
  WH(S.H, 2200, 600), [B(S.H + 0.25), 'pin', 'thud'], WH(S.H2, 600, 2200), [B(S.H2 + 0.15), 'Barzavu', 'tick'],
  WH(S.I, 2200, 600), [B(S.I + 0.1), 'bar 117', 'tick'], [B(S.I + 0.3), 'bar 122', 'tick'], [B(S.I + 0.5), 'bar 168', 'thud'],
  WH(S.J, 600, 2200), [B(S.J + 0.15), 'sənəd', 'tick'], WH(S.J2, 2200, 600), [B(S.J2 + 0.15), 'stamp', 'impact'],
  WH(S.L, 600, 2200), [B(S.L + 0.05), 'BƏYƏN', 'click'], [B(S.L + 0.6), 'İZLƏ', 'thud'], [B(S.L + 1.4), 'send line', 'tick'],
];
function crown(ctx, x, y, w, col = C.gold) { ctx.save(); ctx.translate(x, y); ctx.beginPath(); ctx.moveTo(-w / 2, 0); ctx.lineTo(-w / 2, -w * 0.5); ctx.lineTo(-w / 4, -w * 0.22); ctx.lineTo(0, -w * 0.62); ctx.lineTo(w / 4, -w * 0.22); ctx.lineTo(w / 2, -w * 0.5); ctx.lineTo(w / 2, 0); ctx.closePath(); ctx.fillStyle = col; ctx.fill(); outline(ctx, 6); ctx.restore(); }

// A: hook — 117 İL 111 GÜN + her name on frame 0
function sHook(ctx, t, IMG) {
  full(ctx, IMG.gwr_116, t, -0.3, { z0: 1.0, z1: 1.06, dur: 2.2, small: true, cy: 820, bright: 0.5 });
  const k = hit(t, 0.02, 0.1); ctx.save(); ctx.translate(cx, 360); ctx.scale(k, k); big(ctx, '117' + NB + 'İL', 0, 0, 230, C.white, 1, { sw: 0.09 }); ctx.restore();
  const q = pop(t, 0.6); if (q > 0) { ctx.save(); ctx.translate(cx, 500); ctx.scale(q, q); big(ctx, '111' + NB + 'GÜN', 0, 0, 120, C.gold, 1, { sw: 0.1 }); ctx.restore(); }
  label(ctx, 'ETHEL CATERHAM', 'dünyanın ən yaşlı sakini', 1, 1150);
}
// B: her birth village 1909 + timeline of 6 monarchs
function sKings(ctx, t, IMG) {
  full(ctx, IMG.cottages, t, S.B, { z0: 1.0, z1: 1.12, dur: 2.3, fy: 0.5, dim: 0.35 });
  const k = pop(t, S.B + 0.05); if (k <= 0) return; ctx.save(); ctx.translate(cx, 720); ctx.scale(k, k); card(ctx, 980, 560);
  text(ctx, 'HÖKMDARLAR', 0, -190, font(62, 800, D), C.chalk, 'center');
  const x0 = -400, x1 = 400, X = (y) => lerp(x0, x1, (y - 1909) / (2026 - 1909));
  const p = E.inOutCubic(prog(t, S.B + 0.2, S.B + 1.7));
  ctx.lineWidth = 10; ctx.lineCap = 'round'; ctx.strokeStyle = 'rgba(244,238,226,0.25)'; ctx.beginPath(); ctx.moveTo(x0, 110); ctx.lineTo(x1, 110); ctx.stroke();
  ctx.strokeStyle = C.gold; ctx.beginPath(); ctx.moveTo(x0, 110); ctx.lineTo(lerp(x0, x1, p), 110); ctx.stroke();
  text(ctx, '1909', x0, 190, font(56, 800, D), C.white, 'center'); if (p > 0.97) text(ctx, '2026', x1, 190, font(56, 800, D), C.gold, 'center');
  const XS = [-345, -207, -69, 69, 207, 345];
  REIGN.forEach((y, i) => { const q = pop(t, S.B + 0.35 + i * 0.22); if (q <= 0) return;
    ctx.save(); ctx.translate(XS[i], 0); ctx.scale(q, q); crown(ctx, 0, 30, 96); ctx.restore();
  });
  const n = REIGN.filter((_, i) => t >= S.B + 0.35 + i * 0.22).length;
  const h = hit(t, S.B + 1.8, 0.25); ctx.save(); ctx.translate(0, -95); ctx.scale(h, h); if (n) text(ctx, String(n), 0, 0, font(110, 800, D), C.gold, 'center'); ctx.restore();
  ctx.restore();
}
// C: her name on a second photo
function sName(ctx, t, IMG) { full(ctx, IMG.gwr_aug25, t, S.C, { z0: 0.75, z1: 0.8, dur: 2.0, small: true, cy: 640, bright: 0.5 }); label(ctx, 'ETHEL CATERHAM', 'İngiltərə · 1909–2026', pop(t, S.C + 0.1)); }
// D: Lightwater, Surrey — calm, respectful
function sLight(ctx, t, IMG) { full(ctx, IMG.church, t, S.D, { z0: 1.0, z1: 1.1, dur: 2.1, fy: 0.35, dim: 0.15 }); label(ctx, 'LIGHTWATER, SURREY', '10 dekabr 2026', pop(t, S.D + 0.15)); }
// E: №1 oldest
function sNo1(ctx, t, IMG) { full(ctx, IMG.gwr_115, t, S.E, { z0: 1.0, z1: 1.08, dur: 2.3, small: true, cy: 820, bright: 0.5 });
  stamp(ctx, '№1', cx, 400, 150, pop(t, S.E + 0.15), { sub: 'yaşayan ən yaşlı insan', rot: -0.05 }); }
// F: her secret — a calm speech bubble
function sSecret(ctx, t, IMG) {
  full(ctx, IMG.meadow, t, S.F, { z0: 1.0, z1: 1.12, dur: 2.4, fy: 0.5, dim: 0.3 });
  const k = pop(t, S.F + 0.2); if (k <= 0) return; ctx.save(); ctx.translate(cx, 640 + 12 * Math.sin((t - S.F) * 3)); ctx.scale(k, k); ctx.rotate(0.03 * Math.sin((t - S.F) * 2.2));
  ctx.beginPath(); ctx.ellipse(0, 0, 400, 230, 0, 0, TAU); ctx.moveTo(-120, 200); ctx.lineTo(-210, 330); ctx.lineTo(-20, 220); ctx.fillStyle = C.chalk; ctx.fill(); outline(ctx, 7);
  text(ctx, 'SİRRİ', 0, -70, font(64, 800, UI), C.rock, 'center'); text(ctx, '1 QAYDA', 0, 60, font(130, 800, D), C.ink, 'center');
  ctx.restore();
}
// G: Jeanne Calment — the all-time record
function sCalment(ctx, t, IMG) { full(ctx, IMG.calment20, t, S.G, { z0: 1.0, z1: 1.1, dur: 1.3, fy: 0.2 }); label(ctx, 'JEANNE CALMENT', 'Fransa · 1875–1997', pop(t, S.G + 0.1)); }
function sCal122(ctx, t, IMG) { full(ctx, IMG.calment40, t, S.G2, { z0: 1.0, z1: 1.1, dur: 1.4, fy: 0.12 });
  const k = pop(t, S.G2 + 0.08); if (k > 0) { ctx.save(); ctx.translate(cx, 420); const z = lerp(1.5, 1, Math.min(1, k)); ctx.scale(z, z); big(ctx, '122' + NB + 'İL', 0, 0, 220, C.gold, 1, { sw: 0.09 }); big(ctx, 'TARİXİ REKORD', 0, 110, 86, C.white, 1, { sw: 0.1 }); ctx.restore(); } }
// H: Lerik pin, then Barzavu village (Anefo photo)
function sLerik(ctx, t, IMG) {
  full(ctx, IMG.talish, t, S.H, { z0: 1.0, z1: 1.12, dur: 1.4, fy: 0.4 });
  const k = sp(t, S.H + 0.25, SPRING.bouncy); if (k > 0) { ctx.save(); ctx.translate(cx, 700 - (1 - Math.min(1, k)) * 500); ctx.scale(1.3, 1.3);
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.bezierCurveTo(-20, -60, -80, -90, -80, -150); ctx.arc(0, -150, 80, Math.PI, 0); ctx.bezierCurveTo(80, -90, 20, -60, 0, 0); ctx.fillStyle = C.red; ctx.fill(); outline(ctx, 6);
    ctx.beginPath(); ctx.arc(0, -150, 34, 0, TAU); ctx.fillStyle = C.white; ctx.fill(); outline(ctx, 5); ctx.restore(); }
  label(ctx, 'LERİK', 'Talış dağları, Azərbaycan', pop(t, S.H + 0.1));
}
function sBarzavu(ctx, t, IMG) { full(ctx, IMG.barzavu, t, S.H2, { z0: 1.0, z1: 1.06, dur: 1.4, small: true, cy: 640, bright: 0.4 }); label(ctx, 'BARZAVU KƏNDİ', 'Şirəli Müslümovun kəndi', pop(t, S.H2 + 0.1)); }
// I: bars 117 / 122 / 168?
function sBars(ctx, t, IMG) {
  full(ctx, IMG.road, t, S.I, { z0: 1.0, z1: 1.1, dur: 1.8, fy: 0.5, dim: 0.45 });
  const k = pop(t, S.I + 0.05); if (k <= 0) return; ctx.save(); ctx.translate(cx, 700); ctx.scale(k, k); card(ctx, 1000, 640);
  [['CATERHAM', 117, S.I + 0.1, C.white, false], ['CALMENT', 122, S.I + 0.3, C.gold, false], ['MÜSLÜMOV', 168, S.I + 0.5, GREY, true]].forEach(([n, a, t0, col, dash], i) => {
    const p = E.outCubic(prog(t, t0, t0 + 0.4)); if (p <= 0) return; const y = -160 + i * 175, w = 520 * (a / 168) * p;
    text(ctx, n, -450, y - 36, font(62, 800, D), col, 'left');
    rrect(ctx, -450, y - 14, w, 76, 22); if (dash) { ctx.fillStyle = 'rgba(154,167,176,0.25)'; ctx.fill(); ctx.setLineDash([22, 14]); ctx.lineWidth = 7; ctx.strokeStyle = col; ctx.stroke(); ctx.setLineDash([]); } else { ctx.fillStyle = col; ctx.fill(); }
    text(ctx, String(a) + (dash ? '?' : ''), -450 + w + 24, y + 50, font(92, 800, D), col, 'left'); });
  ctx.restore();
}
// J: Calment's birth record vs no document for Müslümov
function sActe(ctx, t, IMG) { full(ctx, IMG.acte, t, S.J, { z0: 1.0, z1: 1.06, dur: 1.2, small: true, cy: 640, bright: 0.35 }); label(ctx, 'CALMENT: SƏNƏD VAR', 'doğum qeydi, Arl, 1875', pop(t, S.J + 0.1)); }
function sNoDoc(ctx, t, IMG) { full(ctx, IMG.lerikview, t, S.J2, { z0: 1.0, z1: 1.12, dur: 1.3, fx: 0.55, fy: 0.5, dim: 0.2 });
  stamp(ctx, 'SƏNƏD YOXDUR', cx, 560, 110, pop(t, S.J2 + 0.12), { bg: C.red, fg: C.white, rot: -0.07, sub: 'Müslümov · 168?' }); }
// L: end card
function sEnd(ctx, t, IMG) {
  const t0 = S.L;
  full(ctx, IMG.lerikroad, t, t0, { z0: 1.0, z1: 1.16, dur: 6.5, fx: 0.5, panX: 0.3, dim: 0.55 });
  big(ctx, '@bilirdinizmi_az', cx, 610, 80, C.chalk, 1, { sw: 0.1 });
  const kQ = pop(t, t0 + 0.1);
  if (kQ > 0) { ctx.save(); ctx.translate(cx, 470); ctx.scale(kQ, kQ); big(ctx, 'Uzun ömrün sirri nədir?', 0, 0, 72, C.gold, 1, { sw: 0.1 }); ctx.restore(); }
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
    text(ctx, 'Uzun ömür arzuladığın', 45, -10, font(56, 800, UI), C.ink, 'center'); text(ctx, 'birinə göndər', 45, 56, font(56, 800, UI), C.ink, 'center'); ctx.restore(); }
}

M.film({
  fonts: [font(40, 800, D), font(40, 800, UI), font(40, 700, UI)],
  images: {"acte": "assets/acte.jpg", "barzavu": "assets/barzavu.jpg", "calment20": "assets/calment20.jpg", "calment40": "assets/calment40.jpg", "church": "assets/church.jpg", "cottages": "assets/cottages.jpg", "gwr_115": "assets/gwr_115.jpg", "gwr_116": "assets/gwr_116.jpg", "gwr_aug25": "assets/gwr_aug25.jpg", "lerikroad": "assets/lerikroad.jpg", "lerikview": "assets/lerikview.jpg", "meadow": "assets/meadow.jpg", "road": "assets/road.jpg", "talish": "assets/talish.jpg"},
  hits: HITS,
  draw(ctx, u, t, IMG) {
    const seq = [[0, sHook], [S.B, sKings], [S.C, sName], [S.D, sLight], [S.E, sNo1], [S.F, sSecret], [S.G, sCalment], [S.G2, sCal122], [S.H, sLerik], [S.H2, sBarzavu], [S.I, sBars], [S.J, sActe], [S.J2, sNoDoc], [S.L, sEnd]];
    let j = 1; while (j < seq.length && t >= seq[j][0] + 0.2) j++;
    if (j >= seq.length) sEnd(ctx, t, IMG);
    else whip(ctx, t, seq[j][0], () => seq[j - 1][1](ctx, t, IMG), () => seq[j][1](ctx, t, IMG), 0.3);
    subtitles(ctx, t);
  },
  post(ctx, u, t) { for (let i = 0; i < 120; i++) { ctx.fillStyle = `rgba(240,230,210,${0.012 + 0.02 * hash01(i, 9)})`;
    ctx.fillRect(hash01(i, Math.floor(t * 30)) * W, hash01(i + 5, Math.floor(t * 30) + 1) * H, 2, 2); } },
});
