// "Spain's election in seats: 176 to rule" — Whyverse 19:00 Baku DATA ANIMATION Short, Mon 30 Nov 2026. Pure function of time.
// Facts (2 sources each): Spain's general election Sun 29 Nov 2026, 350-seat Congress, majority 176 (Catalan News; Poliwave; Pollar).
// Near-final seats: PP 132 (Catalan News 99.67%, Pollar >99%; Poliwave 134 provisional) -> spoken "more than 130"; PSOE 116 and Vox 52
// (all three); Vox had 33 in 2023 (Catalan News; Poliwave "+19"; Pollar "up from 33"). PP + Vox 184-186 > 176. Feijóo needs a deal with
// Vox to govern (Pollar; SBS/Reuters via trend scout). Sánchez PM since June 2018 ("eight years in power", Pollar; Wikipedia).
// Look: SEAT MAP — near-black charcoal, saffron-gold accent, Lora serif numbers (election-night broadsheet), full-bleed photos with
// HORIZONTAL whips (yesterday: vertical, indigo/magenta HUD). A 350-dot hemicycle fills party by party over the photos.
import * as M from './lib/motion.js';
const { W, H, E, prog, lerp, spring, SPRING, font, text, hash01, clamp, TAU } = M;

const TIMING = __TIMING__;
const PHOTOS = __PHOTOS__;
const BEAT = __BEAT__;
const SHOTS = __SHOTS__;
const C = { bg: '#0F0F12', bg2: '#1B1A1F', ink: '#0F0F12', acc: '#FFB81C', accL: '#FFD166', grey: '#B9B6AE', white: '#FFFFFF',
  pp: '#3D8BFD', psoe: '#E5484D', vox: '#46B36A', oth: '#8C8A94', empty: 'rgba(255,255,255,0.16)' };
const D = 'Display', UI = 'UI';
const s = M.FORMAT.safe, cx = W / 2;
const sp = (t, t0, cfg = SPRING.snappy) => (t < t0 ? 0 : spring(t - t0, cfg));
const pop = (t, t0) => Math.min(1.08, sp(t, t0, SPRING.bouncy));
const T = (w, n = 0) => { const m = TIMING.lines.flatMap((l) => l.words).filter((x) => x.w === w); return m[n] ? m[n].t : 0; };
const LT = (id) => TIMING.lines.find((l) => l.id === id);
const END = TIMING.dur;
const B = (t) => (t - BEAT.offset) / BEAT.period;
const BAR_Y = 1390;
const fade = (t, a, b, f = 0.15) => clamp(Math.min((t - a) / f + 1, (b - t) / f + 1));
const EC = LT('l7').t0 - 0.25;           // end card
let IMGS = {}, BG = null;

// ---------------------------------------------------------------- key times
const tVote = T("Sunday's") - 0.05;
const tChart = T('176') - 0.35;            // hemicycle appears (empty seats + the 176 line)
const tPP = T('Party') - 0.1, tPP1 = T('130.') + 0.3;
const tVox = T('Vox') - 0.05, tVox33 = T('33'), tVox52 = T('52.') - 0.05;
const tTog = LT('l5').t0 - 0.1, tSoc = T('Socialists') - 0.1;
const tChartEnd = LT('l6').t0 - 0.12;
const tFull0 = LT('l5').t0 - 0.1, tFull1 = T("Sánchez's") - 0.1;   // full graphic moment (no photo)

// ---------------------------------------------------------------- photos: full-bleed, Ken Burns, horizontal whip
function shot(ctx, sh, t, dx = 0) {
  const im = IMGS[sh.k]; if (!im) return;
  const p = prog(t, sh.t0 - 0.3, sh.t1 + 0.4); const z = sh.z[0] * (sh.z[1] / sh.z[0]) ** p;
  ctx.save(); ctx.translate(dx, 0); ctx.beginPath(); ctx.rect(0, 0, W, H); ctx.clip();
  ctx.fillStyle = C.bg; ctx.fillRect(0, 0, W, H);
  M.cover(ctx, im, 0, sh.dy || 0, W, H, { fx: sh.fx, fy: sh.fy, zoom: z });
  const g = ctx.createLinearGradient(0, H - 900, 0, H); g.addColorStop(0, 'rgba(15,15,18,0)'); g.addColorStop(0.55, 'rgba(15,15,18,0.75)'); g.addColorStop(1, 'rgba(15,15,18,0.95)');
  ctx.fillStyle = g; ctx.fillRect(0, H - 900, W, 900);
  const g2 = ctx.createLinearGradient(0, 0, 0, 420); g2.addColorStop(0, 'rgba(15,15,18,0.8)'); g2.addColorStop(1, 'rgba(15,15,18,0)');
  ctx.fillStyle = g2; ctx.fillRect(0, 0, W, 420);
  ctx.restore();
}
function photos(ctx, t) {
  const i = SHOTS.findIndex((x) => t >= x.t0 && t < x.t1); if (i < 0) return false;
  const cur = SHOTS[i], prev = SHOTS[i - 1];
  const p = i === 0 || (prev && prev.t1 < cur.t0 - 0.01) ? 1 : E.outCubic(prog(t, cur.t0, cur.t0 + 0.3));
  if (prev && p < 1) shot(ctx, prev, t, -W * p);
  shot(ctx, cur, t, W * (1 - p));
  const cr = PHOTOS[cur.k] && PHOTOS[cur.k].credit;
  if (cr) text(ctx, 'Photo: ' + cr, s.x + 14, 1545, font(22, 700, UI), 'rgba(220,216,206,0.8)', 'left');
  if (cur.label) { const k = sp(t, cur.t0 + 0.15); if (k > 0) { ctx.save(); ctx.globalAlpha = Math.min(1, k);
    const x = s.x + 14, y = 330; ctx.textAlign = 'left';
    ctx.fillStyle = C.acc; ctx.fillRect(x, y - 52, 10, cur.sub ? 108 : 62);
    ctx.font = font(52, 700, D); ctx.lineJoin = 'round'; ctx.lineWidth = 8; ctx.strokeStyle = 'rgba(15,15,18,0.6)';
    ctx.strokeText(cur.label, x + 30 - (1 - k) * 40, y); ctx.fillStyle = C.white; ctx.fillText(cur.label, x + 30 - (1 - k) * 40, y);
    if (cur.sub) { ctx.font = font(32, 700, UI); ctx.strokeText(cur.sub, x + 30, y + 50); ctx.fillStyle = C.accL; ctx.fillText(cur.sub, x + 30, y + 50); }
    ctx.restore(); } }
  return true;
}
// ---------------------------------------------------------------- helpers
function big(ctx, str, x, y, size, col, k, { fam = D, wt = 700, align = 'center', max = s.w - 40, stroke = 'rgba(15,15,18,0.85)' } = {}) {
  if (k <= 0) return;
  ctx.save(); ctx.font = font(size, wt, fam); const mw = ctx.measureText(str).width; if (mw > max) size *= max / mw;
  ctx.translate(x, y); ctx.scale(k, k); ctx.font = font(size, wt, fam); ctx.textAlign = align;
  if (stroke) { ctx.lineJoin = 'round'; ctx.lineWidth = size * 0.1; ctx.strokeStyle = stroke; ctx.strokeText(str, 0, 0); }
  ctx.fillStyle = col; ctx.fillText(str, 0, 0); ctx.restore();
}
function tag(ctx, label, x, y, size, k, { bg = C.acc, fg = C.ink } = {}) {
  if (k <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.font = font(size, 800, UI);
  const w = ctx.measureText(label).width + size * 1.1, h = size * 1.7;
  ctx.fillStyle = bg; ctx.fillRect(-w / 2, -h / 2, w, h);
  ctx.fillStyle = fg; ctx.textAlign = 'center'; ctx.fillText(label, 0, size * 0.36); ctx.restore();
}
// ---------------------------------------------------------------- the hemicycle: 350 seats
const N = 350, ROWS = 9, R0 = 210, R1 = 440, HX = cx, HY = 1080;
const SEATS = (() => {
  const radii = Array.from({ length: ROWS }, (_, i) => lerp(R0, R1, i / (ROWS - 1)));
  const tot = radii.reduce((a, b) => a + b, 0); let counts = radii.map((r) => Math.round(N * r / tot));
  let diff = N - counts.reduce((a, b) => a + b, 0); counts[ROWS - 1] += diff;
  const out = [];
  radii.forEach((r, i) => { const n = counts[i]; for (let j = 0; j < n; j++) { const a = Math.PI - (j + 0.5) / n * Math.PI; out.push({ r, a, x: HX + Math.cos(a) * r, y: HY - Math.sin(a) * r }); } });
  out.sort((p, q) => q.a - p.a || p.r - q.r);  // left (angle PI) -> right (0)
  return out;
})();
// order left -> right: PSOE 116, others 50, PP 132, Vox 52
const PARTY = []; [['psoe', 116], ['oth', 50], ['pp', 132], ['vox', 52]].forEach(([k, n]) => { for (let i = 0; i < n; i++) PARTY.push(k); });
const IDX = { psoe: [], oth: [], pp: [], vox: [] }; PARTY.forEach((k, i) => IDX[k].push(i));
function fillTime(i) { // when seat i gets its colour (null = not yet in this film)
  const k = PARTY[i]; const j = IDX[k].indexOf(i), n = IDX[k].length;
  if (k === 'pp') { const q = n - 1 - j; return tPP + q / n * 1.0; }           // PP fills from the middle outwards to the left
  if (k === 'vox') { const q = n - 1 - j; return q < 33 ? tVox33 - 0.15 + q / 33 * 0.5 : tVox52 + (q - 33) / 19 * 0.45; } // 33 first, then +19
  if (k === 'psoe') return tSoc + j / n * 0.9;
  return tSoc + 0.5 + j / n * 0.4;
}
const FT = SEATS.map((_, i) => fillTime(i));
function hemicycle(ctx, t, a) {
  if (a <= 0) return;
  ctx.save(); ctx.globalAlpha = a;
  // dark plate so the dots read over any photo
  const g = ctx.createRadialGradient(HX, HY - 120, 80, HX, HY - 120, 640); g.addColorStop(0, 'rgba(15,15,18,0.86)'); g.addColorStop(0.8, 'rgba(15,15,18,0.7)'); g.addColorStop(1, 'rgba(15,15,18,0)');
  ctx.fillStyle = g; ctx.fillRect(0, HY - 760, W, 960);
  const appear = (i) => tChart + (SEATS[i].a < 0 ? 0 : (Math.PI - SEATS[i].a) / Math.PI) * 0.45;
  SEATS.forEach((p, i) => {
    const k = sp(t, appear(i), SPRING.snappy); if (k <= 0) return;
    const f = t >= FT[i] ? Math.min(1.25, sp(t, FT[i], SPRING.bouncy)) : 0;
    const r = 9.5 * Math.min(1, k) * (f > 0 ? Math.max(1, f) : 1);
    ctx.beginPath(); ctx.arc(p.x, p.y, r, 0, TAU);
    if (f > 0) { ctx.fillStyle = C[PARTY[i]]; ctx.fill(); }
    else { ctx.fillStyle = C.empty; ctx.fill(); }
  });
  // PP + Vox bracket once they pass the line
  const kb = prog(t, tTog + 0.4, tTog + 1.2);
  if (kb > 0) { const a0 = SEATS[IDX.pp[0]].a + 0.02; ctx.strokeStyle = C.acc; ctx.lineWidth = 8; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.arc(HX, HY, R1 + 34, -a0, -a0 + (a0 + 0.0) * E.outCubic(kb)); ctx.stroke(); }
  // the majority line at 176 (straight up)
  const km = sp(t, tChart + 0.35);
  if (km > 0) { ctx.save(); ctx.strokeStyle = C.acc; ctx.lineWidth = 6; ctx.setLineDash([16, 12]);
    ctx.beginPath(); ctx.moveTo(HX, HY - R0 + 30); ctx.lineTo(HX, HY - lerp(R0, R1 + 70, Math.min(1, km))); ctx.stroke(); ctx.restore();
    tag(ctx, '176 = MAJORITY', HX, HY - R1 - 110, 34, pop(t, tChart + 0.45)); }
  ctx.restore();
}
// the ONE running number under the arc (the only text element besides the hemicycle's 176 tag)
function counter(ctx, t, a) {
  if (a <= 0) return; ctx.save(); ctx.globalAlpha = a;
  let num = '350', lab = 'SEATS IN CONGRESS', col = C.white;
  if (t >= tPP) { const f = E.outCubic(prog(t, tPP, tPP + 1.0)); num = Math.round(132 * f) >= 130 ? '130+' : String(Math.round(132 * f)); lab = 'PEOPLE\'S PARTY (PP)'; col = C.pp; }
  if (t >= tVox33 - 0.15) { const n = t < tVox52 ? Math.round(33 * E.outCubic(prog(t, tVox33 - 0.15, tVox33 + 0.35))) : Math.round(lerp(33, 52, E.outCubic(prog(t, tVox52, tVox52 + 0.45))));
    num = t < tVox52 ? String(n) : (n === 33 ? '33' : '33 → ' + n); lab = t < tVox52 ? 'VOX · 2023' : 'VOX · 2026'; col = C.vox; if (t >= tVox52) num = String(n); }
  if (t >= tTog + 0.4) { num = 'PP + VOX'; lab = 'PAST THE 176 LINE'; col = C.acc; }
  if (t >= tSoc) { const f = E.outCubic(prog(t, tSoc, tSoc + 0.9)); num = String(Math.round(116 * f)); lab = 'SOCIALISTS (PSOE)'; col = C.psoe; }
  const k = 1 + 0.08 * M.wobble(t - [tPP, tVox33, tVox52, tTog + 0.4, tSoc].filter((x) => x <= t).pop(), 3, 7);
  big(ctx, num, cx, HY + 120, 120, col, k, { stroke: 'rgba(15,15,18,0.9)' });
  text(ctx, lab, cx, HY + 180, font(34, 800, UI), C.white, 'center', 3);
  ctx.restore();
}
// ---------------------------------------------------------------- decoration before the chart
function decor(ctx, t) {
  if (t < tVote) { // hook on frame 0: number + name
    big(ctx, '8 YEARS', cx, 1000, 250, C.acc, 1);
    tag(ctx, 'PEDRO SÁNCHEZ · IN POWER IN SPAIN', cx, 1110, 42, 1, { bg: C.white, fg: C.ink });
    return; }
  if (t < tChart - 0.1) { const a = fade(t, tVote, tChart - 0.12); ctx.save(); ctx.globalAlpha = a;
    const k = Math.min(1.1, sp(t, tVote, SPRING.bouncy)); ballot(ctx, t, k); ctx.restore(); return; }
}
function ballot(ctx, t, k) { // an envelope-style ballot card with the date: SPAIN VOTES · SUN 29 NOV
  ctx.save(); ctx.translate(cx, 1020 + (1 - Math.min(1, k)) * 80); ctx.rotate(-0.05 * (1 - prog(t, tVote, tVote + 0.6)));
  ctx.fillStyle = '#F4EFE4'; ctx.fillRect(-330, -120, 660, 230);
  ctx.fillStyle = C.acc; ctx.fillRect(-330, -120, 660, 18);
  text(ctx, 'GENERAL ELECTION', 0, -40, font(36, 800, UI), C.ink, 'center', 6);
  text(ctx, 'Sunday 29 November', 0, 40, font(64, 700, D), C.ink, 'center');
  text(ctx, '350 SEATS AT STAKE', 0, 92, font(28, 800, UI), '#6A665C', 'center', 4);
  ctx.restore();
}
// ---------------------------------------------------------------- full-graphic moment: "together they pass the line"
function fullBg(ctx, t) {
  ctx.drawImage(BG, 0, 0);
}
// ---------------------------------------------------------------- after the chart: deal needed
function deal(ctx, t) {
  const t0 = LT('l6').t0;
  if (t < t0 - 0.1 || t >= EC) return;
  const k = pop(t, T('needs', 1) - 0.05);
  tag(ctx, 'DEAL NEEDED TO GOVERN', cx, 1080, 48, k);
}
// ---------------------------------------------------------------- top tag
function hud(ctx, t) {
  tag(ctx, 'SPAIN · ELECTION 2026', s.x + 200, 175, 30, 1, { bg: 'rgba(15,15,18,0.85)', fg: C.white });
}
// ---------------------------------------------------------------- end card
function endCard(ctx, t) {
  ctx.drawImage(BG, 0, 0);
  // drifting seat dots
  for (let i = 0; i < 26; i++) { const f = t - EC; const y = 220 + hash01(i, 31) * 1500, v = 40 + hash01(i, 32) * 80;
    const x = ((f * v + hash01(i, 33) * W * 1.4) % (W + 200)) - 100; ctx.beginPath(); ctx.arc(x, y + Math.sin(f * 2 + i) * 18, 10, 0, TAU);
    ctx.fillStyle = [C.pp, C.vox, C.psoe, C.oth][i % 4] + '55'; ctx.fill(); }
  const p = E.inOutCubic(prog(t, EC - 0.05, EC + 0.3)); ctx.save(); ctx.translate(-(1 - p) * W * 0.4, 0); ctx.globalAlpha = p;
  big(ctx, 'WHYVERSE', cx, 560, 150, C.white, 1, { stroke: null });
  text(ctx, 'big questions, visual answers', cx, 640, font(40, 700, UI), C.grey, 'center');
  const btn = (lab, x, y, t0, bg, fg) => { const k = pop(t, t0); if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
    ctx.fillStyle = bg; M.rrect(ctx, -200, -70, 400, 140, 70); ctx.fill(); text(ctx, lab, 0, 26, font(70, 800, UI), fg, 'center'); ctx.restore(); };
  btn('LIKE', cx - 220, 820, T('Like'), C.white, C.ink);
  btn('FOLLOW', cx + 220, 820, T('follow'), C.acc, C.ink);
  const k = sp(t, T('more.') + 0.1);
  if (k > 0) { ctx.save(); ctx.globalAlpha = p * Math.min(1, k); ctx.translate(cx, 1030 + (1 - k) * 40);
    ctx.fillStyle = 'rgba(255,255,255,0.06)'; M.rrect(ctx, -470, -80, 940, 190, 20); ctx.fill(); ctx.strokeStyle = C.acc; ctx.lineWidth = 4; ctx.stroke();
    ctx.save(); ctx.translate(-380, 14); ctx.fillStyle = C.acc; ctx.fillRect(-40, -26, 80, 52); ctx.strokeStyle = C.bg; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(-40, -26); ctx.lineTo(0, 6); ctx.lineTo(40, -26); ctx.stroke(); ctx.restore();
    text(ctx, 'Send this to the friend', 50, -4, font(46, 800, UI), C.white, 'center');
    text(ctx, 'who lives in Spain', 50, 56, font(46, 800, UI), C.accL, 'center');
    ctx.restore(); }
  ctx.restore();
}
// ---------------------------------------------------------------- fixed subtitle bar (lower third), phrase chunks, never moves
const CHUNKS = (() => {
  const out = [];
  for (const L of TIMING.lines) {
    const sents = []; let cur = [];
    L.words.forEach((w) => { cur.push(w); if (/[.!?:]$/.test(w.w) || (/,$/.test(w.w) && cur.length >= 3)) { sents.push(cur); cur = []; } }); if (cur.length) sents.push(cur);
    for (const S of sents) { const n = Math.ceil(S.length / 6), per = Math.ceil(S.length / n);
      for (let i = 0; i < S.length; i += per) out.push({ t0: Math.max(0, S[i].t - 0.08) * (out.length ? 1 : 0), words: S.slice(i, i + per) }); }
  }
  for (let i = out.length - 1; i > 0; i--) { const c = out[i], p = out[i - 1];
    const sameLine = TIMING.lines.some((l) => l.words.includes(c.words[0]) && l.words.includes(p.words[0]));
    if (c.words.length === 1 && sameLine && p.words.length <= 5) { p.words = p.words.concat(c.words); out.splice(i, 1); } }
  out.forEach((c, i) => { const L = TIMING.lines.find((l) => l.words.includes(c.words[c.words.length - 1]));
    const next = out[i + 1]; c.t1 = next ? Math.min(next.t0, L.t1 + 0.7) : Math.min(END, L.t1 + 0.9); });
  return out;
})();
function subtitles(ctx, t) {
  const c = CHUNKS.find((x) => t >= x.t0 && t < x.t1); if (!c) return;
  const fs = 58; ctx.font = font(fs, 800, UI); const gap = 16, maxW = s.w - 80;
  const widths = c.words.map((w) => ctx.measureText(w.w).width);
  const total = widths.reduce((a, b) => a + b, 0) + gap * (c.words.length - 1);
  let lines = [[0, c.words.length]];
  if (total > maxW) { let best = 1, bd = 1e9; for (let k = 1; k < c.words.length; k++) { const a = widths.slice(0, k).reduce((p, q) => p + q, 0) + gap * (k - 1);
      const b = total - a - gap; const d = Math.max(a, b); if (d < bd) { bd = d; best = k; } } lines = [[0, best], [best, c.words.length]]; }
  const lh = 72, h = lines.length * lh + 40;
  ctx.fillStyle = 'rgba(10,10,12,0.9)'; ctx.fillRect(s.x + 10, BAR_Y - h / 2, s.w - 20, h);
  ctx.fillStyle = C.acc; ctx.fillRect(s.x + 10, BAR_Y - h / 2, 10, h);
  lines.forEach(([a, b], li) => {
    const lw = widths.slice(a, b).reduce((p, q) => p + q, 0) + gap * (b - a - 1); let x = cx - lw / 2;
    const y = BAR_Y - h / 2 + 20 + lh * li + 52;
    for (let i = a; i < b; i++) { const w = c.words[i]; ctx.fillStyle = w.key ? C.accL : C.white; ctx.textAlign = 'left'; ctx.fillText(w.w, x, y); x += widths[i] + gap; }
  });
}
const CUT = (t) => [B(t), 'cut', 'whoosh', { len: 0.22, from: 900, to: 2400 }];
const HITS = [
  [B(0.03), 'hook', 'thud'],
  ...SHOTS.slice(1).map((x) => CUT(x.t0)),
  [B(tVote), 'ballot', 'pop'], [B(tChart), 'seats', 'tick'], [B(tChart + 0.45), '176', 'bell'],
  [B(tPP), 'PP fill', 'tick'], [B(tVox33 - 0.15), 'vox33', 'tick'], [B(tVox52), 'vox52', 'pop'],
  [B(tTog + 0.4), 'past line', 'bell'], [B(tSoc), 'psoe', 'tick'], [B(T('needs', 1) - 0.05), 'deal', 'thud'],
  [B(EC - 0.05), 'end', 'whoosh', { len: 0.3, from: 600, to: 1800 }], [B(T('Like')), 'LIKE', 'click'], [B(T('follow')), 'FOLLOW', 'pop'], [B(T('more.') + 0.1), 'send', 'click'],
];
const images = {}; for (const k of Object.keys(PHOTOS)) images[k] = PHOTOS[k].src;
M.film({
  fonts: [font(40, 700, D), font(40, 800, UI), font(40, 700, UI)], samples: 5, images, hits: HITS,
  init(ctx, IMG) { IMGS = IMG;
    BG = document.createElement('canvas'); BG.width = W; BG.height = H; const d = BG.getContext('2d');
    const g = d.createLinearGradient(0, 0, 0, H); g.addColorStop(0, C.bg); g.addColorStop(1, C.bg2); d.fillStyle = g; d.fillRect(0, 0, W, H);
    d.fillStyle = 'rgba(255,184,28,0.05)'; for (let y = 40; y < H; y += 48) for (let x = 40; x < W; x += 48) { d.beginPath(); d.arc(x, y, 2, 0, TAU); d.fill(); } },
  draw(ctx, u, t) {
    if (t < EC) {
      const inFull = t >= tFull0 && t < tFull1;
      if (inFull) fullBg(ctx, t); else if (!photos(ctx, t)) fullBg(ctx, t);
      decor(ctx, t);
      const ca = t < tChart ? 0 : fade(t, tChart, tChartEnd, 0.2);
      hemicycle(ctx, t, ca); counter(ctx, t, t < tChart + 0.2 ? 0 : ca);
      deal(ctx, t); hud(ctx, t);
    } else endCard(ctx, t);
    subtitles(ctx, t);
  },
});
