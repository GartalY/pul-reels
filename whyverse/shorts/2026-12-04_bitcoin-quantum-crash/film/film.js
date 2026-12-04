// "Bitcoin crashed 14% in one day. Guess why?" — Whyverse 19:00 Baku Short, Fri 4 Dec 2026 (GUESS THE ANSWER). Pure function of time.
// Facts (2+ sources): Bitcoin fell nearly 14% on Thu 3 Dec 2026, low ~$51,000, lowest since Aug/Sept 2024 (Reuters via Daily Maverick /
// Investing.com 3 Dec; Crypto Briefing via TradingView). Crypto market below $2 trillion for the first time since Sept 2024, ~$200bn lost in
// 24 h (CoinGecko via Reuters; Crypto Briefing). Trigger: OpenAI, Anthropic, Microsoft, Google, Oracle, Apple (+ Amazon, Cloudflare) backed
// US guidance to move to post-quantum cryptography after an NSA warning (Reuters; Al Jazeera 3 Dec). Nothing was hacked (Crypto Briefing).
// Binance co-CEO: "recent advances do not pose an immediate threat to Bitcoin" (Reuters).
// Look: MARKET TERMINAL — near-black green + ONE signal-red accent, faint terminal grid, a falling red price line on the hook,
// ZOOM-PUNCH cuts (new photo punches in from 1.18x while the old one recedes), code-drawn 3-2-1 countdown ring.
// (Yesterday: stage poster violet/pink + horizontal whips. Day before: ledger obituary gold + vertical push.)
import * as M from './lib/motion.js';
const { W, H, E, prog, lerp, spring, SPRING, font, text, clamp, TAU } = M;

const TIMING = {"dur": 28.19, "lines": [{"id": "l1", "t0": 0.1, "t1": 2.453, "words": [{"w": "Bitcoin", "t": 0.13, "key": true, "br": false}, {"w": "crashed", "t": 0.575, "key": false, "br": false}, {"w": "14%", "t": 1.021, "key": true, "br": false}, {"w": "in", "t": 1.728, "key": false, "br": false}, {"w": "one", "t": 1.911, "key": false, "br": false}, {"w": "day.", "t": 2.147, "key": false, "br": false}]}, {"id": "l2", "t0": 3.0, "t1": 4.457, "words": [{"w": "What", "t": 3.03, "key": false, "br": false}, {"w": "caused", "t": 3.289, "key": false, "br": false}, {"w": "it?", "t": 3.642, "key": false, "br": false}, {"w": "Your", "t": 3.823, "key": false, "br": false}, {"w": "guess?", "t": 4.081, "key": true, "br": false}]}, {"id": "l3", "t0": 8.25, "t1": 9.865, "words": [{"w": "Not", "t": 8.28, "key": false, "br": false}, {"w": "a", "t": 8.56, "key": false, "br": false}, {"w": "hack.", "t": 8.716, "key": true, "br": false}, {"w": "Not", "t": 9.079, "key": false, "br": false}, {"w": "a", "t": 9.359, "key": false, "br": false}, {"w": "ban.", "t": 9.515, "key": true, "br": false}]}, {"id": "l4", "t0": 10.5, "t1": 14.575, "words": [{"w": "Apple,", "t": 10.53, "key": true, "br": false}, {"w": "Google", "t": 10.901, "key": true, "br": false}, {"w": "and", "t": 11.308, "key": false, "br": false}, {"w": "Microsoft", "t": 11.551, "key": true, "br": true}, {"w": "backed", "t": 12.12, "key": false, "br": false}, {"w": "a", "t": 12.527, "key": false, "br": false}, {"w": "warning", "t": 12.662, "key": false, "br": false}, {"w": "about", "t": 13.123, "key": false, "br": false}, {"w": "quantum", "t": 13.475, "key": true, "br": false}, {"w": "computers.", "t": 13.936, "key": false, "br": false}]}, {"id": "l5", "t0": 15.0, "t1": 18.826, "words": [{"w": "Future", "t": 15.03, "key": false, "br": false}, {"w": "quantum", "t": 15.45, "key": true, "br": false}, {"w": "machines", "t": 15.927, "key": false, "br": true}, {"w": "could", "t": 16.459, "key": false, "br": false}, {"w": "one", "t": 16.823, "key": false, "br": false}, {"w": "day", "t": 17.075, "key": false, "br": false}, {"w": "break", "t": 17.327, "key": false, "br": false}, {"w": "today's", "t": 17.692, "key": false, "br": false}, {"w": "encryption.", "t": 18.112, "key": true, "br": false}]}, {"id": "l6", "t0": 19.5, "t1": 22.7, "words": [{"w": "Crypto", "t": 19.53, "key": false, "br": false}, {"w": "lost", "t": 20.004, "key": false, "br": false}, {"w": "about", "t": 20.352, "key": false, "br": true}, {"w": "$200", "t": 20.763, "key": true, "br": false}, {"w": "billion", "t": 21.428, "key": true, "br": false}, {"w": "in", "t": 21.965, "key": false, "br": false}, {"w": "a", "t": 22.187, "key": false, "br": false}, {"w": "day.", "t": 22.345, "key": false, "br": false}]}, {"id": "l7", "t0": 23.5, "t1": 25.486, "words": [{"w": "Like", "t": 23.53, "key": true, "br": false}, {"w": "and", "t": 23.81, "key": false, "br": false}, {"w": "follow", "t": 24.04, "key": true, "br": false}, {"w": "Whyverse", "t": 24.422, "key": true, "br": false}, {"w": "for", "t": 24.906, "key": false, "br": false}, {"w": "more.", "t": 25.136, "key": false, "br": false}]}]};
const PHOTOS = {"coins": {"src": "img/btc_1204_coins.jpg", "credit": "Erling L\u00f8ken Andersen / Unsplash"}, "redchart": {"src": "img/btc_1204_redchart.jpg", "credit": "lonely blue / Unsplash"}, "phone": {"src": "img/btc_1204_phone.jpg", "credit": "Amirali Parsa / Unsplash"}, "padlock": {"src": "img/btc_1204_padlock.jpg", "credit": "FlyD / Unsplash"}, "applepark": {"src": "img/btc_1204_applepark.jpg", "credit": "Carles Rabada / Unsplash"}, "google": {"src": "img/btc_1204_wm4.jpg", "credit": "Runner1928 / CC BY-SA 3.0"}, "ms": {"src": "img/btc_1204_wm5.jpg", "credit": "Jiaqian AirplaneFan / CC BY 3.0"}, "nsa": {"src": "img/btc_1204_wm2.jpg", "credit": "National Security Agency / public domain"}, "quantum": {"src": "img/btc_1204_quantum.jpg", "credit": "Planet Volumes / Unsplash (3D render)"}, "code": {"src": "img/btc_1204_code.jpg", "credit": "Ilya Pavlov / Unsplash"}, "nsa2": {"src": "img/btc_1204_wm1.jpg", "credit": "Trevor Paglen / CC0"}, "goldbtc": {"src": "img/btc_1204_goldbtc.jpg", "credit": "Traxer / Unsplash"}, "station": {"src": "img/btc_1204_station.jpg", "credit": "Behnam Norouzi / Unsplash"}};
const BEAT = {"offset": 0.00297, "period": 0.666635};
const SHOTS = [{"k": "coins", "t0": 0, "t1": 1.25, "z": [1.0, 1.14], "fx": 0.5, "fy": 0.55}, {"k": "redchart", "t0": 1.25, "t1": 3.0, "z": [1.0, 1.12], "fx": 0.5, "fy": 0.5}, {"k": "phone", "t0": 3.0, "t1": 4.6, "z": [1.0, 1.1], "fx": 0.45, "fy": 0.4}, {"k": "cd", "t0": 4.6, "t1": 8.15, "z": [1, 1], "fx": 0.5, "fy": 0.5}, {"k": "padlock", "t0": 8.15, "t1": 10.45, "z": [1.0, 1.12], "fx": 0.62, "fy": 0.4}, {"k": "applepark", "t0": 10.45, "t1": 11.25, "z": [1.0, 1.12], "fx": 0.45, "fy": 0.5}, {"k": "google", "t0": 11.25, "t1": 11.9, "z": [1.0, 1.1], "fx": 0.5, "fy": 0.5}, {"k": "ms", "t0": 11.9, "t1": 12.55, "z": [1.65, 1.75], "fx": 0.55, "fy": 0.0}, {"k": "nsa", "t0": 12.55, "t1": 13.4, "z": [1.0, 1.12], "fx": 0.5, "fy": 0.5}, {"k": "quantum", "t0": 13.4, "t1": 15.0, "z": [1.0, 1.12], "fx": 0.5, "fy": 0.5}, {"k": "code", "t0": 15.0, "t1": 17.2, "z": [1.0, 1.12], "fx": 0.4, "fy": 0.5}, {"k": "nsa2", "t0": 17.2, "t1": 19.45, "z": [1.0, 1.12], "fx": 0.5, "fy": 0.5}, {"k": "goldbtc", "t0": 19.45, "t1": 21.4, "z": [1.0, 1.14], "fx": 0.5, "fy": 0.4}, {"k": "station", "t0": 21.4, "t1": 23.25, "z": [1.15, 1.28], "fx": 0.6, "fy": 0.62}];
const STATES_IN = [{"at": null, "big": "−14%", "cap": "BITCOIN · ONE DAY · GUESS WHY?"}, {"at": 3.0, "big": "WHY?", "white": true, "cap": "YOUR GUESS? COMMENT BELOW"}, {"at": 4.6, "big": "", "hide": true, "cap": ""}, {"at": 8.25, "big": "HACK?", "white": true, "cap": "NO — NOTHING WAS HACKED"}, {"at": 9.06, "big": "BAN?", "white": true, "cap": "NO — NOT A BAN EITHER"}, {"at": 10.5, "big": "8 TECH GIANTS", "white": true, "cap": "APPLE · GOOGLE · MICROSOFT + 5 MORE"}, {"at": 12.6, "big": "NSA", "cap": "THEY BACKED A US WARNING ON ENCRYPTION"}, {"at": 13.45, "big": "QUANTUM", "cap": "COMPUTERS THAT COULD CRACK TODAY'S CODES"}, {"at": 15.0, "big": "NOT YET", "white": true, "cap": "A FUTURE THREAT, NOT A CURRENT ONE"}, {"at": 17.65, "big": "ENCRYPTION", "cap": "THE MATH THAT PROTECTS BITCOIN WALLETS"}, {"at": 19.5, "big": "$200B", "pre": "$", "count": 200, "post": "B", "cdur": 1.1, "cap": "CRYPTO VALUE GONE IN 24 HOURS"}, {"at": 21.45, "big": "UNDER $2T", "white": true, "cap": "WHOLE CRYPTO MARKET · FIRST TIME SINCE 2024"}];
const CD = {"ticks": [4.75, 5.75, 6.75, 7.75]};
const C = { bg: '#06100C', bg2: '#0B1A14', ink: '#06100C', acc: '#FF3344', accL: '#FF5A68', grey: '#9FB0A8', white: '#FFFFFF', grid: 'rgba(120,200,160,0.07)' };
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
  for (let x = 60; x < W; x += 120) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
  for (let y = 0; y < H; y += 120) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
  ctx.restore();
}
// ---------------------------------------------------------------- photos: full-bleed, Ken Burns, zoom-punch cuts
function shot(ctx, sh, t, extra = 1, dim = 0) {
  if (sh.k === 'cd') { countdown(ctx, t, extra); return; }
  const im = IMGS[sh.k]; if (!im) return;
  const p = prog(t, sh.t0 - 0.3, sh.t1 + 0.3); const z = sh.z[0] * (sh.z[1] / sh.z[0]) ** p * extra;
  ctx.save();
  M.cover(ctx, im, 0, 0, W, H, { fx: sh.fx, fy: sh.fy, zoom: z });
  if (dim > 0) { ctx.fillStyle = `rgba(6,16,12,${dim})`; ctx.fillRect(0, 0, W, H); }
  ctx.restore();
}
function grade(ctx) {
  const g = ctx.createLinearGradient(0, H - 900, 0, H); g.addColorStop(0, 'rgba(6,16,12,0)'); g.addColorStop(0.55, 'rgba(6,16,12,0.72)'); g.addColorStop(1, 'rgba(6,16,12,0.96)');
  ctx.fillStyle = g; ctx.fillRect(0, H - 900, W, 900);
  const g2 = ctx.createLinearGradient(0, 0, 0, 300); g2.addColorStop(0, 'rgba(6,16,12,0.7)'); g2.addColorStop(1, 'rgba(6,16,12,0)');
  ctx.fillStyle = g2; ctx.fillRect(0, 0, W, 300);
  const g3 = ctx.createLinearGradient(0, 640, 0, 1240); g3.addColorStop(0, 'rgba(6,16,12,0)'); g3.addColorStop(0.3, 'rgba(6,16,12,0.62)'); g3.addColorStop(1, 'rgba(6,16,12,0.85)');
  ctx.fillStyle = g3; ctx.fillRect(0, 640, W, 600);
  ctx.fillStyle = 'rgba(255,51,68,0.04)'; ctx.fillRect(0, 0, W, H);
}
// GUESS countdown: ring that empties each second, big 3 / 2 / 1, then "?"
function countdown(ctx, t, extra = 1) {
  ctx.save(); M.zoomAbout(ctx, extra, cx, H / 2); ctx.drawImage(BG, 0, 0); gridLines(ctx);
  const n = CD.ticks.findIndex((x, i) => t >= x && (i === CD.ticks.length - 1 || t < CD.ticks[i + 1]));
  const cy = 820, R = 250;
  ctx.lineWidth = 26; ctx.strokeStyle = 'rgba(255,255,255,0.1)'; ctx.beginPath(); ctx.arc(cx, cy, R, 0, TAU); ctx.stroke();
  if (n >= 0 && n < 3) {
    const f = clamp((t - CD.ticks[n]) / (CD.ticks[n + 1] - CD.ticks[n]));
    ctx.strokeStyle = C.acc; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(cx, cy, R, -Math.PI / 2 + TAU * f, -Math.PI / 2 + TAU); ctx.stroke();
    const k = pop(t, CD.ticks[n]); ctx.save(); ctx.translate(cx, cy); ctx.scale(k, k);
    text(ctx, String(3 - n), 0, 125, font(360, 700, D), C.white, 'center'); ctx.restore();
  } else if (n === 3) {
    const k = pop(t, CD.ticks[3]); ctx.save(); ctx.translate(cx, cy); ctx.scale(k, k);
    text(ctx, '?', 0, 125, font(360, 700, D), C.acc, 'center'); ctx.restore();
  }
  ctx.restore();
}
function photos(ctx, t) {
  const i = SHOTS.findIndex((x) => t >= x.t0 && t < x.t1); if (i < 0) return false;
  const cur = SHOTS[i], prev = SHOTS[i - 1];
  const joined = prev && Math.abs(prev.t1 - cur.t0) < 0.01;
  const p = joined ? E.outCubic(prog(t, cur.t0, cur.t0 + 0.32)) : 1;
  ctx.fillStyle = C.bg; ctx.fillRect(0, 0, W, H);
  if (p < 1) {
    // zoom-punch: the old frame recedes and darkens; the new one punches in from 1.18x inside a growing window
    shot(ctx, prev, t, 1 - 0.12 * p, 0.6 * p);
    const r = (H / 2) * E.outCubic(clamp(p * 1.25)), rw = r * W / H;
    ctx.save(); ctx.beginPath(); ctx.rect(cx - rw, H / 2 - r, 2 * rw, 2 * r); ctx.clip();
    shot(ctx, cur, t, 1.18 - 0.18 * p); ctx.restore();
    ctx.save(); ctx.strokeStyle = C.acc; ctx.lineWidth = 6; ctx.globalAlpha = 1 - p;
    ctx.strokeRect(cx - rw, H / 2 - r, 2 * rw, 2 * r); ctx.restore();
  } else shot(ctx, cur, t);
  if (cur.k !== 'cd') grade(ctx);
  const ph = PHOTOS[cur.k];
  if (ph && ph.credit && cur.k !== 'cd') text(ctx, 'Photo: ' + ph.credit, s.x + 14, 1545, font(22, 700, UI), 'rgba(220,230,225,0.8)', 'left');
  return true;
}
// hook ticker: a red price line falling across the top band (no text)
function ticker(ctx, t) {
  if (t > 3.0) return;
  const a = t < 2.7 ? 1 : 1 - (t - 2.7) / 0.3, p = E.outCubic(clamp(t / 1.1));
  const pts = []; for (let i = 0; i <= 40; i++) { const x = i / 40; const y = x < 0.55 ? 0.15 + 0.05 * Math.sin(i * 1.7) : 0.15 + (x - 0.55) / 0.45 * 0.8 + 0.04 * Math.sin(i * 2.3); pts.push([x, y]); }
  const x0 = 80, x1 = W - 80, y0 = 330, y1 = 640;
  const vis = pts.filter(([x]) => x <= p); if (!vis.length) return;
  ctx.save(); ctx.globalAlpha = a; ctx.strokeStyle = C.acc; ctx.lineWidth = 9; ctx.lineJoin = 'round'; ctx.shadowColor = 'rgba(255,51,68,0.6)'; ctx.shadowBlur = 18;
  ctx.beginPath(); vis.forEach(([x, y], j) => { const X = lerp(x0, x1, x), Y = lerp(y0, y1, y); j ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y); }); ctx.stroke();
  const last = vis[vis.length - 1]; ctx.beginPath(); ctx.arc(lerp(x0, x1, last[0]), lerp(y0, y1, last[1]), 16, 0, TAU); ctx.fillStyle = C.acc; ctx.fill();
  ctx.restore();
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
    const f = M.fitSize(ctx, st.big, 700, D, W - 2 * s.x - 40, 210);
    ctx.translate(cx, top + 120); ctx.scale(sc, sc); ctx.shadowColor = 'rgba(0,0,0,0.85)'; ctx.shadowBlur = 34;
    text(ctx, str, 0, 75, font(f, 700, D), st.white ? C.white : C.accL, 'center'); ctx.restore(); };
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
  text(ctx, 'BITCOIN −14%  ·  THE QUANTUM SCARE', cx, 330, font(40, 800, UI), C.acc, 'center', 3);
  ctx.font = font(150, 700, D); ctx.textAlign = 'center'; ctx.fillStyle = C.white; ctx.fillText('WHYVERSE', cx, 560);
  text(ctx, 'big questions, visual answers', cx, 640, font(40, 800, UI), C.grey, 'center');
  const btn = (lab, x, y, t0, bg, fg) => { const k = pop(t, t0); if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
    ctx.fillStyle = bg; M.rrect(ctx, -200, -70, 400, 140, 70); ctx.fill(); text(ctx, lab, 0, 26, font(70, 800, UI), fg, 'center'); ctx.restore(); };
  btn('LIKE', cx - 220, 820, T('Like'), C.white, C.ink);
  btn('FOLLOW', cx + 220, 820, T('follow'), C.acc, C.white);
  const k = sp(t, T('more.') + 0.1);
  if (k > 0) { ctx.save(); ctx.globalAlpha = p * Math.min(1, k); ctx.translate(cx, 1030 + (1 - k) * 40);
    ctx.fillStyle = 'rgba(255,255,255,0.06)'; M.rrect(ctx, -470, -80, 940, 190, 20); ctx.fill(); ctx.strokeStyle = C.acc; ctx.lineWidth = 4; ctx.stroke();
    ctx.save(); ctx.translate(-390, 14); ctx.fillStyle = C.acc; ctx.fillRect(-40, -26, 80, 52); ctx.strokeStyle = C.bg; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(-40, -26); ctx.lineTo(0, 6); ctx.lineTo(40, -26); ctx.stroke(); ctx.restore();
    text(ctx, 'Send this to the friend who', 50, -4, font(44, 800, UI), C.white, 'center');
    text(ctx, 'keeps saying "buy Bitcoin"', 50, 56, font(44, 800, UI), C.accL, 'center');
    ctx.restore(); }
  text(ctx, 'Sources: Reuters · CoinGecko · Al Jazeera, 3 Dec 2026', cx, 1545, font(26, 700, UI), 'rgba(159,176,168,0.85)', 'center');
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
    const next = out[i + 1]; c.t1 = next ? Math.min(next.t0, L.t1 + (L.id === 'l2' ? 3.7 : 0.7)) : Math.min(END, L.t1 + 0.9); });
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
  ctx.fillStyle = 'rgba(5,12,9,0.9)'; M.rrect(ctx, s.x + 10, BAR_Y - h / 2, s.w - 20, h, 18); ctx.fill();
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
  ...SHOTS.slice(1).filter((x, i) => Math.abs(SHOTS[i].t1 - x.t0) < 0.01 && x.k !== 'cd' && SHOTS[i].k !== 'cd').map((x) => CUT(x.t0)),
  ...STATES.slice(1).filter((x) => !x.hide).map((x) => TICK(x.t)),
  ...CD.ticks.slice(0, 3).map((x, j) => [B(x), 'cd' + j, 'tick']),
  [B(CD.ticks[3]), 'reveal', 'bell'],
  [B(EC - 0.05), 'end', 'whoosh', { len: 0.3, from: 600, to: 1500 }], [B(T('Like')), 'LIKE', 'click'], [B(T('follow')), 'FOLLOW', 'pop'], [B(T('more.') + 0.1), 'send', 'click'],
];
const images = {}; for (const k of Object.keys(PHOTOS)) images[k] = PHOTOS[k].src;
M.film({
  fonts: [font(40, 700, D), font(40, 800, UI)], samples: 5, images, hits: HITS,
  init(ctx, IMG) { IMGS = IMG;
    BG = document.createElement('canvas'); BG.width = W; BG.height = H; const d = BG.getContext('2d');
    const g = d.createLinearGradient(0, 0, 0, H); g.addColorStop(0, C.bg); g.addColorStop(1, C.bg2); d.fillStyle = g; d.fillRect(0, 0, W, H);
    const r = d.createRadialGradient(cx, 820, 40, cx, 820, 900); r.addColorStop(0, 'rgba(255,51,68,0.16)'); r.addColorStop(1, 'rgba(255,51,68,0)'); d.fillStyle = r; d.fillRect(0, 0, W, H); },
  draw(ctx, u, t) {
    if (t < EC) { if (!photos(ctx, t)) ctx.drawImage(BG, 0, 0); ticker(ctx, t); card(ctx, t); }
    else endCard(ctx, t);
    subtitles(ctx, t);
  },
});
