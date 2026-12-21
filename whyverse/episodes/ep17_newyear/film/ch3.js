// Chapter 3 — The longest year in history. Roman year 355 days vs the Sun's ~365 · priests add (or skip) a month, for politics · by Caesar's
// time ~3 months off · 46 BC: ~90 extra days → 445 · 1 January 45 BC: 365 days + leap day · Cicero: "ordered to" · Ides of March.
(function () {
  const { U, G, P, SCORE: S } = globalThis; const { clamp, lerp, ease } = U; const { ev } = S; const C = P.C; const W = G.W, H = G.H;
  P.cardShot('c3', 3, 'The longest year in history', (ctx, t) => { const k = P.pop(t, S.CH.c3.t0 + 0.6, 0.5) * (1 - P.eio((t - ev.c3_hook.t + 0.4) / 0.4)); if (k > 0) P.at(ctx, 1500, 930, k, 0.02, () => { P.amphora(ctx, 0, 60, 1.1, { label: '445' }); }); });

  // S1 — 355 vs 365, an extra month slipped in
  P.shot(ev.c3_s1, (ctx, t) => {
    P.bg(ctx, t, { color: C.cream, stars: 8, seed: 41, floor: 950 }); const X = 330, sc = 3.6; const g1 = P.oc((t - ev.c3_s1 - 0.35) / (ev.c3_n355 + 0.9 - ev.c3_s1)), g2 = P.oc((t - ev.c3_ten + 0.1) / 0.9);
    P.T(ctx, 'ROMAN YEAR', X, 210, { size: 44, align: 'left', color: C.ox }); P.shape(ctx, P.rrect(X, 235, 355 * sc * g1 + 2, 120, 4), C.ox2, { lw: 5 }); P.T(ctx, Math.round(355 * g1) + ' DAYS', X + 40, 318, { size: 66, align: 'left', color: C.cream });
    if (g2 > 0) { P.T(ctx, "THE SUN'S YEAR", X, 440, { size: 44, align: 'left', color: C.gold3 }); P.shape(ctx, P.rrect(X, 465, 365 * sc * g2 + 2, 120, 4), C.gold, { lw: 5 }); P.T(ctx, Math.round(365 * g2) + ' DAYS', X + 40, 548, { size: 66, align: 'left' }); P.sun(ctx, 200, 525, 58, t, { face: true }); }
    const dk = P.pop(t, ev.c3_sun, 0.4); if (dk > 0) { P.shape(ctx, P.rrect(X + 355 * sc + 4, 235, 10 * sc, 120, 3), C.cream, { lw: 4, line: C.ox2 }); P.at(ctx, X + 360 * sc + 6, 175, dk, 0, () => P.T(ctx, '−10', 0, 24, { size: 56, color: C.ox2 })); }
    // priest slips a month block into the row
    P.man(ctx, { x: lerp(-320, 520, P.oc((t - ev.c3_sun - 0.3) / 1.2)), y: 948, s: 0.86, t, robe: 'gown', col: C.white, trim: C.ox2, beard: C.clay4, walk: t < ev.c3_sun + 1.4 ? 1 : 0, arm: [-0.25, -0.2] }); const q = P.eio((t - ev.c3_slip) / 0.9); if (t > ev.c3_slip - 0.3) { P.fill(ctx, P.rrect(900, 790, 860, 110, 4), C.cream3); for (let i = 0; i < 7; i++) { const x = 910 + i * 105 + (i > 3 ? 108 * q : 0); P.shape(ctx, P.rrect(x, 800, 98, 90, 4), i % 2 ? C.clay2 : C.cream2, { lw: 4 }); } P.at(ctx, lerp(720, 910 + 4 * 105 + 49, q), lerp(700, 845, P.oc(q)), 1, (1 - q) * -0.4, () => { P.shape(ctx, P.rrect(-49, -45, 98, 90, 4), C.gold, { lw: 5 }); P.T(ctx, '+1', 0, 17, { size: 48 }); }); P.chip(ctx, 'AN EXTRA MONTH', 1330, 720, t, ev.c3_extra, { size: 42, color: C.gold }); }
  }, { in: { type: 'fade', dur: 0.4 } });

  // S2 — the priests are politicians: stretch the year / skip the month
  P.shot(ev.c3_s2, (ctx, t) => {
    P.bg(ctx, t, { color: C.clay, stars: 6, seed: 42, floor: 940 }); const st = P.eio((t - ev.c3_str) / 0.9), sk = P.eio((t - ev.c3_skip) / 0.7); const pull = t < ev.c3_skip ? st : lerp(1, -0.55, sk);
    P.man(ctx, { x: 960, y: 938, s: 1.3, t, robe: 'gown', col: C.white, trim: C.ox2, beard: C.black3, arm: [-0.55 - pull * 0.2, -0.8], arm2: [-2.55 + pull * 0.2, -2.3], k: P.fin(t, ev.c3_s2, 0.3), mouth: 0 }); P.chip(ctx, 'PRIEST', 960, 150, t, ev.c3_s2 + 0.3, { size: 42 }); P.chip(ctx, '+ POLITICIAN', 960, 226, t, ev.c3_pol, { size: 36, color: C.ink, fg: C.gold2 });
    const hw = 300 + pull * 170, y = 400; for (let i = 0; i < 10; i++) { const w = hw * 2 / 10; P.shape(ctx, P.rrect(960 - hw + i * w, y - 45, w - 4, 84, 3), i % 2 ? C.cream : C.gold2, { lw: 4 }); } P.T(ctx, 'ONE YEAR', 960, y - 62, { size: 38, color: C.ox3 });
    const seat = (x, lab, col, t0, out) => { const k = P.fin(t, t0 - 0.2, 0.4); if (k <= 0) return; ctx.save(); ctx.globalAlpha *= k; P.shape(ctx, P.rrect(x - 90, 760, 180, 178, 4), C.ox3, { lw: 5, line: C.gold }); const o = out ? P.eio((t - ev.c3_riv) / 0.8) : 0; P.man(ctx, { x: x + o * 330, y: 762 + o * 176 - Math.sin(o * Math.PI) * 190, s: 0.95, t, robe: 'toga', col, trim: C.gold, hat: out ? null : 'laurel', lean: o * 0.5 * (1 - o) * 4, arm: out ? (o > 0 ? [-0.9, -1.2] : [1.2, 0.6]) : [-0.9, -1.3], dir: x < 960 ? 1 : -1 }); ctx.restore(); P.chip(ctx, lab, x, 250, t, t0, { size: 44, color: out ? C.ox2 : C.olive, fg: C.cream, sub: out ? 'out sooner' : 'stays longer', subSize: 32 }); };
    seat(310, 'A FRIEND', C.cream, ev.c3_fr, false); seat(1500, 'A RIVAL', C.sea3, ev.c3_riv, true);
  }, { in: { type: 'push', dir: 'left', dur: 0.5 } });

  // S2b — three months off: the harvest festival with no harvest
  P.shot(ev.c3_s2b, (ctx, t) => {
    P.bg(ctx, t, { color: C.cream, stars: 6, seed: 43 }); const off = P.eio((t - ev.c3_three + 0.2) / 1.4); const cx = 530, cy = 520; const M = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII'].map((n) => ({ n, d: 30.4 }));
    P.wheel(ctx, cx, cy, 300, { months: M, rot: off * Math.PI / 2, size: 34, center: () => P.T(ctx, 'CALENDAR', 0, 10, { size: 36, color: C.cream }) }); const s4 = [['WINTER', 0], ['SPRING', 1], ['SUMMER', 2], ['AUTUMN', 3]]; s4.forEach(([n, i]) => { const a = -Math.PI / 2 + i * Math.PI / 2; P.T(ctx, n, cx + Math.cos(a) * 412, cy + Math.sin(a) * 385 + 10, { size: 32, color: C.ox }); });
    P.chip(ctx, "IN CAESAR'S TIME", 1330, 160, t, ev.c3_cae, { size: 42, color: C.ink, fg: C.gold2 }); P.plaque(ctx, '≈ 3 MONTHS OFF', 1330, 290, t, ev.c3_three, { size: 72, color: C.ox2 });
    P.floor(ctx, 950, C.ink); P.fill(ctx, P.rrect(950, 880, 800, 70, 0), C.clay3); const hk = P.fin(t, ev.c3_harv - 0.4, 0.4); if (hk > 0) { for (let i = 0; i < 9; i++) { P.line(ctx, 990 + i * 88, 880, 990 + i * 88 + Math.sin(t * 2 + i) * 4, 852, C.olive, 7, hk); P.fill(ctx, P.ell(998 + i * 88, 850, 13, 6, -0.5), C.olive, hk); } for (let i = 0; i < 2; i++) P.man(ctx, { x: 1130 + i * 380, y: 884, s: 0.62, t: t + i, dir: i ? -1 : 1, robe: 'tunic', col: i ? C.sea2 : C.ox, arm: t > ev.c3_nol ? [0.7, -0.6] : [0.2, -0.9], arm2: t > ev.c3_nol ? [2.4, 3.7] : [2.9, 4.1], k: hk }); }
    const b = P.pop(t, ev.c3_harv, 0.4); if (b > 0) P.at(ctx, 1330, 432, b, Math.sin(t * 1.5) * 0.015, () => { P.panel(ctx, -350, -52, 700, 104, { fill: C.gold }); P.T(ctx, 'HARVEST FESTIVAL', 0, 18, { size: 50 }); }); P.chip(ctx, 'NOTHING TO HARVEST', 1330, 545, t, ev.c3_nol, { size: 38, color: C.cream, rot: -0.02 });
  }, { in: { type: 'push', dir: 'left', dur: 0.5 } });

  // S3 — 46 BC: Caesar + Sosigenes pour ninety days into one year
  P.shot(ev.c3_s3, (ctx, t) => {
    P.bg(ctx, t, { color: C.ink, stars: 14, seed: 44, floor: 950 }); P.push(ctx, (t - ev.c3_s3) / 16, 960, 540, 0.03);
    P.man(ctx, { x: 270, y: 948, s: 1.4, t, robe: 'toga', col: C.cream, trim: C.ox2, hat: 'laurel', arm: t > ev.c3_pour - 0.6 ? [-0.5, -0.4] : [0.7, -0.6], k: P.fin(t, ev.c3_s3 + 0.1, 0.4) }); P.chip(ctx, 'JULIUS CAESAR', 330, 170, t, ev.c3_cae2, { size: 44, color: C.ox2, sub: '46 BC', subSize: 34 });
    P.man(ctx, { x: 1690, y: 948, s: 1.22, t, dir: -1, robe: 'gown', col: C.sea2, trim: C.gold, beard: C.white, hold: (c) => P.scroll(c, 0.9), arm: [0.4, -0.7], k: P.fin(t, ev.c3_sos - 0.3, 0.4) }); P.chip(ctx, 'SOSIGENES', 1650, 290, t, ev.c3_sos, { size: 42, sub: 'astronomer', subSize: 30 });
    const pr = clamp((t - ev.c3_pour) / 0.5), pd = clamp((t - ev.c3_pour - 0.2) / 2.0); const N = Math.round(lerp(355, 445, pd)); if (t > ev.c3_once - 0.3) P.amphora(ctx, 700, 420, P.pop(t, ev.c3_once - 0.3, 0.4) * P.fout(t, ev.c3_writer, 0.3), { rot: pr * 1.95, label: '+90', col: C.ox2 });
    if (pd > 0 && pd < 1) for (let i = 0; i < 22; i++) { const q = ((t * 1.6 + i / 22) % 1); P.shape(ctx, P.rrect(lerp(850, 985 + (i % 5) * 30, q) - 12, lerp(470, 640, q * q) - 12, 24, 24, 3), i % 2 ? C.gold : C.cream, { lw: 2.5 }); }
    // the year as a bar chart basket that swells
    P.panel(ctx, 880, 640, 440 + pd * 110, 250 + pd * 30, { fill: C.cream }); P.T(ctx, String(N), 1100 + pd * 55, 800 + pd * 12, { size: 150 + pd * 30, color: t > ev.c3_n445 ? C.ox2 : C.ink }); P.T(ctx, 'DAYS IN ONE YEAR', 1100 + pd * 55, 862 + pd * 26, { size: 34, fam: 'body', color: C.ink2 }); P.sparkle(ctx, 1150, 770, t, ev.c3_n445, { r: 420, n: 18, colors: [C.gold, C.cream, C.ox2] });
    const qk = P.pop(t, ev.c3_writer, 0.45); if (qk > 0) P.at(ctx, 1050, 340, qk, -0.02, () => { P.panel(ctx, -390, -95, 780, 190, { fill: C.gold2 }); P.T(ctx, '“THE LAST YEAR', 0, -14, { size: 54 }); P.T(ctx, 'OF CONFUSION”', 0, 52, { size: 54, color: C.ox }); }); P.source(ctx, 'Macrobius, Saturnalia', t, ev.c3_writer + 0.3);
  }, { in: { type: 'wipe', dir: 'up', dur: 0.5 } });

  // S4 — the new calendar's first morning
  P.shot(ev.c3_s4, (ctx, t) => {
    P.bg(ctx, t, { color: C.clay, stars: 6, seed: 45 }); const up = P.oc((t - ev.c3_morn + 0.6) / 1.8); P.sun(ctx, 960, lerp(1150, 520, up), 230, t, { col: C.gold }); P.fill(ctx, P.rrect(-20, 950, W + 40, 140, 0), C.clay); P.floor(ctx, 950, C.ink); P.temple(ctx, 260, 948, 0.72, { n: 5 }); P.temple(ctx, 1660, 948, 0.72, { n: 5 });
    P.counter(ctx, { x: 640, y: 300, t, t0: ev.c3_n365, t1: ev.c3_n365 + 0.9, from: 300, to: 365, size: 150, sub: 'days', subSize: 40, tEnd: ev.c3_morn }); const lk = P.pop(t, ev.c3_leap, 0.45) * P.fout(t, ev.c3_morn, 0.3); if (lk > 0) { for (let i = 0; i < 4; i++) P.at(ctx, 1030 + i * 150, 260 - (i === 3 ? Math.abs(Math.sin((t - ev.c3_leap) * 4)) * 50 : 0), lk, 0, () => { P.panel(ctx, -66, -66, 132, 132, { fill: i === 3 ? C.gold : C.cream }); P.T(ctx, i === 3 ? '366' : '365', 0, 16, { size: 44 }); }); P.T(ctx, 'EVERY 4TH YEAR', 1255, 400, { size: 38, color: C.ox3, alpha: clamp(lk) }); }
    P.page(ctx, 960, 400, 1.6, 'JANUARY', '1', { k: P.pop(t, ev.c3_jan - 0.1, 0.45), sub: '45 BC' }); P.crowd(ctx, t, 948, 6, { up: P.fin(t, ev.c3_jan, 0.4), s: 0.5, x0: 480, x1: 1440, k: P.fin(t, ev.c3_morn, 0.8) });
  }, { in: { type: 'fade', dur: 0.4 } });

  // S5 — Cicero and the constellation Lyra
  P.shot(ev.c3_s5, (ctx, t) => {
    P.bg(ctx, t, { color: C.ink, stars: 24, seed: 46, floor: 950 }); const rise = P.oc((t - ev.c3_con) / 2.2); const L = [[0, -170], [40, -100], [100, -60], [130, 90], [26, 110], [40, -100]], ox = 1330, oy = lerp(640, 370, rise); if (t > ev.c3_con - 0.2) { ctx.save(); ctx.translate(ox, oy); ctx.scale(1.5, 1.5); P.trace(ctx, [L[0], L[1], L[2], L[3], L[4], L[1]], rise * 1.2, C.gold2, 4, 0.8); L.slice(0, 5).forEach((p, i) => P.atom(ctx, p[0], p[1], (i ? 15 : 30) * P.pop(t, ev.c3_con + i * 0.1, 0.4), i ? C.cream : C.gold, 1, t * 0.5)); ctx.restore(); P.T(ctx, 'LYRA', ox + 270, oy, { size: 44, color: C.gold2, alpha: P.fin(t, ev.c3_con + 0.3, 0.4) }); }
    P.man(ctx, { x: 820, y: 948, s: 1.05, t, robe: 'tunic', col: C.sea2, arm: [-0.75, -0.8], nod: -0.25, k: P.fin(t, ev.c3_s5 + 0.2, 0.4), mouth: t > ev.c3_imp && t < ev.c3_cic - 0.3 ? P.talk(t) : 0 }); P.man(ctx, { x: 380, y: 948, s: 1.45, t, robe: 'toga', col: C.cream, trim: C.ox2, arm: t > ev.c3_ord - 1 ? [0.1, -1.1] : [1.2, -0.2], k: P.fin(t, ev.c3_s5 + 0.1, 0.4), mouth: t > ev.c3_cic + 0.4 ? P.talk(t) : 0, brow: 1 }); P.chip(ctx, 'CICERO', 300, 200, t, ev.c3_cic, { size: 48, color: C.ox2 });
    const k = P.pop(t, ev.c3_ord - 0.7, 0.4); if (k > 0) P.at(ctx, 870, 330, k, -0.015, () => { P.panel(ctx, -360, -100, 720, 200, { fill: C.cream }); P.fill(ctx, P.path([[-260, 96], [-200, 96], [-290, 170]]), C.cream); P.T(ctx, '“OF COURSE.', 0, -14, { size: 50 }); P.T(ctx, 'IT WAS ORDERED TO.”', 0, 54, { size: 50, color: C.ox2 }); }); P.source(ctx, 'Plutarch, Life of Caesar 59 (paraphrased)', t, ev.c3_ord);
  }, { in: { type: 'push', dir: 'left', dur: 0.5 } });

  // S6 — fourteen months later, the Ides of March (sober)
  P.shot(ev.c3_s6, (ctx, t) => {
    P.bg(ctx, t, { color: C.ox3, stars: 0, seed: 47, floor: 950, floorCol: C.ink }); for (let i = 0; i < 14; i++) { const k = P.pop(t, ev.c3_four - 0.5 + i * 0.09, 0.3); if (k <= 0) continue; P.at(ctx, 235 + (i % 14) * 111, 230, k, 0, () => { P.shape(ctx, P.rrect(-48, -48, 96, 96, 4), i === 13 ? C.ink : C.cream, { lw: 4 }); P.T(ctx, String(i + 1), 0, 16, { size: 44, color: i === 13 ? C.gold2 : C.ink }); }); } P.T(ctx, 'MONTHS WITH HIS NEW CALENDAR', 960, 345, { size: 36, color: C.cream2, alpha: P.fin(t, ev.c3_four, 0.5) });
    for (let i = 0; i < 4; i++) P.column(ctx, [180, 420, 1500, 1740][i], 948, 480, 84, C.black3); P.page(ctx, 960, 640, 1.35, 'MARCH', '15', { k: P.pop(t, ev.c3_mar - 0.1, 0.45), sub: '44 BC', col: C.ink }); const f = clamp((t - ev.c3_mar) / 1.3); if (t > ev.c3_mar) P.at(ctx, 1320, lerp(420, 926, f * f), 1, f * 1.4, () => { for (let i = 0; i < 9; i++) { const a = -2.9 + i * 0.32; P.at(ctx, Math.cos(a) * 60, Math.sin(a) * 40, 1, a + 1.9, () => P.fill(ctx, P.ell(0, 0, 19, 8), C.gold)); } });
    P.chip(ctx, "THE OLD START OF THE CONSULS' YEAR", 960, 905, t, ev.c3_cons - 0.2, { size: 38, color: C.gold });
  }, { in: { type: 'fade', dur: 0.5 } });
})();
