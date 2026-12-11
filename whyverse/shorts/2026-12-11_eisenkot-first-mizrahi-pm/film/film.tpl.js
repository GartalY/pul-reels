// "Netanyahu out: Gadi Eisenkot is Israel's first Mizrahi prime minister" — Whyverse 19:00 Baku Short, Fri 11 Dec 2026 (GUESS THE ANSWER day). Pure function of time.
// Facts (2+ sources each): Knesset approved Eisenkot's government 58-50 on 10 Dec 2026 (Al Jazeera, Times of Israel, Jerusalem Post); 15th PM (ToI, JPost);
// Netanyahu ~19 years in total, longest-serving (Al Jazeera "19 years", ToI "nearly two decades"); parents Moroccan immigrants, grew up in Tiberias + Eilat (CNN, ToI);
// IDF chief of staff 2015-2019 (CNN, scout); first Mizrahi PM (ToI, CNN, CBS, +972). Strictly neutral: no verdict on either man.
// Look: KNESSET TALLY — slate-navy + ONE sand-gold accent; persistent 120-seat dot tally at the top that fills 58 / 50 when the vote is spoken;
// SHUTTER cuts (a gold line drops top-to-bottom, the new photo above it); a 3-2-1 guess countdown ring.
import * as M from './lib/motion.js';
const { W, H, E, prog, lerp, spring, SPRING, font, text, clamp, TAU } = M;

const TIMING = __TIMING__;
const PHOTOS = __PHOTOS__;
const BEAT = __BEAT__;
const SHOTS = __SHOTS__;
const STATES_IN = __STATES__;
const C = { bg: '#0B1222', bg2: '#17233D', ink: '#0B1222', acc: '#E9B949', accL: '#F5D27A', grey: '#B4BED0', white: '#FFFFFF' };
const D = 'Display', UI = 'UI';
const s = M.FORMAT.safe, cx = W / 2;
const sp = (t, t0, cfg = SPRING.snappy) => (t < t0 ? 0 : spring(t - t0, cfg));
const pop = (t, t0) => Math.min(1.06, sp(t, t0, SPRING.bouncy));
const T = (w, n = 0) => { const m = TIMING.lines.flatMap((l) => l.words).filter((x) => x.w === w); return m[n] ? m[n].t : 0; };
const LT = (id) => TIMING.lines.find((l) => l.id === id);
const END = TIMING.dur;
const B = (t) => (t - BEAT.offset) / BEAT.period;
const BAR_Y = 1390;
const EC = LT('l6').t0 - 0.25;
const CD0 = T('why?') + 0.45, CD1 = LT('l4').t0 - 0.05, REVEAL = T('Mizrahi');
let IMGS = {}, BG = null; const BLUR = {};

// ---------------------------------------------------------------- persistent HUD: the Knesset, 120 seats as dots; 58 FOR fill gold, 50 AGAINST fill white
const V58 = T('58'), V50 = T('50');
function tally(ctx, t) {
  if (t >= EC) return;
  const cols = 30, rows = 4, gx = 29, gy = 29, x0 = cx - ((cols - 1) * gx) / 2, y0 = 150;
  const nF = Math.round(58 * E.outCubic(clamp((t - V58 + 0.05) / 0.75))), nA = Math.round(50 * E.outCubic(clamp((t - V50 + 0.05) / 0.6)));
  ctx.save();
  for (let i = 0; i < 120; i++) {
    const c = Math.floor(i / rows), r = i % rows, x = x0 + c * gx, y = y0 + r * gy;
    let col = 'rgba(255,255,255,0.22)', rad = 8.5;
    if (i < nF) { col = C.acc; rad = 10; } else if (i >= 120 - nA) { col = '#E8ECF4'; rad = 9.5; }
    if (i < 58 && i === nF - 1 && t < V58 + 0.8) rad = 12.5;
    ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y, rad, 0, TAU); ctx.fill();
  }
  text(ctx, 'KNESSET  ·  120 SEATS', x0 - 9, y0 - 34, font(28, 800, UI), 'rgba(232,236,244,0.85)', 'left', 3);
  if (t >= V58 - 0.05) text(ctx, 'FOR ' + nF, x0 - 9, y0 + rows * gy + 30, font(32, 800, UI), C.accL, 'left', 2);
  if (t >= V50 - 0.05) text(ctx, nA + ' AGAINST', x0 + (cols - 1) * gx + 9, y0 + rows * gy + 30, font(32, 800, UI), '#FFFFFF', 'right', 2);
  ctx.restore();
}
// ---------------------------------------------------------------- photos: full-bleed, Ken Burns, CHALK-LINE cuts
function shot(ctx, sh, t) {
  const im = IMGS[sh.k]; if (!im) return;
  const p = prog(t, sh.t0 - 0.3, sh.t1 + 0.3); const z = sh.z[0] * (sh.z[1] / sh.z[0]) ** p;
  if (sh.fit) { ctx.drawImage(BLUR[sh.k], 0, 0, W, H); const sc = Math.min((W - 40) / im.width, 1200 / im.height) * (z / sh.z[0]) ** 0.5, w = im.width * sc, h = im.height * sc;
    ctx.drawImage(im, cx - w / 2, (sh.fy || 0.42) * H - h / 2, w, h); }
  else M.cover(ctx, im, 0, 0, W, H, { fx: sh.fx + (sh.pan || 0) * p, fy: sh.fy, zoom: z });
  if (sh.dark) { ctx.fillStyle = `rgba(11,18,34,${sh.dark})`; ctx.fillRect(0, 0, W, H); }
}
function grade(ctx) {
  const g = ctx.createLinearGradient(0, H - 860, 0, H); g.addColorStop(0, 'rgba(11,18,34,0)'); g.addColorStop(0.5, 'rgba(11,18,34,0.72)'); g.addColorStop(1, 'rgba(11,18,34,0.96)');
  ctx.fillStyle = g; ctx.fillRect(0, H - 860, W, 860);
  const g4 = ctx.createLinearGradient(0, 800, 0, 1180); g4.addColorStop(0, 'rgba(11,18,34,0)'); g4.addColorStop(0.4, 'rgba(11,18,34,0.42)'); g4.addColorStop(0.8, 'rgba(11,18,34,0.42)'); g4.addColorStop(1, 'rgba(11,18,34,0)'); ctx.fillStyle = g4; ctx.fillRect(0, 800, W, 380);
  const g2 = ctx.createLinearGradient(0, 0, 0, 420); g2.addColorStop(0, 'rgba(11,18,34,0.85)'); g2.addColorStop(0.5, 'rgba(11,18,34,0.5)'); g2.addColorStop(1, 'rgba(11,18,34,0)');
  ctx.fillStyle = g2; ctx.fillRect(0, 0, W, 420);
}
function photos(ctx, t) {
  const i = SHOTS.findIndex((x) => t >= x.t0 && t < x.t1); if (i < 0) return false;
  const cur = SHOTS[i], prev = SHOTS[i - 1];
  const p = prev ? E.inOutCubic(prog(t, cur.t0, cur.t0 + 0.32)) : 1;
  ctx.fillStyle = C.bg; ctx.fillRect(0, 0, W, H);
  if (p < 1) { // SHUTTER: a gold line drops from the top; the new photo is above it
    const y = lerp(-20, H + 20, p);
    shot(ctx, prev, t);
    ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, y); ctx.clip(); shot(ctx, cur, t); ctx.restore();
    ctx.fillStyle = C.acc; ctx.fillRect(0, y - 9, W, 18);
  } else shot(ctx, cur, t);
  grade(ctx);
  { const d = t - REVEAL; if (d >= 0 && d < 0.4) { ctx.fillStyle = `rgba(233,185,73,${0.3 * (1 - d / 0.4)})`; ctx.fillRect(0, 0, W, H); } } // soft gold pulse on the reveal
  const ph = PHOTOS[cur.k];
  if (ph.name) text(ctx, ph.name, s.x + 14, 1515, font(34, 800, UI), C.accL, 'left', 2);
  text(ctx, 'Photo: ' + ph.credit, s.x + 14, 1556, font(24, 700, UI), 'rgba(232,236,244,0.85)', 'left');
  return true;
}
// ---------------------------------------------------------------- the card: big value + caption (one text element at a time)
const STATES = STATES_IN.map((x) => ({ ...x, t: x.at === null ? -1 : x.at }));
const state = (t) => { let i = 0; STATES.forEach((x, j) => { if (t >= x.t) i = j; }); return i; };
function card(ctx, t) {
  if (t >= EC) return;
  const i = state(t), S = STATES[i];
  if (S.hide) return;
  const k = i === 0 ? 1 : E.outCubic(prog(t, S.t, S.t + 0.25));
  const top = S.countdown ? 900 : 880;
  let big = S.big;
  if (S.countdown) {
    const span = (CD1 - CD0) / 3, n = clamp(Math.floor((t - CD0) / span), 0, 2), q = (t - CD0 - n * span) / span, k2 = pop(t, CD0 + n * span);
    ctx.save(); ctx.translate(cx, top + 70);
    ctx.strokeStyle = 'rgba(255,255,255,0.18)'; ctx.lineWidth = 16; ctx.beginPath(); ctx.arc(0, 0, 175, 0, TAU); ctx.stroke();
    ctx.strokeStyle = C.acc; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(0, 0, 175, -Math.PI / 2, -Math.PI / 2 + TAU * (1 - clamp(q))); ctx.stroke();
    ctx.scale(k2, k2); ctx.shadowColor = 'rgba(0,0,0,0.8)'; ctx.shadowBlur = 30; text(ctx, '' + (3 - n), 0, 88, font(250, 700, D), C.white, 'center'); ctx.restore();
    big = null;
  }
  if (S.count) { const g = E.outCubic(clamp((t - S.t - 0.1) / 0.9)); big = '' + Math.round(S.count * g); }
  if (big !== null) {
  const f = M.fitSize(ctx, S.big, 700, D, W - 2 * s.x - 40, S.size || 200);
  ctx.save(); ctx.translate(cx, top + 60 + (1 - k) * 50); ctx.globalAlpha = Math.min(1, k * 1.4); ctx.shadowColor = 'rgba(0,0,0,0.9)'; ctx.shadowBlur = 34;
  text(ctx, big, 0, 75 + (f - 200) * 0.3, font(f, 700, D), S.white ? C.white : C.accL, 'center'); ctx.restore();
  }
  if (!S.cap) return;
  const ca = i === 0 ? 1 : clamp((t - S.t - 0.12) / 0.22);
  ctx.save(); ctx.globalAlpha = ca; const f2 = M.fitSize(ctx, S.cap, 800, UI, W - 2 * s.x - 60, 46, 0.03);
  ctx.font = font(f2, 800, UI); const cw = ctx.measureText(S.cap).width + 3 * S.cap.length + 44; ctx.fillStyle = 'rgba(8,13,26,0.66)'; M.rrect(ctx, cx - cw / 2, (S.countdown ? 60 : 0) + top + 222 - f2 * 0.36 - 34, cw, 68, 12); ctx.fill(); ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 8; text(ctx, S.cap, cx, (S.countdown ? 60 : 0) + top + 222, font(f2, 800, UI), C.white, 'center', 3); ctx.restore();
}
// ---------------------------------------------------------------- end card
function endCard(ctx, t) {
  ctx.drawImage(BG, 0, 0);
  const p = E.outCubic(prog(t, EC - 0.05, EC + 0.35)); ctx.save(); M.zoomAbout(ctx, 1.15 - 0.15 * p, cx, H / 2); ctx.globalAlpha = p;
  text(ctx, 'GADI EISENKOT  ·  ISRAEL\u2019S 15TH PRIME MINISTER', cx, 330, font(38, 800, UI), C.accL, 'center', 3);
  text(ctx, 'WHYVERSE', cx, 520, font(150, 700, D), C.white, 'center');
  text(ctx, 'big questions, visual answers', cx, 600, font(40, 800, UI), C.grey, 'center');
  const btn = (lab, x, y, t0, bg, fg) => { const k = pop(t, t0); if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
    ctx.fillStyle = bg; M.rrect(ctx, -200, -70, 400, 140, 70); ctx.fill(); text(ctx, lab, 0, 26, font(70, 800, UI), fg, 'center'); ctx.restore(); };
  btn('LIKE', cx - 220, 790, T('Like'), C.white, C.ink);
  btn('FOLLOW', cx + 220, 790, T('follow'), C.acc, C.ink);
  const k = sp(t, T('more.') + 0.1);
  if (k > 0) { ctx.save(); ctx.globalAlpha = p * Math.min(1, k); ctx.translate(cx, 1010 + (1 - k) * 40);
    ctx.fillStyle = 'rgba(255,255,255,0.06)'; M.rrect(ctx, -470, -80, 940, 190, 20); ctx.fill(); ctx.strokeStyle = C.acc; ctx.lineWidth = 4; ctx.stroke();
    ctx.save(); ctx.translate(-390, 14); ctx.fillStyle = C.acc; ctx.fillRect(-40, -26, 80, 52); ctx.strokeStyle = C.bg; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(-40, -26); ctx.lineTo(0, 6); ctx.lineTo(40, -26); ctx.stroke(); ctx.restore();
    text(ctx, 'Send this to the friend who', 50, -4, font(44, 800, UI), C.white, 'center');
    text(ctx, 'follows world politics', 50, 56, font(44, 800, UI), C.accL, 'center');
    ctx.restore(); }
  text(ctx, 'Sources: Al Jazeera · Times of Israel · Jerusalem Post · CNN · 10 Dec 2026', cx, 1545, font(25, 700, UI), 'rgba(180,190,208,0.9)', 'center');
  ctx.restore();
}
// ---------------------------------------------------------------- fixed subtitle bar (lower third), phrase chunks, never moves
const CHUNKS = (() => {
  const out = [];
  for (const L of TIMING.lines) {
    const sents = []; let cur = [];
    L.words.forEach((w) => { cur.push(w); if (w.br || /[.!?:]$/.test(w.w) || (/,$/.test(w.w) && cur.length >= 3)) { sents.push(cur); cur = []; } }); if (cur.length) sents.push(cur);
    for (const S of sents) { const n = Math.ceil(S.length / 6), per = Math.ceil(S.length / n);
      for (let i = 0; i < S.length; i += per) out.push({ t0: Math.max(0, S[i].t - 0.08) * (out.length ? 1 : 0), words: S.slice(i, i + per) }); }
  }
  for (let i = out.length - 1; i > 0; i--) { const c = out[i], p = out[i - 1];
    const sameLine = TIMING.lines.some((l) => l.words.includes(c.words[0]) && l.words.includes(p.words[0]));
    if (c.words.length <= 2 && sameLine && p.words.length + c.words.length <= 6) { p.words = p.words.concat(c.words); out.splice(i, 1); } }
  out.forEach((c, i) => { const L = TIMING.lines.find((l) => l.words.includes(c.words[c.words.length - 1]));
    const next = out[i + 1]; c.t1 = next ? Math.min(next.t0, L.t1 + 0.7) : Math.min(END, L.t1 + 0.9); });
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
  ctx.fillStyle = 'rgba(8,13,26,0.9)'; M.rrect(ctx, cx - 425, BAR_Y - h / 2, 850, h, 18); ctx.fill();
  lines.forEach(([a, b], li) => {
    const lw = widths.slice(a, b).reduce((p, q) => p + q, 0) + gap * (b - a - 1); let x = cx - lw / 2;
    const y = BAR_Y - h / 2 + 20 + lh * li + 52;
    for (let i = a; i < b; i++) { const w = c.words[i]; ctx.fillStyle = w.key ? C.accL : C.white; ctx.textAlign = 'left'; ctx.fillText(w.w, x, y); x += widths[i] + gap; }
  });
}
const CUT = (t) => [B(t), 'cut', 'whoosh', { len: 0.25, from: 500, to: 1300 }];
const TICK = (t) => [B(t), 'value', 'tick'];
const HITS = [
  [B(0.03), 'hook', 'thud'],
  ...SHOTS.slice(1).filter((x, i) => Math.abs(SHOTS[i].t1 - x.t0) < 0.01).map((x) => CUT(x.t0)),
  ...STATES.slice(1).filter((x) => !x.hide && !SHOTS.some((sh) => Math.abs(sh.t0 - x.t) < 0.15)).map((x) => TICK(x.t)),
  [B(V58), 'vote', 'tick'], [B(V50), 'vote2', 'tick'], ...[0, 1, 2].map((n) => [B(CD0 + (n * (CD1 - CD0)) / 3), 'cd' + n, 'tick']), [B(REVEAL), 'reveal', 'thud'],
  [B(EC - 0.05), 'end', 'whoosh', { len: 0.3, from: 500, to: 1300 }], [B(T('Like')), 'LIKE', 'click'], [B(T('follow')), 'FOLLOW', 'pop'], [B(T('more.') + 0.1), 'send', 'click'],
];
const images = {}; for (const k of Object.keys(PHOTOS)) images[k] = PHOTOS[k].src;
M.film({
  fonts: [font(40, 700, D), font(40, 800, UI)], samples: 5, images, hits: HITS,
  init(ctx, IMG) { IMGS = IMG;
    for (const sh of SHOTS) if (sh.fit) { const c = document.createElement('canvas'); c.width = W / 4; c.height = H / 4; const d = c.getContext('2d'); d.filter = 'blur(14px) brightness(0.55)';
      const im = IMG[sh.k], sc = Math.max(c.width / im.width, c.height / im.height) * 1.2; d.drawImage(im, c.width / 2 - (im.width * sc) / 2, c.height / 2 - (im.height * sc) / 2, im.width * sc, im.height * sc); BLUR[sh.k] = c; }
    BG = document.createElement('canvas'); BG.width = W; BG.height = H; const d = BG.getContext('2d');
    const g = d.createLinearGradient(0, 0, 0, H); g.addColorStop(0, C.bg); g.addColorStop(1, C.bg2); d.fillStyle = g; d.fillRect(0, 0, W, H);
    const r = d.createRadialGradient(cx, 700, 40, cx, 700, 900); r.addColorStop(0, 'rgba(233,185,73,0.10)'); r.addColorStop(1, 'rgba(233,185,73,0)'); d.fillStyle = r; d.fillRect(0, 0, W, H); },
  draw(ctx, u, t) {
    if (t < EC) {
      if (!photos(ctx, t)) ctx.drawImage(BG, 0, 0);
      tally(ctx, t); card(ctx, t);
    } else endCard(ctx, t);
    subtitles(ctx, t);
  },
});
