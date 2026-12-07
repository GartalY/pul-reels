// Payoff + end card — can a quantum computer break the internet? Not today: our locks rest on splitting a giant number into its primes ·
// a quantum computer would let the wrong answers cancel until the hidden rhythm appears; it would need under a million qubits, the best today
// have about a thousand · that's how a computer that doesn't exist yet could shake Bitcoin: in security the future arrives early — stolen today,
// read tomorrow · the race: change every lock on Earth before it's built · CTA end card.
(function () {
  const { U, G, Ch, P, SCORE: S } = globalThis; const { clamp, lerp, ease } = U; const { ev, L } = S; const C = P.C;
  const W = G.W, H = G.H;

  // S1 — the question again
  P.shot(ev.c7_s1, (ctx, t) => {
    P.bgIso(ctx, t, { scheme: 'deep' });
    P.narr(ctx, t, 960, 920, 0.9, 'think', { k: P.fin(t, ev.c7_s1 + 0.2, 0.4), look: 0.4 });
    P.write(ctx, 'So… can a quantum computer break the internet?', 960, 260, t, ev.c7_s1 + 0.3, { size: 60, weight: 800, stag: 0.07, color: C.wht, hl: ['quantum', 'break', 'internet?'], hlColor: C.gold });
    P.lock(ctx, 420, 600, 0.7, t, { k: P.fin(t, ev.c7_break - 0.2, 0.4), glow: 0.3 }); P.ghostQC(ctx, 1520, 480, 0.5, t, P.fin(t, ev.c7_break, 0.5));
  }, { in: { type: 'wipe', dir: 'left', dur: 0.6, color: C.gold } });

  // S2 — not today: the locks rest on splitting a giant number into its primes
  P.shot(ev.c7_s2, (ctx, t) => {
    P.bgIso(ctx, t, { scheme: 'night' });
    P.slab(ctx, 'NOT TODAY', 560, 220, t, ev.c7_not, { size: 90, color: C.teal, fg: C.ink, rot: -0.02 });
    P.lock(ctx, 560, 640, 1.0, t, { k: P.fin(t, ev.c7_s2, 0.4), label: '617', lsize: 56, glow: 0.3 }); P.check(ctx, 800, 470, 0.6, P.fin(t, ev.c7_not + 0.2, 0.4));
    P.digits(ctx, 1000, 360, 760, 3, t, ev.c7_puzzle - 0.2, { size: 30, speed: 140, seed: 61, color: C.wht });
    const sp = P.oc((t - ev.c7_split) / 0.7); P.cube(ctx, lerp(1380, 1200, sp), 720 + sp * 40, 130, C.sky, { k: P.fin(t, ev.c7_split, 0.3), label: 'p' }); P.cube(ctx, lerp(1380, 1560, sp), 720 + sp * 40, 130, C.acc, { k: P.fin(t, ev.c7_split + 0.1, 0.3), label: 'q' });
    P.chip(ctx, 'GIANT NUMBER → TWO PRIMES', 1380, 960, t, ev.c7_primes, { size: 32, color: C.gold, fg: C.ink });
  }, { in: { type: 'push', dir: 'left', dur: 0.5 } });

  // S3 — a quantum computer: wrong answers cancel, the rhythm appears · needs < 1 million qubits, the best today ~1,000
  P.shot(ev.c7_s3, (ctx, t) => {
    P.bgIso(ctx, t, { scheme: 'deep' });
    const ck = P.oc((t - ev.c7_cancel) / 0.8);
    for (let q = 0; q < 7; q++) P.wave(ctx, 200, 260 + q * 40, 760, 22 * (1 - ck * (q === 3 ? 0 : 1)), 3 + q * 0.4, t * 3 + q, q === 3 ? C.gold : C.violet, { lw: q === 3 ? 7 : 4, a: P.fin(t, ev.c7_every + q * 0.05, 0.3) * (q === 3 ? 1 : 1 - ck * 0.7) });
    P.wave(ctx, 200, 400, 760, 60 * P.oc((t - ev.c7_rhythm) / 0.6), 4, t * 3, C.gold, { lw: 10 });
    P.chip(ctx, 'THE HIDDEN RHYTHM', 580, 620, t, ev.c7_rhythm, { size: 34, color: C.gold, fg: C.ink });
    P.plinth(ctx, 1420, 930, 36, 18, 5);
    const [m1, m2] = P.col(ctx, 1560, 930, 36, 2.6, 13, C.mint, { k: P.oc((t - ev.c7_mill) / 0.8), glow: 0.3 }); const [d1, d2] = P.col(ctx, 1260, 930, 36, 2.6, 1.5, C.sky, { k: P.oc((t - ev.c7_thou) / 0.5) });
    P.chip(ctx, 'NEEDED: < 1,000,000', m1, m2 - 50, t, ev.c7_mill, { size: 32, color: C.mint, fg: C.ink }); P.chip(ctx, 'TODAY: ~1,000', d1 - 60, d2 - 50, t, ev.c7_thou, { size: 32, color: C.sky, fg: C.ink });
    P.note(ctx, 'schematic', 1420, 1040, P.fin(t, ev.c7_mill, 0.3));
  }, { in: { type: 'fade', dur: 0.4 } });

  // S4 — the future arrives early · stolen today, read tomorrow · the race: change every lock on Earth before it's built
  P.shot(ev.c7_s4, (ctx, t) => {
    P.bgIso(ctx, t, { scheme: 'night' });
    const city = P.eio((t - ev.c7_race + 0.3) / 0.7);
    ctx.save(); ctx.globalAlpha *= 1 - city;
    P.coin(ctx, 420, 520, 130, t, { k: P.fin(t, ev.c7_s4, 0.4), spin: t > ev.c7_shake && t < ev.c7_shake + 0.8 ? Math.sin(t * 30) * 0.5 : Math.sin(t) * 0.3 });
    P.slab(ctx, 'THE FUTURE ARRIVES EARLY', 1200, 260, t, ev.c7_future, { size: 56, color: C.violet });
    P.doc(ctx, 1000, 640, 0.6, t, { k: P.fin(t, ev.c7_stolen - 0.1, 0.35), title: 'STOLEN', strip: C.red, rot: -0.05 }); P.chip(ctx, 'TODAY', 1000, 840, t, ev.c7_stolen, { size: 30, color: C.wht, fg: C.ink });
    P.arrow(ctx, 1110, 640, 1330, 640, { color: C.gold, lw: 10, k: P.oc((t - ev.c7_tomorrow + 0.3) / 0.4) });
    P.doc(ctx, 1460, 640, 0.6, t, { k: P.fin(t, ev.c7_tomorrow, 0.35), title: 'READ', strip: C.violet, rot: 0.05 }); P.chip(ctx, 'TOMORROW', 1460, 840, t, ev.c7_tomorrow, { size: 30, color: C.violet, fg: C.wht });
    ctx.restore();
    if (city > 0) { ctx.save(); ctx.globalAlpha *= city;
      const V = P.V(900, 360, 30); P.island(ctx, V, -11, -11, 22, 22, '#1A2660');
      for (let q = 0; q < 49; q++) { const i = -10 + (q % 7) * 3, j = -10 + Math.floor(q / 7) * 3; const h = 0.8 + U.hash(q, 5) * 3; P.box(ctx, V, i, j, 0, 2, 2, h, ['#2A3C84', '#34478F', '#22306E'][q % 3], { shadow: 0.2 });
        const [lx, ly] = P.pj(V, i + 1, j + 1, h); const sw = ev.c7_every2 + ((i + j + 20) / 40) * 1.4; const u = clamp((t - sw) / 0.3);
        P.lock(ctx, lx, ly - 24, 0.16, t, { color: u > 0.5 ? C.teal : C.gold, k: 1 }); if (u > 0 && u < 1) P.ring(ctx, lx, ly - 24, t, sw, { r: 34, color: C.teal, dur: 0.5, lw: 4 }); }
      // the machine, still being built (scaffold) in the distance
      P.ghostQC(ctx, 1640, 330, 0.5, t, 1); ctx.strokeStyle = 'rgba(143,123,234,0.5)'; ctx.lineWidth = 3; for (let q = 0; q < 6; q++) { ctx.beginPath(); ctx.moveTo(1520 + q * 48, 640); ctx.lineTo(1520 + q * 48, 160); ctx.stroke(); }
      ctx.restore();
      P.slab(ctx, 'CHANGE EVERY LOCK', 760, 140, t, ev.c7_change, { size: 58, color: C.teal, fg: C.ink }); P.slab(ctx, "…BEFORE IT'S BUILT", 1340, 960, t, ev.c7_built, { size: 58, color: C.violet }); }
  }, { in: { type: 'push', dir: 'up', dur: 0.5 } });

  // S5 — END CARD
  P.shot(ev.c7_s5, (ctx, t) => {
    P.bgIso(ctx, t, { scheme: 'deep' });
    const bk = P.pop(t, ev.sync_logo, 0.5); if (bk > 0) { P.brandPlanet(ctx, 640, 230, 52 * bk, t, 1); P.big(ctx, 'WHYVERSE', 1010, 262, { size: 100, a: clamp(bk) }); }
    const lk = P.pop(t, ev.c7_like, 0.4); if (lk > 0) P.at(ctx, 620, 470, lk, -0.03, () => { P.blockRect(ctx, -170, -60, 340, 120, C.wht, 14, 18); P.T(ctx, '♥  LIKE', 0, 18, { size: 50, color: C.ink }); });
    const sk = P.pop(t, ev.c7_sub, 0.4); if (sk > 0) P.at(ctx, 1160, 470, sk, 0.03, () => { const done = t > ev.c7_sub + 0.6; P.blockRect(ctx, -250, -60, 500, 120, done ? C.steel : C.acc, 14, 18); P.T(ctx, done ? 'SUBSCRIBED ✓' : 'SUBSCRIBE', 0, 18, { size: 50, color: C.wht }); });
    P.chip(ctx, 'Instagram  @whyverse___', 640, 650, t, ev.c7_ig, { size: 40, color: C.pink, fg: C.ink }); P.chip(ctx, 'TikTok  @Whyverse', 1220, 650, t, ev.c7_tt, { size: 40, color: C.sky, fg: C.ink });
    const ek = P.fin(t, ev.c7_send, 0.5); if (ek > 0) { ctx.save(); ctx.globalAlpha *= ek; P.rect(ctx, 250, 790, 70, 48, 6, C.wht); ctx.strokeStyle = C.ink; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(256, 796); ctx.lineTo(285, 818); ctx.lineTo(314, 796); ctx.stroke();
      P.big(ctx, 'Send this to the friend who uses the same password everywhere', 345, 828, { size: 36, align: 'left', weight: 700, color: C.wht }); ctx.restore(); }
    Ch.kip(ctx, { x: 1720, y: 1050, s: 0.85, t, gesture: t > ev.c7_send ? 'wave' : 'cheer', mouth: P.talk(t), k: P.fin(t, ev.c7_s5 + 0.3, 0.4), dir: -1, eyes: 'happy' });
  }, { in: { type: 'iris', dur: 0.8 } });
})();
