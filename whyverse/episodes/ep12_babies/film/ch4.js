// Chapter 4 — Can money buy babies? South Korea: well over ₩300 trillion (> $200 bn) on birth policies since 2006, rate kept falling to
// 0.72 · Hungary 1.23 (2011) → 1.61 (2021) → 1.31 (2025) · cash nudges a little, but costly: Quebec > C$15,000 per extra birth ·
// Korea rebounds: weddings back, 0.80 (2025), 0.90 (Jul–Sep 2026) · not a magic switch → what if the numbers stay low?
(function () {
  const { U, G, Ch, P, Data, SCORE: S } = globalThis; const { clamp, lerp, ease } = U; const { ev, L } = S; const C = P.C;
  const W = G.W, H = G.H;

  P.cardShot('c4', 4, 'Can money buy babies?', (ctx, t) => { const t0 = S.CH.c4.t0; P.moneyBag(ctx, 1500, 1040, 0.7, '$', { k: P.fin(t, t0 + 0.4, 0.4) }); P.baby(ctx, 1700, 990, 1.0, t, { seed: 1, k: P.fin(t, t0 + 0.6, 0.4) }); });

  // S1 — South Korea spends > ₩300 trillion; the rate keeps falling
  P.shot(ev.c4_s1, (ctx, t) => {
    P.bgCut(ctx, t, { scheme: 'teal' });
    P.moneyBag(ctx, 330, 900, 1.4, '₩', { k: P.fin(t, ev.c4_kr - 0.1, 0.4) });
    for (let i = 0; i < 14; i++) { const u = (t - ev.c4_300 - i * 0.1) / 1.4; if (u < 0 || u > 1) continue; P.bill(ctx, 330 + Math.sin(i * 2.7) * 200, lerp(-60, 760, ease.inQuad(u)), 0.6, Math.sin(t * 3 + i) * 0.5, '₩', { color: '#C8DDF0', a: 1 - Math.max(0, u - 0.85) * 6 }); }
    P.pcount(ctx, { x: 860, y: 280, from: 0, to: 300, t, t0: ev.c4_300 - 0.3, t1: ev.c4_300 + 0.6, size: 96, prefix: '> ₩', suffix: ' TRILLION', color: C.teal, sub: 'MORE THAN $200 BILLION', subSize: 30 });
    P.calendar(ctx, 860, 760, 0.6, '2006', { k: P.fin(t, ev.c4_2006 - 0.1, 0.35), sub: 'SINCE', color: C.teal });
    // falling rate ribbon (schematic) ending at 0.72 (2023)
    const pts = P.smooth([[1220, 420], [1400, 470], [1560, 600], [1760, 760]], 50); P.ribbon(ctx, pts, P.oc((t - ev.c4_falling + 0.5) / 1.0), { color: C.acc, w: 16 });
    P.T(ctx, 'BIRTH RATE', 1220, 390, { size: 30, align: 'left', alpha: P.fin(t, ev.c4_falling - 0.5, 0.3) });
    P.dot(ctx, 1760, 760, t, ev.c4_falling + 0.4, { r: 18 }); P.ptag(ctx, '0.72', 1760, 870, t, ev.c4_falling + 0.4, { size: 44, sub: '2023' });
    P.slab(ctx, 'KEPT FALLING', 1490, 1010, t, ev.c4_falling, { size: 56, color: C.acc });
    P.source(ctx, 'SCMP (2024), Korean government data; Statistics Korea', t, ev.c4_300);
  }, { in: { type: 'wipe', dir: 'up', dur: 0.5, color: C.teal } });

  // S2 — Hungary: up, then down again
  P.shot(ev.c4_s2, (ctx, t) => {
    P.bgCut(ctx, t, { scheme: 'warm' });
    P.worldMap(ctx, t, { lon0: -10, lon1: 35, lat0: 35, lat1: 60, x: 80, y: 110, w: 520 }, { hi: { Hungary: C.acc }, k: P.fin(t, ev.c4_hu - 0.4, 0.6), a: P.fin(t, ev.c4_s2, 0.4), card: '#CFE7E2' });
    P.ptag(ctx, 'HUNGARY', 380, 560, t, ev.c4_hu, { size: 40, color: C.acc, fg: C.wht });
    const X = (yr) => 760 + (yr - 2010) / 16 * 1000, Y = (v) => 860 - (v - 1.0) * 900; const ak = P.oc((t - ev.c4_s2) / 0.6);
    P.cBox(ctx, X(2010), Y(1.0), 1000 * ak, 10, C.ink, { seed: 3, depth: 0.3, amp: 1 }); for (const yr of [2011, 2016, 2021, 2025]) P.T(ctx, String(yr), X(yr), Y(1.0) + 44, { size: 28, color: C.ink2, alpha: ak });
    const key = [[X(2011), Y(1.23)], [X(2016), Y(1.49)], [X(2021), Y(1.61)], [X(2024), Y(1.38)], [X(2025), Y(1.31)]];
    const up = P.smooth(key.slice(0, 3), 50), down = P.smooth(key.slice(2), 30);
    P.ribbon(ctx, up, P.oc((t - ev.c4_123) / (ev.c4_161 - ev.c4_123 + 0.2)), { color: C.teal, w: 18 }); P.ribbon(ctx, down, P.oc((t - ev.c4_slid) / 0.9), { color: C.acc, w: 18 });
    [[2011, 1.23, ev.c4_123], [2021, 1.61, ev.c4_161], [2025, 1.31, ev.c4_131]].forEach(([yr, v, t0], i) => { P.dot(ctx, X(yr), Y(v), t, t0, { color: i === 1 ? C.teal : C.acc }); P.ptag(ctx, v.toFixed(2), X(yr) + (i === 2 ? 60 : 0), Y(v) - 80, t, t0, { size: 44, sub: String(yr) }); });
    P.note(ctx, 'family spending: about 3 % of GDP (OECD, 2019)', null, null, 600, 1000, t, ev.c4_hu + 0.4, { size: 34, color: C.ink2 });
    P.source(ctx, 'Hungarian Central Statistical Office (KSH); OECD', t, ev.c4_123);
  }, { in: { type: 'push', dir: 'left', dur: 0.5 } });

  // S3 — cash nudges a little, but it's expensive: Quebec > C$15,000 per extra birth
  P.shot(ev.c4_s3, (ctx, t) => {
    P.bgCut(ctx, t, { scheme: 'mus' });
    const nk = P.oc((t - ev.c4_nudge) / 0.5); P.seesaw(ctx, 600, 880, 760, lerp(0.0, 0.1, nk) + Math.sin(t * 2) * 0.008, () => P.coins(ctx, 0, 0, 7, 1, { k: P.fin(t, ev.c4_nudge - 0.3, 0.4) }), () => P.baby(ctx, 0, -40, 1.1, t, { seed: 3 }), { k: P.fin(t, ev.c4_s3, 0.4) });
    P.ptag(ctx, 'A LITTLE', 700, 420, t, ev.c4_nudge + 0.2, { size: 40, color: C.wht, rot: -0.05 });
    P.slab(ctx, 'EXPENSIVE', 600, 220, t, ev.c4_exp, { size: 72, color: C.ink });
    const qk = P.fin(t, ev.c4_quebec - 0.2, 0.4); P.worldMap(ctx, t, { lon0: -95, lon1: -50, lat0: 40, lat1: 62, x: 1150, y: 120, w: 640 }, { hi: { Canada: C.acc }, k: qk, a: qk, card: '#CFE7E2' });
    P.ptag(ctx, 'QUEBEC · 1988–97', 1470, 560, t, ev.c4_quebec, { size: 36, color: C.wht });
    P.pcount(ctx, { x: 1470, y: 790, from: 0, to: 15000, t, t0: ev.c4_15k - 0.4, t1: ev.c4_15k + 0.3, size: 96, prefix: '> C$', color: C.acc, sub: 'FOR EACH EXTRA BIRTH', subSize: 28 });
    P.source(ctx, 'Milligan (2002/2005), C.D. Howe Institute; NBER w8845', t, ev.c4_15k);
  }, { in: { type: 'fade', dur: 0.45 } });

  // S4 — Korea rebounds: weddings back, 0.80 → 0.90
  P.shot(ev.c4_s4, (ctx, t) => {
    P.bgCut(ctx, t, { scheme: 'pink' });
    P.cake(ctx, 330, 900, 1.1, { k: P.fin(t, ev.c4_wed - 0.2, 0.4) });
    for (let i = 0; i < 18; i++) { const u = (t - ev.c4_wed - i * 0.06) / 1.4; if (u < 0 || u > 1) continue; P.cEll(ctx, 330 + Math.sin(i * 2.3) * 260 * u, 500 - Math.sin(u * 3.1) * 260 + u * 300, 10, 7, [C.acc, C.mus, C.teal, C.wht][i % 4], { seed: i, depth: 0.3, rot: t * 3 + i, a: 1 - u }); }
    P.ptag(ctx, 'WEDDINGS ARE BACK', 330, 380, t, ev.c4_wed + 0.2, { size: 36, color: C.wht });
    const X = (i) => 820 + i * 300, Y = (v) => 900 - (v - 0.6) * 1500; const pts = [[X(0), Y(0.72)], [X(1), Y(0.75)], [X(2), Y(0.80)], [X(3), Y(0.90)]];
    const ak = P.fin(t, ev.c4_moving - 0.3, 0.4); P.cBox(ctx, X(0) - 60, Y(0.6), 1040 * ak, 10, C.ink, { seed: 3, depth: 0.3, amp: 1 });
    P.ribbon(ctx, pts, P.oc((t - ev.c4_moving) / (ev.c4_09 - ev.c4_moving + 0.2)), { color: C.teal, w: 18 });
    [['0.72', '2023', ev.c4_moving], ['0.75', '2024', ev.c4_moving + 0.5], ['0.80', '2025', ev.c4_08], ['0.90', 'JUL–SEP 2026', ev.c4_09]].forEach(([v, yr, t0], i) => { P.dot(ctx, pts[i][0], pts[i][1], t, t0, { color: i === 3 ? C.acc : C.teal, r: i === 3 ? 22 : 16 }); P.ptag(ctx, v, pts[i][0], pts[i][1] - 90, t, t0, { size: i === 3 ? 52 : 40, sub: yr, color: i === 3 ? C.mus : C.wht }); });
    P.narr(ctx, t, 1760, 1060, 0.4, t > ev.c4_09 ? 'cheer' : 'idle', { dir: -1, eyes: t > ev.c4_09 ? 'happy' : 'open', k: P.fin(t, ev.c4_s4 + 0.2, 0.4) });
    P.source(ctx, 'Statistics Korea (Feb + Nov 2026)', t, ev.c4_08);
  }, { in: { type: 'push', dir: 'up', dur: 0.5 } });

  // S5 — not a magic switch → what if the numbers stay low?
  P.shot(ev.c4_s5, (ctx, t) => {
    const dark = P.fin(t, ev.c4_scary - 0.2, 0.6);
    P.bgCut(ctx, t, { scheme: 'warm' }); if (dark > 0) { ctx.save(); ctx.globalAlpha *= dark; P.bgCut(ctx, t, { scheme: 'night' }); ctx.restore(); P.dark = dark > 0.5; }
    const on = P.eio((t - ev.c4_switch + 0.2) / 0.3); P.lever(ctx, 620, 760, 1.4, on, { k: P.fin(t, ev.c4_s5, 0.4) });
    P.slab(ctx, 'NOT A MAGIC SWITCH', 620, 300, t, ev.c4_switch + 0.1, { size: 64, color: C.ink, t1: ev.c4_scary });
    P.big(ctx, 'WHAT IF THE NUMBERS', 1260, 460, { size: 70, a: dark, color: C.wht }); P.slab(ctx, 'STAY LOW?', 1260, 600, t, ev.c4_low, { size: 96, color: C.acc });
    P.narr(ctx, t, 1500, 1040, 0.45, 'worried', { dir: -1, sweat: dark, k: P.fin(t, ev.c4_s5 + 0.2, 0.4) });
  }, { in: { type: 'fade', dur: 0.4 } });
})();
