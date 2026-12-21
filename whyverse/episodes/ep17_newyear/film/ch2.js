// Chapter 2 — The war that couldn't wait. Years named after two consuls, who took office on 15 March · Segeda builds a wall, Rome says
// stop · Nobilior can't take office until March → for 153 BC the start moves ~10 weeks forward to 1 January · ambush, 6,000 Romans
// killed (sober) · Numantia: his own elephants charge through his lines · the date stayed · the calendar around it falls apart.
(function () {
  const { U, G, P, SCORE: S } = globalThis; const { clamp, lerp, ease } = U; const { ev } = S; const C = P.C; const W = G.W, H = G.H;
  P.cardShot('c2', 2, "The war that couldn't wait", (ctx, t) => { const k = 1 - P.eio((t - ev.c2_hook.t + 0.4) / 0.4); for (let i = 0; i < 4; i++) P.man(ctx, { x: 1050 + i * 210 + (t - S.CH.c2.t0) * 40, y: 1010, s: 0.72, t: t + i * 0.3, walk: 1.4, robe: 'armor', hat: 'helmet', col: i % 2 ? C.sea2 : C.ox, hold2: P.spear, arm2: [0.4, -0.5], k: P.pop(t, S.CH.c2.t0 + 0.4 + i * 0.1, 0.4) * k }); });

  // S1 — a year is named after its two consuls; they start on 15 March
  P.shot(ev.c2_s1, (ctx, t) => {
    P.bg(ctx, t, { color: C.clay, stars: 8, seed: 31, floor: 940 }); P.temple(ctx, 640, 938, 1.25, { n: 8, k: clamp((t - ev.c2_s1) / 1.1), label: 'ROMA' });
    const nk = P.pop(t, ev.c2_s1 + 0.3, 0.4); if (nk > 0 && t < ev.c2_cons) P.at(ctx, 640, 300, nk, 0, () => { P.panel(ctx, -240, -70, 480, 140); P.T(ctx, 'YEAR 154?', 0, 22, { size: 64 }); P.strike(ctx, -220, 40, 220, -40, t, ev.c2_num); });
    const two = [[480, 'OPIMIVS', C.ox2, 1], [800, 'POSTVMIVS', C.sea2, -1]]; two.forEach(([x, n, col, d], i) => { P.man(ctx, { x, y: 936, s: 1.35, t: t + i, dir: d, robe: 'toga', col: C.cream, trim: col, hat: 'laurel', arm: [0.95, -0.15], k: P.fin(t, ev.c2_cons - 0.2 + i * 0.15, 0.4) }); P.chip(ctx, n, x + (i ? 60 : -60), 300, t, ev.c2_cons + 0.15 + i * 0.2, { size: 42, color: C.ink, fg: C.gold2, sub: 'consul', subSize: 28 }); });
    P.chip(ctx, 'THEIR NAMES = THE YEAR', 640, 180, t, ev.c2_twelve, { size: 44 });
    P.page(ctx, 1490, 540, 1.75, 'MARCH', '15', { k: P.pop(t, ev.c2_mar - 0.1, 0.45), rot: 0.03, sub: 'first day in office' }); P.sparkle(ctx, 1490, 540, t, ev.c2_mar, { r: 380, n: 14, colors: [C.gold, C.ox2] });
  }, { in: { type: 'fade', dur: 0.4 } });

  // S2 — the map: Rome, Spain, Segeda
  P.shot(ev.c2_s2, (ctx, t) => {
    const v = P.lv({ lon: 7, lat: 42, z: 58 }, { lon: 1.5, lat: 41.4, z: 92 }, P.eio((t - ev.c2_spain + 0.4) / 1.4)); P.map(ctx, t, v, { hi: { Italy: C.ox2, Spain: t > ev.c2_spain ? C.gold : C.clay } });
    let q = P.ll(v, 12.5, 41.9); P.pin(ctx, q[0], q[1], t, ev.c2_s2 + 0.35, 'ROME', { size: 42 }); q = P.ll(v, -1.52, 41.3); P.pin(ctx, q[0], q[1], t, ev.c2_seg, 'SEGEDA', { size: 46, col: C.ink }); P.plaque(ctx, 'TROUBLE', 400, 200, t, ev.c2_troub, { size: 70, color: C.ink, fg: C.gold2 });
  }, { in: { type: 'push', dir: 'left', dur: 0.5 } });

  // S2b — the wall grows; STOP / NO
  P.shot(ev.c2_s2b, (ctx, t) => {
    P.bg(ctx, t, { color: C.cream, stars: 8, seed: 32, floor: 940, disc: { x: 1300, y: 420, r: 460 } }); const k = clamp((t - ev.c2_s2b) / (ev.c2_no + 0.6 - ev.c2_s2b)); P.wall(ctx, 1370, 938, 850, 9, k); P.chip(ctx, 'SEGEDA', 1370, 880, t, ev.c2_s2b + 0.2, { size: 40, color: C.ink, fg: C.gold2 });
    for (let i = 0; i < 3; i++) P.man(ctx, { x: 1160 + i * 210, y: 938 - 44 * Math.max(0, Math.min(9, k * 9.55 - 0.9)) - 4, s: 0.6, t: t + i, dir: -1, robe: 'tunic', col: [C.sea2, C.ox, C.gold3][i], beard: C.clay4, arm: t > ev.c2_no ? [-0.9, -1.3] : [0.6 + 0.4 * Math.sin(t * 7 + i), -0.3], arm2: t > ev.c2_no ? [-2.2, -1.8] : [1.8, 1.2] });
    P.man(ctx, { x: 390, y: 938, s: 1.4, t, robe: 'toga', col: C.white, trim: C.ox2, arm: t > ev.c2_stop - 0.2 ? [-0.1, -0.15] : [1.0, 0.4], mouth: t > ev.c2_stop && t < ev.c2_stop + 0.5 ? 1 : 0, k: P.fin(t, ev.c2_s2b, 0.3) }); P.plaque(ctx, 'STOP.', 560, 220, t, ev.c2_stop, { size: 110, color: C.ox2 }); P.plaque(ctx, 'NO.', 1370, 190, t, ev.c2_no, { size: 120, color: C.ink, fg: C.gold2, rot: 0.04 });
    if (t > ev.c2_war - 1.3) for (let i = 0; i < 5; i++) P.man(ctx, { x: lerp(-520, 700, clamp((t - ev.c2_war + 1.3) / 2)) - i * 120, y: 1000, s: 0.95, t: t + i * 0.2, walk: 1.6, robe: 'armor', hat: 'helmet', hold2: P.spear, arm2: [0.4, -0.5] });
  }, { in: { type: 'wipe', dir: 'left', dur: 0.45 } });

  // S3 — Nobilior waits; the start of the year slides ten weeks to the left
  P.shot(ev.c2_s3, (ctx, t) => {
    P.bg(ctx, t, { color: C.ink, stars: 12, seed: 33, floor: 950 }); const mv = P.eio((t - ev.c2_move) / 1.3);
    P.man(ctx, { x: 270, y: 948, s: 1.4, t, robe: 'armor', hat: 'helmet', hold: P.spear, arm: [0.5, -0.2], arm2: t < ev.c2_move ? [1.9, 0.6 + 0.3 * Math.sin(t * 10)] : [3.6, 4.4], k: P.fin(t, ev.c2_s3 + 0.1, 0.4) }); P.chip(ctx, 'Q. FVLVIVS NOBILIOR', 390, 190, t, ev.c2_nob, { size: 42, sub: 'the new commander', subSize: 30 });
    // strip of weeks Jan..Mar
    const X = (d) => 640 + d * 11.6; const y = 600; const sk = P.fin(t, ev.c2_s3 + 0.35, 0.4); if (sk > 0) { ctx.save(); ctx.globalAlpha *= sk; [['JANVARY', 0, 31], ['FEBRVARY', 31, 28], ['MARCH', 59, 31]].forEach(([n, a, d], i) => { P.shape(ctx, P.rrect(X(a), y, d * 11.6 - 6, 130, 4), [C.cream, C.clay2, C.cream][i], { lw: 4 }); P.T(ctx, n, X(a + d / 2), y + 84, { size: 46 }); });
      for (let w = 0; w < 10; w++) { const on = t > ev.c2_ten - 0.4 + w * 0.09 && mv > 0; if (on) { P.shape(ctx, P.rrect(X(3 + w * 7.1), y + 150, 72, 44, 4), C.gold, { lw: 3 }); P.T(ctx, String(10 - w), X(3 + w * 7.1) + 36, y + 184, { size: 28 }); } } if (t > ev.c2_ten) P.T(ctx, 'ABOUT TEN WEEKS EARLIER', X(40), y + 260, { size: 42, color: C.gold2, alpha: P.fin(t, ev.c2_ten, 0.4) });
      const px = X(lerp(73, 0.5, mv)); P.fill(ctx, P.path([[px, y - 4], [px - 40, y - 84], [px + 40, y - 84]]), C.ox2); P.panel(ctx, px - 170, y - 210, 340, 124, { fill: C.ox2, line: C.cream }); P.T(ctx, mv > 0.98 ? 'JANUARY 1' : mv > 0 ? '« « «' : 'MARCH 15', px, y - 130, { size: 48, color: C.white }); P.T(ctx, 'YEAR STARTS', px, y - 232, { size: 32, color: C.cream }); ctx.restore(); }
    P.chip(ctx, 'THE SENATE: NO WAITING', 1480, 200, t, ev.c2_wait, { size: 36, color: C.ox2 }); P.plaque(ctx, '153 BC', 890, 190, t, ev.c2_y153, { size: 70, color: C.gold, fg: C.ink }); P.sparkle(ctx, X(1), y, t, ev.c2_jan, { r: 300, n: 16, colors: [C.gold, C.cream, C.ox2] });
  }, { in: { type: 'push', dir: 'left', dur: 0.5 } });

  // S4 — did the hurry pay off? the ambush (sober)
  P.shot(ev.c2_s4, (ctx, t) => {
    P.bg(ctx, t, { color: C.clay, stars: 4, seed: 34 }); const am = clamp((t - ev.c2_amb) / 0.5); const dim = P.fin(t, ev.c2_amb, 1.2);
    P.chip(ctx, 'DID THE HURRY PAY OFF?', 960, 160, t, ev.c2_pay, { size: 50, t1: ev.c2_amb }); P.plaque(ctx, 'NOT AT ALL', 960, 270, t, ev.c2_not, { size: 64, color: C.ink, fg: C.gold2, t1: ev.c2_amb });
    P.fill(ctx, (c) => { c.beginPath(); c.moveTo(0, 620); c.quadraticCurveTo(480, 330, 960, 640); c.quadraticCurveTo(1460, 360, 1920, 560); c.lineTo(1920, 1080); c.lineTo(0, 1080); }, C.clay3); for (let i = 0; i < 16; i++) { const x = 90 + i * 118, up = P.oc((t - ev.c2_amb - (i % 5) * 0.06) / 0.4); if (up > 0) P.at(ctx, x, 720 - 250 * Math.sin(clamp((x % 960) / 960) * Math.PI) * 0.62 + (1 - up) * 130, 0.62, (i % 2 ? 0.1 : -0.1), () => { P.man(ctx, { x: 0, y: 200, s: 0.9, t: t + i, dir: x < 960 ? 1 : -1, robe: 'tunic', col: C.black3, hold: P.spear, arm: [-0.4, -0.7], beard: C.ink }); }); }
    P.fill(ctx, (c) => { c.beginPath(); c.moveTo(0, 790); c.quadraticCurveTo(500, 700, 980, 790); c.quadraticCurveTo(1480, 720, 1920, 780); c.lineTo(1920, 1080); c.lineTo(0, 1080); }, C.clay4);
    const stop = Math.min(t, ev.c2_amb + 0.1); for (let i = 0; i < 8; i++) P.man(ctx, { x: 60 + i * 150 + (stop - ev.c2_s4) * 80, y: 960 + (i % 2) * 18, s: 0.72, t: stop + i * 0.3, walk: t < ev.c2_amb ? 1.3 : 0, robe: 'armor', hat: 'helmet', fg: C.ink, ic: C.cream, hold2: P.spear, arm2: [0.4, -0.5] });
    if (dim > 0) { ctx.fillStyle = P.rgba(C.ink, 0.62 * dim); ctx.fillRect(0, 0, W, H); } P.plaque(ctx, 'AMBUSH', 960, 250, t, ev.c2_amb, { size: 92, color: C.ox3, spark: false, t1: ev.c2_six - 0.2 }); P.counter(ctx, { x: 960, y: 500, t, t0: ev.c2_six, t1: ev.c2_six + 1.0, from: 0, to: 6000, size: 190, sub: 'Romans killed, by the ancient account', subSize: 40, fill: C.cream, under: C.cream2 });
  }, { in: { type: 'fade', dur: 0.4 } });

  // S5 — Numantia: the elephants panic and turn around
  P.shot(ev.c2_s5, (ctx, t) => {
    P.bg(ctx, t, { color: C.cream, stars: 6, seed: 35, floor: 950, disc: { x: 1500, y: 300, r: 380 } }); P.wall(ctx, 1660, 948, 420, 8, 1); P.chip(ctx, 'NUMANTIA', 1660, 520, t, ev.c2_num2, { size: 46, color: C.ink, fg: C.gold2 });
    const pn = P.fin(t, ev.c2_panic, 0.4), ch = Math.max(0, t - ev.c2_charge + 0.3); for (let i = 0; i < 2; i++) { const x0 = 930 + i * 330, x = lerp(x0 - 700, x0, P.oc((t - ev.c2_ele + 0.7) / 1.0)) - ch * ch * 95 - ch * 190; P.elephant(ctx, x, 948, 0.98 - i * 0.1, t + i, { dir: pn > 0.5 ? -1 : 1, walk: ch > 0 ? 2.0 : t < ev.c2_ele + 0.3 ? 1 : 0.15, panic: pn, tower: true, seed: i, fg: C.ink, ic: C.cream }); }
    for (let i = 0; i < 6; i++) { const f = ch * ch * 60 + ch * 190; P.man(ctx, { x: 560 - i * 95 - f, y: 1000 + (i % 2) * 14, s: 0.8, t: t + i * 0.27, dir: ch > 0 ? -1 : 1, walk: ch > 0 ? 2.8 : 0, lean: ch > 0 ? 0.14 : 0, robe: 'armor', hat: 'helmet', arm: ch > 0 ? [-0.7, -1.2] : [0.4, -0.5], arm2: ch > 0 ? [-2.4, -1.6] : [1.9, 1.5], hold: ch > 0 ? null : P.spear }); }
    for (const [i, x] of [[0, 760], [1, 1100]]) { const k = P.pop(t, ev.c2_panic + i * 0.15, 0.3); if (k > 0 && ch < 0.7) P.T(ctx, '!', x, 480, { size: 150 * k, color: C.ox2 }); } if (ch > 0) for (let i = 0; i < 12; i++) { const q = (ch * 1.3 + i * 0.13) % 1; P.circ(ctx, 1200 - ch * 420 + i * 60, 940 - q * 60, 18 + q * 34, C.cream3, 0.7 * (1 - q)); }
    P.plaque(ctx, 'WRONG WAY', 960, 230, t, ev.c2_charge, { size: 90, color: C.ox2 });
  }, { in: { type: 'push', dir: 'left', dur: 0.5 } });

  // S6 — the campaign failed, the date stayed
  P.shot(ev.c2_s6, (ctx, t) => {
    P.bg(ctx, t, { color: C.ink, stars: 14, seed: 36, floor: 950 }); const p = P.fin(t, ev.c2_two - 0.3, 0.6);
    ctx.save(); ctx.globalAlpha *= 1 - p * 0.75; P.at(ctx, 420, 780, 1, 0, () => { P.shield(ctx, 0, 0, 170, C.ox, 0); const q = P.oc((t - ev.c2_dis) / 0.3); P.trace(ctx, [[-40, -170], [20, -70], [-30, 0], [40, 80], [0, 170]], q, C.ink, 16); }); P.at(ctx, 660, 900, 1, 1.35, () => P.spear(ctx)); ctx.restore(); P.chip(ctx, 'THE CAMPAIGN: FAILED', 450, 480, t, ev.c2_s6 + 0.3, { size: 40, color: C.ox3 });
    P.page(ctx, 1000, 520, 1.6, 'JANUARY', '1', { k: P.pop(t, ev.c2_s6 + 0.5, 0.4) }); P.plaque(ctx, 'STAYED', 1000, 850, t, ev.c2_stay, { size: 72, color: C.gold, fg: C.ink });
    P.counter(ctx, { x: 1560, y: 330, t, t0: ev.c2_two, t1: ev.c2_two + 1.4, from: 0, to: 2000, suffix: '+', size: 130, sub: 'years later', subSize: 40 }); if (p > 0) { ctx.save(); ctx.globalAlpha *= p; P.clock(ctx, 1560, 640, 140, 11, 59 + clamp((t - ev.c2_you) / 1.5)); ctx.restore(); P.crowd(ctx, t, 946, 4, { up: P.fin(t, ev.c2_you, 0.4), s: 0.42, x0: 1330, x1: 1790 }); } P.firework(ctx, 1400, 530, t, ev.c2_one, 120, C.gold, 2); P.firework(ctx, 1750, 560, t, ev.c2_one + 0.2, 120, C.ox2, 3);
  }, { in: { type: 'fade', dur: 0.4 } });

  // S7 — the calendar around it is falling apart
  P.shot(ev.c2_s7, (ctx, t) => {
    P.bg(ctx, t, { color: C.clay, stars: 8, seed: 37, floor: 940 }); const f = Math.max(0, t - ev.c2_fall); P.tablet(ctx, 960, 480, 1.25, { title: 'THE ROMAN CALENDAR', n: 28, k: P.fin(t, ev.c2_s7, 0.35), rot: 0.02 * Math.sin(t * 2) + Math.min(0.12, f * 0.06), gone: (d) => (f - P.H(d, 8) * 1.2) / 1.1 }); const q = P.oc(f / 0.5); P.trace(ctx, [[780, 200], [880, 330], [840, 420], [980, 520], [930, 640], [1080, 760]], q, C.ink, 13); P.trace(ctx, [[840, 420], [700, 480], [650, 600]], P.oc((f - 0.3) / 0.4), C.ink, 10); P.janus(ctx, { x: 330, y: 938, s: 1.15, t, gesture: 'shrug', gt: ev.c2_prob, brow: 1, mouth: 0 });
  }, { in: { type: 'push', dir: 'left', dur: 0.4 } });
})();
