// Payoff + end card — winter isn't about distance (closest in January); it's the lean (23.4°): slanted light, short days · the calendar
// shuffle = lean + stretched orbit → each December solar day ~30 s longer than the clock → noon slides later and drags the sunset ·
// London's darkest evening of this winter already passed on 12 December; every sunset since comes a little later · CTA end card.
(function () {
  const { U, G, P, SCORE: S, LDN } = globalThis; const { clamp, lerp, ease } = U; const { ev } = S; const C = P.C;
  const W = G.W, H = G.H;

  // S1 — the question again, over London at dusk
  P.shot(ev.c7_s1, (ctx, t) => {
    P.londonDusk(ctx, t, 0.55, { lights: 0.6, solMood: 'think', sunY0: 660, sunY1: 700 });
    P.block(ctx, P.rRect(360, 120, 1200, 210, 5, 3), C.paper, { lw: 6, shadow: 0.2, a: P.fin(t, ev.c7_s1 + 0.2, 0.3) });
    P.write(ctx, "So, why isn't the shortest day", 960, 205, t, ev.c7_s1 + 0.3, { size: 60, hl: ['shortest', 'day'], hlColor: C.blue2 });
    P.write(ctx, 'the darkest evening?', 960, 290, t, ev.c7_q - 0.1, { size: 60, hl: ['darkest', 'evening?'], hlColor: C.coral });
  }, { in: { type: 'wipe', dir: 'left', dur: 0.6, color: C.ink } });

  // S2 — not distance (closest in January) · the lean: 23.4° → slanted light, shrinking days
  P.shot(ev.c7_s2, (ctx, t) => {
    P.bgPaper(ctx, t);
    const k1 = P.pop(t, ev.c7_s2 + 0.1, 0.45); if (k1 > 0) P.at(ctx, 520, 520, k1, -0.02, () => { P.block(ctx, P.rRect(-330, -300, 660, 600, 3, 3), C.white, { lw: 6, shadow: 0.2 });
      P.stroke(ctx, (c) => { c.beginPath(); c.ellipse(0, -30, 240, 140, 0, 0, 6.283); }, C.ink, 5, 0.7, [14, 10]); P.sunDisc(ctx, -70, -30, 46, t, { glow: 0.4 }); P.globe(ctx, -240, -30, 36, t, { tilt: 0.41, spin: t, light: 0, equator: false });
      P.T(ctx, 'DISTANCE', 0, 200, { size: 64 }); P.T(ctx, 'closest in January', 0, 250, { size: 32, fam: 'slab', color: C.stone2 }); });
    const xk = P.oc((t - ev.c7_dist) / 0.35); if (xk > 0) { P.trace(ctx, [[270, 300], [770, 760]], xk, C.coral, 20); P.trace(ctx, [[770, 300], [270, 760]], P.oc((t - ev.c7_dist - 0.12) / 0.35), C.coral, 20); }
    const k2 = P.pop(t, ev.c7_lean - 0.1, 0.45); if (k2 > 0) P.at(ctx, 1400, 520, k2, 0.02, () => { P.block(ctx, P.rRect(-330, -300, 660, 600, 4, 3), C.white, { lw: 6, shadow: 0.2 });
      P.globe(ctx, 0, -50, 150, t, { tilt: 0.41, spin: t * 0.6, light: -0.6, axis: true, axisLen: 1.4 });
      P.T(ctx, 'THE LEAN', 0, 200, { size: 64, color: C.blue2 }); P.T(ctx, 'slanted light · short days', 0, 250, { size: 32, fam: 'slab', color: C.stone2, alpha: P.fin(t, ev.c7_slant, 0.3) }); });
    P.slab(ctx, '23.4°', 1400, 150, t, ev.c7_235, { size: 70, color: C.coral });
    const ck = P.oc((t - ev.c7_shrink) / 0.4); if (ck > 0) P.trace(ctx, [[1640, 690], [1690, 750], [1790, 620]], ck, C.green, 16);
  }, { in: { type: 'push', dir: 'left', dur: 0.5 } });

  // S3 — the shuffle: lean + stretched orbit → each December solar day ~30 s longer → noon slides later and drags the sunset
  P.shot(ev.c7_s3, (ctx, t) => {
    P.bgInk(ctx, t, { color: C.night2, stars: 30 });
    P.T(ctx, 'THE LEAN  +  THE STRETCHED ORBIT', 960, 180, { size: 50, color: C.paper, alpha: P.fin(t, ev.c7_shuffle - 0.2, 0.4) });
    P.slab(ctx, '+30 s EVERY DAY', 960, 300, t, ev.c7_30, { size: 60, color: C.coral });
    // the daylight bar sliding right and the sunset end dragged along
    const X0 = 300, X1 = 1620, Y = 640; const lo = 7 * 3600 + 30 * 60, hi = 16 * 3600 + 30 * 60; const px = (s) => lerp(X0, X1, (s - lo) / (hi - lo));
    const run = clamp((t - ev.c7_slides + 0.6) / 2.4); const d = Math.round(lerp(11, 30, run));
    const xr = px(LDN.rise[d]), xs = px(LDN.set[d]), xn = px(LDN.noon[d]);
    P.block(ctx, P.rRect(X0 - 20, Y - 50, X1 - X0 + 40, 100, 9, 2), C.night, { lw: 5, a: P.fin(t, ev.c7_s3, 0.4) });
    P.block(ctx, P.rRect(xr, Y - 50, xs - xr, 100, 10, 2), C.sun, { lw: 5, a: P.fin(t, ev.c7_s3 + 0.2, 0.4) });
    P.line(ctx, xn, Y - 90, xn, Y + 90, C.coral, 7, P.fin(t, ev.c7_slides - 0.2, 0.3)); P.T(ctx, 'NOON ' + P.hm(LDN.noon[d]), xn, Y - 110, { size: 30, fam: 'slab', color: C.coral, alpha: P.fin(t, ev.c7_slides - 0.2, 0.3) });
    P.T(ctx, 'SUNSET ' + P.hm(LDN.set[d]), xs, Y + 140, { size: 34, fam: 'slab', color: C.sun2, alpha: P.fin(t, ev.c7_drags - 0.3, 0.3) });
    P.calPage(ctx, 220, 900, 0.55, d + 1, { color: C.coral, k: P.fin(t, ev.c7_slides - 0.4, 0.3) });
    P.sol(ctx, { x: 1690, y: 900, s: 0.42, t, mood: 'happy', mouth: P.talk(t), look: [-1, -0.4], k: P.fin(t, ev.c7_s3 + 0.3, 0.3) });
    for (let h = 8; h <= 16; h += 2) { const x = px(h * 3600); P.T(ctx, String(h).padStart(2, '0') + ':00', x, Y + 86, { size: 22, fam: 'slab', color: C.paper, alpha: 0.7 * P.fin(t, ev.c7_s3, 0.4) }); }
  }, { in: { type: 'fade', dur: 0.35 } });

  // S4 — the good news: London's darkest evening of this winter already passed (12 Dec); every sunset since comes a little later
  P.shot(ev.c7_s4, (ctx, t) => {
    const run = clamp((t - ev.c7_since + 0.2) / Math.max(1.5, ev.c7_arrives - ev.c7_since)); const d = Math.round(lerp(11, 30, run));
    const u = lerp(0.7, 0.35, P.ios(run));
    P.londonDusk(ctx, t, u, { lights: lerp(0.6, 0.2, run), solMood: t > ev.c7_light ? 'proud' : 'happy', sunY0: 660, sunY1: 760 });
    P.chip(ctx, 'THE GOOD NEWS', 380, 150, t, ev.c7_good, { size: 36, color: C.sun2 });
    P.calPage(ctx, 380, 380, 0.85, d + 1, { color: C.coral, k: P.pop(t, ev.c7_12 - 0.2, 0.45), rot: -0.04, sub: d === 11 ? 'DARKEST EVENING: DONE' : null });
    const sk = P.pop(t, ev.c7_since - 0.2, 0.4); if (sk > 0) P.at(ctx, 1560, 300, sk, 0.02, () => { P.block(ctx, P.rRect(-220, -90, 440, 190, 8, 3), C.paper, { lw: 6, shadow: 0.2 });
      P.T(ctx, P.hm(LDN.set[d]), 0, 20, { size: 96, color: C.coral }); P.T(ctx, 'SUNSET IN LONDON', 0, 74, { size: 28, fam: 'slab' }); });
    P.chip(ctx, 'EVERY SUNSET A LITTLE LATER', 1560, 470, t, ev.c7_later, { size: 30, color: C.white });
    P.slab(ctx, 'THE LIGHT IS COMING BACK', 960, 965, t, ev.c7_light, { size: 64, color: C.sun, fg: C.ink });
    P.source(ctx, 'sunrise-sunset.org (London, Dec 2026)', t, ev.c7_since + 0.3, { dark: true, t1: ev.c7_light - 0.2 });
  }, { in: { type: 'fade', dur: 0.4 } });

  // S5 — end card
  P.shot(ev.c7_s5, (ctx, t) => {
    P.bgInk(ctx, t, { color: C.night, stars: 60 });
    P.arcs(ctx, 960, 1200, 260, 900, { gap: 34, col: C.ink3, wd: 6, a: 0.6, seed: 8 });
    const bk = P.pop(t, ev.sync_logo, 0.5); if (bk > 0) { P.brandPlanet(ctx, 570, 220, 50 * bk, t, 1); P.T(ctx, 'WHYVERSE', 1010, 254, { size: 104, color: C.paper, alpha: clamp(bk) }); }
    const lk = P.pop(t, ev.c7_like, 0.4); if (lk > 0) P.at(ctx, 620, 470, lk, -0.03, () => { P.block(ctx, P.rRect(-180, -62, 360, 124, 81, 3), C.paper, { lw: 6 }); P.T(ctx, '♥ LIKE', 0, 20, { size: 54, color: C.coral }); });
    const sk = P.pop(t, ev.c7_sub, 0.4); if (sk > 0) P.at(ctx, 1170, 470, sk, 0.03, () => { const done = t > ev.c7_sub + 0.6; P.block(ctx, P.rRect(-270, -62, 540, 124, 82, 3), done ? C.stone2 : C.coral, { lw: 6 }); P.T(ctx, done ? 'SUBSCRIBED ✓' : 'SUBSCRIBE', 0, 20, { size: 54, color: C.paper }); });
    P.chip(ctx, 'Instagram  @whyverse___', 640, 660, t, ev.c7_ig, { size: 42, color: C.rose }); P.chip(ctx, 'TikTok  @Whyverse', 1230, 660, t, ev.c7_tt, { size: 42, color: C.ice });
    const ek = P.fin(t, ev.c7_send, 0.5); if (ek > 0) { ctx.save(); ctx.globalAlpha *= ek; P.block(ctx, P.rRect(250, 792, 74, 50, 83, 1.5), C.paper, { lw: 4 }); P.stroke(ctx, (c) => { c.beginPath(); c.moveTo(256, 798); c.lineTo(287, 822); c.lineTo(318, 798); }, C.ink, 4);
      P.T(ctx, 'Send this to the friend who hates dark winter evenings', 350, 830, { size: 40, fam: 'slab', align: 'left', color: C.paper }); ctx.restore(); }
    P.sol(ctx, { x: 1700, y: 930, s: 0.62, t, gesture: t > ev.c7_send ? 'wave' : 'cheer', mood: 'happy', mouth: P.talk(t), k: P.fin(t, ev.c7_s5 + 0.3, 0.4), look: [-0.8, -0.3] });
  }, { in: { type: 'iris', dur: 0.8 } });
})();
