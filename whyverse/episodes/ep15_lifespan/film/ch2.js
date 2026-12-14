// Chapter 2 — The doubling rule. Your chance of dying this year doubles roughly every 8 years · US: 25 → 1 in 3,000; 33 → 1 in 1,500;
// 42 → 1 in 750 · double again: steep in the 80s, ~a coin flip at 100 · Benjamin Gompertz, 1825 → the Gompertz law · not one disease: heart,
// lungs, bones, immune system all losing margin; same shape in long- and short-lived countries · what's wearing down? → into the cells.
(function () {
  const { U, G, P, SCORE: S } = globalThis; const { clamp, lerp, ease } = U; const { ev } = S; const C = P.C;
  const W = G.W, H = G.H;
  P.cardShot('c2', 2, 'The doubling rule', (ctx, t) => { const t0 = S.CH.c2.t0; const k = P.pop(t, t0 + 0.6, 0.5); if (k > 0) P.at(ctx, 1640, 640, k, 0, () => { P.panel(ctx, -110, -80, 220, 160, { fill: C.night, step: 8 }); P.TG(ctx, '×2', 0, 40, { size: 110 }); }); });

  // S1 — a staircase whose steps double: 25 → 1 in 3,000 · 33 → 1 in 1,500 · 42 → 1 in 750 (US)
  P.shot(ev.c2_s1, (ctx, t) => {
    P.bgDeco(ctx, t, { color: C.navy, cy: 1150, rayA: 0.07 });
    const steps = [[25, '1 in 3,000', ev.c2_25, ev.c2_3000], [33, '1 in 1,500', ev.c2_33, ev.c2_1500], [42, '1 in 750', ev.c2_42, ev.c2_750]];
    const base = 930, x0 = 300, sw = 420; const hs = [110, 220, 440];
    steps.forEach(([age, odds, ta, to], i) => { const k = P.oc((t - ta + 0.3) / 0.5); if (k <= 0) return; const x = x0 + i * sw, h = hs[i] * k;
      P.fill(ctx, P.stepRect(x + 8, base - h + 10, sw - 20, h, 10, 2), '#000000', 0.25); P.fill(ctx, P.stepRect(x, base - h, sw - 20, h, 10, 2), [C.jade2, C.gold3, C.coral2][i]); P.stroke(ctx, P.stepRect(x, base - h, sw - 20, h, 10, 2), C.gold, 4);
      P.T(ctx, 'AGE ' + age, x + sw / 2 - 10, base - h + 60, { size: 40, color: C.ivory, alpha: k });
      P.plaque(ctx, odds, x + sw / 2 - 10, base - h - 90, t, to, { size: 48, color: C.night, fg: C.gold2, spark: i === 2 });
      if (i > 0) P.chip(ctx, '×2', x - 10, base - hs[i - 1] - 190, t, ta + 0.1, { size: 40, color: C.coral, fg: C.ivory }); });
    P.chip(ctx, 'UNITED STATES · CHANCE OF DYING WITHIN A YEAR', 960, 150, t, ev.c2_us - 0.2, { size: 32, color: C.cream });
    // Tock hops up the stairs
    const idx = t < ev.c2_33 ? 0 : t < ev.c2_42 ? 1 : 2; const tj = [ev.c2_25, ev.c2_33, ev.c2_42][idx]; const hop = Math.sin(Math.PI * clamp((t - tj + 0.25) / 0.5));
    const tx = x0 + idx * sw + 70, ty = base - hs[idx] - hop * 60;
    P.tock(ctx, { x: tx, y: ty, s: 0.36, t, mood: idx === 2 ? 'worry' : 'happy', mouth: P.talk(t), look: [1, -0.2], k: P.fin(t, ev.c2_25 - 0.4, 0.3) });
    P.source(ctx, 'US CDC life tables, via Smithsonian / Gravity and Levity', t, ev.c2_750 + 0.3);
  });

  // S2 — double and double again: steep in the 80s, ~a coin flip at 100 (schematic curve)
  P.shot(ev.c2_s2, (ctx, t) => {
    P.bgCream(ctx, t);
    const X0 = 260, X1 = 1500, Y0 = 220, Y1 = 900; const px = (a) => lerp(X0, X1, (a - 20) / 85), py = (p) => lerp(Y1, Y0, p / 0.6);
    const fk = P.oc((t - ev.c2_s2) / 0.6); P.trace(ctx, [[X0, Y0], [X0, Y1], [X1, Y1]], fk, C.navy, 5);
    for (let a = 20; a <= 100; a += 10) P.T(ctx, String(a), px(a), Y1 + 46, { size: 28, fam: 'sans', color: C.navy, alpha: fk });
    for (const p of [0.1, 0.2, 0.3, 0.4, 0.5]) { P.line(ctx, X0 - 10, py(p), X1, py(p), C.navy, 1.5, 0.2 * fk); P.T(ctx, Math.round(p * 100) + '%', X0 - 20, py(p) + 9, { size: 24, fam: 'sans', color: C.navy, align: 'right', alpha: fk }); }
    P.T(ctx, 'AGE', X1 + 50, Y1 + 10, { size: 28, fam: 'sans', color: C.navy, alpha: fk }); P.T(ctx, 'CHANCE OF DYING WITHIN A YEAR', X0, Y0 - 40, { size: 28, fam: 'sans', color: C.navy, align: 'left', alpha: fk });
    const pts = []; for (let a = 25; a <= 100; a += 1) pts.push([px(a), py(0.5 * Math.pow(2, (a - 100) / 8))]);
    const run = clamp((t - ev.c2_dbl + 0.3) / Math.max(1, ev.c2_100 - ev.c2_dbl + 0.3)); P.trace(ctx, pts, P.ios(run), C.coral, 8);
    const [hx, hy] = P.along(pts, P.ios(run)); if (run > 0) P.circ(ctx, hx, hy, 12, C.coral2);
    P.chip(ctx, '×2', px(60), py(0.05) - 40, t, ev.c2_dbl, { size: 34, color: C.coral, fg: C.ivory }); P.chip(ctx, '×2', px(75), py(0.12) - 50, t, ev.c2_again, { size: 34, color: C.coral, fg: C.ivory });
    P.chip(ctx, 'STEEP', px(86), py(0.32), t, ev.c2_steep, { size: 34, color: C.navy, fg: C.gold2 });
    // the coin at 100
    const ck = P.pop(t, ev.c2_coin - 0.15, 0.4); if (ck > 0) { P.coin(ctx, 1700, 380, 110, (t - ev.c2_coin) * 9 * Math.exp(-(t - ev.c2_coin) * 0.5), { k: ck }); P.chip(ctx, 'AT 100: ~ A COIN FLIP', 1700, 560, t, ev.c2_coin + 0.2, { size: 32, color: C.navy, fg: C.gold2 }); }
    P.cake(ctx, 1700, 860, 0.6, t, { k: P.pop(t, ev.c2_bday - 0.1, 0.4), candles: 4 });
    P.note(ctx, 'Schematic: risk doubling every 8 years', W - 90, H - 60, t, ev.c2_s2 + 1, { align: 'right', color: C.navy, size: 24 });
  }, { in: { type: 'push', dir: 'left', dur: 0.5 } });

  // S3 — 1825: Benjamin Gompertz, British insurance expert → the Gompertz law
  P.shot(ev.c2_s3, (ctx, t) => {
    P.bgDeco(ctx, t, { color: C.teal, cy: 1150, rayA: 0.08 });
    P.cameo(ctx, 560, 470, 1.05, 'whiskers', t, { k: P.fin(t, ev.c2_s3 + 0.1, 0.5), name: 'BENJAMIN GOMPERTZ', sub: 'British actuary · 1825', nameT: ev.c2_gompertz });
    // a ledger of death records, the rows writing themselves
    const lk = P.pop(t, ev.c2_1825 - 0.1, 0.45); if (lk > 0) P.at(ctx, 1300, 470, lk, 0.02, () => { P.panel(ctx, -300, -260, 600, 500, { fill: C.cream, shadow: 0.3 });
      P.T(ctx, 'DEATH RECORDS · 1825', 0, -200, { size: 34, color: C.ink });
      for (let r = 0; r < 8; r++) { const k = P.oc((t - ev.c2_1825 - r * 0.18) / 0.3); P.line(ctx, -240, -140 + r * 46, lerp(-240, 240, k), -140 + r * 46, C.navy3, 2, 0.5);
        if (k > 0.5) { P.T(ctx, String(30 + r * 8), -200, -150 + r * 46, { size: 26, fam: 'sans', color: C.ink }); P.fill(ctx, P.rrect(-130, -162 + r * 46, 14 * Math.pow(2, r * 0.5), 18, 4), C.coral, 0.8); } } });
    P.plaque(ctx, 'THE GOMPERTZ LAW', 1300, 900, t, ev.c2_law, { size: 66, color: C.coral, fg: C.ivory });
  }, { in: { type: 'fade', dur: 0.4 } });

  // organ icons
  const icon = (ctx, kind, col) => {
    if (kind === 'heart') P.fill(ctx, (c) => { c.beginPath(); c.moveTo(0, 50); c.bezierCurveTo(-90, -10, -50, -80, 0, -36); c.bezierCurveTo(50, -80, 90, -10, 0, 50); c.closePath(); }, col);
    if (kind === 'lungs') for (const sx of [-1, 1]) { P.fill(ctx, (c) => { c.beginPath(); c.ellipse(sx * 32, 10, 28, 52, sx * 0.15, 0, 6.283); }, col); P.line(ctx, 0, -60, 0, -20, col, 10); }
    if (kind === 'bone') { P.line(ctx, -40, 30, 40, -30, col, 22); for (const [x, y] of [[-48, 22], [-36, 42], [48, -22], [36, -42]]) P.circ(ctx, x, y, 16, col); }
    if (kind === 'shield') P.fill(ctx, P.path([[0, -60], [50, -40], [44, 20], [0, 60], [-44, 20], [-50, -40]]), col);
  };
  // S4 — not one disease: heart, lungs, bones, immune system all losing their safety margin · same curve shape in long- and short-lived countries
  P.shot(ev.c2_s4, (ctx, t) => {
    P.bgDeco(ctx, t, { color: C.navy, cy: -200, rayA: 0.07 });
    P.plaque(ctx, 'NOT ONE DISEASE', 960, 150, t, ev.c2_one, { size: 56, color: C.navy2, fg: C.gold2 });
    const org = [['heart', 'HEART', ev.c2_heart, C.coral], ['lungs', 'LUNGS', ev.c2_lungs, C.rose], ['bone', 'BONES', ev.c2_bones, C.cream], ['shield', 'IMMUNE SYSTEM', ev.c2_imm, C.jade]];
    const mg = P.eio((t - ev.c2_margin + 0.2) / 1.4);
    org.forEach(([kind, lab, t0, col], i) => { const k = P.pop(t, t0, 0.45); if (k <= 0) return; const x = 330 + i * 420, y = 440;
      P.at(ctx, x, y, k, 0, () => { P.panel(ctx, -170, -170, 340, 380, { fill: C.night, step: 10 }); const beat = kind === 'heart' ? 1 + 0.06 * Math.max(0, Math.sin(t * 7)) : 1; ctx.save(); ctx.scale(beat * 1.2, beat * 1.2); icon(ctx, kind, col); ctx.restore();
        P.T(ctx, lab, 0, 120, { size: 28, fam: 'sans' }); P.fill(ctx, P.rrect(-120, 150, 240, 18, 8), C.navy3); P.fill(ctx, P.rrect(-120, 150, 240 * lerp(1, 0.3 + 0.08 * i, mg), 18, 8), lerp(1, 0.35, mg) > 0.5 ? C.jade : C.coral); }); });
    P.chip(ctx, 'SAFETY MARGIN', 960, 690, t, ev.c2_margin, { size: 30, color: C.coral, fg: C.ivory, t1: ev.c2_shape - 0.1 });
    // same shape: two curves, shifted
    const sk = P.fin(t, ev.c2_shape - 0.2, 0.4); if (sk > 0) { const X0 = 560, X1 = 1360, Y1 = 980, Y0 = 760; const curve = (sh) => { const p = []; for (let a = 0; a <= 1.0001; a += 0.02) if (Math.pow(2, a * 10 - 10 + sh) <= 1.02) p.push([lerp(X0, X1, a), lerp(Y1, Y0, Math.min(1, Math.pow(2, (a * 10 - 10 + sh))))]); return p; };
      P.fill(ctx, P.rrect(X0 - 40, Y0 - 40, X1 - X0 + 80, Y1 - Y0 + 70, 12), C.night, 0.85 * sk);
      P.trace(ctx, curve(1.2), P.oc((t - ev.c2_short) / 0.8), C.coral, 6); P.trace(ctx, curve(0), P.oc((t - ev.c2_long) / 0.8), C.jade, 6);
      P.note(ctx, 'shorter lives', X1 - 300, Y0 + 10, t, ev.c2_short, { color: C.coral, size: 24 }); P.note(ctx, 'longer lives', X1 + 10, Y0 + 70, t, ev.c2_long, { color: C.jade, size: 24, align: 'left' }); P.note(ctx, 'SAME SHAPE', X0 + 120, Y0 + 20, t, ev.c2_shape + 0.4, { color: C.gold2, size: 30 }); }
  }, { in: { type: 'wipe', dir: 'up', dur: 0.5, color: C.gold } });

  // S5 — what exactly is wearing down? Tock's magnifier → we zoom into a cell
  P.shot(ev.c2_s5, (ctx, t) => {
    const z = P.eio((t - ev.c2_cells + 0.1) / 1.1);
    P.bgDeco(ctx, t, { color: P.mix(C.navy, C.plum, z), cy: 1150, rayA: 0.07 });
    ctx.save(); ctx.translate(lerp(0, -(1250 - W / 2) * 3, z), lerp(0, -(560 - H / 2) * 3, z)); ctx.translate(1250, 560); ctx.scale(lerp(1, 4, z), lerp(1, 4, z)); ctx.translate(-1250, -560);
    // the magnifier lens with a cell inside
    P.circ(ctx, 1250, 560, 210, P.mix(C.night, C.plum, 0.4)); for (let i = 0; i < 9; i++) P.cell(ctx, 1150 + (i % 3) * 100, 460 + Math.floor(i / 3) * 100, 40, t, { seed: i, col: i === 4 ? C.rose : P.mix(C.rose, C.plum, 0.3) });
    P.ringL(ctx, 1250, 560, 210, P.goldGrad(ctx, 1040, 350, 1460, 770), 22); P.line(ctx, 1100, 720, 960, 880, C.gold3, 30, 1 - z);
    ctx.restore();
    P.tock(ctx, { x: 760, y: 1000, s: 0.8, t, mood: 'think', gesture: 'point', pointAng: -0.5, mouth: P.talk(t), look: [1, -0.4], k: (1 - z) * P.fin(t, ev.c2_s5, 0.3) });
    P.plaque(ctx, "WHAT'S WEARING DOWN?", 600, 200, t, ev.c2_wearing, { size: 56, color: C.navy2, fg: C.gold2, t1: ev.c2_cells + 0.3 });
  }, { in: { type: 'fade', dur: 0.35 } });
})();
