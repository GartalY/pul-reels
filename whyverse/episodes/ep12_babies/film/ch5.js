// Chapter 5 — Will we run out of people? MYTH #2 collapse → UN: growth for ≈ 60 more years to ≈ 10.3 bn in the mid-2080s, then a slow
// decline · momentum (huge young generation, smaller families; a ship gliding) · Niger, Chad, Somalia ≈ 6 · sub-Saharan Africa 29 % of
// births (2021) → 54 % (2100, Lancet) · Lancet: 76 % of countries below 2.1 by 2050, 97 % by 2100 · not fewer people: older people
(function () {
  const { U, G, Ch, P, Data, SCORE: S } = globalThis; const { clamp, lerp, ease } = U; const { ev, L } = S; const C = P.C;
  const W = G.W, H = G.H;

  P.cardShot('c5', 5, 'Will we run out of people?', (ctx, t) => { const t0 = S.CH.c5.t0; for (let i = 0; i < 9; i++) P.doll(ctx, 1380 + i * 52, 1020, 0.5, t, { seed: i + 70, k: P.fin(t, t0 + 0.3 + i * 0.05, 0.3), kind: i % 3 ? 'adult' : 'child' }); });

  // S1 — the UN curve: still growing to ≈ 10.3 billion, mid-2080s
  P.shot(ev.c5_s1, (ctx, t) => {
    P.bgCut(ctx, t, { scheme: 'sky' });
    const X = (yr) => 260 + (yr - 1950) / 150 * 1400, Y = (v) => 900 - v * 62; const ak = P.oc((t - ev.c5_s1) / 0.6);
    P.cBox(ctx, X(1950), Y(0) - 5, 1400 * ak, 10, C.ink, { seed: 2, depth: 0.3, amp: 1 });
    for (const yr of [1950, 2000, 2050, 2100]) P.T(ctx, String(yr), X(yr), Y(0) + 46, { size: 28, color: C.ink2, alpha: ak });
    P.T(ctx, 'WORLD POPULATION, BILLIONS', X(1950), Y(11) - 20, { size: 30, align: 'left', color: C.ink2, alpha: ak });
    const past = P.smooth([[X(1950), Y(2.5)], [X(1975), Y(4.1)], [X(2000), Y(6.1)], [X(2026), Y(8.2)]], 50);
    const fut = P.smooth([[X(2026), Y(8.2)], [X(2050), Y(9.7)], [X(2084), Y(10.3)], [X(2100), Y(10.2)]], 60);
    P.ribbon(ctx, past, P.oc((t - ev.c5_s1 - 0.2) / 0.8), { color: C.teal, w: 16 });
    P.ribbon(ctx, fut, P.oc((t - ev.c5_grow) / (ev.c5_103 - ev.c5_grow + 0.4)), { color: C.mus, w: 16 });
    P.dot(ctx, X(2026), Y(8.2), t, ev.c5_s1 + 0.9, { color: C.teal }); P.ptag(ctx, '8.2', X(2026) - 40, Y(8.2) + 90, t, ev.c5_s1 + 0.9, { size: 40, sub: 'NOW' });
    P.dot(ctx, X(2084), Y(10.3), t, ev.c5_103, { color: C.acc, r: 20 }); P.ptag(ctx, '≈ 10.3', X(2084), Y(10.3) - 100, t, ev.c5_103, { size: 50, color: C.mus, sub: 'MID-2080s' });
    P.ptag(ctx, '≈ 60 MORE YEARS', X(2055), Y(4.8), t, ev.c5_60, { size: 36, color: C.wht, rot: -0.03 });
    P.arrowCut(ctx, X(2088), Y(9.5), X(2100), Y(8.6), P.oc((t - ev.c5_decl) / 0.5), { color: C.acc, w: 14 }); P.T(ctx, 'SLOW DECLINE', X(2096), Y(8) + 10, { size: 26, color: C.acc, alpha: P.fin(t, ev.c5_decl, 0.3) });
    P.slab(ctx, 'MYTH: COLLAPSE', 560, 300, t, ev.c5_s1 + 0.1, { size: 56, color: C.ink, t1: ev.c5_isnt + 0.6 }); if (t < ev.c5_isnt + 0.6) P.cross2(ctx, 560, 300, 0.9, P.oc((t - ev.c5_isnt) / 0.45));
    P.slab(ctx, 'STILL GROWING', 560, 300, t, ev.c5_isnt + 0.6, { size: 56, color: C.teal });
    P.source(ctx, 'UN World Population Prospects 2024', t, ev.c5_103);
  }, { in: { type: 'wipe', dir: 'up', dur: 0.5, color: C.sky2 } });

  // S2 — momentum: a huge young generation, smaller families · a ship gliding on
  P.shot(ev.c5_s2, (ctx, t) => {
    P.bgCut(ctx, t, { scheme: 'sky', layers: false });
    P.slab(ctx, 'MOMENTUM', 960, 140, t, ev.c5_mom, { size: 90, color: C.ink });
    const shipOn = P.fin(t, ev.c5_ship - 0.3, 0.5);
    for (let i = 0; i < 16; i++) { const x = 160 + i * 106; P.doll(ctx, x, 600, 0.72, t, { kind: i % 2 ? 'woman' : 'adult', seed: i + 120, k: P.fin(t, ev.c5_gen - 0.3 + i * 0.03, 0.3), a: 1 - shipOn * 0.8 });
      P.baby(ctx, x + 40, 560, 0.42, t, { seed: i, k: P.fin(t, ev.c5_smaller - 0.2 + i * 0.04, 0.3), a: 1 - shipOn * 0.8 }); }
    P.ptag(ctx, 'HUGE YOUNG GENERATION', 960, 300, t, ev.c5_gen, { size: 36, color: C.wht, t1: ev.c5_ship });
    P.ptag(ctx, '…EACH FAMILY SMALLER', 1160, 760, t, ev.c5_smaller, { size: 34, color: C.mus, t1: ev.c5_ship });
    // sea + ship gliding on after the engine slows
    const sy = 860; P.cPoly(ctx, 'sea1', [[-200, sy], [400, sy - 20], [1000, sy + 10], [1600, sy - 16], [2200, sy], [2200, 1200], [-200, 1200]], C.sky2, { seed: 4, depth: 1, a: shipOn });
    const glide = 1 - Math.exp(-Math.max(0, t - ev.c5_ship) * 0.45); P.ship(ctx, lerp(250, 1300, glide), sy + 10, 1.0, t, { k: shipOn });
    const smoke = Math.max(0, 1 - Math.max(0, t - ev.c5_engine) / 1.2); for (let i = 0; i < 5; i++) { const u = ((t * 0.7 + i / 5) % 1); P.at(ctx, lerp(250, 1300, glide) + 113 - u * 120, sy - 240 - u * 120, 1 + u * 1.3, 0, () => P.cEll(ctx, 0, 0, 22, 18, 'rgba(255,255,255,' + 0.7 * (1 - u) * smoke * shipOn + ')', { depth: 0, rim: false, seed: i })); }
    P.note(ctx, 'engine slowing… still gliding', null, null, 1500, 560, t, ev.c5_engine + 0.2, { size: 42, color: C.ink });
    P.cPoly(ctx, 'sea2', [[-200, sy + 60], [500, sy + 40], [1100, sy + 70], [1700, sy + 46], [2200, sy + 60], [2200, 1200], [-200, 1200]], C.teal2, { seed: 5, depth: 1.4, a: shipOn });
  }, { in: { type: 'push', dir: 'left', dur: 0.5 } });

  // S3 — the map of babies: Niger, Chad, Somalia ≈ 6 · sub-Saharan Africa > half of births by 2100
  P.shot(ev.c5_s3, (ctx, t) => {
    P.bgCut(ctx, t, { scheme: 'mus', layers: false });
    const hi = {}; if (t > ev.c5_niger) hi.Niger = C.acc; if (t > ev.c5_chad) hi.Chad = C.acc; if (t > ev.c5_som) hi.Somalia = C.acc;
    const m = P.worldMap(ctx, t, { lon0: -20, lon1: 55, lat0: -36, lat1: 38, x: 120, y: 60, w: 900 }, { hi, k: P.fin(t, ev.c5_map - 0.4, 0.8) });
    if (m) { [['NIGER', 9, 17, ev.c5_niger, -190, -40], ['CHAD', 18.5, 15, ev.c5_chad, 30, -110], ['SOMALIA', 46, 6, ev.c5_som, 60, 60]].forEach(([s, lo, la, t0, dx, dy]) => P.ptag(ctx, s, m.px(lo) + dx, m.py(la) + dy, t, t0, { size: 32, color: C.wht })); }
    P.pcount(ctx, { x: 820, y: 960, from: 0, to: 6, t, t0: ev.c5_six - 0.3, t1: ev.c5_six + 0.2, size: 80, prefix: '≈ ', color: C.acc, sub: 'CHILDREN PER WOMAN', subSize: 24 });
    const dk = P.fin(t, ev.c5_2100 - 0.3, 0.4); if (dk > 0) { ctx.save(); ctx.globalAlpha *= dk; P.cBox(ctx, 1160, 160, 660, 760, C.wht, { seed: 9, depth: 1.6 });
      P.T(ctx, 'SHARE OF THE WORLD’S BABIES', 1490, 230, { size: 30 }); P.T(ctx, 'born in sub-Saharan Africa', 1490, 272, { size: 26, color: C.ink2, weight: 700 });
      P.donut(ctx, 1330, 480, 120, 0.29, P.oc((t - ev.c5_2100) / 0.6), { color: C.teal, label: '29 %' }); P.T(ctx, '2021', 1330, 650, { size: 36 });
      P.donut(ctx, 1650, 480, 120, 0.54, P.oc((t - ev.c5_half) / 0.7), { color: C.acc, label: '54 %' }); P.T(ctx, '2100 (forecast)', 1650, 650, { size: 32 });
      ctx.restore(); }
    P.slab(ctx, 'MORE THAN HALF', 1490, 800, t, ev.c5_ssa, { size: 58, color: C.acc });
    P.source(ctx, 'UN WPP 2024 / Our World in Data; Lancet GBD fertility study (Mar 2024)', t, ev.c5_six);
  }, { in: { type: 'fade', dur: 0.45 } });

  // S4 — Lancet: 3 in 4 countries below 2.1 by 2050, 97 % by 2100
  P.shot(ev.c5_s4, (ctx, t) => {
    P.bgCut(ctx, t, { scheme: 'teal' });
    const on = t < ev.c5_97 - 0.2 ? (t > ev.c5_3of4 - 0.2 ? 76 : 0) : 97;
    P.tiles(ctx, 520, 230, 10, 100, 58, 10, on, t, ev.c5_s4 + 0.1, { color: C.acc, stag: 0.006 });
    P.slab(ctx, 'THE LANCET · 2024', 960, 110, t, ev.c5_lancet, { size: 52, color: C.ink });
    P.pcount(ctx, { x: 300, y: 560, from: 0, to: 76, t, t0: ev.c5_3of4 - 0.3, t1: ev.c5_3of4 + 0.4, size: 96, suffix: ' %', color: C.acc, sub: 'BY 2050', subSize: 30 });
    P.pcount(ctx, { x: 1640, y: 560, from: 76, to: 97, t, t0: ev.c5_97 - 0.3, t1: ev.c5_97 + 0.3, size: 96, suffix: ' %', color: C.acc, sub: 'BY 2100', subSize: 30 });
    P.T(ctx, 'of countries below 2.1 (forecast) · 100 tiles = all countries', 960, 215, { size: 28, color: C.ink2, weight: 700, alpha: P.fin(t, ev.c5_3of4, 0.3) });
    P.source(ctx, 'GBD 2021 Fertility Collaborators, The Lancet (20 Mar 2024)', t, ev.c5_lancet + 0.3);
  }, { in: { type: 'push', dir: 'up', dur: 0.5 } });

  // S5 — not fewer people: older people
  P.shot(ev.c5_s5, (ctx, t) => {
    P.bgCut(ctx, t, { scheme: 'warm' });
    for (let i = 0; i < 24; i++) { const x = 200 + (i % 12) * 130, y = 700 + Math.floor(i / 12) * 220; const old = t > ev.c5_older - 0.3 + (i % 12) * 0.04 + Math.floor(i / 12) * 0.1;
      P.doll(ctx, x, y + 40, 0.75, t, { kind: old ? 'elder' : (i % 3 ? 'adult' : 'woman'), seed: i + 140, k: P.fin(t, ev.c5_s5 + i * 0.02, 0.3) }); }
    P.slab(ctx, 'FEWER PEOPLE?', 620, 260, t, ev.c5_fewerp - 0.1, { size: 72, color: C.ink }); P.cross2(ctx, 620, 260, 0.9, P.oc((t - ev.c5_fewerp - 0.2) / 0.45));
    P.slab(ctx, 'OLDER PEOPLE', 1320, 330, t, ev.c5_older, { size: 92, color: C.acc, rot: 0.03 });
  }, { in: { type: 'fade', dur: 0.4 } });
})();
