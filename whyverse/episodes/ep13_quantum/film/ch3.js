// Chapter 3 — How close is it? Qubits are fragile (heat, vibration → the wave falls apart) → kept colder than outer space, a few hundredths of a
// degree above absolute zero · Google Willow (2024): 105 qubits, a special test in under 5 min vs 10 septillion years — not code-breaking ·
// qubits needed for RSA-2048: ~1 billion (2012) → 20 million (2019) → under 1 million for about a week (2025) · today: ~100–1,000 good qubits ·
// the target keeps moving towards us · no one has publicly broken a real lock — so why the rush now?
(function () {
  const { U, G, Ch, P, SCORE: S } = globalThis; const { clamp, lerp, ease } = U; const { ev, L } = S; const C = P.C;
  const W = G.W, H = G.H;

  P.cardShot('c3', 3, 'How close is it?', (ctx, t) => { const t0 = S.CH.c3.t0; P.doc(ctx, 1580, 330, 0.7, t, { k: P.fin(t, t0 + 0.5, 0.4), title: 'RECIPE ✓', strip: C.teal, rot: -0.06 });
    const ok = P.fin(t, S.ev.c3_h - 0.2, 0.4); if (ok > 0) { const V = P.V(1760, 470, 28); ctx.save(); ctx.globalAlpha *= ok * 0.8; ctx.setLineDash([8, 8]); P.box(ctx, V, -1.5, -1.5, 0, 3, 3, 3, '#2A3460', { shadow: 0 }); ctx.restore(); P.T(ctx, 'MACHINE ?', 1760, 520, { size: 30, color: C.acc, alpha: ok }); } });

  // S1 — fragile: heat, vibration → the wave falls apart → colder than outer space (≈ 0.025 K)
  P.shot(ev.c3_s1, (ctx, t) => {
    P.bgIso(ctx, t, { scheme: 'night' });
    const go = P.eio((t - ev.c3_cold + 0.3) / 0.6);
    ctx.save(); ctx.translate(-go * 700, 0);
    const shake = t > ev.c3_vib && t < ev.c3_apart + 0.3 ? Math.sin(t * 40) * 6 : 0; const ap = P.oc((t - ev.c3_apart) / 0.6);
    P.qubit(ctx, 560 + shake, 500, 120, t, { k: P.fin(t, ev.c3_s1, 0.4), ang: 0.8 + (t > ev.c3_heat ? Math.sin(t * 9) * 0.9 : 0), a: 1 - ap * 0.8, color: P.mix(C.violet, C.steel, ap) });
    P.wave(ctx, 760, 500, 520, 40 * (1 - ap), 3, t * 3, C.violet, { lw: 6, env: (u) => 1 - ap * u });
    const hk = P.fin(t, ev.c3_heat, 0.3); if (hk > 0) for (let q = 0; q < 6; q++) { const ph = (t * 0.8 + q / 6) % 1; ctx.save(); ctx.globalAlpha *= hk * Math.sin(ph * Math.PI); P.wave(ctx, 300 + q * 90, 860 - ph * 260, 60, 10, 1, t * 6 + q, C.acc, { lw: 5 }); ctx.restore(); }
    P.chip(ctx, 'HEAT', 330, 230, t, ev.c3_heat, { size: 32, color: C.acc, fg: C.wht }); P.chip(ctx, 'VIBRATION', 790, 230, t, ev.c3_vib, { size: 32, color: C.gold, fg: C.ink });
    P.slab(ctx, 'FRAGILE', 560, 880, t, ev.c3_frag, { size: 62, color: C.steel });
    ctx.restore();
    if (go > 0) { ctx.save(); ctx.translate((1 - go) * 900, 0);
      P.fridge(ctx, 1240, 560, 0.95, t, { k: go, frost: 0.8 });
      P.slab(ctx, 'COLDER THAN OUTER SPACE', 1240, 950, t, ev.c3_cold + 0.1, { size: 52, color: C.sky, fg: C.ink });
      P.count(ctx, { x: 520, y: 520, from: 3, to: 0.025, t, t0: ev.c3_abs - 0.4, t1: ev.c3_abs + 0.6, size: 110, color: C.sky, decimals: 3, suffix: ' K', sub: '≈ A FEW HUNDREDTHS OF A DEGREE ABOVE ABSOLUTE ZERO', subSize: 22 });
      P.source(ctx, 'IBM Research (dilution fridge ≈ 25 mK)', t, ev.c3_abs + 0.3); ctx.restore(); }
  }, { in: { type: 'wipe', dir: 'up', dur: 0.5, color: C.sky } });

  // S2 — Google Willow, 2024: 105 qubits · a special test: under 5 minutes vs 10 septillion years · not code-breaking
  P.shot(ev.c3_s2, (ctx, t) => {
    P.bgIso(ctx, t, { scheme: 'lab' });
    const V = P.V(520, 600, 36); const ck = P.oc((t - ev.c3_s2 - 0.2) / 0.6);
    P.box(ctx, V, -4, -4, 0, 8, 8, 0.6, '#1C2C55', { k: ck, glow: 0.2 });
    for (let q = 0; q < 105; q++) { const r = Math.floor(q / 11), c = q % 11; const i = -3.5 + c * 0.66 + (r % 2) * 0.33, j = -3.5 + r * 0.72; if (j > 3.6) continue; const [x, y] = P.pj(V, i, j, 0.6);
      const on = t > ev.c3_105 + q * 0.008; P.circ(ctx, x, y, 7, on ? P.mix(C.sky, C.violet, U.hash(q, 3)) : 'rgba(255,255,255,0.15)', { a: ck }); }
    P.chip(ctx, 'GOOGLE WILLOW · 2024', 520, 230, t, Math.min(ev.c3_willow, ev.c3_s2 + 0.4), { size: 34, color: C.wht, fg: C.ink });
    P.count(ctx, { x: 520, y: 930, from: 0, to: 105, t, t0: ev.c3_105 - 0.2, t1: ev.c3_105 + 0.7, size: 80, color: C.sky, suffix: ' QUBITS', card: null });
    // race bars
    P.T(ctx, 'ONE SPECIAL TEST', 1350, 250, { size: 34, color: C.gold, alpha: P.fin(t, ev.c3_5min - 0.4, 0.3) });
    P.hbar(ctx, { x: 1000, y: 330, w: 760, h: 56, frac: 0.04, t, t0: ev.c3_5min, color: C.sky, label: 'WILLOW', value: '< 5 MIN' });
    P.hbar(ctx, { x: 1000, y: 500, w: 760, h: 56, frac: 1, t, t0: ev.c3_sept - 0.2, d: 1.2, color: C.acc, label: 'TOP SUPERCOMPUTER', track: '#123A4C' });
    P.big(ctx, '10,000,000,000,000,000,000,000,000 YEARS', 1380, 640, { size: 34, fam: 'Bungee', color: C.acc, a: P.fin(t, ev.c3_sept, 0.3) });
    P.T(ctx, '(10 SEPTILLION)', 1380, 690, { size: 26, color: 'rgba(255,248,236,0.7)', alpha: P.fin(t, ev.c3_sept + 0.3, 0.3) });
    P.chip(ctx, 'IMPRESSIVE!', 1150, 830, t, ev.c3_imp, { size: 34, color: C.gold, fg: C.ink, t1: ev.c3_wasnt + 0.1 });
    P.slab(ctx, 'BUT NOT CODE-BREAKING', 1380, 860, t, ev.c3_wasnt, { size: 50, color: C.acc });
    P.source(ctx, 'Google, 9 Dec 2024', t, ev.c3_willow + 0.3);
  }, { in: { type: 'push', dir: 'left', dur: 0.5 } });

  // S3 — qubits needed to break RSA-2048: ~1 billion (2012) → 20 million (2019) → under 1 million, ~1 week (2025)
  P.shot(ev.c3_s3, (ctx, t) => {
    P.bgIso(ctx, t, { scheme: 'deep' });
    P.big(ctx, 'QUBITS NEEDED TO BREAK TODAY’S LOCK', 960, 130, { size: 46, a: P.fin(t, ev.c3_far, 0.4), color: C.gold });
    P.plinth(ctx, 960, 960, 40, 26, 6);
    // log-ish heights: 1e9 → 13, 2e7 → 8.6, 1e6 → 5.2 (labelled; schematic)
    const bars = [['~1 BILLION', '2012', 13, ev.c3_2012, ev.c3_bn, C.acc], ['20 MILLION', '2019', 8.6, ev.c3_2019, ev.c3_20m, C.gold], ['< 1 MILLION', '2025', 5.2, ev.c3_2025, ev.c3_1m, C.mint]];
    bars.forEach(([lab, yr, h, ty, tv, col], q) => { const x = 520 + q * 440, y = 960; const k = P.oc((t - ty) / 0.9); const [tx, tyy] = P.col(ctx, x, y, 40, 2.6, h, col, { k, glow: q === 2 ? 0.3 : 0 });
      if (k > 0.1) P.chip(ctx, lab, tx, tyy - 70, t, tv, { size: 36, color: C.wht, fg: C.ink }); P.T(ctx, yr, x + 150, y - 10, { size: 40, fam: 'Bungee', weight: 400, color: col, alpha: k }); });
    P.chip(ctx, '≈ 1 WEEK OF RUNNING', 1540, 430, t, ev.c3_week, { size: 32, color: C.mint, fg: C.ink });
    P.note(ctx, 'heights schematic (log scale)', 260, 1020, P.fin(t, ev.c3_2012, 0.3), { align: 'left' });
    P.source(ctx, 'Gidney & Schmieg, Google 2025', t, ev.c3_1m);
  }, { in: { type: 'push', dir: 'up', dur: 0.5 } });

  // S4 — today's best: ~100–1,000 good qubits · the machine doesn't exist yet · but the target keeps moving towards us
  P.shot(ev.c3_s4, (ctx, t) => {
    P.bgIso(ctx, t, { scheme: 'night' });
    P.plinth(ctx, 960, 900, 40, 26, 6);
    const mv = P.eio((t - ev.c3_moving + 0.3) / 1.4);
    // today: two small columns (~100 and ~1,000)
    const [a1, b1] = P.col(ctx, 380, 900, 40, 2, 0.8, C.sky, { k: P.oc((t - ev.c3_100) / 0.5) }); const [a2, b2] = P.col(ctx, 640, 900, 40, 2, 1.8, C.sky, { k: P.oc((t - ev.c3_1000) / 0.5) });
    P.chip(ctx, '~100', a1, b1 - 50, t, ev.c3_100, { size: 32, color: C.wht, fg: C.ink }); P.chip(ctx, '~1,000', a2, b2 - 50, t, ev.c3_1000, { size: 32, color: C.wht, fg: C.ink });
    P.chip(ctx, 'TODAY’S BEST', 510, 400, t, ev.c3_today, { size: 38, color: C.sky, fg: C.ink, sub: 'good-enough qubits' });
    // target: the 1-million column on the right, sliding towards today
    const tx = lerp(1500, 1060, mv); const [mx, my] = P.col(ctx, tx, 900, 40, 2.6, 5.2, C.mint, { k: P.oc((t - ev.c3_s4 - 0.2) / 0.6), glow: 0.3 });
    P.chip(ctx, 'NEEDED: < 1 MILLION', mx, my - 60, t, ev.c3_s4 + 0.4, { size: 32, color: C.mint, fg: C.ink });
    if (mv > 0.05) P.arrow(ctx, 1500 + 200, 700, 1500 - 120, 700, { color: C.gold, lw: 10, head: 30, k: clamp(mv * 2) });
    P.slab(ctx, "DOESN'T EXIST YET", 1360, 200, t, ev.c3_notyet, { size: 54, color: C.violet, t1: ev.c3_moving - 0.2 });
    P.slab(ctx, 'THE TARGET KEEPS MOVING', 1300, 200, t, ev.c3_moving, { size: 54, color: C.gold, fg: C.ink });
    P.narr(ctx, t, 1760, 1010, 0.5, t > ev.c3_notice ? 'point' : 'idle', { k: P.fin(t, ev.c3_s4 + 0.3, 0.4), dir: -1 });
    P.source(ctx, 'Google Quantum AI 2025', t, ev.c3_100);
  }, { in: { type: 'fade', dur: 0.4 } });

  // S5 — no one has publicly broken a real lock this way… so why the rush, right now?
  P.shot(ev.c3_s5, (ctx, t) => {
    P.bgIso(ctx, t, { scheme: 'night' });
    P.lock(ctx, 640, 600, 1.2, t, { k: P.fin(t, ev.c3_s5 + 0.1, 0.4), label: '617', lsize: 56, glow: 0.3 });
    P.check(ctx, 900, 380, 0.8, P.fin(t, ev.c3_noone, 0.4));
    P.chip(ctx, 'NOT PUBLICLY BROKEN', 640, 220, t, ev.c3_noone, { size: 36, color: C.teal, fg: C.ink });
    P.narr(ctx, t, 1380, 960, 0.85, 'worry', { k: P.fin(t, ev.c3_s5 + 0.3, 0.4), dir: -1 });
    P.slab(ctx, 'SO WHY THE RUSH NOW?', 1300, 260, t, ev.c3_rush, { size: 60, color: C.acc });
  }, { in: { type: 'fade', dur: 0.35 } });
})();
