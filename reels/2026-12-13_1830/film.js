// "85% bir masada" — @bilirdinizmi_az 18:30 animated reel, Sun 13 Dec 2026 (trend), NO voice (ElevenLabs free credits used up: 154 left).
// G20 Leaders' Summit, Miami, 14–15 Dec 2026; Azerbaijan = invited guest (not a member); President Ilham Aliyev in Miami since 12 Dec;
// G20 ≈ 85% of world GDP; also a guest at G20 Antalya 2015 (front row of the family photo). Facts only, no praise (AZ POLITICS RULE).
// FULL-SCREEN photos, ONE fixed subtitle bar, max one decoration at a time.
import * as M from './lib/motion.js';
const { W, H, FORMAT, E, prog, lerp, spring, SPRING, font, text, rrect, shake, hash01, clamp, TAU } = M;

const TIMING = {"dur": 25.4, "chunks": [{"t0": 0.0, "text": "Dünya iqtisadiyyatının|təxminən 85 faizi", "keys": ["85", "faizi"], "t1": 2.4}, {"t0": 2.4, "text": "bir masada!", "keys": ["masada!"], "t1": 3.7}, {"t0": 3.7, "text": "Sabah Mayamidə|G20 sammiti başlayır.", "keys": ["Mayamidə", "G20"], "t1": 6.3}, {"t0": 6.3, "text": "Azərbaycan G20|üzvü deyil.", "keys": ["deyil."], "t1": 8.4}, {"t0": 8.4, "text": "Amma qonaq kimi|dəvət olunub.", "keys": ["qonaq"], "t1": 10.7}, {"t0": 10.7, "text": "Prezident İlham Əliyev|artıq Mayamidədir.", "keys": ["İlham", "Əliyev"], "t1": 13.2}, {"t0": 13.2, "text": "Bu, ilk dəfə deyil.", "keys": ["ilk", "dəfə"], "t1": 15.0}, {"t0": 15.0, "text": "2015-ci ildə|Antalyadakı sammitə də", "keys": ["2015-ci", "Antalyadakı"], "t1": 17.5}, {"t0": 17.5, "text": "qonaq çağırılmışdı.", "keys": ["qonaq"], "t1": 19.4}, {"t0": 19.4, "text": "Bəyən və izlə —", "keys": ["Bəyən", "izlə"], "t1": 21.0}, {"t0": 21.0, "text": "hər gün bilmədiyin bir fakt!", "keys": ["fakt!"], "t1": 25.4}]};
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
const S = { A: 0, B: C0(1), C: C0(2), C2: C0(2) + 1.3, D: C0(3), E: C0(4), E2: C0(4) + 1.2, F: C0(5), F2: C0(5) + 1.3,
  G: C0(6), H: C0(7), I: C0(8), I2: C0(8) + 1.0, L: C0(9) };
const card = (ctx, w, h, edge = C.gold) => { rrect(ctx, -w / 2, -h / 2, w, h, 40); ctx.fillStyle = 'rgba(3,10,16,0.88)'; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = edge; ctx.stroke(); };
const hit = (t, t0, a = 0.18) => (t < t0 ? 1 : 1 + a * Math.exp(-(t - t0) * 8));
const HITS = [
  [B(0.02), 'hook', 'thud'], [B(0.25), 'ring', 'whoosh'], [B(1.55), '85%', 'impact'],
  WH(S.B, 600, 2200), [B(S.B + 0.2), 'table ring', 'tick'],
  WH(S.C, 2200, 600), [B(S.C + 0.15), 'Mayami', 'thud'], WH(S.C2, 600, 2200), [B(S.C2 + 0.12), 'SABAH', 'impact'],
  WH(S.D, 2200, 600), [B(S.D + 0.15), 'Azərbaycan', 'tick'], [B(S.D + 1.0), 'üzv deyil', 'thud'],
  WH(S.E, 600, 2200), [B(S.E + 0.15), 'envelope', 'whoosh'], [B(S.E + 0.7), 'DƏVƏT', 'impact'], WH(S.E2, 2200, 600),
  WH(S.F, 600, 2200), [B(S.F + 0.12), 'name', 'thud'], WH(S.F2, 2200, 600), [B(S.F2 + 0.1), 'route', 'whoosh'], [B(S.F2 + 1.0), 'Mayami pin', 'tick'],
  WH(S.G, 600, 2200), [B(S.G + 0.2), '2015', 'tick'], [B(S.G + 1.1), '2026', 'tick'],
  WH(S.H, 2200, 600), [B(S.H + 1.25), 'ring', 'impact'],
  WH(S.I, 600, 2200), [B(S.I + 0.12), 'Antalya', 'tick'], WH(S.I2, 2200, 600), [B(S.I2 + 0.12), 'QONAQ', 'impact'],
  WH(S.L, 600, 2200), [B(S.L + 0.05), 'BƏYƏN', 'click'], [B(S.L + 0.6), 'İZLƏ', 'thud'], [B(S.L + 1.4), 'send line', 'tick'],
];
function check(ctx, x, y, s, col = C.gold) { ctx.save(); ctx.translate(x, y); ctx.beginPath(); ctx.moveTo(-s * 0.5, 0); ctx.lineTo(-s * 0.15, s * 0.35); ctx.lineTo(s * 0.55, -s * 0.4);
  ctx.lineWidth = s * 0.2; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.strokeStyle = C.ink; ctx.stroke(); ctx.lineWidth = s * 0.12; ctx.strokeStyle = col; ctx.stroke(); ctx.restore(); }

// A: hook — 85% ring + G20 MAYAMİ on frame 0 (night aerial of Miami)
function sHook(ctx, t, IMG) {
  full(ctx, IMG.mia_air, t, -0.3, { z0: 1.0, z1: 1.1, dur: 2.8, fx: 0.42, dim: 0.35 });
  const p = E.outCubic(prog(t, 0.25, 1.55));
  ctx.save(); ctx.translate(cx, 560);
  ctx.beginPath(); ctx.arc(0, 0, 270, 0, TAU); ctx.fillStyle = 'rgba(3,10,16,0.72)'; ctx.fill();
  ctx.lineWidth = 46; ctx.strokeStyle = 'rgba(244,238,226,0.18)'; ctx.stroke();
  ctx.beginPath(); ctx.arc(0, 0, 270, -Math.PI / 2, -Math.PI / 2 + TAU * 0.85 * p); ctx.lineCap = 'butt'; ctx.strokeStyle = C.gold; ctx.stroke();
  const k = hit(t, 1.55, 0.14); ctx.scale(k, k);
  big(ctx, '85%', 0, 60, 210, C.white, 1, { sw: 0.08 });
  ctx.restore();
  big(ctx, 'DÜNYA İQTİSADİYYATI', cx, 210, 74, C.gold, 1, { sw: 0.12 });
  label(ctx, 'G20 · MAYAMİ', '14–15 dekabr 2026', 1, 1120);
}
// B: one table — the G20 round table (Antalya 2015 hall)
function sTable(ctx, t, IMG) {
  full(ctx, IMG.g20hall, t, S.B, { z0: 1.0, z1: 1.14, dur: 1.6, fx: 0.48, fy: 0.5, dim: 0.1 });
  const p = E.inOutCubic(prog(t, S.B + 0.15, S.B + 0.9));
  ctx.save(); ctx.translate(cx, 1010); ctx.beginPath(); ctx.ellipse(0, 0, 470, 150, 0, -Math.PI / 2, -Math.PI / 2 + TAU * p);
  ctx.lineWidth = 14; ctx.strokeStyle = C.gold; ctx.lineCap = 'round'; ctx.stroke(); ctx.restore();
}
// C: Miami — place + date
function sMiami(ctx, t, IMG) { full(ctx, IMG.mia_bay, t, S.C, { z0: 1.0, z1: 1.12, dur: 1.6, fx: 0.72, fy: 0.5 }); label(ctx, 'MAYAMİ, ABŞ', 'Florida', pop(t, S.C + 0.12)); }
function sTomorrow(ctx, t, IMG) { full(ctx, IMG.mia_night, t, S.C2, { z0: 1.0, z1: 1.12, dur: 1.6, fx: 0.42, fy: 0.5 });
  stamp(ctx, 'SABAH', cx, 560, 140, pop(t, S.C2 + 0.1), { sub: '14 dekabr · G20 sammiti', rot: -0.05 }); }
// D: Azerbaijan — not a member
function sNotMember(ctx, t, IMG) {
  full(ctx, IMG.dec2025, t, S.D, { z0: 1.0, z1: 1.08, dur: 2.2, fx: 0.28, fy: 0.5 });
  if (t < S.D + 0.95) label(ctx, 'AZƏRBAYCAN', '', pop(t, S.D + 0.12));
  else stamp(ctx, 'ÜZV DEYİL', cx, 1020, 110, pop(t, S.D + 1.0), { bg: '#9AA7B0', fg: C.ink, rot: -0.06});
}
// E: invited as a guest — an envelope flies in, DƏVƏT stamp
function sInvite(ctx, t, IMG) {
  full(ctx, IMG.mia_ocean, t, S.E, { z0: 1.0, z1: 1.12, dur: 1.5, fx: 0.22, fy: 0.5, dim: 0.2 });
  const k = sp(t, S.E + 0.1, SPRING.snappy); if (k <= 0) return;
  ctx.save(); ctx.translate(lerp(-300, cx, Math.min(1, k)), 640); ctx.rotate(lerp(-0.5, -0.06, Math.min(1, k)));
  const w = 620, h = w * 0.66; rrect(ctx, -w / 2, -h / 2, w, h, 16); ctx.fillStyle = C.chalk; ctx.fill(); outline(ctx, 7);
  ctx.beginPath(); ctx.moveTo(-w / 2 + 6, -h / 2 + 6); ctx.lineTo(0, h * 0.1); ctx.lineTo(w / 2 - 6, -h / 2 + 6); outline(ctx, 7);
  const q = pop(t, S.E + 0.7); if (q > 0) { ctx.save(); ctx.translate(0, 70); ctx.rotate(-0.08); const z = lerp(1.6, 1, Math.min(1, q)) * (q > 1 ? q : 1); ctx.scale(z, z);
    rrect(ctx, -230, -70, 460, 140, 24); ctx.fillStyle = C.red; ctx.fill(); outline(ctx, 6); text(ctx, 'DƏVƏT', 0, 36, font(100, 800, D), C.white, 'center'); ctx.restore(); }
  ctx.restore();
}
function sDavos(ctx, t, IMG) { full(ctx, IMG.davos2026, t, S.E2, { z0: 1.0, z1: 1.1, dur: 1.4, fx: 0.24, fy: 0.5 }); label(ctx, 'DAVOS · 2026', 'Dünya İqtisadi Forumu', pop(t, S.E2 + 0.1)); }
// F: President Ilham Aliyev — already in Miami
function sAliyev(ctx, t, IMG) { full(ctx, IMG.aliyev26, t, S.F, { z0: 1.0, z1: 1.1, dur: 1.5, fy: 0.15 }); label(ctx, 'İLHAM ƏLİYEV', 'Azərbaycan Prezidenti', pop(t, S.F + 0.1)); }
// F2: route Bakı -> Mayami (line art over the beach, plane travelling)
function sRoute(ctx, t, IMG) {
  full(ctx, IMG.mia_beach, t, S.F2, { z0: 1.0, z1: 1.1, dur: 1.4, fx: 0.3, fy: 0.5, dim: 0.5 });
  const A = [890, 960], Bp = [190, 960], ctl = [540, 240];
  const p = E.inOutCubic(prog(t, S.F2 + 0.1, S.F2 + 1.0));
  const at = (q) => [(1 - q) ** 2 * A[0] + 2 * (1 - q) * q * ctl[0] + q * q * Bp[0], (1 - q) ** 2 * A[1] + 2 * (1 - q) * q * ctl[1] + q * q * Bp[1]];
  ctx.save(); ctx.setLineDash([26, 20]); ctx.lineWidth = 12; ctx.strokeStyle = C.gold; ctx.lineCap = 'round'; ctx.beginPath();
  for (let i = 0; i <= 60; i++) { const q = (i / 60) * p, [x, y] = at(q); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke(); ctx.setLineDash([]);
  const dot = (x, y, c) => { ctx.beginPath(); ctx.arc(x, y, 26, 0, TAU); ctx.fillStyle = c; ctx.fill(); outline(ctx, 6); };
  dot(A[0], A[1], C.white); big(ctx, 'BAKI', A[0], A[1] + 100, 72, C.white, 1, { sw: 0.12 });
  if (p > 0.02) { const [x, y] = at(p), [x2, y2] = at(Math.max(0, p - 0.02)); ctx.save(); ctx.translate(x, y); ctx.rotate(Math.atan2(y - y2, x - x2));
    ctx.beginPath(); ctx.moveTo(44, 0); ctx.lineTo(-30, -34); ctx.lineTo(-16, 0); ctx.lineTo(-30, 34); ctx.closePath(); ctx.fillStyle = C.white; ctx.fill(); outline(ctx, 5); ctx.restore(); }
  const q = pop(t, S.F2 + 1.0); if (q > 0) { ctx.save(); ctx.translate(Bp[0], Bp[1]); ctx.scale(q, q); dot(0, 0, C.gold); big(ctx, 'MAYAMİ', 0, 100, 72, C.gold, 1, { sw: 0.12 }); ctx.restore(); }
  ctx.restore();
}
// G: not the first time — timeline 2015 -> 2026 over a 2014 portrait
function sTimeline(ctx, t, IMG) {
  full(ctx, IMG.stras2014, t, S.G, { z0: 1.0, z1: 1.1, dur: 1.9, fy: 0.25, dim: 0.35 });
  const k = pop(t, S.G + 0.05); if (k <= 0) return; ctx.save(); ctx.translate(cx, 880); ctx.scale(Math.min(1, k), Math.min(1, k)); card(ctx, 960, 330);
  const x0 = -330, x1 = 330, p = E.inOutCubic(prog(t, S.G + 0.25, S.G + 1.1));
  ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.strokeStyle = 'rgba(244,238,226,0.25)'; ctx.beginPath(); ctx.moveTo(x0, -20); ctx.lineTo(x1, -20); ctx.stroke();
  ctx.strokeStyle = C.gold; ctx.beginPath(); ctx.moveTo(x0, -20); ctx.lineTo(lerp(x0, x1, p), -20); ctx.stroke();
  const node = (x, yr, city, t0) => { const q = pop(t, t0); if (q <= 0) return; ctx.save(); ctx.translate(x, -20); ctx.scale(q, q);
    ctx.beginPath(); ctx.arc(0, 0, 30, 0, TAU); ctx.fillStyle = C.gold; ctx.fill(); outline(ctx, 6);
    text(ctx, yr, 0, -60, font(72, 800, D), C.white, 'center'); text(ctx, city, 0, 105, font(56, 800, UI), C.gold, 'center'); ctx.restore(); };
  node(x0, '2015', 'ANTALYA', S.G + 0.2); node(x1, '2026', 'MAYAMİ', S.G + 1.1);
  ctx.restore();
}
// H: G20 Antalya 2015 family photo — wide, then push in to Aliyev in the front row
const GRP = { wide: [1733, 0, 2079, 3696], tight: [4280, 1480, 950, 1689] };
function sGroup(ctx, t, IMG) {
  const p = E.inOutCubic(prog(t, S.H + 0.2, S.H + 1.2)), z = (a, b) => a * (b / a) ** p;
  const [wx, wy, ww, wh] = GRP.wide, [tx, ty, tw, th] = GRP.tight, sw = z(ww, tw), sh = z(wh, th);
  const fx = (lerp(wx + ww / 2, tx + tw / 2, p)) - sw / 2, fy = lerp(wy + wh / 2, ty + th / 2, p) - sh / 2;
  full(ctx, IMG.g20grp, t, S.H, { crop: [fx, fy, sw, sh], z0: 1, z1: 1, dur: 2 });
  const q = pop(t, S.H + 1.25); if (q > 0) { ctx.save(); ctx.translate(cx - 15, 560); ctx.scale(q, q); ctx.beginPath(); ctx.arc(0, 0, 165, 0, TAU);
    ctx.lineWidth = 16; ctx.strokeStyle = C.ink; ctx.stroke(); ctx.lineWidth = 10; ctx.strokeStyle = C.gold; ctx.stroke(); ctx.restore(); }
  if (t > S.H + 1.3) label(ctx, 'İLHAM ƏLİYEV', 'G20 Antalya sammiti · 2015', pop(t, S.H + 1.35));
}
// I: Antalya, then QONAQ stamp
function sAntalya(ctx, t, IMG) { full(ctx, IMG.antalya, t, S.I, { z0: 1.0, z1: 1.1, dur: 1.4, fy: 0.45 }); label(ctx, 'ANTALYA, TÜRKİYƏ', '15–16 noyabr 2015', pop(t, S.I + 0.1)); }
function sGuest(ctx, t, IMG) { full(ctx, IMG.nov2017, t, S.I2, { z0: 1.0, z1: 1.08, dur: 1.3, fy: 0.2, dim: 0.1 });
  const q = pop(t, S.I2 + 0.1); stamp(ctx, 'QONAQ', cx, 1030, 120, q, { rot: -0.05, sub: '2015 Antalya · 2026 Mayami' });
}
// L: end card
function sEnd(ctx, t, IMG) {
  const t0 = S.L;
  full(ctx, IMG.g20grp, t, t0, { crop: [3900, 560, 1800, 3200], z0: 1.0, z1: 1.12, dur: 6.6, dim: 0.62, filt: 'blur(6px)' });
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
    text(ctx, 'ABŞ-da yaşayan', 45, -10, font(56, 800, UI), C.ink, 'center'); text(ctx, 'dostuna göndər', 45, 56, font(56, 800, UI), C.ink, 'center'); ctx.restore(); }
}

M.film({
  fonts: [font(40, 800, D), font(40, 800, UI), font(40, 700, UI)],
  images: {"aliyev26": "assets/aliyev26.jpg", "antalya": "assets/antalya.jpg", "beijing2008": "assets/beijing2008.jpg", "davos2026": "assets/davos2026.jpg", "dec2025": "assets/dec2025.jpg", "g20grp": "assets/g20grp.jpg", "g20hall": "assets/g20hall.jpg", "mia_air": "assets/mia_air.jpg", "mia_bay": "assets/mia_bay.jpg", "mia_beach": "assets/mia_beach.jpg", "mia_night": "assets/mia_night.jpg", "mia_ocean": "assets/mia_ocean.jpg", "nov2017": "assets/nov2017.jpg", "stras2014": "assets/stras2014.jpg"},
  hits: HITS,
  draw(ctx, u, t, IMG) {
    const seq = [[0, sHook], [S.B, sTable], [S.C, sMiami], [S.C2, sTomorrow], [S.D, sNotMember], [S.E, sInvite], [S.E2, sDavos], [S.F, sAliyev], [S.F2, sRoute], [S.G, sTimeline], [S.H, sGroup], [S.I, sAntalya], [S.I2, sGuest], [S.L, sEnd]];
    let j = 1; while (j < seq.length && t >= seq[j][0] + 0.2) j++;
    if (j >= seq.length) sEnd(ctx, t, IMG);
    else whip(ctx, t, seq[j][0], () => seq[j - 1][1](ctx, t, IMG), () => seq[j][1](ctx, t, IMG), 0.3);
    subtitles(ctx, t);
  },
  post(ctx, u, t) { for (let i = 0; i < 120; i++) { ctx.fillStyle = `rgba(240,230,210,${0.012 + 0.02 * hash01(i, 9)})`;
    ctx.fillRect(hash01(i, Math.floor(t * 30)) * W, hash01(i + 5, Math.floor(t * 30) + 1) * H, 2, 2); } },
});
