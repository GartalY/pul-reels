// Chapter 3 — The children people want: UNFPA 2025 survey (≈ 14,000 people, 14 countries): nearly 1 in 5 expect fewer children than
// they want · top reason money: 39 % financial limits (21 % job insecurity, 12 % infertility) · US child to 17 ≈ $310,605 (Brookings
// 2022) · South Korea: 7.79 × GDP per person (YuWa 2023) · housing, hours, later weddings; Korean first-time mothers 32.6 (2021, OECD
// highest) · start later → less time for a 2nd or 3rd → families end up smaller than planned
(function () {
  const { U, G, Ch, P, Data, SCORE: S } = globalThis; const { clamp, lerp, ease } = U; const { ev, L } = S; const C = P.C;
  const W = G.W, H = G.H;

  P.cardShot('c3', 3, 'The children people want', (ctx, t) => { const t0 = S.CH.c3.t0; for (let i = 0; i < 3; i++) P.doll(ctx, 1560 + i * 110, 1010, 0.8, t, { kind: 'child', seed: 40 + i, k: P.fin(t, t0 + 0.4 + i * 0.15, 0.3), ghost: i === 2 ? 0.8 : 0 }); });

  // S1 — the survey: nearly 1 in 5
  P.shot(ev.c3_s1, (ctx, t) => {
    P.bgCut(ctx, t, { scheme: 'teal' });
    P.slab(ctx, 'UN POPULATION FUND · 2025', 960, 140, t, Math.min(ev.c3_unfpa, ev.c3_s1 + 0.3), { size: 52, color: C.ink });
    P.pcount(ctx, { x: 420, y: 340, from: 0, to: 14000, t, t0: ev.c3_14k - 0.3, t1: ev.c3_14k + 0.5, size: 74, prefix: '≈ ', color: C.teal, sub: 'PEOPLE ASKED', subSize: 26 });
    P.pcount(ctx, { x: 1500, y: 340, from: 0, to: 14, t, t0: ev.c3_14c - 0.2, t1: ev.c3_14c + 0.4, size: 74, color: C.teal, sub: 'COUNTRIES', subSize: 26 });
    for (let i = 0; i < 40; i++) { const r = Math.floor(i / 20), c = i % 20; const on = i % 5 === 2 && t > ev.c3_1in5 + (i % 20) * 0.02;
      P.doll(ctx, 230 + c * 77 + (r % 2) * 30, 690 + r * 190, 0.62, t, { kind: ['adult', 'woman'][i % 2], seed: i + 200, k: P.fin(t, ev.c3_14k + i * 0.015, 0.3), shirt: on ? C.acc : C.wht, hop: on ? 0.3 : 0 }); }
    P.slab(ctx, 'NEARLY 1 IN 5', 960, 520, t, ev.c3_1in5, { size: 80, color: C.acc, rot: -0.02 });
    P.clip(ctx, 1700, 560, 0.55, t, { k: P.fin(t, ev.c3_s1 + 0.2, 0.4), ticks: Math.floor(clamp((t - ev.c3_s1) / 2) * 4) });
    P.note(ctx, 'expect fewer children than they want', null, null, 760, 1000, t, ev.c3_fewer, { size: 42, color: C.ink });
    P.source(ctx, 'UNFPA State of World Population 2025 (UNFPA/YouGov)', t, ev.c3_unfpa + 0.3);
  }, { in: { type: 'wipe', dir: 'up', dur: 0.5, color: C.teal } });

  // S2 — the reasons: money first
  P.shot(ev.c3_s2, (ctx, t) => {
    P.bgCut(ctx, t, { scheme: 'warm' });
    P.big(ctx, 'WHAT’S HOLDING THEM BACK?', 960, 160, { size: 62, a: P.fin(t, ev.c3_s2, 0.4) });
    const rows = [[ev.c3_39, 'FINANCIAL LIMITS', 0.39, C.acc], [ev.c3_39 + 0.6, 'JOB INSECURITY', 0.21, C.mus], [ev.c3_39 + 1.0, 'INFERTILITY', 0.12, C.teal]];
    rows.forEach(([t0, lab, v, col], i) => { const y = 340 + i * 190; const k = P.oc((t - t0) / 0.8); const a = P.fin(t, t0 - 0.3, 0.3); if (a <= 0) return;
      ctx.save(); ctx.globalAlpha *= a; P.T(ctx, lab, 260, y - 18, { size: 34, align: 'left' }); P.cBar(ctx, 260, y, 2400 * v * k, 80, col, { seed: 30 + i });
      P.big(ctx, Math.round(v * 100 * k) + ' %', 290 + 2400 * v * k, y + 64, { size: 64, align: 'left', fam: 'Bungee', color: col }); ctx.restore(); });
    P.cross2(ctx, 1560, 360, 0.5, P.oc((t - ev.c3_health) / 0.4)); P.T(ctx, 'HEALTH?', 1560, 300, { size: 34, alpha: P.win(t, ev.c3_health - 0.4, ev.c3_39 + 1.5, 0.3) });
    P.moneyBag(ctx, 1560, 960, 1.1, '$', { k: P.fin(t, ev.c3_money - 0.1, 0.4) });
    P.T(ctx, 'people could give several reasons', 960, 1010, { size: 26, color: C.ink2, weight: 700, alpha: P.fin(t, ev.c3_limits, 0.3) });
    P.source(ctx, 'UNFPA State of World Population 2025', t, ev.c3_39);
  }, { in: { type: 'push', dir: 'left', dur: 0.5 } });

  // S3 — the price of one child in the US: ≈ $310,605 to age 17
  P.shot(ev.c3_s3, (ctx, t) => {
    P.bgCut(ctx, t, { scheme: 'sky' });
    P.kicker(ctx, 'United States', t, ev.c3_s3 + 0.15, { color: C.acc });
    const g = P.oc((t - ev.c3_usa) / Math.max(1, ev.c3_310 - ev.c3_usa + 0.6));
    const age = Math.round(17 * g); const x = lerp(300, 1500, g);
    P.cBar(ctx, 250, 950, 1350 * g, 26, C.mus, { seed: 2 }); for (const a of [0, 5, 10, 17]) P.T(ctx, 'age ' + a, 300 + a / 17 * 1200, 1010, { size: 26, color: C.ink2, alpha: P.fin(t, ev.c3_usa + a * 0.08, 0.3) });
    if (g < 0.25) P.baby(ctx, x, 880, 1.0, t, { seed: 2, k: P.fin(t, ev.c3_usa - 0.3, 0.3) }); else P.doll(ctx, x, 940, lerp(0.8, 1.3, g), t, { kind: g > 0.8 ? 'adult' : 'child', seed: 14, hop: 0.6 });
    const items = [['DIAPERS', 0.08], ['CHILDCARE', 0.22], ['FOOD', 0.38], ['CLOTHES', 0.52], ['SCHOOL', 0.66], ['HEALTH', 0.8], ['BIKE', 0.92]];
    items.forEach(([s, at], i) => { const t0 = ev.c3_usa + at * Math.max(1, ev.c3_310 - ev.c3_usa + 0.6); P.ptag(ctx, s, 300 + at * 1200, 440 + (i % 3) * 110, t, t0, { size: 30, color: [C.wht, C.pink, C.mus][i % 3], rot: (i % 2 ? 0.06 : -0.06) }); });
    P.pcount(ctx, { x: 1500, y: 230, from: 0, to: 310605, t, t0: ev.c3_usa, t1: ev.c3_310 + 0.4, size: 100, prefix: '$', color: C.acc, sub: 'ONE CHILD TO AGE 17 · USA', subSize: 28 });
    P.note(ctx, 'an estimate (2022)', null, null, 1500, 400, t, ev.c3_310 + 0.6, { size: 36, color: C.ink2 });
    P.source(ctx, 'Brookings (Sawhill et al., 2022), updating USDA', t, ev.c3_310);
  }, { in: { type: 'fade', dur: 0.45 } });

  // S4 — South Korea: a child costs ≈ 7.8 × GDP per person
  P.shot(ev.c3_s4, (ctx, t) => {
    P.bgCut(ctx, t, { scheme: 'mus' });
    P.slab(ctx, 'COST OF RAISING A CHILD', 960, 140, t, ev.c3_s4 + 0.15, { size: 56, color: C.ink });
    P.T(ctx, 'compared with one year of GDP per person (= 1 stack)', 960, 240, { size: 30, color: C.ink2, weight: 700, alpha: P.fin(t, ev.c3_kr + 0.3, 0.3) });
    const col = (x, n, lab, t0, color) => { for (let s = 0; s < Math.ceil(n); s++) { const f = Math.min(1, n - s); P.coins(ctx, x + s * 72, 900, 10, 1.05, { k: P.oc((t - t0 - s * 0.12) / 0.3) * f, color }); }
      P.T(ctx, lab, x + 36 * Math.ceil(n) - 36, 960, { size: 38, alpha: P.fin(t, t0, 0.3) }); P.big(ctx, n.toFixed(n % 1 ? 2 : 0) + ' ×', x + 36 * Math.ceil(n) - 36, 660, { size: 60, fam: 'Bungee', color, a: P.fin(t, t0 + Math.ceil(n) * 0.12, 0.3) }); };
    col(160, 7.79, 'SOUTH KOREA', ev.c3_8x - 0.6, C.acc); col(1080, 6.9, 'CHINA', ev.c3_income, C.teal);
    P.slab(ctx, 'HIGHEST OF ANY COUNTRY STUDIED', 960, 400, t, ev.c3_highest, { size: 48, color: C.acc, rot: 0.02 });
    P.source(ctx, 'YuWa Population Research, 2023 report', t, ev.c3_8x);
  }, { in: { type: 'push', dir: 'up', dur: 0.5 } });

  // S5 — housing, hours, later weddings · first-time mothers 32.6 in Korea
  P.shot(ev.c3_s5, (ctx, t) => {
    P.bgCut(ctx, t, { scheme: 'pink' });
    P.house(ctx, 300, 640, 1.1, { k: P.fin(t, ev.c3_house - 0.1, 0.35) }); P.ptag(ctx, 'HOUSING', 300, 720, t, ev.c3_house, { size: 32 });
    P.clock(ctx, 680, 480, 110, t, { k: P.fin(t, ev.c3_hours - 0.1, 0.35), speed: 4 }); P.ptag(ctx, 'LONG HOURS', 680, 720, t, ev.c3_hours, { size: 32, color: C.mus });
    P.wring(ctx, 1040, 520, 1.3, { k: P.fin(t, ev.c3_wed - 0.1, 0.35) }); P.ptag(ctx, 'LATER WEDDINGS', 1040, 720, t, ev.c3_wed, { size: 32, color: C.sky });
    P.pcount(ctx, { x: 1500, y: 440, from: 25, to: 32.6, t, t0: ev.c3_32 - 0.5, t1: ev.c3_32 + 0.2, size: 140, decimals: 1, color: C.acc, sub: 'AGE OF A FIRST-TIME MOTHER', subSize: 26 });
    P.ptag(ctx, 'OLDEST AMONG RICH COUNTRIES', 1500, 700, t, ev.c3_oldest, { size: 30, color: C.wht, sub: 'South Korea, 2021 · OECD' });
    P.narr(ctx, t, 960, 1060, 0.42, 'worried', { k: P.fin(t, ev.c3_s5 + 0.3, 0.4) });
    P.source(ctx, 'OECD Family Database (Korea 2021)', t, ev.c3_32);
  }, { in: { type: 'wipe', dir: 'right', dur: 0.5, color: C.pink2 } });

  // S6 — start later → less time → smaller than planned
  P.shot(ev.c3_s6, (ctx, t) => {
    P.bgCut(ctx, t, { scheme: 'warm' });
    const X = (age) => 300 + (age - 20) / 25 * 1320; const st = lerp(24, 33, P.eio((t - ev.c3_start + 0.4) / 0.9));
    P.cBar(ctx, X(20), 330, 1320 * P.oc((t - ev.c3_s6) / 0.7), 60, C.pap2, { seed: 4 });
    P.cBar(ctx, X(st), 330, X(45) - X(st), 60, C.teal, { seed: 5, full: 1400 });
    for (const a of [20, 25, 30, 35, 40, 45]) P.T(ctx, String(a), X(a), 440, { size: 30, color: C.ink2, alpha: P.fin(t, ev.c3_s6 + 0.2, 0.3) });
    P.ptag(ctx, 'START', X(st), 240, t, ev.c3_s6 + 0.3, { size: 34, color: C.mus, rot: 0 });
    P.T(ctx, 'schematic', X(45), 290, { size: 24, align: 'right', color: C.ink2, weight: 700, alpha: P.fin(t, ev.c3_s6 + 0.3, 0.3) });
    const ghosts = [0, ev.c3_second, ev.c3_third];
    for (let i = 0; i < 3; i++) P.doll(ctx, 760 + i * 200, 880, 1.15, t, { kind: 'child', seed: 60 + i, k: P.fin(t, ev.c3_s6 + 0.5 + i * 0.15, 0.3), ghost: i ? P.fin(t, ghosts[i], 0.5) : 0 });
    P.T(ctx, 'PLANNED', 560, 760, { size: 34, align: 'right', alpha: P.fin(t, ev.c3_s6 + 0.5, 0.3) });
    P.slab(ctx, 'SMALLER THAN PLANNED', 960, 1000, t, ev.c3_smaller, { size: 64, color: C.acc });
  }, { in: { type: 'push', dir: 'left', dur: 0.5 } });
})();
