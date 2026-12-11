// Chapter 3 — The day the Sun stands still. The sunrise point slides south through autumn, slows, stops, turns back · solstice = sol +
// sistere · Newgrange (c. 3200 BC, older than Stonehenge and the Giza pyramids): a roof-box lets the solstice sunrise run 19 m down the
// passage and light the chamber for ~17 minutes · Stonehenge frames the midwinter sunset · 2026 solstice: 21 Dec, 20:50 London time ·
// so why did the darkest evening come 9 days early?
(function () {
  const { U, G, P, SCORE: S } = globalThis; const { clamp, lerp, ease } = U; const { ev } = S; const C = P.C;
  const W = G.W, H = G.H;
  P.cardShot('c3', 3, 'The day the Sun stands still', (ctx, t) => { const t0 = S.CH.c3.t0; const k = P.fin(t, t0 + 0.6, 0.5);
    ctx.save(); ctx.globalAlpha *= k; P.sunDisc(ctx, 1730, 990, 50, t, { glow: 0.6 }); ctx.restore(); });

  // S1 — morning after morning the sunrise point slides south… slows, stops, turns back
  P.shot(ev.c3_s1, (ctx, t) => {
    P.bandSky(ctx, t, [C.blue2, C.ice2, C.rose, C.sun2], { y0: 40, y1: 700, seed: 13 });
    const hy = 700;
    // where the Sun rises: phase 0 (autumn equinox, due east) → π/2 (solstice) → a little past
    const t0 = ev.c3_autumn - 0.3, tS = ev.c3_stops, tB = ev.c3_back + 1.2;
    const phaseAt = (tt) => tt < tS ? (Math.PI / 2) * Math.sin(Math.PI / 2 * clamp((tt - t0) / (tS - t0))) : Math.PI / 2 + 0.5 * P.oc((tt - tS - 0.3) / (tB - tS));
    const xE = 520, A = 900; const xAt = (ph) => xE + A * Math.sin(Math.min(ph, Math.PI / 2)) - (ph > Math.PI / 2 ? A * (1 - Math.cos(ph - Math.PI / 2)) * 1.0 : 0);
    // trail: one dot per "morning"
    for (let d = 0; d < 60; d++) { const td = t0 + d * 0.16; if (td > t) break; const x = xAt(phaseAt(td)); P.circ(ctx, x, hy - 14, 9, C.coral, 0.85); }
    const ph = phaseAt(t); const sx = xAt(ph);
    const bob = (t * 1.3) % 1; P.sol(ctx, { x: sx, y: hy - 40 - 30 * Math.sin(bob * Math.PI), s: 0.42, t, mood: t > tS - 0.1 && t < ev.c3_back ? 'surprise' : 'happy', k: P.fin(t, ev.c3_s1, 0.4), look: [0, -0.6] });
    P.hills(ctx, t, hy + 20, { color: C.green2, amp: 26, seed: 15 });
    P.block(ctx, P.rRect(-40, hy + 40, W + 80, 400, 16, 3), C.green, { gouge: { col: C.green2, wd: 3, gap: 18, ang: 0.04, cover: 0.6, seed: 9, len: [0.08, 0.25] }, bbox: [0, hy, W, 400] });
    P.T(ctx, 'EAST', xE, hy + 110, { size: 38, color: C.paper, alpha: P.fin(t, ev.c3_watch, 0.3) }); P.T(ctx, 'SOUTH →', xE + A + 40, hy + 110, { size: 38, color: C.paper, alpha: P.fin(t, ev.c3_south, 0.3) });
    P.chip(ctx, 'AUTUMN: SLIDING SOUTH', 960, 160, t, ev.c3_autumn, { size: 34, color: C.white, t1: ev.c3_slows });
    P.chip(ctx, 'SLOWS', 620, 160, t, ev.c3_slows, { size: 40, color: C.white }); P.chip(ctx, 'STOPS', 960, 160, t, ev.c3_stops, { size: 40, color: C.sun2 }); P.chip(ctx, 'TURNS BACK', 1320, 160, t, ev.c3_back, { size: 40, color: C.coral, fg: C.paper });
    P.note(ctx, 'each dot = one sunrise', 1500, 1000, t, ev.c3_south + 0.4, { color: C.paper, size: 28 });
  });

  // S2 — sol (the Sun) + sistere (to stand still) = SOLSTICE
  P.shot(ev.c3_s2, (ctx, t) => {
    P.bgPaper(ctx, t);
    P.arcs(ctx, 960, 1100, 200, 760, { gap: 40, col: C.paper3, wd: 8, a: 0.7, seed: 4 });
    P.slab(ctx, 'SOL', 560, 330, t, ev.c3_sol, { size: 120, color: C.gold, fg: C.ink }); P.chip(ctx, 'the Sun', 560, 470, t, ev.c3_sol + 0.2, { size: 38, color: C.white });
    P.T(ctx, '+', 960, 370, { size: 120, alpha: P.fin(t, ev.c3_sist - 0.1, 0.2) });
    P.slab(ctx, 'SISTERE', 1360, 330, t, ev.c3_sist, { size: 120, color: C.blue2 }); P.chip(ctx, 'to stand still', 1360, 470, t, ev.c3_sist + 0.2, { size: 38, color: C.white });
    P.T(ctx, 'LATIN', 960, 170, { size: 40, color: C.coral, alpha: P.fin(t, ev.c3_s2 + 0.2, 0.3) });
    const fz = t > ev.c3_still ? 1 : 0;
    P.sol(ctx, { x: 960, y: 870, s: 0.6, t: fz ? ev.c3_still : t, mood: fz ? 'proud' : 'happy', gesture: 'stop', mouth: P.talk(t), spin: fz ? 0 : 1, k: P.fin(t, ev.c3_s2 + 0.3, 0.4) });
    if (fz) { P.ring(ctx, 960, 870, t, ev.c3_still, { r: 240, color: C.coral }); P.slab(ctx, 'SOLSTICE', 960, 640, t, ev.c3_still, { size: 90, color: C.coral }); }
  }, { in: { type: 'push', dir: 'left', dur: 0.5 } });

  // S3 — Newgrange, Ireland, c. 3200 BC: older than Stonehenge and Giza; a small stone window above the door — the roof-box
  P.shot(ev.c3_s3, (ctx, t) => {
    const u = (t - ev.c3_s3) / (ev.c3_s4 - ev.c3_s3);
    P.bandSky(ctx, t, [C.blue2, C.ice2, C.rose, C.sun2], { y0: 40, y1: 760, seed: 17 });
    ctx.save(); const z = 1 + 0.35 * P.eio((t - ev.c3_box + 0.6) / 1.4); ctx.translate(960, 560); ctx.scale(z, z); ctx.translate(-960, -560 + (z - 1) * 120);
    P.hills(ctx, t, 760, { color: C.green2, amp: 30, seed: 21 });
    P.newgrange(ctx, 960, 800, 1.15, t, { k: P.oc((t - ev.c3_ng + 0.4) / 0.6), glowBox: P.fin(t, ev.c3_box, 0.4) * (0.7 + 0.3 * Math.sin(t * 4)) });
    P.block(ctx, P.rRect(-40, 800, W + 80, 400, 22, 3), C.green, { gouge: { col: C.green2, wd: 3, gap: 18, cover: 0.6, seed: 3, len: [0.08, 0.25] }, bbox: [0, 800, W, 400] });
    if (t > ev.c3_box) { P.ring(ctx, 960, 800 - 157 * 1.15, t, ev.c3_box, { r: 120, color: C.coral }); P.arrow(ctx, 1260, 380, 1040, 590, { color: C.coral, k: P.oc((t - ev.c3_box) / 0.4) }); P.chip(ctx, 'THE ROOF-BOX', 1360, 350, t, ev.c3_box + 0.1, { size: 36, color: C.coral, fg: C.paper }); }
    ctx.restore();
    P.chip(ctx, 'NEWGRANGE · IRELAND', 400, 140, t, ev.c3_ireland, { size: 36, color: C.white });
    P.slab(ctx, 'c. 3200 BC', 400, 260, t, ev.c3_3200, { size: 70, color: C.green2, t1: ev.c3_window });
    P.chip(ctx, 'OLDER THAN STONEHENGE', 1440, 140, t, ev.c3_older, { size: 32, color: C.paper, t1: ev.c3_window }); P.chip(ctx, 'OLDER THAN THE PYRAMIDS OF GIZA', 1440, 230, t, ev.c3_giza, { size: 32, color: C.sun2, t1: ev.c3_window });
    P.source(ctx, 'National Geographic', t, ev.c3_3200 + 0.4);
  }, { in: { type: 'fade', dur: 0.35 } });

  // S4 — around the winter solstice the rising Sun shines through the roof-box, down a 19 m passage, lighting the chamber ~17 minutes
  P.shot(ev.c3_s4, (ctx, t) => {
    P.bandSky(ctx, t, [C.night2, C.blue2, C.rose, C.sun2], { y0: 40, y1: 780, seed: 19 });
    const sr = P.oc((t - ev.c3_rising + 0.4) / 1.0); P.sunDisc(ctx, 150, lerp(860, 610, sr), 70, t, { glow: 1 });
    const beam = P.oc((t - ev.c3_through) / Math.max(0.6, ev.c3_lights - ev.c3_through));
    P.passage(ctx, 320, 830, 1.1, t, beam, { k: P.fin(t, ev.c3_s4, 0.4) });
    P.block(ctx, P.rRect(-40, 826, W + 80, 300, 30, 3), C.green2, { lw: 0 });
    P.chip(ctx, 'CROSS-SECTION (simplified)', 960, 1000, t, ev.c3_s4 + 0.3, { size: 26, color: C.white });
    const dk = P.oc((t - ev.c3_19) / 0.5); if (dk > 0) { const y = 960; P.line(ctx, 490, y - 60, lerp(490, 1420, dk), y - 60, C.paper, 5); P.line(ctx, 490, y - 75, 490, y - 45, C.paper, 5); if (dk > 0.98) P.line(ctx, 1420, y - 75, 1420, y - 45, C.paper, 5); P.T(ctx, '19 METRES', 955, y - 78, { size: 34, color: C.paper, alpha: dk }); }
    P.counter(ctx, { x: 1500, y: 250, from: 0, to: 17, t, t0: ev.c3_17 - 0.5, t1: ev.c3_17 + 0.4, size: 110, color: C.gold, fmt: (n) => String(Math.round(n)), sub: 'MINUTES OF LIGHT', fill: C.paper });
    P.chip(ctx, 'A FEW MORNINGS AROUND THE SOLSTICE', 640, 160, t, ev.c3_s4 + 0.3, { size: 32, color: C.white });
  }, { in: { type: 'dip', dur: 0.5, color: C.sun2 } });

  // S5 — Stonehenge frames the midwinter sunset · 2026: 21 December, 20:50 London time
  P.shot(ev.c3_s5, (ctx, t) => {
    const u = P.ios((t - ev.c3_s5) / (ev.c3_date - ev.c3_s5));
    P.bandSky(ctx, t, [C.dusk, C.rose, C.coral, C.sun2, C.sun2].map((c, i) => P.mix(c, [C.night, C.night2, C.dusk, C.rose, C.rose][i], u)), { y0: 40, y1: 820, seed: 23 });
    const sk = P.oc((t - ev.c3_sunset + 0.8) / 2.4); P.sunDisc(ctx, 960, lerp(520, 760, sk), 85, t, { glow: 1 });
    P.stonehenge(ctx, 960, 830, 1.15, { color: C.ink, k: P.oc((t - ev.c3_s5) / 0.5) });
    P.block(ctx, P.rRect(-40, 826, W + 80, 300, 31, 3), C.ink, { gouge: { col: C.ink3, wd: 2.5, gap: 16, cover: 0.5, seed: 6, len: [0.08, 0.25] }, bbox: [0, 826, W, 300] });
    P.chip(ctx, 'STONEHENGE', 960, 140, t, ev.c3_sh, { size: 40, color: C.white, t1: ev.c3_date });
    P.chip(ctx, 'FRAMES THE MIDWINTER SUNSET', 960, 230, t, ev.c3_sunset, { size: 32, color: C.sun2, t1: ev.c3_date });
    P.calPage(ctx, 420, 360, 0.95, 21, { month: 'DECEMBER', color: C.coral, k: P.pop(t, ev.c3_date, 0.45), rot: -0.05, sub: '2026' });
    P.clock(ctx, 1500, 360, 120, 20 * 60 + 50, { k: P.pop(t, ev.c3_time - 0.1, 0.45) });
    P.chip(ctx, '20:50 LONDON TIME', 1500, 540, t, ev.c3_time + 0.2, { size: 34, color: C.white });
    P.source(ctx, 'English Heritage · solstice time: 21 Dec 2026, 20:50 UTC', t, ev.c3_sh + 0.3, { dark: true });
  }, { in: { type: 'push', dir: 'left', dur: 0.5 } });

  // S6 — so why did the darkest evening come 9 days early?
  P.shot(ev.c3_s6, (ctx, t) => {
    P.bgPaper(ctx, t);
    P.calPage(ctx, 600, 460, 1.1, 12, { color: C.coral, k: P.pop(t, ev.c3_s6 + 0.2, 0.45), rot: -0.04, sub: 'DARKEST EVENING' });
    P.calPage(ctx, 1320, 460, 1.1, 21, { color: C.blue2, k: P.pop(t, ev.c3_shortest, 0.45), rot: 0.04, sub: 'SHORTEST DAY' });
    const bk = P.oc((t - ev.c3_nine + 0.3) / 0.5); if (bk > 0) P.trace(ctx, [[600, 660], [600, 720], [1320, 720], [1320, 660]], bk, C.ink, 7);
    P.slab(ctx, '9 DAYS EARLY?', 960, 820, t, ev.c3_nine, { size: 84, color: C.coral });
    P.sol(ctx, { x: 960, y: 330, s: 0.5, t, mood: t > ev.c3_early ? 'surprise' : 'think', gesture: 'shrug', mouth: P.talk(t), k: P.fin(t, ev.c3_s6 + 0.3, 0.3) });
  }, { in: { type: 'fade', dur: 0.35 } });
})();
