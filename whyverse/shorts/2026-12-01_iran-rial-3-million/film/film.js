// "Iran's rial hits a record low: 3,000,000 for one US dollar" — Whyverse 19:00 Baku trend Short, Tue 1 Dec 2026. Pure function of time.
// Facts (2+ sources each): open-market rial ~3,000,000 per US dollar on Sun 29 Nov 2026, record low, tracker Bonbast (anewz 1 Dec;
// 10 Things/AP 1 Dec; GSM Global News 30 Nov; Reuters via Times of Israel 29 Nov). Record 1.31 million on 15 Dec 2025 (Iran International;
// intellinews "IRR1.31mn"; Star Tribune/AP "1.3 million"). Passed 2 million in Aug 2026 (Adnkronos 24 Aug; Business Today 24 Aug;
// Gulf News). 1.31M / 3.0M = 0.437 -> rial savings lost ~56% of their dollar value.
// Look: EXCHANGE BOARD — near-black green, ONE mint accent (+ red only for the RECORD LOW stamp), Inter Display numbers on a split-flap
// board that flips like an exchange-office board; full-bleed photos with ZOOM-THROUGH cuts (yesterday: saffron seat map, horizontal whips).
import * as M from './lib/motion.js';
const { W, H, E, prog, lerp, spring, SPRING, font, text, hash01, clamp, TAU } = M;

const TIMING = {"dur": 25.1, "lines": [{"id": "l1", "t0": 0.1, "t1": 2.816, "words": [{"w": "3", "t": 0.13, "key": true}, {"w": "million", "t": 0.536, "key": true}, {"w": "rials,", "t": 1.068, "key": true}, {"w": "for", "t": 1.496, "key": false}, {"w": "one", "t": 1.777, "key": false}, {"w": "US", "t": 2.058, "key": false}, {"w": "dollar.", "t": 2.277, "key": true}]}, {"id": "l2", "t0": 3.5, "t1": 7.026, "words": [{"w": "Iran's", "t": 3.53, "key": true}, {"w": "currency,", "t": 3.897, "key": false}, {"w": "the", "t": 4.453, "key": false}, {"w": "rial,", "t": 4.707, "key": true}, {"w": "just", "t": 5.037, "key": false}, {"w": "hit", "t": 5.347, "key": false}, {"w": "its", "t": 5.601, "key": false}, {"w": "lowest", "t": 5.855, "key": true}, {"w": "level", "t": 6.278, "key": false}, {"w": "ever.", "t": 6.645, "key": true}]}, {"id": "l3", "t0": 7.75, "t1": 10.558, "words": [{"w": "A", "t": 7.78, "key": false}, {"w": "year", "t": 7.905, "key": true}, {"w": "ago,", "t": 8.179, "key": false}, {"w": "a", "t": 8.42, "key": false}, {"w": "dollar", "t": 8.545, "key": false}, {"w": "cost", "t": 8.919, "key": false}, {"w": "1.3", "t": 9.193, "key": true}, {"w": "million.", "t": 10.065, "key": true}]}, {"id": "l4", "t0": 11.25, "t1": 12.716, "words": [{"w": "In", "t": 11.28, "key": false}, {"w": "August,", "t": 11.476, "key": true}, {"w": "2", "t": 11.917, "key": true}, {"w": "million.", "t": 12.169, "key": true}]}, {"id": "l5", "t0": 13.25, "t1": 14.464, "words": [{"w": "Now,", "t": 13.28, "key": true}, {"w": "3", "t": 13.552, "key": true}, {"w": "million.", "t": 13.917, "key": true}]}, {"id": "l6", "t0": 15.25, "t1": 18.566, "words": [{"w": "Rial", "t": 15.28, "key": false}, {"w": "savings", "t": 15.565, "key": true}, {"w": "have", "t": 16.006, "key": false}, {"w": "lost", "t": 16.292, "key": false}, {"w": "more", "t": 16.577, "key": false}, {"w": "than", "t": 16.862, "key": false}, {"w": "half", "t": 17.148, "key": true}, {"w": "their", "t": 17.433, "key": false}, {"w": "dollar", "t": 17.77, "key": false}, {"w": "value.", "t": 18.159, "key": false}]}, {"id": "l7", "t0": 19.5, "t1": 21.462, "words": [{"w": "Like", "t": 19.53, "key": true}, {"w": "and", "t": 19.807, "key": false}, {"w": "follow", "t": 20.033, "key": true}, {"w": "Whyverse", "t": 20.41, "key": true}, {"w": "for", "t": 20.888, "key": false}, {"w": "more.", "t": 21.115, "key": false}]}]};
const PHOTOS = {"note10k": {"src": "img/note10k.jpg", "credit": "Parsa 2au (public domain)"}, "dollar": {"src": "img/dollar.jpg", "credit": "US Government (public domain)"}, "azadi": {"src": "img/azadi.jpg", "credit": "Bernard Gagnon / CC BY-SA 4.0"}, "note1k": {"src": "img/note1k.jpg", "credit": "Parsa 2au (public domain)"}, "bazaar12": {"src": "img/bazaar12.jpg", "credit": "Antoine Taveneaux / CC BY-SA 4.0"}, "oldbazaar": {"src": "img/oldbazaar.jpg", "credit": "Babak Farrokhi / CC BY 2.0"}, "ferdowsi": {"src": "img/ferdowsi.jpg", "credit": "GTVM92 / CC BY-SA 4.0"}, "skyline": {"src": "img/skyline.jpg", "credit": "Julia Maudlin / CC BY 2.0"}, "bankmuseum": {"src": "img/bankmuseum.jpg", "credit": "ZarlokX / CC BY-SA 4.0"}};
const BEAT = {"offset": 0.00034, "period": 0.714345};
const SHOTS = [{"k": "note10k", "t0": 0, "t1": 1.6769999999999998, "z": [1.05, 1.15], "fx": 0.75, "fy": 0.5}, {"k": "dollar", "t0": 1.6769999999999998, "t1": 3.4, "z": [1.0, 1.12], "fx": 0.5, "fy": 0.5}, {"k": "azadi", "t0": 3.4, "t1": 5.2, "z": [1.0, 1.12], "fx": 0.45, "fy": 0.5}, {"k": "note1k", "t0": 5.2, "t1": 7.65, "z": [1.0, 1.12], "fx": 0.3, "fy": 0.5}, {"k": "bazaar12", "t0": 7.65, "t1": 9.35, "z": [1.0, 1.12], "fx": 0.5, "fy": 0.5}, {"k": "oldbazaar", "t0": 9.35, "t1": 11.15, "z": [1.0, 1.1], "fx": 0.5, "fy": 0.6}, {"k": "ferdowsi", "t0": 11.15, "t1": 13.15, "z": [1.0, 1.12], "fx": 0.4, "fy": 0.5}, {"k": "skyline", "t0": 13.15, "t1": 15.15, "z": [1.0, 1.12], "fx": 0.5, "fy": 0.3}, {"k": "bankmuseum", "t0": 15.15, "t1": 19.25, "z": [1.0, 1.14], "fx": 0.35, "fy": 0.55}];
const C = { bg: '#0A1210', bg2: '#13201C', ink: '#0A1210', acc: '#3EE6A0', accL: '#7CF5C0', red: '#FF4D4D', grey: '#A9B8B2', white: '#FFFFFF',
  flap: '#16211E', flap2: '#1E2B27' };
const D = 'Display', UI = 'UI';
const s = M.FORMAT.safe, cx = W / 2;
const sp = (t, t0, cfg = SPRING.snappy) => (t < t0 ? 0 : spring(t - t0, cfg));
const pop = (t, t0) => Math.min(1.08, sp(t, t0, SPRING.bouncy));
const T = (w, n = 0) => { const m = TIMING.lines.flatMap((l) => l.words).filter((x) => x.w === w); return m[n] ? m[n].t : 0; };
const LT = (id) => TIMING.lines.find((l) => l.id === id);
const END = TIMING.dur;
const B = (t) => (t - BEAT.offset) / BEAT.period;
const BAR_Y = 1390;
const EC = LT('l7').t0 - 0.25;
let IMGS = {}, BG = null;

// ---------------------------------------------------------------- key times
const tShrink = LT('l2').t0 - 0.2;            // board travels from hero (centre) to the top
const tRecord = T('lowest') - 0.05;
const tYear = T('year') - 0.05, tAug = T('2') - 0.1, tNow = T('3', 1) - 0.1;
const tChartIn = tAug - 0.25, tChart1 = LT('l6').t0 - 0.1;
const tSave = LT('l6').t0 - 0.1, tHalf = T('half') - 0.1;

// ---------------------------------------------------------------- photos: full-bleed, Ken Burns, zoom-through cut
function shot(ctx, sh, t, extra = 1, alpha = 1) {
  const im = IMGS[sh.k]; if (!im) return;
  const p = prog(t, sh.t0 - 0.3, sh.t1 + 0.4); const z = sh.z[0] * (sh.z[1] / sh.z[0]) ** p * extra;
  ctx.save(); ctx.globalAlpha = alpha;
  M.cover(ctx, im, 0, 0, W, H, { fx: sh.fx, fy: sh.fy, zoom: z });
  ctx.restore();
}
function grade(ctx) {
  const g = ctx.createLinearGradient(0, H - 900, 0, H); g.addColorStop(0, 'rgba(10,18,16,0)'); g.addColorStop(0.55, 'rgba(10,18,16,0.75)'); g.addColorStop(1, 'rgba(10,18,16,0.96)');
  ctx.fillStyle = g; ctx.fillRect(0, H - 900, W, 900);
  const g2 = ctx.createLinearGradient(0, 0, 0, 760); g2.addColorStop(0, 'rgba(10,18,16,0.85)'); g2.addColorStop(1, 'rgba(10,18,16,0)');
  ctx.fillStyle = g2; ctx.fillRect(0, 0, W, 760);
}
function photos(ctx, t) {
  const i = SHOTS.findIndex((x) => t >= x.t0 && t < x.t1); if (i < 0) return false;
  const cur = SHOTS[i], prev = SHOTS[i - 1];
  const joined = prev && Math.abs(prev.t1 - cur.t0) < 0.01;
  const p = joined ? E.outCubic(prog(t, cur.t0, cur.t0 + 0.28)) : 1;
  ctx.fillStyle = C.bg; ctx.fillRect(0, 0, W, H);
  if (p < 1) { shot(ctx, cur, t, 0.86 + 0.14 * p); shot(ctx, prev, t, 1 + 0.45 * p, 1 - p); }
  else shot(ctx, cur, t);
  grade(ctx);
  const cr = PHOTOS[cur.k] && PHOTOS[cur.k].credit;
  if (cr) text(ctx, 'Photo: ' + cr, s.x + 14, 1545, font(22, 700, UI), 'rgba(214,226,220,0.8)', 'left');
  return true;
}
// ---------------------------------------------------------------- split-flap board (the ONE decoration element; the running number)
const STATES = [
  { t: -1, v: '3,000,000', top: 'IRAN · 1 US DOLLAR =', bot: 'IRANIAN RIALS', chip: 'RECORD LOW', red: true },
  { t: tYear, v: '1,310,000', top: '1 US DOLLAR =', bot: 'IRANIAN RIALS', chip: 'DEC 2025' },
  { t: tAug, v: '2,000,000', top: '1 US DOLLAR =', bot: 'IRANIAN RIALS', chip: 'AUG 2026' },
  { t: tNow, v: '3,000,000', top: '1 US DOLLAR =', bot: 'IRANIAN RIALS', chip: 'NOV 2026 · RECORD' },
  { t: tSave, v: '$1.00', top: '1,310,000 RIALS WERE WORTH', bot: 'IN DECEMBER 2025', chip: 'DEC 2025' },
  { t: tHalf, v: '$0.44', top: '1,310,000 RIALS ARE WORTH', bot: 'TODAY  ·  −56%', chip: 'NOV 2026' },
];
const state = (t) => { let i = 0; STATES.forEach((x, j) => { if (t >= x.t) i = j; }); return i; };
const GLYPHS = '0123456789';
function flapChar(ctx, ch, prevCh, x, y, cw, chh, t, tc) {
  const dur = 0.34; const f = (t - tc) / dur; let show = ch, sq = 1;
  if (f < 0 && ch !== prevCh) show = prevCh;
  if (f >= 0 && f < 1 && ch !== prevCh) { const step = Math.floor((t - tc) * 30); sq = Math.abs(Math.cos(((t - tc) * 30) % 1 * Math.PI));
    show = /[0-9]/.test(ch) ? GLYPHS[Math.floor(hash01(step, Math.round(x) * 7 + 3) * 10)] : ch; if (f > 0.85) { show = ch; sq = 1; } }
  ctx.fillStyle = C.flap; M.rrect(ctx, x - cw / 2, y - chh / 2, cw, chh, 10); ctx.fill();
  ctx.fillStyle = C.flap2; M.rrect(ctx, x - cw / 2, y - chh / 2, cw, chh / 2, 10); ctx.fill();
  ctx.save(); ctx.beginPath(); ctx.rect(x - cw / 2, y - chh / 2, cw, chh); ctx.clip();
  ctx.translate(x, y); ctx.scale(1, Math.max(0.15, sq)); ctx.font = font(chh * 0.78, 700, D); ctx.textAlign = 'center'; ctx.fillStyle = C.white;
  ctx.fillText(show, 0, chh * 0.28); ctx.restore();
  ctx.fillStyle = 'rgba(0,0,0,0.55)'; ctx.fillRect(x - cw / 2, y - 2, cw, 4);
}
function board(ctx, t) {
  if (t >= EC) return;
  const d = E.inOutCubic(prog(t, tShrink, tShrink + 0.55));
  const y = lerp(840, 420, d), sc = lerp(1.0, 0.78, d);
  const i = state(t), S = STATES[i], P = STATES[Math.max(0, i - 1)], tc = S.t;
  ctx.save(); ctx.translate(cx, y); ctx.scale(sc, sc);
  const bw = 1000, bh = 400;
  ctx.fillStyle = 'rgba(8,14,12,0.92)'; M.rrect(ctx, -bw / 2, -bh / 2, bw, bh, 28); ctx.fill();
  ctx.strokeStyle = 'rgba(62,230,160,0.55)'; ctx.lineWidth = 3; ctx.stroke();
  text(ctx, S.top, 0, -bh / 2 + 66, font(46, 800, UI), C.grey, 'center', 3);
  const v = S.v, pv = (P.v.length === v.length ? P.v : v.replace(/[0-9]/g, '0'));
  const chars = v.split(''); const cw = 104, sepW = 34, chh = 170;
  const widths = chars.map((c) => (/[,.]/.test(c) ? sepW : cw + 10)); const tot = widths.reduce((a, b) => a + b, 0);
  let x = -tot / 2; const cy0 = 10;
  chars.forEach((c, k) => { const w = widths[k];
    if (/[,.]/.test(c)) { ctx.font = font(110, 700, D); ctx.fillStyle = C.white; ctx.textAlign = 'center'; ctx.fillText(c, x + w / 2, cy0 + 60); }
    else flapChar(ctx, c, i === 0 ? c : pv[k], x + w / 2, cy0, cw, chh, t, tc + k * 0.045);
    x += w; });
  text(ctx, S.bot, -bw / 2 + 50, bh / 2 - 40, font(46, 800, UI), i >= 5 ? C.acc : C.white, 'left', 3);
  ctx.font = font(32, 800, UI); const cwid = ctx.measureText(S.chip).width + 40;
  ctx.save(); if (S.red && t >= tRecord) { const kk = 1 + 0.18 * M.wobble(t - tRecord, 3, 7); ctx.translate(bw / 2 - 40 - cwid / 2, bh / 2 - 54); ctx.scale(kk, kk); ctx.translate(-(bw / 2 - 40 - cwid / 2), -(bh / 2 - 54)); }
  ctx.fillStyle = S.red ? C.red : C.acc; M.rrect(ctx, bw / 2 - 40 - cwid, bh / 2 - 82, cwid, 56, 28); ctx.fill();
  text(ctx, S.chip, bw / 2 - 40 - cwid / 2, bh / 2 - 42, font(32, 800, UI), S.red ? C.white : C.ink, 'center'); ctx.restore();
  ctx.restore();
}
// ---------------------------------------------------------------- growing line chart (over l4, full graphic in l5)
const PTS = [{ d: 'DEC 2025', v: 1.31 }, { d: 'AUG 2026', v: 2.0 }, { d: '29 NOV 2026', v: 3.0 }];
function chart(ctx, t) {
  if (t < tChartIn || t >= tChart1) return;
  const a = clamp(Math.min((t - tChartIn) / 0.25, (tChart1 - t) / 0.2)); ctx.save(); ctx.globalAlpha = a;
  const x0 = s.x + 130, x1 = W - s.x - 100, y0 = 1170, y1 = 760;
  const X = (i) => lerp(x0, x1, i / 2), Y = (v) => lerp(y0, y1, (v - 1) / 2);
  ctx.fillStyle = 'rgba(8,14,12,0.85)'; M.rrect(ctx, s.x + 20, 690, W - 2 * s.x - 40, 580, 24); ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.12)'; ctx.lineWidth = 2;
  [1, 2, 3].forEach((v) => { ctx.beginPath(); ctx.moveTo(x0 - 20, Y(v)); ctx.lineTo(x1 + 30, Y(v)); ctx.stroke();
    text(ctx, v + 'M', x0 - 40, Y(v) + 10, font(28, 800, UI), C.grey, 'right'); });
  const segT = [tChartIn, tAug, tNow];
  ctx.strokeStyle = C.acc; ctx.lineWidth = 10; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(X(0), Y(PTS[0].v));
  for (let i = 1; i < 3; i++) { const p = E.outCubic(prog(t, segT[i], segT[i] + 0.45)); if (p <= 0) break;
    ctx.lineTo(lerp(X(i - 1), X(i), p), lerp(Y(PTS[i - 1].v), Y(PTS[i].v), p)); }
  ctx.stroke();
  PTS.forEach((pt, i) => { const k = pop(t, segT[i] + (i ? 0.4 : 0)); if (k <= 0) return;
    ctx.save(); ctx.translate(X(i), Y(pt.v)); ctx.scale(k, k); ctx.beginPath(); ctx.arc(0, 0, i === 2 ? 22 : 16, 0, TAU); ctx.fillStyle = i === 2 ? C.red : C.acc; ctx.fill(); ctx.restore();
    text(ctx, pt.d, X(i), y0 + 70, font(28, 800, UI), C.white, i === 0 ? 'left' : i === 2 ? 'right' : 'center'); });
  ctx.restore();
}
// ---------------------------------------------------------------- savings bar under the board (l6): 100% -> 44%
function savings(ctx, t) {
  if (t < tSave + 0.3 || t >= EC) return;
  const a = clamp(Math.min((t - tSave - 0.3) / 0.2, (EC - t) / 0.15)); ctx.save(); ctx.globalAlpha = a;
  const bw = 780, x = cx - bw / 2, y = 960;
  const f = lerp(1, 0.437, E.inOutCubic(prog(t, tHalf, tHalf + 0.8)));
  ctx.fillStyle = 'rgba(8,14,12,0.85)'; M.rrect(ctx, x - 20, y - 20, bw + 40, 110, 20); ctx.fill();
  ctx.fillStyle = 'rgba(255,77,77,0.35)'; M.rrect(ctx, x, y, bw, 70, 12); ctx.fill();
  ctx.fillStyle = C.acc; M.rrect(ctx, x, y, bw * f, 70, 12); ctx.fill();
  ctx.restore();
}
// ---------------------------------------------------------------- end card
function endCard(ctx, t) {
  ctx.drawImage(BG, 0, 0);
  for (let i = 0; i < 18; i++) { const f = t - EC; const y = 200 + hash01(i, 31) * 1500, v = 30 + hash01(i, 32) * 70;
    const x = ((f * v + hash01(i, 33) * W * 1.4) % (W + 300)) - 150; ctx.save(); ctx.translate(x, y + Math.sin(f * 2 + i) * 14); ctx.rotate(hash01(i, 34) - 0.5);
    ctx.fillStyle = 'rgba(62,230,160,0.10)'; M.rrect(ctx, -60, -28, 120, 56, 6); ctx.fill(); ctx.restore(); }
  const p = E.inOutCubic(prog(t, EC - 0.05, EC + 0.3)); ctx.save(); ctx.translate(0, (1 - p) * 120); ctx.globalAlpha = p;
  ctx.font = font(150, 700, D); ctx.textAlign = 'center'; ctx.fillStyle = C.white; ctx.fillText('WHYVERSE', cx, 560);
  text(ctx, 'big questions, visual answers', cx, 640, font(40, 800, UI), C.grey, 'center');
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
    text(ctx, 'who complains about prices', 50, 56, font(46, 800, UI), C.accL, 'center');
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
    if (c.words.length <= 2 && sameLine && p.words.length + c.words.length <= 7) { p.words = p.words.concat(c.words); out.splice(i, 1); } }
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
  ctx.fillStyle = 'rgba(6,12,10,0.9)'; M.rrect(ctx, s.x + 10, BAR_Y - h / 2, s.w - 20, h, 18); ctx.fill();
  lines.forEach(([a, b], li) => {
    const lw = widths.slice(a, b).reduce((p, q) => p + q, 0) + gap * (b - a - 1); let x = cx - lw / 2;
    const y = BAR_Y - h / 2 + 20 + lh * li + 52;
    for (let i = a; i < b; i++) { const w = c.words[i]; ctx.fillStyle = w.key ? C.accL : C.white; ctx.textAlign = 'left'; ctx.fillText(w.w, x, y); x += widths[i] + gap; }
  });
}
const CUT = (t) => [B(t), 'cut', 'whoosh', { len: 0.2, from: 900, to: 2200 }];
const FLIP = (t) => [B(t), 'flip', 'tick'];
const HITS = [
  [B(0.03), 'hook', 'thud'],
  ...SHOTS.slice(1).filter((x, i) => Math.abs(SHOTS[i].t1 - x.t0) < 0.01).map((x) => CUT(x.t0)),
  [B(tRecord), 'record', 'thud'], FLIP(tYear), FLIP(tAug), FLIP(tNow), [B(tNow + 0.45), 'peak', 'bell'],
  FLIP(tSave), FLIP(tHalf), [B(tHalf + 0.8), 'half', 'pop'],
  [B(EC - 0.05), 'end', 'whoosh', { len: 0.3, from: 600, to: 1800 }], [B(T('Like')), 'LIKE', 'click'], [B(T('follow')), 'FOLLOW', 'pop'], [B(T('more.') + 0.1), 'send', 'click'],
];
const images = {}; for (const k of Object.keys(PHOTOS)) images[k] = PHOTOS[k].src;
M.film({
  fonts: [font(40, 700, D), font(40, 800, UI)], samples: 5, images, hits: HITS,
  init(ctx, IMG) { IMGS = IMG;
    BG = document.createElement('canvas'); BG.width = W; BG.height = H; const d = BG.getContext('2d');
    const g = d.createLinearGradient(0, 0, 0, H); g.addColorStop(0, C.bg); g.addColorStop(1, C.bg2); d.fillStyle = g; d.fillRect(0, 0, W, H);
    d.strokeStyle = 'rgba(62,230,160,0.06)'; d.lineWidth = 2; for (let y = 0; y < H; y += 64) { d.beginPath(); d.moveTo(0, y); d.lineTo(W, y); d.stroke(); } },
  draw(ctx, u, t) {
    if (t < EC) {
      if (!photos(ctx, t)) ctx.drawImage(BG, 0, 0);
      chart(ctx, t); savings(ctx, t); board(ctx, t);
    } else endCard(ctx, t);
    subtitles(ctx, t);
  },
});
