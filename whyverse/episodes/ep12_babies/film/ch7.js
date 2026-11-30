// Payoff + end card — not because people stopped loving children: children stopped dying, cities, choices, cost · for most of history
// people HAD to; now they CHOOSE to · 8.2 bn and still short of babies: not running out — changing shape, pyramid → tower · CTA end card
(function () {
  const { U, G, Ch, P, Data, SCORE: S } = globalThis; const { clamp, lerp, ease } = U; const { ev, L } = S; const C = P.C;
  const W = G.W, H = G.H;

  // S1 — the question again
  P.shot(ev.c7_s1, (ctx, t) => {
    P.bgCut(ctx, t, { scheme: 'night' });
    for (let i = 0; i < 40; i++) P.cEll(ctx, U.hash(i, 15) * W, U.hash(i, 16) * 500, 3 + U.hash(i, 17) * 4, 3 + U.hash(i, 17) * 4, 'rgba(255,248,220,' + (0.4 + 0.4 * Math.sin(t * 2 + i)) + ')', { depth: 0, rim: false, seed: i });
    P.big(ctx, 'SO, WHY IS THE WORLD HAVING', 960, 440, { size: 78, a: P.fin(t, ev.c7_s1 + 0.2, 0.4) });
    P.slab(ctx, 'FEWER BABIES?', 960, 600, t, ev.c7_why - 0.05, { size: 110, color: C.acc });
    Ch.stork(ctx, { x: 960, y: 1040, s: 0.4, t, gesture: 'think', mouth: P.talk(t), k: P.fin(t, ev.c7_s1 + 0.4, 0.4) });
  }, { in: { type: 'wipe', dir: 'left', dur: 0.6, color: C.ink } });

  // S2 — the answer in four pictures
  P.shot(ev.c7_s2, (ctx, t) => {
    P.bgCut(ctx, t, { scheme: 'warm' });
    const hk = P.pop(t, ev.c7_love - 0.1, 0.4); P.at(ctx, 960, 220, hk, 0, () => { P.heart(ctx, -520, 30, 0.9, { k: 1 }); P.T(ctx, 'NOT BECAUSE WE STOPPED LOVING CHILDREN', 60, 50, { size: 40, color: C.ink }); });
    const panels = [[ev.c7_dying, 'CHILDREN SURVIVE', C.teal, (x, y) => { P.doll(ctx, x - 50, y + 60, 0.9, t, { kind: 'child', seed: 3 }); P.doll(ctx, x + 50, y + 60, 0.9, t, { kind: 'child', seed: 4 }); }],
      [ev.c7_cities, 'CITY LIFE', C.sky2, (x, y) => { P.block(ctx, x - 110, y + 70, 100, 230, { color: C.sky2, seed: 2 }); P.block(ctx, x + 10, y + 70, 110, 290, { color: C.mus, seed: 3 }); }],
      [ev.c7_choices, 'CHOICES', C.mus, (x, y) => P.doll(ctx, x, y + 70, 1.0, t, { kind: 'grad', seed: 2 })],
      [ev.c7_exp, 'COST', C.acc, (x, y) => P.ptag(ctx, '$$$', x, y - 40, t, ev.c7_exp, { size: 64, color: C.wht })]];
    panels.forEach(([t0, lab, col, f], i) => { const k = P.pop(t, t0 - 0.1, 0.4); if (k <= 0.01) return; const x = 300 + i * 440, y = 620;
      P.at(ctx, x, y, k, (i % 2 ? 0.03 : -0.03), () => { P.cBox(ctx, -190, -240, 380, 480, C.wht, { seed: 50 + i, depth: 1.6 }); ctx.save(); ctx.beginPath(); ctx.rect(-180, -230, 360, 360); ctx.clip(); P.cBox(ctx, -180, -230, 360, 360, P.lt(col, 0.55), { seed: 60 + i, depth: 0, rim: false }); f(0, 0); ctx.restore();
        P.T(ctx, lab, 0, 190, { size: 38, color: col === C.mus ? C.mus2 : col }); }); });
  }, { in: { type: 'fade', dur: 0.45 } });

  // S3 — had to → choose to
  P.shot(ev.c7_s3, (ctx, t) => {
    P.bgCut(ctx, t, { scheme: 'pink' });
    P.slab(ctx, 'HAD TO', 560, 300, t, ev.c7_had, { size: 100, color: C.grey, fg: C.ink }); P.cross2(ctx, 560, 300, 1.0, P.oc((t - ev.c7_choose + 0.2) / 0.4), { color: C.ink });
    P.big(ctx, 'for most of history…', 560, 440, { size: 40, a: P.fin(t, ev.c7_s3 + 0.3, 0.4), weight: 700 });
    P.slab(ctx, 'CHOOSE TO', 1360, 300, t, ev.c7_choose, { size: 100, color: C.acc, rot: 0.03 });
    P.ptag(ctx, 'FOR THE FIRST TIME', 1360, 450, t, ev.c7_first, { size: 34, color: C.mus });
    // big family vs small family
    const bk = P.fin(t, ev.c7_bigsmall - 0.2, 0.3); for (let i = 0; i < 6; i++) P.doll(ctx, 300 + i * 80, 960, i < 2 ? 0.95 : 0.7, t, { kind: i === 0 ? 'adult' : i === 1 ? 'woman' : 'child', seed: 160 + i, k: P.fin(t, ev.c7_bigsmall - 0.2 + i * 0.05, 0.3) });
    for (let i = 0; i < 3; i++) P.doll(ctx, 1300 + i * 100, 960, i < 2 ? 0.95 : 0.7, t, { kind: i === 0 ? 'adult' : i === 1 ? 'woman' : 'child', seed: 170 + i, k: P.fin(t, ev.c7_small - 0.2 + i * 0.05, 0.3) });
    P.T(ctx, 'BIG', 520, 640, { size: 46, alpha: bk }); P.T(ctx, 'OR SMALL', 1400, 640, { size: 46, alpha: P.fin(t, ev.c7_small, 0.3) });
    Ch.stork(ctx, { x: 960, y: 1060, s: 0.45, t, gesture: 'idle', bundle: true, mouth: P.talk(t), k: P.fin(t, ev.c7_s3 + 0.3, 0.4) });
  }, { in: { type: 'push', dir: 'left', dur: 0.5 } });

  // S4 — pyramid → tower
  P.shot(ev.c7_s4, (ctx, t) => {
    P.bgCut(ctx, t, { scheme: 'sky' });
    P.pcount(ctx, { x: 360, y: 300, from: 0, to: 8.2, t, t0: ev.c7_82 - 0.4, t1: ev.c7_82 + 0.3, size: 96, decimals: 1, suffix: ' BILLION', color: C.teal, sub: 'PEOPLE', subSize: 26 });
    const m = P.eio((t - ev.c7_tower + 0.3) / 1.4); const n = 10;
    for (let i = 0; i < n; i++) { const pw = lerp(560, 120, i / (n - 1)), tw = i < n - 1 ? lerp(360, 300, i / (n - 1)) : 200; const w = lerp(pw, tw, m) * P.oc((t - ev.c7_s4 - 0.3 - i * 0.06) / 0.4);
      const y = 960 - i * 66; const col = i > 6 ? C.grey : i > 3 ? C.teal : C.mus; if (w > 2) P.cBox(ctx, 1200 - w / 2, y - 56, w, 56, col, { seed: 70 + i, depth: 1 }); }
    P.T(ctx, 'OLD', 1560, 960 - 9 * 66 - 10, { size: 28, color: C.ink2, alpha: P.fin(t, ev.c7_s4 + 0.6, 0.3) }); P.T(ctx, 'YOUNG', 1560, 950, { size: 28, color: C.ink2, alpha: P.fin(t, ev.c7_s4 + 0.6, 0.3) });
    P.ptag(ctx, 'PYRAMID', 1200, 220, t, ev.c7_s4 + 0.6, { size: 40, t1: ev.c7_tower }); P.ptag(ctx, 'TOWER', 1200, 220, t, ev.c7_tower, { size: 48, color: C.acc, fg: C.wht });
    P.slab(ctx, 'NOT RUNNING OUT', 420, 620, t, ev.c7_notrun, { size: 58, color: C.ink }); P.slab(ctx, 'CHANGING SHAPE', 420, 760, t, ev.c7_shape, { size: 58, color: C.acc, rot: 0.03 });
    P.T(ctx, 'schematic', 1560, 1010, { size: 24, color: C.ink2, weight: 700, alpha: P.fin(t, ev.c7_pyr, 0.3) });
  }, { in: { type: 'fade', dur: 0.4 } });

  // S5 — END CARD
  P.shot(ev.c7_s5, (ctx, t) => {
    P.bgCut(ctx, t, { scheme: 'night' });
    const bk = P.pop(t, ev.sync_logo, 0.5); if (bk > 0) { P.brandPlanet(ctx, 640, 230, 52 * bk, t, 1); P.big(ctx, 'WHYVERSE', 1010, 260, { size: 100, a: clamp(bk) }); }
    const lk = P.pop(t, ev.c7_like, 0.4); if (lk > 0) P.at(ctx, 620, 470, lk, -0.03, () => { P.cBox(ctx, -170, -60, 340, 120, C.wht, { seed: 3, depth: 1.6 }); P.T(ctx, '♥  LIKE', 0, 18, { size: 50, color: C.ink }); });
    const sk = P.pop(t, ev.c7_sub, 0.4); if (sk > 0) P.at(ctx, 1160, 470, sk, 0.03, () => { const done = t > ev.c7_sub + 0.6; P.cBox(ctx, -250, -60, 500, 120, done ? C.grey : C.acc, { seed: 4, depth: 1.6 }); P.T(ctx, done ? 'SUBSCRIBED ✓' : 'SUBSCRIBE', 0, 18, { size: 50, color: C.wht }); });
    P.ptag(ctx, 'Instagram  @whyverse___', 640, 650, t, ev.c7_ig, { size: 40, color: C.pink, fg: C.ink }); P.ptag(ctx, 'TikTok  @Whyverse', 1220, 650, t, ev.c7_tt, { size: 40, color: C.sky, fg: C.ink });
    const ek = P.fin(t, ev.c7_send, 0.5); if (ek > 0) { ctx.save(); ctx.globalAlpha *= ek; P.cBox(ctx, 250, 790, 70, 48, C.wht, { seed: 9, depth: 0.8 }); ctx.strokeStyle = C.ink; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(256, 796); ctx.lineTo(285, 818); ctx.lineTo(314, 796); ctx.stroke();
      P.big(ctx, 'Send this to the friend who keeps hearing “so, when are you having kids?”', 345, 828, { size: 34, align: 'left', weight: 700, color: C.wht }); ctx.restore(); }
    Ch.stork(ctx, { x: 1790, y: 1050, s: 0.5, t, gesture: t > ev.c7_send ? 'wave' : 'cheer', bundle: false, mouth: P.talk(t), k: P.fin(t, ev.c7_s5 + 0.3, 0.4), dir: -1, eyes: 'happy' });
    P.baby(ctx, 1620, 1010, 0.7, t, { seed: 2, k: P.fin(t, ev.c7_s5 + 0.6, 0.4) });
  }, { in: { type: 'iris', dur: 0.8 } });
})();
