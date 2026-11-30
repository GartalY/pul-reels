// Chapter 2 — The children who lived: ≈ 43 % of children died before 5 around 1800 → ≈ 4 % today · no need for six to be sure two
// survive; fewer deaths came first, fewer births followed · cities: 1 in 5 (1950) → nearly half today; farm hands vs a city flat
// (bedroom, school fees, years of care) · girls' schooling + reliable contraception → later, fewer · MYTH: "people don't want kids"
(function () {
  const { U, G, Ch, P, Data, SCORE: S } = globalThis; const { clamp, lerp, ease } = U; const { ev, L } = S; const C = P.C;
  const W = G.W, H = G.H;

  P.cardShot('c2', 2, 'The children who lived', (ctx, t) => { const t0 = S.CH.c2.t0; P.heart(ctx, 1660, 960, 1.2, { k: P.fin(t, t0 + 0.4, 0.5) }); P.baby(ctx, 1660, 940, 0.9, t, { seed: 2, k: P.fin(t, t0 + 0.6, 0.4) }); });

  // S1 — 1800 vs today: 43 % → 4 %
  P.shot(ev.c2_s1, (ctx, t) => {
    P.bgCut(ctx, t, { scheme: 'warm' });
    const panel = (x, label, tl, n, tg, col, num, numT) => {
      P.ptag(ctx, label, x + 270, 200, t, tl, { size: 40, color: C.wht, rot: -0.02 });
      for (let i = 0; i < 100; i++) { const r = Math.floor(i / 10), c = i % 10; const g = i < n ? P.fin(t, tg + (i % 13) * 0.03, 0.4) : 0;
        P.doll(ctx, x + 30 + c * 54, 330 + r * 62, 0.27, t, { kind: 'child', seed: i + (x > 900 ? 300 : 0), k: P.fin(t, tl + 0.1 + i * 0.004, 0.25), ghost: g, depth: 0.3 }); }
      P.pcount(ctx, { x: x + 270, y: 1010, from: 0, to: num, t, t0: numT, t1: numT + 0.5, size: 76, suffix: ' %', color: col, prefix: num < 10 ? '≈ ' : '', subSize: 22, sub: 'died before age 5' });
    };
    panel(200, 'AROUND 1800', ev.c2_1800, 43, ev.c2_43, C.ink, 43, ev.c2_43);
    panel(1140, 'TODAY', ev.c2_today, 4, ev.c2_4, C.teal, 4, ev.c2_4);
    P.note(ctx, 'almost 1 in 2', null, null, 900, 560, t, ev.c2_half, { size: 46, color: C.acc });
    P.source(ctx, 'Our World in Data (Gapminder, UN IGME); UN IGME 2026: 37.4 per 1,000', t, ev.c2_4);
  }, { in: { type: 'wipe', dir: 'up', dur: 0.5, color: C.acc } });

  // S2 — six to be sure two survive → fewer deaths first, fewer births followed
  P.shot(ev.c2_s2, (ctx, t) => {
    P.bgCut(ctx, t, { scheme: 'sky' });
    const shrink = P.oc((t - ev.c2_two) / 0.7);
    P.doll(ctx, 230, 600, 1.0, t, { kind: 'adult', seed: 4, k: P.fin(t, ev.c2_s2, 0.3) }); P.doll(ctx, 340, 600, 1.0, t, { kind: 'woman', seed: 9, k: P.fin(t, ev.c2_s2 + 0.1, 0.3) });
    for (let i = 0; i < 6; i++) { const keep = i < 2; const x = 450 + i * 86 + (keep ? 0 : shrink * 60), a = keep ? 1 : 1 - shrink; P.doll(ctx, x, 600, 0.75, t, { kind: 'child', seed: 20 + i, k: P.fin(t, ev.c2_six - 0.2 + i * 0.07, 0.3), a }); }
    P.ptag(ctx, '6', 650, 290, t, ev.c2_six, { size: 64, t1: ev.c2_two }); P.ptag(ctx, '2', 520, 290, t, ev.c2_two, { size: 64, color: C.mus });
    // two schematic ribbons: child deaths fall first, births follow
    const X0 = 1000, X1 = 1820, Yt = 360, Yb = 760; const lk = (t0) => P.oc((t - t0) / 1.2);
    P.cBox(ctx, X0, Yb, X1 - X0, 8, C.ink2, { seed: 7, depth: 0, amp: 1, a: P.fin(t, ev.c2_s2 + 0.3, 0.3) }); P.T(ctx, 'TIME →', X1, Yb + 44, { size: 26, align: 'right', color: C.ink2, alpha: P.fin(t, ev.c2_s2 + 0.3, 0.3) });
    const dl = P.smooth([[X0, Yt], [X0 + 160, Yt + 20], [X0 + 320, Yb - 120], [X1, Yb - 60]], 60), bl = P.smooth([[X0, Yt - 20], [X0 + 360, Yt], [X0 + 560, Yb - 160], [X1, Yb - 110]], 60);
    P.ribbon(ctx, dl, lk(ev.c2_deaths), { color: C.grey2, w: 14 }); P.ribbon(ctx, bl, lk(ev.c2_births), { color: C.teal, w: 16 });
    P.ptag(ctx, 'CHILD DEATHS', X0 + 240, Yb - 30, t, ev.c2_deaths, { size: 30, color: C.grey, fg: C.wht, rot: 0.04 });
    P.ptag(ctx, 'BIRTHS', X0 + 600, Yt - 40, t, ev.c2_births, { size: 34, color: C.teal, fg: C.wht });
    P.slab(ctx, 'FEWER DEATHS FIRST', 520, 840, t, ev.c2_deaths, { size: 54, color: C.ink }); P.slab(ctx, 'FEWER BIRTHS FOLLOWED', 560, 960, t, ev.c2_births, { size: 54, color: C.teal, rot: 0.02 });
    P.T(ctx, 'schematic', X1, Yt - 60, { size: 24, align: 'right', color: C.ink2, weight: 700, alpha: P.fin(t, ev.c2_deaths, 0.3) });
  }, { in: { type: 'push', dir: 'left', dur: 0.5 } });

  // S3 — the move to cities: farm → city flat (camera pans), 1 in 5 → nearly half
  P.shot(ev.c2_s3, (ctx, t) => {
    const pan = P.eio((t - ev.c2_flat + 0.3) / 1.1); const bgS = pan > 0.5 ? 'teal' : 'sky';
    P.bgCut(ctx, t, { scheme: 'sky', layers: false });
    ctx.save(); ctx.translate(-pan * 1500, 0);
    // farm world
    P.cPoly(ctx, 'hill1', [[-300, 820], [300, 700], [900, 760], [1500, 690], [2000, 800], [2000, 1200], [-300, 1200]], C.grass, { seed: 3, depth: 1.2 });
    P.barn(ctx, 340, 800, 1.1, { k: P.fin(t, ev.c2_s3, 0.4) }); P.tree(ctx, 640, 790, 1, { k: P.fin(t, ev.c2_s3 + 0.2, 0.4), seed: 1 }); P.tree(ctx, 100, 820, 0.8, { k: P.fin(t, ev.c2_s3 + 0.3, 0.4), seed: 2 });
    const fk = P.fin(t, ev.c2_farm - 0.2, 0.3); P.doll(ctx, 860, 900, 1.1, t, { kind: 'child', seed: 5, k: fk, hop: 1 }); P.cBox(ctx, 900, 790, 70, 50, C.kraft2, { seed: 4, depth: 1, a: fk });
    P.ptag(ctx, 'EXTRA PAIR OF HANDS', 940, 600, t, ev.c2_hands, { size: 34, color: C.mus });
    // city world (to the right)
    for (let i = 0; i < 6; i++) P.block(ctx, 1560 + i * 230, 980, 200, 380 + U.hash(i, 3) * 360, { color: [C.sky2, C.mus, C.pink2, C.teal, C.plum, C.grey][i], seed: i + 1 });
    P.cBox(ctx, 1500, 960, 1500, 140, C.grey2, { seed: 9, depth: 1.2 });
    const ck = P.fin(t, ev.c2_flat, 0.3); P.doll(ctx, 2400, 1010, 1.2, t, { kind: 'child', seed: 7, k: ck });
    P.ptag(ctx, 'EXTRA BEDROOM', 2150, 520, t, ev.c2_bed, { size: 36, rot: -0.07 }); P.ptag(ctx, 'SCHOOL FEES', 2660, 600, t, ev.c2_fees, { size: 36, color: C.mus, rot: 0.06 }); P.ptag(ctx, 'YEARS OF CARE', 2400, 740, t, ev.c2_care, { size: 36, color: C.pink, rot: -0.03 });
    ctx.restore();
    // urban share donuts (overlay, before the pan)
    const dk = P.win(t, ev.c2_1950 - 0.2, ev.c2_farm + 0.2, 0.3); if (dk > 0) { ctx.save(); ctx.globalAlpha *= dk;
      P.cBox(ctx, 1020, 120, 820, 420, C.wht, { seed: 12, depth: 1.6 });
      P.donut(ctx, 1220, 300, 110, 0.2, P.oc((t - ev.c2_1950) / 0.6), { color: C.teal, label: '1 IN 5' }); P.T(ctx, '1950', 1220, 470, { size: 40 });
      P.donut(ctx, 1630, 300, 110, 0.45, P.oc((t - ev.c2_half2) / 0.6), { color: C.acc, label: '45 %' }); P.T(ctx, 'TODAY', 1630, 470, { size: 40 });
      P.T(ctx, 'LIVE IN CITIES', 1430, 170, { size: 30, color: C.ink2 }); ctx.restore(); }
    P.source(ctx, 'UN World Urbanization Prospects 2025', t, ev.c2_1950, { t1: ev.c2_farm });
  }, { in: { type: 'fade', dur: 0.45 } });

  // S4 — girls go to school, reliable contraception → later, fewer
  P.shot(ev.c2_s4, (ctx, t) => {
    P.bgCut(ctx, t, { scheme: 'mus' });
    P.school(ctx, 380, 820, 1.2, { k: P.fin(t, ev.c2_school - 0.2, 0.4) });
    P.doll(ctx, 760, 900, 1.5, t, { kind: 'grad', seed: 2, k: P.fin(t, ev.c2_school + 0.1, 0.4), wave: t > ev.c2_choose ? 1 : 0 });
    P.pills(ctx, 1000, 520, 1.0, { k: P.fin(t, ev.c2_contra - 0.1, 0.35) }); P.T(ctx, 'CONTRACEPTION', 1000, 580, { size: 28, alpha: P.fin(t, ev.c2_contra, 0.3) });
    P.book(ctx, 1240, 900, 1.3, { k: P.fin(t, ev.c2_study - 0.1, 0.35), rot: -0.08 }); P.T(ctx, 'STUDY', 1240, 960, { size: 30, alpha: P.fin(t, ev.c2_study, 0.3) });
    P.briefcase(ctx, 1460, 900, 1.2, { k: P.fin(t, ev.c2_work - 0.1, 0.35) }); P.T(ctx, 'WORK', 1460, 960, { size: 30, alpha: P.fin(t, ev.c2_work, 0.3) });
    P.calendar(ctx, 1700, 940, 0.8, 'MY', { k: P.fin(t, ev.c2_choose - 0.1, 0.35), sub: 'CHOICE', color: C.teal });
    P.slab(ctx, 'LATER', 1140, 250, t, ev.c2_later, { size: 80, color: C.teal, rot: -0.04 }); P.slab(ctx, '& FEWER', 1500, 260, t, ev.c2_fewerk, { size: 80, color: C.acc, rot: 0.03 });
    P.source(ctx, 'Liu & Raftery, Population and Development Review (2020); Our World in Data', t, ev.c2_later);
  }, { in: { type: 'push', dir: 'up', dur: 0.5 } });

  // S5 — MYTH: people just don't want children?
  P.shot(ev.c2_s5, (ctx, t) => {
    P.bgCut(ctx, t, { scheme: 'pink' });
    P.slab(ctx, 'MYTH', 960, 220, t, ev.c2_myth, { size: 100, color: C.ink });
    const qk = P.fin(t, ev.c2_myth + 0.2, 0.4); P.big(ctx, '“People today just', 960, 430, { size: 70, a: qk }); P.big(ctx, 'don’t want children.”', 960, 520, { size: 70, a: qk });
    P.cross2(ctx, 960, 470, 1.6, P.oc((t - ev.c2_dont - 0.3) / 0.5));
    P.clip(ctx, 1500, 1000, 0.9, t, { k: P.fin(t, ev.c2_un - 0.1, 0.4), ticks: Math.floor(clamp((t - ev.c2_un) / 1.2) * 4) }); P.T(ctx, 'THE UN ASKED', 1500, 620, { size: 34, alpha: P.fin(t, ev.c2_un, 0.3) });
    P.narr(ctx, t, 420, 1010, 0.62, t > ev.c2_surpr ? 'shrug' : 'think', { k: P.fin(t, ev.c2_s5 + 0.2, 0.4), eyes: t > ev.c2_surpr ? 'wide' : 'open' });
  }, { in: { type: 'fade', dur: 0.4 } });
})();
