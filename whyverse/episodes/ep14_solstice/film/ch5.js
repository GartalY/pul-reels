// Chapter 5 — The extra thirty seconds. Myth: a day is exactly 24 h (the clock's is; the Sun's isn't) · one spin ≈ 23 h 56 min; Earth
// also moves along its orbit, so it turns ~4 min more to face the Sun again (an average) · early January: closest + fastest → a little
// extra · near the solstice the Sun's drift runs straight along Earth's spin → a little extra again · late December: each solar day
// ≈ 24 h + 30 s; clocks tick 24 h → the Sun falls ~½ min behind every day · closer to the equator the earliest sunset is in November.
(function () {
  const { U, G, P, SCORE: S } = globalThis; const { clamp, lerp, ease } = U; const { ev } = S; const C = P.C;
  const W = G.W, H = G.H;
  P.cardShot('c5', 5, 'The extra thirty seconds', (ctx, t) => { const t0 = S.CH.c5.t0; const k = P.pop(t, t0 + 0.6, 0.5);
    if (k > 0) P.at(ctx, 1720, 620, k, 0.05, () => { P.block(ctx, P.rRect(-110, -50, 220, 100, 5, 2), C.coral, { lw: 5 }); P.T(ctx, '+30 s', 0, 22, { size: 54, color: C.paper }); }); });

  // top-down Earth with a little marker ("you"), spinning; the Sun far to the left
  const topEarth = (ctx, x, y, r, ang, t, k = 1) => { if (k <= 0.01) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
    P.block(ctx, P.rCirc(0, 0, r, 5, 2), C.blue, { lw: 6, gouge: { col: C.ice, wd: 3, gap: 16, cover: 0.5, seed: 3, len: [0.1, 0.3] }, bbox: [-r, -r, 2 * r, 2 * r] });
    ctx.rotate(ang); P.block(ctx, P.rEll(r * 0.3, -r * 0.2, r * 0.35, r * 0.25, 7, 3), C.green, { lw: 4 }); P.block(ctx, P.rEll(-r * 0.35, r * 0.3, r * 0.25, r * 0.3, 8, 3), C.green, { lw: 4 });
    P.block(ctx, P.rCirc(0, 0, r * 0.25, 9, 2), C.snow, { lw: 4 });
    P.line(ctx, 0, 0, -r * 1.25, 0, C.coral, 8); P.circ(ctx, -r * 1.25, 0, 14, C.coral); P.circ(ctx, 0, 0, 9, C.ink);
    ctx.restore(); };

  // S1 — one spin ≈ 23 h 56 min; meanwhile Earth moves along its orbit → ~4 extra minutes to face the Sun again
  P.shot(ev.c5_s1, (ctx, t) => {
    P.bgInk(ctx, t, { color: C.night, stars: 50 });
    const SX = 200, SY = 900, R = 1150; P.sunDisc(ctx, SX, SY, 110, t, { glow: 1 });
    P.stroke(ctx, (c) => { c.beginPath(); c.arc(SX, SY, R, -0.95, -0.05); }, C.sun2, 4, 0.6, [18, 14]);
    const a0 = -0.30, a1 = -0.50; const mv = P.eio((t - ev.c5_moves + 0.6) / 1.6); const oa = lerp(a0, a1, mv);
    const ex = SX + Math.cos(oa) * R, ey = SY + Math.sin(oa) * R; const toSun0 = Math.atan2(SY - (SY + Math.sin(a0) * R), SX - (SX + Math.cos(a0) * R)); const toSun = Math.atan2(SY - ey, SX - ex);
    const spin = P.eio((t - ev.c5_turns + 0.3) / 2.6) * 6.2832; const extra = P.eio((t - ev.c5_more) / 0.8) * (toSun - toSun0);
    const ang = toSun0 + Math.PI + spin + extra; // marker drawn along -x, so +π points it at the Sun
    // "same direction in space" dashed guide (parallel to the start direction)
    const gk = P.fin(t, ev.c5_moves + 0.6, 0.4); if (gk > 0) P.line(ctx, ex, ey, ex + Math.cos(toSun0) * 330, ey + Math.sin(toSun0) * 330, C.paper, 4, 0.7 * gk, 1, [12, 10]);
    const sk = P.fin(t, ev.c5_more - 0.2, 0.3); if (sk > 0) P.line(ctx, ex, ey, ex + Math.cos(toSun) * 420, ey + Math.sin(toSun) * 420, C.sun2, 5, sk, 1, [12, 10]);
    if (t > ev.c5_more) { ctx.save(); ctx.globalAlpha *= 0.6; ctx.fillStyle = C.coral; ctx.beginPath(); ctx.moveTo(ex, ey); ctx.arc(ex, ey, 260, toSun0, toSun0 + extra, extra < 0); ctx.closePath(); ctx.fill(); ctx.restore(); }
    topEarth(ctx, ex, ey, 130, ang, t, P.pop(t, ev.c5_s1 + 0.1, 0.5));
    P.counter(ctx, { x: 560, y: 230, from: 0, to: 23 * 60 + 56, t, t0: ev.c5_2356 - 0.6, t1: ev.c5_2356 + 0.4, size: 84, color: C.blue2, fmt: (n) => Math.floor(n / 60) + ' h ' + String(Math.round(n % 60)).padStart(2, '0') + ' min', sub: 'ONE FULL SPIN' });
    P.slab(ctx, '+ ABOUT 4 MIN', 560, 440, t, ev.c5_4, { size: 64, color: C.coral });
    P.chip(ctx, '= 24 HOURS (ON AVERAGE)', 560, 560, t, ev.c5_spot, { size: 34, color: C.sun2 });
    P.note(ctx, 'orbital motion exaggerated', 1560, 1000, t, ev.c5_moves, { color: C.paper });
  });

  // S2 — those 4 minutes are an average: early January, Earth is closest and fastest → a little extra
  P.shot(ev.c5_s2, (ctx, t) => {
    P.bgInk(ctx, t, { color: C.night, stars: 50 });
    const OX = 1000, OY = 560, rx = 600, ry = 300, c = 190; P.stroke(ctx, (q) => { q.beginPath(); q.ellipse(OX, OY, rx, ry, 0, 0, 6.283); }, C.sun2, 4, 0.7, [18, 14]);
    P.sunDisc(ctx, OX - c, OY, 70, t, { glow: 0.8 });
    const th = Math.PI - 0.35 + P.eio((t - ev.c5_s2) / 2.2) * 0.7; const ex = OX + Math.cos(th) * rx, ey = OY + Math.sin(th) * ry;
    const fk = P.fin(t, ev.c5_fast - 0.1, 0.3); for (let q = 0; q < 5; q++) P.line(ctx, ex + 10, ey - 70 + q * 32, ex + 90 + q * 14, ey - 90 + q * 30, C.paper, 5, fk * 0.8);
    P.globe(ctx, ex, ey, 60, t, { tilt: 0.41, spin: t, light: Math.PI / 2, equator: false });
    P.chip(ctx, 'EARLY JANUARY: CLOSEST', 420, 210, t, ev.c5_jan, { size: 32, color: C.white }); P.slab(ctx, '…AND FASTEST', 420, 320, t, ev.c5_fast, { size: 56, color: C.coral });
    P.chip(ctx, 'AVERAGE: 4 MIN', 1500, 200, t, ev.c5_avg, { size: 34, color: C.white });
    const wk = P.pop(t, ev.c5_catch - 0.1, 0.45); if (wk > 0) P.at(ctx, 1500, 360, wk, 0, () => { P.block(ctx, P.rRect(-300, -90, 600, 180, 3, 3), C.paper, { lw: 5 }); P.T(ctx, 'TURN A LITTLE', 0, -12, { size: 40 }); P.T(ctx, 'EXTRA TO CATCH UP', 0, 46, { size: 40, color: C.coral }); });
  }, { in: { type: 'fade', dur: 0.35 } });

  // S3 — near the solstice the Sun's slow drift runs straight along Earth's spin (all of it counts), not slanting across it
  P.shot(ev.c5_s3, (ctx, t) => {
    P.bgPaper(ctx, t);
    const X0 = 200, X1 = 1720, Y = 560, A = 230; const wave = (x) => Y - A * Math.sin((x - X0) / (X1 - X0) * 2 * Math.PI);
    P.block(ctx, P.rRect(X0 - 30, Y - 330, X1 - X0 + 60, 660, 11, 3), C.night2, { lw: 6 }); P.stars(ctx, t, 0);
    for (let i = 0; i < 70; i++) { const x = X0 + U.hash(i, 3) * (X1 - X0), y = Y - 300 + U.hash(i, 4) * 600; P.circ(ctx, x, y, 2 + U.hash(i, 5) * 2.5, C.snow, 0.7); }
    P.line(ctx, X0, Y, X1, Y, C.ice, 4, 0.8, 1, [16, 12]); P.T(ctx, 'SKY EQUATOR', X0 + 20, Y - 14, { size: 24, fam: 'slab', color: C.ice, align: 'left' });
    // spin direction arrows
    const sp = P.fin(t, ev.c5_s3 + 0.2, 0.4); for (let q = 0; q < 3; q++) P.arrow(ctx, 420 + q * 480, Y + 270, 600 + q * 480, Y + 270, { color: C.ice2, lw: 7, head: 24, a: sp });
    P.T(ctx, "EARTH'S SPIN CARRIES THE SKY THIS WAY →", 960, Y + 230, { size: 26, fam: 'slab', color: C.ice, alpha: sp });
    // the Sun's yearly path (sine), traced
    const pts = []; for (let x = X0; x <= X1; x += 12) pts.push([x, wave(x)]); P.trace(ctx, pts, P.oc((t - ev.c5_drift + 0.3) / 1.4), C.sun, 7);
    P.T(ctx, "THE SUN'S YEARLY PATH", X1 - 20, wave(X1 - 380) - 30, { size: 26, fam: 'slab', color: C.sun2, align: 'right', alpha: P.fin(t, ev.c5_drift + 0.6, 0.4) });
    // solstice (peak): drift straight along the spin
    const xs = X0 + (X1 - X0) * 0.25; const k1 = P.oc((t - ev.c5_along) / 0.4); if (k1 > 0) { P.sunDisc(ctx, xs, wave(xs), 30, t, { glow: 0.5 }); P.arrow(ctx, xs + 40, wave(xs) + 70, xs + 220, wave(xs) + 70, { color: C.coral, lw: 9, k: k1 }); P.chip(ctx, 'SOLSTICE: ALL OF IT COUNTS', xs + 80, wave(xs) - 90, t, ev.c5_along, { size: 28, color: C.coral, fg: C.paper }); }
    // equinox (crossing): slanted → only part counts
    const xe = X0 + (X1 - X0) * 0.5; const k2 = P.oc((t - ev.c5_slant) / 0.4); if (k2 > 0) { const sl = Math.atan2(wave(xe + 60) - wave(xe - 60), 120); P.sunDisc(ctx, xe, Y, 30, t, { glow: 0.5 }); P.arrow(ctx, xe, Y, xe + Math.cos(sl) * 200, Y + Math.sin(sl) * 200, { color: C.stone, lw: 9, k: k2 }); P.line(ctx, xe, Y + 4, xe + Math.cos(sl) * 200, Y + 4, C.ice, 5, k2, 1, [8, 8]); P.chip(ctx, 'EQUINOX: SLANTED, ONLY PART', xe + 200, Y + 150, t, ev.c5_slant, { size: 28, color: C.white }); }
    P.slab(ctx, 'A LITTLE EXTRA, AGAIN', 960, 150, t, ev.c5_again, { size: 56, color: C.coral });
    P.chip(ctx, 'THE TILT', 960, 150, t, ev.c5_tilt, { size: 40, color: C.white, t1: ev.c5_again });
  }, { in: { type: 'push', dir: 'left', dur: 0.5 } });

  // S4 — both together: late-December solar day ≈ 24 h + 30 s; clocks tick 24 h → the Sun falls ~½ min behind every day
  P.shot(ev.c5_s4, (ctx, t) => {
    P.bgPaper(ctx, t);
    P.counter(ctx, { x: 560, y: 250, from: 0, to: 30, t, t0: ev.c5_s4 + 0.5, t1: ev.c5_30 + 0.2, size: 70, color: C.coral, fmt: (n) => '24 h 00 min ' + String(Math.round(n)).padStart(2, '0') + ' s', sub: "THE SUN'S DAY · LATE DECEMBER" });
    P.counter(ctx, { x: 1360, y: 250, from: 0, to: 0, t, t0: ev.c5_clocks, t1: ev.c5_clocks + 0.1, size: 70, color: C.blue2, fmt: () => '24 h 00 min 00 s', sub: "YOUR CLOCK'S DAY" });
    // the race: day by day the Sun falls behind the clock
    const Y = 720, X0 = 260, X1 = 1680; const rk = P.fin(t, ev.c5_exactly - 0.2, 0.4);
    if (rk > 0) { ctx.save(); ctx.globalAlpha *= rk; P.block(ctx, P.rRect(X0 - 40, Y - 70, X1 - X0 + 80, 140, 19, 3), C.white, { lw: 5 });
      const days = clamp((t - ev.c5_falls + 0.4) / 3.2) * 10; const cxp = lerp(X0 + 80, X1 - 140, clamp(days / 10)); const gap = days * 30; // seconds
      P.clock(ctx, cxp + 60, Y, 50, 12 * 60, { numerals: false }); P.sol(ctx, { x: cxp - 60 - gap * 0.9, y: Y, s: 0.3, t, mood: days > 3 ? 'worry' : 'happy', spin: 2 });
      if (gap > 5) { P.line(ctx, cxp - 60 - gap * 0.9 + 40, Y - 70, cxp + 10, Y - 70, C.coral, 5); P.T(ctx, '−' + Math.floor(gap / 60) + ' min ' + String(Math.round(gap % 60)).padStart(2, '0') + ' s', (cxp - gap * 0.45), Y - 90, { size: 34, color: C.coral }); }
      P.T(ctx, 'DAY ' + Math.min(10, Math.floor(days) + 1), X0, Y + 130, { size: 34, align: 'left' }); ctx.restore(); }
    P.slab(ctx, '½ MINUTE BEHIND, EVERY DAY', 960, 960, t, ev.c5_behind, { size: 58, color: C.ink, fg: C.sun2 });
    P.source(ctx, 'Scientific American · timeanddate.com', t, ev.c5_30 + 0.3);
  }, { in: { type: 'fade', dur: 0.35 } });

  // S5 — that's the slide · and not just London: nearer the equator the earliest sunset comes even sooner, in November
  P.shot(ev.c5_s5, (ctx, t) => {
    P.bgInk(ctx, t, { color: C.night2, stars: 40 });
    const gx = 700, gy = 560, r = 330; P.globe(ctx, gx, gy, r, t, { tilt: 0, spin: 0.2 + t * 0.05, light: null, k: P.pop(t, ev.c5_s5 + 0.1, 0.5) });
    const pin = (lat, lab, sub, t0, col, dy = 0) => { const y = gy - Math.sin(lat * Math.PI / 180) * r, x = gx + Math.cos(lat * Math.PI / 180) * r * 0.3; const k = P.pop(t, t0, 0.4); if (k <= 0) return;
      P.line(ctx, x, y, 1180, y + dy, C.paper, 4, clamp(k), 1, [10, 8]); P.circ(ctx, x, y, 12 * k, col); P.chip(ctx, lab, 1180, y + dy, t, t0 + 0.1, { size: 32, color: col, fg: C.ink, sub, align: 'left' }); };
    pin(51.5, 'LONDON · 51°N', 'earliest sunset ~12 December', ev.c5_london, C.sun2, -60);
    pin(40.7, 'NEW YORK · 41°N', 'earliest sunset ~7 December', ev.c5_london + 0.7, C.white, 50);
    pin(10, 'NEAR THE EQUATOR', 'earliest sunset in November', ev.c5_nov, C.coral);
    P.chip(ctx, "THAT'S THE SLIDE", 700, 120, t, ev.c5_slide, { size: 36, color: C.white });
    P.source(ctx, 'timeanddate.com · sunrise-sunset.org', t, ev.c5_london + 0.5, { dark: true });
  }, { in: { type: 'push', dir: 'left', dur: 0.5 } });

  // S6 — the lean gives us seasons; lean + stretched orbit shuffle the calendar · but what if the lean were different?
  P.shot(ev.c5_s6, (ctx, t) => {
    P.bgPaper(ctx, t);
    const row = (y, t0, items, res, col) => { const k = P.pop(t, t0, 0.45); if (k <= 0) return; P.at(ctx, 0, y, 1, 0, () => {
      items.forEach((fn, i) => fn(460 + i * 300, 0, k)); P.T(ctx, '→', 1080, 26, { size: 80, alpha: clamp(k) }); P.slab(ctx, res, 1450, 0, t, t0 + 0.15, { size: 52, color: col, chips: false }); }); };
    const g = (x, y, k) => P.globe(ctx, x, y, 80, t, { tilt: 0.41, spin: t * 0.7, light: -0.6, axis: true, axisLen: 1.4, k });
    const o = (x, y, k) => { P.stroke(ctx, (c) => { c.beginPath(); c.ellipse(x, y, 110 * k, 60 * k, 0, 0, 6.283); }, C.ink, 6); P.circ(ctx, x - 40 * k, y, 22 * k, C.sun); };
    row(300, ev.c5_seasons - 0.4, [g], 'SEASONS', C.blue2);
    row(560, ev.c5_plus - 0.2, [g, o], 'A SHUFFLED CALENDAR', C.coral);
    if (t > ev.c5_plus) P.T(ctx, '+', 610, 586, { size: 70 });
    const wk = P.fin(t, ev.c5_diff - 0.3, 0.4); if (wk > 0) { P.globe(ctx, 960, 900, 90, t, { tilt: 0.41 + Math.sin((t - ev.c5_diff) * 2.4) * 0.7, spin: t, light: -0.6, axis: true, axisLen: 1.5, k: wk }); P.T(ctx, '?', 1110, 900, { size: 120, color: C.coral, alpha: wk }); }
  }, { in: { type: 'fade', dur: 0.35 } });
})();
