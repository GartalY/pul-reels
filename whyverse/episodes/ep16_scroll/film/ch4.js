// Chapter 4 — In defence of the goldfish. "8-second attention span, shorter than a goldfish" — neither half is true · went viral in
// 2015 attached to a Microsoft Canada report; the numbers came from the website Statistic Brain; no study found behind them ·
// the report itself: "Think digital is killing attention spans? Think again." · University of Plymouth: goldfish learned to push a
// lever for food, even the one hour a day it worked; goldfish remember for months · you still finish books, binge seasons, sit through
// 3-hour films: attention isn't broken, it's competed for by apps designed to win · regulators step in.
(function () {
  const { U, G, P, SCORE: S, Data } = globalThis; const { clamp, lerp, ease } = U; const { ev } = S; const C = P.C;
  const W = G.W, H = G.H;
  P.cardShot('c4', 4, 'In defence of the goldfish', (ctx, t) => { const t0 = S.CH.c4.t0; P.goldie(ctx, { x: 1800, y: 1060, s: 0.42, t, k: P.pop(t, t0 + 0.6, 0.5), mood: 'proud', gesture: 'present' }); });

  // S1 — the viral claim (2015, attached to a Microsoft Canada report) → traced back to "Statistic Brain" → no study found
  P.shot(ev.c4_s1, (ctx, t) => {
    P.bg(ctx, t, { color: C.paper, stars: 8, seed: 41 });
    // the meme card multiplies
    const card = (x, y, s, rot) => P.at(ctx, x, y, s, rot, () => { P.panel(ctx, -200, -120, 400, 240, { fill: C.white, r: 18 });
      P.T(ctx, 'HUMANS', -90, -50, { size: 28 }); P.T(ctx, '8 SEC', -90, 20, { size: 56, color: C.tomato }); P.T(ctx, 'GOLDFISH', 95, -50, { size: 28 }); P.T(ctx, '9 SEC', 95, 20, { size: 56, color: C.orange2 });
      P.line(ctx, 0, -80, 0, 70, C.ink, 3, 0.3); P.T(ctx, 'ATTENTION SPAN', 0, 96, { size: 22, color: C.ink2 }); });
    const n = t > ev.c4_viral ? Math.min(7, 1 + Math.floor((t - ev.c4_viral) * 6)) : 1;
    for (let i = n - 1; i >= 0; i--) { const k = P.pop(t, ev.c4_s1 + 0.2 + (i ? ev.c4_viral - ev.c4_s1 - 0.2 + i * 0.16 : 0), 0.35); if (k <= 0) continue;
      card(420 + (i ? (P.H(i, 4) - 0.5) * 520 : 0), 420 + (i ? (P.H(i, 5) - 0.5) * 380 : 0), (i ? 0.6 : 1) * k, (P.H(i, 6) - 0.5) * 0.4 * (i ? 1 : 0.1)); }
    P.chip(ctx, 'VIRAL · 2015', 420, 160, t, ev.c4_2015, { size: 36, color: C.tomato, fg: C.white });
    // the trail: report → website → ?
    const box = (x, y, t0, title, sub, col) => { const k = P.pop(t, t0, 0.4); if (k <= 0) return; P.at(ctx, x, y, k, 0, () => { P.panel(ctx, -230, -70, 460, 140, { fill: col }); P.T(ctx, title, 0, -6, { size: 36, color: col === C.white ? C.ink : C.white }); P.T(ctx, sub, 0, 38, { size: 24, weight: 500, color: col === C.white ? C.ink2 : C.paper }); }); };
    box(1400, 260, ev.c4_ms, 'MICROSOFT CANADA', 'report, 2015', C.teal);
    P.arrow(ctx, 1400, 340, 1400, 410, { k: P.oc((t - ev.c4_numbers) / 0.4), color: C.ink, lw: 6 });
    box(1400, 490, ev.c4_sb, 'STATISTIC BRAIN', 'a statistics website', C.mustard3);
    P.arrow(ctx, 1400, 570, 1400, 640, { k: P.oc((t - ev.c4_nobody) / 0.4), color: C.ink, lw: 6 });
    const qk = P.pop(t, ev.c4_nobody + 0.1, 0.4); if (qk > 0) P.at(ctx, 1400, 740, qk, 0, () => { P.panel(ctx, -230, -80, 460, 160, { fill: C.white }); P.T(ctx, 'THE STUDY?', -40, 14, { size: 44 });
      const mx = 150 + Math.sin(t * 3) * 20, my = Math.cos(t * 2.4) * 10; P.ringL(ctx, mx, my, 34, C.ink, 7); P.line(ctx, mx + 24, my + 24, mx + 56, my + 56, C.ink, 9); });
    P.stamp(ctx, 'NOT FOUND', 1400, 900, t, ev.c4_study, { size: 60 });
    P.source(ctx, 'Psynamic, "8-Second Attention Spans: tracking the myth"', t, ev.c4_study + 0.3);
  }, { in: { type: 'fade', dur: 0.4 } });

  // S2 — the report itself even said: "Think digital is killing attention spans? Think again."
  P.shot(ev.c4_s2, (ctx, t) => {
    P.bg(ctx, t, { color: C.teal, stars: 14, seed: 42 });
    const k = P.pop(t, ev.c4_report, 0.5);
    if (k > 0) P.at(ctx, 960, 520, k, -0.02, () => { P.panel(ctx, -640, -260, 1280, 520, { fill: C.white });
      P.T(ctx, '“', -560, -40, { size: 220, color: C.tomato, fam: 'script' });
      P.write(ctx, 'Think digital is killing', 40, -60, t, ev.c4_report + 0.1, { size: 74 });
      P.write(ctx, 'attention spans?', 40, 40, t, ev.c4_killing, { size: 74 });
      P.write(ctx, 'Think again.', 40, 170, t, ev.c4_again, { size: 96, color: C.tomato, fam: 'script' }); });
    P.T(ctx, 'MICROSOFT CANADA REPORT, 2015 — ITS OWN WORDS', 960, 900, { size: 32, color: C.paper, alpha: P.fin(t, ev.c4_again + 0.3, 0.4) });
  }, { in: { type: 'push', dir: 'left', dur: 0.5 } });

  // S3 — University of Plymouth: goldfish learned to push a lever for food, and the one hour a day it worked · memories for months
  P.shot(ev.c4_s3, (ctx, t) => {
    P.bg(ctx, t, { color: C.paper, stars: 8, seed: 43 });
    P.chip(ctx, 'UNIVERSITY OF PLYMOUTH', 560, 140, t, ev.c4_ply, { size: 36, color: C.white });
    // the tank
    P.panel(ctx, 160, 230, 800, 600, { fill: C.sky2, r: 30 });
    P.dots(ctx, 180, 260, 760, 540, { col: C.white, a: 0.25, step: 40, r: 4 });
    for (let i = 0; i < 9; i++) P.circ(ctx, 220 + i * 84, 806, 20, [C.tomato, C.mustard2, C.teal][i % 3], 0.9);
    const press = t > ev.c4_lever ? Math.max(0, Math.sin((t - ev.c4_lever) * 3)) : 0;
    P.lever(ctx, 760, 790, 1.2, press);
    const fx = lerp(420, 640, 0.5 + 0.5 * Math.sin(t * 0.8)) + press * 40;
    P.goldie(ctx, { x: fx, y: 620, s: 0.95, t, bowl: false, mood: t > ev.c4_food ? 'happy' : 'think', gesture: press > 0.3 ? 'point' : 'idle', pointAng: 0.2, mouth: P.talk(t), k: P.fin(t, ev.c4_gf - 0.3, 0.4) });
    if (t > ev.c4_food) for (let i = 0; i < 6; i++) { const q = ((t - ev.c4_food) * 0.7 + i / 6) % 1; P.circ(ctx, 700 - i * 30, 260 + q * 480, 8, C.brown, 1 - q * 0.6); }
    // clock: only one hour a day works
    const ck = P.pop(t, ev.c4_hour - 0.4, 0.45); if (ck > 0) P.at(ctx, 1260, 470, ck, 0, () => { P.shape(ctx, P.circle(0, 0, 170), C.white, { lw: 5 });
      P.fill(ctx, (c) => { c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, 150, -Math.PI / 2 + 6.283 * (3 / 12), -Math.PI / 2 + 6.283 * (4 / 12)); c.closePath(); }, C.mustard2);
      for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283; P.line(ctx, Math.cos(a) * 140, Math.sin(a) * 140, Math.cos(a) * 160, Math.sin(a) * 160, C.ink, 4); }
      const ha = t * 0.6; P.line(ctx, 0, 0, Math.cos(ha - 1.57) * 90, Math.sin(ha - 1.57) * 90, C.ink, 8); P.line(ctx, 0, 0, Math.cos(ha * 12 - 1.57) * 130, Math.sin(ha * 12 - 1.57) * 130, C.ink, 5); P.circ(ctx, 0, 0, 10, C.tomato); });
    P.chip(ctx, 'ONE HOUR A DAY', 1260, 690, t, ev.c4_hour, { size: 34, color: C.mustard2 });
    // months flipping
    const mk = P.pop(t, ev.c4_months - 0.3, 0.4); if (mk > 0) P.at(ctx, 1600, 460, mk, 0.05, () => { const M = ['JAN', 'FEB', 'MAR', 'APR']; const i = Math.min(3, Math.floor(Math.max(0, t - ev.c4_months) * 2.5));
      P.panel(ctx, -110, -120, 220, 240, { fill: C.white, r: 14 }); P.fill(ctx, P.rrect(-110, -120, 220, 60, 14), C.tomato); P.T(ctx, M[i], 0, 40, { size: 64 }); });
    P.plaque(ctx, 'REMEMBERS FOR MONTHS', 1420, 900, t, ev.c4_months, { size: 50, color: C.orange, fg: C.white });
    P.source(ctx, 'University of Plymouth experiments (BBC Wildlife)', t, ev.c4_months + 0.3);
  }, { in: { type: 'push', dir: 'left', dur: 0.5 } });

  // S4 — and so can you: long books, whole seasons, 3-hour films · attention isn't broken — it's competed for by apps designed to win
  P.shot(ev.c4_s4, (ctx, t) => {
    P.bg(ctx, t, { color: C.mustard2, stars: 10, seed: 44 });
    const split = P.eio((t - ev.c4_broken + 0.2) / 0.6);
    ctx.save(); ctx.translate(0, -split * 40); ctx.globalAlpha *= 1 - split * 0.6;
    P.book(ctx, 360, 470, 0.7, t, { k: P.pop(t, ev.c4_s4 + 0.3, 0.45), page: ((t - ev.c4_books) * 1.2) % 1 });
    P.chip(ctx, 'LONG BOOKS', 360, 680, t, ev.c4_books + 0.1, { size: 32, color: C.white });
    P.tv(ctx, 960, 470, 0.6, t, { k: P.pop(t, ev.c4_s4 + 0.5, 0.45), screen: (c) => { const e = 1 + Math.floor(Math.max(0, t - ev.c4_seasons) * 3); P.T(c, 'EPISODE ' + Math.min(10, e), 0, 10, { size: 34, color: C.paper }); } });
    P.chip(ctx, 'WHOLE SEASONS', 960, 680, t, ev.c4_seasons + 0.1, { size: 32, color: C.white });
    const fk = P.pop(t, ev.c4_s4 + 0.7, 0.45); if (fk > 0) P.at(ctx, 1560, 450, fk, t * 0.8, () => { P.shape(ctx, P.circle(0, 0, 130), C.ink2, { lw: 5 }); for (let i = 0; i < 6; i++) { const a = i / 6 * 6.283; P.circ(ctx, Math.cos(a) * 70, Math.sin(a) * 70, 26, C.mustard2); } P.circ(ctx, 0, 0, 16, C.paper); });
    P.chip(ctx, '3-HOUR FILMS', 1560, 680, t, ev.c4_films + 0.1, { size: 32, color: C.white });
    ctx.restore();
    // the twist: a spotlight (your attention) pulled between phones
    const ak = P.fin(t, ev.c4_compete - 0.3, 0.5); if (ak > 0) { ctx.save(); ctx.globalAlpha *= ak;
      const sx = 960 + Math.sin(t * 2.3) * 420, sy = 560 + Math.cos(t * 1.7) * 60; P.glow(ctx, sx, sy, 260, C.white, 1); P.atom(ctx, sx, sy, 60, C.white, 0.9, t);
      for (let i = 0; i < 4; i++) { const px = 300 + i * 440, py = 820; P.phone(ctx, px, py, 0.36, t, { seed: 60 + i, scroll: t * 200, rot: (i - 1.5) * 0.08, body: [C.teal, C.tomato, C.plum, C.olive][i] }); P.stroke(ctx, (c) => { c.beginPath(); c.moveTo(px, py - 120); c.quadraticCurveTo((px + sx) / 2, sy - 80, sx, sy); }, C.ink, 3, 0.35, [10, 10]); }
      ctx.restore(); }
    P.plaque(ctx, 'NOT BROKEN', 700, 160, t, ev.c4_broken, { size: 62, color: C.olive, fg: C.white });
    P.plaque(ctx, 'COMPETED FOR', 1260, 160, t, ev.c4_compete, { size: 62, color: C.tomato });
    P.chip(ctx, 'BY APPS DESIGNED TO WIN', 1260, 290, t, ev.c4_win, { size: 34, color: C.white });
  }, { in: { type: 'wipe', dir: 'up', dur: 0.5 } });

  // S5 — which is exactly why, this week, regulators decided to step in
  P.shot(ev.c4_s5, (ctx, t) => {
    P.bg(ctx, t, { color: C.night, stars: 20, seed: 45 });
    P.euFlag(ctx, 960, 470, 200, t, { k: P.pop(t, ev.c4_s5 + 0.3, 0.5), spin: t * 0.15 });
    P.plaque(ctx, 'REGULATORS STEP IN', 960, 860, t, ev.c4_step, { size: 70, color: C.mustard2, fg: C.ink });
  }, { in: { type: 'fade', dur: 0.4 } });
})();
