// "23 swimming world records in four days" — Whyverse 19:00 Baku Short, Sat 5 Dec 2026 (trend, sports). Pure function of time.
// Facts: 23 world records after 4 of 6 days at the World Aquatics Swimming Championships (25 m), Beijing, 1-6 Dec 2026; the 2024 edition
// (Budapest) set 30 (AP via WSB-TV/KIRO 4 Dec; NBC Sports 3 Dec: 18 after 3 days, "on pace to eclipse 30"). Léon Marchand 1:38.42 200 free WR
// leading off France's 4x200 free relay (AP 4 Dec). US relay records: men's 4x100 free + women's 4x100 free (day 1, NBC/Yahoo), women's 4x200
// free, mixed 4x50 medley, men's 4x200 free 6:38.39, mixed 4x50 free 1:26.03 (AP/NBC). Curzan 100 back 53.63 + 50 back (NBC).
// Look: POOL LANES — deep pool blue + ONE lane-rope yellow accent, lane-rope buoy lines, horizontal LANE WHIPS between photos
// (A slides out left as B slides in, a yellow rope at the seam), buoy tally 23/30. (Yesterday: market terminal green/red zoom-punch.)
import * as M from './lib/motion.js';
const { W, H, E, prog, lerp, spring, SPRING, font, text, clamp, TAU } = M;

const TIMING = __TIMING__;
const PHOTOS = __PHOTOS__;
const BEAT = __BEAT__;
const SHOTS = __SHOTS__;
const STATES_IN = __STATES__;
const C = { bg: '#03192B', bg2: '#06304F', ink: '#03192B', acc: '#FFD23F', accL: '#FFD84F', grey: '#9EC3DA', white: '#FFFFFF', grid: 'rgba(120,200,255,0.06)' };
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

function gridLines(ctx, a = 1) {
  ctx.save(); ctx.globalAlpha = a; ctx.strokeStyle = C.grid; ctx.lineWidth = 2;
  for (let x = 0; x <= W; x += 180) { rope(ctx, x, 0, x, H, 0.12); }
  ctx.restore();
}
// ---------------------------------------------------------------- photos: full-bleed, Ken Burns, zoom-punch cuts
function shot(ctx, sh, t, extra = 1, dim = 0) {
  const im = IMGS[sh.k]; if (!im) return;
  const p = prog(t, sh.t0 - 0.3, sh.t1 + 0.3); const z = sh.z[0] * (sh.z[1] / sh.z[0]) ** p * extra;
  ctx.save();
  M.cover(ctx, im, 0, 0, W, H, { fx: sh.fx, fy: sh.fy, zoom: z });
  if (dim > 0) { ctx.fillStyle = `rgba(3,25,43,${dim})`; ctx.fillRect(0, 0, W, H); }
  ctx.restore();
}
function grade(ctx) {
  const g = ctx.createLinearGradient(0, H - 900, 0, H); g.addColorStop(0, 'rgba(3,25,43,0)'); g.addColorStop(0.55, 'rgba(3,25,43,0.72)'); g.addColorStop(1, 'rgba(3,25,43,0.96)');
  ctx.fillStyle = g; ctx.fillRect(0, H - 900, W, 900);
  const g2 = ctx.createLinearGradient(0, 0, 0, 300); g2.addColorStop(0, 'rgba(3,25,43,0.7)'); g2.addColorStop(1, 'rgba(3,25,43,0)');
  ctx.fillStyle = g2; ctx.fillRect(0, 0, W, 300);
  const g3 = ctx.createLinearGradient(0, 640, 0, 1240); g3.addColorStop(0, 'rgba(3,25,43,0)'); g3.addColorStop(0.3, 'rgba(3,25,43,0.62)'); g3.addColorStop(1, 'rgba(3,25,43,0.85)');
  ctx.fillStyle = g3; ctx.fillRect(0, 640, W, 600);
  ctx.fillStyle = 'rgba(20,120,200,0.05)'; ctx.fillRect(0, 0, W, H);
}
// lane rope: alternating yellow / white buoys along a line (p = how much is drawn)
function rope(ctx, x0, y0, x1, y1, a = 1, p = 1, r = 13, lit = -1) {
  const L = Math.hypot(x1 - x0, y1 - y0), n = Math.floor(L / (r * 2.3));
  ctx.save(); ctx.globalAlpha = a;
  for (let i = 0; i <= n * p; i++) { const f = i / n, x = lerp(x0, x1, f), y = lerp(y0, y1, f);
    ctx.fillStyle = lit < 0 ? (Math.floor(i / 4) % 2 ? C.white : C.acc) : (i < lit ? C.acc : 'rgba(255,255,255,0.22)');
    ctx.beginPath(); ctx.ellipse(x, y, r, r * 0.8, 0, 0, TAU); ctx.fill(); }
  ctx.restore();
}
function photos(ctx, t) {
  const i = SHOTS.findIndex((x) => t >= x.t0 && t < x.t1); if (i < 0) return false;
  const cur = SHOTS[i], prev = SHOTS[i - 1];
  const joined = prev && Math.abs(prev.t1 - cur.t0) < 0.01;
  const p = joined ? E.outCubic(prog(t, cur.t0, cur.t0 + 0.32)) : 1;
  ctx.fillStyle = C.bg; ctx.fillRect(0, 0, W, H);
  if (p < 1) {
    // lane whip: A slides out left while B slides in from the right; a yellow lane rope rides the seam
    const off = W * p;
    ctx.save(); ctx.translate(-off, 0); shot(ctx, prev, t, 1, 0.25 * p); ctx.restore();
    ctx.save(); ctx.translate(W - off, 0); shot(ctx, cur, t); ctx.restore();
    rope(ctx, W - off, 0, W - off, H, 1, 1, 15);
  } else shot(ctx, cur, t);
  grade(ctx);
  const ph = PHOTOS[cur.k];
  if (ph && ph.credit) text(ctx, 'Photo: ' + ph.credit, s.x + 14, 1545, font(22, 700, UI), 'rgba(220,235,245,0.85)', 'left');
  return true;
}
// hook: a lane rope races across the top on frame 0; later the 30-buoy tally lights 23
function ticker(ctx, t) {
  if (t < 3.3) { const a = t < 3.0 ? 1 : 1 - (t - 3.0) / 0.3; rope(ctx, 60, 560, W - 60, 560, a, 0.15 + 0.85 * E.outCubic(clamp(t / 0.9)), 15); }
  const tl = STATES.find((x) => x.tally); if (!tl) return;
  const t1 = (STATES[STATES.indexOf(tl) + 1] || { t: EC }).t;
  if (t < tl.t || t >= t1) return;
  const a = clamp((t - tl.t) / 0.25) * clamp((t1 - t) / 0.2);
  const lit = Math.round(23 * E.outCubic(clamp((t - tl.t - 0.1) / 1.0)));
  // 30 buoys = 3 lanes of 10
  for (let r = 0; r < 3; r++) { const y = 560 + r * 70;
    ctx.save(); ctx.globalAlpha = a; for (let i = 0; i < 10; i++) { const k = r * 10 + i, x = 175 + i * 81;
      ctx.fillStyle = k < lit ? C.acc : 'rgba(255,255,255,0.25)'; ctx.beginPath(); ctx.ellipse(x, y, 30, 24, 0, 0, TAU); ctx.fill(); }
    ctx.restore(); }
}
// ---------------------------------------------------------------- the card: big value + caption (one text element at a time)
const STATES = STATES_IN.map((x) => ({ ...x, t: x.at === null ? -1 : x.at }));
const state = (t) => { let i = 0; STATES.forEach((x, j) => { if (t >= x.t) i = j; }); return i; };
function card(ctx, t) {
  if (t >= EC) return;
  const i = state(t), S = STATES[i], P = STATES[Math.max(0, i - 1)];
  if (S.hide) return;
  const k = i === 0 ? 1 : E.outCubic(prog(t, S.t, S.t + 0.3));
  const top = 760;
  const big = (st, sc, a) => { if (a <= 0 || st.hide) return; ctx.save(); ctx.globalAlpha = a; let str = st.big;
    if (st.count !== undefined) { const c = clamp((t - Math.max(0, st.t)) / (st.cdur || 0.9)); str = (st.pre || '') + Math.round(st.count * E.outCubic(c)) + (st.post || ''); }
    const f = M.fitSize(ctx, st.big, 700, D, W - 2 * s.x - 40, st.size || 210);
    ctx.translate(cx, top + 120); ctx.scale(sc, sc); ctx.shadowColor = 'rgba(0,0,0,0.85)'; ctx.shadowBlur = 34;
    text(ctx, str, 0, 75 + (f - 210) * 0.3, font(f, 700, D), st.white ? C.white : C.accL, 'center'); ctx.restore(); };
  if (k < 1) big(P, 1 - 0.3 * k, Math.max(0, 1 - 2.2 * k));
  big(S, 1.35 - 0.35 * k, k);
  const ca = i === 0 ? 1 : clamp((t - S.t - 0.12) / 0.22);
  ctx.save(); ctx.globalAlpha = ca; const f2 = M.fitSize(ctx, S.cap, 800, UI, W - 2 * s.x - 60, 50, 0.03);
  ctx.shadowColor = 'rgba(0,0,0,0.9)'; ctx.shadowBlur = 16; text(ctx, S.cap, cx, top + 292, font(f2, 800, UI), C.white, 'center', 3); ctx.restore();
  const w = (W - 2 * s.x - 200) * E.outCubic(clamp((t - Math.max(0, S.t) - 0.1) / 0.35));
  ctx.fillStyle = C.acc; ctx.fillRect(cx - w / 2, top + 320, w, 6);
}
// ---------------------------------------------------------------- end card
function endCard(ctx, t) {
  ctx.drawImage(BG, 0, 0); gridLines(ctx);
  const p = E.outCubic(prog(t, EC - 0.05, EC + 0.35)); ctx.save(); M.zoomAbout(ctx, 1.15 - 0.15 * p, cx, H / 2); ctx.globalAlpha = p;
  text(ctx, '23 WORLD RECORDS  ·  BEIJING 2026', cx, 330, font(40, 800, UI), C.acc, 'center', 3);
  ctx.font = font(150, 700, D); ctx.textAlign = 'center'; ctx.fillStyle = C.white; ctx.fillText('WHYVERSE', cx, 560);
  text(ctx, 'big questions, visual answers', cx, 640, font(40, 800, UI), C.grey, 'center');
  const btn = (lab, x, y, t0, bg, fg) => { const k = pop(t, t0); if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
    ctx.fillStyle = bg; M.rrect(ctx, -200, -70, 400, 140, 70); ctx.fill(); text(ctx, lab, 0, 26, font(70, 800, UI), fg, 'center'); ctx.restore(); };
  btn('LIKE', cx - 220, 820, T('Like'), C.white, C.ink);
  btn('FOLLOW', cx + 220, 820, T('follow'), C.acc, C.ink);
  const k = sp(t, T('more.') + 0.1);
  if (k > 0) { ctx.save(); ctx.globalAlpha = p * Math.min(1, k); ctx.translate(cx, 1030 + (1 - k) * 40);
    ctx.fillStyle = 'rgba(255,255,255,0.06)'; M.rrect(ctx, -470, -80, 940, 190, 20); ctx.fill(); ctx.strokeStyle = C.acc; ctx.lineWidth = 4; ctx.stroke();
    ctx.save(); ctx.translate(-390, 14); ctx.fillStyle = C.acc; ctx.fillRect(-40, -26, 80, 52); ctx.strokeStyle = C.bg; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(-40, -26); ctx.lineTo(0, 6); ctx.lineTo(40, -26); ctx.stroke(); ctx.restore();
    text(ctx, 'Send this to the friend who', 50, -4, font(44, 800, UI), C.white, 'center');
    text(ctx, 'swims laps every morning', 50, 56, font(44, 800, UI), C.accL, 'center');
    ctx.restore(); }
  text(ctx, 'Sources: AP · NBC Sports, 3–4 Dec 2026 · World Aquatics', cx, 1545, font(26, 700, UI), 'rgba(159,176,168,0.85)', 'center');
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
  ctx.fillStyle = 'rgba(2,16,28,0.9)'; M.rrect(ctx, s.x + 10, BAR_Y - h / 2, s.w - 20, h, 18); ctx.fill();
  lines.forEach(([a, b], li) => {
    const lw = widths.slice(a, b).reduce((p, q) => p + q, 0) + gap * (b - a - 1); let x = cx - lw / 2;
    const y = BAR_Y - h / 2 + 20 + lh * li + 52;
    for (let i = a; i < b; i++) { const w = c.words[i]; ctx.fillStyle = w.key ? C.accL : C.white; ctx.textAlign = 'left'; ctx.fillText(w.w, x, y); x += widths[i] + gap; }
  });
}
const CUT = (t) => [B(t), 'cut', 'whoosh', { len: 0.2, from: 1800, to: 700 }];
const TICK = (t) => [B(t), 'value', 'tick'];
const HITS = [
  [B(0.03), 'hook', 'thud'],
  ...SHOTS.slice(1).filter((x, i) => Math.abs(SHOTS[i].t1 - x.t0) < 0.01 && true).map((x) => CUT(x.t0)),
  ...STATES.slice(1).filter((x) => !x.hide).map((x) => TICK(x.t)),
  [B(EC - 0.05), 'end', 'whoosh', { len: 0.3, from: 600, to: 1500 }], [B(T('Like')), 'LIKE', 'click'], [B(T('follow')), 'FOLLOW', 'pop'], [B(T('more.') + 0.1), 'send', 'click'],
];
const images = {}; for (const k of Object.keys(PHOTOS)) images[k] = PHOTOS[k].src;
M.film({
  fonts: [font(40, 700, D), font(40, 800, UI)], samples: 5, images, hits: HITS,
  init(ctx, IMG) { IMGS = IMG;
    BG = document.createElement('canvas'); BG.width = W; BG.height = H; const d = BG.getContext('2d');
    const g = d.createLinearGradient(0, 0, 0, H); g.addColorStop(0, C.bg); g.addColorStop(1, C.bg2); d.fillStyle = g; d.fillRect(0, 0, W, H);
    const r = d.createRadialGradient(cx, 820, 40, cx, 820, 900); r.addColorStop(0, 'rgba(40,160,255,0.22)'); r.addColorStop(1, 'rgba(40,160,255,0)'); d.fillStyle = r; d.fillRect(0, 0, W, H); },
  draw(ctx, u, t) {
    if (t < EC) { if (!photos(ctx, t)) ctx.drawImage(BG, 0, 0); ticker(ctx, t); card(ctx, t); }
    else endCard(ctx, t);
    subtitles(ctx, t);
  },
});
