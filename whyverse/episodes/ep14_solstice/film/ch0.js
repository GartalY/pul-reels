// Cold open — 12 Dec: the Sun sets over London at 15:51, the earliest sunset of the year · but the shortest day is the 21st and the darkest
// morning comes at the end of December · three dates, one Sun: how? · 3 promises · WHY ISN'T THE SHORTEST DAY THE DARKEST EVENING?
// + the shared chapter card / hook line used by ch1–ch6.
(function () {
  const { U, G, P, SCORE: S, LDN } = globalThis; const { clamp, lerp, ease } = U; const { ev, L } = S; const C = P.C;
  const W = G.W, H = G.H;
  const hm = (sec) => { const h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60); return String(h).padStart(2, '0') + ':' + String(m).padStart(2, '0'); };
  P.hm = hm;

  // ---------- chapter card + hook line (woodcut) ----------
  P.chapterLine = (ctx, t, n, title, t0, t1) => {
    const a = P.win(t, t0, t1, 0.3); if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a;
    const k = P.pop(t, t0, 0.45);
    if (k > 0) P.at(ctx, 400, 470, k, -0.04, () => { P.block(ctx, P.rRect(-150, -150, 300, 300, 100 + n, 4), C.ink, { shadow: 0.2 });
      ctx.save(); P.rRect(-150, -150, 300, 300, 100 + n, 4)(ctx); ctx.clip(); P.gouges(ctx, [-150, -150, 300, 300], { col: C.ink3, wd: 3, gap: 15, seed: n, cover: 0.6, len: [0.1, 0.4] }); ctx.restore();
      G.text(ctx, String(n), 0, 78, { size: 230, fam: 'AlfaSlab', weight: 400, color: C.sun2, align: 'center', boil: 0 }); });
    P.chips(ctx, 400, 470, t, t0 + 0.05, { r: 230, seed: n, n: 16 });
    P.write(ctx, 'CHAPTER ' + ['ONE', 'TWO', 'THREE', 'FOUR', 'FIVE', 'SIX'][n - 1], 640, 380, t, t0 + 0.2, { size: 46, align: 'left', color: C.coral, fam: 'wood' });
    const fs = Math.min(104, 104 * 1120 / P.measure(ctx, title, 104)); const tw = P.measure(ctx, title, fs);
    P.write(ctx, title, 640, 400 + fs * 1.05, t, t0 + 0.4, { size: fs, align: 'left', stag: 0.08, color: C.ink, fam: 'wood' });
    const uk = P.oc((t - t0 - 0.7) / 0.5); if (uk > 0) P.trace(ctx, P.roughPts([[640, 440 + fs * 1.3], [640 + tw, 440 + fs * 1.3]], 5, 3, 30, false), uk, C.coral, 9);
    ctx.restore();
  };
  P.hookLine = (ctx, h, t, t1) => {
    const a = clamp((t - (h.t - 0.3)) / 0.35), b = 1 - clamp((t - (t1 - 0.4)) / 0.35); const k = Math.min(ease.outCubic(a), b); if (k <= 0.01) return;
    const size = 56, maxW = 1360, sp = P.measure(ctx, ' ', size, 'slab'); const lines = [[]]; let x = 0;
    for (const w of h.words) { const ww = P.measure(ctx, w.w, size, 'slab'); if (x + ww > maxW && x > 0) { lines.push([]); x = 0; } lines[lines.length - 1].push({ ...w, x, ww }); x += ww + sp; }
    const lh = size * 1.32, Hh = lines.length * lh + 64, y0 = 720, bx = W / 2 - maxW / 2 - 60, bw = maxW + 120;
    ctx.save(); ctx.globalAlpha *= k; ctx.translate(0, (1 - k) * 30);
    P.block(ctx, P.rRect(bx, y0 - 32, bw, Hh, 300, 3), C.white, { lw: 5, shadow: 0.15 }); P.block(ctx, P.rRect(bx + 10, y0 - 22, 16, Hh - 20, 301, 1.5), C.coral);
    lines.forEach((ln, li) => { const lw = ln.length ? ln[ln.length - 1].x + ln[ln.length - 1].ww : 0; const ox = W / 2 - lw / 2;
      for (const w of ln) { const q = clamp((t - w.t) / 0.14); G.text(ctx, w.w, ox + w.x, y0 + 44 + li * lh, { size, fam: 'Zilla', weight: 700, color: C.ink, alpha: 0.22 + 0.78 * q, boil: 0 }); } });
    ctx.restore();
  };
  P.cardShot = (c, n, title, bg, o = {}) => P.shot(S.CH[c].t0, (ctx, t, s) => {
    P.bgPaper(ctx, t); if (bg) bg(ctx, t, s);
    const h = S.ev[c + '_hook'], up = h ? ease.inOutCubic(clamp((t - (h.t - 0.45)) / 0.5)) : 0;
    ctx.save(); ctx.translate(0, -150 * up); P.chapterLine(ctx, t, n, title, S.CH[c].t0 + 0.1, S.ev[c + '_cardOut']); ctx.restore();
    if (h) P.hookLine(ctx, h, t, S.ev[c + '_cardOut']);
  }, Object.assign({ in: { type: 'wipe', dir: 'left', dur: 0.6, color: C.ink } }, o));

  // ---------- a woodcut sunset over London (shared with ch7) ----------
  P.londonDusk = (ctx, t, u, { sunX = 1180, sunY0 = 560, sunY1 = 840, solMood = 'happy', talk = true, lights = 0, snow = 0.6 } = {}) => {
    const cols = [[C.blue, C.blue3], [C.ice2, C.blue2], [C.rose, C.dusk], [C.sun2, C.coral], [C.sun2, C.rose]].map(([a, b]) => P.mix(a, b, u));
    P.bandSky(ctx, t, cols, { y0: 40, y1: 820, seed: 4 });
    if (u > 0.5) P.stars(ctx, t, 40, 7, { y1: 420, a: clamp((u - 0.5) * 2) });
    const sy = lerp(sunY0, sunY1, P.ios(u));
    P.sol(ctx, { x: sunX, y: sy, s: 0.95, t, mood: solMood, mouth: talk ? P.talk(t) : 0, look: [-0.6, 0.2], glow: 0.8 * (1 - u * 0.5) });
    P.london(ctx, 380, 822, 1.12, t, { color: C.ink, lights });
    P.block(ctx, P.rRect(-40, 816, W + 80, 320, 12, 3), C.ink, { gouge: { col: C.ink3, wd: 2.5, gap: 16, ang: 0, cover: 0.5, seed: 4, len: [0.1, 0.3] }, bbox: [0, 816, W, 300] });
    // the river: carved reflections
    for (let i = 0; i < 14; i++) { const y = 860 + i * 14; const x = sunX - 140 + Math.sin(t * 1.3 + i) * 30 + (U.hash(i, 3) - 0.5) * 120; P.line(ctx, x, y, x + 60 + U.hash(i, 4) * 120, y, C.sun2, 4, 0.55 * (1 - u * 0.6) * (1 - i / 16)); }
    if (snow) P.snowfall(ctx, t, { n: 50, a: snow });
  };

  // S1 — 12 December: sunset over London at 15:51, the earliest sunset of the year
  P.shot(ev.c0_s1, (ctx, t) => {
    const u = P.ios((t - 0.3) / (ev.c0_s2 - 0.6));
    ctx.save(); P.push(ctx, t / ev.c0_s2, 1100, 700, 0.03);
    P.londonDusk(ctx, t, u, { lights: clamp((u - 0.5) * 2), solMood: t > ev.c0_earliest ? 'surprise' : 'happy' });
    ctx.restore();
    P.chip(ctx, 'SATURDAY, 12 DECEMBER 2026', 340, 150, t, Math.min(ev.c0_dec, 0.6), { size: 34, color: C.white });
    P.counter(ctx, { x: 340, y: 380, from: 40, to: 51, t, t0: ev.c0_351 - 0.5, t1: ev.c0_351 + 0.3, size: 120, color: C.coral, fmt: (n) => '15:' + String(Math.round(n)).padStart(2, '0'), sub: 'SUNSET IN LONDON' });
    P.slab(ctx, 'THE EARLIEST SUNSET OF THE YEAR', 960, 965, t, ev.c0_earliest, { size: 62, color: C.coral });
    P.source(ctx, 'sunrise-sunset.org, London, December 2026', t, ev.c0_earliest + 0.4, { dark: true });
  });

  // S2 — but the shortest day is the 21st, and the darkest morning comes at the very end of December
  P.shot(ev.c0_s2, (ctx, t) => {
    P.bgPaper(ctx, t);
    P.hills(ctx, t, 1040, { color: C.paper2, amp: 30, seed: 2, gouge: false });
    // a December strip 1..31
    const x0 = 230, x1 = 1690, y = 700; const dx = (x1 - x0) / 30; const sk = P.oc((t - ev.c0_s2) / 0.8);
    P.block(ctx, P.rRect(x0 - 40, y - 26, (x1 - x0 + 80) * sk, 52, 5, 2), C.white, { lw: 5 });
    for (let d = 0; d < 31; d++) { const x = x0 + d * dx; const k = clamp(sk * 31 - d); if (k <= 0) continue; P.line(ctx, x, y - 16, x, y + 16, C.ink, d % 5 === 4 || d === 0 ? 5 : 2.5, k); if (d === 0 || d % 5 === 4 || d === 11 || d === 20 || d === 30) P.T(ctx, String(d + 1), x, y + 62, { size: 30, fam: 'slab', alpha: k }); }
    P.T(ctx, 'DECEMBER', x0 - 10, y - 50, { size: 36, align: 'left', color: C.coral, alpha: sk });
    const pin = (d, t0, col, lab, sub) => { const x = x0 + (d - 1) * dx; const k = P.pop(t, t0, 0.45); if (k <= 0) return; P.line(ctx, x, y - 30, x, y - 120, C.ink, 5, clamp(k));
      P.calPage(ctx, x, y - 280, 0.9, d, { color: col, k, rot: (d % 3 - 1) * 0.03 }); P.chip(ctx, lab, x, y + 140, t, t0 + 0.15, { size: 30, color: col, fg: C.paper, sub, subSize: 26 }); };
    pin(12, ev.c0_s2 + 0.2, C.coral, 'DARKEST EVENING', 'sunset 15:51');
    pin(21, ev.c0_21, C.blue2, 'SHORTEST DAY', '7 h 49 min of daylight');
    pin(31, ev.c0_end, C.ink2, 'DARKEST MORNING', 'sunrise 08:06');
    const wk = P.fin(t, ev.c0_wait - 0.2, 0.3); P.sol(ctx, { x: 330, y: 330, s: 0.55, t, k: wk, mood: t > ev.c0_end ? 'surprise' : 'think', mouth: P.talk(t), gesture: t < ev.c0_short ? 'stop' : 'shrug', look: [1, 0.3] });
    P.source(ctx, 'sunrise-sunset.org (London, Dec 2026)', t, ev.c0_end + 0.3);
  }, { in: { type: 'push', dir: 'left', dur: 0.55 } });

  // S3 — three dates, one Sun: a simple U (Sol slides down and climbs out)… then it splits into three curves with three different bottoms
  P.shot(ev.c0_s3, (ctx, t) => {
    P.bgPaper(ctx, t);
    const icons = [['DARKEST EVENING', C.coral, ev.c0_e], ['SHORTEST DAY', C.blue2, ev.c0_d], ['DARKEST MORNING', C.ink2, ev.c0_m]];
    icons.forEach(([s, col, t0], i) => P.chip(ctx, s, 520 + i * 440, 150, t, t0, { size: 36, color: col, fg: C.paper }));
    P.chip(ctx, 'THREE DIFFERENT DATES', 960, 250, t, ev.c0_diff, { size: 30, color: C.white });
    // chart frame
    const X0 = 300, X1 = 1620, Y0 = 380, Y1 = 900; const fk = P.oc((t - ev.c0_s3) / 0.6);
    P.trace(ctx, [[X0, Y0], [X0, Y1], [X1, Y1]], fk, C.ink, 5);
    P.T(ctx, '1 DEC', X0, Y1 + 46, { size: 26, fam: 'slab', alpha: fk }); P.T(ctx, '31 DEC', X1, Y1 + 46, { size: 26, fam: 'slab', alpha: fk });
    const px = (d) => X0 + (d / 30) * (X1 - X0);
    const split = P.eio((t - ev.c0_how + 0.3) / 0.9);
    // one naive U before the split
    const uK = 1 - split; const naive = []; for (let d = 0; d <= 30; d++) naive.push([px(d), lerp(Y0 + 60, Y1 - 60, 1 - Math.pow((d - 15) / 15, 2))]);
    if (uK > 0.01) { P.trace(ctx, naive, P.oc((t - ev.c0_s3 - 0.3) / 1.2), C.stone2, 7, uK, [16, 12]); }
    // Sol rides the U: slides down, climbs out
    const ride = clamp((t - ev.c0_slides + 0.2) / Math.max(0.5, ev.c0_how - ev.c0_slides)); const [rx, ry] = P.along(naive, ride);
    if (uK > 0.01 && t > ev.c0_slides - 0.4) P.sol(ctx, { x: rx, y: ry - 60, s: 0.38, t, k: uK * P.fin(t, ev.c0_slides - 0.4, 0.3), mood: 'happy', spin: 3 });
    // three real curves (London, normalised): sunset (lowest 12 Dec), daylight (shortest 21 Dec), sunrise drawn upside-down (darkest 30–31 Dec)
    const series = [[LDN.set, C.coral, 1, 11], [LDN.set.map((s, i) => s - LDN.rise[i]), C.blue2, 1, 20], [LDN.rise.map((s) => -s), C.ink2, 1, 30]];
    series.forEach(([arr, col, , dmin], si) => { const lo = Math.min(...arr), hi = Math.max(...arr); const pts = arr.map((v, d) => [px(d), lerp(Y1 - 50, Y0 + 50, (v - lo) / (hi - lo || 1))]);
      const k = split * P.oc((t - ev.c0_how - si * 0.15) / 0.9); if (k <= 0) return; P.trace(ctx, pts, k, col, 8);
      const mk = P.pop(t, ev.c0_how + 0.6 + si * 0.2, 0.4); if (mk > 0) { const [mx, my] = pts[dmin]; P.circ(ctx, mx, my, 16 * mk, col); P.ring(ctx, mx, my, t, ev.c0_how + 0.6 + si * 0.2, { color: col, r: 60 }); } });
    const qk = P.pop(t, ev.c0_how, 0.4); if (qk > 0) P.at(ctx, 1720, 560, qk, 0.08, () => P.T(ctx, '?', 0, 0, { size: 220, color: C.coral }));
  }, { in: { type: 'fade', dur: 0.4 } });

  // S4 — three promises
  P.shot(ev.c0_s4, (ctx, t) => {
    P.bgInk(ctx, t, { color: C.night2, stars: 30 });
    P.write(ctx, 'BY THE END OF THIS VIDEO', 960, 220, t, ev.c0_s4 + 0.2, { size: 54, color: C.sun2 });
    const cards = [['WHY WINTER', 'HAPPENS AT ALL', ev.c0_p1, C.blue], ['A STONE MACHINE', 'FOR ONE SUNRISE', ev.c0_p2, C.green], ['YOUR CLOCK', 'vs THE SUN', ev.c0_p3, C.coral]];
    cards.forEach(([a, b, t0, col], i) => { const k = P.pop(t, t0, 0.45); if (k <= 0) return; const x = 420 + i * 540, y = 610 + Math.sin(t * 1.5 + i) * 6;
      P.at(ctx, x, y, k, i === 1 ? 0.02 : -0.02, () => { P.block(ctx, P.rRect(-230, -230, 460, 440, 50 + i, 3), C.paper, { lw: 6, shadow: 0.25 }); P.block(ctx, P.rRect(-220, -220, 440, 20, 60 + i, 2), col);
        if (i === 0) P.globe(ctx, 0, -60, 100, t, { tilt: 0.41, spin: t * 0.8, light: 0, axis: true, axisLen: 1.35 });
        if (i === 1) { P.newgrange(ctx, 0, 10, 0.32, t, { glowBox: 0.6 + 0.4 * Math.sin(t * 3) }); P.sunDisc(ctx, 140, -150, 30, t, { glow: 0.4 }); }
        if (i === 2) { P.clock(ctx, -60, -60, 80, 12 * 60 + t * 20); P.sol(ctx, { x: 100, y: -80, s: 0.45, t, mood: 'think', look: [-1, 0] }); }
        P.T(ctx, a, 0, 120, { size: 34 }); P.T(ctx, b, 0, 166, { size: 34, color: col }); }); });
    P.slab(ctx, 'DISAGREE EVERY DECEMBER', 960, 960, t, ev.c0_dis, { size: 44, color: C.sun, fg: C.ink, chips: false });
  }, { in: { type: 'wipe', dir: 'up', dur: 0.5, color: C.ink } });

  // S5 — Sol asks the big question
  P.shot(ev.c0_s5, (ctx, t) => {
    P.bgPaper(ctx, t);
    P.hills(ctx, t, 930, { color: C.green2, amp: 50, seed: 6 });
    P.sol(ctx, { x: 960, y: 760, s: 1.0, t, mood: 'think', gesture: 'think', mouth: P.talk(t), k: P.fin(t, ev.c0_s5 + 0.1, 0.4), look: [0.3, -0.8] });
    P.write(ctx, "Why isn't the shortest day", 960, 210, t, ev.c0_s5 + 0.2, { size: 72, color: C.ink, hl: ['shortest', 'day'], hlColor: C.blue2 });
    P.write(ctx, 'the darkest evening?', 960, 310, t, ev.c0_q - 0.1, { size: 72, color: C.ink, hl: ['darkest', 'evening?'], hlColor: C.coral });
    P.calPage(ctx, 470, 600, 0.85, 21, { color: C.blue2, k: P.pop(t, ev.c0_s5 + 0.5, 0.45), rot: -0.06, sub: 'SHORTEST DAY' });
    P.calPage(ctx, 1450, 600, 0.85, 12, { color: C.coral, k: P.pop(t, ev.c0_q, 0.45), rot: 0.06, sub: 'DARKEST EVENING' });
  }, { in: { type: 'fade', dur: 0.35 } });

  // TITLE
  P.shot(ev.title0, (ctx, t) => {
    P.bgInk(ctx, t, { color: C.night, stars: 70 });
    P.arcs(ctx, 960, 1200, 300, 900, { gap: 34, col: C.ink3, wd: 6, a: 0.6, seed: 8 });
    P.sunDisc(ctx, 960, 1200, 190, t, { glow: 0.9 });
    const pos = [[960, 190], [960, 340], [960, 490], [960, 640]]; const cols = [C.paper, C.ink3, C.blue, C.coral]; const fgs = [C.ink, C.paper, C.paper, C.paper];
    ev.titleWords.forEach((w, i) => P.slab(ctx, w.w, pos[i][0], pos[i][1], t, w.t, { size: i === 1 ? 70 : 100, color: cols[i], fg: fgs[i], rot: i % 2 ? 0.015 : -0.015 }));
    P.T(ctx, "Why winter's darkest evening comes before the shortest day", 960, 790, { size: 38, fam: 'slab', color: C.sun2, alpha: P.fin(t, ev.titleSub, 0.4) });
    const bk = P.pop(t, ev.titleBrand, 0.5); if (bk > 0) { P.brandPlanet(ctx, 790, 890, 30 * bk, t, 1); P.T(ctx, 'WHYVERSE', 1010, 912, { size: 60, color: C.paper, alpha: clamp(bk) }); }
    const kk = P.oc((t - ev.titleSol) / 0.6); if (kk > 0) P.sol(ctx, { x: lerp(W + 160, 1610, kk), y: 880, s: 0.55, t, gesture: 'wave', mood: 'happy', look: [-1, 0] });
  }, { in: { type: 'flash', dur: 0.25 } });
})();
