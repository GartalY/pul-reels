// Chapter 4 — The coin flip. After 105 the odds stop getting worse · 2018 (Barbi et al., Science): nearly 4,000 Italians aged 105+,
// checked records 2009–2015 · risk levelled off at roughly 50:50 per year · a mortality plateau: maybe no fixed wall, every year one more
// coin flip · but 105 → 122 = ~17 wins in a row ≈ 1 in 130,000 (2^17 = 131,072) · so few get to try · Calment's age was doubted;
// 2019 (Robine et al.) rechecked the archives and confirmed it · not every scientist agrees… and some animals make it stranger.
(function () {
  const { U, G, P, SCORE: S, Data } = globalThis; const { clamp, lerp, ease } = U; const { ev } = S; const C = P.C;
  const W = G.W, H = G.H;
  P.cardShot('c4', 4, 'The coin flip', (ctx, t) => { const t0 = S.CH.c4.t0; P.coin(ctx, 1640, 640, 110, (t - t0) * 6, { k: P.pop(t, t0 + 0.6, 0.5) }); });

  // S1 — 2018: nearly 4,000 Italians aged 105+, carefully checked birth and death records, 2009–2015
  P.shot(ev.c4_s1, (ctx, t) => {
    P.bgDeco(ctx, t, { color: C.teal, cy: 1150, rayA: 0.07 });
    P.chip(ctx, '2018 · SCIENCE', 380, 150, t, ev.c4_2018, { size: 34, color: C.coral, fg: C.ivory });
    // a field of ~4,000 people: 100 × 40 tiny figures as dots (each dot = 1 person), filling in
    const fk = clamp((t - ev.c4_4000 + 0.6) / 1.4); const N = Math.floor(3950 * P.ios(fk)); const cols = 70, dx = 12.5, dy = 12.5, x0 = 200, y0 = 250;
    if (N > 0) { ctx.save(); ctx.fillStyle = C.cream; for (let i = 0; i < N; i++) { const x = x0 + (i % cols) * dx, y = y0 + Math.floor(i / cols) * dy; ctx.fillRect(x, y, 7, 7); } ctx.restore(); }
    P.counter(ctx, { x: 1620, y: 300, from: 0, to: 4000, t, t0: ev.c4_4000 - 0.6, t1: ev.c4_4000 + 0.8, size: 96, sub: 'ITALIANS', fmt: (v) => (v >= 3990 ? '~ 4,000' : Data.number(Math.round(v / 10) * 10)), tEnd: ev.c4_records + 0.2 });
    P.plaque(ctx, 'AGED 105 +', 1620, 520, t, ev.c4_105, { size: 60, color: C.navy2, fg: C.gold2 });
    // records ledger stamps 2009 → 2015
    const rk = P.pop(t, ev.c4_records - 0.1, 0.45); if (rk > 0) P.at(ctx, 1620, 760, rk, 0.02, () => { P.panel(ctx, -230, -110, 460, 220, { fill: C.cream, shadow: 0.3 });
      P.T(ctx, 'BIRTH + DEATH RECORDS', 0, -46, { size: 26, fam: 'sans', color: C.ink }); const yr = Math.round(lerp(2009, 2015, P.eio((t - ev.c4_2009 + 0.2) / Math.max(0.5, ev.c4_2015 - ev.c4_2009 + 0.2)))); P.T(ctx, t < ev.c4_2009 - 0.2 ? '2009 – 2015' : '2009 → ' + yr, 0, 30, { size: 56, color: C.coral2 }); });
    P.chip(ctx, 'CHECKED, ONE BY ONE', 1620, 920, t, ev.c4_records + 0.3, { size: 28, color: C.jade, fg: C.ivory });
    P.source(ctx, 'Barbi et al., Science 2018, via Scientific American', t, ev.c4_4000 + 0.4);
  });

  // S2 — the doubling rule says soar; the data level off: ~50:50 every year, and it stays there
  P.shot(ev.c4_s2, (ctx, t) => {
    P.bgCream(ctx, t);
    const X0 = 300, X1 = 1500, Y0 = 220, Y1 = 880; const px = (a) => lerp(X0, X1, (a - 95) / 20), py = (p) => lerp(Y1, Y0, p);
    const fk = P.oc((t - ev.c4_s2) / 0.6); P.trace(ctx, [[X0, Y0], [X0, Y1], [X1, Y1]], fk, C.navy, 5);
    for (let a = 95; a <= 115; a += 5) P.T(ctx, String(a), px(a), Y1 + 46, { size: 28, fam: 'sans', color: C.navy, alpha: fk });
    for (const p of [0.25, 0.5, 0.75, 1]) { P.line(ctx, X0 - 10, py(p), X1, py(p), C.navy, 1.5, 0.2 * fk); P.T(ctx, Math.round(p * 100) + '%', X0 - 20, py(p) + 9, { size: 24, fam: 'sans', color: C.navy, align: 'right', alpha: fk }); }
    P.T(ctx, 'RISK OF DYING WITHIN A YEAR', X0, Y0 - 40, { size: 28, fam: 'sans', color: C.navy, align: 'left', alpha: fk }); P.T(ctx, 'AGE', X1 + 50, Y1 + 10, { size: 28, fam: 'sans', color: C.navy, alpha: fk });
    // expected (doubling): dashed, soaring
    const exp = []; for (let a = 95; a <= 115; a += 0.5) { const p = 0.3 * Math.pow(2, (a - 95) / 8); if (p > 1) break; exp.push([px(a), py(p)]); }
    P.trace(ctx, exp, P.ios((t - ev.c4_dbl + 0.2) / 1.4), C.coral, 6, 0.8, [16, 12]); P.chip(ctx, 'IF DOUBLING KEPT GOING', px(108), py(0.95), t, ev.c4_soar, { size: 26, color: C.coral, fg: C.ivory });
    // measured: rises then flattens near 50% after 105
    const obs = []; for (let a = 95; a <= 112; a += 0.5) { const p = a < 105 ? 0.3 + (0.5 - 0.3) * (1 - Math.pow((105 - a) / 10, 1.6)) * 1 : 0.5; obs.push([px(a), py(p)]); }
    const ok = P.ios((t - ev.c4_didnt + 0.1) / 1.6); P.trace(ctx, obs, ok, C.jade2, 9);
    if (ok > 0.6) { const lk = P.fin(t, ev.c4_level, 0.4); P.fill(ctx, P.rrect(px(105), py(0.5) - 26, (px(112) - px(105)) * lk, 52, 20), C.jade, 0.25); }
    P.chip(ctx, 'MEASURED', px(110.5), py(0.5) + 70, t, ev.c4_level, { size: 28, color: C.jade2, fg: C.ivory });
    const ck = P.pop(t, ev.c4_5050 - 0.15, 0.4); if (ck > 0) { P.coin(ctx, 1720, 420, 100, (t - ev.c4_5050) * 8 * Math.exp(-(t - ev.c4_5050) * 0.4), { k: ck }); P.plaque(ctx, '~ 50 : 50', 1720, 610, t, ev.c4_5050, { size: 56, color: C.navy, fg: C.gold2 }); }
    P.chip(ctx, 'EVERY YEAR', 1720, 740, t, ev.c4_stayed, { size: 30, color: C.navy, fg: C.cream });
    P.note(ctx, 'Schematic of Barbi et al. 2018', W - 90, H - 60, t, ev.c4_s2 + 1, { align: 'right', color: C.navy, size: 24 });
  }, { in: { type: 'push', dir: 'left', dur: 0.5 } });

  // S3 — a mortality plateau: maybe no fixed wall; every extra year is one more coin flip
  P.shot(ev.c4_s3, (ctx, t) => {
    P.bgDeco(ctx, t, { color: C.navy, cy: 1150, rayA: 0.08 });
    P.plaque(ctx, 'MORTALITY PLATEAU', 960, 170, t, ev.c4_plateau, { size: 70, color: C.coral, fg: C.ivory });
    // a stepped wall that cracks apart
    const wk = P.oc((t - ev.c4_s3) / 0.6); const br = P.oc((t - ev.c4_wall) / 0.9);
    for (let r = 0; r < 6; r++) for (let c = 0; c < 4; c++) { const i = r * 4 + c; const x = 760 + c * 100 + (r % 2) * 50, y = 380 + r * 80; const dx = (c - 1.5) * 260 * br * (0.6 + U.hash(i, 3)), dy = 300 * br * br * U.hash(i, 4), rot = (U.hash(i, 5) - 0.5) * 2 * br;
      P.at(ctx, x + dx, y + dy, wk, rot, () => { P.fill(ctx, P.rrect(-46, -36, 92, 72, 4), P.mix(C.gold3, C.gold4, U.hash(i, 6) * 0.6), 1 - br * 0.9); P.stroke(ctx, P.rrect(-46, -36, 92, 72, 4), C.gold2, 2, 1 - br); }); }
    P.chip(ctx, 'NO FIXED WALL?', 960, 900, t, ev.c4_wall + 0.2, { size: 36, color: C.cream });
    // the flipping coin with years ticking
    const ck = P.pop(t, ev.c4_flip - 0.2, 0.45); if (ck > 0) { const ph = (t - ev.c4_flip) * 7; P.coin(ctx, 960, 560, 130, ph, { k: ck }); P.odometer(ctx, 1560, 560, 105 + Math.max(0, Math.floor((t - ev.c4_flip) * 1.2)), { size: 100, k: ck, label: 'ONE MORE YEAR' }); }
    P.tock(ctx, { x: 360, y: 940, s: 0.6, t, mood: t > ev.c4_wild ? 'surprise' : 'think', gesture: t > ev.c4_wild ? 'cheer' : 'idle', mouth: P.talk(t), look: [1, -0.3], k: P.fin(t, ev.c4_s3 + 0.3, 0.4) });
  }, { in: { type: 'fade', dur: 0.4 } });

  // S4 — 105 → 122 = about 17 coin flips in a row ≈ 1 in 130,000
  P.shot(ev.c4_s4, (ctx, t) => {
    P.bgDeco(ctx, t, { color: C.night, cy: -200, rayA: 0.08 });
    const tn = Math.min(17, Math.max(0, Math.floor((t - ev.c4_17 + 0.3) / ((ev.c4_odds - ev.c4_17) / 17)) + 1));
    for (let i = 0; i < 17; i++) { const x = 230 + (i % 9) * 182, y = 330 + Math.floor(i / 9) * 230; const k = P.pop(t, ev.c4_s4 + 0.3 + i * 0.12, 0.35); if (k <= 0) continue;
      const won = i < tn; P.coin(ctx, x, y, 66, won ? 0 : (t * 6 + i), { k, face: won ? true : null }); P.T(ctx, String(106 + i), x, y + 110, { size: 30, fam: 'sans', color: won ? C.gold2 : C.cream2 }); }
    P.chip(ctx, '105', 120, 330, t, ev.c4_from, { size: 34, color: C.jade, fg: C.ivory }); P.chip(ctx, '122', 1800, 560, t, ev.c4_to, { size: 34, color: C.coral, fg: C.ivory });
    P.plaque(ctx, '17 IN A ROW', 640, 860, t, ev.c4_17, { size: 66, color: C.navy2, fg: C.gold2 });
    P.counter(ctx, { x: 1300, y: 900, from: 2, to: 131072, t, t0: ev.c4_odds - 0.8, t1: ev.c4_odds + 0.2, size: 80, sub: '½ × ½ × … 17 times', fmt: (v) => '1 in ' + Data.number(v >= 131000 ? 130000 : Math.round(v)) });
    P.chip(ctx, 'ROUGH MATH: 2¹⁷ = 131,072', 1300, 1010, t, ev.c4_odds + 0.4, { size: 24, color: C.cream });
  }, { in: { type: 'push', dir: 'left', dur: 0.5 } });

  // S5 — not a wall: so few get to try · Calment's age was doubted; 2019: archives rechecked, confirmed
  P.shot(ev.c4_s5, (ctx, t) => {
    P.bgDeco(ctx, t, { color: C.navy, cy: 1150, rayA: 0.07 });
    // a staircase of ages with fewer and fewer people on each step
    const steps = [[105, 32], [110, 8], [115, 2], [122, 1]]; const sk = P.oc((t - ev.c4_s5) / 0.6);
    steps.forEach(([age, n], i) => { const x = 220 + i * 230, yb = 960 - i * 110; P.fill(ctx, P.stepRect(x, yb, 230, 1080 - yb, 8, 1), P.mix(C.navy3, C.gold4, i * 0.25), sk); P.T(ctx, String(age), x + 115, yb + 60, { size: 40, color: C.gold2, alpha: sk });
      const fk = P.fin(t, ev.c4_few - 0.3 + i * 0.25, 0.4); for (let q = 0; q < n; q++) P.person(ctx, x + 22 + (q % 12) * 16.5, yb - 4 - Math.floor(q / 12) * 50, 44, { col: C.cream, a: fk }); });
    P.chip(ctx, 'SO FEW GET TO TRY', 560, 300, t, ev.c4_few, { size: 36, color: C.coral, fg: C.ivory });
    P.note(ctx, 'Illustration', 220, 1010, t, ev.c4_few, { align: 'left', size: 22, color: C.cream2 });
    P.cameo(ctx, 1420, 450, 0.95, 'bun', t, { k: P.fin(t, ev.c4_doubted - 0.4, 0.5), name: 'JEANNE CALMENT', sub: '122 years, 164 days', nameT: ev.c4_doubted });
    const dk = P.pop(t, ev.c4_doubted, 0.3) * P.fout(t, ev.c4_2019, 0.3); if (dk > 0) P.T(ctx, '?', 1600, 300, { size: 160, color: C.coral, alpha: clamp(dk) });
    const ak = P.fin(t, ev.c4_archive - 0.2, 0.4); if (ak > 0) for (let i = 0; i < 6; i++) { const ph = clamp((t - ev.c4_archive - i * 0.1) / 0.5); P.at(ctx, 1150 + i * 22 - ph * 60, 820 - i * 8 - Math.sin(ph * 3) * 30, 1, -0.1 + i * 0.04, () => { P.fill(ctx, P.rrect(-90, -60, 180, 120, 4), C.cream, ak); for (let r = 0; r < 4; r++) P.line(ctx, -70, -36 + r * 22, 60, -36 + r * 22, C.navy3, 2, ak * 0.6); }); }
    P.plaque(ctx, 'CONFIRMED · 2019', 1460, 960, t, ev.c4_conf, { size: 54, color: C.jade2, fg: C.ivory, rot: -0.04 });
    P.source(ctx, 'Robine et al., Journals of Gerontology 2019 (via Inserm)', t, ev.c4_conf + 0.4);
  }, { in: { type: 'fade', dur: 0.4 } });

  // S6 — not every scientist reads it this way · and some animals make it even stranger (a fin cuts the water)
  P.shot(ev.c4_s6, (ctx, t) => {
    P.bgDeco(ctx, t, { color: C.teal, color2: C.night, cy: -200, rayA: 0.06 });
    // water line + a fin gliding
    const wy = 760; P.fill(ctx, P.rrect(-100, wy, W + 200, 400, 0), C.teal2, 0.6); for (let i = 0; i < 8; i++) P.line(ctx, (i * 260 + t * 40) % (W + 200) - 100, wy + 30 + i * 30, (i * 260 + t * 40) % (W + 200) + 60, wy + 30 + i * 30, C.sky, 3, 0.4);
    const fx = lerp(W + 100, 700, P.eio((t - ev.c4_animals + 0.3) / 2.4)); P.fill(ctx, P.path([[fx - 60, wy + 4], [fx + 10, wy - 110], [fx + 50, wy + 4]]), '#566479');
    P.tock(ctx, { x: 520, y: 700, s: 0.8, t, mood: t > ev.c4_strange ? 'surprise' : 'think', gesture: t > ev.c4_animals ? 'point' : 'shrug', pointAng: 0.2, mouth: P.talk(t), look: [1, 0.3], k: P.fin(t, ev.c4_s6, 0.4) });
    P.plaque(ctx, 'NOT EVERYONE AGREES', 1260, 250, t, ev.c4_sci, { size: 56, color: C.navy2, fg: C.gold2 });
  }, { in: { type: 'wipe', dir: 'up', dur: 0.5, color: C.gold } });
})();
