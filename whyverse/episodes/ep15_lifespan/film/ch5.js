// Chapter 5 — Nature's record holders. Greenland sharks: eye-lens radiocarbon, the biggest ~392 ± 120 years; females mature ~150 (Nielsen
// et al. 2016) · bowhead whales pass 200; one estimated at 211 (George et al.) · Ming the ocean quahog, Iceland: 507 annual bands (Butler et
// al. 2013) · naked mole-rat: mouse-sized, 30+ years, >3,000 records, hazard doesn't rise with age (Ruby et al. 2018) · biology allows very
// long lives — can a human body be pushed that far?
(function () {
  const { U, G, P, SCORE: S, Data } = globalThis; const { clamp, lerp, ease } = U; const { ev } = S; const C = P.C;
  const W = G.W, H = G.H;
  P.cardShot('c5', 5, "Nature's record holders", (ctx, t) => { const t0 = S.CH.c5.t0; P.clam(ctx, 1640, 660, 0.6, t, { k: P.pop(t, t0 + 0.6, 0.5) }); });

  const sea = (ctx, t, { ice = true, floor = false } = {}) => {
    const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1F5A68'); g.addColorStop(1, '#0A1A26'); ctx.fillStyle = g; ctx.fillRect(-400, -400, W + 800, H + 800);
    P.sunburst(ctx, W * 0.3, -300, 100, 2200, { n: 30, col: C.sky, a: 0.06, rot: Math.sin(t * 0.2) * 0.03 });
    if (ice) { P.fill(ctx, P.path([[-50, -50], [W + 50, -50], [W + 50, 120], [1700, 150], [1500, 110], [1240, 160], [980, 120], [700, 170], [430, 120], [200, 150], [-50, 110]]), '#DCEBF2'); }
    if (floor) P.fill(ctx, P.path([[-50, 900], [400, 870], [900, 905], [1400, 880], [W + 50, 900], [W + 50, H + 50], [-50, H + 50]]), '#3A3226');
    for (let i = 0; i < 24; i++) { const x = (U.hash(i, 7) * W + t * 6) % W, y = ((U.hash(i, 8) * H) - t * (12 + i)) % H; P.circ(ctx, x, (y + H) % H, 2 + U.hash(i, 9) * 4, C.sky, 0.3); }
  };

  // S1 — Greenland sharks: very slow growth in icy water; eye-lens dating → the biggest ≈ 390 ± 120 years
  P.shot(ev.c5_s1, (ctx, t) => {
    sea(ctx, t);
    const sx = lerp(-300, 860, P.eio((t - ev.c5_s1) / 6));
    const zk = P.eio((t - ev.c5_eye + 0.2) / 0.8) * (1 - P.eio((t - ev.c5_390 - 0.5) / 0.8));
    ctx.save(); P.push(ctx, zk, sx + 220 * 1.15, 560, 0.5);
    P.shark(ctx, sx, 600, 1.15, t, { k: 1 });
    ctx.restore();
    const ek = P.fin(t, ev.c5_eye, 0.4); if (ek > 0) { const ex = sx + 253, ey = 575; P.glow(ctx, ex, ey, 160, C.gold2, ek * (0.6 + 0.4 * Math.sin(t * 4))); P.chip(ctx, 'EYE LENS · RADIOCARBON', ex, ey - 160, t, ev.c5_eye + 0.1, { size: 30, color: C.gold2, t1: ev.c5_give + 1.5 }); }
    P.chip(ctx, 'GREENLAND SHARK', 360, 260, t, ev.c5_gs, { size: 36, color: C.cream });
    P.chip(ctx, 'GROWS VERY SLOWLY', 360, 340, t, ev.c5_slow, { size: 28, color: C.navy2, fg: C.cream });
    P.counter(ctx, { x: 1520, y: 880, from: 0, to: 392, t, t0: ev.c5_390 - 0.4, t1: ev.c5_390 + 0.7, size: 110, sub: 'YEARS, ESTIMATED', fmt: (v) => '~' + Math.round(v) });
    P.chip(ctx, '± 120 YEARS', 1520, 1010, t, ev.c5_give, { size: 30, color: C.coral, fg: C.ivory });
    P.source(ctx, 'Nielsen et al., Science 2016 (via Science News)', t, ev.c5_390 + 0.5);
  });

  // S2 — females may not have young until ~150 · bowhead whales pass 200; one estimated at 211
  P.shot(ev.c5_s2, (ctx, t) => {
    sea(ctx, t, { ice: true });
    P.shark(ctx, lerp(420, 520, (t - ev.c5_s2) / 10), 420, 0.7, t, { k: 1 - P.fin(t, ev.c5_bow - 0.3, 0.6) * 0.0 });
    P.plaque(ctx, 'MOTHERHOOD AT ~150', 480, 640, t, ev.c5_150, { size: 50, color: C.navy2, fg: C.gold2 });
    const wk = P.oc((t - ev.c5_bow + 0.4) / 1.4); if (wk > 0) P.whale(ctx, lerp(W + 400, 1380, wk), 720, 0.95, t, { k: 1 });
    P.chip(ctx, 'BOWHEAD WHALE', 1380, 470, t, ev.c5_bow, { size: 36, color: C.cream });
    P.counter(ctx, { x: 1380, y: 260, from: 150, to: 211, t, t0: ev.c5_200 - 0.2, t1: ev.c5_211 + 0.2, size: 100, sub: 'YEARS (ONE WHALE, ESTIMATED)', fmt: (v) => String(Math.round(v)) });
    P.source(ctx, 'Science News 2016; Alaska Science Forum (George et al.)', t, ev.c5_211 + 0.4);
  }, { in: { type: 'fade', dur: 0.4 } });

  // S3 — Ming, a clam from the seabed off Iceland: 507 yearly bands
  P.shot(ev.c5_s3, (ctx, t) => {
    sea(ctx, t, { ice: false, floor: true });
    const run = clamp((t - ev.c5_clam) / Math.max(1, ev.c5_507 + 0.6 - ev.c5_clam));
    ctx.save(); P.push(ctx, (t - ev.c5_s3) / 8, 760, 760, 0.03); P.clam(ctx, 760, 800, 1.6, t, { k: P.pop(t, ev.c5_clam - 0.2, 0.5), bands: P.ios(run) }); ctx.restore();
    P.chip(ctx, 'OFF ICELAND', 300, 200, t, ev.c5_ice, { size: 34, color: C.sky, fg: C.ink });
    P.plaque(ctx, 'MING', 760, 420, t, ev.c5_ming, { size: 80, color: C.coral, fg: C.ivory });
    P.counter(ctx, { x: 1450, y: 520, from: 0, to: 507, t, t0: ev.c5_clam, t1: ev.c5_507 + 0.3, size: 140, sub: 'YEARLY BANDS', fmt: (v) => String(Math.round(v)) });
    P.chip(ctx, 'ONE BAND A YEAR, LIKE TREE RINGS', 1450, 760, t, ev.c5_bands, { size: 28, color: C.cream });
    P.source(ctx, 'National Geographic, 2013 (Bangor University study)', t, ev.c5_507 + 0.4);
  }, { in: { type: 'push', dir: 'left', dur: 0.5 } });

  // S4 — the naked mole-rat: mouse-sized, 30+ years; in >3,000 records its risk of dying didn't rise with age
  P.shot(ev.c5_s4, (ctx, t) => {
    P.bgDeco(ctx, t, { color: '#3A2A22', color2: '#1B1411', ray: C.gold, cy: 1150, rayA: 0.06 });
    // tunnel
    P.stroke(ctx, (c) => { c.beginPath(); c.moveTo(-50, 420); c.bezierCurveTo(500, 330, 900, 520, W + 50, 400); }, '#5A4334', 170);
    const mx = lerp(-200, 560, P.eio((t - ev.c5_mole + 0.6) / 2));
    P.moleRat(ctx, mx, 420, 1.0, t, { k: 1 });
    P.chip(ctx, 'NAKED MOLE-RAT', 560, 200, t, ev.c5_mole, { size: 36, color: C.rose, fg: C.ink });
    P.chip(ctx, 'ABOUT THE SIZE OF A MOUSE', 560, 270, t, ev.c5_mouse, { size: 26, color: C.cream, t1: ev.c5_30 + 0.6 });
    P.plaque(ctx, '30 + YEARS', 1100, 240, t, ev.c5_30, { size: 60, color: C.navy2, fg: C.gold2 });
    // risk-vs-age mini chart: humans rise, mole-rats flat
    const X0 = 700, X1 = 1480, Y0 = 620, Y1 = 920; const ck = P.oc((t - ev.c5_3000 + 0.2) / 0.5);
    if (ck > 0) { P.panel(ctx, X0 - 60, Y0 - 60, X1 - X0 + 120, Y1 - Y0 + 130, { fill: C.cream, k: ck, shadow: 0.3 }); P.trace(ctx, [[X0, Y0], [X0, Y1], [X1, Y1]], ck, C.navy, 4);
      P.T(ctx, 'RISK OF DYING', X0 + 10, Y0 - 16, { size: 22, fam: 'sans', color: C.navy, align: 'left', alpha: ck }); P.T(ctx, 'AGE →', X1, Y1 + 40, { size: 22, fam: 'sans', color: C.navy, align: 'right', alpha: ck });
      const hp = []; for (let a = 0; a <= 1.0001; a += 0.02) hp.push([lerp(X0, X1, a), lerp(Y1 - 10, Y0, Math.pow(a, 3))]); P.trace(ctx, hp, P.oc((t - ev.c5_3000) / 0.9), C.coral, 6);
      P.trace(ctx, [[X0, Y1 - 40], [X1, Y1 - 40]], P.oc((t - ev.c5_flat) / 0.9), C.jade2, 8);
      P.note(ctx, 'typical mammal', X1 - 200, Y0 + 30, t, ev.c5_3000 + 0.3, { color: C.coral2, size: 24 }); P.note(ctx, 'naked mole-rat: flat', X1 - 170, Y1 - 60, t, ev.c5_flat + 0.2, { color: C.jade2, size: 26 }); }
    P.chip(ctx, '3,000+ RECORDS', 400, 820, t, ev.c5_3000, { size: 32, color: C.cream });
    P.source(ctx, 'Ruby et al., eLife 2018', t, ev.c5_all + 0.3);
  }, { in: { type: 'fade', dur: 0.4 } });

  // S5 — biology allows very long lives: a bar race of maximum known ages · can a human body be pushed that far?
  P.shot(ev.c5_s5, (ctx, t) => {
    P.bgDeco(ctx, t, { color: C.navy, cy: -200, rayA: 0.07 });
    const rows = [['NAKED MOLE-RAT', 31, '30+', C.rose], ['HUMAN', 122, '122', C.coral], ['BOWHEAD WHALE', 211, '211', C.sky], ['GREENLAND SHARK', 392, '~392 ± 120', '#8C96A8'], ['OCEAN QUAHOG (MING)', 507, '507', C.gold2]];
    const X0 = 620, X1 = 1700; const px = (v) => lerp(X0, X1, v / 520);
    rows.forEach(([lab, v, txt, col], i) => { const y = 270 + i * 140; const k = P.oc((t - ev.c5_s5 - 0.2 - i * 0.25) / 1.0); if (k <= 0) return; const hl = i === 1 && t > ev.c5_human;
      P.T(ctx, lab, X0 - 30, y + 14, { size: 34, fam: 'sans', color: hl ? C.coral : C.cream, align: 'right' });
      P.fill(ctx, P.rrect(X0, y - 30, (px(v) - X0) * k, 60, 10), col); if (hl) P.stroke(ctx, P.rrect(X0 - 8, y - 38, px(v) - X0 + 16, 76, 14), C.gold2, 4, 0.6 + 0.4 * Math.sin(t * 5));
      P.T(ctx, txt, px(v * k) + 20, y + 14, { size: 36, color: C.cream, align: 'left' }); });
    P.T(ctx, 'LONGEST KNOWN LIFESPANS (YEARS)', 960, 150, { size: 40, color: C.gold2, alpha: P.fin(t, ev.c5_s5, 0.4) });
    P.plaque(ctx, 'CAN A HUMAN BODY BE PUSHED?', 960, 990, t, ev.c5_pushed, { size: 52, color: C.navy2, fg: C.gold2 });
  }, { in: { type: 'wipe', dir: 'up', dur: 0.5, color: C.gold } });
})();
