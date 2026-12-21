// Chapter 1 — The year with a hole in it. September (7), October (8), November (9), December (10) sit at places 9–12 · the Romans'
// legendary first calendar: 10 months from March (Mars) · 304 days, then winter with no month at all · Numa adds January + February ·
// JANUS: one face back, one ahead · but the big day of the Roman year wasn't his.
(function () {
  const { U, G, P, SCORE: S } = globalThis; const { clamp, lerp, ease } = U; const { ev } = S; const C = P.C; const W = G.W, H = G.H;
  P.cardShot('c1', 1, 'The year with a hole in it', (ctx, t) => P.wheel(ctx, 1690, 860, 190, { months: P.MONTHS10, rot: t * 0.15, size: 20, k: P.pop(t, S.CH.c1.t0 + 0.6, 0.5) * (1 - P.eio((t - ev.c1_hook.t + 0.4) / 0.4)) }));

  // S1 — count along in Latin, then the real position on the wall
  P.shot(ev.c1_s1, (ctx, t) => {
    P.bg(ctx, t, { color: C.cream, stars: 8, seed: 21, floor: 960 }); const M = [['SEPTEMBER', 'SEPTEM', '7', '9'], ['OCTOBER', 'OCTO', '8', '10'], ['NOVEMBER', 'NOVEM', '9', '11'], ['DECEMBER', 'DECEM', '10', '12']];
    P.T(ctx, t < ev.c1_wall - 0.2 ? 'COUNT IN LATIN' : 'ON YOUR WALL', 960, 180, { size: 66, color: C.ox });
    M.forEach(([m, lat, a, b], i) => { const k = P.pop(t, ev['c1_m' + i] - 0.12, 0.4); if (k <= 0) return; const x = 300 + i * 440; const fl = clamp((t - ev['c1_r' + i] + 0.12) / 0.3), sx = Math.abs(Math.cos(fl * Math.PI)); const real = fl > 0.5;
      ctx.save(); ctx.translate(x, 0); ctx.scale(Math.max(0.03, sx), 1); ctx.translate(-x, 0); P.page(ctx, x, 540, 1.3 * k, m, real ? b : (t > ev['c1_n' + i] - 0.05 ? a : '·'), { col: real ? C.ox2 : C.sea2, sub: real ? 'month number' : lat, fill: real ? C.gold2 : C.white, rot: (i - 1.5) * 0.012 }); ctx.restore();
      P.ring(ctx, x, 560, t, ev['c1_n' + i], { r: 230, color: C.sea2 }); P.ring(ctx, x, 560, t, ev['c1_r' + i], { r: 250, color: C.ox2, lw: 10 }); });
    P.plaque(ctx, 'OFF BY TWO', 960, 870, t, ev.c1_r3 + 0.35, { size: 66, color: C.ox2 });
  }, { in: { type: 'fade', dur: 0.4 } });

  // S2 — ten months, starting in March, month of Mars
  P.shot(ev.c1_s2, (ctx, t) => {
    P.bg(ctx, t, { color: C.clay, stars: 8, seed: 22, floor: 940, disc: { x: 640, y: 510, r: 520, a: 0.3 } }); const seg = clamp((t - ev.c1_s2 - 0.5) / (ev.c1_ten + 0.7 - ev.c1_s2 - 0.5));
    P.T(ctx, 'AS THE ROMANS TOLD IT', 640, 134, { size: 36, color: C.ox3, alpha: P.fin(t, ev.c1_told, 0.3) });
    P.wheel(ctx, 640, 530, 330, { months: P.MONTHS10, k: P.fin(t, ev.c1_s2 + 0.05, 0.4), seg, hi: (m, i) => (i === 0 && t > ev.c1_mar ? C.ox2 : null), pointer: t > ev.c1_mar ? 0 : null, center: () => { P.T(ctx, '10', 0, 18, { size: 96, color: C.gold2 }); P.T(ctx, 'MONTHS', 0, 62, { size: 30, color: C.cream }); } });
    P.chip(ctx, 'SPRING', 1130, 260, t, ev.c1_spr, { size: 44, color: C.olive, fg: C.cream }); for (let i = 0; i < 5; i++) { const g = P.oc((t - ev.c1_spr - i * 0.08) / 0.5); if (g > 0) { P.line(ctx, 1080 + i * 60, 936, 1080 + i * 60, 936 - 90 * g, C.olive2, 8); P.atom(ctx, 1080 + i * 60, 936 - 96 * g, 26 * g, i % 2 ? C.ox2 : C.gold, 1, t * 0.4); } }
    P.man(ctx, { x: 1550, y: 936, s: 1.55, t, dir: -1, robe: 'armor', hat: 'helmet', beard: C.black3, hold: P.spear, arm: [0.25, -0.35], k: P.fin(t, ev.c1_mars - 0.3, 0.4) }); const sk = P.pop(t, ev.c1_mars, 0.4); if (sk > 0) P.shield(ctx, 1700, 690, 112 * sk, C.ox, t * 0.3);
    P.chip(ctx, 'MARS', 1740, 330, t, ev.c1_mars, { size: 52, color: C.ink, fg: C.gold2, sub: 'god of war', subSize: 32 });
  }, { in: { type: 'push', dir: 'left', dur: 0.5 } });

  // S3 — 304 days, then winter: a hole in the year
  P.shot(ev.c1_s3, (ctx, t) => {
    P.bg(ctx, t, { color: C.ink, stars: 14, seed: 23, floor: 950 }); const wn = P.fin(t, ev.c1_win, 0.6);
    const n = Math.round(304 * P.oc((t - ev.c1_n304 + 0.1) / 1.3)); P.wheel(ctx, 640, 510, 340, { months: P.MONTHS10, rot: 0, gapCol: P.mix(C.black2, C.sea2, wn * (0.55 + 0.25 * Math.sin(t * 3))), gapLab: t > ev.c1_nob ? '?' : '', center: () => { P.T(ctx, String(n), 0, 22, { size: 92, color: C.gold2 }); P.T(ctx, 'DAYS', 0, 62, { size: 30, color: C.cream }); } });
    if (wn > 0) for (let i = 0; i < 34; i++) { const x = 980 + P.H(i, 3) * 880 + Math.sin(t + i) * 20, y = 120 + ((P.H(i, 4) * 800 + t * (50 + P.H(i, 5) * 50)) % 810); P.atom(ctx, x, y, 9 + P.H(i, 6) * 9, C.cream, wn * 0.7, t * 0.5 + i, 6); }
    P.chip(ctx, 'MARCH → DECEMBER', 1420, 330, t, ev.c1_s3 + 0.3, { size: 50, color: C.clay, t1: ev.c1_win - 0.1 }); P.wheat(ctx, 1250, 946, 1.7, t, 1 - wn); P.wheat(ctx, 1420, 946, 2.0, t + 1, 1 - wn); P.wheat(ctx, 1590, 946, 1.7, t + 2, 1 - wn);
    P.plaque(ctx, 'WINTER', 1420, 220, t, ev.c1_win, { size: 86, color: C.sea2 });
    // sleeping field + farmer
    for (let i = 0; i < 6; i++) P.stroke(ctx, (c) => { c.beginPath(); c.moveTo(1040, 936 - i * 18); c.quadraticCurveTo(1420, 900 - i * 26, 1840, 936 - i * 18); }, C.clay3, 5, wn); if (wn > 0) { ctx.save(); ctx.globalAlpha *= wn; ctx.translate(1290, 838); ctx.rotate(-Math.PI / 2 + 0.05); P.man(ctx, { x: 0, y: 200, s: 0.85, t, shut: true, arm: [1.5, 1.4], arm2: [1.7, 1.5], robe: 'tunic' }); ctx.restore(); }
    if (t > ev.c1_sleep) for (let i = 0; i < 3; i++) { const q = ((t - ev.c1_sleep) * 0.5 + i * 0.33) % 1; P.T(ctx, 'Z', 1560 + q * 80 + i * 10, 720 - q * 150, { size: 40 + q * 40, color: C.cream, alpha: 1 - q }); }
    P.chip(ctx, 'NO MONTH. NO NAME.', 1420, 370, t, ev.c1_nob, { size: 44 }); P.arrow(ctx, 1080, 480, 640 - 150, 250, { k: 0 }); P.plaque(ctx, 'A HOLE IN THE YEAR', 1420, 530, t, ev.c1_hole, { size: 58, color: C.ox2 }); if (t > ev.c1_hole) P.ring(ctx, 470, 340, t, ev.c1_hole, { r: 260, lw: 12, color: C.ox2, dur: 0.9 });
  }, { in: { type: 'wipe', dir: 'up', dur: 0.5 } });

  // S4 — Numa fills the hole
  P.shot(ev.c1_s4, (ctx, t) => {
    P.bg(ctx, t, { color: C.clay, stars: 8, seed: 24, floor: 940, disc: { x: 1180, y: 500, r: 520, a: 0.3 } }); P.man(ctx, { x: 370, y: 936, s: 1.45, t, robe: 'gown', col: C.sea2, trim: C.gold, hat: 'crown', beard: C.white, arm: t > ev.c1_fill ? [-0.35, -0.2] : [0.9, 0.2], k: P.fin(t, ev.c1_s4 + 0.1, 0.4), mouth: 0 }); P.chip(ctx, 'NUMA', 370, 160, t, ev.c1_numa, { size: 52, color: C.ink, fg: C.gold2, sub: 'second king of Rome (legend)', subSize: 28 });
    const add = [['JAN', ev.c1_jan], ['FEB', ev.c1_feb]]; const M = P.MONTHS10.concat(add.filter((a) => t > a[1] - 0.05).map(([n, t0]) => ({ n, d: 30, col: C.gold }))); P.wheel(ctx, 1180, 510, 340, { months: M, gapCol: C.black2, k: P.fin(t, ev.c1_s4, 0.3), hi: (m) => (m.n === 'JAN' && t > ev.c1_jan ? C.ox2 : m.n === 'FEB' && t > ev.c1_feb ? C.gold : null), center: () => P.T(ctx, String(M.length), 0, 36, { size: 110, color: C.gold2 }) });
    add.forEach(([n, t0], i) => { const q = P.eio((t - t0 + 0.55) / 0.5); if (t > t0 - 0.55 && q < 1) { const an = -Math.PI / 2 + (304 + 15 + i * 30) / 365 * 6.2832; P.at(ctx, lerp(620, 1180 + Math.cos(an) * 240, q), lerp(560, 510 + Math.sin(an) * 240, q), 1, 0, () => { P.shape(ctx, P.rrect(-60, -36, 120, 72, 6), C.gold, { lw: 4 }); P.T(ctx, n, 0, 14, { size: 40 }); }); } });
    P.chip(ctx, '+ JANUARY', 1700, 420, t, ev.c1_jan, { size: 38, color: C.ox2 }); P.chip(ctx, '+ FEBRUARY', 1700, 510, t, ev.c1_feb, { size: 38, color: C.gold });
  }, { in: { type: 'push', dir: 'left', dur: 0.5 } });

  // S5 — Janus, god of doors
  P.shot(ev.c1_s5, (ctx, t) => {
    P.bg(ctx, t, { color: C.cream, stars: 10, seed: 25, floor: 950 }); const op = P.eio((t - ev.c1_door) / 0.9); P.door(ctx, 960, 950, 640, 800, op, { inside: () => { P.sun(ctx, 960, 380, 150, t, { a: 0.6 }); }, glow: C.gold2 });
    P.janus(ctx, { x: 960, y: 946, s: 1.28, t, k: P.fin(t, ev.c1_janus - 0.2, 0.5), dark: true, face: t > ev.c1_back && t < ev.c1_ahead - 0.3 ? 'old' : 'young', mouth: P.talk(t) * (t > ev.c1_back ? 1 : 0), from: t > ev.c1_ahead ? 'pointL' : 'idle', gesture: t > ev.c1_ahead ? 'point' : t > ev.c1_back ? 'pointL' : 'idle', gt: t > ev.c1_ahead ? ev.c1_ahead : ev.c1_back });
    P.plaque(ctx, 'JANUS', 960, 130, t, ev.c1_janus, { size: 74, color: C.ox2 }); P.chip(ctx, 'LOOKS BACK', 330, 470, t, ev.c1_back, { size: 54, color: C.ink, fg: C.cream, sub: 'the old year', subSize: 34 }); P.chip(ctx, 'LOOKS AHEAD', 1590, 470, t, ev.c1_ahead, { size: 54, color: C.gold, sub: 'the new year', subSize: 34 });
    P.arrow(ctx, 480, 640, 190, 640, { k: P.oc((t - ev.c1_back) / 0.5), color: C.ink, lw: 14, head: 44 }); P.arrow(ctx, 1440, 640, 1730, 640, { k: P.oc((t - ev.c1_ahead) / 0.5), color: C.gold3, lw: 14, head: 44 });
  }, { in: { type: 'fade', dur: 0.3 } });

  // S6 — a perfect host… but the big day wasn't his
  P.shot(ev.c1_s6, (ctx, t) => {
    P.bg(ctx, t, { color: C.clay, stars: 8, seed: 26, floor: 940 }); const no = t > ev.c1_his; P.janus(ctx, { x: 430, y: 936, s: 1.35, t, from: no ? 'cheer' : 'idle', gesture: no ? 'shrug' : 'cheer', gt: no ? ev.c1_his : ev.c1_s6 + 0.2, brow: no ? 1 : 0 });
    P.page(ctx, 950, 520, 1.25, 'JANUARY', '1', { k: P.pop(t, ev.c1_host - 0.1, 0.4), rot: -0.03 }); P.page(ctx, 1450, 520, 1.55, 'THE BIG DAY', '?', { k: P.pop(t, ev.c1_cent, 0.4), rot: 0.03, col: C.ink, fill: C.gold2 }); P.strike(ctx, 790, 700, 1110, 340, t, ev.c1_his);
    const rk = clamp((t - ev.c1_some + 0.2) / (ev.c1_hurry + 1.4 - ev.c1_some)); if (rk > 0) P.man(ctx, { x: lerp(-150, W + 260, rk), y: 938, s: 1.1, t, walk: 2.6, lean: 0.16, robe: 'armor', hat: 'helmet', arm: [0.2, -0.9], arm2: [2.6, 1.8] }); P.plaque(ctx, 'IN A HURRY', 1200, 850, t, ev.c1_hurry, { size: 60, color: C.ox2 });
  }, { in: { type: 'push', dir: 'left', dur: 0.5 } });
})();
