// "Frankie Valli has died at 92." — Whyverse 19:00 Baku Short, Tue 22 Dec 2026 (trend, sober tribute).
// Look: VINYL SLEEVE PHOTO STORY (warm record-shop black + cream, ONE vinyl-label red accent, Inter Display Bold + Inter SemiBold,
// persistent TURNTABLE HUD: spinning record + a tonearm that tracks a 1930s→2020s timeline with a rolling YEAR counter,
// sleeve-slide cuts (the new photo slides out of a record sleeve over the old one), film grain). Pure function of time.
import * as M from './lib/motion.js';
const { W, H, E, prog, lerp, spring, SPRING, font, text, clamp, TAU } = M;
const TIMING = __TIMING__;
const PHOTOS = __PHOTOS__;
const BEAT = __BEAT__;
const SHOTS = __SHOTS__;
const STATES_IN = __STATES__;
const YEARS = __YEARS__;
const C = { bg: '#14100D', bg2: '#2A1F18', ink: '#1A1410', acc: '#E2553A', accL: '#FF8A6B', cream: '#F4EBDD', grey: '#CFC3B3', white: '#FFFFFF' };
const D = 'Display', UI = 'UI';
const s = M.FORMAT.safe, cx = W / 2;
const sp = (t, t0, cfg = SPRING.snappy) => (t < t0 ? 0 : spring(t - t0, cfg));
const pop = (t, t0) => Math.min(1.06, sp(t, t0, SPRING.bouncy));
const T = (w, n = 0) => { const m = TIMING.lines.flatMap((l) => l.words).filter((x) => x.w === w); return m[n] ? m[n].t : 0; };
const LT = (id) => TIMING.lines.find((l) => l.id === id);
const END = TIMING.dur;
const B = (t) => (t - BEAT.offset) / BEAT.period;
const BAR_Y = 1390;
const EC = LT('l7').t0 - 0.3;
let IMGS = {}, BG = null; const BLUR = {};

// ---------------------------------------------------------------- TURNTABLE HUD: record spins, tonearm tracks the year on a 1930 → 2030 rail
const Y0 = 1930, Y1 = 2030;
function yearAt(t) { // eased roll between keyframes [time, year]
  let y = YEARS[0][1];
  for (let i = 1; i < YEARS.length; i++) { const [ta, ya] = YEARS[i - 1], [tb, yb] = YEARS[i]; if (t >= tb) { y = yb; continue; } if (t >= ta) y = ya; }
  for (let i = 1; i < YEARS.length; i++) { const [tb, yb] = YEARS[i], ya = YEARS[i - 1][1]; if (t >= tb && t < tb + 0.7) y = lerp(ya, yb, E.inOutCubic(prog(t, tb, tb + 0.7))); }
  return y;
}
function record(ctx, x, y, r, rot, label = true) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  ctx.fillStyle = '#0B0908'; ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.07)'; ctx.lineWidth = Math.max(1, r / 70);
  for (let k = 0.42; k < 0.97; k += 0.06) { ctx.beginPath(); ctx.arc(0, 0, r * k, 0, TAU); ctx.stroke(); }
  ctx.strokeStyle = 'rgba(255,255,255,0.22)'; ctx.lineWidth = r / 30; ctx.beginPath(); ctx.arc(0, 0, r * 0.8, -0.5, 0.1); ctx.stroke();
  if (label) { ctx.fillStyle = C.acc; ctx.beginPath(); ctx.arc(0, 0, r * 0.34, 0, TAU); ctx.fill();
    ctx.fillStyle = C.cream; ctx.fillRect(-r * 0.2, -r * 0.05, r * 0.4, r * 0.03); ctx.fillRect(-r * 0.14, r * 0.04, r * 0.28, r * 0.03); }
  ctx.fillStyle = '#0B0908'; ctx.beginPath(); ctx.arc(0, 0, r * 0.04, 0, TAU); ctx.fill();
  ctx.restore();
}
function hud(ctx, t) {
  if (t >= EC) return;
  ctx.save();
  ctx.fillStyle = 'rgba(20,16,13,0.82)'; M.rrect(ctx, 50, 110, W - 100, 210, 26); ctx.fill();
  ctx.strokeStyle = 'rgba(244,235,221,0.35)'; ctx.lineWidth = 2; ctx.stroke();
  record(ctx, 150, 215, 78, t * TAU * 0.55);
  text(ctx, 'FRANKIE VALLI  ·  1934–2026', 255, 172, font(30, 700, UI), C.cream, 'left', 2);
  const y = yearAt(t), X0 = 262, X1 = W - 260, rx = (yy) => lerp(X0, X1, (yy - Y0) / (Y1 - Y0));
  ctx.strokeStyle = 'rgba(244,235,221,0.35)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(X0, 250); ctx.lineTo(X1, 250); ctx.stroke();
  for (let d = 1930; d <= 2030; d += 10) { const x = rx(d); ctx.fillStyle = 'rgba(244,235,221,0.6)'; ctx.fillRect(x - 1.5, 240, 3, 20);
    if (d % 20 === 10 || d === 2030) {} else text(ctx, String(d).slice(2) === '30' && d === 1930 ? "'30" : "'" + String(d).slice(2), x, 294, font(22, 700, UI), 'rgba(244,235,221,0.7)', 'center'); }
  ctx.strokeStyle = C.acc; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(X0, 250); ctx.lineTo(rx(y), 250); ctx.stroke();
  const nx = rx(y); ctx.fillStyle = C.accL; ctx.beginPath(); ctx.arc(nx, 250, 13, 0, TAU); ctx.fill(); ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.stroke();
  text(ctx, String(Math.round(y)), W - 90, 270, font(76, 700, D), C.accL, 'right');
  ctx.restore();
}
// ---------------------------------------------------------------- photos: full-bleed, Ken Burns, SLEEVE SLIDE cuts
function shot(ctx, sh, t) {
  const im = IMGS[sh.k]; if (!im) return;
  const p = prog(t, sh.t0 - 0.3, sh.t1 + 0.3); const z = sh.z[0] * (sh.z[1] / sh.z[0]) ** p;
  if (sh.fit) { ctx.drawImage(BLUR[sh.k], 0, 0, W, H); const sc = Math.min((W - 40) / im.width, 1050 / im.height) * (z / sh.z[0]) ** 0.5, w = im.width * sc, h = im.height * sc;
    ctx.drawImage(im, cx - w / 2, (sh.fy2 || 0.4) * H - h / 2, w, h); }
  else M.cover(ctx, im, 0, 0, W, H, { fx: sh.fx + (sh.pan || 0) * p, fy: sh.fy, zoom: z });
  if (sh.bw) { ctx.save(); ctx.globalCompositeOperation = 'color'; ctx.fillStyle = '#8a7a66'; ctx.fillRect(0, 0, W, H); ctx.restore(); }
  if (sh.dark) { ctx.fillStyle = `rgba(20,16,13,${sh.dark})`; ctx.fillRect(0, 0, W, H); }
}
function grade(ctx) {
  const g = ctx.createLinearGradient(0, H - 900, 0, H); g.addColorStop(0, 'rgba(20,16,13,0)'); g.addColorStop(0.45, 'rgba(20,16,13,0.72)'); g.addColorStop(1, 'rgba(20,16,13,0.97)');
  ctx.fillStyle = g; ctx.fillRect(0, H - 900, W, 900);
  const g2 = ctx.createLinearGradient(0, 0, 0, 460); g2.addColorStop(0, 'rgba(20,16,13,0.85)'); g2.addColorStop(0.5, 'rgba(20,16,13,0.4)'); g2.addColorStop(1, 'rgba(20,16,13,0)');
  ctx.fillStyle = g2; ctx.fillRect(0, 0, W, 460);
}
function photos(ctx, t) {
  const i = SHOTS.findIndex((x) => t >= x.t0 && t < x.t1); if (i < 0) return false;
  const cur = SHOTS[i], prev = SHOTS[i - 1];
  const p = prev ? E.inOutCubic(prog(t, cur.t0, cur.t0 + 0.36)) : 1;
  ctx.fillStyle = C.bg; ctx.fillRect(0, 0, W, H);
  if (p < 1) { // SLEEVE SLIDE: old photo pushed left, new one slides in from the right with a record edge on its leading side
    const dir = i % 2 ? 1 : -1, off = W * (1 - p) * dir;
    ctx.save(); ctx.translate(off - W * dir, 0); ctx.globalAlpha = 1; shot(ctx, prev, t); ctx.restore();
    ctx.save(); ctx.translate(off, 0); shot(ctx, cur, t);
    ctx.fillStyle = C.cream; ctx.fillRect(dir > 0 ? -10 : W, 0, 10, H); ctx.restore();
    record(ctx, dir > 0 ? off - 10 : off + W + 10, 700, 340, t * 9, true);
  } else shot(ctx, cur, t);
  grade(ctx);
  const ph = PHOTOS[cur.k];
  if (ph && ph.credit && p > 0.95) text(ctx, 'Photo: ' + ph.credit, s.x + 14, 1530, font(23, 700, UI), 'rgba(236,228,216,0.85)', 'left');
  return true;
}
// ---------------------------------------------------------------- the card: big value + caption, or the tracklist (one text element at a time)
const STATES = STATES_IN.map((x) => ({ ...x, t: x.at === null ? -1 : x.at }));
const state = (t) => { let i = 0; STATES.forEach((x, j) => { if (t >= x.t) i = j; }); return i; };
function card(ctx, t) {
  if (t >= EC) return;
  const i = state(t), S = STATES[i];
  if (S.hide) return;
  const k = i === 0 ? 1 : E.outCubic(prog(t, S.t, S.t + 0.25));
  const top = S.y || 1000;
  if (S.list) { // tracklist: A-side, rows tick on with the spoken titles
    ctx.save(); ctx.globalAlpha = k; ctx.fillStyle = 'rgba(244,235,221,0.95)'; M.rrect(ctx, 110, top - 70, W - 220, 360, 18); ctx.fill();
    text(ctx, S.head, 150, top - 12, font(30, 700, UI), C.acc, 'left', 3);
    S.list.forEach(([lab, at], j) => { const q = E.outCubic(prog(t, at - 0.05, at + 0.2)); const yy = top + 62 + j * 82;
      ctx.globalAlpha = k * (0.25 + 0.75 * q);
      record(ctx, 175, yy - 16, 28, t * 6 * q, true);
      text(ctx, lab, 225, yy, font(54, 700, D), C.ink, 'left', -1); });
    ctx.restore(); return;
  }
  const f = M.fitSize(ctx, S.big || 'A', 700, D, W - 2 * s.x - 40, S.size || 200);
  const kk = i === 0 ? 1 + 0.05 * M.wobble(t, 2, 4) : 1;
  if (S.big) { ctx.save(); ctx.translate(cx, top + 60 + (1 - k) * 50); ctx.scale(kk, kk); ctx.globalAlpha = Math.min(1, k * 1.4); ctx.shadowColor = 'rgba(0,0,0,0.9)'; ctx.shadowBlur = 34;
    const val = S.roll ? String(Math.round(lerp(S.roll[0], S.roll[1], E.outCubic(prog(t, S.t, S.t + 0.9))))) : S.big;
    text(ctx, val, 0, 75 + (f - 200) * 0.3, font(f, 700, D), S.white ? C.white : C.accL, 'center', -2); ctx.restore(); }
  if (!S.cap) return;
  const ca = i === 0 ? 1 : clamp((t - S.t - 0.12) / 0.22);
  ctx.save(); ctx.globalAlpha = ca; const f2 = M.fitSize(ctx, S.cap, 800, UI, W - 2 * s.x - 60, 44, 0.03);
  ctx.font = font(f2, 800, UI); const cw = ctx.measureText(S.cap).width + 3 * S.cap.length + 44; ctx.fillStyle = 'rgba(20,16,13,0.74)'; M.rrect(ctx, cx - cw / 2, top + 222 - f2 * 0.36 - 34, cw, 68, 12); ctx.fill(); ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 8; text(ctx, S.cap, cx, top + 222, font(f2, 800, UI), C.white, 'center', 3); ctx.restore();
}
// ---------------------------------------------------------------- end card
function endCard(ctx, t) {
  ctx.drawImage(BG, 0, 0);
  const p = E.outCubic(prog(t, EC - 0.05, EC + 0.35)); ctx.save(); M.zoomAbout(ctx, 1.12 - 0.12 * p, cx, H / 2); ctx.globalAlpha = p;
  record(ctx, cx, 1880, 620, t * 1.2, true);
  text(ctx, 'FRANKIE VALLI  ·  1934–2026', cx, 330, font(40, 800, UI), C.accL, 'center', 3);
  text(ctx, 'WHYVERSE', cx, 520, font(150, 700, D), C.white, 'center');
  text(ctx, 'big questions, visual answers', cx, 600, font(40, 800, UI), C.grey, 'center');
  const btn = (lab, x, y, t0, bg, fg) => { const k = pop(t, t0); if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
    ctx.fillStyle = bg; M.rrect(ctx, -200, -70, 400, 140, 70); ctx.fill(); text(ctx, lab, 0, 26, font(70, 800, UI), fg, 'center'); ctx.restore(); };
  btn('LIKE', cx - 220, 790, T('Like'), C.cream, C.ink);
  btn('FOLLOW', cx + 220, 790, T('follow'), C.acc, C.white);
  const k = sp(t, T('more.') + 0.1);
  if (k > 0) { ctx.save(); ctx.globalAlpha = p * Math.min(1, k); ctx.translate(cx, 1010 + (1 - k) * 40);
    ctx.fillStyle = 'rgba(20,16,13,0.85)'; M.rrect(ctx, -470, -80, 940, 190, 20); ctx.fill(); ctx.strokeStyle = C.acc; ctx.lineWidth = 4; ctx.stroke();
    ctx.save(); ctx.translate(-390, 14); ctx.fillStyle = C.acc; ctx.fillRect(-40, -26, 80, 52); ctx.strokeStyle = C.cream; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(-40, -26); ctx.lineTo(0, 6); ctx.lineTo(40, -26); ctx.stroke(); ctx.restore();
    text(ctx, "__SEND1__", 50, -4, font(42, 800, UI), C.white, 'center');
    text(ctx, "__SEND2__", 50, 56, font(40, 800, UI), C.accL, 'center');
    ctx.restore(); }
  ctx.fillStyle = 'rgba(20,16,13,0.8)'; M.rrect(ctx, 120, 1515, W - 240, 50, 12); ctx.fill();
  text(ctx, 'Sources: CBS News · Parade/Billboard · Recording Academy', cx, 1549, font(25, 700, UI), 'rgba(236,228,216,0.92)', 'center');
  ctx.restore();
}
// ---------------------------------------------------------------- fixed subtitle bar (lower third), phrase chunks, never moves
const CHUNKS = (() => {
  const out = [];
  for (const L of TIMING.lines) {
    const sents = []; let cur = [];
    L.words.forEach((w) => { cur.push(w); if (w.br || (/[.!?:]$/.test(w.w) && w.w.length > 2) || (/,$/.test(w.w) && cur.length >= 3)) { sents.push(cur); cur = []; } }); if (cur.length) sents.push(cur);
    for (const S of sents) { const n = Math.ceil(S.length / 6), per = Math.ceil(S.length / n);
      for (let i = 0; i < S.length; i += per) out.push({ t0: Math.max(0, S[i].t - 0.08) * (out.length ? 1 : 0), words: S.slice(i, i + per) }); }
  }
  for (let i = out.length - 1; i > 0; i--) { const c = out[i], p = out[i - 1];
    const sameLine = TIMING.lines.some((l) => l.words.includes(c.words[0]) && l.words.includes(p.words[0]));
    if (c.words.length <= 2 && sameLine && !p.words[p.words.length - 1].br && p.words.length + c.words.length <= 6) { p.words = p.words.concat(c.words); out.splice(i, 1); } }
  out.forEach((c, i) => { const L = TIMING.lines.find((l) => l.words.includes(c.words[c.words.length - 1]));
    const next = out[i + 1]; c.t1 = next ? Math.min(next.t0, L.t1 + 0.7, L.id === 'l7' ? END : EC - 0.02) : Math.min(END, L.t1 + 0.9); });
  return out;
})();
function subtitles(ctx, t) {
  const c = CHUNKS.find((x) => t >= x.t0 && t < x.t1); if (!c) return;
  const gap = 16, maxW = s.w - 100; let fs = 58, widths, lines;
  for (; fs >= 40; fs -= 2) { ctx.font = font(fs, 800, UI);
    widths = c.words.map((w) => ctx.measureText(w.w).width);
    const total = widths.reduce((a, b) => a + b, 0) + gap * (c.words.length - 1);
    lines = [[0, c.words.length]]; let bd = total;
    if (total > maxW) { let best = 1; bd = 1e9; for (let k = 1; k < c.words.length; k++) { const a = widths.slice(0, k).reduce((p, q) => p + q, 0) + gap * (k - 1);
        const b = total - a - gap; const d = Math.max(a, b); if (d < bd) { bd = d; best = k; } } lines = [[0, best], [best, c.words.length]]; }
    if (bd <= maxW) break; }
  const lh = 72, h = lines.length * lh + 40;
  ctx.fillStyle = 'rgba(20,16,13,0.9)'; M.rrect(ctx, cx - 425, BAR_Y - h / 2, 850, h, 18); ctx.fill();
  ctx.fillStyle = C.acc; ctx.fillRect(cx - 425, BAR_Y - h / 2 + 14, 6, h - 28);
  lines.forEach(([a, b], li) => {
    const lw = widths.slice(a, b).reduce((p, q) => p + q, 0) + gap * (b - a - 1); let x = cx - lw / 2;
    const y = BAR_Y - h / 2 + 20 + lh * li + 52;
    for (let i = a; i < b; i++) { const w = c.words[i]; ctx.fillStyle = w.key ? C.accL : C.white; ctx.textAlign = 'left'; ctx.fillText(w.w, x, y); x += widths[i] + gap; }
  });
}
const CUT = (t) => [B(t), 'cut', 'whoosh', { len: 0.3, from: 1300, to: 450 }];
const TICK = (t) => [B(t), 'value', 'tick'];
const HITS = [
  [B(0.03), 'hook', 'thud'],
  ...SHOTS.slice(1).map((x) => CUT(x.t0)),
  ...STATES.slice(1).filter((x) => !x.hide && !SHOTS.some((sh) => Math.abs(sh.t0 - x.t) < 0.15)).map((x) => TICK(x.t)),
  ...STATES.filter((x) => x.list).flatMap((x) => x.list.map(([l, at]) => [B(at), 'trk', 'tick'])),
  [B(EC - 0.05), 'end', 'whoosh', { len: 0.3, from: 450, to: 1200 }], [B(T('Like')), 'LIKE', 'click'], [B(T('follow')), 'FOLLOW', 'pop'], [B(T('more.') + 0.1), 'send', 'click'],
];
const images = {}; for (const k of Object.keys(PHOTOS)) if (PHOTOS[k].src) images[k] = PHOTOS[k].src;
M.film({
  fonts: [font(40, 700, D), font(40, 800, UI)], samples: 5, images, hits: HITS,
  init(ctx, IMG) { IMGS = IMG;
    for (const sh of SHOTS) if (sh.fit && IMG[sh.k]) { const c = document.createElement('canvas'); c.width = W / 4; c.height = H / 4; const d = c.getContext('2d'); d.filter = 'blur(14px) brightness(0.5)';
      const im = IMG[sh.k], sc = Math.max(c.width / im.width, c.height / im.height) * 1.2; d.drawImage(im, c.width / 2 - (im.width * sc) / 2, c.height / 2 - (im.height * sc) / 2, im.width * sc, im.height * sc); BLUR[sh.k] = c; }
    BG = document.createElement('canvas'); BG.width = W; BG.height = H; const d = BG.getContext('2d');
    const g = d.createLinearGradient(0, 0, 0, H); g.addColorStop(0, C.bg); g.addColorStop(1, C.bg2); d.fillStyle = g; d.fillRect(0, 0, W, H);
    const r = d.createRadialGradient(cx, 640, 40, cx, 640, 900); r.addColorStop(0, 'rgba(226,85,58,0.16)'); r.addColorStop(1, 'rgba(226,85,58,0)'); d.fillStyle = r; d.fillRect(0, 0, W, H); },
  draw(ctx, u, t) {
    if (t < EC) {
      if (!photos(ctx, t)) ctx.drawImage(BG, 0, 0);
      hud(ctx, t); card(ctx, t);
    } else endCard(ctx, t);
    subtitles(ctx, t);
  },
  post(ctx, u, t) { // film grain (seeded, per frame)
    const f = Math.floor(t * 30); ctx.save(); ctx.globalAlpha = 0.06;
    for (let i = 0; i < 900; i++) { ctx.fillStyle = M.hash01(i, f) > 0.5 ? '#fff' : '#000'; ctx.fillRect(M.hash01(i, f + 7) * W, M.hash01(i, f + 13) * H, 3, 3); }
    ctx.restore();
  },
});
