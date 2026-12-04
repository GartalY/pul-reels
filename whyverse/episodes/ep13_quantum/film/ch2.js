// Chapter 2 — The shortcut: Peter Shor, Bell Labs, 1994: a quantum computer could split those numbers — in days, not quadrillions of years ·
// MYTH: "tries every answer at once" — you'd read one random (wrong) answer · the trick is interference: waves add up or cancel out
// (noise-cancelling headphones) · Shor = a hunt for a hidden rhythm: wrong answers cancel, the right rhythm grows louder, the primes fall out ·
// known for 30+ years — so why hasn't anyone used it?
(function () {
  const { U, G, Ch, P, SCORE: S } = globalThis; const { clamp, lerp, ease } = U; const { ev, L } = S; const C = P.C;
  const W = G.W, H = G.H;

  P.cardShot('c2', 2, 'The shortcut', (ctx, t) => { const t0 = S.CH.c2.t0; P.qubit(ctx, 1700, 330, 70, t, { k: P.fin(t, t0 + 0.5, 0.4), ang: t * 1.5 }); });

  // S1 — Peter Shor, Bell Labs, 1994 → quadrillions of years ✗ → days
  P.shot(ev.c2_s1, (ctx, t) => {
    P.bgIso(ctx, t, { scheme: 'lab' });
    const V = P.V(560, 760, 40); P.island(ctx, V, -4, -3, 8, 6, '#123A4C');
    const bk = P.fin(t, ev.c2_shor - 0.3, 0.5); if (bk > 0) { const a = P.pj(V, -3, -2.6, 0), b = P.pj(V, 3, -2.6, 0); ctx.save(); ctx.globalAlpha *= bk; P.polyF(ctx, [a, b, [b[0], b[1] - 300], [a[0], a[1] - 300]], '#0E2A2A', 'rgba(255,255,255,0.25)', 3);
      // chalk: a repeating wave + "N = p × q" on the board
      ctx.strokeStyle = 'rgba(255,255,255,0.8)'; ctx.lineWidth = 4; ctx.beginPath(); for (let q = 0; q <= 60; q++) { const u = q / 60; const x = lerp(a[0] + 40, b[0] - 40, u); const y = lerp(a[1], b[1], u) - 200 + Math.sin(u * 6.283 * 4) * 30; q ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke();
      G.text(ctx, 'N = p × q', (a[0] + b[0]) / 2, (a[1] + b[1]) / 2 - 80, { size: 40, fam: P.HAND, weight: 400, color: 'rgba(255,255,255,0.85)', align: 'center', boil: 0 }); ctx.restore(); }
    P.fig(ctx, 640, 820, 1.7, t, { color: C.sky, k: P.fin(t, ev.c2_shor, 0.4), hair: '#4A3A2A' });
    P.chip(ctx, 'PETER SHOR', 640, 900, t, ev.c2_shor + 0.1, { size: 30, color: C.wht, fg: C.ink }); P.chip(ctx, 'BELL LABS · 1994', 560, 200, t, ev.c2_bell, { size: 36, color: C.teal, fg: C.ink });
    P.qubit(ctx, 1000, 360, 50, t, { k: P.fin(t, ev.c2_qc, 0.4), ang: t * 1.8 });
    // compare: quadrillions of years (crossed) → days
    P.count(ctx, { x: 1430, y: 420, from: 0, to: 40, t, t0: ev.c2_qc + 0.2, t1: ev.c2_quad, size: 96, color: C.gold, sub: 'QUADRILLION YEARS (ORDINARY)', subSize: 24 });
    P.cross(ctx, 1430, 400, 1.6, P.oc((t - ev.c2_quad - 0.3) / 0.4));
    const dk = P.pop(t, ev.c2_days, 0.45); if (dk > 0) P.at(ctx, 1430, 780, dk, -0.02, () => { P.blockRect(ctx, -260, -110, 520, 220, C.violet, 16, 18);
      for (let q = 0; q < 7; q++) P.rect(ctx, -220 + q * 62, -70, 52, 52, 8, q < 7 ? C.wht : C.night, { a: clamp((t - ev.c2_days - q * 0.06) / 0.15) });
      G.text(ctx, 'DAYS', 0, 80, { size: 64, fam: 'Bungee', weight: 400, color: C.wht, align: 'center', boil: 0 }); });
    P.source(ctx, 'Shor 1994 · Google Quantum AI 2025 (≈ 1 week)', t, ev.c2_days + 0.3);
  }, { in: { type: 'wipe', dir: 'up', dur: 0.5, color: C.teal } });

  // S2 — MYTH: tries every answer at once ✗ → you'd read out one random answer (almost always wrong)
  P.shot(ev.c2_s2, (ctx, t) => {
    P.bgIso(ctx, t, { scheme: 'night' });
    P.slab(ctx, 'MYTH', 300, 170, t, ev.c2_myth, { size: 70, color: C.red });
    P.big(ctx, '"It tries every answer at once"', 1080, 195, { size: 54, a: P.fin(t, ev.c2_myth + 0.2, 0.4), weight: 800 });
    const V = P.V(960, 580, 24); const n = 100; const pick = 37; const meas = P.oc((t - ev.c2_random) / 0.4);
    for (let q = 0; q < n; q++) { const i = (q % 10) * 2.1 - 10.5, j = Math.floor(q / 10) * 2.1 - 10.5; const lit = P.fin(t, ev.c2_every + U.hash(q, 2) * 0.6, 0.25);
      const isPick = q === pick; const off = meas * (isPick ? 0 : 1);
      const col = isPick && meas > 0.5 ? C.red : P.mix('#1E2B66', C.violet, lit * (1 - off * 0.8)); P.box(ctx, V, i, j, 0, 1.6, 1.6, 0.4 + (isPick ? meas * 1.6 : lit * 0.5 * (1 - off)), col, { shadow: 0.15, k: P.fin(t, ev.c2_s2 + (i + j + 21) * 0.01, 0.3) }); }
    P.cross(ctx, 1640, 520, 1.1, P.oc((t - ev.c2_doesnt) / 0.4));
    P.chip(ctx, 'YOU READ ONE RANDOM ANSWER', 1500, 860, t, ev.c2_random, { size: 32, color: C.wht, fg: C.ink }); P.chip(ctx, '…USUALLY WRONG', 1500, 960, t, ev.c2_wrong, { size: 32, color: C.red, fg: C.wht });
    P.narr(ctx, t, 300, 1000, 0.5, t > ev.c2_wrong ? 'shrug' : 'point', { k: P.fin(t, ev.c2_s2 + 0.3, 0.4) });
    P.source(ctx, 'Scott Aaronson, Quanta Magazine 2021', t, ev.c2_doesnt + 0.3);
  }, { in: { type: 'push', dir: 'left', dur: 0.5 } });

  // S3 — interference: a qubit carries a wave; waves add up, or cancel out (noise-cancelling headphones)
  P.shot(ev.c2_s3, (ctx, t) => {
    P.bgIso(ctx, t, { scheme: 'lab' });
    P.slab(ctx, 'INTERFERENCE', 960, 150, t, ev.c2_inter, { size: 72, color: C.teal, fg: C.ink });
    P.qubit(ctx, 330, 480, 110, t, { k: P.fin(t, ev.c2_qubit - 0.1, 0.4), ang: 0.9 + Math.sin(t * 1.3) * 0.8 });
    P.chip(ctx, 'NOT JUST 0 OR 1', 330, 700, t, ev.c2_zero, { size: 30, color: C.wht, fg: C.ink });
    const wk = P.oc((t - ev.c2_qubit) / 0.8); const ph = t * 3;
    // add: two waves in step → a bigger wave
    const ak = P.fin(t, ev.c2_add - 0.4, 0.3); if (ak > 0) { ctx.save(); ctx.globalAlpha *= ak;
      P.wave(ctx, 640, 340, 520, 34, 3, ph, C.sky, { lw: 5, a: 0.8 }); P.wave(ctx, 640, 410, 520, 34, 3, ph, C.mint, { lw: 5, a: 0.8 });
      P.big(ctx, '=', 1220, 410, { size: 70 }); P.wave(ctx, 1290, 380, 460, 68 * P.oc((t - ev.c2_add) / 0.5), 3, ph, C.gold, { lw: 9 });
      P.T(ctx, 'ADD UP', 1720, 300, { size: 34, color: C.gold }); ctx.restore(); }
    else P.wave(ctx, 640, 380, 1100, 40, 5, ph, C.sky, { lw: 6, k: wk });
    // cancel: opposite waves → flat
    const ck = P.fin(t, ev.c2_cancel - 0.3, 0.3); if (ck > 0) { ctx.save(); ctx.globalAlpha *= ck;
      P.wave(ctx, 640, 640, 520, 34, 3, ph, C.sky, { lw: 5, a: 0.8 }); P.wave(ctx, 640, 710, 520, 34, 3, ph + Math.PI, C.acc, { lw: 5, a: 0.8 });
      P.big(ctx, '=', 1220, 710, { size: 70 }); P.wave(ctx, 1290, 680, 460, 40 * (1 - P.oc((t - ev.c2_cancel) / 0.5)), 3, ph, C.wht, { lw: 7 });
      P.T(ctx, 'CANCEL OUT', 1720, 600, { size: 34, color: C.acc }); ctx.restore(); }
    P.headphones(ctx, 1500, 930, 0.7, P.fin(t, ev.c2_phones, 0.4), C.sky);
    P.chip(ctx, 'LIKE NOISE-CANCELLING HEADPHONES', 900, 960, t, ev.c2_phones + 0.1, { size: 30, color: C.wht, fg: C.ink });
  }, { in: { type: 'fade', dur: 0.4 } });

  // S4 — Shor: a hunt for a hidden rhythm · wrong answers cancel, the right rhythm grows louder · the primes fall out
  P.shot(ev.c2_s4, (ctx, t) => {
    P.bgIso(ctx, t, { scheme: 'deep' });
    P.slab(ctx, 'FIND THE HIDDEN RHYTHM', 960, 140, t, ev.c2_rhythm, { size: 60, color: C.violet });
    // a row of tiles with a repeating colour pattern (period 6)
    const pat = [C.sky, C.mint, C.gold, C.acc, C.pink, C.violet];
    for (let q = 0; q < 18; q++) { const k = P.fin(t, ev.c2_rep - 0.3 + q * 0.06, 0.2); const hl = t > ev.c2_rep && Math.floor((t - ev.c2_rep) / 0.18) % 6 === q % 6 && t < ev.c2_rep + 1.6;
      P.cube(ctx, 330 + q * 74, 300 - (hl ? 14 : 0), 54, pat[q % 6], { k, glow: hl ? 0.4 : 0 }); }
    P.chip(ctx, 'REPEATS EVERY 6', 1720, 230, t, ev.c2_rep + 0.4, { size: 26, color: C.wht, fg: C.ink });
    // spectrum of answers: bars that cancel (shrink) except one that grows louder
    const N = 15, right = 9, bx = (q) => 300 + q * 92, by = 1000;
    P.rect(ctx, 260, by, 1400, 8, 4, 'rgba(255,255,255,0.3)');
    for (let q = 0; q < N; q++) { const base = 0.6 + U.hash(q, 7) * 2.2 + Math.sin(t * 5 + q) * 0.25; const wr = P.oc((t - ev.c2_wrong) / 0.8); const rr = P.oc((t - ev.c2_right) / 1.2);
      const h = q === right ? base * (1 - wr) + (base + 7 * rr) * wr : base * (1 - wr * 0.9); const col = q === right && rr > 0.2 ? C.gold : C.violet; const kk = P.oc((t - ev.c2_s4 - 0.3 - q * 0.03) / 0.3);
      const hp = h * 50 * kk; if (q === right && rr > 0.2) P.glow(ctx, bx(q) + 30, by - hp / 2, 200, C.gold, rr * 0.6); if (hp > 2) P.blockRect(ctx, bx(q), by - hp, 60, hp, col, 10, 8); }
    P.chip(ctx, 'WRONG ANSWERS CANCEL', 520, 560, t, ev.c2_wrong, { size: 30, color: C.acc, fg: C.wht }); P.chip(ctx, 'THE RIGHT ONE GETS LOUDER', 1430, 470, t, ev.c2_louder, { size: 30, color: C.gold, fg: C.ink });
    // the primes fall out of the peak
    const px = bx(right) + 30, py = by - 9.4 * 50; const f1 = P.oc((t - ev.c2_fall) / 0.6), f2 = P.oc((t - ev.c2_fall - 0.25) / 0.6);
    if (f1 > 0) P.cube(ctx, lerp(px, px + 260, f1), lerp(py, 900, ease.inQuad(f1)), 90, C.sky, { label: '7' }); if (f2 > 0) P.cube(ctx, lerp(px, px + 420, f2), lerp(py, 900, ease.inQuad(f2)), 90, C.acc, { label: '13' });
    P.ring(ctx, px, py, t, ev.c2_sure, { r: 130, color: C.gold });
  }, { in: { type: 'push', dir: 'left', dur: 0.5 } });

  // S5 — known for 30+ years… so why hasn't anyone used it?
  P.shot(ev.c2_s5, (ctx, t) => {
    P.bgIso(ctx, t, { scheme: 'night' });
    P.count(ctx, { x: 620, y: 470, from: 1994, to: 2026, t, t0: ev.c2_s5 + 0.3, t1: ev.c2_30 + 0.9, size: 130, color: C.gold, sub: 'KNOWN FOR 30+ YEARS', subSize: 32, fmt: (v) => String(Math.round(v)) });
    P.narr(ctx, t, 1350, 900, 0.85, 'shrug', { k: P.fin(t, ev.c2_s5 + 0.2, 0.4) });
    P.slab(ctx, 'SO WHY NOT YET?', 1000, 850, t, ev.c2_why, { size: 66, color: C.acc });
  }, { in: { type: 'fade', dur: 0.4 } });
})();
