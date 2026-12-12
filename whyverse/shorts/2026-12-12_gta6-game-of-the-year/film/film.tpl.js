// "GTA 6 wins Game of the Year: 8 awards in one night" — Whyverse 19:00 Baku Short, Sat 12 Dec 2026. Pure function of time.
// Facts (2+ sources each): The Game Awards 2026, 10 Dec 2026, Peacock Theater, Los Angeles (PC Gamer, Dexerto, TweakTown); GTA 6 won 8 awards incl. Game of the Year,
// Game Direction, Narrative, Score and Music, Audio Design, Performance (Manni L. Perez as Lucia), Action/Adventure, Players' Voice (PC Gamer, Dexerto);
// its one loss: Best Art Direction to The Legend of Zelda: Ocarina of Time (remake) (Dexerto, TweakTown). Not a record (Clair Obscur won 9 in 2025) — never said.
// Look: TROPHY NIGHT — near-black violet + ONE hot-pink accent; persistent trophy shelf (8 cups fill on the hook, a 9th slot crosses out on the loss);
// PINK SLASH cuts (a slanted pink blade sweeps across, the new photo behind it).
import * as M from './lib/motion.js';
const { W, H, E, prog, lerp, spring, SPRING, font, text, clamp, TAU } = M;

const TIMING = __TIMING__;
const PHOTOS = __PHOTOS__;
const BEAT = __BEAT__;
const SHOTS = __SHOTS__;
const STATES_IN = __STATES__;
const C = { bg: '#0B0712', bg2: '#1E0F2A', ink: '#0B0712', acc: '#FF3D8B', accL: '#FF8DBA', grey: '#C9BCD6', white: '#FFFFFF' };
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
const REVEAL = T('Zelda:'), LOSS = T('loss?'), CD0 = 0, CD1 = 1;
let IMGS = {}, BG = null; const BLUR = {};

// ---------------------------------------------------------------- persistent HUD: trophy shelf — 8 cups fill on "Eight awards", a 9th slot crosses out on the loss
const FILL0 = 0.15, FILL1 = T('night:') + 0.1;
function cup(ctx, x, y, sc, on, glow) {
  ctx.save(); ctx.translate(x, y); ctx.scale(sc, sc);
  ctx.fillStyle = on ? C.acc : 'rgba(255,255,255,0.16)'; if (glow) { ctx.shadowColor = C.acc; ctx.shadowBlur = 26; }
  ctx.beginPath(); ctx.moveTo(-26, -34); ctx.lineTo(26, -34); ctx.quadraticCurveTo(26, 6, 0, 10); ctx.quadraticCurveTo(-26, 6, -26, -34); ctx.fill();
  ctx.fillRect(-5, 8, 10, 16); ctx.fillRect(-18, 22, 36, 9);
  ctx.lineWidth = 6; ctx.strokeStyle = ctx.fillStyle; ctx.beginPath(); ctx.arc(-26, -20, 11, Math.PI * 0.5, Math.PI * 1.5); ctx.stroke(); ctx.beginPath(); ctx.arc(26, -20, 11, -Math.PI * 0.5, Math.PI * 0.5); ctx.stroke();
  ctx.restore();
}
function tally(ctx, t) {
  if (t >= EC) return;
  const n = Math.floor(8 * clamp((t - FILL0) / (FILL1 - FILL0)) + 1e-6), showLoss = t >= LOSS - 0.05;
  const slots = showLoss ? 9 : 8, gx = 96, x0 = cx - ((slots - 1) * gx) / 2, y = 205;
  ctx.save();
  for (let i = 0; i < 8; i++) { const ti = FILL0 + (i + 1) * (FILL1 - FILL0) / 8, k = t >= ti ? Math.min(1.12, pop(t, ti)) : 1; cup(ctx, x0 + i * gx, y, 0.95 * Math.max(k, 0.85), i < n, i < n && t < ti + 0.4); }
  if (showLoss) { const k = pop(t, LOSS - 0.05), x = x0 + 8 * gx; cup(ctx, x, y, 0.95, false, false);
    ctx.save(); ctx.translate(x, y - 6); ctx.scale(k, k); ctx.strokeStyle = C.white; ctx.lineWidth = 9; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(-26, -26); ctx.lineTo(26, 26); ctx.moveTo(26, -26); ctx.lineTo(-26, 26); ctx.stroke(); ctx.restore(); }
  text(ctx, 'GTA 6  ·  THE GAME AWARDS 2026', cx, 118, font(30, 800, UI), 'rgba(240,232,246,0.9)', 'center', 3);
  if (n > 0) text(ctx, showLoss ? n + ' WON  ·  1 LOST' : n + ' / 8 AWARDS', cx, 290, font(34, 800, UI), C.accL, 'center', 2);
  ctx.restore();
}
// ---------------------------------------------------------------- photos: full-bleed, Ken Burns, CHALK-LINE cuts
function shot(ctx, sh, t) {
  const im = IMGS[sh.k]; if (!im) return;
  const p = prog(t, sh.t0 - 0.3, sh.t1 + 0.3); const z = sh.z[0] * (sh.z[1] / sh.z[0]) ** p;
  if (sh.fit) { ctx.drawImage(BLUR[sh.k], 0, 0, W, H); const sc = Math.min((W - 40) / im.width, 1200 / im.height) * (z / sh.z[0]) ** 0.5, w = im.width * sc, h = im.height * sc;
    ctx.drawImage(im, cx - w / 2, (sh.fy || 0.42) * H - h / 2, w, h); }
  else M.cover(ctx, im, 0, 0, W, H, { fx: sh.fx + (sh.pan || 0) * p, fy: sh.fy, zoom: z });
  if (sh.dark) { ctx.fillStyle = `rgba(11,7,18,${sh.dark})`; ctx.fillRect(0, 0, W, H); }
}
function grade(ctx) {
  const g = ctx.createLinearGradient(0, H - 860, 0, H); g.addColorStop(0, 'rgba(11,7,18,0)'); g.addColorStop(0.5, 'rgba(11,7,18,0.72)'); g.addColorStop(1, 'rgba(11,7,18,0.96)');
  ctx.fillStyle = g; ctx.fillRect(0, H - 860, W, 860);
  const g4 = ctx.createLinearGradient(0, 800, 0, 1180); g4.addColorStop(0, 'rgba(11,7,18,0)'); g4.addColorStop(0.4, 'rgba(11,7,18,0.42)'); g4.addColorStop(0.8, 'rgba(11,7,18,0.42)'); g4.addColorStop(1, 'rgba(11,7,18,0)'); ctx.fillStyle = g4; ctx.fillRect(0, 800, W, 380);
  const g2 = ctx.createLinearGradient(0, 0, 0, 480); g2.addColorStop(0, 'rgba(11,7,18,0.85)'); g2.addColorStop(0.5, 'rgba(11,7,18,0.5)'); g2.addColorStop(1, 'rgba(11,7,18,0)');
  ctx.fillStyle = g2; ctx.fillRect(0, 0, W, 480);
}
function photos(ctx, t) {
  const i = SHOTS.findIndex((x) => t >= x.t0 && t < x.t1); if (i < 0) return false;
  const cur = SHOTS[i], prev = SHOTS[i - 1];
  const p = prev ? E.inOutCubic(prog(t, cur.t0, cur.t0 + 0.32)) : 1;
  ctx.fillStyle = C.bg; ctx.fillRect(0, 0, W, H);
  if (p < 1) { // PINK SLASH: a slanted blade sweeps left to right; the new photo is behind it
    const sk = 420, x = lerp(-sk - 40, W + 40, p);
    shot(ctx, prev, t);
    ctx.save(); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(x + sk, 0); ctx.lineTo(x, H); ctx.lineTo(0, H); ctx.closePath(); ctx.clip(); shot(ctx, cur, t); ctx.restore();
    ctx.fillStyle = C.acc; ctx.beginPath(); ctx.moveTo(x + sk - 14, 0); ctx.lineTo(x + sk + 14, 0); ctx.lineTo(x + 14, H); ctx.lineTo(x - 14, H); ctx.closePath(); ctx.fill();
  } else shot(ctx, cur, t);
  grade(ctx);
  { const d = t - REVEAL; if (d >= 0 && d < 0.4) { ctx.fillStyle = `rgba(255,61,139,${0.3 * (1 - d / 0.4)})`; ctx.fillRect(0, 0, W, H); } } // soft gold pulse on the reveal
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
  const top = S.y || (S.countdown ? 900 : 880);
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
  ctx.font = font(f2, 800, UI); const cw = ctx.measureText(S.cap).width + 3 * S.cap.length + 44; ctx.fillStyle = 'rgba(12,6,18,0.66)'; M.rrect(ctx, cx - cw / 2, (S.countdown ? 60 : 0) + top + 222 - f2 * 0.36 - 34, cw, 68, 12); ctx.fill(); ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 8; text(ctx, S.cap, cx, (S.countdown ? 60 : 0) + top + 222, font(f2, 800, UI), C.white, 'center', 3); ctx.restore();
}
// ---------------------------------------------------------------- end card
function endCard(ctx, t) {
  ctx.drawImage(BG, 0, 0);
  const p = E.outCubic(prog(t, EC - 0.05, EC + 0.35)); ctx.save(); M.zoomAbout(ctx, 1.15 - 0.15 * p, cx, H / 2); ctx.globalAlpha = p;
  text(ctx, 'GTA 6  ·  GAME OF THE YEAR 2026', cx, 330, font(38, 800, UI), C.accL, 'center', 3);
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
    text(ctx, 'waited years for GTA 6', 50, 56, font(44, 800, UI), C.accL, 'center');
    ctx.restore(); }
  text(ctx, 'Sources: PC Gamer · Dexerto · The Game Awards, 10 Dec 2026', cx, 1545, font(25, 700, UI), 'rgba(180,190,208,0.9)', 'center');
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
  ctx.fillStyle = 'rgba(12,6,18,0.9)'; M.rrect(ctx, cx - 425, BAR_Y - h / 2, 850, h, 18); ctx.fill();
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
  ...[1, 2, 3, 4, 5, 6, 7, 8].map((i) => [B(FILL0 + i * (FILL1 - FILL0) / 8), 'cup' + i, 'tick']),
  ...SHOTS.slice(1).filter((x, i) => Math.abs(SHOTS[i].t1 - x.t0) < 0.01).map((x) => CUT(x.t0)),
  ...STATES.slice(1).filter((x) => !x.hide && !SHOTS.some((sh) => Math.abs(sh.t0 - x.t) < 0.15)).map((x) => TICK(x.t)),
  [B(LOSS - 0.05), 'loss', 'thud'], [B(REVEAL), 'reveal', 'pop'],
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
    const r = d.createRadialGradient(cx, 700, 40, cx, 700, 900); r.addColorStop(0, 'rgba(255,61,139,0.14)'); r.addColorStop(1, 'rgba(255,61,139,0)'); d.fillStyle = r; d.fillRect(0, 0, W, H); },
  draw(ctx, u, t) {
    if (t < EC) {
      if (!photos(ctx, t)) ctx.drawImage(BG, 0, 0);
      tally(ctx, t); card(ctx, t);
    } else endCard(ctx, t);
    subtitles(ctx, t);
  },
});
