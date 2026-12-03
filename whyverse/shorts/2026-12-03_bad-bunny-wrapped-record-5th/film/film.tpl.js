// "Bad Bunny: Spotify's No. 1 for a record 5th time" — Whyverse 19:00 Baku trend Short, Thu 3 Dec 2026. Pure function of time.
// Facts (2+ sources each): Global Top Artist for a record 5th time — 2020, 2021, 2022, 2025, 2026 (Spotify Newsroom 2 Dec 2026; AP via KMBC;
// Yahoo; Rolling Stone; Variety). 19.5 billion+ streams in 2026 (Spotify Newsroom; AP/KMBC; Yahoo). Global top 5: Bad Bunny, Drake, Taylor Swift,
// The Weeknd, BTS (AP/KMBC; Parade). Nearly 40% of his streams from countries where Spanish isn't the main language (Spotify Newsroom; Yahoo).
// Top global song = Djo "End of Beginning", a 2022 track (AP/KMBC; Variety; Wikipedia: on the 2022 album "Decide").
// Look: STAGE POSTER — near-black violet + ONE hot-pink accent, Inter Display Bold numbers, a 2020→2026 "year pips" counter (5 of 7 lit),
// full-bleed photos with HORIZONTAL WHIP cuts + pink seam, one code-drawn equalizer card for the twist.
// (Yesterday: ledger obituary, charcoal + gold, Lora, vertical push. Day before: mint exchange board, zoom-through.)
import * as M from './lib/motion.js';
const { W, H, E, prog, lerp, spring, SPRING, font, text, clamp, TAU } = M;

const TIMING = __TIMING__;
const PHOTOS = __PHOTOS__;
const BEAT = __BEAT__;
const SHOTS = __SHOTS__;
const STATES_IN = __STATES__;
const C = { bg: '#0D0912', bg2: '#1A0F22', ink: '#0D0912', acc: '#FF3D8B', accL: '#FF7AB0', grey: '#B8AFC4', white: '#FFFFFF' };
const D = 'Display', UI = 'UI';
const s = M.FORMAT.safe, cx = W / 2;
const sp = (t, t0, cfg = SPRING.snappy) => (t < t0 ? 0 : spring(t - t0, cfg));
const pop = (t, t0) => Math.min(1.06, sp(t, t0, SPRING.bouncy));
const T = (w, n = 0) => { const m = TIMING.lines.flatMap((l) => l.words).filter((x) => x.w === w); return m[n] ? m[n].t : 0; };
const LT = (id) => TIMING.lines.find((l) => l.id === id);
const END = TIMING.dur;
const B = (t) => (t - BEAT.offset) / BEAT.period;
const BAR_Y = 1390;
const EC = LT('l5').t0 - 0.25;
let IMGS = {}, BG = null;

// ---------------------------------------------------------------- photos: full-bleed, Ken Burns, horizontal whip
function shot(ctx, sh, t, dx = 0) {
  if (sh.k === 'eq') { eqCard(ctx, t, sh, dx); return; }
  const im = IMGS[sh.k]; if (!im) return;
  const p = prog(t, sh.t0 - 0.3, sh.t1 + 0.3); const z = sh.z[0] * (sh.z[1] / sh.z[0]) ** p;
  const px = (sh.pan || 0) * (p - 0.5);
  ctx.save(); ctx.translate(dx, 0); ctx.beginPath(); ctx.rect(0, 0, W, H); ctx.clip();
  if (sh.fit) {
    ctx.save(); ctx.filter = 'blur(28px) brightness(0.42)'; M.cover(ctx, im, -60, -60, W + 120, H + 120, { zoom: 1.1 }); ctx.restore();
    const sc = (W / im.width) * z, w = im.width * sc, h = im.height * sc;
    ctx.drawImage(im, cx - w * sh.fx + px, sh.cy - h / 2, w, h);
  } else M.cover(ctx, im, px, 0, W, H, { fx: sh.fx, fy: sh.fy, zoom: z });
  ctx.restore();
}
function grade(ctx) {
  const g = ctx.createLinearGradient(0, H - 900, 0, H); g.addColorStop(0, 'rgba(13,9,18,0)'); g.addColorStop(0.55, 'rgba(13,9,18,0.72)'); g.addColorStop(1, 'rgba(13,9,18,0.96)');
  ctx.fillStyle = g; ctx.fillRect(0, H - 900, W, 900);
  const g2 = ctx.createLinearGradient(0, 0, 0, 300); g2.addColorStop(0, 'rgba(13,9,18,0.7)'); g2.addColorStop(1, 'rgba(13,9,18,0)');
  ctx.fillStyle = g2; ctx.fillRect(0, 0, W, 300);
  const g3 = ctx.createLinearGradient(0, 640, 0, 1240); g3.addColorStop(0, 'rgba(13,9,18,0)'); g3.addColorStop(0.3, 'rgba(13,9,18,0.6)'); g3.addColorStop(1, 'rgba(13,9,18,0.82)');
  ctx.fillStyle = g3; ctx.fillRect(0, 640, W, 600);
  ctx.fillStyle = 'rgba(255,61,139,0.05)'; ctx.fillRect(0, 0, W, H);
}
// the twist card: code-drawn equalizer bars pulsing on the beat (no photo)
function eqCard(ctx, t, sh, dx) {
  ctx.save(); ctx.translate(dx, 0); ctx.drawImage(BG, 0, 0);
  const n = 13, bw = 50, gap = 20, x0 = cx - (n * bw + (n - 1) * gap) / 2, base = 700;
  for (let i = 0; i < n; i++) {
    const ph = B(t) * Math.PI + i * 0.9;
    const hgt = 60 + 300 * (0.5 + 0.5 * Math.sin(ph)) * (0.55 + 0.45 * Math.abs(Math.sin(i * 1.7))) * clamp((t - sh.t0) / 0.3);
    ctx.fillStyle = i % 4 === 1 ? C.acc : 'rgba(255,255,255,0.22)'; M.rrect(ctx, x0 + i * (bw + gap), base - hgt, bw, hgt, 10); ctx.fill();
  }
  ctx.restore();
}
function photos(ctx, t) {
  const i = SHOTS.findIndex((x) => t >= x.t0 && t < x.t1); if (i < 0) return false;
  const cur = SHOTS[i], prev = SHOTS[i - 1];
  const joined = prev && Math.abs(prev.t1 - cur.t0) < 0.01;
  const p = joined ? E.inOutCubic(prog(t, cur.t0, cur.t0 + 0.28)) : 1;
  ctx.fillStyle = C.bg; ctx.fillRect(0, 0, W, H);
  if (p < 1) { shot(ctx, prev, t, -p * W); shot(ctx, cur, t, (1 - p) * W);
    ctx.fillStyle = C.acc; ctx.fillRect((1 - p) * W - 7, 0, 7, H); }
  else shot(ctx, cur, t);
  grade(ctx);
  const ph = PHOTOS[cur.k];
  if (ph && ph.credit) text(ctx, 'Photo: ' + ph.credit, s.x + 14, 1545, font(22, 700, UI), 'rgba(226,220,230,0.8)', 'left');
  return true;
}
// ---------------------------------------------------------------- the poster card: big value + caption; year pips counter
const STATES = STATES_IN.map((x) => ({ ...x, t: x.at === null ? -1 : x.at }));
const state = (t) => { let i = 0; STATES.forEach((x, j) => { if (t >= x.t) i = j; }); return i; };
const YEARS = [2020, 2021, 2022, 2023, 2024, 2025, 2026], WON = [1, 1, 1, 0, 0, 1, 1];
const PIPS = STATES.find((x) => x.pips).t;
function card(ctx, t) {
  if (t >= EC) return;
  const i = state(t), S = STATES[i], P = STATES[Math.max(0, i - 1)];
  const k = i === 0 ? 1 : E.outCubic(prog(t, S.t, S.t + 0.34));
  const top = 760;
  ctx.save(); ctx.beginPath(); ctx.rect(0, top - 10, W, 260); ctx.clip();
  const big = (st, dx, a) => { if (a <= 0) return; ctx.save(); ctx.globalAlpha = a; let str = st.big;
    if (st.count) { const c = clamp((t - st.t) / 0.9); str = Math.round(st.count * E.outCubic(c)) + '%'; }
    const f = M.fitSize(ctx, st.big, 700, D, W - 2 * s.x - 40, 200);
    text(ctx, str, cx + dx, top + 195, font(f, 700, D), C.accL, 'center'); ctx.restore(); };
  if (k < 1) big(P, -k * 700, 1 - k);
  big(S, (1 - k) * 700, k);
  ctx.restore();
  const ca = i === 0 ? 1 : clamp((t - S.t - 0.12) / 0.22);
  ctx.save(); ctx.globalAlpha = ca; const f2 = M.fitSize(ctx, S.cap, 800, UI, W - 2 * s.x - 60, 52, 0.03);
  text(ctx, S.cap, cx, top + 292, font(f2, 800, UI), C.white, 'center', 3); ctx.restore();
  // year pips: the running counter (lights 2020, 2021, 2022, 2025, 2026 on "record fifth time")
  const ty = top + 400, pw = 122, x0 = cx - (YEARS.length - 1) * pw / 2;
  let lit = 0;
  YEARS.forEach((y, j) => {
    const won = WON[j]; const order = WON.slice(0, j + 1).reduce((a, b) => a + b, 0) - 1;
    const on = won && t >= PIPS + order * 0.28; if (on) lit++;
    const kk = won ? pop(t, PIPS + order * 0.28) : 0; const x = x0 + j * pw;
    ctx.save(); ctx.translate(x, ty);
    ctx.beginPath(); ctx.arc(0, 0, 22, 0, TAU); ctx.fillStyle = 'rgba(255,255,255,0.16)'; ctx.fill();
    if (kk > 0) { ctx.save(); ctx.scale(kk, kk); ctx.beginPath(); ctx.arc(0, 0, 22, 0, TAU); ctx.fillStyle = C.acc; ctx.fill(); ctx.restore(); }
    ctx.restore();
    text(ctx, String(y), x, ty + 60, font(28, 800, UI), on ? C.white : 'rgba(184,175,196,0.6)', 'center');
  });
}
// ---------------------------------------------------------------- end card
function endCard(ctx, t) {
  ctx.drawImage(BG, 0, 0);
  for (let i = 0; i < 15; i++) { const hgt = 30 + 120 * (0.5 + 0.5 * Math.sin(B(t) * Math.PI + i * 0.8));
    ctx.fillStyle = 'rgba(255,61,139,0.13)'; M.rrect(ctx, 40 + i * 68, 1880 - hgt, 44, hgt, 8); ctx.fill(); }
  const p = E.inOutCubic(prog(t, EC - 0.05, EC + 0.3)); ctx.save(); ctx.translate((1 - p) * 160, 0); ctx.globalAlpha = p;
  text(ctx, 'BAD BUNNY  ·  5× SPOTIFY NO. 1', cx, 330, font(40, 800, UI), C.acc, 'center', 3);
  ctx.font = font(150, 700, D); ctx.textAlign = 'center'; ctx.fillStyle = C.white; ctx.fillText('WHYVERSE', cx, 560);
  text(ctx, 'big questions, visual answers', cx, 640, font(40, 800, UI), C.grey, 'center');
  const btn = (lab, x, y, t0, bg, fg) => { const k = pop(t, t0); if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
    ctx.fillStyle = bg; M.rrect(ctx, -200, -70, 400, 140, 70); ctx.fill(); text(ctx, lab, 0, 26, font(70, 800, UI), fg, 'center'); ctx.restore(); };
  btn('LIKE', cx - 220, 820, T('Like'), C.white, C.ink);
  btn('FOLLOW', cx + 220, 820, T('follow'), C.acc, C.white);
  const k = sp(t, T('more.') + 0.1);
  if (k > 0) { ctx.save(); ctx.globalAlpha = p * Math.min(1, k); ctx.translate(cx, 1030 + (1 - k) * 40);
    ctx.fillStyle = 'rgba(255,255,255,0.06)'; M.rrect(ctx, -470, -80, 940, 190, 20); ctx.fill(); ctx.strokeStyle = C.acc; ctx.lineWidth = 4; ctx.stroke();
    ctx.save(); ctx.translate(-380, 14); ctx.fillStyle = C.acc; ctx.fillRect(-40, -26, 80, 52); ctx.strokeStyle = C.bg; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(-40, -26); ctx.lineTo(0, 6); ctx.lineTo(40, -26); ctx.stroke(); ctx.restore();
    text(ctx, 'Send this to the friend whose', 50, -4, font(44, 800, UI), C.white, 'center');
    text(ctx, 'Wrapped is all Bad Bunny', 50, 56, font(44, 800, UI), C.accL, 'center');
    ctx.restore(); }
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
  ctx.fillStyle = 'rgba(12,8,16,0.9)'; M.rrect(ctx, s.x + 10, BAR_Y - h / 2, s.w - 20, h, 18); ctx.fill();
  lines.forEach(([a, b], li) => {
    const lw = widths.slice(a, b).reduce((p, q) => p + q, 0) + gap * (b - a - 1); let x = cx - lw / 2;
    const y = BAR_Y - h / 2 + 20 + lh * li + 52;
    for (let i = a; i < b; i++) { const w = c.words[i]; ctx.fillStyle = w.key ? C.accL : C.white; ctx.textAlign = 'left'; ctx.fillText(w.w, x, y); x += widths[i] + gap; }
  });
}
const CUT = (t) => [B(t), 'cut', 'whoosh', { len: 0.22, from: 800, to: 1900 }];
const TICK = (t) => [B(t), 'value', 'tick'];
const HITS = [
  [B(0.03), 'hook', 'thud'],
  ...SHOTS.slice(1).filter((x, i) => Math.abs(SHOTS[i].t1 - x.t0) < 0.01).map((x) => CUT(x.t0)),
  ...STATES.slice(1).map((x) => TICK(x.t)),
  ...[0, 1, 2, 3, 4].map((j) => [B(PIPS + j * 0.28), 'pip' + j, 'pop']),
  [B(STATES[STATES.length - 1].t + 0.3), 'twist', 'bell'],
  [B(EC - 0.05), 'end', 'whoosh', { len: 0.3, from: 600, to: 1500 }], [B(T('Like')), 'LIKE', 'click'], [B(T('follow')), 'FOLLOW', 'pop'], [B(T('more.') + 0.1), 'send', 'click'],
];
const images = {}; for (const k of Object.keys(PHOTOS)) images[k] = PHOTOS[k].src;
M.film({
  fonts: [font(40, 700, D), font(40, 800, UI)], samples: 5, images, hits: HITS,
  init(ctx, IMG) { IMGS = IMG;
    BG = document.createElement('canvas'); BG.width = W; BG.height = H; const d = BG.getContext('2d');
    const g = d.createLinearGradient(0, 0, 0, H); g.addColorStop(0, C.bg); g.addColorStop(1, C.bg2); d.fillStyle = g; d.fillRect(0, 0, W, H);
    const r = d.createRadialGradient(cx, 520, 40, cx, 520, 900); r.addColorStop(0, 'rgba(255,61,139,0.18)'); r.addColorStop(1, 'rgba(255,61,139,0)'); d.fillStyle = r; d.fillRect(0, 0, W, H); },
  draw(ctx, u, t) {
    if (t < EC) { if (!photos(ctx, t)) ctx.drawImage(BG, 0, 0); card(ctx, t); }
    else endCard(ctx, t);
    subtitles(ctx, t);
  },
});
