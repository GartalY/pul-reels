// "Cəmi 42 km" — @bilirdinizmi_az 18:30 animated reel, Wed 16 Dec 2026 (trend), NO voice (ElevenLabs free credits: 154 left).
// «Tramp yolu» (TRIPP) declaration signed in Miami 15 Dec 2026 (Trump, Aliyev, Pashinyan, Tokayev, Mirziyoyev); ~42 km rail
// linking mainland Azerbaijan with Nakhchivan; construction expected 2027. Neutral trade-route story (AZ POLITICS RULE):
// no maps with borders, no war/peace framing, no praise. FULL-SCREEN photos, ONE fixed subtitle bar, max one decoration at a time.
import * as M from './lib/motion.js';
const { W, H, FORMAT, E, prog, lerp, spring, SPRING, font, text, rrect, shake, hash01, clamp, TAU } = M;

const TIMING = {"dur": 27.0, "chunks": [{"t0": 0.0, "text": "Cəmi 42 kilometr —", "keys": ["42", "kilometr"], "t1": 2.4}, {"t0": 2.4, "text": "amma Asiyanı Avropaya|bağlaya bilər.", "keys": ["Asiyanı", "Avropaya"], "t1": 4.9}, {"t0": 4.9, "text": "15 dekabrda Mayamidə", "keys": ["15", "Mayamidə"], "t1": 6.7}, {"t0": 6.7, "text": "«Tramp yolu» bəyannaməsi|imzalandı.", "keys": ["«Tramp", "yolu»"], "t1": 9.3}, {"t0": 9.3, "text": "Tramp, İlham Əliyev,", "keys": ["Tramp,", "Əliyev,"], "t1": 11.0}, {"t0": 11.0, "text": "Paşinyan, Tokayev|və Mirziyoyev", "keys": ["Paşinyan,", "Tokayev", "Mirziyoyev"], "t1": 13.4}, {"t0": 13.4, "text": "imza atdılar.", "keys": ["imza"], "t1": 14.8}, {"t0": 14.8, "text": "Yol Azərbaycanı|Naxçıvanla birləşdirəcək.", "keys": ["Azərbaycanı", "Naxçıvanla"], "t1": 17.8}, {"t0": 17.8, "text": "Tikintinin 2027-ci ildə", "keys": ["2027-ci"], "t1": 19.8}, {"t0": 19.8, "text": "başlaması gözlənilir.", "keys": ["gözlənilir."], "t1": 21.6}, {"t0": 21.6, "text": "Bəyən və izlə —", "keys": ["Bəyən", "izlə"], "t1": 23.2}, {"t0": 23.2, "text": "hər gün bilmədiyin bir fakt!", "keys": ["fakt!"], "t1": 27.0}]};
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
const P = [9.3, 10.15, 11.0, 11.8, 12.6]; // five signers
const S = { A: 0, A2: C0(1), B: C0(2), B2: C0(3), P0: P[0], P1: P[1], P2: P[2], P3: P[3], P4: P[4], D: C0(6), E: C0(7), E2: C0(7) + 1.5, F: C0(8), L: C0(10) };
const card = (ctx, w, h, edge = C.gold) => { rrect(ctx, -w / 2, -h / 2, w, h, 40); ctx.fillStyle = 'rgba(3,10,16,0.88)'; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = edge; ctx.stroke(); };
const hit = (t, t0, a = 0.18) => (t < t0 ? 1 : 1 + a * Math.exp(-(t - t0) * 8));
const SIGT = (i) => S.D + 0.1 + i * 0.15;
const HITS = [
  [B(0.02), 'hook', 'thud'], [B(0.5), 'route', 'whoosh', { len: 0.5 }], [B(1.3), 'NAXÇIVAN', 'tick'],
  WH(S.A2, 600, 2200), [B(S.A2 + 0.15), 'ASİYA', 'tick'], [B(S.A2 + 0.6), 'AVROPA', 'tick'],
  WH(S.B, 2200, 600), [B(S.B + 0.12), 'MAYAMİ', 'thud'],
  WH(S.B2, 600, 2200), [B(S.B2 + 0.12), 'TRAMP YOLU', 'impact'], [B(S.B2 + 1.0), 'pen', 'type'],
  ...P.map((p, i) => [B(p + 0.06), 'signer ' + (i + 1), i ? 'tick' : 'thud']), ...P.slice(1).map((p, i) => WH(p, i % 2 ? 600 : 2200, i % 2 ? 2200 : 600)), WH(S.P0, 2200, 600),
  WH(S.D, 600, 2200), ...Array.from({ length: 5 }, (_, i) => [B(SIGT(i)), 'sign ' + (i + 1), 'type']), [B(S.D + 0.9), '5 İMZA', 'impact'],
  WH(S.E, 2200, 600), [B(S.E + 0.12), 'NAXÇIVAN', 'thud'], WH(S.E2, 600, 2200), [B(S.E2 + 0.2), 'route', 'whoosh', { len: 0.6 }], [B(S.E2 + 1.0), '42 km', 'tick'],
  WH(S.F, 2200, 600), [B(S.F + 0.2), 'year', 'tick'], [B(S.F + 0.9), '2027', 'impact'], [B(C0(9) + 0.1), 'TİKİNTİ', 'thud'],
  WH(S.L, 600, 2200), [B(S.L + 0.05), 'BƏYƏN', 'click'], [B(S.L + 0.6), 'İZLƏ', 'thud'], [B(S.L + 1.4), 'send line', 'tick'],
];
// schematic route (no borders, no map): node A ── 42 km ── node B, a train dot travelling
function route(ctx, t, t0, y, a = 'AZƏRBAYCAN', b = 'NAXÇIVAN', w = 820) {
  const x0 = cx - w / 2, x1 = cx + w / 2, p = E.inOutCubic(prog(t, t0, t0 + 0.8));
  ctx.save(); ctx.lineCap = 'round';
  ctx.lineWidth = 22; ctx.strokeStyle = C.ink; ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(lerp(x0, x1, p), y); ctx.stroke();
  ctx.lineWidth = 12; ctx.strokeStyle = C.gold; ctx.setLineDash([36, 18]); ctx.lineDashOffset = -t * 120; ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(lerp(x0, x1, p), y); ctx.stroke(); ctx.setLineDash([]);
  const node = (x, lab, q) => { if (q <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(q, q); ctx.beginPath(); ctx.arc(0, 0, 30, 0, TAU); ctx.fillStyle = C.chalk; ctx.fill(); outline(ctx, 7);
    text(ctx, lab, 0, 92, font(50, 800, UI), C.white, 'center'); ctx.restore(); };
  node(x0, a, Math.min(1, pop(t, t0 - 0.1))); node(x1, b, Math.min(1, pop(t, t0 + 0.8)));
  if (p > 0.02) { const tx = lerp(x0, x1, p); ctx.save(); ctx.translate(tx, y); rrect(ctx, -34, -24, 68, 48, 12); ctx.fillStyle = C.red; ctx.fill(); outline(ctx, 5); ctx.restore(); }
  ctx.restore();
}
// A: hook — CƏMİ 42 KM on frame 0, train photo, route drawing
function sHook(ctx, t, IMG) {
  full(ctx, IMG.adywr, t, -0.3, { z0: 1.25, z1: 1.45, dur: 2.8, fx: 0.55, fy: 0.5, dim: 0.45 });
  big(ctx, '«TRAMP YOLU»', cx, 250, 92, C.white, 1, { sw: 0.1 });
  const k = hit(t, 0.02, 0.1);
  ctx.save(); ctx.translate(cx, 520); ctx.scale(k, k);
  big(ctx, 'CƏMİ', 0, -40, 110, C.white, 1, { sw: 0.1 });
  big(ctx, '42 KM', 0, 230, 290, C.gold, 1, { sw: 0.07 });
  ctx.restore();
  big(ctx, 'AMMA ASİYANI AVROPAYA', cx, 900, 74, C.white, 1, { sw: 0.12 });
  big(ctx, 'BAĞLAYA BİLƏR', cx, 990, 74, C.white, 1, { sw: 0.12 });
  route(ctx, t, 0.5, 1085, 'BAKI', 'NAXÇIVAN', 700);
}
// A2: Asia <-> Europe
function sAsia(ctx, t, IMG) {
  full(ctx, IMG.adyesh2, t, S.A2, { z0: 1.0, z1: 1.15, dur: 2.5, fx: 0.4, fy: 0.5, dim: 0.1 });
  const q = pop(t, S.A2 + 0.1); if (q <= 0) return; ctx.save(); ctx.translate(cx, 700); ctx.scale(Math.min(1, q), Math.min(1, q)); card(ctx, 940, 300);
  const kA = pop(t, S.A2 + 0.15), kE = pop(t, S.A2 + 0.6);
  if (kA > 0) big(ctx, 'ASİYA', -255, 30, 96, C.white, Math.min(1, kA), { sw: 0.1 });
  if (kE > 0) big(ctx, 'AVROPA', 245, 30, 96, C.gold, Math.min(1, kE), { sw: 0.1 });
  const p = E.inOutCubic(prog(t, S.A2 + 0.3, S.A2 + 0.9)); ctx.lineWidth = 10; ctx.strokeStyle = C.chalk; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-70, 95); ctx.lineTo(lerp(-70, 70, p), 95); ctx.stroke();
  if (p >= 1) { ctx.beginPath(); ctx.moveTo(50, 77); ctx.lineTo(72, 95); ctx.lineTo(50, 113); ctx.moveTo(-50, 77); ctx.lineTo(-72, 95); ctx.lineTo(-50, 113); ctx.stroke(); }
  const d = ((t - S.A2) * 0.9) % 1; ctx.beginPath(); ctx.arc(lerp(-60, 60, 0.5 - 0.5 * Math.cos(d * TAU)), 95, 12, 0, TAU); ctx.fillStyle = C.red; if (p >= 1) ctx.fill();
  ctx.restore();
}
// B: Miami, Trump National Doral
function sMiami(ctx, t, IMG) { full(ctx, IMG.doral, t, S.B, { z0: 1.0, z1: 1.12, dur: 1.9, fx: 0.5, fy: 0.45 }); label(ctx, 'MAYAMİ, ABŞ', '15 dekabr 2026 · G20 sammiti', pop(t, S.B + 0.1)); }
// B2: «TRAMP YOLU» declaration stamp + signature line
function sDecl(ctx, t, IMG) {
  full(ctx, IMG.mia_air, t, S.B2, { z0: 1.0, z1: 1.14, dur: 2.7, fx: 0.5, fy: 0.5, dim: 0.15 });
  stamp(ctx, '«TRAMP YOLU»', cx, 640, 120, pop(t, S.B2 + 0.1), { sub: 'TRIPP bəyannaməsi', rot: -0.04 });
  const p = prog(t, S.B2 + 1.0, S.B2 + 1.9); if (p <= 0) return;
  ctx.save(); ctx.translate(cx - 260, 900); ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.strokeStyle = C.white; ctx.beginPath();
  const N = Math.floor(80 * p); for (let i = 0; i <= N; i++) { const x = i * 6.5, y = -40 * Math.sin(i * 0.35) * Math.exp(-i / 70) + (i > 60 ? (i - 60) * 2 : 0); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }
  ctx.stroke(); ctx.restore();
}
// P: five signers, one photo each, counter in the label
const SIGNERS = [
  ['trump25', 'DONALD TRAMP', 'ABŞ', { fx: 0.5, fy: 0.35 }],
  ['aliyev_g20', 'İLHAM ƏLİYEV', 'Azərbaycan', { crop: [560, 0, 1000, 760], fx: 0.5, fy: 0.3 }],
  ['pashinyan', 'NİKOL PAŞİNYAN', 'Ermənistan', { fx: 0.5, fy: 0.3 }],
  ['tokayev', 'QASIM-JOMART TOKAYEV', 'Qazaxıstan', { fx: 0.5, fy: 0.2 }],
  ['mirziyoyev', 'ŞAVKAT MİRZİYOYEV', 'Özbəkistan', { fx: 0.5, fy: 0.15 }],
];
const sSigner = (i) => (ctx, t, IMG) => { const [img, nm, ctry, o] = SIGNERS[i];
  full(ctx, IMG[img], t, P[i], { z0: 1.0, z1: 1.08, dur: 0.9, ...o }); label(ctx, nm, `${ctry} · ${i + 1}/5`, pop(t, P[i] + 0.06)); };
// D: the document — 5 signatures drawing on, 5 İMZA
function sSign(ctx, t, IMG) {
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, C.deep); g.addColorStop(1, C.night); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  const d = 1 + 0.03 * prog(t, S.D, S.D + 1.5); ctx.save(); ctx.translate(cx, 700); ctx.rotate(-0.03); ctx.scale(d, d);
  rrect(ctx, -330, -440, 660, 880, 20); ctx.fillStyle = C.paper; ctx.fill(); outline(ctx, 7);
  text(ctx, 'BƏYANNAMƏ', 0, -340, font(62, 800, D), C.ink, 'center');
  ctx.fillStyle = 'rgba(6,16,24,0.18)'; for (let i = 0; i < 4; i++) ctx.fillRect(-260, -270 + i * 36, i === 3 ? 320 : 520, 14);
  for (let i = 0; i < 5; i++) { const y = -70 + i * 92; ctx.fillStyle = 'rgba(6,16,24,0.35)'; ctx.fillRect(-250, y + 18, 500, 4);
    const p = prog(t, SIGT(i), SIGT(i) + 0.35); if (p <= 0) continue; ctx.save(); ctx.translate(-220 + (i % 2) * 60, y); ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.strokeStyle = '#1B3A8C'; ctx.beginPath();
    const N = Math.floor(60 * p); for (let j = 0; j <= N; j++) { const x = j * 5.5, yy = -22 * Math.sin(j * (0.3 + 0.07 * i) + i) * Math.exp(-j / 50); j ? ctx.lineTo(x, yy) : ctx.moveTo(x, yy); } ctx.stroke(); ctx.restore(); }
  ctx.restore();
  stamp(ctx, '5 İMZA', cx + 150, 1080, 110, pop(t, S.D + 0.9), { bg: C.red, fg: C.white, rot: -0.08 });
}
// E: Nakhchivan photo, then the route schematic
function sNakh(ctx, t, IMG) { full(ctx, IMG.nakh, t, S.E, { z0: 1.0, z1: 1.12, dur: 1.8, fx: 0.5, fy: 0.5 }); label(ctx, 'NAXÇIVAN', 'Azərbaycan', pop(t, S.E + 0.1)); }
function sRoute(ctx, t, IMG) {
  full(ctx, IMG.nakh2, t, S.E2, { z0: 1.05, z1: 1.2, dur: 1.6, fx: 0.5, fy: 0.5, dim: 0.55, filt: 'blur(3px) saturate(1.3)' });
  route(ctx, t, S.E2 + 0.2, 860, 'AZƏRBAYCAN', 'NAXÇIVAN', 620);
  const q = pop(t, S.E2 + 1.0); if (q > 0) { ctx.save(); ctx.translate(cx, 700); ctx.scale(Math.min(1, q), Math.min(1, q)); rrect(ctx, -170, -60, 340, 120, 30); ctx.fillStyle = C.gold; ctx.fill(); outline(ctx, 6);
    text(ctx, '42 km', 0, 30, font(84, 800, D), C.ink, 'center'); ctx.restore(); }
}
// F: construction — year counter 2026 -> 2027, then TİKİNTİ stamp
function sBuild(ctx, t, IMG) {
  full(ctx, IMG.es2, t, S.F, { z0: 1.0, z1: 1.2, dur: 3.8, fx: 0.4, fy: 0.5, panX: 0.4, dim: 0.15 });
  const t2 = C0(9);
  if (t < t2) { const p = prog(t, S.F + 0.2, S.F + 0.9), yr = p < 0.5 ? 2026 : 2027; const k = hit(t, S.F + 0.9, 0.18);
    ctx.save(); ctx.translate(cx, 680); ctx.scale(k, k); card(ctx, 700, 300); ctx.save(); ctx.beginPath(); ctx.rect(-340, -140, 680, 280); ctx.clip();
    const off = E.inOutCubic(p) * 240; big(ctx, '2026', 0, 80 - off, 220, C.white, 1, { sw: 0.06 }); big(ctx, '2027', 0, 320 - off, 220, C.gold, 1, { sw: 0.06 }); ctx.restore(); ctx.restore(); }
  else stamp(ctx, 'TİKİNTİ: 2027', cx, 680, 110, pop(t, t2 + 0.1), { sub: 'başlaması gözlənilir', rot: -0.04 });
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
    text(ctx, 'Naxçıvanlı', 45, -10, font(56, 800, UI), C.ink, 'center'); text(ctx, 'dostuna göndər', 45, 56, font(56, 800, UI), C.ink, 'center'); ctx.restore(); }
}



M.film({
  fonts: [font(40, 800, D), font(40, 800, UI), font(40, 700, UI)],
  images: {"adyesh2": "assets/adyesh2.jpg", "adywr": "assets/adywr.jpg", "aliyev_g20": "assets/aliyev_g20.jpg", "doral": "assets/doral.jpg", "es2": "assets/es2.jpg", "mia_air": "assets/mia_air.jpg", "mirziyoyev": "assets/mirziyoyev.jpg", "nakh": "assets/nakh.jpg", "nakh2": "assets/nakh2.jpg", "pashinyan": "assets/pashinyan.jpg", "tokayev": "assets/tokayev.jpg", "trump25": "assets/trump25.jpg"},
  hits: HITS,
  draw(ctx, u, t, IMG) {
    const seq = [[0, sHook], [S.A2, sAsia], [S.B, sMiami], [S.B2, sDecl], ...P.map((p, i) => [p, sSigner(i)]), [S.D, sSign], [S.E, sNakh], [S.E2, sRoute], [S.F, sBuild], [S.L, sEnd]];
    let j = 1; while (j < seq.length && t >= seq[j][0] + 0.2) j++;
    if (j >= seq.length) sEnd(ctx, t, IMG);
    else whip(ctx, t, seq[j][0], () => seq[j - 1][1](ctx, t, IMG), () => seq[j][1](ctx, t, IMG), 0.3);
    subtitles(ctx, t);
  },
  post(ctx, u, t) { for (let i = 0; i < 120; i++) { ctx.fillStyle = `rgba(240,230,210,${0.012 + 0.02 * hash01(i, 9)})`;
    ctx.fillRect(hash01(i, Math.floor(t * 30)) * W, hash01(i + 5, Math.floor(t * 30) + 1) * H, 2, 2); } },
});
