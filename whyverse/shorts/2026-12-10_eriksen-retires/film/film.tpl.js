// "Christian Eriksen retires" — Whyverse 19:00 Baku Short, Thu 10 Dec 2026. Pure function of time.
// Facts (2+ sources each): retirement announced 9 Dec 2026, 34, "entirely my own decision" (ESPN, Al Jazeera 9 Dec); cardiac arrest 12 June 2021, Denmark v Finland,
// revived after one defibrillator shock (Euronews 13 June 2021, theScore 8 June 2026); back with Brentford 26 Feb 2022, ~8.5 months later (theScore, Wikipedia);
// collapsed 7 June 2026 v Ukraine in Odense, ICD shock (Sky Sports, Al Jazeera), walked off by himself (team doctor, theScore); 151 caps, Danish MEN'S record (Al Jazeera/AFP, ESPN).
// Look: PULSE LINE — pitch-night green-black + ONE coral accent; a persistent heartbeat line that follows the story (flat / shock / beating again),
// CHALK-LINE cuts (a white pitch line sweeps across and wipes to the next photo). Sober and warm, no jokes.
import * as M from './lib/motion.js';
const { W, H, E, prog, lerp, spring, SPRING, font, text, clamp, TAU } = M;

const TIMING = __TIMING__;
const PHOTOS = __PHOTOS__;
const BEAT = __BEAT__;
const SHOTS = __SHOTS__;
const STATES_IN = __STATES__;
const C = { bg: '#05100A', bg2: '#0C2A1A', ink: '#05100A', acc: '#FF5E4D', accL: '#FF8573', grey: '#AABEB2', white: '#FFFFFF' };
const D = 'Display', UI = 'UI';
const s = M.FORMAT.safe, cx = W / 2;
const sp = (t, t0, cfg = SPRING.snappy) => (t < t0 ? 0 : spring(t - t0, cfg));
const pop = (t, t0) => Math.min(1.06, sp(t, t0, SPRING.bouncy));
const T = (w, n = 0) => { const m = TIMING.lines.flatMap((l) => l.words).filter((x) => x.w === w); return m[n] ? m[n].t : 0; };
const LT = (id) => TIMING.lines.find((l) => l.id === id);
const END = TIMING.dur;
const B = (t) => (t - BEAT.offset) / BEAT.period;
const BAR_Y = 1390;
const EC = LT('l7').t0 - 0.25;
let IMGS = {}, BG = null;

// ---------------------------------------------------------------- persistent HUD: the heartbeat line. It tells the story without words.
const FLAT0 = T('stopped'), SHOCK1 = T('shock'), DOWN2 = T('collapsed'), FIRE = T('fired,');
function ecg(x) { // one PQRST beat, x in 0..1
  const g = (c, w, h) => h * Math.exp(-((x - c) ** 2) / (2 * w * w));
  return g(0.2, 0.03, 0.12) - g(0.33, 0.012, 0.18) + g(0.37, 0.014, 1) - g(0.41, 0.013, 0.32) + g(0.6, 0.045, 0.2);
}
function amp(tt) { // heartbeat strength at story time tt
  let a = 1;
  if (tt >= FLAT0) a = 1 - E.outCubic(clamp((tt - FLAT0) / 0.25));
  if (tt >= LT('l2').t0) a = E.outCubic(clamp((tt - LT('l2').t0) / 0.4));
  if (tt >= LT('l3').t0 - 0.1 && tt < SHOCK1) a = 0;
  if (tt >= SHOCK1 && tt < DOWN2) a = 1;
  if (tt >= DOWN2 && tt < FIRE) a = 0.0;
  if (tt >= FIRE) a = 1;
  return a;
}
function sig(tt) {
  let v = amp(tt) * ecg((((tt * 1.25) % 1) + 1) % 1);
  for (const s0 of [SHOCK1, FIRE]) { const d = tt - s0; if (d > 0 && d < 0.3) v = Math.sin((d / 0.3) * TAU) * 1.55 * (1 - d * 1.2); }
  return v;
}
function pulse(ctx, t) {
  if (t >= EC) return;
  const X0 = 0, X1 = W * 0.86, Y = 200, A = 78, span = 3.0;
  ctx.save(); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  const path = () => { ctx.beginPath(); for (let x = X0; x <= X1; x += 3) { const tt = t - ((X1 - x) / (X1 - X0)) * span; const y = Y - sig(tt) * A; x === X0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); } };
  const g = ctx.createLinearGradient(X0, 0, X1, 0); g.addColorStop(0, 'rgba(255,94,77,0)'); g.addColorStop(0.25, 'rgba(255,94,77,0.75)'); g.addColorStop(1, 'rgba(255,94,77,1)');
  ctx.strokeStyle = 'rgba(0,0,0,0.45)'; ctx.lineWidth = 15; path(); ctx.stroke();
  ctx.strokeStyle = g; ctx.lineWidth = 8; path(); ctx.stroke();
  ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(X1, Y - sig(t) * A, 13, 0, TAU); ctx.fill();
  ctx.restore();
}
// ---------------------------------------------------------------- photos: full-bleed, Ken Burns, CHALK-LINE cuts
function shot(ctx, sh, t) {
  const im = IMGS[sh.k]; if (!im) return;
  const p = prog(t, sh.t0 - 0.3, sh.t1 + 0.3); const z = sh.z[0] * (sh.z[1] / sh.z[0]) ** p;
  M.cover(ctx, im, 0, 0, W, H, { fx: sh.fx + (sh.pan || 0) * p, fy: sh.fy, zoom: z });
  if (sh.dark) { ctx.fillStyle = `rgba(5,16,10,${sh.dark})`; ctx.fillRect(0, 0, W, H); }
}
function grade(ctx) {
  const g = ctx.createLinearGradient(0, H - 860, 0, H); g.addColorStop(0, 'rgba(5,16,10,0)'); g.addColorStop(0.5, 'rgba(5,16,10,0.72)'); g.addColorStop(1, 'rgba(5,16,10,0.96)');
  ctx.fillStyle = g; ctx.fillRect(0, H - 860, W, 860);
  const g4 = ctx.createLinearGradient(0, 800, 0, 1180); g4.addColorStop(0, 'rgba(5,16,10,0)'); g4.addColorStop(0.4, 'rgba(5,16,10,0.42)'); g4.addColorStop(0.8, 'rgba(5,16,10,0.42)'); g4.addColorStop(1, 'rgba(5,16,10,0)'); ctx.fillStyle = g4; ctx.fillRect(0, 800, W, 380);
  const g2 = ctx.createLinearGradient(0, 0, 0, 420); g2.addColorStop(0, 'rgba(5,16,10,0.85)'); g2.addColorStop(0.5, 'rgba(5,16,10,0.5)'); g2.addColorStop(1, 'rgba(5,16,10,0)');
  ctx.fillStyle = g2; ctx.fillRect(0, 0, W, 420);
}
function photos(ctx, t) {
  const i = SHOTS.findIndex((x) => t >= x.t0 && t < x.t1); if (i < 0) return false;
  const cur = SHOTS[i], prev = SHOTS[i - 1];
  const p = prev ? E.inOutCubic(prog(t, cur.t0, cur.t0 + 0.32)) : 1;
  ctx.fillStyle = C.bg; ctx.fillRect(0, 0, W, H);
  if (p < 1) { // a slanted chalk line sweeps across; the new photo is behind it
    const dir = i % 2 ? 1 : -1, sl = 260, x = dir > 0 ? lerp(-sl - 20, W + 20, p) : lerp(W + 20, -sl - 20, p);
    shot(ctx, prev, t);
    ctx.save(); ctx.beginPath();
    if (dir > 0) { ctx.moveTo(-400, 0); ctx.lineTo(x + sl, 0); ctx.lineTo(x, H); ctx.lineTo(-400, H); } else { ctx.moveTo(W + 400, 0); ctx.lineTo(x + sl, 0); ctx.lineTo(x, H); ctx.lineTo(W + 400, H); }
    ctx.clip(); shot(ctx, cur, t); ctx.restore();
    ctx.strokeStyle = '#fff'; ctx.lineWidth = 34; ctx.beginPath(); ctx.moveTo(x + sl, -10); ctx.lineTo(x, H + 10); ctx.stroke();
  } else shot(ctx, cur, t);
  grade(ctx);
  for (const s0 of [SHOCK1, FIRE]) { const d = t - s0; if (d >= 0 && d < 0.35) { ctx.fillStyle = `rgba(255,94,77,${0.34 * (1 - d / 0.35)})`; ctx.fillRect(0, 0, W, H); } } // soft coral pulse on the two shocks
  const ph = PHOTOS[cur.k];
  text(ctx, 'Photo: ' + ph.credit, s.x + 14, 1545, font(24, 700, UI), 'rgba(232,240,234,0.85)', 'left');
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
  const top = 880;
  let big = S.big;
  if (S.count) { const g = E.outCubic(clamp((t - S.t - 0.1) / 0.9)); big = '' + Math.round(151 * g); }
  const f = M.fitSize(ctx, S.big, 700, D, W - 2 * s.x - 40, S.size || 200);
  ctx.save(); ctx.translate(cx, top + 60 + (1 - k) * 50); ctx.globalAlpha = Math.min(1, k * 1.4); ctx.shadowColor = 'rgba(0,0,0,0.9)'; ctx.shadowBlur = 34;
  text(ctx, big, 0, 75 + (f - 200) * 0.3, font(f, 700, D), S.white ? C.white : C.accL, 'center'); ctx.restore();
  if (!S.cap) return;
  const ca = i === 0 ? 1 : clamp((t - S.t - 0.12) / 0.22);
  ctx.save(); ctx.globalAlpha = ca; const f2 = M.fitSize(ctx, S.cap, 800, UI, W - 2 * s.x - 60, 46, 0.03);
  ctx.font = font(f2, 800, UI); const cw = ctx.measureText(S.cap).width + 3 * S.cap.length + 44; ctx.fillStyle = 'rgba(5,12,8,0.62)'; M.rrect(ctx, cx - cw / 2, top + 222 - f2 * 0.36 - 34, cw, 68, 12); ctx.fill(); ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 8; text(ctx, S.cap, cx, top + 222, font(f2, 800, UI), C.white, 'center', 3); ctx.restore();
}
// ---------------------------------------------------------------- end card
function endCard(ctx, t) {
  ctx.drawImage(BG, 0, 0);
  const p = E.outCubic(prog(t, EC - 0.05, EC + 0.35)); ctx.save(); M.zoomAbout(ctx, 1.15 - 0.15 * p, cx, H / 2); ctx.globalAlpha = p;
  text(ctx, 'CHRISTIAN ERIKSEN  ·  2010 TO 2026', cx, 330, font(38, 800, UI), C.accL, 'center', 3);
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
    text(ctx, 'never forgot June 2021', 50, 56, font(44, 800, UI), C.accL, 'center');
    ctx.restore(); }
  text(ctx, 'Sources: ESPN · Al Jazeera / AFP · Sky Sports · theScore · 9 Dec 2026', cx, 1545, font(25, 700, UI), 'rgba(170,190,178,0.9)', 'center');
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
  ctx.fillStyle = 'rgba(5,12,8,0.9)'; M.rrect(ctx, cx - 425, BAR_Y - h / 2, 850, h, 18); ctx.fill();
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
  [B(FLAT0), 'stop', 'thud'], [B(SHOCK1), 'shock', 'thud'], [B(FIRE), 'fired', 'thud'],
  [B(EC - 0.05), 'end', 'whoosh', { len: 0.3, from: 500, to: 1300 }], [B(T('Like')), 'LIKE', 'click'], [B(T('follow')), 'FOLLOW', 'pop'], [B(T('more.') + 0.1), 'send', 'click'],
];
const images = {}; for (const k of Object.keys(PHOTOS)) images[k] = PHOTOS[k].src;
M.film({
  fonts: [font(40, 700, D), font(40, 800, UI)], samples: 5, images, hits: HITS,
  init(ctx, IMG) { IMGS = IMG;
    BG = document.createElement('canvas'); BG.width = W; BG.height = H; const d = BG.getContext('2d');
    const g = d.createLinearGradient(0, 0, 0, H); g.addColorStop(0, C.bg); g.addColorStop(1, C.bg2); d.fillStyle = g; d.fillRect(0, 0, W, H);
    const r = d.createRadialGradient(cx, 700, 40, cx, 700, 900); r.addColorStop(0, 'rgba(255,94,77,0.10)'); r.addColorStop(1, 'rgba(255,94,77,0)'); d.fillStyle = r; d.fillRect(0, 0, W, H); },
  draw(ctx, u, t) {
    if (t < EC) {
      if (!photos(ctx, t)) ctx.drawImage(BG, 0, 0);
      pulse(ctx, t); card(ctx, t);
    } else endCard(ctx, t);
    subtitles(ctx, t);
  },
});
