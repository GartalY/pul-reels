// Payoff + end card — is there a limit? · risk doubles ~every 8 years (damage piling up) · but at the top the odds level off at ~a coin flip
// a year: no sharp wall at 122, a steep slippery staircase few get to climb · as more reach 100, more get to try: the record will probably
// fall this century, maybe to someone alive today; 150 without a breakthrough against ageing itself: don't count on it · the real miracle:
// the average human life more than doubled in just over a century; Naomi Whitehead lived through almost all of it · CTA end card.
(function () {
  const { U, G, P, SCORE: S } = globalThis; const { clamp, lerp, ease } = U; const { ev } = S; const C = P.C;
  const W = G.W, H = G.H;

  // the staircase of risk: steep doubling steps that flatten into a landing at the top
  const stairs = (ctx, t, k, { flat = 1, x0 = 260, y0 = 960, n = 10, base = 12 } = {}) => { const pts = []; let x = x0, y = y0;
    for (let i = 0; i < n; i++) { const top = i >= 7; const rise = top ? lerp(base * Math.pow(1.35, i), 4, flat) : base * Math.pow(1.35, i); const run = 130;
      const kk = clamp(k * n - i); if (kk <= 0) break; P.fill(ctx, P.rrect(x, y - rise * kk, run, 1080 - y + rise * kk, 0), P.mix(C.navy3, C.gold3, i / n)); P.stroke(ctx, P.path([[x, y], [x, y - rise * kk], [x + run, y - rise * kk]], false), C.gold2, 4, kk);
      pts.push([x + run / 2, y - rise]); x += run; y -= rise; }
    return pts; };

  // S1 — the question again
  P.shot(ev.c7_s1, (ctx, t) => {
    P.bgDeco(ctx, t, { color: C.night, cy: 1200, rayA: 0.12 });
    P.write(ctx, 'So, is there a limit', 960, 260, t, ev.c7_s1 + 0.3, { size: 80, hl: ['limit'], hlColor: C.gold2 });
    P.write(ctx, 'to how long a human can live?', 960, 370, t, ev.c7_q - 0.1, { size: 64, hl: ['live?'], hlColor: C.coral });
    P.tock(ctx, { x: 960, y: 1000, s: 0.9, t, mood: 'think', gesture: 'think', mouth: P.talk(t), look: [0, -0.8], k: P.fin(t, ev.c7_s1 + 0.2, 0.4) });
  }, { in: { type: 'wipe', dir: 'left', dur: 0.6, color: C.gold } });

  // S2 — what we know: risk doubles about every 8 years, because damage piles up in cells and organs
  P.shot(ev.c7_s2, (ctx, t) => {
    P.bgDeco(ctx, t, { color: C.navy, cy: 1150, rayA: 0.07 });
    const pts = stairs(ctx, t, P.ios((t - ev.c7_s2 - 0.2) / Math.max(1.2, ev.c7_8 - ev.c7_s2)), { flat: 0, n: 7, base: 22, x0: 200 });
    P.plaque(ctx, '× 2 EVERY ~8 YEARS', 1300, 220, t, ev.c7_8, { size: 64, color: C.coral, fg: C.ivory });
    const dk = P.pop(t, ev.c7_damage - 0.1, 0.45); if (dk > 0) { P.cell(ctx, 1500, 520, 90, t, { k: 1, dead: 0.3 }); P.chromo(ctx, 1260, 560, 0.4, t, { cap: 0.3, k: dk }); P.chip(ctx, 'DAMAGE PILES UP', 1400, 720, t, ev.c7_damage, { size: 32, color: C.cream }); }
    if (pts.length) { const [x, y] = pts[pts.length - 1]; P.tock(ctx, { x, y, s: 0.32, t, mood: 'worry', mouth: P.talk(t), look: [1, -0.3], k: 1 }); }
  }, { in: { type: 'push', dir: 'left', dur: 0.5 } });

  // S3 — at the top the odds level off (~a coin flip a year): no sharp wall at 122 — a steep, slippery staircase few get to climb
  P.shot(ev.c7_s3, (ctx, t) => {
    P.bgDeco(ctx, t, { color: C.night, cy: 1150, rayA: 0.08 });
    const fl = P.eio((t - ev.c7_level + 0.3) / 0.9);
    const pts = stairs(ctx, t, 1, { flat: fl, n: 10 });
    const ck = P.pop(t, ev.c7_coin - 0.1, 0.4); if (ck > 0) { const [x, y] = pts[8]; P.coin(ctx, x, y - 110, 60, (t - ev.c7_coin) * 8, { k: ck }); P.chip(ctx, '~ 50 : 50 A YEAR', x, y - 220, t, ev.c7_coin + 0.1, { size: 28, color: C.gold2 }); }
    // a ghost wall at 122 that dissolves
    const wk = P.fin(t, ev.c7_s3, 0.4) * (1 - P.fin(t, ev.c7_nowall, 0.8)); if (wk > 0) { P.line(ctx, 1660, 260, 1660, 960, C.coral, 8, wk, 1, [24, 16]); P.T(ctx, 'A WALL AT 122?', 1660, 230, { size: 44, color: C.coral, alpha: wk }); }
    P.chip(ctx, 'NO SHARP WALL', 1560, 960, t, ev.c7_nowall, { size: 34, color: C.coral, fg: C.ivory });
    const [tx, ty] = pts[3]; P.tock(ctx, { x: tx, y: ty, s: 0.34, t, mood: 'think', mouth: P.talk(t), look: [1, -0.5], k: P.fin(t, ev.c7_stairs - 0.4, 0.3), gesture: 'point', pointAng: -0.6 });
    P.plaque(ctx, 'A STEEP, SLIPPERY STAIRCASE', 760, 160, t, ev.c7_stairs, { size: 52, color: C.navy2, fg: C.gold2 });
  }, { in: { type: 'fade', dur: 0.4 } });

  // S4 — more centenarians → more tries → the record will probably fall this century (maybe someone alive today) · 150? don't count on it
  P.shot(ev.c7_s4, (ctx, t) => {
    P.bgDeco(ctx, t, { color: C.navy, cy: 1150, rayA: 0.07 });
    const n = Math.floor(lerp(6, 60, P.eio((t - ev.c7_more + 0.2) / 1.8)));
    for (let i = 0; i < n; i++) P.person(ctx, 160 + (i % 15) * 36, 560 - Math.floor(i / 15) * 60, 52, { col: i % 7 ? C.cream : C.gold2, a: P.fin(t, ev.c7_more + i * 0.02, 0.2) });
    P.chip(ctx, 'MORE PEOPLE REACH 100', 430, 240, t, ev.c7_more, { size: 30, color: C.cream });
    P.chip(ctx, 'MORE TRIES', 430, 660, t, ev.c7_try, { size: 34, color: C.jade, fg: C.ivory });
    const X0 = 880, X1 = 1760, Y = 470; const px = (a) => lerp(X0, X1, (a - 100) / 55); const ak = P.oc((t - ev.c7_s4) / 0.6);
    P.panel(ctx, X0 - 30, Y - 34, (X1 - X0 + 60) * ak, 68, { fill: C.night, step: 8, inner: false, lw: 3 });
    for (const a of [100, 110, 120, 130, 140, 150]) P.T(ctx, String(a), px(a), Y + 80, { size: 26, fam: 'sans', color: C.cream2, alpha: ak });
    P.fill(ctx, P.rrect(X0, Y - 16, (px(122) - X0) * ak, 32, 8), C.coral);
    const fk = P.oc((t - ev.c7_fall) / 0.8); if (fk > 0) { P.fill(ctx, P.rrect(px(122), Y - 16, (px(127) - px(122)) * fk, 32, 8), C.gold2, 0.8); P.chip(ctx, 'LIKELY FALLS THIS CENTURY', px(125), Y - 100, t, ev.c7_fall, { size: 28, color: C.gold2 }); }
    P.chip(ctx, 'MAYBE SOMEONE ALIVE TODAY', 1320, 680, t, ev.c7_alive, { size: 30, color: C.cream });
    const xk = P.pop(t, ev.c7_150, 0.35); if (xk > 0) { P.circ(ctx, px(150), Y, 26, C.grey, xk); P.trace(ctx, [[px(150) - 40, Y - 40], [px(150) + 40, Y + 40]], P.oc((t - ev.c7_dont) / 0.3), C.red, 10); P.trace(ctx, [[px(150) + 40, Y - 40], [px(150) - 40, Y + 40]], P.oc((t - ev.c7_dont - 0.1) / 0.3), C.red, 10); }
    P.plaque(ctx, "150? DON'T COUNT ON IT", 1320, 900, t, ev.c7_dont, { size: 54, color: C.navy2, fg: C.gold2 });
    P.chip(ctx, 'UNLESS SCIENCE SLOWS AGEING ITSELF', 1320, 1000, t, ev.c7_break, { size: 24, color: C.cream, t1: ev.c7_dont - 0.1 });
  }, { in: { type: 'push', dir: 'left', dur: 0.5 } });

  // S5 — the real miracle: the average human life more than doubled in just over a century · Naomi Whitehead lived through almost all of it
  P.shot(ev.c7_s5, (ctx, t) => {
    P.bgDeco(ctx, t, { color: C.night, cy: 1180, rayA: 0.12 });
    P.stars(ctx, t, 40, 5, { y1: 400, a: 0.6 });
    P.plaque(ctx, 'THE REAL MIRACLE', 1280, 170, t, ev.c7_miracle, { size: 60, color: C.navy2, fg: C.gold2 });
    const bk = P.oc((t - ev.c7_century + 0.3) / 0.8); P.fill(ctx, P.rrect(860, 380, 420 * bk, 70, 10), C.coral); P.T(ctx, '1900 · 32', 890, 432, { size: 36, color: C.ivory, align: 'left', alpha: bk });
    const gk = P.eio((t - ev.c7_doubled + 0.4) / 0.9); P.fill(ctx, P.rrect(860, 490, lerp(420, 930, gk) * bk, 70, 10), C.jade); P.T(ctx, gk > 0.9 ? 'TODAY · 71' : '', 890, 542, { size: 36, color: C.ivory, align: 'left' });
    P.chip(ctx, 'MORE THAN DOUBLED', 1320, 640, t, ev.c7_doubled, { size: 34, color: C.gold2 });
    P.cameo(ctx, 450, 470, 1.15, 'curls', t, { k: P.fin(t, ev.c7_s5 + 0.3, 0.6), name: 'NAOMI WHITEHEAD', sub: 'born 1910 · 116 years', nameT: ev.c7_nw });
    P.tock(ctx, { x: 1620, y: 1000, s: 0.5, t, mood: 'happy', gesture: t > ev.c7_nw ? 'present' : 'idle', mouth: P.talk(t), look: [-1, -0.3], k: P.fin(t, ev.c7_s5 + 0.4, 0.4) });
    P.source(ctx, 'Our World in Data; Guinness World Records', t, ev.c7_doubled + 0.4);
  }, { in: { type: 'fade', dur: 0.4 } });

  // S6 — end card
  P.shot(ev.c7_s6, (ctx, t) => {
    P.bgDeco(ctx, t, { color: C.night, cy: 1180, rayA: 0.14, spin: 0.03 });
    P.fan(ctx, 960, 1080, 480, { col: C.gold3, lw: 4, ribs: 14, a: 0.5 });
    const bk = P.pop(t, ev.sync_logo, 0.5); if (bk > 0) { P.brandPlanet(ctx, 560, 220, 50 * bk, t, 1); P.TG(ctx, 'WHYVERSE', 1010, 256, { size: 104, alpha: clamp(bk) }); }
    const lk = P.pop(t, ev.c7_like, 0.4); if (lk > 0) P.at(ctx, 620, 470, lk, 0, () => { P.panel(ctx, -180, -62, 360, 124, { fill: C.cream }); P.T(ctx, '♥ LIKE', 0, 20, { size: 54, color: C.coral2 }); });
    const sk = P.pop(t, ev.c7_sub, 0.4); if (sk > 0) P.at(ctx, 1170, 470, sk, 0, () => { const done = t > ev.c7_sub + 0.6; P.panel(ctx, -270, -62, 540, 124, { fill: done ? C.navy3 : C.coral }); P.T(ctx, done ? 'SUBSCRIBED ✓' : 'SUBSCRIBE', 0, 20, { size: 54, color: C.ivory }); });
    P.chip(ctx, 'Instagram  @whyverse___', 640, 660, t, ev.c7_ig, { size: 42, color: C.rose }); P.chip(ctx, 'TikTok  @Whyverse', 1230, 660, t, ev.c7_tt, { size: 42, color: C.sky });
    const ek = P.fin(t, ev.c7_send, 0.5); if (ek > 0) { ctx.save(); ctx.globalAlpha *= ek; P.fill(ctx, P.rrect(250, 792, 74, 50, 4), C.cream); P.stroke(ctx, P.path([[256, 798], [287, 822], [318, 798]], false), C.ink, 4);
      P.T(ctx, 'Send this to the friend whose grandma seems unstoppable', 350, 830, { size: 40, fam: 'sans', align: 'left', color: C.cream }); ctx.restore(); }
    P.tock(ctx, { x: 1700, y: 1000, s: 0.55, t, gesture: t > ev.c7_send ? 'wave' : 'cheer', mood: 'happy', mouth: P.talk(t), k: P.fin(t, ev.c7_s6 + 0.3, 0.4), look: [-0.8, -0.3] });
  }, { in: { type: 'iris', dur: 0.8 } });
})();
