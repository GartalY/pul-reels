// Chapter 5 — The ten missing days. Julian year ~11 minutes too long → a day in ~128 years · spring 10 days early, Easter depends on it ·
// Gregory XIII: Thu 4 Oct 1582 → Fri 15 Oct · century leap rule (÷ 400) · drift now ~1 day in ~3,000 years · Britain waits 170 years.
(function () {
  const { U, G, P, SCORE: S } = globalThis; const { clamp, lerp, ease } = U; const { ev } = S; const C = P.C; const W = G.W, H = G.H;
  P.cardShot('c5', 5, 'The ten missing days', (ctx, t) => { const k = P.pop(t, S.CH.c5.t0 + 0.6, 0.5) * (1 - P.eio((t - ev.c5_hook.t + 0.4) / 0.4)); for (let i = 0; i < 10; i++) { const q = clamp((t - S.CH.c5.t0 - 2.0 - i * 0.1) / 0.5); if (k > 0) P.at(ctx, 760 + i * 104, 940 + q * q * 120, k * (1 - q * 0.4), q * (P.H(i, 2) - 0.5) * 2, () => { ctx.globalAlpha *= 1 - q; P.shape(ctx, P.rrect(-44, -44, 88, 88, 4), C.cream, { lw: 4 }); P.T(ctx, String(i + 5), 0, 14, { size: 40 }); }); } });

  // S1 — eleven minutes shorter → one day in ~128 years
  P.shot(ev.c5_s1, (ctx, t) => {
    P.bg(ctx, t, { color: C.ink, stars: 12, seed: 61, floor: 960 }); const g1 = P.oc((t - ev.c5_n365) / 0.9), g2 = P.oc((t - ev.c5_real) / 0.9); P.T(ctx, "CAESAR'S YEAR", 150, 185, { size: 42, align: 'left', color: C.gold2 }); P.shape(ctx, P.rrect(150, 205, 1420 * g1 + 2, 110, 4), C.cream, { lw: 4 }); P.T(ctx, '365 days + 6 hours', 190, 278, { size: 60, align: 'left', alpha: g1 });
    if (g2 > 0) { P.T(ctx, 'THE REAL YEAR', 150, 385, { size: 42, align: 'left', color: C.clay2 }); P.shape(ctx, P.rrect(150, 405, 1350 * g2 + 2, 110, 4), C.clay, { lw: 4, line: C.cream }); P.T(ctx, '365 days + 5 hours 49 minutes', 190, 478, { size: 60, align: 'left', alpha: g2 }); } P.chip(ctx, '−11 MIN', 1680, 460, t, ev.c5_elev, { size: 54, color: C.ox2 });
    { const oa = P.fout(t, ev.c5_noth - 0.1, 0.4) * P.fin(t, ev.c5_s1 + 0.2, 0.5); if (oa > 0) { ctx.save(); ctx.globalAlpha *= oa; P.orbit(ctx, 960, 745, 640, 150, -2.6 + (t - ev.c5_s1) * 0.55, t, { er: 42, trail: 0.9 }); ctx.restore(); } } const a0 = ev.c5_noth, a1 = ev.c5_day; const f = clamp((t - a0) / (ev.c5_n128 + 0.6 - a0)); if (t > a0 - 0.2) { P.amphora(ctx, 480, 940, 1.55, { col: C.black3, fg: C.clay, label: '1 DAY' }); for (let i = 0; i < 3; i++) { const q = ((t * 1.7 + i / 3) % 1); if (f < 1) P.circ(ctx, 480, 545 + q * q * 70, 10, C.gold); } ctx.save(); (P.rrect(300, 640, 360, 300, 4))(ctx); ctx.clip(); ctx.restore(); P.fill(ctx, P.rrect(700, 640, 60, 290, 6), C.black3); P.fill(ctx, P.rrect(706, 924 - 278 * f, 48, 278 * f, 4), C.gold); P.T(ctx, '24 h', 730, 625, { size: 30, color: C.cream }); }
    P.counter(ctx, { x: 1260, y: 750, t, t0: a0 + 0.3, t1: ev.c5_n128 + 0.6, from: 1, to: 128, size: 190, prefix: '≈ ', sub: 'years to lose a whole day', subSize: 44 }); 
  }, { in: { type: 'fade', dur: 0.4 } });

  // S2 — the equinox slides from 21 to 11 March; Easter depends on it
  P.shot(ev.c5_s2, (ctx, t) => {
    P.bg(ctx, t, { color: C.cream, stars: 6, seed: 62, floor: 960 }); const X = (d) => 210 + (d - 9) * 108; for (let d = 9; d <= 22; d++) { P.shape(ctx, P.rrect(X(d) - 50, 420, 100, 100, 4), d === 21 ? C.gold2 : C.white, { lw: 4 }); P.T(ctx, String(d), X(d), 486, { size: 46 }); } P.T(ctx, 'MARCH', 960, 170, { size: 66, color: C.ox }); const s = P.eio((t - ev.c5_ten + 0.6) / 1.6); const x = X(lerp(21, 11, s)); P.sun(ctx, x, 320, 52, t, { face: true }); P.fill(ctx, P.path([[x, 414], [x - 22, 384], [x + 22, 384]]), C.ox2);
    P.chip(ctx, 'SPRING EQUINOX', x, 235, t, ev.c5_spr - 0.1, { size: 36, color: C.olive, fg: C.cream }); if (s > 0.05) P.arrow(ctx, X(21), 570, X(lerp(21, 11, s)), 570, { color: C.ox2, lw: 12, head: 36 }); P.plaque(ctx, '10 DAYS TOO EARLY', 960, 680, t, ev.c5_ten + 0.7, { size: 66, color: C.ox2 });
    const ek = P.pop(t, ev.c5_eas, 0.45); if (ek > 0) { P.at(ctx, 400, 830, ek, Math.sin(t * 3) * 0.08, () => { P.shape(ctx, (c) => { c.beginPath(); c.moveTo(0, -120); c.bezierCurveTo(90, -100, 100, 90, 0, 92); c.bezierCurveTo(-100, 90, -90, -100, 0, -120); }, C.ox2, { lw: 5 }); P.meander(ctx, -66, -20, 132, 28, C.gold2, 1, 0, 4); }); P.chip(ctx, 'EASTER', 400, 890, t, ev.c5_eas + 0.1, { size: 44 }); }
    P.man(ctx, { x: 1550, y: 956, s: 0.76, t, dir: -1, robe: 'gown', col: C.white, trim: C.gold, hat: 'mitre', beard: C.white, arm: t > ev.c5_prob - 0.3 ? [-0.5, -1.9] : [1.1, 0.3], brow: 1, k: P.fin(t, ev.c5_eas + 0.4, 0.4) });
  }, { in: { type: 'push', dir: 'left', dur: 0.5 } });

  // S3 — go to bed on Thursday the 4th, wake up on Friday the 15th
  P.shot(ev.c5_s3, (ctx, t) => {
    const wk = P.eio((t - ev.c5_wake + 0.1) / 0.5); P.bg(ctx, t, { color: wk > 0.5 ? C.clay : C.ink, stars: wk > 0.5 ? 0 : 20, seed: 63, floor: 950 }); const inBed = t > ev.c5_bed - 0.3;
    if (!inBed) { P.man(ctx, { x: 960, y: 948, s: 1.4, t, robe: 'gown', col: C.white, trim: C.gold, hat: 'mitre', beard: C.white, hold: (c) => P.scroll(c, 1), arm: [0.1, -0.8], k: P.fin(t, ev.c5_s3, 0.35), mouth: 0 }); P.plaque(ctx, 'POPE GREGORY XIII', 960, 160, t, ev.c5_pope, { size: 60, color: C.ox2 }); return; }
    P.shape(ctx, P.rrect(330, 380, 300, 260, 6), wk > 0.5 ? C.gold2 : C.black2, { lw: 9, line: C.clay3 }); if (wk > 0.5) P.sun(ctx, 480, lerp(700, 520, wk), 62, t); else P.moon(ctx, 480, 500, 58, 1, C.black2); P.line(ctx, 480, 380, 480, 640, C.clay3, 9);
    P.shape(ctx, P.rrect(330, 770, 880, 56, 6), C.clay4, { lw: 5, line: C.cream }); for (const x of [350, 1150]) P.shape(ctx, P.rrect(x, 810, 36, 140, 4), C.clay4, { lw: 5, line: C.cream }); if (wk < 0.5) { ctx.save(); ctx.translate(790, 745); ctx.rotate(-Math.PI / 2); P.man(ctx, { x: 0, y: 330, s: 1.25, t, shut: true, robe: 'tunic', beard: C.clay4, arm: [1.5, 1.5], arm2: [1.6, 1.5], hat: 'cap' }); ctx.restore(); for (let i = 0; i < 3; i++) { const q = ((t * 0.5) + i * 0.33) % 1; P.T(ctx, 'Z', 720 + q * 70, 600 - q * 170, { size: 46 + q * 40, color: C.cream, alpha: 1 - q }); } } else P.man(ctx, { x: 900, y: 966, s: 1.3, t, robe: 'tunic', beard: C.black3, hat: 'cap', arm: [-0.9, -1.3], arm2: [-2.2, -1.8], mouth: 0.8, brow: 3 });
    P.shape(ctx, P.rrect(wk < 0.5 ? 672 : 350, wk < 0.5 ? 668 : 700, wk < 0.5 ? 530 : 330, wk < 0.5 ? 142 : 96, 30), C.ox2, { lw: 5, line: C.cream });
    P.page(ctx, 1490, 540, 1.7, wk > 0.5 ? 'FRIDAY' : 'THURSDAY', t > ev.c5_fif - 0.05 ? '15' : wk > 0.5 ? '?' : t > ev.c5_four - 0.1 ? '4' : '?', { sub: 'October 1582', col: wk > 0.5 ? C.ox2 : C.sea2, fill: wk > 0.5 ? C.gold2 : C.cream }); P.sparkle(ctx, 1490, 540, t, ev.c5_fif, { r: 400, n: 16, colors: [C.cream, C.ox2, C.gold] });
  }, { in: { type: 'fade', dur: 0.4 } });

  // S4 — ten dates deleted
  P.shot(ev.c5_s4, (ctx, t) => { P.bg(ctx, t, { color: C.ink, stars: 14, seed: 64, disc: { x: 960, y: 480, r: 640, a: 0.4, col: C.ox3 } }); P.tablet(ctx, 960, 500, 1.35, { title: 'OCTOBER 1582', n: 31, start: 1, hl: (d) => (d === 4 || d === 15 ? C.gold : d > 4 && d < 15 && t > ev.c5_ten - 0.1 ? C.ox2 : null), gone: (d) => (d > 4 && d < 15 ? (t - ev.c5_del + 0.2 - (d - 5) * 0.04) / 0.7 : 0) }); P.plaque(ctx, 'DELETED', 960, 420, t, ev.c5_del + 0.4, { size: 100, color: C.ox2, rot: -0.06 }); }, { in: { type: 'wipe', dir: 'left', dur: 0.4 } });

  // S4b — the century rule
  P.shot(ev.c5_s4b, (ctx, t) => {
    P.bg(ctx, t, { color: C.cream, stars: 8, seed: 65, floor: 960 }); P.write(ctx, 'A NEW RULE FOR CENTURY YEARS', 960, 200, t, ev.c5_rule - 0.1, { size: 62, color: C.ox }); P.plaque(ctx, '÷ 400 ?', 960, 340, t, ev.c5_fourh, { size: 90, color: C.ink, fg: C.gold2 }); const Y = [[1600, 1], [1700, 0], [1800, 0], [1900, 0], [2000, 1], [2100, 0]];
    Y.forEach(([y, ok], i) => { const t0 = i < 4 ? ev.c5_fourh + 0.5 + i * 0.3 : i === 4 ? ev.c5_y2000 : ev.c5_y2100; const k = P.pop(t, ev.c5_s4b + 0.4 + i * 0.14, 0.4); if (k <= 0) return; const big = i > 3, on = t > t0; P.at(ctx, 245 + i * 286, 640, k * (1 + 0.1 * Math.sin(Math.PI * clamp((t - t0) / 0.35))), 0, () => { P.panel(ctx, -128, -120, 256, 290, { fill: ok && on ? C.gold2 : C.white }); P.T(ctx, String(y), 0, -30, { size: 74 }); if (!on) P.T(ctx, '?', 0, 96, { size: 90, color: C.cream3 }); else if (ok) { P.trace(ctx, [[-34, 60], [-8, 88], [44, 22]], 1, C.olive, 17); P.T(ctx, 'leap day', 0, 138, { size: 34, fam: 'body' }); } else { P.line(ctx, -32, 26, 32, 90, C.ox2, 15); P.line(ctx, 32, 26, -32, 90, C.ox2, 15); P.T(ctx, 'no leap day', 0, 138, { size: 34, fam: 'body', color: C.ink2 }); } }); });
  }, { in: { type: 'push', dir: 'left', dur: 0.5 } });

  // S5 — one day in about 3,000 years
  P.shot(ev.c5_s5, (ctx, t) => {
    P.bg(ctx, t, { color: C.clay, stars: 8, seed: 66, floor: 950 }); const M = Array.from({ length: 12 }, (_, i) => ({ n: ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII'][i], d: 30.42 })); P.wheel(ctx, 500, 510, 300, { months: M, rot: t * 0.3, size: 30 }); P.wheel(ctx, 940, 760, 150, { months: M, rot: -t * 0.6, size: 18 }); P.sun(ctx, 500, 510, 66, t, { face: true }); 
    P.page(ctx, 1130, 430, 0.95, 'ONLY', '1', { k: P.pop(t, ev.c5_one, 0.4), sub: 'day' }); P.counter(ctx, { x: 1600, y: 450, t, t0: ev.c5_three, t1: ev.c5_three + 1.0, from: 0, to: 3000, size: 112, prefix: '≈ ', sub: 'years', subSize: 44 }); P.T(ctx, 'in', 1310, 450, { size: 60, fam: 'body', alpha: P.fin(t, ev.c5_three - 0.1, 0.3) }); P.man(ctx, { x: 1450, y: 946, s: 0.8, t, robe: 'gown', col: C.white, trim: C.gold, hat: 'mitre', beard: C.white, arm: [-1.0, -1.3], arm2: [-2.1, -1.8] });
  }, { in: { type: 'fade', dur: 0.4 } });

  // S6 — who jumped first; Britain waits
  P.shot(ev.c5_s6, (ctx, t) => {
    const v = P.lv({ lon: 4, lat: 47.3, z: 45 }, { lon: -1, lat: 51.5, z: 62 }, P.eio((t - ev.c5_brit + 0.5) / 1.5)); const hi = {}; if (t > ev.c5_sp) hi.Spain = C.gold; if (t > ev.c5_pt) hi.Portugal = C.gold; if (t > ev.c5_pl) hi.Poland = C.gold; if (t > ev.c5_it) hi.Italy = C.gold; if (t > ev.c5_brit) hi['United Kingdom'] = C.ox2; P.map(ctx, t, v, { hi });
    [['SPAIN', -3.7, 40.2, ev.c5_sp], ['PORTUGAL', -8.2, 38.2, ev.c5_pt], ['POLAND', 19.3, 52.2, ev.c5_pl], ['ITALY', 12.4, 43.0, ev.c5_it]].forEach(([n, lo, la, t0]) => { const p = P.ll(v, lo, la); P.chip(ctx, n, p[0], p[1], t, t0, { size: 32 }); P.ring(ctx, p[0], p[1], t, t0, { r: 130, color: C.ink }); }); P.chip(ctx, '1582', 300, 170, t, ev.c5_s6 + 0.3, { size: 60, color: C.ink, fg: C.gold2 });
    const p = P.ll(v, -1.6, 52.6); P.man(ctx, { x: p[0] - 10, y: p[1] + 215, s: 0.85, t, dir: 1, robe: 'coat', col: C.ink, ic: C.cream, hat: 'wig', arm: [1.9, 3.6], arm2: [1.2, -0.45], k: P.fin(t, ev.c5_brit, 0.4), brow: 2 }); P.chip(ctx, 'FROM A POPE?', p[0] + 380, p[1] - 160, t, ev.c5_pope2, { size: 46, rot: 0.03 }); P.counter(ctx, { x: 1500, y: 800, t, t0: ev.c5_n170, t1: ev.c5_n170 + 1.1, from: 0, to: 170, size: 170, sub: 'years of waiting', subSize: 44 });
  }, { in: { type: 'push', dir: 'left', dur: 0.5 } });
})();
