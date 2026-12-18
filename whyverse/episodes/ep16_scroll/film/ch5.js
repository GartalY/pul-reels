// Chapter 5 — Fined for a design. Big fines usually punish lying, cheating, hiding; this one is about the shape of an app ·
// Digital Services Act: the biggest platforms must assess how their design could harm users, then mitigate (Art. 34/35) ·
// TikTok ~189 million EU users; the Commission: 15% of minors on it spend 4+ h a day; 29% of 13–17s spend far more time than intended,
// often at night · €1.91 bn, the largest DSA fine; earlier DSA fines X €120 m, Temu €200 m, AliExpress €550 m = €870 m → more than double ·
// plan due end of May 2027: screen-time breaks, night limits for minors, changes to features like infinite scroll · TikTok strongly disagrees,
// says it acted in good faith, will challenge it in the EU courts → could take years · you don't need a court to put the ending back.
(function () {
  const { U, G, P, SCORE: S, Data } = globalThis; const { clamp, lerp, ease } = U; const { ev } = S; const C = P.C;
  const W = G.W, H = G.H;
  P.cardShot('c5', 5, 'Fined for a design', (ctx, t) => { const t0 = S.CH.c5.t0; P.stamp(ctx, 'FINED', 1780, 980, t, t0 + 0.7, { size: 70 }); });

  // S1 — the Digital Services Act: check how the design could harm users → then fix it
  P.shot(ev.c5_s1, (ctx, t) => {
    P.bg(ctx, t, { color: C.paper, stars: 8, seed: 51, dots: true });
    const dk = P.pop(t, ev.c5_dsa - 0.2, 0.5); if (dk > 0) P.at(ctx, 470, 540, dk, -0.03, () => { P.panel(ctx, -250, -330, 500, 660, { fill: C.white, r: 14 });
      P.fill(ctx, P.rrect(-250, -330, 500, 110, 14), '#2C4FA3'); P.euFlag(ctx, -170, -275, 30, t); P.T(ctx, 'DIGITAL', 40, -285, { size: 40, color: C.white }); P.T(ctx, 'SERVICES ACT', 40, -240, { size: 34, color: C.mustard2 });
      for (let i = 0; i < 12; i++) P.line(ctx, -200, -170 + i * 36, i % 4 === 3 ? 60 : 200, -170 + i * 36, C.ink, 4, 0.25);
      P.T(ctx, 'EU LAW · BIGGEST PLATFORMS', 0, 300, { size: 24, color: C.ink2 }); });
    P.chip(ctx, "EUROPE'S BIGGEST PLATFORMS", 470, 140, t, ev.c5_big, { size: 32, color: C.mustard2 });
    // step 1: check (magnifier over a phone, a little alarm)
    const s1 = P.pop(t, ev.c5_check, 0.45); if (s1 > 0) P.at(ctx, 1100, 440, s1, 0, () => { P.phone(ctx, 0, 0, 0.5, t, { seed: 70, scroll: t * 120 });
      const mx = Math.sin(t * 1.6) * 40, my = Math.cos(t * 1.3) * 60; P.circ(ctx, mx, my, 70, C.white, 0.25); P.ringL(ctx, mx, my, 70, C.ink, 9); P.line(ctx, mx + 50, my + 50, mx + 110, my + 110, C.ink, 14); });
    P.chip(ctx, '1  CHECK: COULD THE DESIGN HARM USERS?', 1350, 780, t, ev.c5_check, { size: 32, color: C.white });
    const hk = P.pop(t, ev.c5_harm, 0.3); if (hk > 0) P.atom(ctx, 1260, 260, 40 * hk, C.tomato, 1, t);
    // step 2: fix it
    const s2 = P.pop(t, ev.c5_fix, 0.45); if (s2 > 0) P.at(ctx, 1560, 440, s2, 0, () => { P.shape(ctx, P.circle(0, 0, 120), C.olive, { lw: 5 }); P.trace(ctx, [[-50, 0], [-12, 40], [56, -44]], P.oc((t - ev.c5_fix) / 0.4), C.white, 18); });
    P.chip(ctx, '2  FIX IT', 1350, 900, t, ev.c5_fix, { size: 32, color: C.olive, fg: C.white });
    P.source(ctx, 'EU Digital Services Act, Art. 34–35', t, ev.c5_fix + 0.3);
  }, { in: { type: 'fade', dur: 0.4 } });

  // S2 — ~189 million EU users · Commission: 15% of minors on the app spend 4+ hours a day · 29% of 13–17s: far more than intended, often at night
  P.shot(ev.c5_s2, (ctx, t) => {
    P.bg(ctx, t, { color: C.teal, stars: 12, seed: 52 });
    P.counter(ctx, { x: 420, y: 260, t, t0: ev.c5_cnt0, t1: ev.c5_189, to: 189, suffix: ' MILLION', size: 100, sub: 'TikTok users in the EU', under: C.mustard2 });
    // people grid
    for (let i = 0; i < 40; i++) { const k = P.fin(t, ev.c5_cnt0 + i * 0.03, 0.2); if (k <= 0) continue; P.person(ctx, 150 + (i % 10) * 56, 660 + Math.floor(i / 10) * 100, 92, { col: [C.mustard2, C.tomato, C.paper, C.sky][i % 4], hair: ['short', 'bob', 'long', 'bun'][i % 4], a: k, legs: false }); }
    // donut 15%
    const dk = P.pop(t, ev.c5_15 - 0.2, 0.45); if (dk > 0) P.at(ctx, 1080, 420, dk, 0, () => { P.shape(ctx, P.circle(0, 0, 150), C.white, { lw: 5 });
      const f = 0.15 * P.oc((t - ev.c5_15) / 0.7); P.fill(ctx, (c) => { c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, 140, -Math.PI / 2, -Math.PI / 2 + 6.283 * f); c.closePath(); }, C.tomato);
      P.circ(ctx, 0, 0, 70, C.white); P.T(ctx, Math.round(f * 100) + '%', 0, 20, { size: 54 }); });
    P.chip(ctx, 'OF MINORS ON THE APP', 1080, 640, t, ev.c5_15 + 0.2, { size: 28, color: C.white });
    P.plaque(ctx, '4+ HOURS A DAY', 1080, 750, t, ev.c5_4h, { size: 44, color: C.tomato });
    // 29% teens + the moon
    const tk = P.pop(t, ev.c5_29 - 0.2, 0.45); if (tk > 0) P.at(ctx, 1560, 420, tk, 0, () => { P.shape(ctx, P.circle(0, 0, 150), C.night, { lw: 5 });
      P.fill(ctx, P.circle(40, -40, 46), C.paper); P.fill(ctx, P.circle(62, -54, 40), C.night); P.TT(ctx, Math.round(29 * P.oc((t - ev.c5_29) / 0.7)) + '%', -10, 60, { size: 70, col: C.tomato, ink: C.paper }); });
    P.chip(ctx, 'OF TEENS 13–17', 1560, 640, t, ev.c5_teens, { size: 28, color: C.white });
    P.chip(ctx, 'FAR MORE TIME THAN INTENDED', 1560, 730, t, ev.c5_intended, { size: 28, color: C.mustard2 });
    P.chip(ctx, 'OFTEN LATE AT NIGHT', 1560, 820, t, ev.c5_night, { size: 28, color: C.paper });
    P.source(ctx, 'European Commission decision, 17 Dec 2026 (via Euronews, PPC Land)', t, ev.c5_15 + 0.3);
  }, { in: { type: 'push', dir: 'left', dur: 0.5 } });

  // S3 — the fine: €1.91 bn, the biggest ever under this law · more than double all earlier DSA fines put together (€870 m)
  P.shot(ev.c5_s3, (ctx, t) => {
    P.bg(ctx, t, { color: C.paper, stars: 8, seed: 53 });
    P.counter(ctx, { x: 480, y: 260, t, t0: ev.c5_cnt1, t1: ev.c5_bn, to: 1.91, decimals: 2, prefix: '€', suffix: ' BILLION', size: 110, sub: 'TikTok, 17 Dec 2026', under: C.tomato });
    P.plaque(ctx, 'BIGGEST EVER UNDER THE DSA', 480, 470, t, ev.c5_biggest, { size: 42, color: C.mustard2, fg: C.ink });
    // bars (millions of euros): earlier fines stacked vs TikTok
    const X0 = 1020, Y0 = 900, sc = 0.33; const ek = P.oc((t - ev.c5_earlier + 0.3) / 0.8);
    P.line(ctx, X0 - 40, Y0, X0 + 760, Y0, C.ink, 5);
    const parts = [['X', 120, C.ink2, 'Dec 2025'], ['TEMU', 200, C.orange, 'May 2026'], ['ALIEXPRESS', 550, C.tomato2, 'Jul 2026']]; let acc = 0;
    parts.forEach(([n, v, col, d], i) => { const h = v * sc * ek; P.shape(ctx, P.rrect(X0, Y0 - (acc + v) * sc * ek, 240, h, 6), col, { lw: 3.5, off: [5, 4] }); if (ek > 0.9) P.T(ctx, n + ' · €' + v + 'M', X0 + 120, Y0 - (acc + v / 2) * sc + 12, { size: 22, color: C.white }); acc += v; });
    if (ek > 0.9) P.T(ctx, 'ALL EARLIER DSA FINES: €870M', X0 + 120, Y0 + 50, { size: 24 });
    const tk = P.oc((t - ev.c5_double + 0.2) / 0.9); if (tk > 0) { P.shape(ctx, P.rrect(X0 + 430, Y0 - 1910 * sc * tk, 260, 1910 * sc * tk, 8), C.teal, { lw: 4, off: [6, 4] }); P.T(ctx, 'TIKTOK', X0 + 560, Y0 + 50, { size: 28 }); P.T(ctx, '€1,910M', X0 + 560, Y0 - 1910 * sc * tk + 50, { size: 40, color: C.white }); }
    P.chip(ctx, 'MORE THAN DOUBLE', 1580, 300, t, ev.c5_together, { size: 36, color: C.mustard2 });
    P.goldie(ctx, { x: 240, y: 1060, s: 0.5, t, mood: t > ev.c5_double ? 'surprise' : 'happy', gesture: t > ev.c5_together ? 'point' : 'idle', pointAng: -0.15, mouth: P.talk(t), k: P.fin(t, ev.c5_s3 + 0.5, 0.4), look: [1, -0.3] });
    P.source(ctx, 'European Commission; PPC Land (DSA fine history)', t, ev.c5_together + 0.3);
  }, { in: { type: 'push', dir: 'left', dur: 0.5 } });

  // S4 — by end of May 2027 TikTok must present a plan: screen-time breaks · night limits for minors · changes to features like infinite scroll
  P.shot(ev.c5_s4, (ctx, t) => {
    P.bg(ctx, t, { color: C.mustard2, stars: 10, seed: 54 });
    const ck = P.pop(t, ev.c5_may - 0.2, 0.45); if (ck > 0) P.at(ctx, 420, 520, ck, -0.04, () => { P.panel(ctx, -230, -260, 460, 520, { fill: C.white, r: 18 }); P.fill(ctx, P.rrect(-230, -260, 460, 120, 18), C.tomato);
      P.T(ctx, 'MAY 2027', 0, -180, { size: 60, color: C.white }); for (let i = 0; i < 35; i++) { const x = -190 + (i % 7) * 63, y = -90 + Math.floor(i / 7) * 66; P.T(ctx, String(i + 1 <= 31 ? i + 1 : ''), x + 20, y + 30, { size: 26, weight: 700, color: i === 30 ? C.white : C.ink2 }); if (i === 30) { P.ringL(ctx, x + 20, y + 20, 30, C.tomato, 6); } }
      if (t > ev.c5_may) { P.circ(ctx, -190 + 2 * 63 + 20, -90 + 4 * 66 + 20, 30, C.tomato, 0.9); P.T(ctx, '31', -190 + 2 * 63 + 20, -90 + 4 * 66 + 30, { size: 26, color: C.white }); } });
    P.chip(ctx, 'PLAN DUE: END OF MAY 2027', 420, 870, t, ev.c5_may + 0.2, { size: 30, color: C.white });
    const items = [['Real screen-time breaks', ev.c5_breaks], ['Night limits for minors', ev.c5_limits], ['Changes to infinite scroll', ev.c5_inf]];
    const pk = P.pop(t, ev.c5_plan - 0.2, 0.45); if (pk > 0) P.at(ctx, 1240, 540, pk, 0.02, () => { P.panel(ctx, -480, -300, 960, 600, { fill: C.white, r: 22 }); P.T(ctx, 'THE PLAN', 0, -210, { size: 60 });
      items.forEach(([s, t0], i) => { const y = -90 + i * 140; P.shape(ctx, P.rrect(-400, y - 40, 70, 70, 14), C.paper, { lw: 4, off: [4, 3] }); const q = P.oc((t - t0) / 0.3); if (q > 0) P.trace(ctx, [[-386, y], [-370, y + 18], [-340, y - 24]], q, C.olive, 10);
        P.T(ctx, s, -300, y + 12, { size: 50, align: 'left', alpha: 0.35 + 0.65 * P.fin(t, t0 - 0.1, 0.3) }); }); });
  }, { in: { type: 'wipe', dir: 'up', dur: 0.5 } });

  // S5 — TikTok strongly disagrees · good faith · will challenge it in the EU courts · the final word could take years
  P.shot(ev.c5_s5, (ctx, t) => {
    P.bg(ctx, t, { color: C.paper, stars: 8, seed: 55 });
    const sk = P.pop(t, ev.c5_s5 + 0.3, 0.45); if (sk > 0) P.at(ctx, 520, 360, sk, -0.03, () => { P.shape(ctx, (c) => { c.beginPath(); c.roundRect(-330, -140, 660, 240, 40); c.moveTo(-180, 98); c.lineTo(-230, 180); c.lineTo(-110, 98); }, C.white, { lw: 5 });
      P.T(ctx, 'TIKTOK:', 0, -60, { size: 36, color: C.ink2 }); P.T(ctx, '"WE STRONGLY DISAGREE"', 0, 10, { size: 46, color: C.tomato2 }); P.T(ctx, 'acted in good faith · will appeal', 0, 64, { size: 30, weight: 500, alpha: P.fin(t, ev.c5_faith, 0.3) }); });
    // the courthouse (MCM columns)
    const ck = P.pop(t, ev.c5_court - 0.3, 0.5); if (ck > 0) P.at(ctx, 1380, 600, ck, 0, () => { P.shape(ctx, P.path([[-300, -180], [0, -320], [300, -180]]), C.sky, { lw: 5 });
      P.shape(ctx, P.rrect(-300, -180, 600, 40, 6), C.paper2, { lw: 4 }); for (let i = 0; i < 5; i++) P.shape(ctx, P.rrect(-260 + i * 120, -130, 60, 300, 10), C.white, { lw: 4 }); P.shape(ctx, P.rrect(-330, 170, 660, 50, 8), C.paper2, { lw: 4 }); P.T(ctx, 'EU COURTS', 0, -210, { size: 34 }); });
    // years flutter past
    const yk = P.fin(t, ev.c5_years - 0.1, 0.3); if (yk > 0) { for (let i = 0; i < 4; i++) { const q = clamp((t - ev.c5_years - i * 0.35) / 1.2); if (q <= 0) continue; P.at(ctx, lerp(300, 900, q), 860 - Math.sin(q * 3.14) * 80, 1, q * 2 - 1, () => { P.panel(ctx, -80, -70, 160, 140, { fill: C.white, r: 10 }); P.T(ctx, String(2027 + i), 0, 18, { size: 40, color: C.tomato2 }); }); } }
    P.plaque(ctx, 'COULD TAKE YEARS', 520, 990, t, ev.c5_years + 0.4, { size: 46, color: C.ink, fg: C.paper });
  }, { in: { type: 'push', dir: 'left', dur: 0.5 } });

  // S6 — but you don't have to wait for a court to put the ending back
  P.shot(ev.c5_s6, (ctx, t) => {
    P.bg(ctx, t, { color: C.olive, stars: 14, seed: 56 });
    P.goldie(ctx, { x: 620, y: 1050, s: 1.05, t, mood: 'happy', gesture: t > ev.c5_end - 0.3 ? 'present' : 'wave', mouth: P.talk(t), k: P.fin(t, ev.c5_s6 + 0.1, 0.4), look: [1, -0.4] });
    P.book(ctx, 1340, 520, 0.95, t, { last: true, k: P.pop(t, ev.c5_end - 0.2, 0.5) });
    P.plaque(ctx, "NO NEED TO WAIT", 1340, 190, t, ev.c5_wait, { size: 60, color: C.white, fg: C.ink });
    P.chip(ctx, 'PUT THE ENDING BACK', 1340, 860, t, ev.c5_end + 0.2, { size: 40, color: C.mustard2 });
  }, { in: { type: 'fade', dur: 0.4 } });
})();
