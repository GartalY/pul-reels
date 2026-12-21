// Chapter 4 — Three years in one spring. Medieval new year wanders (Christmas, March, Easter) · a merchant: Venice 1 March 1245 (new
// year's day) → Florence still 1244 (changes 25 March) → Pisa already 1246 (25 March, a year ahead of Florence) · 1 January comes back.
(function () {
  const { U, G, P, SCORE: S } = globalThis; const { clamp, lerp, ease } = U; const { ev } = S; const C = P.C; const W = G.W, H = G.H;
  const mer = (ctx, x, y, s, t, o = {}) => { P.man(ctx, Object.assign({ x, y, s, t, robe: 'tunic', col: C.sea2, trim: C.gold, hat: 'cap', beard: C.clay4, hold: (c) => { c.save(); P.line(c, 0, 150, 0, -120, C.gold3, 8); c.restore(); }, arm: [0.75, -0.1], hold2: (c) => { P.shape(c, P.blob(-6, 30, 44, 50, 3, 7, 0.12), C.gold3, { lw: 4 }); P.line(c, -20, -8, 10, -8, C.ink, 7); } }, o)); };
  P.cardShot('c4', 4, 'Three years in one spring', (ctx, t) => { const k = 1 - P.eio((t - ev.c4_hook.t + 0.4) / 0.4); if (k > 0) mer(ctx, 1000 + (t - S.CH.c4.t0) * 130, 1015, 0.8, t, { walk: 1.1, k }); });

  // S1 — the new year wanders round the wheel
  P.shot(ev.c4_s1, (ctx, t) => {
    P.bg(ctx, t, { color: C.cream, stars: 8, seed: 51, floor: 960 }); const M = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'].map((n) => ({ n, d: 30.42 })); const D = { jan: 0, chr: 358 / 365, mar: 83 / 365, eas: 98 / 365 };
    let p = 0; const go = (a, b, t0) => { p = lerp(p, b, P.eio((t - t0 + 0.3) / 0.6)); }; if (t > ev.c4_wan - 0.2 && t < ev.c4_chr - 0.3) p = Math.sin((t - ev.c4_wan) * 5) * 0.05; go(0, D.chr - 1, ev.c4_chr); if (t > ev.c4_mar - 0.3) go(0, D.mar, ev.c4_mar); if (t > ev.c4_eas - 0.3) { go(0, D.eas, ev.c4_eas); p += P.fin(t, ev.c4_eas + 0.5, 0.4) * Math.sin((t - ev.c4_eas - 0.5) * 2.6) * 0.045; }
    P.wheel(ctx, 620, 540, 340, { months: M, size: 34, k: P.fin(t, ev.c4_s1, 0.3), pointer: p, center: () => { P.T(ctx, 'NEW', 0, -4, { size: 46, color: C.gold2 }); P.T(ctx, 'YEAR?', 0, 44, { size: 40, color: C.cream }); } });
    const bk = P.pop(t, ev.c4_pag - 0.5, 0.4) * P.fout(t, ev.c4_chr - 0.4, 0.3); if (bk > 0) P.at(ctx, 1430, 560, bk, 0, () => { P.man(ctx, { x: -110, y: 380, s: 1.3, t, robe: 'gown', col: C.ink, trim: C.gold, hat: 'mitre', beard: C.white, arm: [-0.1, -1.2 + Math.sin(t * 7) * 0.2] }); }); P.plaque(ctx, 'TOO PAGAN', 1430, 230, t, ev.c4_pag, { size: 76, color: C.ox2, t1: ev.c4_chr - 0.3 });
    [['CHRISTMAS', '25 December', ev.c4_chr, C.ox2], ['MARCH', '1st or 25th', ev.c4_mar, C.olive], ['EASTER', 'a different date every year', ev.c4_eas, C.sea2]].forEach(([a, b, t0, col], i) => { const k = P.pop(t, t0, 0.4); if (k > 0) P.at(ctx, 1430, 330 + i * 210, k, 0, () => { P.panel(ctx, -340, -80, 680, 160, { fill: col }); P.T(ctx, a, 0, 4, { size: 62, color: C.cream }); P.T(ctx, b, 0, 52, { size: 36, fam: 'body', color: C.cream }); }); });
  }, { in: { type: 'fade', dur: 0.4 } });

  const year = (ctx, x, y, t, t0, s, col = C.ox2, size = 190) => { const k = P.pop(t, t0, 0.45); if (k <= 0) return; P.at(ctx, x, y, k, -0.02, () => { P.panel(ctx, -size * 1.45, -size * 0.72, size * 2.9, size * 1.44, { fill: C.cream }); P.TT(ctx, s, 0, size * 0.34, { size, col: C.cream3, ink: col }); }); P.sparkle(ctx, x, y, t, t0, { r: size * 1.9, n: 14, colors: [C.gold, C.ox2, C.cream] }); };

  // S2 — Venice, 1 March: Happy 1245
  P.shot(ev.c4_s2, (ctx, t) => {
    P.bg(ctx, t, { color: C.clay, stars: 8, seed: 52, floor: 940, disc: { x: 560, y: 420, r: 480 } }); P.city(ctx, 640, 936, 1.75, 'VENICE', { tower: 'lion', k: P.pop(t, ev.c4_s2 + 0.05, 0.5) }); mer(ctx, lerp(1190, 1500, clamp((t - ev.c4_ven) / 7)), 938, 1.15, t, { walk: t > ev.c4_ven && t < ev.c4_ven + 2 ? 0.8 : 0, k: P.fin(t, ev.c4_mer - 0.2, 0.4), arm2: t > ev.c4_hap ? [3.9, 4.4] : undefined, mouth: t > ev.c4_hap ? 0.6 : 0 });
    P.page(ctx, 1680, 380, 1.0, 'MARCH', '1', { k: P.pop(t, ev.c4_first - 0.1, 0.4), rot: 0.03, sub: "New Year's Day" }); P.confetti(ctx, t, ev.c4_nyd, {}); year(ctx, 1120, 270, t, ev.c4_y45, '1245');
  }, { in: { type: 'push', dir: 'left', dur: 0.5 } });

  // S3 — Florence: still 1244
  P.shot(ev.c4_s3, (ctx, t) => {
    P.bg(ctx, t, { color: C.cream, stars: 8, seed: 53, floor: 940, disc: { x: 1300, y: 420, r: 480 } }); P.city(ctx, 1230, 936, 1.7, 'FLORENCE', { tower: 'dome', roof: C.ox2, k: P.pop(t, ev.c4_s3 + 0.05, 0.5) }); const a = clamp((t - ev.c4_s3) / 3); mer(ctx, lerp(-60, 500, a), 938, 1.3, t, { walk: a < 1 ? 1 : 0, nod: t > ev.c4_y44 ? -0.18 : 0, brow: t > ev.c4_y44 ? 2 : 0, arm2: t > ev.c4_y44 ? [2.4, 4.0] : undefined });
    P.page(ctx, 200, 290, 0.92, 'MARCH', '25', { k: P.pop(t, ev.c4_tw - 0.1, 0.4), rot: -0.03, sub: 'year changes here' }); year(ctx, 900, 270, t, ev.c4_y44, '1244', C.sea2); if (t > ev.c4_y44 + 0.3) for (let i = 0; i < 3; i++) P.T(ctx, '?', 440 + i * 60, 420 - i * 24 + Math.sin(t * 3 + i) * 8, { size: 80, color: C.ox2 }); P.plaque(ctx, '« LAST YEAR', 1530, 240, t, ev.c4_last, { size: 58, color: C.ink, fg: C.gold2 });
  }, { in: { type: 'push', dir: 'left', dur: 0.5 } });

  // S4 — a few weeks' rest: March runs past the 25th
  P.shot(ev.c4_s4, (ctx, t) => {
    P.bg(ctx, t, { color: C.ink, stars: 18, seed: 54, floor: 950 }); P.moon(ctx, 1560, 250, 90); P.shape(ctx, P.rrect(300, 760, 900, 60, 6), C.clay3, { lw: 5 }); for (const x of [330, 1150]) P.shape(ctx, P.rrect(x, 800, 40, 150, 4), C.clay3, { lw: 5 }); P.shape(ctx, P.rrect(300, 610, 40, 200, 4), C.clay3, { lw: 5 }); ctx.save(); ctx.translate(790, 735); ctx.rotate(-Math.PI / 2); mer(ctx, 0, 330, 1.35, t, { shut: true, hold: null, hold2: null, arm: [1.5, 1.5], arm2: [1.7, 1.6], walk: 0 }); ctx.restore(); P.shape(ctx, P.rrect(655, 658, 560, 142, 34), C.sea2, { lw: 5, line: C.cream }); for (let i = 0; i < 3; i++) { const q = ((t - ev.c4_s4) * 0.5 + i * 0.33) % 1; P.T(ctx, 'Z', 380 + q * 80, 560 - q * 190, { size: 50 + q * 50, color: C.cream, alpha: 1 - q }); }
    const d = Math.min(31, Math.floor(lerp(8, 27, clamp((t - ev.c4_s4 - 0.2) / 1.7)))); P.page(ctx, 1500, 620, 1.35, 'MARCH', String(d), { col: d >= 25 ? C.gold3 : C.ox });
  }, { in: { type: 'fade', dur: 0.35 } });

  // S4b — Pisa: already 1246
  P.shot(ev.c4_s4b, (ctx, t) => {
    P.bg(ctx, t, { color: C.clay, stars: 8, seed: 55, floor: 940, disc: { x: 640, y: 420, r: 480 } }); P.city(ctx, 560, 936, 1.7, 'PISA', { tower: 'lean', roof: C.sea2, k: P.pop(t, ev.c4_s4b + 0.05, 0.5) }); const a = clamp((t - ev.c4_s4b) / 3); mer(ctx, lerp(W + 80, 1230, a), 938, 1.3, t, { dir: -1, walk: a < 1 ? 1 : 0, brow: 2, arm2: t > ev.c4_y46 ? [3.8, 4.4] : undefined, arm: t > ev.c4_y46 ? [-0.8, -1.3] : [0.75, -0.1], hold: t > ev.c4_y46 ? null : undefined, mouth: t > ev.c4_y46 ? 0.7 : 0 });
    P.chip(ctx, 'ONE YEAR AHEAD OF FLORENCE', 1290, 170, t, ev.c4_full, { size: 40, color: C.ink, fg: C.gold2 }); year(ctx, 1610, 400, t, ev.c4_y46, '1246', C.ox2, 160);
  }, { in: { type: 'wipe', dir: 'left', dur: 0.45 } });

  // S5 — the map: three cities, one spring, three years
  P.shot(ev.c4_s5, (ctx, t) => {
    const v = P.lv({ lon: 11.5, lat: 44.72, z: 250 }, { lon: 11.4, lat: 44.72, z: 285 }, P.eio((t - ev.c4_s5) / 6)); P.map(ctx, t, v, { hi: { Italy: C.gold2 } }); const V = P.ll(v, 12.33, 45.44), F = P.ll(v, 11.25, 43.77), Z = P.ll(v, 10.4, 43.72); P.trace(ctx, [V, [lerp(V[0], F[0], 0.35) + 50, lerp(V[1], F[1], 0.5)], F, Z], clamp((t - ev.c4_s5 - 0.1) / 2.6), C.ox2, 11, 1, [24, 20]);
    [[V, 'VENICE', '1245', ev.c4_a, 60, C.ox2], [F, 'FLORENCE', '1244', ev.c4_a + 0.35, 210, C.sea2], [Z, 'PISA', '1246', ev.c4_a + 0.7, -190, C.ink]].forEach(([p, n, y, t0, dx, col], i) => { P.pin(ctx, p[0], p[1], t, t0, null, { col }); P.chip(ctx, y, p[0] + dx, p[1] - 130 + (i ? 40 : 0), t, t0 + 0.12, { size: 72, color: C.cream, fg: col === C.ink ? C.ink : col, sub: n, subSize: 36 }); });
    P.chip(ctx, 'ONE SPRING', 420, 170, t, ev.c4_b, { size: 48, color: C.olive, fg: C.cream }); P.plaque(ctx, 'THREE YEARS', 420, 290, t, ev.c4_c, { size: 66, color: C.ox2 }); P.chip(ctx, 'TIME MACHINE', 1580, 760, t, ev.c4_tm, { size: 44, color: C.ink, fg: C.grey }); P.strike(ctx, 1410, 790, 1750, 730, t, ev.c4_tm + 0.25); mer(ctx, lerp(1420, 1600, clamp((t - ev.c4_feet) / 3)), 1010, 0.48, t, { walk: 0.8, k: P.fin(t, ev.c4_feet - 0.2, 0.3) });
  }, { in: { type: 'fade', dur: 0.4 } });

  // S6 — January 1 comes back, country by country
  P.shot(ev.c4_s6, (ctx, t) => {
    const v = P.lv({ lon: -1, lat: 48.6, z: 42 }, { lon: -0.5, lat: 48.6, z: 45 }, P.eio((t - ev.c4_s6) / 8)); const hi = {}; if (t > ev.c4_sp) hi.Spain = C.gold; if (t > ev.c4_fr) hi.France = C.ox2; P.map(ctx, t, v, { hi }); P.page(ctx, 330, 400, 1.25, 'JANUARY', '1', { k: P.pop(t, ev.c4_back - 0.1, 0.4), rot: -0.03 });
    [['SPAIN', '1556', -3.6, 40.2, ev.c4_sp], ['FRANCE', '1564', 2.5, 46.6, ev.c4_fr], ['SCOTLAND', '1600', -4, 56.9, ev.c4_sc]].forEach(([n, y, lo, la, t0]) => { const p = P.ll(v, lo, la); P.chip(ctx, y, p[0], p[1], t, t0, { size: 58, color: C.cream, sub: n, subSize: 32 }); P.ring(ctx, p[0], p[1], t, t0, { r: 180, color: C.ink }); });
  }, { in: { type: 'push', dir: 'left', dur: 0.5 } });

  // S7 — a quieter mistake: eleven minutes at a time
  P.shot(ev.c4_s7, (ctx, t) => {
    P.bg(ctx, t, { color: C.ink, stars: 14, seed: 57, disc: { x: 960, y: 500, r: 620, a: 0.4, col: C.ox3 } }); const m = P.eio((t - ev.c4_s7) / (ev.c4_elev + 0.9 - ev.c4_s7)) * 11; P.clock(ctx, 960, 500, 330, 12 + m / 60, m); ctx.save(); ctx.globalAlpha *= 0.55; if (m > 0.1) { ctx.fillStyle = C.ox2; ctx.beginPath(); ctx.moveTo(960, 500); ctx.arc(960, 500, 200, -Math.PI / 2, -Math.PI / 2 + m * Math.PI / 30); ctx.closePath(); ctx.fill(); } ctx.restore(); P.plaque(ctx, '11 MINUTES', 960, 915, t, ev.c4_elev, { size: 80, color: C.ox2 }); P.chip(ctx, '16 CENTURIES', 330, 480, t, ev.c4_grow, { size: 54, color: C.gold }); P.chip(ctx, 'EVERY YEAR', 1590, 480, t, ev.c4_time - 0.2, { size: 54 });
  }, { in: { type: 'fade', dur: 0.4 } });
})();
