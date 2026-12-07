// "Chuck Schumer won't run again — 5 decades in elected office" — Whyverse 19:00 Baku Short, Mon 7 Dec 2026 (DATA ANIMATION day). Pure function of time.
// Facts: announced Sun 6 Dec 2026 he will not seek re-election in 2028; 76; 50 years in elected office; first ran 1974 for the NY State Assembly at 23
// (CBS 6 Dec; Patch 7 Dec: first elected 1974, 6 years in the Assembly, House from 1981 (18 years), Senate since 1998 election / Jan 1999, leader since
// 2017, term runs to 3 Jan 2029). Re-elected leader 38-12 over Chris Van Hollen on 1 Dec 2026 (CBS; IBTimes UK). Wikipedia: Assembly 1975-80,
// House 1981-99, Senate since 1999. Neutral: no praise, no criticism, no successor names.
// Look: BALLOT LEDGER — near-black ink + ONE lime accent (#C8F25A), a persistent YEAR TICKER (1974 → 2029) on a ruler at the top,
// horizontal TIMELINE PUSH cuts (A slides left as B slides in, both on screen), a Gantt chart of 50 years that builds itself, a 50-dot vote grid.
// (Yesterday: cipher crack charcoal/amber; 5 Dec pool lanes blue/yellow; 4 Dec market terminal.)
import * as M from './lib/motion.js';
const { W, H, E, prog, lerp, spring, SPRING, font, text, clamp, TAU } = M;

const TIMING = {"dur": 26.24, "lines": [{"id": "l1", "t0": 0.1, "t1": 2.796, "words": [{"w": "Chuck", "t": 0.13, "key": false, "br": false}, {"w": "Schumer", "t": 0.461, "key": true, "br": false}, {"w": "won", "t": 0.894, "key": false, "br": false}, {"w": "his", "t": 1.123, "key": false, "br": false}, {"w": "first", "t": 1.352, "key": false, "br": false}, {"w": "election", "t": 1.683, "key": false, "br": false}, {"w": "at", "t": 2.166, "key": false, "br": false}, {"w": "23.", "t": 2.344, "key": true, "br": false}]}, {"id": "l2", "t0": 3.25, "t1": 5.476, "words": [{"w": "Five", "t": 3.28, "key": false, "br": false}, {"w": "decades", "t": 3.577, "key": true, "br": false}, {"w": "later,", "t": 4.036, "key": false, "br": false}, {"w": "he's", "t": 4.406, "key": false, "br": false}, {"w": "done", "t": 4.649, "key": false, "br": false}, {"w": "running.", "t": 4.946, "key": false, "br": false}]}, {"id": "l3", "t0": 6.0, "t1": 10.875, "words": [{"w": "Six", "t": 6.03, "key": true, "br": false}, {"w": "years", "t": 6.268, "key": false, "br": false}, {"w": "in", "t": 6.612, "key": false, "br": false}, {"w": "the", "t": 6.798, "key": false, "br": false}, {"w": "State", "t": 7.036, "key": false, "br": false}, {"w": "Assembly.", "t": 7.38, "key": true, "br": false}, {"w": "Eighteen", "t": 7.901, "key": true, "br": false}, {"w": "in", "t": 8.404, "key": false, "br": false}, {"w": "the", "t": 8.589, "key": false, "br": false}, {"w": "House.", "t": 8.828, "key": true, "br": false}, {"w": "Almost", "t": 9.19, "key": false, "br": false}, {"w": "thirty", "t": 9.587, "key": true, "br": false}, {"w": "in", "t": 9.984, "key": false, "br": false}, {"w": "the", "t": 10.17, "key": false, "br": false}, {"w": "Senate.", "t": 10.408, "key": true, "br": false}]}, {"id": "l4", "t0": 11.5, "t1": 15.911, "words": [{"w": "Last", "t": 11.53, "key": false, "br": false}, {"w": "week,", "t": 11.865, "key": false, "br": false}, {"w": "Senate", "t": 12.222, "key": false, "br": false}, {"w": "Democrats", "t": 12.679, "key": false, "br": false}, {"w": "re-elected", "t": 13.32, "key": false, "br": false}, {"w": "him", "t": 13.96, "key": false, "br": false}, {"w": "leader,", "t": 14.234, "key": false, "br": false}, {"w": "38", "t": 14.713, "key": true, "br": false}, {"w": "to", "t": 15.17, "key": false, "br": false}, {"w": "12.", "t": 15.383, "key": true, "br": false}]}, {"id": "l5", "t0": 16.5, "t1": 20.435, "words": [{"w": "Now,", "t": 16.53, "key": false, "br": false}, {"w": "at", "t": 16.864, "key": false, "br": false}, {"w": "76,", "t": 17.105, "key": true, "br": false}, {"w": "he", "t": 17.646, "key": false, "br": false}, {"w": "says", "t": 17.887, "key": false, "br": false}, {"w": "he", "t": 18.265, "key": false, "br": false}, {"w": "won't", "t": 18.506, "key": false, "br": false}, {"w": "run", "t": 18.885, "key": false, "br": false}, {"w": "in", "t": 19.195, "key": false, "br": false}, {"w": "2028.", "t": 19.436, "key": true, "br": false}]}, {"id": "l6", "t0": 21.25, "t1": 23.236, "words": [{"w": "Like", "t": 21.28, "key": true, "br": false}, {"w": "and", "t": 21.56, "key": false, "br": false}, {"w": "follow", "t": 21.79, "key": true, "br": false}, {"w": "Whyverse", "t": 22.172, "key": true, "br": false}, {"w": "for", "t": 22.656, "key": false, "br": false}, {"w": "more.", "t": 22.886, "key": false, "br": false}]}]};
const PHOTOS = {"official": {"src": "img/2026-12-07_W_official.jpg", "credit": "U.S. Senate / public domain"}, "brooklyn": {"src": "img/2026-12-07_W_brooklyn.jpg", "credit": "Joe Mabel / CC BY-SA 3.0"}, "burns": {"src": "img/2026-12-07_W_burns.jpg", "credit": "Amb. Nicholas Burns, 2024 / public domain"}, "assembly": {"src": "img/2026-12-07_W_assembly.jpg", "credit": "Matt Wade / CC BY-SA 2.0"}, "c1981": {"src": "img/2026-12-07_W_c1981.jpg", "credit": "US Congress, 1981 / public domain"}, "p2002": {"src": "img/2026-12-07_W_p2002.jpg", "credit": "U.S. Senate, 2002 / public domain"}, "biden": {"src": "img/2026-12-07_W_biden.jpg", "credit": "The White House, 2021 / public domain"}, "jan2016": {"src": "img/2026-12-07_W_jan2016.jpg", "credit": "Senate Democrats / CC BY 2.0"}, "presser": {"src": "img/2026-12-07_W_presser.jpg", "credit": "Senate Democrats, 2021 / CC BY 2.0"}};
const BEAT = {"offset": 0.0018, "period": 0.714273};
const SHOTS = [{"k": "official", "t0": 0, "t1": 1.35, "z": [1.0, 1.12], "fx": 0.5, "fy": 0.3}, {"k": "brooklyn", "t0": 1.35, "t1": 3.25, "z": [1.0, 1.12], "fx": 0.55, "fy": 0.5}, {"k": "burns", "t0": 3.25, "t1": 6.0, "z": [1.0, 1.1], "fx": 0.38, "fy": 0.3}, {"k": "assembly", "t0": 6.0, "t1": 7.85, "z": [1.0, 1.1], "fx": 0.5, "fy": 0.5, "dark": 0.62}, {"k": "c1981", "t0": 7.85, "t1": 9.5, "z": [1.0, 1.06], "fx": 0.5, "fy": 0.4, "dark": 0.5, "small": true}, {"k": "p2002", "t0": 9.5, "t1": 11.5, "z": [1.0, 1.1], "fx": 0.5, "fy": 0.3, "dark": 0.62}, {"k": "biden", "t0": 11.5, "t1": 13.6, "z": [1.0, 1.12], "fx": 0.78, "fy": 0.35}, {"k": "jan2016", "t0": 13.6, "t1": 16.5, "z": [1.0, 1.1], "fx": 0.6, "fy": 0.25, "dark": 0.66}, {"k": "presser", "t0": 16.5, "t1": 19.3, "z": [1.0, 1.12], "fx": 0.4, "fy": 0.25}, {"k": "fin", "t0": 19.3, "t1": 21.0, "z": [1, 1], "fx": 0.5, "fy": 0.5}];
const STATES_IN = [{"at": null, "big": "5 DECADES", "size": 230, "cap": "CHUCK SCHUMER WON'T RUN AGAIN"}, {"at": 1.35, "big": "AGE 23", "cap": "1974 · FIRST ELECTION · BROOKLYN, NY"}, {"at": 3.25, "big": "CHUCK SCHUMER", "white": true, "cap": "SENATE DEMOCRATIC LEADER · 76", "top": 860}, {"at": 6.0, "hide": true}, {"at": 11.5, "big": "LEADER", "white": true, "cap": "OF SENATE DEMOCRATS SINCE 2017"}, {"at": 13.6, "big": "38 – 12", "top": 420, "cap": "SCHUMER 38 · VAN HOLLEN 12 · 1 DEC"}, {"at": 16.5, "big": "AGE 76", "cap": "NOT RUNNING IN 2028 · SAID 6 DEC 2026"}, {"at": 19.3, "big": "LAST TERM", "white": true, "size": 150, "top": 210, "cap": "ENDS 3 JANUARY 2029"}];
const C = { bg: '#0B0D0C', bg2: '#141813', ink: '#0B0D0C', acc: '#C8F25A', accL: '#D6FA78', grey: '#A7ADA3', dim: '#4A5048', white: '#FFFFFF' };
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
const CH0 = LT('l3').t0, CH1 = LT('l4').t0 - 0.05;            // chart scene
const VOTE0 = SHOTS.find((x) => x.k === 'jan2016').t0;        // vote grid
const FIN0 = SHOTS.find((x) => x.k === 'fin').t0;            // finale chart
const SEG = [ // Gantt rows: [label, from, to, spoken word]
  ['STATE ASSEMBLY', 1975, 1981, 'Six', '6 YEARS'],
  ['US HOUSE', 1981, 1999, 'Eighteen', '18 YEARS'],
  ['US SENATE', 1999, 2029, 'thirty', '~30 YEARS'],
];
const Y0 = 1974, Y1 = 2029;
let IMGS = {}, BG = null;

// ---------------------------------------------------------------- year ticker (persistent): which year the story is in
const YK = [[0, 2026], [SHOTS[1].t0 - 0.01, 2026], [SHOTS[1].t0 + 0.25, 1974], [SHOTS[2].t0, 1974], [SHOTS[2].t0 + 0.6, 2026], [CH0, 2026], [CH0 + 0.4, 1975],
  [T('Six') + 0.6, 1981], [T('Eighteen') + 0.7, 1999], [T('thirty') + 0.9, 2029], [CH1, 2029], [CH1 + 0.4, 2026], [FIN0, 2026], [FIN0 + 1.4, 2029], [99, 2029]];
function yearAt(t) { for (let i = 1; i < YK.length; i++) if (t < YK[i][0]) { const [a, ya] = YK[i - 1], [b, yb] = YK[i]; return lerp(ya, yb, E.inOutCubic(clamp((t - a) / (b - a)))); } return 2029; }
function ticker(ctx, t) {
  if (t >= EC) return;
  const y = yearAt(t), yr = Math.round(y), X0 = s.x + 60, X1 = W - s.x - 60, Y = 150;
  ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.85)'; ctx.shadowBlur = 16;
  ctx.strokeStyle = 'rgba(255,255,255,0.55)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(X0, Y); ctx.lineTo(X1, Y); ctx.stroke();
  for (let yy = Y0; yy <= Y1; yy++) { const x = lerp(X0, X1, (yy - Y0) / (Y1 - Y0)), big = yy % 10 === 0; ctx.beginPath(); ctx.moveTo(x, Y); ctx.lineTo(x, Y + (big ? 22 : 10)); ctx.stroke(); }
  [1980, 2000, 2020].forEach((yy) => text(ctx, String(yy), lerp(X0, X1, (yy - Y0) / (Y1 - Y0)), Y + 56, font(24, 700, UI), 'rgba(255,255,255,0.7)', 'center'));
  const px = lerp(X0, X1, (y - Y0) / (Y1 - Y0));
  ctx.fillStyle = C.acc; ctx.beginPath(); ctx.moveTo(px, Y + 4); ctx.lineTo(px - 14, Y - 18); ctx.lineTo(px + 14, Y - 18); ctx.closePath(); ctx.fill();
  ctx.fillStyle = C.acc; M.rrect(ctx, px - 70, Y - 86, 140, 60, 12); ctx.fill();
  ctx.shadowBlur = 0; text(ctx, String(yr), px, Y - 39, font(42, 800, UI), C.ink, 'center');
  ctx.restore();
}
// ---------------------------------------------------------------- photos: full-bleed, Ken Burns, timeline-push cuts
function shot(ctx, sh, t, dim = 0) {
  if (sh.k === 'fin') { ctx.drawImage(BG, 0, 0); return; }
  const im = IMGS[sh.k]; if (!im) return;
  const p = prog(t, sh.t0 - 0.3, sh.t1 + 0.3); const z = sh.z[0] * (sh.z[1] / sh.z[0]) ** p;
  ctx.save();
  if (sh.small) { // too small to fill: blurred darkened copy behind, sharp photo as large as possible on top (no border)
    ctx.save(); ctx.filter = 'blur(28px) brightness(0.55)'; M.cover(ctx, im, -60, -60, W + 120, H + 120, { fx: sh.fx, fy: sh.fy, zoom: 1.1 }); ctx.restore();
    const r = Math.min(W / im.width, 1320 / im.height) * z, w = im.width * r, h = im.height * r; ctx.drawImage(im, cx - w / 2, 640 - h / 2 + 40, w, h);
  } else M.cover(ctx, im, 0, 0, W, H, { fx: sh.fx, fy: sh.fy, zoom: z });
  if (sh.dark || dim) { ctx.fillStyle = `rgba(11,13,12,${Math.max(sh.dark || 0, dim)})`; ctx.fillRect(0, 0, W, H); }
  ctx.restore();
}
function grade(ctx) {
  const g = ctx.createLinearGradient(0, H - 900, 0, H); g.addColorStop(0, 'rgba(11,13,12,0)'); g.addColorStop(0.55, 'rgba(11,13,12,0.74)'); g.addColorStop(1, 'rgba(11,13,12,0.96)');
  ctx.fillStyle = g; ctx.fillRect(0, H - 900, W, 900);
  const g2 = ctx.createLinearGradient(0, 0, 0, 420); g2.addColorStop(0, 'rgba(11,13,12,0.85)'); g2.addColorStop(1, 'rgba(11,13,12,0)');
  ctx.fillStyle = g2; ctx.fillRect(0, 0, W, 420);
  const g3 = ctx.createLinearGradient(0, 640, 0, H); g3.addColorStop(0, 'rgba(11,13,12,0)'); g3.addColorStop(0.22, 'rgba(11,13,12,0.5)'); g3.addColorStop(0.5, 'rgba(11,13,12,0.7)'); g3.addColorStop(1, 'rgba(11,13,12,0.8)');
  ctx.fillStyle = g3; ctx.fillRect(0, 640, W, H - 640);
}
function photos(ctx, t) {
  const i = SHOTS.findIndex((x) => t >= x.t0 && t < x.t1); if (i < 0) return false;
  const cur = SHOTS[i], prev = SHOTS[i - 1];
  const joined = prev && Math.abs(prev.t1 - cur.t0) < 0.01;
  const p = joined ? E.inOutCubic(prog(t, cur.t0, cur.t0 + 0.32)) : 1;
  ctx.fillStyle = C.bg; ctx.fillRect(0, 0, W, H);
  if (p < 1) { // timeline push: A slides out left while B slides in from the right, both on screen; a lime seam between them
    const off = W * p;
    ctx.save(); ctx.translate(-off, 0); shot(ctx, prev, t); ctx.restore();
    ctx.save(); ctx.translate(W - off, 0); shot(ctx, cur, t); ctx.restore();
    ctx.fillStyle = C.acc; ctx.fillRect(W - off - 5, 0, 10, H);
  } else shot(ctx, cur, t);
  grade(ctx);
  const ph = PHOTOS[cur.k];
  if (ph && ph.credit) text(ctx, 'Photo: ' + ph.credit, s.x + 14, 1545, font(22, 700, UI), 'rgba(232,236,228,0.85)', 'left');
  return true;
}
// ---------------------------------------------------------------- DATA: 50 years as a Gantt chart that builds itself
function chart(ctx, t, fin = false) {
  const X0 = s.x + 40, X1 = W - s.x - 40, top = fin ? 690 : 560, rh = 190;
  const xo = (y) => lerp(X0, X1, (y - Y0) / (Y1 - Y0));
  const enter = fin ? E.outCubic(prog(t, FIN0, FIN0 + 0.35)) : E.outCubic(prog(t, CH0 - 0.1, CH0 + 0.3));
  ctx.save(); ctx.globalAlpha = enter;
  // axis
  ctx.strokeStyle = 'rgba(255,255,255,0.35)'; ctx.lineWidth = 2;
  [1980, 1990, 2000, 2010, 2020].forEach((yy) => { const x = xo(yy); ctx.setLineDash([6, 10]); ctx.beginPath(); ctx.moveTo(x, top - 40); ctx.lineTo(x, top + rh * 3 - 20); ctx.stroke();
    ctx.setLineDash([]); text(ctx, String(yy), x, top + rh * 3 + 18, font(30, 700, UI), C.grey, 'center'); });
  SEG.forEach(([lab, a, b, w, yrs], i) => {
    const t0 = fin ? -1 : T(w) - 0.05;
    const g = fin ? 1 : E.outCubic(clamp((t - t0) / 0.75));
    if (g <= 0) return;
    const y = top + i * rh, x0 = xo(a), x1 = lerp(x0, xo(b), g);
    const active = !fin && t >= t0 && (i === 2 || t < T(SEG[i + 1][3]) - 0.05);
    ctx.fillStyle = active || fin ? C.acc : 'rgba(200,242,90,0.55)'; M.rrect(ctx, x0, y + 40, Math.max(8, x1 - x0), 80, 10); ctx.fill();
    const la = clamp((t - t0 - 0.1) / 0.25) * (fin ? 1 : 1);
    ctx.globalAlpha = enter * (fin ? 1 : la);
    const lx = i === 0 ? x0 : x0; // labels sit left-aligned at the bar start, clamped into the safe area
    const tx = Math.min(lx, X1 - 520);
    text(ctx, lab, tx, y + 22, font(36, 800, UI), C.white, 'left', 2);
    const inside = x1 + 230 > X1;
    if (inside) text(ctx, yrs, x1 - 18, y + 96, font(44, 800, D), C.ink, 'right');
    else text(ctx, yrs, x1 + 16, y + 96, font(44, 800, D), C.accL, 'left');
    ctx.globalAlpha = enter;
  });
  if (fin) { // the end of the line: term ends Jan 2029
    const k = sp(t, FIN0 + 0.9, SPRING.bouncy), x = xo(2029);
    if (k > 0) { ctx.save(); ctx.translate(x - 10, top - 70); ctx.scale(Math.min(1.05, k), Math.min(1.05, k));
      ctx.fillStyle = C.white; ctx.fillRect(-4, 0, 8, rh * 3 + 20); ctx.fillStyle = C.acc; ctx.beginPath(); ctx.moveTo(-4, 0); ctx.lineTo(-150, 30); ctx.lineTo(-4, 60); ctx.closePath(); ctx.fill(); ctx.restore(); }
  }
  ctx.restore();
}
// ---------------------------------------------------------------- DATA: the 38-12 leadership vote as 50 dots
function vote(ctx, t) {
  const t0 = VOTE0 + 0.2, tA = T('38'), tB = T('12.');
  const cols = 10, r = 34, gx = 86, x0 = cx - (gx * (cols - 1)) / 2, y0 = 860;
  ctx.save();
  for (let i = 0; i < 50; i++) {
    const c = i % cols, row = Math.floor(i / cols), x = x0 + c * gx, y = y0 + row * gx;
    const a = clamp((t - t0 - i * 0.012) / 0.2);
    let fill = 'rgba(255,255,255,0.16)';
    if (i < 38 && t >= tA - 0.55 + i * 0.012) fill = C.acc;
    if (i >= 38 && t >= tB - 0.3 + (i - 38) * 0.02) fill = C.grey;
    ctx.globalAlpha = a; ctx.fillStyle = fill; ctx.beginPath(); ctx.arc(x, y, r * (0.7 + 0.3 * a), 0, TAU); ctx.fill();
  }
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
  text(ctx, 'CHUCK SCHUMER  ·  1974 – 2028', cx, 330, font(40, 800, UI), C.acc, 'center', 3);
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
    text(ctx, 'never leaves a job', 50, 56, font(44, 800, UI), C.accL, 'center');
    ctx.restore(); }
  text(ctx, 'Sources: CBS News 6 Dec 2026 · Patch 7 Dec 2026 · IBTimes UK', cx, 1545, font(25, 700, UI), 'rgba(167,173,163,0.9)', 'center');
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
const CUT = (t) => [B(t), 'cut', 'whoosh', { len: 0.22, from: 1600, to: 600 }];
const TICK = (t) => [B(t), 'value', 'tick'];
const HITS = [
  [B(0.03), 'hook', 'thud'],
  ...SHOTS.slice(1).filter((x, i) => Math.abs(SHOTS[i].t1 - x.t0) < 0.01).map((x) => CUT(x.t0)),
  ...STATES.slice(1).filter((x) => !x.hide && !SHOTS.some((sh) => Math.abs(sh.t0 - x.t) < 0.15)).map((x) => TICK(x.t)),
  ...SEG.map((sg) => [B(T(sg[3])), 'bar', 'pop']),
  [B(T('38')), 'votes', 'tick'], [B(T('12.')), 'votes2', 'tick'],
  [B(FIN0 + 0.9), 'flag', 'click'],
  [B(EC - 0.05), 'end', 'whoosh', { len: 0.3, from: 600, to: 1500 }], [B(T('Like')), 'LIKE', 'click'], [B(T('follow')), 'FOLLOW', 'pop'], [B(T('more.') + 0.1), 'send', 'click'],
];
const images = {}; for (const k of Object.keys(PHOTOS)) images[k] = PHOTOS[k].src;
M.film({
  fonts: [font(40, 700, D), font(40, 800, UI)], samples: 5, images, hits: HITS,
  init(ctx, IMG) { IMGS = IMG;
    BG = document.createElement('canvas'); BG.width = W; BG.height = H; const d = BG.getContext('2d');
    const g = d.createLinearGradient(0, 0, 0, H); g.addColorStop(0, C.bg); g.addColorStop(1, C.bg2); d.fillStyle = g; d.fillRect(0, 0, W, H);
    const r = d.createRadialGradient(cx, 700, 40, cx, 700, 900); r.addColorStop(0, 'rgba(200,242,90,0.10)'); r.addColorStop(1, 'rgba(200,242,90,0)'); d.fillStyle = r; d.fillRect(0, 0, W, H); },
  draw(ctx, u, t) {
    if (t < EC) {
      if (!photos(ctx, t)) ctx.drawImage(BG, 0, 0);
      if (t >= CH0 - 0.1 && t < CH1) chart(ctx, t);
      if (t >= FIN0) chart(ctx, t, true);
      if (t >= VOTE0 && t < LT('l5').t0) vote(ctx, t);
      ticker(ctx, t); card(ctx, t);
    } else endCard(ctx, t);
    subtitles(ctx, t);
  },
});
