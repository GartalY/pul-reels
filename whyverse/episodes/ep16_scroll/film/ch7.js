// Payoff — why can't you stop scrolling? three reasons stacked: (1) no bottom → nothing asks you to stop (2) every swipe is a maybe
// (3) dopamine drives wanting, not liking → you keep going after the fun is gone · not a broken attention span, not a lack of
// willpower: a clever design meeting a very old brain · now you know where the ending is hiding · end card (like, subscribe, IG, TikTok).
(function () {
  const { U, G, P, SCORE: S, Data } = globalThis; const { clamp, lerp, ease } = U; const { ev } = S; const C = P.C;
  const W = G.W, H = G.H;
  // a stack block (one reason)
  const block = (ctx, i, y, t, t0, title, sub, col, draw) => { const k = P.pop(t, t0, 0.45); if (k <= 0) return;
    P.at(ctx, 1180, y - (1 - clamp(k)) * 120, 1, (i - 1) * 0.015, () => { P.panel(ctx, -560, -95, 1120, 190, { fill: col });
      P.shape(ctx, P.circle(-460, 0, 62), C.white, { lw: 4 }); P.T(ctx, String(i + 1), -460, 30, { size: 80 });
      P.T(ctx, title, -360, -10, { size: 50, align: 'left', color: C.white }); P.T(ctx, sub, -360, 50, { size: 30, weight: 500, align: 'left', color: C.paper });
      if (draw) draw(); }); };

  // S1 — the question again: three reasons, stacked
  P.shot(ev.c7_s1, (ctx, t) => {
    P.bg(ctx, t, { color: C.night, stars: 22, seed: 71 });
    P.write(ctx, "So, why can't you", 960, 300, t, ev.c7_s1 + 0.2, { size: 80, fam: 'script', color: C.paper });
    P.plaque(ctx, 'STOP SCROLLING?', 960, 470, t, ev.c7_q, { size: 100, color: C.tomato });
    for (let i = 0; i < 3; i++) { const k = P.pop(t, ev.c7_three + i * 0.18, 0.4); if (k > 0) P.at(ctx, 700 + i * 260, 780 - (t > ev.c7_stacked ? P.oc((t - ev.c7_stacked) / 0.5) * i * 20 : 0), k, 0, () => { P.shape(ctx, P.rrect(-110, -60, 220, 120, 20), [C.teal, C.mustard, C.olive][i], { lw: 4 }); P.T(ctx, String(i + 1), 0, 28, { size: 70, color: C.white }); }); }
    P.chip(ctx, 'THREE REASONS, STACKED', 960, 940, t, ev.c7_stacked, { size: 36, color: C.white });
  }, { in: { type: 'wipe', dir: 'left', dur: 0.6 } });

  // S2 — the three reasons
  P.shot(ev.c7_s2, (ctx, t) => {
    P.bg(ctx, t, { color: C.paper, stars: 10, seed: 72 });
    P.goldie(ctx, { x: 260, y: 1060, s: 0.72, t, mood: 'happy', gesture: t > ev.c7_r3 ? 'cheer' : 'present', mouth: P.talk(t), k: P.fin(t, ev.c7_s2 + 0.2, 0.4), look: [1, -0.5] });
    block(ctx, 0, 250, t, ev.c7_r1, 'NO BOTTOM', 'nothing ever asks you to stop', C.teal, () => { P.phone(ctx, 440, 0, 0.22, t, { scroll: t * 200, seed: 80 }); });
    block(ctx, 1, 520, t, ev.c7_r2, 'EVERY SWIPE IS A MAYBE', 'the hardest thing for a brain to walk away from', C.mustard3, () => { P.pigeon(ctx, 440, 30, 0.6, t, { peck: Math.max(0, Math.sin(t * 9)), flip: -1 }); });
    block(ctx, 2, 790, t, ev.c7_r3, 'WANTING, NOT LIKING', 'so you keep going after the fun is gone', C.tomato2, () => { const d = P.fin(t, ev.c7_fun, 0.5); P.T(ctx, 'FUN', 440, 20, { size: 46, color: C.white, alpha: 1 - d * 0.8 }); if (d > 0) P.line(ctx, 380, 10, lerp(380, 500, d), 10, C.mustard2, 7); });
  }, { in: { type: 'push', dir: 'left', dur: 0.5 } });

  // S3 — not a broken attention span, not a lack of willpower: a clever design meeting a very old brain · the phone shows THE END
  P.shot(ev.c7_s3, (ctx, t) => {
    P.bg(ctx, t, { color: C.teal, stars: 16, seed: 73 });
    const cross = (x, y, s, t0) => { const k = P.pop(t, t0 - 0.3, 0.4); if (k <= 0) return; P.at(ctx, x, y, k, -0.03, () => { P.panel(ctx, -370, -55, 740, 110, { fill: C.white }); P.T(ctx, s, 0, 16, { size: 40, color: C.ink2 }); const q = P.oc((t - t0) / 0.3); P.line(ctx, -350, 0, lerp(-350, 350, q), 0, C.tomato, 10); }); };
    cross(540, 190, 'A BROKEN ATTENTION SPAN', ev.c7_broken); cross(1390, 190, 'A LACK OF WILLPOWER', ev.c7_will);
    // design + old brain
    const dk = P.pop(t, ev.c7_design, 0.45); const showEnd = t > ev.c7_hiding;
    if (dk > 0) P.at(ctx, 640, 640, dk, 0, () => { P.phone(ctx, 0, 0, 0.62, t, showEnd ? { mode: 'end', glow: 0.5 } : { scroll: t * 180, seed: 90 }); });
    P.chip(ctx, 'A CLEVER DESIGN', 640, 980, t, ev.c7_design + 0.1, { size: 36, color: C.mustard2 });
    P.T(ctx, '+', 960, 680, { size: 120, color: C.white, alpha: P.fin(t, ev.c7_old - 0.2, 0.3) });
    const bk = P.pop(t, ev.c7_old, 0.45); if (bk > 0) P.at(ctx, 1300, 640, bk, 0, () => { P.shape(ctx, P.blob(0, 0, 220, 150, 9, 9, 0.12), C.pink, { lw: 5 });
      for (let i = 0; i < 6; i++) P.stroke(ctx, (c) => { c.beginPath(); c.moveTo(-170 + i * 66, -90); c.quadraticCurveTo(-130 + i * 66, 0, -170 + i * 66, 90); }, C.tomato2, 5, 0.7); });
    P.chip(ctx, 'A VERY OLD BRAIN', 1300, 980, t, ev.c7_old + 0.1, { size: 36, color: C.white });
    if (showEnd) P.sparkle(ctx, 640, 640, t, ev.c7_hiding, { r: 260, seed: 7, n: 14 });
  }, { in: { type: 'push', dir: 'left', dur: 0.5 } });

  // S5 — end card
  P.shot(ev.c7_s5, (ctx, t) => {
    P.bg(ctx, t, { color: C.night, stars: 24, seed: 74 });
    P.burst(ctx, 960, 1180, 300, 760, { n: 26, col: C.teal3, rot: t * 0.04, lw: 0, line: null });
    const bk = P.pop(t, ev.sync_logo, 0.5); if (bk > 0) { P.brandPlanet(ctx, 600, 220, 50 * bk, t, 1); P.TT(ctx, 'WHYVERSE', 1010, 256, { size: 110, col: C.tomato, ink: C.paper, alpha: clamp(bk) }); }
    const lk = P.pop(t, ev.c7_like, 0.4); if (lk > 0) P.at(ctx, 640, 470, lk, -0.03, () => { P.panel(ctx, -180, -62, 360, 124, { fill: C.white }); P.T(ctx, '♥ LIKE', 0, 20, { size: 54, color: C.tomato2 }); });
    const sk = P.pop(t, ev.c7_sub, 0.4); if (sk > 0) P.at(ctx, 1190, 470, sk, 0.02, () => { const done = t > ev.c7_sub + 0.6; P.panel(ctx, -270, -62, 540, 124, { fill: done ? C.teal2 : C.tomato }); P.T(ctx, done ? 'SUBSCRIBED ✓' : 'SUBSCRIBE', 0, 20, { size: 54, color: C.white }); });
    P.chip(ctx, 'Instagram  @whyverse___', 640, 660, t, ev.c7_ig, { size: 42, color: C.pink }); P.chip(ctx, 'TikTok  @Whyverse', 1240, 660, t, ev.c7_tt, { size: 42, color: C.sky });
    const ek = P.fin(t, ev.c7_send, 0.5); if (ek > 0) { ctx.save(); ctx.globalAlpha *= ek; P.fill(ctx, P.rrect(230, 792, 74, 50, 4), C.paper); P.stroke(ctx, P.path([[236, 798], [267, 822], [298, 798]], false), C.ink, 4);
      P.T(ctx, "Send this to the friend who's still scrolling at 1 a.m.", 330, 830, { size: 42, weight: 700, align: 'left', color: C.paper }); ctx.restore(); }
    P.goldie(ctx, { x: 1700, y: 1050, s: 0.6, t, gesture: t > ev.c7_send ? 'wave' : 'cheer', mood: 'happy', mouth: P.talk(t), k: P.fin(t, ev.c7_s5 + 0.3, 0.4), look: [-0.8, -0.3] });
  }, { in: { type: 'iris', dur: 0.8, color: C.night } });
})();
