// Chapter 2 — The lean. Earth's axis leans ~23.4° and keeps pointing the same way (towards the North Star) all year · June: the north
// leans in; December: it leans away, the Sun stays low, light arrives at a slant · torch: same energy, spread thin · London gets under
// 8 hours of daylight on the solstice (7 h 49 min); Tromsø: no sunrise from 27 Nov to 15 Jan · weaker light, fewer hours = winter.
(function () {
  const { U, G, P, SCORE: S, LDN } = globalThis; const { clamp, lerp, ease } = U; const { ev } = S; const C = P.C;
  const W = G.W, H = G.H;
  P.cardShot('c2', 2, 'The lean', (ctx, t) => { const t0 = S.CH.c2.t0;
    const tilt = P.eio((t - ev.c2_h + 0.2) / 0.7) * 0.41;
    P.globe(ctx, 1640, 520, 100, t, { tilt, spin: t * 0.6, light: -0.6, axis: true, axisLen: 1.5, k: P.pop(t, t0 + 0.6, 0.5) });
  });

  // S1 — the axis leans ~23.4° and keeps pointing the same way, towards the North Star
  P.shot(ev.c2_s1, (ctx, t) => {
    P.bgInk(ctx, t, { color: C.night, stars: 50 });
    const tilt = P.eio((t - ev.c2_axis) / 1.1) * 0.409;
    const gx = 760, gy = 590, r = 250;
    P.line(ctx, gx, gy - r * 1.6, gx, gy + r * 1.6, C.paper, 4, 0.5 * P.fin(t, ev.c2_axis - 0.3, 0.3), 1, [14, 12]);
    P.globe(ctx, gx, gy, r, t, { tilt, spin: t * 0.5, light: -0.5, night: 0.45, axis: true, axisLen: 1.5, k: P.pop(t, ev.c2_s1 + 0.1, 0.5), star: false });
    const ak = P.oc((t - ev.c2_235 + 0.3) / 0.5); if (ak > 0) { P.stroke(ctx, (c) => { c.beginPath(); c.arc(gx, gy, r * 1.35, -Math.PI / 2, -Math.PI / 2 + tilt * ak); }, C.coral, 8, 1); }
    P.counter(ctx, { x: 1420, y: 380, from: 0, to: 23.4, decimals: 1, t, t0: ev.c2_235 - 0.3, t1: ev.c2_235 + 0.5, size: 130, color: C.coral, suffix: '°', sub: 'ABOUT 23½ DEGREES' });
    // North Star along the axis line
    const sk = P.pop(t, ev.c2_star - 0.1, 0.5); const nx = gx + Math.sin(tilt) * r * 2.3, ny = gy - Math.cos(tilt) * r * 2.3;
    if (sk > 0) { P.line(ctx, gx + Math.sin(tilt) * r * 1.5, gy - Math.cos(tilt) * r * 1.5, nx, ny, C.sun2, 4, 0.7 * clamp(sk), 1, [8, 10]); P.glow(ctx, nx, ny, 110, C.sun2, sk); P.star(ctx, nx, ny, 34 * sk, C.sun2, t); }
    P.chip(ctx, 'NORTH STAR', nx + 150, ny + 30, t, ev.c2_star + 0.1, { size: 30, color: C.sun2 });
    P.chip(ctx, 'SAME DIRECTION, ALL YEAR', 1420, 640, t, ev.c2_same, { size: 34, color: C.white });
    P.sol(ctx, { x: 1520, y: 880, s: 0.5, t, mood: 'happy', mouth: P.talk(t), k: P.fin(t, ev.c2_s1 + 0.6, 0.4), look: [-0.8, -0.8] });
    P.source(ctx, 'NASA (axial tilt ≈ 23.4°)', t, ev.c2_235 + 0.5, { dark: true });
  });

  // S2 — June: the north leans towards the Sun; December: away · the Sun stays low, light arrives at a slant
  P.shot(ev.c2_s2, (ctx, t) => {
    P.bgInk(ctx, t, { color: C.night, stars: 50 });
    P.stroke(ctx, (c) => { c.beginPath(); c.ellipse(960, 520, 640, 150, 0, 0, 6.283); }, C.sun2, 4, 0.6, [18, 14]);
    P.sunDisc(ctx, 960, 520, 95, t, { glow: 0.9 });
    const jk = P.pop(t, ev.c2_june - 0.2, 0.5), dk = P.pop(t, ev.c2_dec - 0.2, 0.5);
    P.globe(ctx, 320, 520, 130, t, { tilt: 0.41, spin: t * 0.7, light: 0, night: 0.6, axis: true, k: jk });
    P.globe(ctx, 1600, 520, 130, t, { tilt: 0.41, spin: t * 0.7, light: Math.PI, night: 0.6, axis: true, k: dk });
    P.chip(ctx, 'JUNE', 320, 230, t, ev.c2_june, { size: 38, color: C.sun2 }); P.chip(ctx, 'NORTH LEANS IN', 320, 800, t, ev.c2_towards, { size: 30, color: C.white });
    P.chip(ctx, 'DECEMBER', 1600, 230, t, ev.c2_dec, { size: 38, color: C.ice }); P.chip(ctx, 'NORTH LEANS AWAY', 1600, 800, t, ev.c2_away, { size: 30, color: C.white });
    // inset: a low December Sun, slanting light
    const ik = P.pop(t, ev.c2_low - 0.2, 0.45); if (ik > 0) P.at(ctx, 960, 870, ik, 0, () => { ctx.save(); P.rRect(-300, -130, 600, 250, 88, 3)(ctx); ctx.clip();
      P.bandSky(ctx, t, [C.ice2, C.ice, C.rose], { y0: -130, y1: 60, seed: 3 }); ctx.restore();
      ctx.save(); P.rRect(-300, -130, 600, 250, 88, 3)(ctx); ctx.clip(); P.block(ctx, P.rRect(-310, 50, 620, 80, 89, 2), C.snow, { lw: 4 });
      const sx = -200, sy = 20 - 30 * P.oc((t - ev.c2_low) / 0.6); P.sunDisc(ctx, sx, sy, 34, t, { glow: 0.6 });
      for (let q = 0; q < 4; q++) P.arrow(ctx, sx + 40, sy + 4 + q * 8, 160 + q * 40, 50, { color: C.gold, lw: 5, head: 18, k: P.oc((t - ev.c2_slant + q * 0.08) / 0.5) });
      ctx.restore(); P.stroke(ctx, P.rRect(-300, -130, 600, 250, 88, 3), C.ink, 6); P.T(ctx, 'DECEMBER SUN: LOW', 0, -150, { size: 30, color: C.paper }); });
  }, { in: { type: 'push', dir: 'left', dur: 0.5 } });

  // S3 — torch: straight down = small bright spot; tilted = bigger, dimmer patch · same energy, spread thin
  P.shot(ev.c2_s3, (ctx, t) => {
    P.bgPaper(ctx, t);
    const gy = 800; P.block(ctx, P.rRect(120, gy, 1680, 40, 22, 2), C.paper3, { lw: 5 });
    // grid on the table to count the lit squares
    for (let i = 0; i <= 24; i++) P.line(ctx, 160 + i * 66, gy + 2, 160 + i * 66, gy + 38, C.ink, 2, 0.35);
    // straight torch (left)
    const k1 = P.pop(t, Math.min(ev.c2_torch - 0.2, ev.c2_s3 + 0.4), 0.4); const on1 = P.fin(t, ev.c2_torch, 0.15);
    if (k1 > 0) { if (on1 > 0) { P.fill(ctx, P.path([[520 - 36, 420], [520 + 36, 420], [520 + 100, gy], [520 - 100, gy]]), C.sun2, 0.45 * on1); P.fill(ctx, (c) => { c.beginPath(); c.ellipse(520, gy, 100, 14, 0, 0, 6.283); }, C.sun, 0.95 * on1); P.glow(ctx, 520, gy, 160, C.sun, on1); }
      P.at(ctx, 520, 420, k1, 0, () => P.torch(ctx, 0, 0, Math.PI / 2, 1, { on: 0 })); }
    P.chip(ctx, 'SMALL, BRIGHT', 520, 900, t, ev.c2_spot, { size: 34, color: C.sun, fg: C.ink });
    // tilted torch (right)
    const tk = P.eio((t - ev.c2_tilt + 0.2) / 0.6); const ang = lerp(Math.PI / 2, 0.75, tk); const k2 = P.pop(t, Math.min(ev.c2_tilt - 0.4, ev.c2_s3 + 0.7), 0.4);
    if (k2 > 0) { const hx = 1080, hy = 420; const spread = 0.21; const L = (gy - hy) / Math.sin(ang);
      const a1 = ang - spread, a2 = ang + spread; const x1 = hx + (gy - hy) / Math.tan(a2), x2 = hx + (gy - hy) / Math.tan(a1);
      const cx = (x1 + x2) / 2, rx = Math.abs(x2 - x1) / 2; const dim = 1 - 0.55 * tk;
      P.fill(ctx, P.path([[hx, hy - 30], [hx, hy + 30], [x1, gy], [x2, gy]]), C.sun2, 0.4 * dim); P.fill(ctx, (c) => { c.beginPath(); c.ellipse(cx, gy, rx, 14, 0, 0, 6.283); }, C.sun, 0.95 * dim); P.glow(ctx, cx, gy, rx * 1.4, C.sun, dim * 0.8);
      P.at(ctx, hx, hy, k2, 0, () => P.torch(ctx, 0, 0, ang, 1, { on: 0 }));
      P.chip(ctx, 'BIGGER, DIMMER', cx, 900, t, ev.c2_dim, { size: 34, color: C.stone, fg: C.ink }); }
    P.slab(ctx, 'SAME ENERGY, SPREAD THIN', 960, 150, t, ev.c2_thin, { size: 66, color: C.blue2 });
    P.sol(ctx, { x: 1700, y: 300, s: 0.42, t, mood: 'happy', mouth: P.talk(t), k: P.fin(t, ev.c2_s3 + 0.3, 0.3), look: [-1, 0.5] });
  }, { in: { type: 'fade', dur: 0.35 } });

  // S4 — London: under 8 hours of daylight on the solstice · Tromsø: no sunrise at all, 27 Nov → 15 Jan
  P.shot(ev.c2_s4, (ctx, t) => {
    const tr = P.eio((t - ev.c2_tromso + 0.5) / 0.8);
    // left half: London day bar
    P.bgPaper(ctx, t);
    ctx.save(); ctx.translate(-tr * 1920, 0);
    const X0 = 200, X1 = 1720, Y = 520; const bk = P.oc((t - ev.c2_s4) / 0.6);
    P.T(ctx, 'LONDON · 21 DECEMBER · 24 HOURS', 960, 330, { size: 40, alpha: bk });
    P.block(ctx, P.rRect(X0, Y - 50, (X1 - X0) * bk, 100, 3, 2), C.night, { lw: 5 });
    const rise = LDN.rise[20] / 86400, set = LDN.set[20] / 86400; const dk = P.oc((t - ev.c2_shortd) / 0.6);
    if (dk > 0) { const xa = lerp(X0, X1, rise), xb = lerp(X0, X1, set), xm = (xa + xb) / 2, hw = (xb - xa) / 2 * dk; P.block(ctx, P.rRect(xm - hw, Y - 50, hw * 2, 100, 4, 2), C.sun, { lw: 5 }); P.sunDisc(ctx, xm, Y - 130, 40 * dk, t, { glow: 0.4 }); }
    for (let h = 0; h <= 24; h += 6) { const x = lerp(X0, X1, h / 24); P.line(ctx, x, Y + 56, x, Y + 76, C.ink, 4, bk); P.T(ctx, String(h).padStart(2, '0') + ':00', x, Y + 116, { size: 28, fam: 'slab', alpha: bk }); }
    P.counter(ctx, { x: 960, y: 830, from: 12, to: 7.82, t, t0: ev.c2_8h - 0.5, t1: ev.c2_8h + 0.3, size: 110, color: C.blue2, fmt: (n) => Math.floor(n) + ' h ' + String(Math.round((n % 1) * 60)).padStart(2, '0') + ' min', sub: 'OF DAYLIGHT — UNDER 8 HOURS' });
    ctx.restore();
    // right half: Tromsø polar night
    if (tr > 0) { ctx.save(); ctx.translate((1 - tr) * 1920, 0);
      P.bandSky(ctx, t, [C.night, C.night2, C.blue2, C.blue, C.ice2], { y0: 40, y1: 780, seed: 12 }); P.stars(ctx, t, 50, 21, { y1: 400 });
      P.glow(ctx, 960, 900, 420, C.rose, 0.6);
      const mt = [[-100, 1100], [-100, 760], [180, 520], [380, 700], [600, 430], [860, 720], [1120, 480], [1380, 690], [1600, 470], [2000, 760], [2000, 1100]];
      P.block(ctx, P.rPoly(mt, 14, 6), C.snow, { lw: 6, hatch: { col: C.ice2, gap: 12, a: 0.6, ang: 0.9 }, bbox: [0, 400, 1920, 700] });
      P.block(ctx, P.rRect(-40, 820, 2000, 300, 15, 3), C.ice, { lw: 5 });
      for (let i = 0; i < 9; i++) { const x = 300 + i * 160, y = 900 + (i % 2) * 30; P.block(ctx, P.rRect(x, y - 50, 70, 50, i + 3, 2), C.ochre, { lw: 4 }); P.fill(ctx, P.rRect(x + 22, y - 36, 22, 22, i, 1), C.sun2); P.block(ctx, P.path([[x - 10, y - 50], [x + 35, y - 86], [x + 80, y - 50]]), C.snow, { lw: 4 }); }
      P.chip(ctx, 'TROMSØ, NORWAY', 960, 150, t, ev.c2_tromso, { size: 40, color: C.white });
      P.slab(ctx, 'NO SUNRISE AT ALL', 960, 300, t, ev.c2_norise, { size: 70, color: C.ink, fg: C.sun2 });
      P.calPage(ctx, 520, 610, 0.75, 27, { month: 'NOVEMBER', color: C.blue2, k: P.pop(t, ev.c2_nov, 0.45), rot: -0.05 });
      P.calPage(ctx, 1400, 610, 0.75, 15, { month: 'JANUARY', color: C.blue2, k: P.pop(t, ev.c2_jan, 0.45), rot: 0.05 });
      P.arrow(ctx, 640, 610, 1270, 610, { color: C.sun2, k: P.oc((t - ev.c2_jan) / 0.5), lw: 8 });
      P.source(ctx, 'sunrise-sunset.org · Visit Tromsø / Fjord Tours (polar night)', t, ev.c2_nov, { dark: true });
      ctx.restore(); }
  }, { in: { type: 'push', dir: 'left', dur: 0.5 } });

  // S5 — weaker light + fewer hours = winter · once a year the lean reaches its limit
  P.shot(ev.c2_s5, (ctx, t) => {
    P.bgPaper(ctx, t);
    P.slab(ctx, 'WEAKER LIGHT', 520, 260, t, ev.c2_weak, { size: 70, color: C.stone2 });
    P.T(ctx, '+', 960, 290, { size: 110, color: C.ink, alpha: P.fin(t, ev.c2_fewer - 0.1, 0.2) });
    P.slab(ctx, 'FEWER HOURS', 1400, 260, t, ev.c2_fewer, { size: 70, color: C.blue2 });
    P.slab(ctx, '= WINTER', 960, 470, t, ev.c2_winter, { size: 100, color: C.ice, fg: C.ink });
    if (t > ev.c2_winter) P.snowfall(ctx, t, { n: 40, a: P.fin(t, ev.c2_winter, 0.5) * 0.9, seed: 5 });
    // tilt gauge hitting its stop
    const gk = P.pop(t, ev.c2_limit - 0.8, 0.4); if (gk > 0) P.at(ctx, 960, 900, gk, 0, () => {
      P.block(ctx, (c) => { c.beginPath(); c.arc(0, 0, 230, Math.PI, 0); c.closePath(); }, C.white, { lw: 6 });
      for (let q = 0; q <= 8; q++) { const a = Math.PI + q / 8 * Math.PI; P.line(ctx, Math.cos(a) * 190, Math.sin(a) * 190, Math.cos(a) * 220, Math.sin(a) * 220, C.ink, 4); }
      P.fill(ctx, (c) => { c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, 220, -0.35, 0); c.closePath(); }, C.coral, 0.85);
      const sw = P.oc((t - ev.c2_limit + 0.7) / 0.7); const a = lerp(Math.PI + 0.6, -0.35, sw) + (t > ev.c2_limit ? Math.sin((t - ev.c2_limit) * 30) * 0.04 * Math.exp(-(t - ev.c2_limit) * 6) : 0);
      P.line(ctx, 0, 0, Math.cos(a) * 200, Math.sin(a) * 200, C.ink, 10); P.circ(ctx, 0, 0, 18, C.ink); P.T(ctx, 'THE LEAN', 0, 50, { size: 34 }); });
    P.chip(ctx, 'AT ITS LIMIT: THE SOLSTICE', 1450, 800, t, ev.c2_limit, { size: 34, color: C.coral, fg: C.paper });
  }, { in: { type: 'fade', dur: 0.35 } });
})();
