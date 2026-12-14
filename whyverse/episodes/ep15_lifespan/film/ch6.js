// Chapter 6 — Wall or door? 2016 (Dong, Milholland & Vijg, Nature; Albert Einstein College of Medicine, New York): maximum reported age at
// death stopped rising ~1995; chance of anyone reaching 125 in a given year < 1 in 10,000 · 2021 (Pearce & Raftery, Univ. of Washington):
// 13 countries, to 2100 → beating 122 ~certain, 127 ≈ 68 %, 130 ≈ 13 %, 135 extremely unlikely · 2024 (Olshansky et al., Nature Aging):
// born 2019, reaching 100: Hong Kong girls 12.8 %, US girls 3.1 % · "our bodies don't operate well… beyond their warranty period".
(function () {
  const { U, G, P, SCORE: S, Data } = globalThis; const { clamp, lerp, ease } = U; const { ev } = S; const C = P.C;
  const W = G.W, H = G.H;
  P.cardShot('c6', 6, 'Wall or door?', (ctx, t) => { const t0 = S.CH.c6.t0; const k = P.pop(t, t0 + 0.6, 0.5); if (k > 0) P.at(ctx, 1640, 640, k, 0, () => { P.panel(ctx, -90, -140, 180, 280, { fill: C.gold3 }); P.fill(ctx, P.stepRect(-60, -110, 120, 220, 8, 2), C.night); P.circ(ctx, 40, 10, 9, C.gold2); P.sunburst(ctx, 0, 110, 10, 200, { n: 16, col: C.gold2, a: 0.25 * (0.5 + 0.5 * Math.sin(t * 2)), a0: Math.PI, a1: Math.PI * 2 }); }); });

  // S1 — 2016, New York: the oldest ages at death stopped rising ~1995 · 125 in a given year: < 1 in 10,000
  P.shot(ev.c6_s1, (ctx, t) => {
    P.bgCream(ctx, t);
    const X0 = 280, X1 = 1300, Y0 = 260, Y1 = 860; const px = (y) => lerp(X0, X1, (y - 1960) / 50), py = (a) => lerp(Y1, Y0, (a - 105) / 20);
    const fk = P.oc((t - ev.c6_s1) / 0.6); P.trace(ctx, [[X0, Y0], [X0, Y1], [X1, Y1]], fk, C.navy, 5);
    for (let y = 1960; y <= 2010; y += 10) P.T(ctx, String(y), px(y), Y1 + 46, { size: 26, fam: 'sans', color: C.navy, alpha: fk });
    for (let a = 105; a <= 125; a += 5) P.T(ctx, String(a), X0 - 20, py(a) + 9, { size: 24, fam: 'sans', color: C.navy, align: 'right', alpha: fk });
    P.T(ctx, 'OLDEST AGE AT DEATH, EACH YEAR', X0, Y0 - 40, { size: 26, fam: 'sans', color: C.navy, align: 'left', alpha: fk });
    const pts = []; for (let y = 1962; y <= 2008; y += 2) { const base = y < 1995 ? 108 + (y - 1962) / 33 * 7 : 115; pts.push([px(y), py(base + (U.hash(y, 3) - 0.5) * 2.4 + (y === 1996 ? 7 : 0))]); }
    const run = P.ios((t - ev.c6_s1 - 0.3) / Math.max(1, ev.c6_1995 - ev.c6_s1)); pts.forEach(([x, y], i) => { if (i / pts.length <= run) P.circ(ctx, x, y, 8, C.navy2); });
    if (t > ev.c6_stop) { P.trace(ctx, [[px(1962), py(108)], [px(1995), py(115)]], 1, C.coral, 5, 0.8); P.trace(ctx, [[px(1995), py(115)], [px(2008), py(115)]], P.oc((t - ev.c6_stop) / 0.6), C.coral, 7); }
    P.chip(ctx, 'FLAT SINCE ~1995', px(2000), py(119.5), t, ev.c6_1995, { size: 28, color: C.coral, fg: C.ivory });
    P.chip(ctx, 'CALMENT, 122', px(1996), py(122) - 50, t, ev.c6_stop + 0.3, { size: 22, color: C.navy, fg: C.cream });
    P.chip(ctx, 'NEW YORK · 2016', 1600, 260, t, ev.c6_ny, { size: 32, color: C.navy, fg: C.gold2, sub: 'Albert Einstein College of Medicine' });
    P.counter(ctx, { x: 1600, y: 620, from: 0, to: 10000, t, t0: ev.c6_10k - 0.6, t1: ev.c6_10k + 0.2, size: 70, sub: 'REACHING 125, IN A GIVEN YEAR', fmt: (v) => 'under 1 in ' + Data.number(Math.round(v / 100) * 100), fill: C.night });
    P.note(ctx, 'Schematic of Dong, Milholland & Vijg, Nature 2016', W - 90, H - 60, t, ev.c6_s1 + 1, { align: 'right', color: C.navy, size: 24 });
  });

  // S2 — 2021, University of Washington: the oldest people in 13 countries, modelled to the year 2100
  P.shot(ev.c6_s2, (ctx, t) => {
    P.bgDeco(ctx, t, { color: C.navy, cy: 1150, rayA: 0.07 });
    P.chip(ctx, 'UNIVERSITY OF WASHINGTON · 2021', 960, 170, t, ev.c6_s2 + 0.3, { size: 36, color: C.cream });
    for (let i = 0; i < 13; i++) { const k = P.pop(t, Math.min(ev.c6_13 - 0.5, ev.c6_s2 + 0.8) + i * 0.1, 0.35); if (k <= 0) continue; const x = 330 + (i % 7) * 210 + (i >= 7 ? 105 : 0), y = 380 + Math.floor(i / 7) * 190;
      P.at(ctx, x, y, k, 0, () => { P.panel(ctx, -70, -70, 140, 140, { fill: C.night, step: 8, shadow: 0.2 }); P.fan(ctx, 0, 20, 44, { col: C.gold2, lw: 3, ribs: 6 }); for (let q = 0; q < 3; q++) P.person(ctx, -30 + q * 30, 50, 34, { col: C.cream }); }); }
    P.plaque(ctx, '13 COUNTRIES', 960, 720, t, ev.c6_13, { size: 60, color: C.navy2, fg: C.gold2 });
    const X0 = 400, X1 = 1520, Y = 900; const k = P.oc((t - ev.c6_2021) / 0.6); P.line(ctx, X0, Y, lerp(X0, X1, k), Y, C.gold, 6);
    P.T(ctx, '2020', X0, Y + 50, { size: 30, fam: 'sans', alpha: k }); const yr = Math.round(lerp(2020, 2100, P.eio((t - ev.c6_2100 + 1) / 1.2))); const xr = lerp(X0, X1, (yr - 2020) / 80);
    if (t > ev.c6_2100 - 1) { P.circ(ctx, xr, Y, 16, C.coral); P.T(ctx, String(yr), xr, Y - 30, { size: 40, color: C.gold2 }); }
    P.tock(ctx, { x: 1720, y: 1000, s: 0.42, t, mood: 'happy', gesture: 'present', mouth: P.talk(t), look: [-1, -0.3], k: P.fin(t, ev.c6_push, 0.4) });
  }, { in: { type: 'push', dir: 'left', dur: 0.5 } });

  // S3 — chances by 2100: beat 122 ≈ certain · 127 ≈ 68 % · 130 ≈ 13 % · 135 extremely unlikely
  P.shot(ev.c6_s3, (ctx, t) => {
    P.bgDeco(ctx, t, { color: C.night, cy: 1150, rayA: 0.08 });
    P.T(ctx, 'SOMEONE REACHES THIS AGE BY 2100', 960, 160, { size: 42, color: C.gold2, alpha: P.fin(t, ev.c6_s3, 0.4) });
    const bars = [['BEAT 122', 0.995, 'NEARLY CERTAIN', ev.c6_certain, C.jade], ['127', 0.68, '68 %', ev.c6_127, C.gold], ['130', 0.13, '13 %', ev.c6_130, C.coral], ['135', 0.01, 'EXTREMELY UNLIKELY', ev.c6_135, C.grey]];
    const Yb = 880, Hmax = 560;
    bars.forEach(([lab, p, txt, t0, col], i) => { const x = 380 + i * 390; const k = P.oc((t - t0 + 0.2) / 0.8); P.T(ctx, lab, x, Yb + 60, { size: 46, color: C.cream, alpha: P.fin(t, t0 - 0.3, 0.3) }); if (k <= 0) return;
      const h = Math.max(6, Hmax * p * k); P.fill(ctx, P.stepRect(x - 110, Yb - h, 220, h, 10, h > 40 ? 2 : 0), col); P.stroke(ctx, P.stepRect(x - 110, Yb - h, 220, h, 10, h > 40 ? 2 : 0), C.gold, 3);
      P.chip(ctx, txt, x, Yb - h - 50, t, t0 + 0.4, { size: i === 0 || i === 3 ? 26 : 40, color: C.cream }); });
    P.source(ctx, 'Pearce & Raftery, Demographic Research 2021 (Univ. of Washington)', t, ev.c6_68 + 0.3);
  }, { in: { type: 'fade', dur: 0.4 } });

  // S4 — even averages are slowing: of children born in 2019, ~13 % of girls in Hong Kong and ~3 % in the US are expected to reach 100
  const grid = (ctx, x, y, n, t, t0, col, lab, sub) => { const k = P.fin(t, ev.c6_s4 + 0.3, 0.4); if (k <= 0) return; P.panel(ctx, x - 300, y - 300, 600, 640, { fill: C.night, k });
    for (let i = 0; i < 100; i++) { const cx = x - 225 + (i % 10) * 50, cy = y - 230 + Math.floor(i / 10) * 50; const on = i >= 100 - n && t > t0 + (100 - i) * 0.0; const kk = P.fin(t, t0 + (i - (100 - n)) * 0.04, 0.2);
      P.circ(ctx, cx, cy, on ? 18 + 3 * kk : 16, on ? P.mix(C.navy3, col, kk) : C.navy3, k); }
    P.T(ctx, lab, x, y + 300, { size: 40, color: col, alpha: k }); if (sub) P.T(ctx, sub, x, y + 270 - 520, { size: 26, fam: 'sans', color: C.cream2, alpha: k }); };
  P.shot(ev.c6_s4, (ctx, t) => {
    P.bgDeco(ctx, t, { color: C.navy, cy: -200, rayA: 0.07 });
    P.chip(ctx, 'GIRLS BORN IN 2019 WHO REACH 100 (EXPECTED)', 960, 120, t, ev.c6_born - 0.2, { size: 30, color: C.cream });
    grid(ctx, 560, 560, 13, t, ev.c6_hk13, C.gold2, 'HONG KONG · ~13 %', null);
    grid(ctx, 1360, 560, 3, t, ev.c6_us3, C.coral, 'UNITED STATES · ~3 %', null);
    P.tock(ctx, { x: 960, y: 1010, s: 0.36, t, mood: 'worry', mouth: P.talk(t), look: [0, -0.5], k: P.fin(t, ev.c6_slow, 0.4) });
    P.source(ctx, 'Olshansky et al., Nature Aging 2024 (via Scientific American)', t, ev.c6_us3 + 0.3);
  }, { in: { type: 'push', dir: 'left', dur: 0.5 } });

  // S5 — Jay Olshansky: "Our bodies don't operate well when you push them beyond their warranty period."
  P.shot(ev.c6_s5, (ctx, t) => {
    P.bgDeco(ctx, t, { color: C.teal, cy: 1150, rayA: 0.08 });
    P.cameo(ctx, 420, 470, 1.0, 'short', t, { k: P.fin(t, ev.c6_s5 + 0.1, 0.5), name: 'S. JAY OLSHANSKY', sub: 'University of Illinois Chicago', nameT: ev.c6_jo });
    const qk = P.pop(t, ev.c6_quote - 0.2, 0.45); if (qk > 0) P.at(ctx, 1220, 470, qk, 0, () => { P.panel(ctx, -480, -230, 960, 460, { fill: C.cream, shadow: 0.3 });
      G.text(ctx, '“', -420, -90, { size: 200, fam: 'Limelight', weight: 400, color: C.gold3, align: 'left', boil: 0 });
      P.write(ctx, "Our bodies don't operate well", 0, -60, t, ev.c6_quote, { size: 50, fam: 'sans', color: C.ink, stag: 0.12 });
      P.write(ctx, 'when you push them beyond', 0, 10, t, ev.c6_quote + 1.0, { size: 50, fam: 'sans', color: C.ink, stag: 0.12 });
      P.write(ctx, 'their warranty period.', 0, 80, t, ev.c6_warranty - 0.5, { size: 50, fam: 'sans', color: C.ink, stag: 0.12, hl: ['warranty'], hlColor: C.coral2 });
      P.T(ctx, '— Nature Aging study, 2024 (Scientific American)', 0, 170, { size: 24, fam: 'sans', color: C.navy3, alpha: P.fin(t, ev.c6_warranty, 0.4) }); });
    P.plaque(ctx, 'WARRANTY PERIOD', 1300, 900, t, ev.c6_warranty, { size: 54, color: C.coral, fg: C.ivory, rot: -0.05 });
  }, { in: { type: 'fade', dur: 0.4 } });
})();
