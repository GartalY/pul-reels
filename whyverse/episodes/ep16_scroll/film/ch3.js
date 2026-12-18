// Chapter 3 — The wanting chemical. Myth: dopamine = the pleasure chemical · Wolfram Schultz (1980s–90s) recorded dopamine cells in
// monkeys: a surprise drop of juice → a burst · after learning a light predicts juice → burst at the light, barely at the juice ·
// light but no juice → a dip below normal · dopamine tracks surprise (reward prediction error; Schultz, Dayan & Montague, Science 1997)
// · Kent Berridge: mice with extra dopamine worked harder to reach something sweet but didn't "like" it more (Peciña et al. 2003) ·
// the 1 a.m. feeling explained: wanting without liking; a feed is a surprise machine · attention vs a goldfish?
(function () {
  const { U, G, P, SCORE: S, Data } = globalThis; const { clamp, lerp, ease } = U; const { ev } = S; const C = P.C;
  const W = G.W, H = G.H;
  P.cardShot('c3', 3, 'The wanting chemical', (ctx, t) => { const t0 = S.CH.c3.t0; const k = P.pop(t, t0 + 0.6, 0.5); if (k > 0) P.at(ctx, 1790, 980, k * 0.7, 0.05, () => { P.shape(ctx, P.ell(0, 0, 120, 70), C.pink, { lw: 4 }); P.T(ctx, 'DOPAMINE', 0, 12, { size: 34 }); }); });

  // a recording strip: absolute window [a,b]; events [{at, kind:'burst'|'dip'}]; spikes drawn up to the sweeping cursor
  const strip = (ctx, x, y, w, t, a, b, evs, { label = '', col = C.ink, h = 120 } = {}) => {
    P.panel(ctx, x - 24, y - h - 40, w + 48, h + 80, { fill: C.white, r: 14 });
    if (label) P.T(ctx, label, x, y - h - 10, { size: 24, align: 'left', color: C.ink2 });
    const cur = clamp((t - a) / (b - a)); const xc = x + w * cur;
    P.line(ctx, x, y, xc, y, col, 3);
    const span = b - a;
    for (let i = 0; i < 400; i++) { const st = a + i * 0.21 + (P.H(i, Math.round(a * 10)) - 0.5) * 0.16; if (st > b) break; if (st > t) break;
      if (evs.some((e) => e.kind === 'dip' && st > e.at && st < e.at + 0.6)) continue; const px = x + w * (st - a) / span; P.line(ctx, px, y, px, y - h * 0.45, col, 3); }
    for (const e of evs) { if (e.kind !== 'burst' || e.at > t) continue; for (let j = 0; j < 9; j++) { const st = e.at + j * 0.035; if (st > t) break; const px = x + w * (st - a) / span; P.line(ctx, px, y, px, y - h * (0.8 + 0.2 * P.H(j, 3)), C.tomato, 4); }
      P.atom(ctx, x + w * (e.at + 0.15 - a) / span, y - h - 6, 18 * P.pop(t, e.at, 0.3), C.tomato, 1, 0); }
    for (const e of evs) { if (e.kind !== 'dip' || e.at > t) continue; const p0 = x + w * (e.at - a) / span, p1 = Math.min(xc, x + w * (e.at + 0.6 - a) / span); if (p1 > p0) P.fill(ctx, P.rrect(p0, y + 6, p1 - p0, 12, 6), C.sky); }
    P.line(ctx, xc, y + 14, xc, y - h - 4, C.tomato, 2, 0.6);
  };
  const spout = (ctx, x, y, t, drip, { k = 1 } = {}) => { if (k <= 0.01) return; P.line(ctx, x, y - 260, x, y - 40, C.ink, 10); P.line(ctx, x, y - 260, x - 80, y - 260, C.ink, 10);
    P.shape(ctx, P.rrect(x - 130, y - 330, 120, 90, 16), C.orange, { lw: 4 }); P.T(ctx, 'JUICE', x - 70, y - 274, { size: 24, color: C.white });
    if (drip > 0 && drip < 1) P.drop(ctx, x, y - 30 + drip * 120, 0.9, C.orange); };

  // S1 — Wolfram Schultz listened in on dopamine cells in monkeys: a surprise drop of juice → a burst
  P.shot(ev.c3_s1, (ctx, t) => {
    P.bg(ctx, t, { color: C.paper, stars: 8, seed: 31 });
    P.chip(ctx, '1980s – 90s', 300, 140, t, ev.c3_80, { size: 38, color: C.mustard2 });
    P.cameo(ctx, 300, 470, 0.7, 'bald', t, { k: P.fin(t, ev.c3_s1 + 0.3, 0.5), name: 'WOLFRAM SCHULTZ', sub: 'neuroscientist', nameT: ev.c3_ws, bg: C.sky });
    const dr = clamp((t - ev.c3_juice + 0.35) / 0.45);
    P.monkey(ctx, 960, 640, 1.25, t, { k: P.pop(t, ev.c3_s1 + 0.4, 0.5), happy: t > ev.c3_juice ? 1 : 0, sip: dr, look: 0.4 });
    spout(ctx, 1080, 520, t, dr, { k: P.fin(t, ev.c3_s1 + 0.6, 0.3) });
    strip(ctx, 1300, 420, 470, t, ev.c3_cells - 0.5, ev.c3_burst + 2.5, [{ at: ev.c3_juice, kind: 'burst' }], { label: 'DOPAMINE CELL' });
    P.chip(ctx, 'SURPRISE JUICE', 1530, 560, t, ev.c3_juice, { size: 32, color: C.orange, fg: C.white });
    P.plaque(ctx, 'BURST!', 1530, 700, t, ev.c3_burst, { size: 70, color: C.tomato });
    P.source(ctx, 'Schultz, Dayan & Montague, Science (1997)', t, ev.c3_burst + 0.3);
  }, { in: { type: 'fade', dur: 0.4 } });

  // S2 — after learning: a light comes on just before the juice → the burst at the LIGHT, barely at the juice · "moved to the promise"
  P.shot(ev.c3_s2, (ctx, t) => {
    P.bg(ctx, t, { color: C.night, stars: 18, seed: 32 });
    const lightOn = t > ev.c3_light && t < ev.c3_light + 1.2 ? 1 : t > ev.c3_atlight - 0.1 && t < ev.c3_atlight + 1.0 ? 1 : 0;
    P.bulb(ctx, 700, 260, 1.0, lightOn, { k: P.pop(t, ev.c3_s2 + 0.2, 0.4) });
    const dr = clamp((t - ev.c3_juice2 + 0.3) / 0.45);
    P.monkey(ctx, 700, 760, 1.0, t, { happy: t > ev.c3_light ? 1 : 0, sip: dr, look: lightOn ? 0 : 0.5 });
    spout(ctx, 810, 640, t, dr);
    const a = ev.c3_s2 + 0.2, b = ev.c3_promise + 1.5;
    strip(ctx, 1150, 450, 600, t, a, b, [{ at: ev.c3_light + 0.05, kind: 'burst' }, { at: ev.c3_atlight + 0.05, kind: 'burst' }], { label: 'DOPAMINE CELL', col: C.ink });
    // markers: light ✓ juice (barely)
    const mx = (tt) => 1150 + 600 * (tt - a) / (b - a);
    if (t > ev.c3_light) P.T(ctx, 'light', mx(ev.c3_light), 520, { size: 26, color: C.mustard2 });
    if (t > ev.c3_juice2) P.T(ctx, 'juice', mx(ev.c3_juice2 + 0.3), 520, { size: 26, color: C.orange });
    P.chip(ctx, 'BARELY AT THE JUICE', 1450, 650, t, ev.c3_barely, { size: 32, color: C.white });
    P.plaque(ctx, 'THE BURST MOVED TO THE PROMISE', 1150 + 300, 850, t, ev.c3_promise, { size: 42, color: C.mustard2, fg: C.ink });
  }, { in: { type: 'push', dir: 'left', dur: 0.5 } });

  // S3 — light, but no juice → the cells go quiet, below normal · not pleasure: surprise (better or worse than expected?)
  P.shot(ev.c3_s3, (ctx, t) => {
    P.bg(ctx, t, { color: C.paper, stars: 8, seed: 33 });
    const lightOn = t > ev.c3_light3 && t < ev.c3_light3 + 1.4 ? 1 : 0;
    P.bulb(ctx, 380, 250, 0.8, lightOn);
    P.monkey(ctx, 380, 700, 0.85, t, { happy: t > ev.c3_light3 && t < ev.c3_nojuice ? 1 : 0, look: 0.6 });
    const nk = P.pop(t, ev.c3_nojuice, 0.3); if (nk > 0) P.at(ctx, 560, 470, nk, 0, () => { P.drop(ctx, 0, 0, 1.4, C.grey); P.line(ctx, -40, -40, 40, 40, C.tomato, 8); P.line(ctx, 40, -40, -40, 40, C.tomato, 8); });
    const a = ev.c3_s3 + 0.2, b = ev.c3_below + 2.2;
    strip(ctx, 760, 330, 520, t, a, b, [{ at: ev.c3_light3 + 0.05, kind: 'burst' }, { at: ev.c3_quiet - 0.2, kind: 'dip' }], { label: 'DOPAMINE CELL' });
    P.chip(ctx, 'QUIET · BELOW NORMAL', 1020, 440, t, ev.c3_below, { size: 30, color: C.sky });
    // the scale: better / as expected / worse
    const sk = P.fin(t, ev.c3_surprise - 0.2, 0.4);
    if (sk > 0) { ctx.save(); ctx.globalAlpha *= sk; P.panel(ctx, 1360, 220, 440, 620, { fill: C.white });
      P.T(ctx, 'IS IT…', 1580, 290, { size: 34, color: C.ink2 });
      const rows = [['BETTER THAN EXPECTED', '▲ BURST', C.tomato, ev.c3_better], ['AS EXPECTED', '— NOTHING', C.ink2, ev.c3_better + 0.4], ['WORSE', '▼ DIP', C.teal, ev.c3_worse]];
      rows.forEach(([a1, b1, col, t0], i) => { const q = P.pop(t, t0, 0.35); if (q <= 0) return; P.at(ctx, 1580, 400 + i * 150, q, 0, () => { P.T(ctx, a1, 0, 0, { size: 28 }); P.T(ctx, b1, 0, 50, { size: 40, color: col }); }); });
      ctx.restore(); }
    // "pleasure" crossed → SURPRISE
    const pk = P.pop(t, ev.c3_notpl - 0.3, 0.35); if (pk > 0) P.at(ctx, 1000, 700, pk, -0.03, () => { P.panel(ctx, -170, -50, 340, 100, { fill: C.white }); P.T(ctx, 'PLEASURE', 0, 16, { size: 44, color: C.ink2 }); const x = P.oc((t - ev.c3_notpl) / 0.3); P.line(ctx, -160, 0, lerp(-160, 160, x), 0, C.tomato, 9); });
    P.plaque(ctx, 'SURPRISE', 1000, 880, t, ev.c3_surprise, { size: 80, color: C.tomato });
  }, { in: { type: 'push', dir: 'left', dur: 0.5 } });

  // S4 — Kent Berridge: mice with extra dopamine worked harder to reach something sweet, but didn't enjoy it more · WANTING ≠ LIKING
  P.shot(ev.c3_s4, (ctx, t) => {
    P.bg(ctx, t, { color: C.mustard2, stars: 10, seed: 34 });
    P.cameo(ctx, 250, 330, 0.55, 'short', t, { k: P.fin(t, ev.c3_kb - 0.3, 0.5), name: 'KENT BERRIDGE', sub: 'psychologist', nameT: ev.c3_kb, bg: C.pink });
    // two lanes: normal mouse vs extra dopamine; the sweet at the end
    const run = (lane, speed, col, lab) => { const y = 470 + lane * 230; P.fill(ctx, P.rrect(560, y - 20, 1100, 40, 20), C.paper, 0.85); P.T(ctx, lab, 560, y - 40, { size: 26, align: 'left' });
      const u = clamp((t - ev.c3_harder + 0.6) * speed / 5); const x = lerp(620, 1520, P.eio(u)); P.sweet(ctx, 1600, y - 10, 0.8);
      P.mouse(ctx, x, y + 10, 1.05, t, { k: P.pop(t, ev.c3_mice - 0.2 + lane * 0.15, 0.4), run: u < 1 && t > ev.c3_harder - 0.6 ? 1 : 0, col, happy: u >= 1 ? 1 : 0 }); return u; };
    run(0, 1.0, '#B9B4AA', 'NORMAL MOUSE'); run(1, 2.2, '#C9A7C2', 'EXTRA DOPAMINE');
    P.chip(ctx, 'WORKS HARDER', 1150, 620, t, ev.c3_harder + 0.3, { size: 30, color: C.white });
    // liking meters: equal
    const lk = P.fin(t, ev.c3_enjoy - 0.2, 0.4); if (lk > 0) { ctx.save(); ctx.globalAlpha *= lk; P.T(ctx, 'ENJOYS THE TASTE:', 1100, 940, { size: 30, align: 'right' });
      for (let i = 0; i < 2; i++) { P.panel(ctx, 1130 + i * 300, 900, 260, 60, { fill: C.white, r: 30 }); P.fill(ctx, P.rrect(1140 + i * 300, 910, 160 * P.oc((t - ev.c3_enjoy) / 0.6), 40, 20), C.olive); P.T(ctx, i ? 'EXTRA' : 'NORMAL', 1260 + i * 300, 1000, { size: 22 }); }
      ctx.restore(); }
    P.plaque(ctx, 'MORE WANTING', 760, 990, t, ev.c3_wanting, { size: 46, color: C.tomato, t1: 1e9 });
    P.plaque(ctx, 'NOT MORE LIKING', 1300, 160, t, ev.c3_liking, { size: 50, color: C.ink, fg: C.paper });
    P.source(ctx, 'Berridge lab: Peciña et al., J. Neurosci. (2003)', t, ev.c3_liking + 0.4);
  }, { in: { type: 'wipe', dir: 'up', dur: 0.5 } });

  // S5 — 1 a.m., explained: you can want the next video without liking this one · wanting runs on surprises · a feed = a surprise machine
  P.shot(ev.c3_s5, (ctx, t) => {
    P.bg(ctx, t, { color: C.night, stars: 0, seed: 35 });
    ctx.save(); ctx.translate(-260, 120); ctx.scale(0.8, 0.8); P.bedroom(ctx, t, { clock: '1:00' }); P.phone(ctx, 990, 380, 0.42, t, { scroll: t * 160, seed: 3, rot: 0.25, glow: 0.6 }); ctx.restore();
    // two meters
    const mk = P.fin(t, ev.c3_s5 + 0.3, 0.4);
    const meter = (x, lab, val, col) => { P.panel(ctx, x - 40, 150, 80, 440, { fill: C.white, r: 40 }); const h = 400 * val; P.fill(ctx, P.rrect(x - 24, 570 - h, 48, h, 24), col); P.T(ctx, lab, x, 650, { size: 30, color: C.paper }); };
    if (mk > 0) { ctx.save(); ctx.globalAlpha *= mk; meter(1380, 'WANTING', lerp(0.3, 0.95, P.oc((t - ev.c3_want) / 0.8)), C.tomato); meter(1640, 'LIKING', lerp(0.5, 0.2, P.oc((t - ev.c3_without) / 0.8)), C.olive); ctx.restore(); }
    const qk = P.pop(t, ev.c3_runs, 0.4); if (qk > 0) for (let i = 0; i < 5; i++) P.T(ctx, '?', 1300 + i * 90, 780 + Math.sin(t * 3 + i) * 12, { size: 70 * qk, color: C.mustard2 });
    P.plaque(ctx, 'A SURPRISE MACHINE', 1510, 920, t, ev.c3_machine, { size: 54, color: C.mustard2, fg: C.ink });
  }, { in: { type: 'fade', dur: 0.4 } });

  // S6 — is all this scrolling wrecking our attention? "worse than a goldfish" — Goldie is not amused
  P.shot(ev.c3_s6, (ctx, t) => {
    P.bg(ctx, t, { color: C.sky2, stars: 10, seed: 36 });
    P.plaque(ctx, 'WRECKING OUR ATTENTION?', 960, 200, t, ev.c3_attn, { size: 62, color: C.white, fg: C.ink });
    P.goldie(ctx, { x: 960, y: 1060, s: 1.45, t, mood: t > ev.c3_gold ? 'surprise' : 'think', gesture: t > ev.c3_gold + 0.4 ? 'point' : 'idle', pointAng: -0.5, look: [0.5, -0.5], mouth: P.talk(t), k: P.fin(t, ev.c3_s6 + 0.2, 0.4) });
    P.chip(ctx, '…WORSE THAN A GOLDFISH?!', 1420, 420, t, ev.c3_gold, { size: 40, color: C.mustard2, rot: 0.04 });
  }, { in: { type: 'push', dir: 'left', dur: 0.5 } });
})();
