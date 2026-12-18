// Chapter 2 — The pigeon and the maybe. 1950s: the best way to keep an animal pecking · B. F. Skinner + Charles Ferster: pigeons in a
// box, peck the key, sometimes food · fixed count (every 10th peck): work, eat, short break · unpredictable count (3, 30…): fast, steady,
// and they kept going after the food stopped (variable-ratio schedule; Ferster & Skinner, Schedules of Reinforcement, 1957) ·
// variable reward = the feed: boring, boring, the funniest thing all week · EC: users can watch 500+ videos a day → 500 maybes.
(function () {
  const { U, G, P, SCORE: S, Data } = globalThis; const { clamp, lerp, ease } = U; const { ev } = S; const C = P.C;
  const W = G.W, H = G.H;
  P.cardShot('c2', 2, 'The pigeon and the maybe', (ctx, t) => { const t0 = S.CH.c2.t0; P.pigeon(ctx, 1790, 990, 0.7, t, { k: P.pop(t, t0 + 0.6, 0.5), peck: Math.max(0, Math.sin(t * 6)), flip: -1 }); });

  // cumulative-record chart (pecks over time): pts in 0..1, drawn to k
  const chart = (ctx, x, y, w, h, pts, k, { col = C.tomato, label = '', ticks = [] } = {}) => {
    P.panel(ctx, x - 30, y - h - 40, w + 60, h + 100, { fill: C.white, r: 16 });
    P.line(ctx, x, y, x + w, y, C.ink, 4); P.line(ctx, x, y, x, y - h, C.ink, 4);
    P.T(ctx, 'TIME →', x + w - 60, y + 40, { size: 22 }); P.T(ctx, 'PECKS', x + 10, y - h - 8, { size: 22, align: 'left' });
    if (label) P.T(ctx, label, x + w / 2, y - h - 8, { size: 26, color: col });
    const pp = pts.map(([a, b]) => [x + a * w, y - b * h]); P.trace(ctx, pp, k, col, 6);
    for (const tk of ticks) { if (tk > k) continue; const [px, py] = P.along(pp, tk / 1); P.line(ctx, px, py, px + 12, py + 14, C.ink, 4); }
  };
  P.along = (pts, k) => { let L = 0; const seg = []; for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(d); L += d; }
    let rem = L * clamp(k); for (let i = 1; i < pts.length; i++) { const d = seg[i - 1]; if (rem <= d) { const f = rem / (d || 1); return [lerp(pts[i - 1][0], pts[i][0], f), lerp(pts[i - 1][1], pts[i][1], f)]; } rem -= d; }
    return pts[pts.length - 1]; };

  // S1 — the 1950s lab: Skinner + Ferster, a pigeon in a box with a little key · peck → sometimes food
  P.shot(ev.c2_s1, (ctx, t) => {
    P.bg(ctx, t, { color: C.paper, stars: 8, seed: 21, dots: true });
    P.chip(ctx, '1950s', 960, 120, t, ev.c2_s1 + 0.2, { size: 40, color: C.mustard2 });
    P.cameo(ctx, 250, 420, 0.62, 'glasses', t, { k: P.fin(t, ev.c2_sk - 0.3, 0.5), name: 'B. F. SKINNER', sub: 'psychologist', nameT: ev.c2_sk, bg: C.sky });
    P.cameo(ctx, 1670, 420, 0.62, 'short', t, { k: P.fin(t, ev.c2_fe - 0.3, 0.5), name: 'CHARLES FERSTER', sub: 'psychologist', nameT: ev.c2_fe, bg: C.pink });
    const bk = P.pop(t, ev.c2_s1 + 0.5, 0.5);
    const pk = t > ev.c2_peck ? Math.max(0, Math.sin((t - ev.c2_peck) * 9)) : 0;
    const fed = t > ev.c2_food ? P.oc((t - ev.c2_food) / 0.5) : 0;
    P.skinnerBox(ctx, 960, 620, 1.05 * bk, t, { k: bk > 0 ? 1 : 0, light: t > ev.c2_key ? 0.6 + 0.4 * Math.sin(t * 4) : 0, food: fed, keyPress: pk });
    if (bk > 0.5) P.pigeon(ctx, 900, 700, 0.95, t, { peck: pk });
    P.chip(ctx, 'THE KEY', 1240, 380, t, ev.c2_key, { size: 30, color: C.white });
    P.plaque(ctx, 'SOMETIMES: FOOD', 960, 960, t, ev.c2_food, { size: 54, color: C.olive, fg: C.white });
    P.source(ctx, 'Ferster & Skinner, "Schedules of Reinforcement" (1957)', t, ev.c2_food + 0.4);
  }, { in: { type: 'fade', dur: 0.4 } });

  // S2 — fixed count: every 10th peck → food; work, eat, a little break (a staircase on the chart)
  P.shot(ev.c2_s2, (ctx, t) => {
    P.bg(ctx, t, { color: C.sky2, stars: 8, seed: 22 });
    P.plaque(ctx, 'FIXED: EVERY 10TH PECK', 560, 150, t, ev.c2_fixed, { size: 54, color: C.teal });
    const t0 = ev.c2_fixed + 0.2, rate = 5; const u = Math.max(0, t - t0);
    // a cycle: 10 pecks (2 s) → food + eat (0.6 s) → break (1.0 s)
    const cyc = 3.6, ph = u % cyc, n = Math.min(10, Math.floor(ph * rate) + 1), resting = ph > 2.6, eating = ph > 2.0 && ph <= 2.6;
    const pk = ph < 2.0 ? Math.max(0, Math.sin(ph * rate * Math.PI)) : eating ? Math.max(0, Math.sin(ph * 14)) * 0.6 : 0;
    P.skinnerBox(ctx, 560, 640, 0.9, t, { light: 0.5, food: eating ? 1 : 0, keyPress: ph < 2.0 ? pk : 0 });
    P.pigeon(ctx, 500, 710, 0.85, t, { peck: resting ? 0 : pk, happy: eating ? 1 : 0 });
    P.counter(ctx, { x: 560, y: 990, t, t0: t0 - 0.3, t1: t0 - 0.2, to: u > 0 ? n : 0, size: 64, sub: '', card: true, fmt: () => (u > 0 ? n : 0) + ' / 10' });
    if (resting && u > 0) { for (let i = 0; i < 3; i++) { const q = ((t * 0.9) + i / 3) % 1; P.T(ctx, 'z', 620 + q * 60 + i * 10, 540 - q * 120, { size: 30 + i * 10, alpha: 1 - q }); } }
    P.chip(ctx, 'EAT', 300, 420, t, ev.c2_ate, { size: 34, color: C.mustard2 }); P.chip(ctx, 'LITTLE BREAK', 820, 420, t, ev.c2_break, { size: 34, color: C.white });
    // staircase chart: steady climbs + flat pauses
    const steps = []; for (let i = 0; i < 4; i++) { steps.push([i * 0.25, i * 0.25]); steps.push([i * 0.25 + 0.16, i * 0.25 + 0.22]); steps.push([i * 0.25 + 0.25, i * 0.25 + 0.22]); }
    chart(ctx, 1150, 800, 600, 460, steps, P.oc((t - ev.c2_fixed) / 6), { col: C.teal, label: 'WORK · EAT · PAUSE' });
  }, { in: { type: 'push', dir: 'left', dur: 0.5 } });

  // S3 — unpredictable count (3, 30, …): fast, steady pecking — and they kept going after the food stopped
  P.shot(ev.c2_s3, (ctx, t) => {
    P.bg(ctx, t, { color: C.paper, stars: 10, seed: 23 });
    P.plaque(ctx, 'UNPREDICTABLE', 560, 150, t, ev.c2_unpred, { size: 64, color: C.tomato });
    const fast = t > ev.c2_fast; const rate = fast ? 13 : 6; const pk = Math.max(0, Math.sin((t - ev.c2_s3) * rate));
    const stop = t > ev.c2_stopped;
    // rewards land at irregular moments (seeded)
    const RW = [0.6, 1.1, 2.9, 3.3, 4.4, 6.1, 6.6, 8.0]; const lastR = RW.map((d) => ev.c2_s3 + d).filter((x) => x < t && (!stop || x < ev.c2_stopped)).pop();
    const fed = lastR ? 1 - clamp((t - lastR) / 0.5) : 0;
    P.skinnerBox(ctx, 560, 640, 0.9, t, { light: 0.6, food: fed, keyPress: pk });
    P.pigeon(ctx, 500, 710, 0.85, t, { peck: pk, happy: fed });
    P.chip(ctx, 'AFTER 3 PECKS', 340, 1000, t, ev.c2_three, { size: 30, color: C.white, t1: ev.c2_thirty + 1.5 });
    P.chip(ctx, 'AFTER 30', 760, 1000, t, ev.c2_thirty, { size: 30, color: C.white, t1: ev.c2_stopped });
    if (stop) P.plaque(ctx, 'FOOD STOPPED…', 560, 1000, t, ev.c2_stopped, { size: 44, color: C.ink, fg: C.paper, spark: false });
    // chart: a steep straight line with irregular reward ticks; keeps rising after the food stops
    const pts = [[0, 0], [0.62, 0.78], [1, 0.95]];
    chart(ctx, 1150, 800, 600, 460, pts, P.oc((t - ev.c2_unpred) / 7), { col: C.tomato, label: 'FAST · STEADY · NO PAUSE', ticks: [0.08, 0.13, 0.33, 0.38, 0.5, 0.66] });
    P.chip(ctx, 'KEPT GOING', 1500, 260, t, ev.c2_kept, { size: 34, color: C.mustard2 });
    P.source(ctx, 'Ferster & Skinner (1957): variable-ratio schedules', t, ev.c2_fast + 0.3);
  }, { in: { type: 'push', dir: 'left', dur: 0.5 } });

  // S4 — "variable reward": now your feed · swipe: boring · swipe: boring · swipe: the funniest thing all week · every swipe might
  P.shot(ev.c2_s4, (ctx, t) => {
    P.bg(ctx, t, { color: C.teal, stars: 14, seed: 24 });
    P.plaque(ctx, 'VARIABLE REWARD', 960, 140, t, ev.c2_var, { size: 74, color: C.mustard2, fg: C.ink });
    const sws = [ev.c2_sw1, ev.c2_sw2, ev.c2_sw3]; const nSw = sws.filter((x) => t > x).length; const lastSw = sws[Math.max(0, nSw - 1)];
    const later = t > ev.c2_never ? Math.floor((t - ev.c2_never) * 2.2) : 0;
    const scroll = (nSw + later - 1 + P.eio((t - (t > ev.c2_never ? ev.c2_never + later / 2.2 : lastSw)) / 0.35)) * 230;
    P.phone(ctx, 960, 620, 1.0, t, { k: P.pop(t, ev.c2_s4 + 0.3, 0.4), seed: 40, mode: (c) => {
      for (let i = -1; i < 60; i++) { const y = -276 + i * 230 - scroll; if (y < -520 || y > 320) continue;
        const funny = i === 2; const col = funny ? C.mustard2 : i < 2 ? C.grey : C.sky;
        P.shape(c, P.rrect(-122, y, 244, 206, 18), col, { lw: 3, off: [4, 3] });
        if (funny) { P.burst(c, -10, y + 96, 50, 86, { n: 12, col: C.tomato, rot: t, lw: 3 }); P.feedIcon(c, 'laugh', -10, y + 96, 0.9, t); }
        else if (i < 2) { P.T(c, 'meh', 0, y + 116, { size: 44, color: C.ink2 }); }
        else P.T(c, '?', 0, y + 130, { size: 110, color: C.white }); } } });
    P.thumb(ctx, 1080, 900, 0.85, nSw > 0 ? 1 - clamp((t - lastSw) / 0.35) : 0);
    P.chip(ctx, 'BORING', 520, 420, t, ev.c2_b1, { size: 40, color: C.white });
    P.chip(ctx, 'BORING', 520, 520, t, ev.c2_b2, { size: 40, color: C.white });
    P.plaque(ctx, 'THE FUNNIEST THING ALL WEEK!', 1450, 470, t, ev.c2_funny, { size: 40, color: C.tomato });
    P.plaque(ctx, 'EVERY SWIPE MIGHT', 1450, 900, t, ev.c2_might, { size: 52, color: C.white, fg: C.ink });
    P.goldie(ctx, { x: 340, y: 1060, s: 0.55, t, mood: t > ev.c2_funny ? 'surprise' : 'think', gesture: t > ev.c2_funny ? 'cheer' : 'idle', mouth: P.talk(t), k: P.fin(t, ev.c2_s4 + 0.6, 0.4), look: [1, -0.4] });
  }, { in: { type: 'wipe', dir: 'up', dur: 0.5 } });

  // S5 — the Commission: 500+ videos a day → 500 little maybes · why is a maybe so powerful? → inside the brain (and a myth)
  P.shot(ev.c2_s5, (ctx, t) => {
    P.bg(ctx, t, { color: C.paper, stars: 8, seed: 25 });
    P.counter(ctx, { x: 520, y: 300, t, t0: ev.c2_cnt0, t1: ev.c2_500 + 0.2, to: 500, size: 150, suffix: '+', sub: 'videos a user can watch in a day', subSize: 28, under: C.tomato });
    // a grid of 500 tiny cards filling, each a little "?"
    const x0 = 960, y0 = 170, cols = 25, cw = 34, chh = 34;
    const fillK = P.oc((t - ev.c2_cnt0) / Math.max(0.6, ev.c2_maybes - ev.c2_cnt0));
    for (let i = 0; i < 500; i++) { if (i / 500 > fillK) break; const x = x0 + (i % cols) * cw, y = y0 + Math.floor(i / cols) * chh; const lit = t > ev.c2_maybes && ((i * 7 + Math.floor(t * 6)) % 23 === 0);
      P.fill(ctx, P.rrect(x, y, cw - 6, chh - 6, 5), lit ? C.mustard2 : [C.teal, C.sky, C.pink, C.olive][i % 4], 0.9); if (t > ev.c2_maybes) P.T(ctx, '?', x + 14, y + 23, { size: 20, color: C.white, alpha: 0.9 }); }
    P.plaque(ctx, '500 LITTLE MAYBES', 520, 640, t, ev.c2_maybes, { size: 54, color: C.mustard2, fg: C.ink });
    // the brain (zoom target)
    const bk = P.pop(t, ev.c2_brain, 0.5); if (bk > 0) P.at(ctx, 520, 880, bk, 0, () => { P.shape(ctx, P.blob(0, 0, 150, 100, 9, 9, 0.12), C.pink, { lw: 5 });
      for (let i = 0; i < 5; i++) P.stroke(ctx, (c) => { c.beginPath(); c.moveTo(-120 + i * 55, -60); c.quadraticCurveTo(-90 + i * 55, 0, -120 + i * 55, 60); }, C.tomato2, 4, 0.7); });
    P.stamp(ctx, 'MYTH AHEAD', 860, 960, t, ev.c2_myth, { size: 44 });
    P.source(ctx, 'European Commission, TikTok DSA decision, 17 Dec 2026', t, ev.c2_500 + 0.3);
  }, { in: { type: 'push', dir: 'left', dur: 0.5 } });
})();
