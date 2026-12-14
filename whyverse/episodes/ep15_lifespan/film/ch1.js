// Chapter 1 — The thirty-year-old elders. Myth: people were old at 30 · 1900: life expectancy at birth ~32 worldwide; today 70+ (OWID) ·
// averages fool you: child deaths dragged it down · two babies: 0 and 64 → average 32, nobody died at 32 · the average more than doubled
// (more survive childhood and old age) · but nobody skips ageing: why does the body wear out?
(function () {
  const { U, G, P, SCORE: S, Data } = globalThis; const { clamp, lerp, ease } = U; const { ev } = S; const C = P.C;
  const W = G.W, H = G.H;
  P.cardShot('c1', 1, 'The thirty-year-old elders', (ctx, t) => { const t0 = S.CH.c1.t0; P.cake(ctx, 1640, 640, 0.7, t, { k: P.pop(t, t0 + 0.6, 0.5), candles: 3 }); });

  // a Deco column (bar) with a counter on top
  const column = (ctx, x, yb, w, h, col, t, t0, val, lab, sub) => { const k = P.oc((t - t0) / 0.9); if (k <= 0) return; const hh = h * k;
    P.fill(ctx, P.stepRect(x - w / 2 + 8, yb - hh + 10, w, hh, 12, 2), '#000000', 0.25); P.fill(ctx, P.stepRect(x - w / 2, yb - hh, w, hh, 12, 2), col); P.stroke(ctx, P.stepRect(x - w / 2, yb - hh, w, hh, 12, 2), C.gold, 4);
    for (let i = 1; i < 4; i++) P.line(ctx, x - w / 2 + (w / 4) * i, yb - hh + 30, x - w / 2 + (w / 4) * i, yb - 20, P.mix(col, '#000000', 0.25), 3, 0.6);
    P.TG(ctx, Math.round(Data.count(t, t0, t0 + 0.9, 0, val, ease.outCubic)), x, yb - hh - 30, { size: 110 });
    P.T(ctx, lab, x, yb + 60, { size: 46, color: C.cream }); if (sub) P.T(ctx, sub, x, yb + 100, { size: 26, fam: 'sans', color: C.cream2 }); };

  // S1 — 1900: ~32 years at birth worldwide · today: more than 70
  P.shot(ev.c1_s1, (ctx, t) => {
    P.bgDeco(ctx, t, { color: C.navy, cy: 1150, rayA: 0.07 });
    P.T(ctx, 'LIFE EXPECTANCY AT BIRTH · WORLD', 960, 160, { size: 44, color: C.gold2, alpha: P.fin(t, ev.c1_s1, 0.4) });
    P.rule(ctx, 960, 200, 900, { k: P.oc((t - ev.c1_s1) / 0.6) });
    column(ctx, 640, 860, 240, 32 * 7.4, C.coral, t, ev.c1_1900, 32, '1900', 'years, on average');
    column(ctx, 1240, 860, 240, 71 * 7.4, C.jade, t, ev.c1_today, 71, 'TODAY', 'years, on average (2021)');
    P.tock(ctx, { x: 1680, y: 1000, s: 0.5, t, mood: t > ev.c1_70 ? 'happy' : 'think', gesture: t > ev.c1_today ? 'point' : 'idle', pointAng: -2.6, mouth: P.talk(t), look: [-1, -0.3], k: P.fin(t, ev.c1_s1 + 0.4, 0.4) });
    P.source(ctx, 'Our World in Data, Life Expectancy', t, ev.c1_32 + 0.3);
  });

  // S2 — an average can fool you: ten lives on an age line; early deaths drag the average down (illustration: avg of 10 = 32)
  const LIVES = [55, 62, 70, 68, 59, 0, 1, 2, 0, 3]; // sum 320 → average 32
  P.shot(ev.c1_s2, (ctx, t) => {
    P.bgCream(ctx, t);
    const X0 = 240, X1 = 1680, Y = 640; const px = (a) => lerp(X0, X1, a / 80);
    const ak = P.oc((t - ev.c1_s2) / 0.6);
    P.line(ctx, X0, Y, lerp(X0, X1, ak), Y, C.navy, 6);
    for (let a = 0; a <= 80; a += 10) { P.line(ctx, px(a), Y - 12, px(a), Y + 12, C.navy, 3, ak); P.T(ctx, String(a), px(a), Y + 52, { size: 28, fam: 'sans', color: C.navy, alpha: ak }); }
    P.T(ctx, 'AGE AT DEATH', X0, Y + 100, { size: 26, fam: 'sans', color: C.navy, align: 'left', alpha: ak });
    // adults first, then the children (drop in at 'children')
    const shown = LIVES.map((a, i) => (i < 5 ? P.pop(t, ev.c1_s2 + 0.4 + i * 0.12, 0.4) : P.pop(t, ev.c1_kids + (i - 5) * 0.12, 0.4)));
    LIVES.forEach((a, i) => { const k = shown[i]; if (k <= 0) return; const lane = i < 5 ? i : i - 5; const y = Y - 70 - lane * 64;
      P.person(ctx, px(a) + (i >= 5 ? lane * 14 : 0), y + 26, i < 5 ? 84 : 64, { col: i < 5 ? C.navy : C.coral, kind: i < 5 ? 'adult' : 'baby', a: clamp(k) }); });
    // the average marker
    let sum = 0, n = 0; LIVES.forEach((a, i) => { if (shown[i] >= 0.5) { sum += a; n++; } });
    const target = n ? sum / n : 62.8; const drag = P.eio((t - ev.c1_drag + 0.4) / 0.9);
    const avg = t < ev.c1_kids ? 62.8 : lerp(62.8, 32, drag);
    const mk = P.fin(t, ev.c1_avg2 || ev.c1_s2 + 1, 0.3); void target;
    if (t > ev.c1_s2 + 1.2) { const x = px(avg); P.line(ctx, x, Y - 400, x, Y + 20, C.coral2, 5, 1, 1, [14, 10]); P.panel(ctx, x - 130, Y - 470, 260, 70, { fill: C.coral, shadow: 0.2, step: 8 }); P.T(ctx, 'AVERAGE ' + Math.round(avg), x, Y - 422, { size: 34, fam: 'sans', color: C.ivory }); }
    void mk;
    P.chip(ctx, 'DIED BEFORE FIVE', px(3) + 120, Y + 170, t, ev.c1_five, { size: 30, color: C.coral, fg: C.ivory });
    P.note(ctx, 'Illustration: 10 lives, average 32', W - 90, H - 60, t, ev.c1_s2 + 1.2, { align: 'right', color: C.navy, size: 24 });
    P.tock(ctx, { x: 1720, y: 990, s: 0.42, t, mood: t > ev.c1_drag ? 'worry' : 'think', mouth: P.talk(t), look: [-1, -0.4], k: P.fin(t, ev.c1_fool - 0.2, 0.4), gesture: t > ev.c1_fool && t < ev.c1_kids ? 'shrug' : 'idle' });
  }, { in: { type: 'push', dir: 'left', dur: 0.5 } });

  // S3 — two babies: one dies in its first year, the other lives to 64 · average 32 · nobody died at 32
  P.shot(ev.c1_s3, (ctx, t) => {
    P.bgDeco(ctx, t, { color: C.teal, cy: 1150, rayA: 0.07 });
    const k1 = P.pop(t, ev.c1_two, 0.45), k2 = P.pop(t, ev.c1_two + 0.15, 0.45);
    // left: a cradle whose little lamp goes out
    if (k1 > 0) P.at(ctx, 560, 520, k1, 0, () => { P.panel(ctx, -230, -260, 460, 470, { fill: C.night, step: 10 });
      const out = P.fin(t, ev.c1_dies, 0.8); P.fill(ctx, (c) => { c.beginPath(); c.arc(0, 40, 120, 0, Math.PI); c.closePath(); }, C.navy3); P.stroke(ctx, (c) => { c.beginPath(); c.arc(0, 40, 120, 0, Math.PI); }, C.gold, 5);
      P.person(ctx, 0, 30, 90, { kind: 'baby', col: P.mix(C.cream, C.grey, out) });
      P.circ(ctx, 0, -150, 18, P.mix(C.gold2, C.navy3, out)); P.glow(ctx, 0, -150, 90, C.gold2, 1 - out);
      P.T(ctx, 'AGE 0', 0, 200, { size: 44, color: C.cream }); });
    // right: a baby who grows up to 64
    if (k2 > 0) P.at(ctx, 1360, 520, k2, 0, () => { P.panel(ctx, -230, -260, 460, 470, { fill: C.night, step: 10 });
      const g = P.eio((t - ev.c1_dies - 0.2) / Math.max(0.5, ev.c1_64 - ev.c1_dies)); const age = Math.round(64 * g);
      if (g < 0.15) P.person(ctx, 0, 30, 90, { kind: 'baby', col: C.cream }); else P.person(ctx, 0, 110, lerp(140, 300, g), { col: C.cream });
      P.T(ctx, 'AGE ' + age, 0, 200, { size: 44, color: age === 64 ? C.gold2 : C.cream }); });
    // the sum
    const ek = P.fin(t, ev.c1_avg2 - 0.1, 0.3); if (ek > 0) { P.panel(ctx, 560, 830, 800, 110, { fill: C.cream, shadow: 0.25, k: ek });
      P.T(ctx, '(0 + 64) / 2 =', 880, 905, { size: 56, color: C.ink, alpha: ek }); if (t > ev.c1_eq) P.T(ctx, '32', 1200, 905, { size: 72, color: C.coral }); P.sparkle(ctx, 1200, 880, t, ev.c1_eq, { r: 120, seed: 9 }); }
    P.plaque(ctx, 'NOBODY DIED AT 32', 960, 140, t, ev.c1_nobody, { size: 60, color: C.coral, fg: C.ivory });
  }, { in: { type: 'fade', dur: 0.4 } });

  // S4 — the average more than doubled (childhood + old age) · nobody skips ageing · why does the body wear out at all?
  P.shot(ev.c1_s4, (ctx, t) => {
    P.bgDeco(ctx, t, { color: C.navy, cy: 1150, rayA: 0.07 });
    const bk = P.oc((t - ev.c1_s4) / 0.6); const out = P.fin(t, ev.c1_skip - 0.3, 0.4);
    ctx.save(); ctx.globalAlpha *= 1 - out * 0.85;
    P.fill(ctx, P.rrect(300, 300, 420 * bk, 70, 10), C.coral); P.T(ctx, '32', 330, 352, { size: 40, color: C.ivory, align: 'left', alpha: bk });
    const gk = P.eio((t - ev.c1_double + 0.2) / 0.9); P.fill(ctx, P.rrect(300, 420, lerp(420, 930, gk) * bk, 70, 10), C.jade); P.T(ctx, gk > 0.95 ? '71' : '32', 330, 472, { size: 40, color: C.ivory, align: 'left', alpha: bk });
    P.chip(ctx, 'MORE THAN DOUBLED', 1420, 455, t, ev.c1_double + 0.6, { size: 34, color: C.gold2 });
    P.chip(ctx, 'MORE SURVIVE CHILDHOOD', 620, 640, t, ev.c1_child, { size: 34, color: C.cream });
    P.chip(ctx, 'MORE SURVIVE INTO OLD AGE', 1300, 640, t, ev.c1_old, { size: 34, color: C.cream });
    ctx.restore();
    // nobody skips getting old: Tock with an hourglass, the sand runs
    const hk = P.pop(t, ev.c1_skip - 0.2, 0.5); if (hk > 0) { P.hourglass(ctx, 720, 640, 1.1, t, { k: hk, sand: clamp((t - ev.c1_skip) / 6) }); P.tock(ctx, { x: 1240, y: 900, s: 0.85, t, mood: 'think', gesture: 'shrug', mouth: P.talk(t), look: [-0.8, -0.3], k: hk }); }
    P.plaque(ctx, 'WHY DOES THE BODY WEAR OUT?', 960, 160, t, ev.c1_wear, { size: 58, color: C.navy2, fg: C.gold2 });
  }, { in: { type: 'push', dir: 'left', dur: 0.5 } });
})();
