// "FIFA Sülh kubokunu azərbaycanlı rəssamlar yaradıb" — @bilirdinizmi_az 18:30 animated reel, 29 Nov 2026 (trend + PHOTO STORY), Arif voice, no music.
// News: NYT 28 Nov 2026 (via APA, report.az, 1news.az, AOL/Telegraph): FIFA is considering abolishing or renaming its Peace Prize — NOTHING decided.
// Facts: 5 Dec 2025 Infantino gave the first FIFA Peace Prize to Donald Trump (FIFA + White House photo captions); the trophy is a miniature of
// «Düşüncələr və arzular» by Xalq rəssamları Səlhab Məmmədov & Əli İbadullayev (FIFA site); original in Ariana Park, UN Geneva since 3 Oct 2017 (plaque photo + UN Geneva).
// VIEWER FEEDBACK 24 Nov: narration = ONE fixed subtitle bar (y 1252-1442), phrases; max ONE other text element at a time.
import * as M from './lib/motion.js';
const { W, H, FORMAT, E, prog, lerp, spring, SPRING, font, text, fill, rrect, shake, hash01, clamp, TAU } = M;

const TIMING = {"dur": 29.74, "chunks": [{"t0": 0.0, "text": "Bir mükafat, bir laureat!", "keys": ["laureat!"], "t1": 2.886}, {"t0": 2.886, "text": "FIFA-nın Sülh kubokunu", "keys": ["FIFA-nın"], "t1": 4.364}, {"t0": 4.364, "text": "azərbaycanlı rəssamlar yaradıb.", "keys": ["azərbaycanlı"], "t1": 6.788}, {"t0": 6.788, "text": "Keçən dekabrda İnfantino", "keys": ["İnfantino"], "t1": 8.614}, {"t0": 8.614, "text": "onu Donald Trampa verdi.", "keys": ["Donald", "Trampa"], "t1": 10.56}, {"t0": 10.56, "text": "Müəllifləri Səlhab Məmmədov", "keys": ["Səlhab", "Məmmədov"], "t1": 12.56}, {"t0": 12.56, "text": "və Əli İbadullayevdir.", "keys": ["Əli", "İbadullayevdir."], "t1": 14.563}, {"t0": 14.563, "text": "Bildirilir ki, FIFA bu mükafatı", "keys": ["FIFA"], "t1": 16.679}, {"t0": 16.679, "text": "ləğv edə bilər.", "keys": ["ləğv"], "t1": 18.016}, {"t0": 18.016, "text": "Əsl heykəl Cenevrədə,", "keys": ["Cenevrədə,"], "t1": 19.973}, {"t0": 19.973, "text": "BMT-nin parkında durur.", "keys": ["BMT-nin"], "t1": 22.106}, {"t0": 22.106, "text": "Kürəsi futbol topunu təmsil edir.", "keys": ["futbol", "topunu"], "t1": 24.965}, {"t0": 24.965, "text": "Bəyən və izlə —", "keys": ["Bəyən", "izlə"], "t1": 26.443}, {"t0": 26.443, "text": "hər gün bilmədiyin bir fakt!", "keys": ["fakt!"], "t1": 29.74}], "words": [["Bir", 0.0], ["mükafat,", 0.261], ["bir", 1.304], ["laureat!", 1.565], ["FIFA-nın", 2.946], ["Sülh", 3.467], ["kubokunu", 3.728], ["azərbaycanlı", 4.424], ["rəssamlar", 5.264], ["yaradıb.", 5.815], ["Keçən", 6.848], ["dekabrda", 7.196], ["İnfantino", 7.848], ["onu", 8.674], ["Donald", 8.935], ["Trampa", 9.37], ["verdi.", 9.804], ["Müəllifləri", 10.62], ["Səlhab", 11.446], ["Məmmədov", 11.924], ["və", 12.62], ["Əli", 12.924], ["İbadullayevdir.", 13.185], ["Bildirilir", 14.623], ["ki,", 15.174], ["FIFA", 15.522], ["bu", 15.913], ["mükafatı", 16.043], ["ləğv", 16.739], ["edə", 17.0], ["bilər.", 17.174], ["Əsl", 18.076], ["heykəl", 18.511], ["Cenevrədə,", 19.076], ["BMT-nin", 20.033], ["parkında", 20.815], ["durur.", 21.337], ["Kürəsi", 22.166], ["futbol", 22.804], ["topunu", 23.239], ["təmsil", 23.587], ["edir.", 23.935], ["Bəyən", 25.025], ["və", 25.489], ["izlə", 25.663], ["—", 26.446], ["hər", 26.503], ["gün", 26.707], ["bilmədiyin", 27.054], ["bir", 27.663], ["fakt!", 27.837]]};
const C = {
  night: '#070B16', deep: '#141B33', chalk: '#F4EEE2', white: '#FFFFFF', ink: '#0A0C14', gold: '#FFC629', red: '#E0402F',
  paper: '#F3EBDA', bronze: '#B9823F', navy: '#1C2747', rock: '#3A3F55',
};
const D = 'Display', UI = 'UI';
const s = FORMAT.safe, cx = s.x + s.w / 2;
const TOP = s.y;
const sp = (t, t0, cfg = SPRING.snappy) => (t < t0 ? 0 : spring(t - t0, cfg));
const pop = (t, t0) => Math.min(1.08, sp(t, t0, SPRING.bouncy));
const out = (t, t1, d = 0.14) => 1 - E.inCubic(clamp((t - t1) / d));
const TW = (i) => TIMING.words[i][1];
const CH = TIMING.chunks;
const S = { A: 0, B: CH[3].t0, C: CH[5].t0, D: CH[7].t0, E: CH[9].t0, F: CH[12].t0 };
const B = (t) => t / 0.5;
const WH = (t, from, to) => [B(t), 'whip', 'whoosh', { len: 0.3, from, to }];
const NB = '\u00a0';

// ---------------------------------------------------------------- helpers
function outline(ctx, w = 6, col = C.ink) { ctx.lineWidth = w; ctx.strokeStyle = col; ctx.lineJoin = 'round'; ctx.stroke(); }
function big(ctx, str, x, y, size, col, k, { stroke = C.ink, rot = 0, fam = D, wt = 800, sw = 0.09 } = {}) {
  if (k <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(k, k);
  ctx.font = font(size, wt, fam); ctx.textAlign = 'center'; ctx.lineJoin = 'round';
  if (stroke) { ctx.lineWidth = size * sw; ctx.strokeStyle = stroke; ctx.strokeText(str, 0, 0); }
  ctx.fillStyle = col; ctx.fillText(str, 0, 0); ctx.restore();
}
function stamp(ctx, label, x, y, size, k, { bg = C.gold, fg = C.ink, rot = -0.07, edge = C.ink } = {}) {
  if (k <= 0) return; const q = Math.min(1, k), sc = lerp(1.8, 1, q) * (k > 1 ? k : 1);
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(sc, sc);
  ctx.font = font(size, 800, D); const w = ctx.measureText(label).width + size * 1.1, h = size * 1.6;
  rrect(ctx, -w / 2, -h / 2, w, h, size * 0.25); ctx.fillStyle = bg; ctx.fill(); outline(ctx, 7, edge);
  text(ctx, label, 0, size * 0.36, font(size, 800, D), fg, 'center'); ctx.restore();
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

// a real photo in a print frame, slow push-in (log zoom), optional name plate
function photo(ctx, img, x, y, w, h, k, t, t0, { rot = 0, crop = null, zoom0 = 1.0, zoom1 = 1.12, dur = 3, fx = 0.5, fy = 0.5, name = '', sub = '', nameK = 1, gray = 0 } = {}) {
  if (k <= 0 || !img) return;
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(k, k);
  const pad = 14;
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.55)'; ctx.shadowBlur = 40; ctx.shadowOffsetY = 18;
  rrect(ctx, -w / 2 - pad, -h / 2 - pad, w + pad * 2, h + pad * 2, 10); ctx.fillStyle = C.paper; ctx.fill(); ctx.restore();
  ctx.save(); ctx.beginPath(); ctx.rect(-w / 2, -h / 2, w, h); ctx.clip();
  const z = zoom0 * (zoom1 / zoom0) ** clamp((t - t0) / dur);
  const [sx, sy, sw, sh] = crop || [0, 0, img.width, img.height];
  const sc = Math.max(w / sw, h / sh) * z, dw = sw * sc, dh = sh * sc;
  ctx.drawImage(img, sx, sy, sw, sh, -w / 2 + (w - dw) * fx, -h / 2 + (h - dh) * fy, dw, dh);
  if (gray > 0) { ctx.fillStyle = `rgba(14,8,4,${gray})`; ctx.fillRect(-w / 2, -h / 2, w, h); }
  ctx.restore();
  if (name && nameK > 0) {
    ctx.save(); ctx.translate(0, h / 2 - 26); ctx.scale(nameK, nameK);
    ctx.font = font(54, 800, D); let nw = ctx.measureText(name).width; if (sub) { ctx.font = font(36, 700, UI); nw = Math.max(nw, ctx.measureText(sub).width); } nw += 64;
    const nh = sub ? 134 : 90;
    rrect(ctx, -nw / 2, -nh + 22, nw, nh, 14); ctx.fillStyle = C.ink; ctx.fill(); outline(ctx, 4, C.gold);
    text(ctx, name, 0, sub ? -50 : -4, font(54, 800, D), C.chalk, 'center');
    if (sub) text(ctx, sub, 0, 4, font(36, 700, UI), C.gold, 'center');
    ctx.restore();
  }
  ctx.restore();
}
const drop = (t, t0) => { const k = sp(t, t0 - 0.04, SPRING.snappy); return { k: t < t0 - 0.04 ? 0 : 1, dy: (1 - Math.min(1, k)) * -900, r: (1 - Math.min(1, k)) * 0.25 }; };
function dropPhoto(ctx, t, t0, img, x, y, w, h, opt = {}) {
  const d = drop(t, t0); if (!d.k) return;
  const r0 = opt.rot || 0;
  ctx.save(); ctx.translate(0, d.dy); photo(ctx, img, x, y, w, h, 1, t, t0, { ...opt, rot: r0 + d.r * (r0 < 0 ? -1 : 1) }); ctx.restore();
}

// ---------------------------------------------------------------- SUBTITLE BAR (fixed, lower third, phrases)
function subtitles(ctx, t) {
  const y0 = 1252, y1 = 1442;
  ctx.save(); rrect(ctx, 36, y0, W - 72, y1 - y0, 26); ctx.fillStyle = 'rgba(10,6,3,0.86)'; ctx.fill();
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

// ---------------------------------------------------------------- world: night stage, slow gold spotlight beams, drifting gold dust
function world(ctx, t, { zoom = 1, seed = 0, beam = 1 } = {}) {
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, C.night); g.addColorStop(1, C.deep);
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ctx.save(); M.zoomAbout(ctx, zoom, W / 2, H / 2);
  for (let b = 0; b < 3; b++) { const ang = 0.32 * Math.sin(t * 0.45 + b * 2.1 + seed) + (b - 1) * 0.42, x0 = W * (0.2 + 0.3 * b);
    ctx.save(); ctx.translate(x0, -60); ctx.rotate(ang);
    const bg = ctx.createLinearGradient(0, 0, 0, H * 1.2); bg.addColorStop(0, `rgba(255,214,120,${0.13 * beam})`); bg.addColorStop(1, 'rgba(255,214,120,0)');
    ctx.fillStyle = bg; ctx.beginPath(); ctx.moveTo(-20, 0); ctx.lineTo(20, 0); ctx.lineTo(260, H * 1.2); ctx.lineTo(-260, H * 1.2); ctx.closePath(); ctx.fill(); ctx.restore(); }
  for (let i = 0; i < 50; i++) { const j = i + seed * 53, x0 = hash01(j, 3) * W, spd = 14 + 34 * hash01(j, 4);
    const y = H - ((hash01(j, 5) * H + t * spd) % H), x = x0 + 26 * Math.sin(t * 0.7 + j); const r = 1.5 + 3 * hash01(j, 6);
    ctx.fillStyle = `rgba(255,205,110,${0.10 + 0.2 * hash01(j, 8)})`; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill(); }
  ctx.restore();
  const v = ctx.createRadialGradient(W / 2, H * 0.45, 200, W / 2, H * 0.45, H * 0.8);
  v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,0.6)'); ctx.fillStyle = v; ctx.fillRect(0, 0, W, H);
}

// a code-drawn football: white ball, dark pentagons, rotating; used for the payoff overlay and the end card
function football(ctx, x, y, r, rot, alpha = 1, solid = 1) {
  if (alpha <= 0) return; ctx.save(); ctx.globalAlpha = alpha; ctx.translate(x, y);
  ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.fillStyle = `rgba(255,255,255,${solid})`; ctx.fill(); ctx.clip();
  const pent = (px, py, pr, a0) => { ctx.beginPath(); for (let k = 0; k < 5; k++) { const a = a0 + k * TAU / 5; ctx[k ? 'lineTo' : 'moveTo'](px + pr * Math.cos(a), py + pr * Math.sin(a)); } ctx.closePath(); ctx.fillStyle = C.ink; ctx.fill(); };
  pent(0, 0, r * 0.3, rot - Math.PI / 2);
  for (let k = 0; k < 5; k++) { const a = rot - Math.PI / 2 + k * TAU / 5 + TAU / 10; pent(Math.cos(a) * r * 0.86, Math.sin(a) * r * 0.86, r * 0.26, a + Math.PI);
    ctx.beginPath(); ctx.moveTo(Math.cos(a - TAU / 10) * r * 0.3 * 0.8, Math.sin(a - TAU / 10) * r * 0.3 * 0.8); ctx.lineTo(Math.cos(a) * r * 0.62, Math.sin(a) * r * 0.62);
    ctx.lineWidth = r * 0.03; ctx.strokeStyle = C.ink; ctx.stroke(); }
  ctx.restore(); ctx.save(); ctx.globalAlpha = alpha; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.lineWidth = 6; ctx.strokeStyle = C.ink; ctx.stroke();
  if (solid < 1) { ctx.restore(); return; } const sh = ctx.createRadialGradient(x - r * 0.35, y - r * 0.4, r * 0.1, x, y, r); sh.addColorStop(0, 'rgba(255,255,255,0.25)'); sh.addColorStop(1, 'rgba(0,0,0,0.35)');
  ctx.fillStyle = sh; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill(); ctx.restore();
}

// ---------------------------------------------------------------- HITS (sfx.mjs voices them; non-melodic only)
const DROPW = (t, l) => [B(t - 0.05), l, 'whoosh', { len: 0.35, from: 1800, to: 500 }];
const LAND = (t, l) => [B(t + 0.1), l + ' land', 'click'];
const DR = (t, l) => [DROPW(t, l), LAND(t, l)];
const HITS = [
  [B(0.02), 'hook', 'thud'], [B(TW(2)), 'bir', 'tick'],
  ...DR(CH[1].t0, 'wh_a'), ...DR(CH[2].t0, 'thoughts2'), [B(TW(8) + 0.05), 'AZ stamp', 'impact'],
  WH(S.B, 600, 2200), [B(S.B + 0.1), 'date', 'type', { n: 10, len: 0.9 }], ...DR(TW(12) - 0.05, 'infantino'), ...DR(TW(14) - 0.05, 'wh_c'),
  WH(S.C, 2200, 600), ...DR(TW(18) - 0.05, 'salhab'), ...DR(TW(21) - 0.05, 'plaque'),
  WH(S.D, 600, 2200), [B(S.D + 0.15), 'paper', 'whoosh', { len: 0.3, from: 900, to: 300 }], [B(TW(28)), '?', 'thud'],
  WH(S.E, 2200, 600), ...DR(TW(34) - 0.05, 'openday'), ...DR(TW(35) - 0.05, 'park'), ...DR(TW(37) - 0.05, 'globe'), [B(TW(38)), 'football', 'impact'],
  WH(S.F, 600, 2200), [B(TW(42)), 'BƏYƏN', 'click'], [B(TW(44)), 'İZLƏ', 'thud'], [B(TW(50) + 0.3), 'send line', 'tick'],
];
const PY = 790; // photo centre line (photos stay between y 250 and 1230, clear of the subtitle bar 1252-1442)

// ---------------------------------------------------------------- A: hook — 1 prize, 1 laureate; made by Azerbaijani artists
function sHook(ctx, t, IMG) {
  world(ctx, t, { zoom: Math.exp(0.03 * t) });
  const t1 = CH[1].t0, t2 = CH[2].t0, tS = TW(8) - 0.05;
  photo(ctx, IMG.wh_b, cx, 870, 600, 680, 1, t, 0, { crop: [795, 330, 330, 470], rot: -0.02, zoom0: 1.0, zoom1: 1.18, dur: 3, fy: 0.45 });
  dropPhoto(ctx, t, t1, IMG.wh_a, cx + 10, 880, 640, 680, { crop: [380, 600, 330, 430], rot: 0.03, zoom1: 1.14, dur: 2, fy: 0.5 });
  dropPhoto(ctx, t, t2, IMG.thoughts2, cx - 6, 860, 640, 720, { crop: [200, 150, 1520, 1800], rot: -0.025, zoom1: 1.12, dur: 2.4, fy: 0.3 });
  // frame 0: the hook card (number + subject named)
  const kH = (t < 0.22 ? lerp(1.03, 1, E.outBack(prog(t, 0, 0.22))) : 1) * out(t, tS - 0.12);
  if (kH > 0) { ctx.save(); shake(ctx, B(t), B(0.02), 10, 3, 0.2); ctx.translate(cx, TOP + 135); ctx.scale(kH, kH);
    rrect(ctx, -460, -130, 920, 280, 30); ctx.fillStyle = C.gold; ctx.fill(); outline(ctx, 8);
    text(ctx, `1${NB}MÜKAFAT · 1${NB}LAUREAT`, 0, -36, font(72, 800, D), C.ink, 'center');
    text(ctx, 'FIFA SÜLH KUBOKU', 0, 62, font(70, 800, D), C.ink, 'center');
    text(ctx, 'Sülh Mükafatı · 2025', 0, 120, font(34, 700, UI), C.rock, 'center'); ctx.restore(); }
  stamp(ctx, 'AZƏRBAYCANLI RƏSSAMLAR', cx, TOP + 120, 56, pop(t, tS), { bg: C.chalk, rot: -0.04 });
}

// ---------------------------------------------------------------- B: Dec 2025 — Infantino gives it to Donald Trump
function sGive(ctx, t, IMG) {
  const t0 = S.B, tI = TW(12) - 0.05, tD = TW(14) - 0.05, tV = TW(16);
  world(ctx, t, { zoom: Math.exp(0.03 * (t - t0)), seed: 1 });
  photo(ctx, IMG.draw, cx, PY, 900, 600, pop(t, t0 - 0.1), t, t0, { crop: [620, 60, 980, 960], rot: 0.02, zoom1: 1.15, dur: 2, fy: 0.4 });
  const kDate = pop(t, t0 + 0.05) * out(t, tI - 0.1);
  if (kDate > 0) stamp(ctx, '5 DEKABR 2025', cx, TOP + 120, 84, kDate, { bg: C.gold, rot: -0.04 });
  dropPhoto(ctx, t, tI, IMG.infantino, cx - 8, PY, 560, 700, { crop: [60, 110, 440, 560], rot: -0.03, zoom1: 1.1, dur: 2, fy: 0.3,
    name: 'CANNİ İNFANTİNO', sub: 'FIFA prezidenti', nameK: pop(t, tI + 0.12) * out(t, tD - 0.12) });
  dropPhoto(ctx, t, tD, IMG.wh_c, cx + 8, PY, 760, 720, { crop: [330, 60, 1500, 1200], rot: 0.025, zoom1: 1.12, dur: 2, fy: 0.3,
    name: 'DONALD TRAMP', sub: 'ilk və yeganə laureat', nameK: pop(t, tD + 0.15) });
}

// ---------------------------------------------------------------- C: the authors
function sAuthors(ctx, t, IMG) {
  const t0 = S.C, tS = TW(18) - 0.05, tA = TW(21) - 0.05;
  world(ctx, t, { zoom: Math.exp(0.03 * (t - t0)), seed: 2 });
  photo(ctx, IMG.thoughts4, cx, PY, 700, 820, pop(t, t0 - 0.1), t, t0, { crop: [100, 300, 1700, 2000], rot: -0.02, zoom1: 1.2, dur: 2, fy: 0.5, gray: 0.25 });
  const kM = pop(t, t0 + 0.05) * out(t, tS - 0.1);
  if (kM > 0) stamp(ctx, 'MÜƏLLİFLƏR', cx, TOP + 120, 84, kM, { bg: C.gold, rot: -0.04 });
  dropPhoto(ctx, t, tS, IMG.salhab, cx + 8, PY, 600, 740, { crop: [0, 0, 1051, 1200], rot: 0.025, zoom1: 1.1, dur: 2, fy: 0.25,
    name: 'SƏLHAB MƏMMƏDOV', sub: 'Xalq rəssamı', nameK: pop(t, tS + 0.12) * out(t, tA - 0.12) });
  dropPhoto(ctx, t, tA, IMG.thoughts5, cx - 6, PY - 20, 860, 680, { crop: [0, 80, 1046, 820], rot: -0.02, zoom0: 1.0, zoom1: 1.25, dur: 2.5, fx: 0.5, fy: 0.15,
    name: 'ƏLİ İBADULLAYEV', sub: 'Xalq rəssamı', nameK: pop(t, tA + 0.15) });
}

// ---------------------------------------------------------------- D: the news — FIFA may scrap it (claim, nothing decided)
function newspaper(ctx, t, x, y, k, kQ) {
  if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(-0.035); const q = Math.min(1, k); ctx.scale(q, q);
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 34; ctx.shadowOffsetY = 16;
  rrect(ctx, -400, -420, 800, 840, 8); ctx.fillStyle = C.paper; ctx.fill(); ctx.restore(); outline(ctx, 4);
  text(ctx, 'The New York Times', 0, -320, font(64, 700, 'Serif'), C.ink, 'center');
  ctx.fillStyle = C.ink; ctx.fillRect(-340, -290, 680, 5); ctx.fillRect(-340, -278, 680, 2);
  text(ctx, '28 NOYABR 2026', 0, -230, font(38, 700, UI), C.rock, 'center');
  text(ctx, 'FIFA Sülh Mükafatı', 0, -140, font(62, 800, D), C.ink, 'center');
  text(ctx, 'ləğv edilə bilər', 0, -70, font(62, 800, D), C.ink, 'center');
  for (let i = 0; i < 8; i++) { const w = 600 - 160 * hash01(i, 21); ctx.fillStyle = 'rgba(10,12,20,0.2)'; ctx.fillRect(-300, -10 + i * 46, w, 16); }
  if (kQ > 0) { ctx.save(); ctx.translate(40, 250); ctx.rotate(-0.1); const sc = lerp(2.2, 1, Math.min(1, kQ)); ctx.scale(sc, sc);
    ctx.globalAlpha = Math.min(1, kQ * 1.5); ctx.fillStyle = 'rgba(224,64,47,0.12)'; rrect(ctx, -280, -70, 560, 140, 20); ctx.fill(); ctx.strokeStyle = C.red; ctx.lineWidth = 12; ctx.stroke();
    text(ctx, 'QƏRAR YOXDUR', 0, 24, font(62, 800, D), C.red, 'center'); ctx.restore(); }
  ctx.restore();
}
function sNews(ctx, t, IMG) {
  const t0 = S.D, tL = TW(28) - 0.05;
  world(ctx, t, { zoom: Math.exp(0.03 * (t - t0)), seed: 3, beam: 0.6 });
  photo(ctx, IMG.wh_a, cx, PY, 900, 640, pop(t, t0 - 0.1), t, t0, { crop: [500, 300, 1300, 950], rot: 0.02, zoom1: 1.15, dur: 3, fy: 0.5, gray: 0.55 });
  const kN = sp(t, t0 + 0.12, SPRING.snappy);
  if (kN > 0) { ctx.save(); ctx.translate((1 - Math.min(1, kN)) * -W, 0); shake(ctx, B(t), B(tL), 8, 3, 0.2); const zN = Math.exp(0.035 * Math.max(0, t - t0)); ctx.translate(cx, 760); ctx.scale(zN, zN); ctx.rotate(0.01 * Math.sin((t - t0) * 2)); newspaper(ctx, t, 0, 0, 1, pop(t, tL)); ctx.restore(); }
}

// ---------------------------------------------------------------- E: payoff — the original stands at the UN in Geneva; its globe = a football
function sGeneva(ctx, t, IMG) {
  const t0 = S.E, tB = TW(34) - 0.05, tP = TW(35) - 0.05, tK = TW(37) - 0.05, tF = TW(38) - 0.05;
  world(ctx, t, { zoom: Math.exp(0.03 * (t - t0)), seed: 4 });
  photo(ctx, IMG.palais, cx, PY, 900, 760, pop(t, t0 - 0.1), t, t0, { crop: [300, 100, 1400, 1300], rot: -0.02, zoom1: 1.15, dur: 2, fy: 0.55,
    name: 'CENEVRƏ', sub: 'Millətlər Sarayı · BMT', nameK: pop(t, t0 + 0.25) * out(t, tB - 0.12) });
  dropPhoto(ctx, t, tB, IMG.thoughts_openday, cx + 8, PY, 640, 820, { crop: [0, 300, 1180, 1500], rot: 0.03, zoom1: 1.12, dur: 2, fy: 0.4 });
  dropPhoto(ctx, t, tP, IMG.thoughts1, cx - 6, PY, 600, 820, { crop: [1260, 120, 660, 900], rot: -0.025, zoom1: 1.12, dur: 2, fx: 0.5, fy: 0.5 });
  // globe close-up: fixed framing (no zoom) so the football overlay sits exactly on the globe
  const GW = 720, GH = 900, GC = [360, 120, 1200, 1500];
  const dg = drop(t, tK);
  if (dg.k) { ctx.save(); ctx.translate(0, dg.dy);
    photo(ctx, IMG.thoughts3b, cx, PY, GW, GH, 1, t, tK, { crop: GC, rot: dg.r * 0.5, zoom0: 1, zoom1: 1, dur: 1 });
    const sc = GW / GC[2], gx = cx + (960 - GC[0]) * sc - GW / 2, gy = PY + (690 - GC[1]) * sc - GH / 2, gr = 440 * sc;
    const q = E.outCubic(prog(t, tF, tF + 0.6));
    if (q > 0) { const pulse = 1 + 0.03 * Math.sin((t - tF) * 6);
      football(ctx, gx, gy, gr * pulse, (t - tF) * 1.6, q * 0.85, 0.35);
      ctx.save(); ctx.globalAlpha = q; ctx.beginPath(); ctx.arc(gx, gy, gr * pulse + 14, 0, TAU); ctx.lineWidth = 10; ctx.strokeStyle = C.gold; ctx.stroke(); ctx.restore(); }
    ctx.restore(); }
  const k17 = pop(t, tB + 0.2) * out(t, tK - 0.12);
  if (k17 > 0) stamp(ctx, '2017-Cİ İLDƏN', cx, TOP + 120, 84, k17, { bg: C.gold, rot: -0.04 });
  const kF = pop(t, tF + 0.15);
  if (kF > 0) { ctx.save(); shake(ctx, B(t), B(tF + 0.15), 8, 3, 0.2); stamp(ctx, 'KÜRƏ — FUTBOL TOPU', cx, TOP + 120, 64, kF, { bg: C.gold, rot: 0.03 }); ctx.restore(); }
}

// ---------------------------------------------------------------- F: end card
function sEnd(ctx, t, IMG) {
  const t0 = S.F;
  world(ctx, t, { zoom: Math.exp(0.02 * (t - t0)), seed: 7 });
  const kb = Math.min(1, pop(t, t0)); const by = 500 - 40 * Math.abs(Math.sin((t - t0) * 2.6)) * Math.exp(-(t - t0) * 0.4);
  ctx.save(); ctx.globalAlpha = 0.35 * kb; ctx.fillStyle = '#000'; ctx.beginPath(); ctx.ellipse(cx, 740, 190, 28, 0, 0, TAU); ctx.fill(); ctx.restore();
  football(ctx, cx, by + 40, 210 * kb, (t - t0) * 1.4, kb);
  text(ctx, '@bilirdinizmi_az', cx, 820, font(80, 800, D), C.chalk, 'center');
  const kB = pop(t, TW(42) - 0.05), kI = pop(t, TW(44) - 0.05);
  const pulse = (x) => 1 + 0.05 * Math.sin((t - x) * 5) * (t > x + 0.6);
  if (kB > 0) { ctx.save(); ctx.translate(cx - 215, 965); ctx.scale(kB * pulse(TW(42)), kB * pulse(TW(42))); ctx.rotate(-0.05);
    rrect(ctx, -195, -75, 390, 150, 40); ctx.fillStyle = C.chalk; ctx.fill(); outline(ctx, 6);
    ctx.save(); ctx.translate(-110, 4); ctx.beginPath(); ctx.moveTo(0, 30); ctx.bezierCurveTo(-60, -10, -40, -60, 0, -32); ctx.bezierCurveTo(40, -60, 60, -10, 0, 30);
    ctx.fillStyle = '#E8384F'; ctx.fill(); ctx.restore();
    text(ctx, 'BƏYƏN', 40, 24, font(64, 800, D), C.ink, 'center'); ctx.restore(); }
  if (kI > 0) { ctx.save(); ctx.translate(cx + 215, 965); ctx.scale(kI * pulse(TW(44) + 0.4), kI * pulse(TW(44) + 0.4)); ctx.rotate(0.05);
    rrect(ctx, -195, -75, 390, 150, 40); ctx.fillStyle = C.gold; ctx.fill(); outline(ctx, 6);
    ctx.save(); ctx.translate(-115, 4); ctx.lineWidth = 12; ctx.strokeStyle = C.ink; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(-26, 0); ctx.lineTo(26, 0); ctx.moveTo(0, -26); ctx.lineTo(0, 26); ctx.stroke(); ctx.restore();
    text(ctx, 'İZLƏ', 40, 24, font(64, 800, D), C.ink, 'center'); ctx.restore(); }
  const kS = pop(t, TW(46) - 0.05);
  if (kS > 0) { ctx.save(); ctx.translate(cx, 1140); ctx.scale(kS, kS);
    rrect(ctx, -420, -72, 840, 144, 34); ctx.fillStyle = C.paper; ctx.fill(); outline(ctx, 5);
    const wig = 0.18 * Math.sin((t - TW(46)) * 8) * (t > TW(50) + 0.3 ? Math.exp(-((t - TW(50) - 0.3) % 1.6) * 3) : 0);
    ctx.save(); ctx.translate(-335, 0); ctx.rotate(wig); envelope(ctx, 0, 0, 90); ctx.restore();
    text(ctx, 'Futbolsevər', 45, -10, font(52, 800, UI), C.ink, 'center'); text(ctx, 'dostuna göndər', 45, 50, font(52, 800, UI), C.ink, 'center'); ctx.restore(); }
}

M.film({
  fonts: [font(40, 800, D), font(40, 800, UI), font(40, 700, UI), font(40, 700, 'Serif')],
  images: { wh_a: 'assets/wh_a.jpg', wh_b: 'assets/wh_b.jpg', wh_c: 'assets/wh_c.jpg', draw: 'assets/draw.jpg', infantino: 'assets/infantino.jpg',
    salhab: 'assets/salhab.jpg', thoughts1: 'assets/thoughts1.jpg', thoughts2: 'assets/thoughts2.jpg', thoughts3b: 'assets/thoughts3b.jpg',
    thoughts4: 'assets/thoughts4.jpg', thoughts5: 'assets/thoughts5.jpg', thoughts_openday: 'assets/thoughts_openday.jpg', palais: 'assets/palais.jpg', },
  hits: HITS,
  draw(ctx, u, t, IMG) {
    const seq = [[0, sHook], [S.B, sGive], [S.C, sAuthors], [S.D, sNews], [S.E, sGeneva], [S.F, sEnd]];
    let j = 1; while (j < seq.length && t >= seq[j][0] + 0.2) j++;
    if (j >= seq.length) sEnd(ctx, t, IMG);
    else whip(ctx, t, seq[j][0], () => seq[j - 1][1](ctx, t, IMG), () => seq[j][1](ctx, t, IMG), 0.3);
    subtitles(ctx, t);
  },
  post(ctx, u, t) { for (let i = 0; i < 160; i++) { ctx.fillStyle = `rgba(240,230,210,${0.015 + 0.025 * hash01(i, 9)})`;
    ctx.fillRect(hash01(i, Math.floor(t * 30)) * W, hash01(i + 5, Math.floor(t * 30) + 1) * H, 2, 2); } },
});
