// Chapter 6 — Other worlds, other winters. Uranus is tipped ~98° (NASA 97.77°) and rolls around the Sun on its side; 1 year = 84 Earth
// years · for nearly a quarter of that year the Sun shines almost straight down on one pole, the other half has a 21-year dark winter;
// maybe knocked over by a giant collision · Earth's own tilt rocks between 22.1° and 24.5° over ~41,000 years, now slowly shrinking ·
// those rocks change how sharp seasons are and help pace the ice ages. Tiny angles, enormous consequences.
(function () {
  const { U, G, P, SCORE: S } = globalThis; const { clamp, lerp, ease } = U; const { ev } = S; const C = P.C;
  const W = G.W, H = G.H; const TILT_U = 97.77 * Math.PI / 180;
  P.cardShot('c6', 6, 'Other worlds, other winters', (ctx, t) => { const t0 = S.CH.c6.t0; P.planet(ctx, 1720, 620, 70, t, { tilt: TILT_U, rings: true, light: Math.PI, night: 0.5, k: P.pop(t, t0 + 0.6, 0.5) }); });

  // S1 — Uranus: tipped ~98°, rolling around the Sun on its side; one year = 84 Earth years
  P.shot(ev.c6_s1, (ctx, t) => {
    P.bgInk(ctx, t, { color: C.night, stars: 70 });
    const OX = 960, OY = 600; P.stroke(ctx, (c) => { c.beginPath(); c.ellipse(OX, OY, 720, 260, 0, 0, 6.283); }, C.ice, 4, 0.55, [18, 14]);
    P.sunDisc(ctx, OX, OY, 70, t, { glow: 0.9 });
    const th = 0.25 + (t - ev.c6_s1) * 0.08 + P.eio((t - ev.c6_84) / 2) * 1.2; const ux = OX + Math.cos(th) * 720, uy = OY + Math.sin(th) * 260;
    const light = Math.atan2(OY - uy, OX - ux) + Math.PI / 2 + Math.PI;
    P.planet(ctx, ux, uy, 120, t, { tilt: TILT_U, rings: true, light: Math.atan2(OY - uy, OX - ux) - Math.PI / 2 + Math.PI, night: 0.6, k: P.pop(t, ev.c6_uranus - 0.2, 0.5) });
    const ak = P.oc((t - ev.c6_98 + 0.3) / 0.6); if (ak > 0) { ctx.save(); ctx.translate(ux, uy); ctx.rotate(TILT_U); P.line(ctx, 0, -220, 0, 220, C.coral, 7, ak); P.circ(ctx, 0, -220, 10, C.coral, ak); ctx.restore(); P.line(ctx, ux, uy - 240, ux, uy + 240, C.paper, 3, 0.5 * ak, 1, [10, 10]); }
    P.chip(ctx, 'URANUS', 360, 150, t, ev.c6_uranus, { size: 42, color: C.ice });
    P.counter(ctx, { x: 360, y: 360, from: 0, to: 98, t, t0: ev.c6_98 - 0.4, t1: ev.c6_98 + 0.4, size: 110, color: C.coral, suffix: '°', sub: 'TIPPED OVER (NASA: 97.77°)' });
    P.chip(ctx, 'ROLLS ON ITS SIDE', 1560, 150, t, ev.c6_side, { size: 34, color: C.white });
    P.slab(ctx, '1 YEAR = 84 EARTH YEARS', 1300, 960, t, ev.c6_84, { size: 54, color: C.ice, fg: C.ink });
    P.source(ctx, 'NASA Science: Uranus facts', t, ev.c6_98 + 0.4, { dark: true, t1: ev.c6_84 - 0.2 });
  });

  // S2 — one pole in near-constant sunlight, the other half in a 21-year dark winter · a giant collision may have knocked it over
  P.shot(ev.c6_s2, (ctx, t) => {
    P.bgInk(ctx, t, { color: C.night, stars: 70 });
    const fb = P.eio((t - ev.c6_coll + 0.6) / 0.6); // flashback crossfade
    if (fb < 1) { ctx.save(); ctx.globalAlpha *= 1 - fb;
      P.sunDisc(ctx, 140, 560, 110, t, { glow: 1 });
      for (let q = 0; q < 6; q++) P.arrow(ctx, 300, 340 + q * 80, 560, 340 + q * 80, { color: C.sun2, lw: 6, head: 22, k: P.oc((t - ev.c6_s2 - q * 0.05) / 0.5), a: 0.7 });
      P.planet(ctx, 960, 560, 270, t, { tilt: TILT_U, rings: false, light: 0, night: 0, poleGlow: P.fin(t, ev.c6_pole - 0.2, 0.5) * 0.9 });
      const dk = P.fin(t, ev.c6_dark - 0.2, 0.6); if (dk > 0) { ctx.save(); P.rCirc(960, 560, 270, 21, 4)(ctx); ctx.clip(); ctx.fillStyle = P.rgba(C.night, 0.78 * dk); ctx.fillRect(960 + 40, 250, 400, 640); ctx.restore(); P.stroke(ctx, P.rCirc(960, 560, 270, 21, 4), C.ink, 6); }
      P.chip(ctx, 'SUN ALMOST STRAIGHT DOWN ON ONE POLE', 760, 150, t, ev.c6_pole, { size: 32, color: C.sun2 });
      P.counter(ctx, { x: 1560, y: 560, from: 0, to: 21, t, t0: ev.c6_21 - 0.5, t1: ev.c6_21 + 0.4, size: 120, color: C.ice2, fmt: (n) => String(Math.round(n)), sub: 'YEARS OF DARK WINTER' });
      P.chip(ctx, 'FOR NEARLY A QUARTER OF ITS YEAR', 760, 980, t, ev.c6_quarter, { size: 30, color: C.white });
      ctx.restore(); }
    if (fb > 0) { ctx.save(); ctx.globalAlpha *= fb; P.bgInk(ctx, t, { color: C.dusk, stars: 30, seed: 9 });
      const hitT = ev.c6_coll + 0.25; const rk = clamp((t - (hitT - 0.9)) / 0.9); const tiltK = P.oc((t - hitT) / 1.2);
      P.planet(ctx, 960, 580, 230, t, { tilt: lerp(0.15, TILT_U, tiltK), rings: true, color: C.ice2, light: null, k: 1 });
      if (t < hitT + 0.05) P.block(ctx, P.rCirc(lerp(1800, 1150, rk), lerp(150, 440, rk), 60, 33, 6), C.stone2, { lw: 5 });
      if (t >= hitT) { P.glow(ctx, 1130, 450, 300 * clamp(1 - (t - hitT) / 1.2), C.sun2, 1); P.chips(ctx, 1130, 450, t, hitT, { n: 18, r: 260, seed: 4, colors: [C.stone, C.sun2, C.coral] }); }
      P.chip(ctx, 'LONG AGO… A GIANT COLLISION?', 960, 150, t, ev.c6_coll - 0.3, { size: 38, color: C.paper });
      P.note(ctx, 'a leading idea, not proven', 960, 1000, t, ev.c6_coll, { color: C.paper, size: 28 });
      ctx.restore(); }
  }, { in: { type: 'push', dir: 'left', dur: 0.5 } });

  // S3 — Earth's own lean rocks between 22.1° and 24.5° over ~41,000 years; right now it is slowly shrinking
  P.shot(ev.c6_s3, (ctx, t) => {
    P.bgPaper(ctx, t);
    // the chart: obliquity over time (schematic sine through today's 23.4°, decreasing)
    const X0 = 760, X1 = 1760, Y0 = 300, Y1 = 760; const lo = 22.1, hi = 24.5; const py = (v) => lerp(Y1, Y0, (v - lo) / (hi - lo));
    const fk = P.oc((t - ev.c6_s3) / 0.5); P.trace(ctx, [[X0, Y0 - 30], [X0, Y1], [X1, Y1]], fk, C.ink, 5);
    [[24.5, ev.c6_245], [23.4, ev.c6_s3], [22.1, ev.c6_221]].forEach(([v, t0]) => { const a = P.fin(t, t0, 0.3); P.line(ctx, X0, py(v), X1, py(v), C.stone, 3, 0.6 * a, 1, [10, 10]); P.T(ctx, v.toFixed(1) + '°', X0 - 16, py(v) + 12, { size: 34, align: 'right', alpha: a, color: v === 23.4 ? C.coral : C.ink }); });
    const pts = []; const nowF = 0.62; for (let i = 0; i <= 80; i++) { const f = i / 80; const ph = (f - nowF) * 2 * Math.PI * 2 + Math.asin((23.44 - 23.3) / 1.2) ; pts.push([lerp(X0, X1, f), py(23.3 + 1.2 * Math.sin(-(f - nowF) * 2 * Math.PI * 2 + 0.12))]); }
    P.trace(ctx, pts, P.oc((t - ev.c6_41k + 0.3) / 1.4), C.blue2, 7);
    const ak = P.oc((t - ev.c6_41k) / 0.6); if (ak > 0) { const xa = lerp(X0, X1, nowF - 0.25), xb = lerp(X0, X1, nowF + 0.25); P.line(ctx, xa, Y1 + 50, xb, Y1 + 50, C.ink, 5, ak); P.T(ctx, '≈ 41,000 YEARS', (xa + xb) / 2, Y1 + 100, { size: 34, alpha: ak }); }
    const nx = lerp(X0, X1, nowF), ny = py(23.3 + 1.2 * Math.sin(0.12)); const nk = P.pop(t, ev.c6_shrink - 0.3, 0.4);
    if (nk > 0) { P.circ(ctx, nx, ny, 14 * nk, C.coral); P.arrow(ctx, nx + 10, ny + 10, nx + 90, ny + 70, { color: C.coral, k: P.oc((t - ev.c6_shrink) / 0.5) }); P.chip(ctx, 'NOW: SHRINKING', nx + 120, ny - 60, t, ev.c6_shrink, { size: 30, color: C.coral, fg: C.paper }); }
    // the rocking globe (angle exaggerated so you can see it)
    const rock = 23.3 + 1.2 * Math.sin((t - ev.c6_s3) * 1.6); const vis = 23.4 + (rock - 23.4) * 6;
    P.globe(ctx, 360, 560, 190, t, { tilt: vis * Math.PI / 180, spin: t * 0.6, light: -0.6, axis: true, axisLen: 1.45, k: P.pop(t, ev.c6_s3 + 0.1, 0.5) });
    P.note(ctx, 'rocking exaggerated ×6', 360, 960, t, ev.c6_s3 + 0.5);
    P.chip(ctx, "EVEN EARTH'S LEAN ISN'T FIXED", 1260, 160, t, ev.c6_fixed, { size: 34, color: C.white });
    P.source(ctx, 'NASA Science: Milankovitch cycles', t, ev.c6_41k + 0.3);
  }, { in: { type: 'fade', dur: 0.35 } });

  // S4 — sharper or softer seasons; they help pace the ice ages · tiny angles, enormous consequences
  P.shot(ev.c6_s4, (ctx, t) => {
    P.bgInk(ctx, t, { color: C.night2, stars: 40 });
    const ice = 0.5 + 0.5 * Math.sin((t - ev.c6_ice) * 1.4); const ik = P.fin(t, ev.c6_ice - 0.3, 0.5);
    P.globe(ctx, 640, 560, 260, t, { tilt: 0.41, spin: t * 0.4, light: -0.5, night: 0.4, k: P.pop(t, ev.c6_s4, 0.5) });
    if (ik > 0) { ctx.save(); P.rCirc(640, 560, 260, 3, 3)(ctx); ctx.clip(); ctx.translate(640, 560); ctx.rotate(0.41); P.block(ctx, P.rEll(0, -260, 330, lerp(60, 200, ice) , 41, 8), C.snow, { lw: 5, a: ik, hatch: { col: C.ice2, gap: 12, a: 0.6 }, bbox: [-330, -470, 660, 420] }); ctx.restore(); }
    P.chip(ctx, 'SHARPER OR SOFTER SEASONS', 1340, 250, t, ev.c6_sharp, { size: 32, color: C.white });
    P.chip(ctx, 'ICE AGES COME AND GO', 1340, 360, t, ev.c6_ice, { size: 32, color: C.ice });
    P.slab(ctx, 'TINY ANGLES.', 1340, 600, t, ev.c6_tiny, { size: 62, color: C.paper, fg: C.ink });
    P.slab(ctx, 'ENORMOUS CONSEQUENCES.', 1340, 760, t, ev.c6_enorm, { size: 62, color: C.coral });
  }, { in: { type: 'push', dir: 'left', dur: 0.5 } });
})();
