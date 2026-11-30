// Chapter 1 — The magic number: fertility rate = average children per woman in her lifetime · two isn't enough: 105 boys per 100
// girls + some girls never grow up → 2.1 · world: ≈ 5 (early 1960s) → 2.25 (2024), just above the line · more than half of all
// countries below it · South Korea 0.72 (2023): 100 adults → 36 children → 13 grandchildren (our arithmetic) · 5 → 2 in one lifetime?
(function () {
  const { U, G, Ch, P, Data, SCORE: S } = globalThis; const { clamp, lerp, ease } = U; const { ev, L } = S; const C = P.C;
  const W = G.W, H = G.H;

  P.cardShot('c1', 1, 'The magic number', (ctx, t) => { const t0 = S.CH.c1.t0; P.at(ctx, 1730, 330, P.pop(t, t0 + 0.4, 0.5), 0.05, () => { P.cEll(ctx, 0, 0, 120, 120, C.teal, { seed: 2, depth: 1.6 }); P.big(ctx, '2.1', 0, 30, { size: 90, fam: 'Bungee', color: C.wht }); }); });

  // S1 — what the fertility rate is
  P.shot(ev.c1_s1, (ctx, t) => {
    P.bgCut(ctx, t, { scheme: 'warm' });
    P.slab(ctx, 'FERTILITY RATE', 960, 170, t, ev.c1_rate, { size: 80, color: C.teal });
    P.big(ctx, 'average number of children per woman, over her lifetime', 960, 300, { size: 40, a: P.fin(t, ev.c1_avg, 0.4), weight: 700 });
    P.doll(ctx, 420, 900, 1.6, t, { kind: 'woman', seed: 6, k: P.fin(t, ev.c1_woman - 0.2, 0.4) });
    // a lifetime ribbon under her: age 15 → 49
    const lk = P.oc((t - ev.c1_life) / 1.2); P.cBar(ctx, 640, 960, 1060 * lk, 34, C.mus, { seed: 3 }); if (lk > 0.05) { P.T(ctx, 'AGE 15', 660, 940, { size: 28, align: 'left', color: C.ink2 }); P.T(ctx, 'AGE 49', 1700, 940, { size: 28, align: 'right', color: C.ink2, alpha: P.fin(t, ev.c1_life + 1, 0.3) }); }
    for (let i = 0; i < 3; i++) P.baby(ctx, 780 + i * 260, 820, 1.2, t, { seed: i + 1, k: P.fin(t, ev.c1_life + 0.3 + i * 0.45, 0.3), color: [C.pink, C.sky, C.grass][i] });
    P.narr(ctx, t, 1740, 760, 0.5, 'point', { dir: -1, k: P.fin(t, ev.c1_s1 + 0.2, 0.4) });
  }, { in: { type: 'wipe', dir: 'up', dur: 0.5, color: C.teal } });

  // S2 — why 2.1: 2 + 2 … 105 boys per 100 girls, some girls never grow up → 2.1
  P.shot(ev.c1_s2, (ctx, t) => {
    P.bgCut(ctx, t, { scheme: 'sky' });
    const fk = (t0) => P.fin(t, t0 - 0.1, 0.35); const out = P.oc((t - ev.c1_105 + 0.3) / 0.5);
    ctx.save(); ctx.translate(-out * 1100, 0); ctx.globalAlpha *= 1 - out;
    P.doll(ctx, 380, 860, 1.25, t, { kind: 'adult', seed: 3, k: fk(ev.c1_parents) }); P.doll(ctx, 520, 860, 1.25, t, { kind: 'woman', seed: 8, k: fk(ev.c1_parents) });
    P.big(ctx, '=', 680, 760, { size: 120, a: fk(ev.c1_kids) }); P.doll(ctx, 820, 860, 1.2, t, { kind: 'child', seed: 12, k: fk(ev.c1_kids) }); P.doll(ctx, 940, 860, 1.2, t, { kind: 'child', seed: 15, k: fk(ev.c1_kids + 0.15) });
    P.slab(ctx, '2?', 680, 300, t, ev.c1_two, { size: 120, color: C.ink });
    ctx.restore();
    // boys vs girls bars
    const bk = P.fin(t, ev.c1_105 - 0.2, 0.3); if (bk > 0) { ctx.save(); ctx.globalAlpha *= bk;
      P.cBar(ctx, 700, 330, 900 * P.oc((t - ev.c1_105) / 0.8), 70, C.sky2, { seed: 5 }); P.big(ctx, '105 BOYS', 690, 390, { size: 46, align: 'right' });
      P.cBar(ctx, 700, 450, 900 * 100 / 105 * P.oc((t - ev.c1_girls) / 0.8), 70, C.pink2, { seed: 6 }); P.big(ctx, '100 GIRLS', 690, 510, { size: 46, align: 'right' });
      P.T(ctx, 'born for every', 1150, 435, { size: 26, color: C.ink2, weight: 700, alpha: P.fin(t, ev.c1_girls + 0.3, 0.3) });
      // a row of girls; a few fade before adulthood
      for (let i = 0; i < 12; i++) { const fade = i % 6 === 4 ? P.fin(t, ev.c1_never + i * 0.05, 0.5) : 0; P.doll(ctx, 760 + i * 74, 760, 0.6, t, { kind: 'woman', seed: 50 + i, shirt: C.pink2, k: P.fin(t, ev.c1_girls + 0.4 + i * 0.04, 0.3), ghost: fade }); }
      ctx.restore(); }
    const mk = P.pop(t, ev.c1_21, 0.45); if (mk > 0) P.at(ctx, 1560, 860, mk, -0.04, () => { P.cEll(ctx, 0, 0, 160, 160, C.acc, { seed: 9, depth: 2 }); P.big(ctx, '2.1', 0, 44, { size: 120, fam: 'Bungee', color: C.wht }); });
    P.ptag(ctx, 'THE MAGIC NUMBER', 1500, 620, t, ev.c1_21 + 0.25, { size: 34, color: C.mus });
    P.source(ctx, 'UN / Our World in Data (replacement fertility)', t, ev.c1_21);
  }, { in: { type: 'push', dir: 'left', dur: 0.5 } });

  // S3 — the world line: ≈ 5 → 2.25, just above 2.1
  P.shot(ev.c1_s3, (ctx, t) => {
    P.bgCut(ctx, t, { scheme: 'warm' });
    const X = (yr) => 260 + (yr - 1955) / 75 * 1400, Y = (v) => 900 - v * 120;
    const ak = P.oc((t - ev.c1_s3) / 0.6);
    P.cBox(ctx, X(1955) - 6, Y(6) , 12, (Y(0) - Y(6)) * ak, C.ink, { seed: 2, depth: 0.4, amp: 1 }); P.cBox(ctx, X(1955), Y(0) - 6, 1400 * ak, 12, C.ink, { seed: 3, depth: 0.4, amp: 1 });
    for (let v = 1; v <= 6; v++) P.T(ctx, String(v), X(1955) - 30, Y(v) + 12, { size: 28, align: 'right', color: C.ink2, alpha: ak });
    for (const yr of [1960, 1980, 2000, 2020]) P.T(ctx, String(yr), X(yr), Y(0) + 46, { size: 28, color: C.ink2, alpha: ak });
    P.T(ctx, 'CHILDREN PER WOMAN · WORLD', X(1955) + 10, Y(6) - 30, { size: 30, align: 'left', color: C.ink2, alpha: ak });
    // the magic line
    const mk = P.oc((t - ev.c1_s3 - 0.3) / 0.8); ctx.save(); ctx.setLineDash([22, 16]); ctx.strokeStyle = C.acc; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(X(1955), Y(2.1)); ctx.lineTo(X(1955) + 1400 * mk, Y(2.1)); ctx.stroke(); ctx.restore();
    P.ptag(ctx, '2.1', X(2028) + 30, Y(2.1) + 10, t, ev.c1_s3 + 1.0, { size: 38, color: C.acc, fg: C.wht, rot: 0 });
    const key = [[X(1963), Y(5.3)], [X(1975), Y(4.2)], [X(1990), Y(3.31)], [X(2005), Y(2.6)], [X(2024), Y(2.25)]];
    const curve = P.smooth(key, 90); const rk = P.oc((t - ev.c1_five) / ((ev.c1_225 - ev.c1_five) + 0.2));
    const tip = P.ribbon(ctx, curve, rk, { color: C.teal, w: 18 });
    P.dot(ctx, X(1963), Y(5.3), t, ev.c1_five, { color: C.teal }); P.ptag(ctx, '≈ 5', X(1963) + 40, Y(5.3) - 70, t, ev.c1_five, { size: 40, rot: 0.04 });
    P.dot(ctx, X(1990), Y(3.31), t, ev.c1_five + (ev.c1_225 - ev.c1_five) * 0.45, { color: C.teal }); P.ptag(ctx, '3.3', X(1990) + 30, Y(3.31) - 70, t, ev.c1_five + (ev.c1_225 - ev.c1_five) * 0.45, { size: 34, sub: '1990' });
    P.dot(ctx, X(2024), Y(2.25), t, ev.c1_225 + 0.1, { color: C.acc, r: 20 }); P.ptag(ctx, '2.25', X(2024) - 20, Y(2.25) - 110, t, ev.c1_225 + 0.1, { size: 48, color: C.wht, sub: '2024' });
    P.note(ctx, 'just above the line', X(2024) - 60, Y(2.25) + 30, X(2024) - 330, Y(2.1) + 120, t, ev.c1_above, { size: 44 });
    P.narr(ctx, t, 1800, 1050, 0.4, 'point', { dir: -1, k: P.fin(t, ev.c1_world, 0.4) });
    P.source(ctx, 'UN World Population Prospects 2024; 1963 peak: World Bank', t, ev.c1_225);
  }, { in: { type: 'fade', dur: 0.45 } });

  // S4 — more than half of all countries are below it
  P.shot(ev.c1_s4, (ctx, t) => {
    P.bgCut(ctx, t, { scheme: 'teal' });
    P.tiles(ctx, 260, 250, 20, 100, 52, 12, 55, t, ev.c1_s4 + 0.1, { color: C.acc, stag: 0.008, onT: ev.c1_below - 0.3 });
    P.slab(ctx, 'MORE THAN HALF OF ALL COUNTRIES', 960, 140, t, ev.c1_half, { size: 58, color: C.ink });
    P.slab(ctx, 'BELOW 2.1', 960, 640 + 220, t, ev.c1_below + 0.2, { size: 80, color: C.acc, rot: 0.03 });
    P.T(ctx, 'schematic: 100 tiles = all countries', 960, 760, { size: 26, color: C.ink2, weight: 700, alpha: P.fin(t, ev.c1_below, 0.4) });
    P.source(ctx, 'UN World Population Prospects 2024', t, ev.c1_half);
  }, { in: { type: 'push', dir: 'up', dur: 0.45 } });

  // S5 — South Korea 0.72: 100 adults → 36 children → 13 grandchildren
  P.shot(ev.c1_s5, (ctx, t) => {
    P.bgCut(ctx, t, { scheme: 'warm' });
    P.pcount(ctx, { x: 360, y: 300, from: 2.1, to: 0.72, t, t0: ev.c1_072 - 0.5, t1: ev.c1_072, size: 120, decimals: 2, color: C.acc, sub: 'SOUTH KOREA · 2023', subSize: 30 });
    P.ptag(ctx, 'LOWEST IN THE WORLD', 360, 520, t, ev.c1_lowest, { size: 34, color: C.mus });
    const rows = [[ev.c1_100, 100, 'ADULTS', 20], [ev.c1_36, 36, 'CHILDREN', 12], [ev.c1_13, 13, 'GRANDCHILDREN', 13]];
    rows.forEach(([t0, n, lab, cols], r) => { const y = 250 + r * 270; const cw = Math.min(54, 1000 / cols);
      for (let i = 0; i < n; i++) { const row = Math.floor(i / cols), c = i % cols; P.doll(ctx, 780 + c * cw, y + row * 46 + 70, r === 0 ? 0.28 : 0.34, t, { kind: r === 2 ? 'child' : r === 1 ? 'child' : (i % 2 ? 'woman' : 'adult'), seed: i + r * 100, k: P.fin(t, t0 - 0.2 + i * 0.008, 0.25), depth: 0.3 }); }
      const nk = P.fin(t, t0, 0.3); P.big(ctx, String(n), 700, y + 70, { size: 70, align: 'right', fam: 'Bungee', a: nk, color: r === 2 ? C.acc : C.ink }); P.T(ctx, lab, 700, y + 112, { size: 24, align: 'right', color: C.ink2, alpha: nk });
      if (r > 0) P.arrowCut(ctx, 640, y - 110, 640, y - 30, P.oc((t - t0 + 0.4) / 0.4), { color: C.ink2, w: 14 }); });
    P.note(ctx, 'if it stayed at 0.72 (our arithmetic)', null, null, 1360, 1000, t, ev.c1_13 + 0.4, { size: 38, color: C.ink2 });
    P.source(ctx, 'Statistics Korea, 2024', t, ev.c1_072);
  }, { in: { type: 'push', dir: 'left', dur: 0.5 } });

  // S6 — 5 → 2 in one lifetime
  P.shot(ev.c1_s6, (ctx, t) => {
    P.bgCut(ctx, t, { scheme: 'pink' });
    P.slab(ctx, 'SO WHAT HAPPENED?', 960, 200, t, ev.c1_s6 + 0.15, { size: 72, color: C.teal });
    const k5 = P.pop(t, ev.c1_5to2 - 0.05, 0.4), k2 = P.pop(t, ev.c1_to2 - 0.05, 0.4);
    P.at(ctx, 560, 470, k5, -0.05, () => { P.cEll(ctx, 0, 0, 150, 150, C.teal, { seed: 4, depth: 1.8 }); P.big(ctx, '5', 0, 60, { size: 170, fam: 'Bungee', color: C.wht }); });
    P.arrowCut(ctx, 760, 470, 1120, 470, P.oc((t - ev.c1_5to2 - 0.15) / 0.5), { color: C.ink, w: 34 });
    P.at(ctx, 1340, 470, k2, 0.05, () => { P.cEll(ctx, 0, 0, 150, 150, C.acc, { seed: 5, depth: 1.8 }); P.big(ctx, '2', 0, 60, { size: 170, fam: 'Bungee', color: C.wht }); });
    P.slab(ctx, 'IN A SINGLE LIFETIME?', 960, 800, t, ev.c1_lifetime, { size: 70, color: C.ink });
    P.doll(ctx, 1700, 1000, 1.1, t, { kind: 'elder', seed: 21, k: P.fin(t, ev.c1_lifetime - 0.2, 0.4) });
    P.narr(ctx, t, 230, 1020, 0.55, 'think', { k: P.fin(t, ev.c1_s6 + 0.2, 0.4) });
  }, { in: { type: 'fade', dur: 0.4 } });
})();
