// Payoff — not the sky: (1) a consul in a hurry (2) a dictator's calendar (3) a pope's repair, copied by the world · Ovid asks Janus:
// midwinter is where the old sun ends and the new begins · "about ten days late" · the sky never drew the line, we did · end card.
(function () {
  const { U, G, P, SCORE: S } = globalThis; const { clamp, lerp, ease } = U; const { ev } = S; const C = P.C; const W = G.W, H = G.H;
  // S1 — back to the orbit
  P.shot(ev.c7_s1, (ctx, t) => {
    P.bg(ctx, t, { color: C.ink, stars: 28, seed: 81 }); const a = -Math.PI / 2 - 0.2 + (t - ev.c7_s1) * 0.06; P.orbit(ctx, 960, 590, 640, 330, a, t, { er: 58 }); P.write(ctx, 'WHY DOES THE YEAR START ON', 960, 140, t, ev.c7_s1 + 0.3, { size: 50, color: C.cream }); P.plaque(ctx, 'JANUARY 1?', 960, 420, t, ev.c7_jan, { size: 104, color: C.ox2 }); P.plaque(ctx, 'NOT BECAUSE OF THE SKY', 960, 905, t, ev.c7_not + 0.15, { size: 62, color: C.gold, fg: C.ink });
  }, { in: { type: 'wipe', dir: 'left', dur: 0.6 } });

  // S2 — three men, three layers
  P.shot(ev.c7_s2, (ctx, t) => {
    P.bg(ctx, t, { color: C.clay, stars: 8, seed: 82, floor: 950 }); const R = [['I', 'A CONSUL', 'in a hurry, 153 BC', ev.c7_r1, C.sea2], ['II', 'A DICTATOR', 'new calendar, 45 BC', ev.c7_r2, C.ox], ['III', 'A POPE', 'the repair, 1582', ev.c7_r3, C.ink]];
    R.forEach(([n, a, b, t0, col], i) => { const k = P.pop(t, t0 - 0.05, 0.45); if (k <= 0) return; const x = 350 + i * 610; P.at(ctx, x, 0, 1, 0, () => { const y = 946, hh = 230 + i * 45; const u = P.oc((t - t0 + 0.05) / 0.5); P.shape(ctx, P.rrect(-230, y - hh * u, 460, hh * u + 2, 4), col, { lw: 5, line: C.gold }); P.T(ctx, n, 0, y - hh * u + 100, { size: 92, color: C.gold2, alpha: u }); if (u > 0.8) { P.T(ctx, a, 0, y - hh + 165, { size: 50, color: C.cream }); P.T(ctx, b, 0, y - hh + 212, { size: 36, fam: 'body', color: C.cream2 }); } const o = [{ robe: 'armor', hat: 'helmet', hold: P.spear, arm: [0.4, -0.3] }, { robe: 'toga', col: C.cream, trim: C.ox2, hat: 'laurel', arm: [-0.5, -1.0] }, { robe: 'gown', col: C.white, trim: C.gold, hat: 'mitre', beard: C.white, hold: P.staff, arm: [0.5, -0.2] }][i]; P.man(ctx, Object.assign({ x: 0, y: y - hh * u - 2, s: 0.94, t: t + i, k: P.fin(t, t0 + 0.15, 0.4) }, o)); }); P.sparkle(ctx, x, 560, t, t0, { r: 300, seed: i + 4 }); });
    if (t > ev.c7_copy - 0.3) for (let i = 0; i < 18; i++) { const q = clamp((t - ev.c7_copy + 0.3 - i * 0.05) / 0.9); if (q > 0) P.at(ctx, lerp(1570, 90 + i * 104, P.oc(q)), lerp(420, 98 + Math.sin(i * 2) * 12, P.oc(q)) - Math.sin(q * Math.PI) * 60, 1, 0, () => { P.shape(ctx, P.rrect(-29, -29, 58, 58, 4), i % 2 ? C.cream : C.gold2, { lw: 4 }); P.T(ctx, '1', 0, 14, { size: 38, color: C.ox }); }); }
  }, { in: { type: 'push', dir: 'left', dur: 0.5 } });

  // S3 — Ovid asks Janus
  P.shot(ev.c7_s3, (ctx, t) => {
    P.bg(ctx, t, { color: C.cream, stars: 10, seed: 83, floor: 950 }); P.janus(ctx, { x: 1380, y: 948, s: 1.5, t, gesture: 'think', gt: ev.c7_ovid, k: P.fin(t, ev.c7_janus - 0.4, 0.4), dark: true }); P.man(ctx, { x: 420, y: 948, s: 1.35, t, robe: 'toga', col: C.white, trim: C.sea2, hold: (c) => P.scroll(c, 1), arm: [0.1, -0.7], arm2: [2.6, 3.9], k: P.fin(t, ev.c7_ovid - 0.4, 0.4), mouth: t > ev.c7_ovid ? P.talk(t) : 0 }); P.chip(ctx, 'OVID', 330, 180, t, ev.c7_ovid, { size: 50, color: C.sea2, fg: C.cream, sub: 'Roman poet', subSize: 32 });
    const k = P.pop(t, ev.c7_cold - 0.9, 0.4); if (k > 0) P.at(ctx, 880, 330, k, 0, () => { P.panel(ctx, -300, -150, 600, 300, { fill: C.white }); P.T(ctx, 'WHY IN THE COLD?', 0, -80, { size: 46, color: C.sea2 }); for (let i = 0; i < 6; i++) P.atom(ctx, -220 + i * 88, -20 + Math.sin(t * 2 + i) * 8, 26, C.sea, 1, t * 0.4 + i, 6); const s = P.fin(t, ev.c7_spr - 0.3, 0.4); P.T(ctx, 'NOT IN SPRING?', 0, 70, { size: 46, color: C.olive, alpha: s }); for (let i = 0; i < 6; i++) P.atom(ctx, -220 + i * 88, 115, 24 * s, i % 2 ? C.ox2 : C.gold, 1, t * 0.4 + i, 8); }); P.source(ctx, 'Ovid, Fasti, Book I (paraphrased)', t, ev.c7_ovid + 0.3);
  }, { in: { type: 'fade', dur: 0.5 } });

  // S3b — the old sun ends, the new sun begins
  P.shot(ev.c7_s3b, (ctx, t) => {
    P.bg(ctx, t, { color: C.ink, stars: 22, seed: 84 }); const dn = P.eio((t - ev.c7_old + 0.5) / 1.4), up = P.eio((t - ev.c7_neu + 0.3) / 1.4); P.glow(ctx, 1500, 900, 760 * up + 1, C.gold2, up); P.sun(ctx, 420, lerp(420, 1090, dn), 130, t, { col: C.ox2, face: true, sleepy: clamp(dn * 1.5) }); P.sun(ctx, 1500, lerp(1150, 400, up), 150, t, { col: C.gold, face: true }); P.fill(ctx, P.rrect(-20, 950, W + 40, 140, 0), C.ink); P.floor(ctx, 950, C.clay);
    P.janus(ctx, { x: 960, y: 948, s: 1.55, t, dark: true, mouth: P.talk(t), face: t > ev.c7_neu - 0.3 ? 'young' : 'old', from: t > ev.c7_neu - 0.3 ? 'pointL' : 'idle', gesture: t > ev.c7_neu - 0.3 ? 'point' : t > ev.c7_old - 0.5 ? 'pointL' : 'idle', gt: t > ev.c7_neu - 0.3 ? ev.c7_neu - 0.3 : ev.c7_old - 0.5 }); P.chip(ctx, 'THE OLD SUN', 420, 200, t, ev.c7_old, { size: 48, color: C.ox3 }); P.chip(ctx, 'THE NEW SUN', 1500, 170, t, ev.c7_neu, { size: 48, color: C.gold });
  }, { in: { type: 'fade', dur: 0.4 } });

  // S4 — lovely answer… about ten days late
  P.shot(ev.c7_s4, (ctx, t) => {
    P.bg(ctx, t, { color: C.clay, stars: 8, seed: 85, floor: 950 }); P.janus(ctx, { x: 400, y: 948, s: 1.4, t, from: 'idle', gesture: t > ev.c7_late ? 'shrug' : 'idle', gt: ev.c7_late, brow: 1 }); P.page(ctx, 960, 480, 1.3, 'SOLSTICE', '21', { sub: 'December', col: C.gold3, k: P.pop(t, ev.c7_s4 + 0.3, 0.4) }); P.page(ctx, 1600, 480, 1.3, 'JANUARY', '1', { k: P.pop(t, ev.c7_s4 + 0.6, 0.4) }); P.arrow(ctx, 1170, 480, 1395, 480, { k: P.oc((t - ev.c7_late + 0.4) / 0.4), color: C.ox3, lw: 14, head: 44 }); P.plaque(ctx, 'TEN DAYS LATE', 1280, 830, t, ev.c7_late, { size: 70, color: C.ox2 });
  }, { in: { type: 'push', dir: 'left', dur: 0.4 } });

  // S4b — we drew the line; any ordinary morning may be a beginning
  P.shot(ev.c7_s4b, (ctx, t) => {
    const mn = P.eio((t - ev.c7_morn + 0.9) / 1.1);
    if (mn < 0.5) { P.bg(ctx, t, { color: C.ink, stars: 28, seed: 86 }); ctx.save(); ctx.globalAlpha *= 1 - mn * 1.6 > 0 ? 1 - mn * 1.6 : 0; const [ex, ey] = P.orbit(ctx, 960, 610, 640, 320, -Math.PI / 2 - 0.12 + (t - ev.c7_s4b) * 0.035, t, { er: 54 }); const q = P.oc((t - ev.c7_we) / 0.45); if (q > 0) { P.line(ctx, 960, 170, 960, lerp(170, 410, q), C.gold, 14); P.T(ctx, 'OLD YEAR', 720, 180, { size: 50, color: C.clay2, alpha: q }); P.T(ctx, 'NEW YEAR', 1200, 180, { size: 50, color: C.gold2, alpha: q }); P.man(ctx, { x: 1130, y: 560, s: 0.6, t, dir: -1, robe: 'tunic', col: C.ox2, arm: [-0.5 + 0.1 * Math.sin(t * 8), -0.4], ic: C.cream }); } ctx.restore(); P.chip(ctx, 'THE SKY: NO LINE', 960, 610, t, ev.c7_line, { size: 44, t1: ev.c7_we - 0.05 }); P.plaque(ctx, 'WE DREW IT', 960, 880, t, ev.c7_we, { size: 78, color: C.ox2 }); }
    else { P.bg(ctx, t, { color: C.clay, stars: 0, seed: 87, disc: { x: 960, y: 700, r: 1000, a: 0.6 } }); const op = P.eio((t - ev.c7_beg + 0.9) / 1.2); P.floor(ctx, 950, C.ink); P.glow(ctx, 960, 560, 700 * op + 1, C.white, op * 0.8); P.door(ctx, 960, 950, 520, 740, op, { inside: () => { P.sun(ctx, 960, lerp(760, 560, op), 130, t, { face: true }); for (let i = 0; i < 9; i++) P.atom(ctx, 730 + i * 58, 925 - (i % 3) * 14, 26 * op, i % 2 ? C.ox2 : C.olive, 1, t * 0.4); } }); P.man(ctx, { x: lerp(180, 820, clamp((t - ev.c7_morn) / 5)), y: 948, s: 1.05, t, walk: 0.8, robe: 'tunic', col: C.sea2, arm: [0.5, -0.4] }); P.T(ctx, 'ANY ORDINARY MORNING', 960, 150, { size: 64, color: C.ink, alpha: P.fin(t, ev.c7_morn - 0.2, 0.4) }); }
  }, { in: { type: 'fade', dur: 0.4 } });

  // S5 — end card
  P.shot(ev.c7_s5, (ctx, t) => {
    P.bg(ctx, t, { color: C.ink, stars: 22, seed: 88, disc: { x: 960, y: 1000, r: 900, a: 0.5, col: C.ox3 } }); const bk = P.pop(t, ev.sync_logo, 0.5); if (bk > 0) { P.brandPlanet(ctx, 590, 205, 50 * bk, t, 1); P.TT(ctx, 'WHYVERSE', 1010, 242, { size: 112, col: C.ox2, ink: C.cream, alpha: clamp(bk) }); }
    const lk = P.pop(t, ev.c7_like, 0.4); if (lk > 0) P.at(ctx, 640, 440, lk, -0.02, () => { P.panel(ctx, -190, -64, 380, 128, { fill: C.cream }); P.fill(ctx, (c) => { c.beginPath(); c.moveTo(-110, 30); c.bezierCurveTo(-170, -14, -140, -50, -110, -22); c.bezierCurveTo(-80, -50, -50, -14, -110, 30); }, C.ox2); P.T(ctx, 'LIKE', 46, 20, { size: 58 }); }); const sk = P.pop(t, ev.c7_sub, 0.4); if (sk > 0) P.at(ctx, 1190, 440, sk, 0.015, () => { const d = t > ev.c7_sub + 0.6; P.panel(ctx, -290, -64, 580, 128, { fill: d ? C.olive : C.ox2, line: C.gold }); P.T(ctx, d ? 'SUBSCRIBED' : 'SUBSCRIBE', 0, 20, { size: 58, color: C.white }); });
    P.chip(ctx, 'Instagram  @whyverse___', 620, 640, t, ev.c7_ig, { size: 46, fam: 'body', color: C.clay2 }); P.chip(ctx, 'TikTok  @Whyverse', 1240, 640, t, ev.c7_tt, { size: 46, fam: 'body', color: C.sea3 });
    const hk = P.pop(t, ev.c7_hap, 0.45); if (hk > 0) P.at(ctx, 900, 780, hk, 0, () => P.TT(ctx, 'HAPPY NEW ONE', 0, 20, { size: 74, col: C.ox3, ink: C.gold2 })); for (let i = 0; i < 6; i++) P.firework(ctx, [200, 1720, 330, 1580, 960, 180][i], [330, 300, 720, 720, 330, 560][i], t, ev.c7_hap + i * 0.3, 150, [C.gold, C.ox2, C.sea3][i % 3], i);
    const ek = P.fin(t, ev.c7_send, 0.5); if (ek > 0) { ctx.save(); ctx.globalAlpha *= ek; P.fill(ctx, P.rrect(230, 890, 74, 50, 4), C.cream); P.stroke(ctx, P.path([[236, 896], [267, 920], [298, 896]], false), C.ink, 4); P.T(ctx, 'Send this to the friend who always counts down the loudest', 330, 930, { size: 44, fam: 'body', weight: 700, align: 'left', color: C.cream }); ctx.restore(); }
    P.janus(ctx, { x: 1700, y: 1020, s: 0.92, t, dark: true, gesture: t > ev.c7_send ? 'wave' : 'cheer', gt: ev.c7_s5 + 0.4, mouth: P.talk(t), k: P.fin(t, ev.c7_s5 + 0.3, 0.4) });
  }, { in: { type: 'iris', dur: 0.8, color: C.ink } });
})();
