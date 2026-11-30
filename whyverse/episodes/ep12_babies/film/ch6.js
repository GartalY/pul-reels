// Chapter 6 — A world of grandparents: Japan 29.6 % aged 65+ (Sep 2026), almost 1 in 3 · Japanese citizens −912,000 in one year (to Apr
// 2026) — like a whole city vanishing · fewer workers pay for more pensions, doctors, care; robots, later retirement, more immigration —
// every option a hard choice · the other side: more time, money, schooling per child; experts still argue how hard and how fast
(function () {
  const { U, G, Ch, P, Data, SCORE: S } = globalThis; const { clamp, lerp, ease } = U; const { ev, L } = S; const C = P.C;
  const W = G.W, H = G.H;

  P.cardShot('c6', 6, 'A world of grandparents', (ctx, t) => { const t0 = S.CH.c6.t0; P.doll(ctx, 1560, 1020, 0.9, t, { kind: 'elder', seed: 3, k: P.fin(t, t0 + 0.4, 0.3) }); P.doll(ctx, 1680, 1020, 0.9, t, { kind: 'elder', seed: 8, k: P.fin(t, t0 + 0.55, 0.3) }); P.doll(ctx, 1790, 1020, 0.8, t, { kind: 'child', seed: 5, k: P.fin(t, t0 + 0.7, 0.3) }); });

  // S1 — Japan: 29.6 % aged 65+
  P.shot(ev.c6_s1, (ctx, t) => {
    P.bgCut(ctx, t, { scheme: 'warm' });
    P.flagJP(ctx, 150, 420, 0.7, t, { k: P.fin(t, ev.c6_jp - 0.2, 0.4) });
    for (let i = 0; i < 100; i++) { const r = Math.floor(i / 20), c = i % 20; const old = (i * 37) % 100 < 30 && t > ev.c6_65 + (i % 20) * 0.03;
      P.doll(ctx, 560 + c * 62, 280 + r * 140, 0.42, t, { kind: old ? 'elder' : (i % 7 === 0 ? 'child' : i % 2 ? 'woman' : 'adult'), seed: i + 400, k: P.fin(t, ev.c6_s1 + 0.2 + i * 0.006, 0.25), depth: 0.3 }); }
    P.pcount(ctx, { x: 270, y: 730, from: 0, to: 29.6, t, t0: ev.c6_296 - 0.4, t1: ev.c6_296 + 0.3, size: 92, decimals: 1, suffix: ' %', color: C.acc, sub: 'AGED 65 OR OLDER', subSize: 24 });
    P.slab(ctx, 'ALMOST 1 IN 3', 1180, 150, t, ev.c6_1in3, { size: 62, color: C.ink });
    P.source(ctx, 'Statistics Bureau of Japan, Sep 2026', t, ev.c6_296);
  }, { in: { type: 'wipe', dir: 'up', dur: 0.5, color: C.acc } });

  // S2 — −912,000 Japanese citizens in one year: a city vanishing
  P.shot(ev.c6_s2, (ctx, t) => {
    P.bgCut(ctx, t, { scheme: 'night' });
    for (let i = 0; i < 9; i++) { const tv = ev.c6_city + i * 0.12; const gone = P.fin(t, tv, 0.5); if (gone >= 1) continue;
      ctx.save(); ctx.globalAlpha *= 1 - gone; ctx.translate(0, gone * 60); P.block(ctx, 120 + i * 190, 1000, 170, 300 + U.hash(i, 9) * 380, { color: [C.sky2, C.mus, C.pink2, C.teal, C.plum, C.grey][i % 6], seed: i + 3, k: P.fin(t, ev.c6_s2 + i * 0.05, 0.4) }); ctx.restore();
      if (t > tv && t < tv + 0.6) for (let j = 0; j < 5; j++) P.cEll(ctx, 205 + i * 190 + (j - 2) * 30, 700 - (t - tv) * 300 - j * 20, 12, 9, 'rgba(255,252,244,' + (0.6 - (t - tv)) + ')', { depth: 0, rim: false, seed: j }); }
    P.pcount(ctx, { x: 960, y: 300, from: 0, to: 912000, t, t0: ev.c6_900 - 0.5, t1: ev.c6_900 + 0.4, size: 110, prefix: '−', color: C.acc, sub: 'JAPANESE CITIZENS IN ONE YEAR', subSize: 28 });
    P.slab(ctx, 'A WHOLE CITY, EVERY YEAR', 960, 560, t, ev.c6_city + 0.2, { size: 58, color: C.mus, fg: C.ink });
    P.source(ctx, 'Statistics Bureau of Japan (year to 1 Apr 2026)', t, ev.c6_900);
  }, { in: { type: 'push', dir: 'left', dur: 0.5 } });

  // S3 — fewer workers, more retirees → robots, later retirement, immigration: hard choices
  P.shot(ev.c6_s3, (ctx, t) => {
    P.bgCut(ctx, t, { scheme: 'sky' });
    const tilt = 0.16 * P.eio((t - ev.c6_pens) / 0.8);
    P.seesaw(ctx, 560, 900, 820, tilt, () => { for (let i = 0; i < 2; i++) P.doll(ctx, -30 + i * 70, 0, 0.75, t, { kind: i ? 'woman' : 'adult', seed: 81 + i, k: P.fin(t, ev.c6_workers - 0.2, 0.3) }); },
      () => { for (let i = 0; i < 5; i++) P.doll(ctx, -130 + i * 62, 0, 0.7, t, { kind: 'elder', seed: 90 + i, k: P.fin(t, ev.c6_pens - 0.3 + i * 0.06, 0.3) }); }, { k: P.fin(t, ev.c6_s3, 0.4) });
    P.ptag(ctx, 'WORKERS', 280, 520, t, ev.c6_workers, { size: 34, color: C.teal, fg: C.wht });
    P.ptag(ctx, 'PENSIONS', 780, 360, t, ev.c6_pens, { size: 32, rot: 0.05 }); P.ptag(ctx, 'DOCTORS', 900, 470, t, ev.c6_doc, { size: 32, color: C.pink, rot: -0.05 }); P.ptag(ctx, 'CARE', 760, 560, t, ev.c6_doc + 0.4, { size: 32, color: C.mus });
    P.robot(ctx, 1240, 700, 0.9, t, { k: P.fin(t, ev.c6_robots - 0.1, 0.35) }); P.T(ctx, 'ROBOTS', 1240, 760, { size: 30, alpha: P.fin(t, ev.c6_robots, 0.3) });
    P.calendar(ctx, 1480, 700, 0.6, 'LATER', { k: P.fin(t, ev.c6_retire - 0.1, 0.35), sub: 'RETIRE', color: C.mus }); P.T(ctx, 'RETIRE LATER', 1480, 760, { size: 30, alpha: P.fin(t, ev.c6_retire, 0.3) });
    P.plane(ctx, 1720, 560, 0.6, { k: P.fin(t, ev.c6_immig - 0.1, 0.35) }); P.T(ctx, 'IMMIGRATION', 1720, 760, { size: 30, alpha: P.fin(t, ev.c6_immig, 0.3) });
    P.slab(ctx, 'EVERY OPTION IS A HARD CHOICE', 1440, 180, t, ev.c6_hard, { size: 44, color: C.ink });
  }, { in: { type: 'fade', dur: 0.45 } });

  // S4 — the other side, and an open question
  P.shot(ev.c6_s4, (ctx, t) => {
    P.bgCut(ctx, t, { scheme: 'mus' });
    P.doll(ctx, 330, 920, 1.2, t, { kind: 'adult', seed: 33, k: P.fin(t, ev.c6_other - 0.1, 0.3) }); P.doll(ctx, 460, 920, 1.2, t, { kind: 'woman', seed: 34, k: P.fin(t, ev.c6_other, 0.3) });
    P.doll(ctx, 600, 920, 1.1, t, { kind: 'child', seed: 35, k: P.fin(t, ev.c6_other + 0.15, 0.3), hop: 0.6 });
    P.clock(ctx, 300, 420, 80, t, { k: P.fin(t, ev.c6_time - 0.1, 0.35) }); P.coins(ctx, 520, 520, 5, 0.9, { k: P.fin(t, ev.c6_money - 0.1, 0.35) }); P.book(ctx, 720, 520, 1.1, { k: P.fin(t, ev.c6_sch - 0.1, 0.35), color: C.acc });
    P.ptag(ctx, 'MORE PER CHILD', 520, 260, t, ev.c6_sch + 0.2, { size: 38, color: C.wht });
    const qk = P.fin(t, ev.c6_argue - 0.2, 0.4);
    P.at(ctx, 1360, 560, qk, 0, () => { P.cBox(ctx, -380, -240, 760, 480, C.wht, { seed: 41, depth: 1.6 }); P.T(ctx, 'HOW HARD?', 0, -60, { size: 72, color: C.acc }); P.T(ctx, 'HOW FAST?', 0, 60, { size: 72, color: C.teal, alpha: P.fin(t, ev.c6_fast - 0.1, 0.3) }); P.T(ctx, 'demographers still argue', 0, 170, { size: 32, color: C.ink2, weight: 700 }); });
    P.narr(ctx, t, 1700, 1060, 0.4, 'think', { dir: -1, k: P.fin(t, ev.c6_s4 + 0.2, 0.4) });
  }, { in: { type: 'push', dir: 'up', dur: 0.5 } });
})();
