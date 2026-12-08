// "Tesla's record $168 billion loss: SpaceX merger talks collapse" — Whyverse 19:00 Baku Short, Tue 8 Dec 2026. Pure function of time.
// Facts (2+ sources each): talks ended Mon 7 Dec 2026, committees "unable to reach agreement on the terms, including … valuation" (8-K via Electrek,
// CEO Economy, Fortune); Tesla closed −10.4% (StockTitan 10.36%, TECHi, IBTimes AU); ~$168B market value lost (Yahoo Finance, IBTimes AU, TECHi),
// the largest one-day loss in Tesla's history by market value (Yahoo Finance, IBTimes AU); combined ~$3.5 trillion (Fortune; TECHi 1.48T + 2.01T);
// would have been the largest corporate merger on record (IBTimes AU, Electrek, Fortune). Musk is CEO of both and was recused (TECHi).
// Look: RED TAPE — deep ink-navy + ONE signal red (#FF4B3E), a persistent TSLA tape at the top whose line falls (0 → −10.4%),
// vertical DROP cuts (B falls in from above while A is pushed down, red seam), two pills that split, a stacking value tower, a torn price tag.
// (Yesterday: ballot ledger near-black/lime, timeline push; 6 Dec cipher crack charcoal/amber.)
import * as M from './lib/motion.js';
const { W, H, E, prog, lerp, spring, SPRING, font, text, clamp, TAU } = M;

const TIMING = {"dur": 26.24, "lines": [{"id": "l1", "t0": 0.1, "t1": 3.635, "words": [{"w": "$168", "t": 0.13, "key": true, "br": false}, {"w": "billion.", "t": 1.437, "key": true, "br": true}, {"w": "Gone", "t": 2.139, "key": false, "br": false}, {"w": "in", "t": 2.575, "key": false, "br": false}, {"w": "one", "t": 2.852, "key": false, "br": false}, {"w": "day.", "t": 3.209, "key": false, "br": false}]}, {"id": "l2", "t0": 4.0, "t1": 6.368, "words": [{"w": "That's", "t": 4.03, "key": false, "br": false}, {"w": "Tesla's", "t": 4.39, "key": true, "br": false}, {"w": "biggest", "t": 4.804, "key": true, "br": false}, {"w": "one-day", "t": 5.275, "key": false, "br": false}, {"w": "loss", "t": 5.69, "key": false, "br": false}, {"w": "ever.", "t": 5.994, "key": true, "br": false}]}, {"id": "l3", "t0": 7.0, "t1": 11.672, "words": [{"w": "Tesla", "t": 7.03, "key": false, "br": false}, {"w": "and", "t": 7.45, "key": false, "br": false}, {"w": "SpaceX,", "t": 7.741, "key": true, "br": false}, {"w": "both", "t": 8.249, "key": false, "br": false}, {"w": "led", "t": 8.605, "key": false, "br": false}, {"w": "by", "t": 8.896, "key": false, "br": false}, {"w": "Elon", "t": 9.122, "key": false, "br": false}, {"w": "Musk,", "t": 9.478, "key": true, "br": false}, {"w": "ended", "t": 9.856, "key": false, "br": false}, {"w": "their", "t": 10.276, "key": false, "br": false}, {"w": "merger", "t": 10.697, "key": true, "br": false}, {"w": "talks.", "t": 11.182, "key": false, "br": false}]}, {"id": "l4", "t0": 12.25, "t1": 17.817, "words": [{"w": "Together", "t": 12.28, "key": false, "br": false}, {"w": "worth", "t": 12.803, "key": false, "br": false}, {"w": "about", "t": 13.16, "key": false, "br": false}, {"w": "$3.5", "t": 13.518, "key": true, "br": false}, {"w": "trillion,", "t": 14.261, "key": true, "br": true}, {"w": "it", "t": 14.803, "key": false, "br": false}, {"w": "would", "t": 14.996, "key": false, "br": false}, {"w": "have", "t": 15.353, "key": false, "br": false}, {"w": "been", "t": 15.656, "key": false, "br": false}, {"w": "the", "t": 15.959, "key": false, "br": false}, {"w": "biggest", "t": 16.206, "key": true, "br": false}, {"w": "merger", "t": 16.674, "key": true, "br": false}, {"w": "in", "t": 17.087, "key": false, "br": false}, {"w": "history.", "t": 17.279, "key": true, "br": false}]}, {"id": "l5", "t0": 18.5, "t1": 20.411, "words": [{"w": "It", "t": 18.53, "key": false, "br": false}, {"w": "broke", "t": 18.732, "key": false, "br": false}, {"w": "on", "t": 19.108, "key": false, "br": false}, {"w": "one", "t": 19.31, "key": false, "br": false}, {"w": "thing:", "t": 19.57, "key": false, "br": false}, {"w": "price.", "t": 19.965, "key": true, "br": false}]}, {"id": "l6", "t0": 21.25, "t1": 23.236, "words": [{"w": "Like", "t": 21.28, "key": true, "br": false}, {"w": "and", "t": 21.56, "key": false, "br": false}, {"w": "follow", "t": 21.79, "key": true, "br": false}, {"w": "Whyverse", "t": 22.172, "key": true, "br": false}, {"w": "for", "t": 22.656, "key": false, "br": false}, {"w": "more.", "t": 22.886, "key": false, "br": false}]}]};
const PHOTOS = {"nasdaqtower": {"src": "img/2026-12-08_W_nasdaqtower.jpg", "credit": "Nielsoncaetanosalmeron / CC BY 4.0"}, "modely": {"src": "img/2026-12-08_W_modely.jpg", "credit": "Dllu / CC BY-SA 4.0"}, "musk24": {"src": "img/2026-12-08_W_musk24.jpg", "credit": "Wcamp9 / CC BY 4.0"}, "gigatexas": {"src": "img/2026-12-08_W_gigatexas.jpg", "credit": "Larry D. Moore / CC BY 4.0"}, "starship11": {"src": "img/2026-12-08_W_starship11.jpg", "credit": "Shujianyang / CC BY-SA 4.0"}, "musk16": {"src": "img/2026-12-08_W_musk16.jpg", "credit": "Steve Jurvetson / CC BY 2.0"}, "teslafactory": {"src": "img/2026-12-08_W_teslafactory.jpg", "credit": "Steve Jurvetson / CC BY 2.0"}, "falcon9": {"src": "img/2026-12-08_W_falcon9.jpg", "credit": "U.S. Space Force / public domain"}, "ift5": {"src": "img/2026-12-08_W_ift5.jpg", "credit": "Steve Jurvetson / CC BY 2.0"}, "cybertruck": {"src": "img/2026-12-08_W_cybertruck.jpg", "credit": "Dllu / CC BY-SA 4.0"}};
const BEAT = {"offset": 0.00079, "period": 0.681838};
const SHOTS = [{"k": "nasdaqtower", "t0": 0, "t1": 2.039, "z": [1.0, 1.12], "fx": 0.5, "fy": 0.3, "dark": 0.45}, {"k": "modely", "t0": 2.039, "t1": 4.0, "z": [1.0, 1.12], "fx": 0.45, "fy": 0.6, "dark": 0.25}, {"k": "musk24", "t0": 4.0, "t1": 7.0, "z": [1.0, 1.1], "fx": 0.5, "fy": 0.3}, {"k": "gigatexas", "t0": 7.0, "t1": 8.149, "z": [1.0, 1.12], "fx": 0.5, "fy": 0.5, "dark": 0.2}, {"k": "musk16", "t0": 8.149, "t1": 9.606, "z": [1.0, 1.1], "fx": 0.5, "fy": 0.3}, {"k": "teslafactory", "t0": 9.606, "t1": 12.25, "z": [1.0, 1.1], "fx": 0.5, "fy": 0.5, "dark": 0.62}, {"k": "falcon9", "t0": 12.25, "t1": 13.268, "z": [1.0, 1.1], "fx": 0.5, "fy": 0.45, "dark": 0.35}, {"k": "starship11", "t0": 13.268, "t1": 15.556, "z": [1.0, 1.1], "fx": 0.5, "fy": 0.45, "dark": 0.55}, {"k": "ift5", "t0": 15.556, "t1": 18.5, "z": [1.0, 1.12], "fx": 0.5, "fy": 0.5, "dark": 0.2}, {"k": "cybertruck", "t0": 18.5, "t1": 21.0, "z": [1.0, 1.1], "fx": 0.5, "fy": 0.55, "dark": 0.58}];
const STATES_IN = [{"at": null, "big": "$168 BILLION", "size": 210, "cap": "WIPED OFF TESLA IN ONE DAY"}, {"at": 2.0389999999999997, "big": "ONE DAY", "cap": "MONDAY, 7 DECEMBER 2026"}, {"at": 4.0, "big": "RECORD", "cap": "TESLA'S BIGGEST ONE-DAY LOSS IN DOLLARS"}, {"at": 7.0, "big": "TESLA + SPACEX", "white": true, "cap": "TWO MUSK COMPANIES · ONE MERGER PLAN"}, {"at": 8.149000000000001, "big": "ELON MUSK", "white": true, "cap": "CEO OF BOTH · STAYED OUT OF THE TALKS", "top": 860}, {"at": 9.606, "hide": true}, {"at": 15.556000000000001, "big": "BIGGEST MERGER EVER", "white": true, "cap": "IT WOULD HAVE BEEN · NOW IT IS OFF"}, {"at": 18.5, "hide": true}];
const C = { bg: '#0A0F1C', bg2: '#121A2E', ink: '#0A0F1C', acc: '#FF4B3E', accL: '#FF6F5E', grey: '#A9B2C6', dim: '#3A4560', white: '#FFFFFF' };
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
const SPLIT0 = SHOTS.find((x) => x.k === 'teslafactory').t0, SPLIT1 = SHOTS.find((x) => x.k === 'falcon9').t0;
const TOW0 = SPLIT1, TOW1 = SHOTS.find((x) => x.k === 'ift5').t0;
const SKIPCUT = new Set(['starship11']);
const TAG0 = SHOTS.find((x) => x.k === 'cybertruck').t0;
let IMGS = {}, BG = null;

// ---------------------------------------------------------------- TSLA tape (persistent): the day's line falls to −10.4%
// illustrative shape of the session (flat Friday close, gap down on the filing, intraday low −12.9%, close −10.4% — TECHi 7 Dec)
const PATH = [[0, 0], [0.16, 0.2], [0.2, -9.6], [0.3, -11.2], [0.42, -12.9], [0.55, -11.6], [0.68, -12.1], [0.82, -10.9], [1, -10.4]];
const pAt = (x) => { for (let i = 1; i < PATH.length; i++) if (x <= PATH[i][0]) { const [a, va] = PATH[i - 1], [b, vb] = PATH[i]; return lerp(va, vb, (x - a) / (b - a)); } return -10.4; };
const DRAW1 = 3.4;
function tape(ctx, t) {
  if (t >= EC) return;
  const X0 = s.x + 40, X1 = W - s.x - 40, Y = 150, Hh = 120, yv = (v) => Y - 10 + (-v / 13) * Hh;
  const g = E.inOutCubic(clamp(t / DRAW1));
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.85)'; ctx.shadowBlur = 14;
  text(ctx, 'TSLA', X0, Y - 44, font(40, 800, UI), C.white, 'left', 3);
  text(ctx, 'MON 7 DEC', X0 + 130, Y - 44, font(28, 700, UI), 'rgba(255,255,255,0.7)', 'left', 2);
  const v = pAt(g), shown = g < 1 ? v : -10.4;
  text(ctx, (shown < -0.05 ? '−' : '') + Math.abs(shown).toFixed(1) + '%', X1, Y - 44, font(48, 800, UI), C.accL, 'right');
  ctx.shadowBlur = 0;
  ctx.strokeStyle = 'rgba(255,255,255,0.28)'; ctx.lineWidth = 2; ctx.setLineDash([8, 10]); ctx.beginPath(); ctx.moveTo(X0, yv(0)); ctx.lineTo(X1, yv(0)); ctx.stroke(); ctx.setLineDash([]);
  ctx.strokeStyle = C.acc; ctx.lineWidth = 7; ctx.lineJoin = 'round'; ctx.beginPath();
  const N = 120; for (let i = 0; i <= N * g; i++) { const x = i / N, px = lerp(X0, X1, x), py = yv(pAt(x)); i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); }
  ctx.stroke();
  const ex = lerp(X0, X1, g), ey = yv(v), pulse = g < 1 ? 1 : 1 + 0.35 * Math.sin(t * 6);
  ctx.fillStyle = C.acc; ctx.beginPath(); ctx.arc(ex, ey, 12 * pulse, 0, TAU); ctx.fill();
  ctx.fillStyle = C.white; ctx.beginPath(); ctx.arc(ex, ey, 5, 0, TAU); ctx.fill();
  ctx.restore();
}
// ---------------------------------------------------------------- photos: full-bleed, Ken Burns, vertical DROP cuts
function shot(ctx, sh, t, dim = 0) {
  const im = IMGS[sh.k]; if (!im) return;
  const p = prog(t, sh.t0 - 0.3, sh.t1 + 0.3); const z = sh.z[0] * (sh.z[1] / sh.z[0]) ** p;
  ctx.save();
  if (sh.small) {
    ctx.save(); ctx.filter = 'blur(28px) brightness(0.55)'; M.cover(ctx, im, -60, -60, W + 120, H + 120, { fx: sh.fx, fy: sh.fy, zoom: 1.1 }); ctx.restore();
    const r = Math.min(W / im.width, 1320 / im.height) * z, w = im.width * r, h = im.height * r; ctx.drawImage(im, cx - w / 2, 640 - h / 2 + 40, w, h);
  } else M.cover(ctx, im, 0, 0, W, H, { fx: sh.fx, fy: sh.fy, zoom: z });
  if (sh.dark || dim) { ctx.fillStyle = `rgba(10,15,28,${Math.max(sh.dark || 0, dim)})`; ctx.fillRect(0, 0, W, H); }
  ctx.restore();
}
function grade(ctx) {
  const g = ctx.createLinearGradient(0, H - 900, 0, H); g.addColorStop(0, 'rgba(10,15,28,0)'); g.addColorStop(0.55, 'rgba(10,15,28,0.74)'); g.addColorStop(1, 'rgba(10,15,28,0.96)');
  ctx.fillStyle = g; ctx.fillRect(0, H - 900, W, 900);
  const g2 = ctx.createLinearGradient(0, 0, 0, 440); g2.addColorStop(0, 'rgba(10,15,28,0.9)'); g2.addColorStop(1, 'rgba(10,15,28,0)');
  ctx.fillStyle = g2; ctx.fillRect(0, 0, W, 440);
  const g3 = ctx.createLinearGradient(0, 640, 0, H); g3.addColorStop(0, 'rgba(10,15,28,0)'); g3.addColorStop(0.22, 'rgba(10,15,28,0.45)'); g3.addColorStop(0.5, 'rgba(10,15,28,0.65)'); g3.addColorStop(1, 'rgba(10,15,28,0.8)');
  ctx.fillStyle = g3; ctx.fillRect(0, 640, W, H - 640);
}
function photos(ctx, t) {
  const i = SHOTS.findIndex((x) => t >= x.t0 && t < x.t1); if (i < 0) return false;
  const cur = SHOTS[i], prev = SHOTS[i - 1];
  const joined = prev && Math.abs(prev.t1 - cur.t0) < 0.01;
  const p = joined ? E.inOutCubic(prog(t, cur.t0, cur.t0 + 0.3)) : 1;
  ctx.fillStyle = C.bg; ctx.fillRect(0, 0, W, H);
  if (p < 1) { // drop: A is pushed down while B falls in from above, both on screen; a red seam between them
    const off = H * p;
    ctx.save(); ctx.translate(0, off); shot(ctx, prev, t); ctx.restore();
    ctx.save(); ctx.translate(0, off - H); shot(ctx, cur, t); ctx.restore();
    ctx.fillStyle = C.acc; ctx.fillRect(0, off - 6, W, 12);
  } else shot(ctx, cur, t);
  grade(ctx);
  const ph = PHOTOS[cur.k];
  if (ph && ph.credit) text(ctx, 'Photo: ' + ph.credit, s.x + 14, 1545, font(22, 700, UI), 'rgba(232,236,244,0.85)', 'left');
  return true;
}
// ---------------------------------------------------------------- TESLA + SPACEX pills: approach, touch, split apart
function split(ctx, t) {
  const tEnd = T('ended'), a = E.outCubic(prog(t, SPLIT0, SPLIT0 + 0.35));
  const meet = E.inOutCubic(prog(t, SPLIT0 + 0.05, tEnd - 0.05));
  const apart = sp(t, tEnd, SPRING.bouncy);
  const gap0 = 520, gapMeet = 230, d = lerp(gap0, gapMeet, meet) + apart * 120;
  const y = 860, tilt = apart * 0.12;
  ctx.save(); ctx.globalAlpha = a;
  const pill = (lab, x, rot, fill, fg) => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.fillStyle = fill; M.rrect(ctx, -215, -80, 430, 160, 80); ctx.fill();
    text(ctx, lab, 0, 28, font(76, 700, D), fg, 'center', 2); ctx.restore(); };
  pill('TESLA', cx - d, -tilt, C.white, C.ink);
  pill('SPACEX', cx + d, tilt, C.white, C.ink);
  if (apart > 0) { // red crack between them
    ctx.strokeStyle = C.acc; ctx.lineWidth = 12; ctx.lineJoin = 'miter'; ctx.beginPath();
    const k = Math.min(1, apart); const pts = [[0, -190], [-30, -110], [26, -40], [-24, 30], [30, 100], [0, 180]];
    pts.forEach(([px, py], i) => { const yy = y + py * k; i ? ctx.lineTo(cx + px, yy) : ctx.moveTo(cx + px, yy); }); ctx.stroke();
    const la = clamp((t - tEnd - 0.15) / 0.25);
    ctx.globalAlpha = a * la; ctx.shadowColor = 'rgba(0,0,0,0.9)'; ctx.shadowBlur = 16;
    text(ctx, 'MERGER TALKS ENDED', cx, y + 300, font(64, 700, D), C.accL, 'center', 2);
    text(ctx, 'FILINGS · MONDAY 7 DEC 2026', cx, y + 370, font(36, 800, UI), C.white, 'center', 3);
  }
  ctx.restore();
}
// ---------------------------------------------------------------- value tower: Tesla ~$1.5T + SpaceX ~$2.0T stack to ~$3.5T
function tower(ctx, t) {
  const a = E.outCubic(prog(t, TOW0, TOW0 + 0.3)) * (1 - E.inCubic(prog(t, TOW1 - 0.25, TOW1)));
  const tT = T('worth'), tS = T('$3.5') - 0.25;
  const base = 1180, k = 165, wB = 520, x0 = cx - wB / 2;
  const g1 = E.outBack ? E.outBack(clamp((t - tT) / 0.45)) : E.outCubic(clamp((t - tT) / 0.45)), g2 = E.outCubic(clamp((t - tS) / 0.45));
  ctx.save(); ctx.globalAlpha = a;
  const h1 = 1.48 * k * Math.min(1.04, g1), h2 = 2.01 * k * g2;
  ctx.fillStyle = 'rgba(255,255,255,0.92)'; M.rrect(ctx, x0, base - h1, wB, h1, 14); ctx.fill();
  if (h1 > 60) text(ctx, 'TESLA', cx, base - h1 / 2 + 22, font(64, 700, D), C.ink, 'center', 2);
  if (h2 > 1) { ctx.fillStyle = C.acc; M.rrect(ctx, x0, base - h1 - h2 - 10, wB, h2, 14); ctx.fill(); }
  if (h2 > 60) text(ctx, 'SPACEX', cx, base - h1 - 10 - h2 / 2 + 22, font(64, 700, D), C.white, 'center', 2);
  const tot = 1.48 * clamp((t - tT) / 0.45) + 2.01 * clamp((t - tS) / 0.45);
  const topY = base - h1 - h2 - 40;
  ctx.shadowColor = 'rgba(0,0,0,0.9)'; ctx.shadowBlur = 20;
  if (t >= tT) text(ctx, '≈ $' + tot.toFixed(1) + ' TRILLION', cx, Math.min(topY, 760), font(84, 700, D), C.white, 'center');
  ctx.restore();
}
// ---------------------------------------------------------------- price tag that tears at "price."
function tag(ctx, t) {
  const a = E.outCubic(prog(t, TAG0, TAG0 + 0.3)), tTear = T('price.');
  const tear = sp(t, tTear, SPRING.bouncy), y = 860;
  const sw = Math.sin(t * 2.4) * 0.04 * (1 - Math.min(1, tear));
  ctx.save(); ctx.globalAlpha = a;
  const half = (side) => { ctx.save(); ctx.translate(cx + side * tear * 70, y + tear * 40); ctx.rotate(sw + side * tear * 0.16);
    ctx.beginPath(); ctx.rect(side < 0 ? -420 : 0, -230, 420, 460); ctx.clip();
    ctx.fillStyle = C.white; ctx.beginPath(); ctx.moveTo(-300, -170); ctx.lineTo(330, -170); ctx.lineTo(400, 0); ctx.lineTo(330, 170); ctx.lineTo(-300, 170); ctx.closePath(); ctx.fill();
    ctx.fillStyle = C.ink; ctx.beginPath(); ctx.arc(300, 0, 26, 0, TAU); ctx.fill();
    text(ctx, 'PRICE', -45, 44, font(150, 700, D), C.ink, 'center', 3);
    ctx.restore(); };
  half(-1); half(1);
  const la = clamp((t - tTear - 0.2) / 0.25);
  if (la > 0) { ctx.globalAlpha = a * la; ctx.shadowColor = 'rgba(0,0,0,0.9)'; ctx.shadowBlur = 16;
    text(ctx, 'NO DEAL ON VALUATION', cx, y + 330, font(56, 700, D), C.accL, 'center', 2); }
  ctx.restore();
}
// ---------------------------------------------------------------- the card: big value + caption (one text element at a time)
const STATES = STATES_IN.map((x) => ({ ...x, t: x.at === null ? -1 : x.at }));
const state = (t) => { let i = 0; STATES.forEach((x, j) => { if (t >= x.t) i = j; }); return i; };
function card(ctx, t) {
  if (t >= EC) return;
  const i = state(t), S = STATES[i];
  if (S.hide) return;
  const k = i === 0 ? 1 : E.outCubic(prog(t, S.t, S.t + 0.25));
  const top = S.top || 760;
  const f = M.fitSize(ctx, S.big, 700, D, W - 2 * s.x - 40, S.size || 200);
  ctx.save(); ctx.translate(cx + (1 - k) * 120, top + 120); ctx.globalAlpha = Math.min(1, k * 1.4); ctx.shadowColor = 'rgba(0,0,0,0.9)'; ctx.shadowBlur = 34;
  text(ctx, S.big, 0, 75 + (f - 200) * 0.3, font(f, 700, D), S.white ? C.white : C.accL, 'center'); ctx.restore();
  if (!S.cap) return;
  const ca = i === 0 ? 1 : clamp((t - S.t - 0.12) / 0.22);
  ctx.save(); ctx.globalAlpha = ca; const f2 = M.fitSize(ctx, S.cap, 800, UI, W - 2 * s.x - 60, 46, 0.03);
  ctx.shadowColor = 'rgba(0,0,0,0.9)'; ctx.shadowBlur = 16; text(ctx, S.cap, cx, top + 292, font(f2, 800, UI), C.white, 'center', 3); ctx.restore();
  const w = (W - 2 * s.x - 260) * (i === 0 ? 1 : E.outCubic(clamp((t - Math.max(0, S.t) - 0.1) / 0.35)));
  ctx.fillStyle = C.acc; ctx.fillRect(cx - w / 2, top + 318, w, 6);
}
// ---------------------------------------------------------------- end card
function endCard(ctx, t) {
  ctx.drawImage(BG, 0, 0);
  const p = E.outCubic(prog(t, EC - 0.05, EC + 0.35)); ctx.save(); M.zoomAbout(ctx, 1.15 - 0.15 * p, cx, H / 2); ctx.globalAlpha = p;
  text(ctx, 'TESLA + SPACEX  ·  TALKS ENDED 7 DEC 2026', cx, 330, font(38, 800, UI), C.accL, 'center', 3);
  text(ctx, 'WHYVERSE', cx, 520, font(150, 700, D), C.white, 'center');
  text(ctx, 'big questions, visual answers', cx, 600, font(40, 800, UI), C.grey, 'center');
  const btn = (lab, x, y, t0, bg, fg) => { const k = pop(t, t0); if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
    ctx.fillStyle = bg; M.rrect(ctx, -200, -70, 400, 140, 70); ctx.fill(); text(ctx, lab, 0, 26, font(70, 800, UI), fg, 'center'); ctx.restore(); };
  btn('LIKE', cx - 220, 790, T('Like'), C.white, C.ink);
  btn('FOLLOW', cx + 220, 790, T('follow'), C.acc, C.white);
  const k = sp(t, T('more.') + 0.1);
  if (k > 0) { ctx.save(); ctx.globalAlpha = p * Math.min(1, k); ctx.translate(cx, 1010 + (1 - k) * 40);
    ctx.fillStyle = 'rgba(255,255,255,0.06)'; M.rrect(ctx, -470, -80, 940, 190, 20); ctx.fill(); ctx.strokeStyle = C.acc; ctx.lineWidth = 4; ctx.stroke();
    ctx.save(); ctx.translate(-390, 14); ctx.fillStyle = C.acc; ctx.fillRect(-40, -26, 80, 52); ctx.strokeStyle = C.bg; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(-40, -26); ctx.lineTo(0, 6); ctx.lineTo(40, -26); ctx.stroke(); ctx.restore();
    text(ctx, 'Send this to the friend who', 50, -4, font(44, 800, UI), C.white, 'center');
    text(ctx, 'checks Tesla stock every day', 50, 56, font(44, 800, UI), C.accL, 'center');
    ctx.restore(); }
  text(ctx, 'Sources: Yahoo Finance · IBTimes · Fortune · Electrek · 7 Dec 2026', cx, 1545, font(25, 700, UI), 'rgba(169,178,198,0.9)', 'center');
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
  ctx.fillStyle = 'rgba(8,10,9,0.9)'; M.rrect(ctx, s.x + 10, BAR_Y - h / 2, s.w - 20, h, 18); ctx.fill();
  lines.forEach(([a, b], li) => {
    const lw = widths.slice(a, b).reduce((p, q) => p + q, 0) + gap * (b - a - 1); let x = cx - lw / 2;
    const y = BAR_Y - h / 2 + 20 + lh * li + 52;
    for (let i = a; i < b; i++) { const w = c.words[i]; ctx.fillStyle = w.key ? C.accL : C.white; ctx.textAlign = 'left'; ctx.fillText(w.w, x, y); x += widths[i] + gap; }
  });
}
const CUT = (t) => [B(t), 'cut', 'whoosh', { len: 0.22, from: 600, to: 1600 }];
const TICK = (t) => [B(t), 'value', 'tick'];
const HITS = [
  [B(0.03), 'hook', 'thud'],
  ...SHOTS.slice(1).filter((x, i) => Math.abs(SHOTS[i].t1 - x.t0) < 0.01).map((x) => CUT(x.t0)),
  ...STATES.slice(1).filter((x) => !x.hide && !SHOTS.some((sh) => Math.abs(sh.t0 - x.t) < 0.15)).map((x) => TICK(x.t)),
  [B(T('ended')), 'split', 'thud'],
  [B(T('worth')), 'tesla', 'pop'], [B(T('$3.5') - 0.25), 'spacex', 'pop'],
  [B(T('price.')), 'tear', 'click'],
  [B(EC - 0.05), 'end', 'whoosh', { len: 0.3, from: 600, to: 1500 }], [B(T('Like')), 'LIKE', 'click'], [B(T('follow')), 'FOLLOW', 'pop'], [B(T('more.') + 0.1), 'send', 'click'],
];
const images = {}; for (const k of Object.keys(PHOTOS)) images[k] = PHOTOS[k].src;
M.film({
  fonts: [font(40, 700, D), font(40, 800, UI)], samples: 5, images, hits: HITS,
  init(ctx, IMG) { IMGS = IMG;
    BG = document.createElement('canvas'); BG.width = W; BG.height = H; const d = BG.getContext('2d');
    const g = d.createLinearGradient(0, 0, 0, H); g.addColorStop(0, C.bg); g.addColorStop(1, C.bg2); d.fillStyle = g; d.fillRect(0, 0, W, H);
    const r = d.createRadialGradient(cx, 700, 40, cx, 700, 900); r.addColorStop(0, 'rgba(255,75,62,0.10)'); r.addColorStop(1, 'rgba(255,75,62,0)'); d.fillStyle = r; d.fillRect(0, 0, W, H); },
  draw(ctx, u, t) {
    if (t < EC) {
      if (!photos(ctx, t)) ctx.drawImage(BG, 0, 0);
      if (t >= SPLIT0 && t < SPLIT1) split(ctx, t);
      if (t >= TOW0 && t < TOW1) tower(ctx, t);
      if (t >= TAG0) tag(ctx, t);
      tape(ctx, t); card(ctx, t);
    } else endCard(ctx, t);
    subtitles(ctx, t);
  },
});
