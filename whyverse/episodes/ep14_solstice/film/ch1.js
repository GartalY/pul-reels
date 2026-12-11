// Chapter 1 — The wrong answer. Myth: winter = far from the Sun. Earth's orbit is a slightly stretched loop; closest on 3 Jan 2027
// (~147 million km), ~5 million km farther in July; ~7 % more sunlight in January, in northern winter · London shivers while Sydney has
// summer: same planet, same distance, opposite seasons · so distance can't be it — something has been leaning on us all along.
(function () {
  const { U, G, P, SCORE: S } = globalThis; const { clamp, lerp, ease } = U; const { ev } = S; const C = P.C;
  const W = G.W, H = G.H;
  P.cardShot('c1', 1, 'The wrong answer', (ctx, t) => { const t0 = S.CH.c1.t0;
    P.globe(ctx, 1660, 660, 95, t, { tilt: 0, spin: t * 0.5, light: 0, k: P.pop(t, t0 + 0.6, 0.5) });
    P.sunDisc(ctx, 1480, 700, 40, t, { a: P.fin(t, t0 + 0.8, 0.3), glow: 0.5 });
    const xk = P.pop(t, ev.c1_h, 0.4); if (xk > 0) P.at(ctx, 1660, 660, xk*0.8, 0, () => { P.line(ctx, -120, -120, 120, 120, C.coral, 22); P.line(ctx, 120, -120, -120, 120, C.coral, 22); });
  });

  // the orbit diagram (top view, shape exaggerated): sun at a focus, Earth at angle th (π = closest, 0 = farthest)
  const OX = 960, OY = 570, RX = 600;
  const orbit = (ctx, t, { round = 0, th = Math.PI, line = 0, earthK = 1 } = {}) => {
    const ry = lerp(RX * 0.56, RX * 0.5, 1 - round), rx = lerp(RX * 0.56, RX, 1 - round); const c = lerp(0, 190, 1 - round); const sx = OX - c, sy = OY;
    P.stroke(ctx, (q) => { q.beginPath(); q.ellipse(OX, OY, rx, ry, 0, 0, 6.283); }, C.sun2, 5, 0.75, [20, 14]);
    P.sunDisc(ctx, sx, sy, 78, t, { glow: 0.8 });
    const ex = OX + Math.cos(th) * rx, ey = OY + Math.sin(th) * ry;
    if (line > 0) { P.line(ctx, sx, sy, lerp(sx, ex, line), lerp(sy, ey, line), C.coral, 6, 0.9, 1, [14, 10]); }
    P.globe(ctx, ex, ey, 54, t, { tilt: 0.41, spin: t * 1.2, light: Math.atan2(sy - ey, sx - ex) - Math.PI / 2 + Math.PI, k: earthK, equator: false });
    return { ex, ey, sx, sy };
  };

  // S1 — not a perfect circle: a slightly stretched loop; closest in early January (3 Jan), ~147 million km
  P.shot(ev.c1_s1, (ctx, t) => {
    P.bgInk(ctx, t, { color: C.night, stars: 60 });
    const round = 1 - P.eio((t - ev.c1_loop + 0.2) / 0.9);
    const th = lerp(Math.PI - 1.6 + (t - ev.c1_s1) * 0.12, Math.PI, P.eio((t - ev.c1_closest) / 1.0));
    const { ex, ey, sx } = orbit(ctx, t, { round, th, line: P.oc((t - ev.c1_147 + 0.4) / 0.6) });
    P.chip(ctx, 'NOT A PERFECT CIRCLE', 960, 150, t, ev.c1_circle, { size: 36, color: C.white, t1: ev.c1_closest });
    P.chip(ctx, 'A SLIGHTLY STRETCHED LOOP', 960, 150, t, ev.c1_closest, { size: 36, color: C.sun2 });
    P.note(ctx, 'shape exaggerated so you can see it', 960, 1000, t, ev.c1_loop + 0.5, { color: C.paper, size: 26 });
    P.calPage(ctx, 300, 330, 0.8, 3, { month: 'JANUARY', color: C.blue2, k: P.pop(t, ev.c1_third, 0.45), rot: -0.05, sub: '2027' });
    P.chip(ctx, 'CLOSEST TO THE SUN', 300, 520, t, ev.c1_jan, { size: 30, color: C.sun2 });
    P.counter(ctx, { x: (sx + ex) / 2 + 40, y: 820, from: 120, to: 147, t, t0: ev.c1_147 - 0.2, t1: ev.c1_147 + 0.6, size: 92, color: C.coral, sub: 'MILLION KM', fmt: (n) => String(Math.round(n)) });
    P.source(ctx, 'EarthSky · Space.com (perihelion 3 Jan 2027)', t, ev.c1_147, { dark: true });
  });

  // S2 — July, at the far end: ~5 million km farther · January gets ~7 % more sunlight — in the middle of northern winter
  P.shot(ev.c1_s2, (ctx, t) => {
    P.bgInk(ctx, t, { color: C.night, stars: 60 });
    const go = P.eio((t - ev.c1_july + 0.4) / 1.3), back = P.eio((t - ev.c1_7 + 0.6) / 1.0);
    const th = Math.PI + Math.PI * go + Math.PI * back;
    const { ex, ey } = orbit(ctx, t, { th });
    P.chip(ctx, 'JULY: FARTHEST', 1560, 330, t, ev.c1_july, { size: 32, color: C.white, t1: ev.c1_7 });
    P.slab(ctx, '+5 MILLION KM', 1560, 450, t, ev.c1_5m, { size: 52, color: C.ink3, t1: ev.c1_7 });
    // sunlight meter: Jan vs Jul
    const mk = P.fin(t, ev.c1_7 - 0.3, 0.4); if (mk > 0) { ctx.save(); ctx.globalAlpha *= mk; P.block(ctx, P.rRect(1290, 170, 520, 330, 70, 3), C.paper, { lw: 5, shadow: 0.2 });
      P.T(ctx, 'SUNLIGHT ON EARTH', 1550, 225, { size: 30 });
      const b = (y, lab, frac, col, t0) => { P.T(ctx, lab, 1320, y + 34, { size: 30, align: 'left', fam: 'slab' }); const k = P.oc((t - t0) / 0.7); P.block(ctx, P.rRect(1430, y, 330 * frac * k, 46, y, 2), col, { lw: 4 }); };
      b(260, 'JUL', 0.86, C.stone, ev.c1_7 - 0.2); b(340, 'JAN', 0.92, C.sun, ev.c1_7);
      P.T(ctx, '+7 %', 1550, 470, { size: 54, color: C.coral, alpha: P.fin(t, ev.c1_7 + 0.3, 0.3) }); ctx.restore(); }
    P.slab(ctx, 'IN THE MIDDLE OF NORTHERN WINTER', 960, 1000, t, ev.c1_winter, { size: 46, color: C.ice, fg: C.ink });
    if (t > ev.c1_winter) P.snowfall(ctx, t, { n: 40, a: P.fin(t, ev.c1_winter, 0.5) });
    P.source(ctx, 'EarthSky: ~7 % more sunlight at perihelion than aphelion', t, ev.c1_7 + 0.3, { dark: true });
  }, { in: { type: 'fade', dur: 0.3 } });

  // S3 — London shivers while Sydney has summer: same planet, same distance, opposite seasons
  P.shot(ev.c1_s3, (ctx, t) => {
    const mid = 960;
    // left: London winter
    ctx.save(); ctx.beginPath(); ctx.rect(0, 0, mid, H); ctx.clip();
    P.bandSky(ctx, t, [C.blue3, C.blue2, C.ice2, C.ice], { y0: 40, y1: 760, seed: 9 });
    P.london(ctx, 40, 780, 0.78, t, { color: C.ink, lights: 0.6 });
    P.block(ctx, P.rRect(-20, 772, mid + 40, 330, 3, 3), C.snow, { lw: 5, hatch: { col: C.ice2, gap: 14, a: 0.5 }, bbox: [0, 772, mid, 330] });
    P.villager(ctx, 470, 980, 0.95, t, { shiver: 1, mood: 'cold', coat: C.blue2, k: P.pop(t, ev.c1_london - 0.3, 0.4), seed: 3 });
    P.snowfall(ctx, t, { n: 50, seed: 3 });
    ctx.restore();
    // right: Sydney summer
    ctx.save(); ctx.beginPath(); ctx.rect(mid, 0, W - mid, H); ctx.clip();
    P.bandSky(ctx, t, [C.sky || C.ice, C.sun2, C.sun2, C.rose], { y0: 40, y1: 760, seed: 10 });
    P.sunDisc(ctx, 1500, 260, 80, t, { glow: 1 });
    // the sea + sand
    P.block(ctx, P.rRect(mid - 20, 700, W - mid + 40, 120, 4, 3), C.blue, { gouge: { col: C.ice, wd: 3, gap: 16, ang: 0, cover: 0.6, seed: 2 }, bbox: [mid, 700, W - mid, 120] });
    P.block(ctx, P.rRect(mid - 20, 800, W - mid + 40, 300, 5, 3), C.sand, { lw: 5, hatch: { col: C.ochre, gap: 16, a: 0.4, ang: -0.5 }, bbox: [mid, 800, W - mid, 300] });
    P.villager(ctx, 1440, 990, 0.95, t, { beach: true, wave: 1, k: P.pop(t, ev.c1_sydney - 0.3, 0.4), seed: 5 });
    ctx.restore();
    P.line(ctx, mid, 30, mid, H - 30, C.ink, 9);
    P.chip(ctx, 'LONDON · WINTER', 480, 150, t, ev.c1_london, { size: 34, color: C.white });
    P.chip(ctx, 'SYDNEY · SUMMER', 1440, 150, t, ev.c1_sydney, { size: 34, color: C.white });
    P.sol(ctx, { x: mid, y: 330, s: 0.48, t, mood: 'surprise', mouth: P.talk(t), k: P.pop(t, ev.c1_clinch, 0.4), look: [0, 0.6] });
    P.slab(ctx, 'SAME PLANET · SAME DISTANCE', mid, 560, t, ev.c1_same, { size: 46, color: C.paper, fg: C.ink, t1: ev.c1_opp });
    P.slab(ctx, 'OPPOSITE SEASONS', mid, 560, t, ev.c1_opp, { size: 76, color: C.coral });
  }, { in: { type: 'push', dir: 'left', dur: 0.5 } });

  // S4 — so distance can't be the reason; something else decides who gets summer… it has been leaning on us all along
  P.shot(ev.c1_s4, (ctx, t) => {
    P.bgPaper(ctx, t);
    P.hills(ctx, t, 1010, { color: C.paper2, amp: 26, seed: 8, gouge: false });
    const ck = P.pop(t, ev.c1_s4 + 0.2, 0.4);
    if (ck > 0) P.at(ctx, 520, 420, ck, -0.03, () => { P.block(ctx, P.rRect(-260, -80, 520, 160, 71, 3), C.white, { lw: 6, shadow: 0.2 }); P.T(ctx, 'DISTANCE', 0, 30, { size: 80, color: C.ink }); });
    const xk = P.oc((t - ev.c1_cant) / 0.35); if (xk > 0) { P.trace(ctx, [[280, 330], [760, 520]], xk, C.coral, 20); P.trace(ctx, [[760, 330], [280, 520]], P.oc((t - ev.c1_cant - 0.12) / 0.35), C.coral, 20); }
    P.chip(ctx, "CAN'T BE THE REASON", 520, 620, t, ev.c1_cant + 0.2, { size: 36, color: C.coral, fg: C.paper });
    const lean = P.eio((t - ev.c1_lean + 0.3) / 1.4) * 0.41;
    P.globe(ctx, 1320, 520, 230, t, { tilt: lean, spin: t * 0.6, light: -Math.PI / 2, night: 0.5, axis: true, axisLen: 1.4, k: P.pop(t, ev.c1_else - 0.1, 0.5) });
    if (lean > 0.05) { P.stroke(ctx, (c) => { c.beginPath(); c.arc(1320, 520, 380, -Math.PI / 2, -Math.PI / 2 + lean); }, C.coral, 7, 1); P.T(ctx, '?', 1440, 120, { size: 90, color: C.coral, alpha: P.fin(t, ev.c1_lean, 0.4) }); }
    P.sol(ctx, { x: 820, y: 860, s: 0.55, t, mood: 'think', gesture: 'point', point: P.oc((t - ev.c1_else) / 0.5), mouth: P.talk(t), k: P.fin(t, ev.c1_s4 + 0.3, 0.4), look: [1, -0.3] });
  }, { in: { type: 'fade', dur: 0.35 } });
})();
