// Chapter 4 — The sliding noon. Solar noon = the Sun at its highest, halfway between sunrise and sunset · London: 11:49 on 1 Dec,
// 12:03 on 31 Dec, ~30 s later every day around the solstice · daylight as a bar centred on solar noon: it shrinks AND slides right ·
// early in the month the shrinking wins (earlier sunsets); near the solstice the shrinking almost stops but the slide doesn't →
// from ~12 Dec sunsets get later · sunrises: shrinking + sliding both push later → latest sunrise 30–31 Dec · why would noon slide?
// The big chart uses the real London table (data.js), with three zoomed columns so the minutes are visible.
(function () {
  const { U, G, P, SCORE: S, LDN } = globalThis; const { clamp, lerp, ease } = U; const { ev } = S; const C = P.C;
  const W = G.W, H = G.H; const hms = (s) => P.hm(s);
  P.cardShot('c4', 4, 'The sliding noon', (ctx, t) => { const t0 = S.CH.c4.t0; P.clock(ctx, 1720, 610, 80, 12 * 60 + (t - t0) * 30, { k: P.pop(t, t0 + 0.6, 0.5) }); });

  // the sky arc of one day: sunrise (left) → solar noon (top) → sunset (right)
  const arcPt = (f) => [lerp(260, 1660, f), 780 - Math.sin(Math.PI * f) * 520];
  // S1 — solar noon: the Sun at its highest, halfway between sunrise and sunset · London, 1 Dec: 11:49
  P.shot(ev.c4_s1, (ctx, t) => {
    P.bandSky(ctx, t, [C.ice2, C.ice, P.mix(C.ice, C.paper, 0.5), C.paper], { y0: 40, y1: 800, seed: 31 });
    const pts = []; for (let i = 0; i <= 60; i++) pts.push(arcPt(i / 60));
    P.trace(ctx, pts, P.oc((t - ev.c4_s1) / 1.4), C.ink, 5, 0.6, [16, 12]);
    const f = clamp(0.08 + 0.42 * P.eio((t - ev.c4_s1) / Math.max(0.5, ev.c4_highest - ev.c4_s1)));
    const [sx, sy] = arcPt(f); P.sol(ctx, { x: sx, y: sy, s: 0.5, t, mood: 'happy', mouth: P.talk(t), k: P.fin(t, ev.c4_s1, 0.3), look: [0, 0.4] });
    P.hills(ctx, t, 800, { color: C.green2, amp: 30, seed: 33 });
    P.block(ctx, P.rRect(-40, 790, W + 80, 400, 34, 3), C.green, { gouge: { col: C.green2, wd: 3, gap: 18, cover: 0.6, seed: 2, len: [0.08, 0.25] }, bbox: [0, 790, W, 400] });
    const nk = P.oc((t - ev.c4_highest) / 0.5); if (nk > 0) { P.line(ctx, 960, 790, 960, lerp(790, 230, nk), C.coral, 6, 1, 1, [14, 10]); P.chip(ctx, 'SOLAR NOON', 1180, 240, t, ev.c4_highest, { size: 38, color: C.coral, fg: C.paper }); }
    const hk = P.oc((t - ev.c4_halfway) / 0.6); if (hk > 0) { P.trace(ctx, [[960, 880], [lerp(960, 260, hk), 880]], 1, C.paper, 6); P.trace(ctx, [[960, 880], [lerp(960, 1660, hk), 880]], 1, C.paper, 6); P.T(ctx, 'SUNRISE', 260, 950, { size: 34, color: C.paper, alpha: hk }); P.T(ctx, 'SUNSET', 1660, 950, { size: 34, color: C.paper, alpha: hk }); P.T(ctx, 'HALFWAY', 960, 950, { size: 34, color: C.sun2, alpha: hk }); }
    P.calPage(ctx, 300, 300, 0.75, 1, { color: C.blue2, k: P.pop(t, ev.c4_dec1, 0.45), rot: -0.05 });
    P.clock(ctx, 1600, 430, 110, 11 * 60 + 49.5, { k: P.pop(t, ev.c4_1149 - 0.15, 0.45) });
    P.chip(ctx, 'LONDON: 11:49', 1600, 600, t, ev.c4_1149, { size: 36, color: C.white });
  });

  // S2 — by the end of December: 12:03 · around the solstice, ~30 s later every single day
  P.shot(ev.c4_s2, (ctx, t) => {
    P.bgPaper(ctx, t);
    const X0 = 300, X1 = 1620, Y = 640; const lo = LDN.noon[0] - 60, hi = LDN.noon[30] + 60; const px = (s) => lerp(X0, X1, (s - lo) / (hi - lo));
    const ak = P.oc((t - ev.c4_s2) / 0.6); P.block(ctx, P.rRect(X0 - 30, Y - 14, (X1 - X0 + 60) * ak, 28, 41, 2), C.white, { lw: 4 });
    for (let m = 49; m <= 64; m++) { const s = 11 * 3600 + m * 60; const x = px(s); if (x < X0 - 20 || x > X1 + 20) continue; P.line(ctx, x, Y + 18, x, Y + (m % 5 === 0 ? 46 : 32), C.ink, m % 5 === 0 ? 4 : 2, ak); if (m % 5 === 0 || m === 49 || m === 63) P.T(ctx, hms(s), x, Y + 86, { size: 28, fam: 'slab', alpha: ak }); }
    P.T(ctx, 'SOLAR NOON IN LONDON', 960, 300, { size: 46, alpha: ak });
    const run = clamp((t - ev.c4_s2 - 0.3) / Math.max(1, ev.c4_end + 0.6 - ev.c4_s2 - 0.3)); const d = Math.min(30, Math.floor(run * 30.999));
    for (let q = 0; q <= d; q++) P.circ(ctx, px(LDN.noon[q]), Y, q === d ? 14 : 6, q === d ? C.coral : C.gold);
    const sx = px(LDN.noon[d]); P.sol(ctx, { x: sx, y: Y - 150, s: 0.42, t, mood: 'happy', mouth: P.talk(t), look: [0.8, 0.3], k: ak });
    P.calPage(ctx, 300, 900, 0.6, d + 1, { color: C.blue2, k: ak, rot: -0.04 });
    P.T(ctx, hms(LDN.noon[d]), 560, 920, { size: 70, color: C.coral, alpha: ak, align: 'left' });
    P.slab(ctx, '12:03', 1500, 900, t, ev.c4_1203, { size: 70, color: C.coral, t1: ev.c4_half });
    P.counter(ctx, { x: 1450, y: 920, from: 0, to: 30, t, t0: ev.c4_half - 0.2, t1: ev.c4_half + 0.5, size: 90, color: C.blue2, fmt: (n) => '+' + Math.round(n) + ' s', sub: 'EVERY DAY NEAR THE SOLSTICE' });
    P.source(ctx, 'sunrise-sunset.org (London, Dec 2026)', t, ev.c4_s2 + 0.6);
  }, { in: { type: 'push', dir: 'left', dur: 0.5 } });

  // S3–S5 — the daylight bars of December (real London times), three zoomed windows: sunrise · solar noon · sunset
  const COLS = { rise: [220, 600, 7 * 3600 + 40 * 60, 8 * 3600 + 10 * 60], noon: [760, 1160, 11 * 3600 + 47 * 60, 12 * 3600 + 5 * 60], set: [1320, 1700, 15 * 3600 + 48 * 60, 16 * 3600 + 3 * 60] };
  const cx = (k, s) => { const [a, b, s0, s1] = COLS[k]; return lerp(a, b, (s - s0) / (s1 - s0)); };
  const rowY = (d) => 270 + d * 21.5;
  P.shot(ev.c4_s3, (ctx, t) => {
    P.bgPaper(ctx, t);
    const ph5 = ev.c4_s4 + 0.2, ph6 = ev.c4_s5 + 0.2;
    // column frames + headers
    const hk = P.oc((t - ev.c4_s3) / 0.5);
    [['rise', 'SUNRISE', C.blue2], ['noon', 'SOLAR NOON', C.coral], ['set', 'SUNSET', C.ink2]].forEach(([k, lab, col]) => { const [a, b, s0, s1] = COLS[k];
      P.block(ctx, P.rRect(a - 14, 230, b - a + 28, 700, a, 2), C.white, { lw: 4, a: hk * 0.9 }); P.T(ctx, lab, (a + b) / 2, 210, { size: 36, color: col, alpha: hk });
      for (let m = Math.ceil(s0 / 300) * 300; m <= s1; m += 300) { const x = cx(k, m); P.line(ctx, x, 930, x, 948, C.ink, 3, hk); if (m % 600 === 0 || k === 'set') P.T(ctx, hms(m), x, 980, { size: 24, fam: 'slab', alpha: hk }); } });
    P.T(ctx, '≈', 680, 600, { size: 60, alpha: hk }); P.T(ctx, '≈', 1240, 600, { size: 60, alpha: hk });
    // rows: one per day
    for (let d = 0; d < 31; d++) { const k = P.oc((t - ev.c4_bar - d * 0.035) / 0.35); if (k <= 0) continue; const y = rowY(d);
      const xr = cx('rise', LDN.rise[d]), xs = cx('set', LDN.set[d]); const pulse = t > ev.c4_shorter && t < ev.c4_shorter + 0.8 ? 1 + 0.25 * Math.sin((t - ev.c4_shorter) * 8) : 1; const hh = 7 * pulse;
      ctx.save(); ctx.globalAlpha *= k; P.fill(ctx, P.rRect(xr, y - hh, 600 + 14 - xr, hh * 2, d, 0.8), C.sun); P.fill(ctx, P.rRect(746, y - hh, 428, hh * 2, d + 40, 0.8), C.sun); P.fill(ctx, P.rRect(1306, y - hh, xs - 1306, hh * 2, d + 80, 0.8), C.sun);
      if (d === 0 || d === 30 || d % 5 === 4) P.T(ctx, (d + 1) + ' DEC', 200, y + 8, { size: 20, fam: 'slab', align: 'right' }); ctx.restore(); }
    // noon dots + slide line
    const nk = P.fin(t, ev.c4_centred - 0.1, 0.4); if (nk > 0) for (let d = 0; d < 31; d++) P.circ(ctx, cx('noon', LDN.noon[d]), rowY(d), 6, C.coral, nk);
    const sk = P.oc((t - ev.c4_slide) / 0.8); if (sk > 0) { P.trace(ctx, [[cx('noon', LDN.noon[0]), rowY(0)], [cx('noon', LDN.noon[30]), rowY(30)]], sk, C.coral, 6); P.chip(ctx, 'NOON SLIDES →', 960, 1040, t, ev.c4_slide + 0.2, { size: 30, color: C.coral, fg: C.paper, t1: ph5 }); }
    // phase 5: sunset ends
    const p5 = P.fin(t, ph5, 0.4); if (p5 > 0) { const pts = []; for (let d = 0; d < 31; d++) pts.push([cx('set', LDN.set[d]), rowY(d)]); P.trace(ctx, pts, P.oc((t - ph5) / 1.6), C.ink, 6); for (const [x, y] of pts) P.circ(ctx, x, y, 5, C.ink, p5);
      if (t > ev.c4_12) { const [x, y] = pts[11]; P.ring(ctx, x, y, t, ev.c4_12, { r: 50, color: C.coral }); P.circ(ctx, x, y, 12, C.coral); P.chip(ctx, 'EARLIEST: 12 DEC, 15:51', 1500, rowY(11) - 50, t, ev.c4_12, { size: 26, color: C.coral, fg: C.paper }); }
      P.chip(ctx, 'SHRINKING WINS', 1510, 1040, t, ev.c4_wins, { size: 28, color: C.white, t1: ev.c4_doesnt }); P.chip(ctx, 'THE SLIDE WINS', 1510, 1040, t, ev.c4_doesnt, { size: 28, color: C.coral, fg: C.paper, t1: ph6 }); }
    // phase 6: sunrise ends
    const p6 = P.fin(t, ph6, 0.4); if (p6 > 0) { const pts = []; for (let d = 0; d < 31; d++) pts.push([cx('rise', LDN.rise[d]), rowY(d)]); P.trace(ctx, pts, P.oc((t - ev.c4_rise) / 1.4), C.blue2, 6); for (const [x, y] of pts) P.circ(ctx, x, y, 5, C.blue2, p6);
      if (t > ev.c4_endd) { const [x, y] = pts[30]; P.ring(ctx, x, y, t, ev.c4_endd, { r: 50, color: C.blue2 }); P.chip(ctx, 'LATEST: 30–31 DEC, 08:06', 420, 1040, t, ev.c4_endd, { size: 26, color: C.blue2, fg: C.paper }); }
      P.chip(ctx, 'BOTH PUSH LATER', 420, 1040, t, ev.c4_same, { size: 28, color: C.white, t1: ev.c4_endd }); }
    P.sol(ctx, { x: 1800, y: 380, s: 0.3, t, mood: t > ev.c4_12 ? 'happy' : 'think', mouth: P.talk(t), look: [-1, 0.3], k: P.fin(t, ev.c4_s3 + 0.5, 0.3) });
    P.source(ctx, 'sunrise-sunset.org, London, December 2026', t, ev.c4_bar + 1.2, { t1: ph5 });
  }, { in: { type: 'fade', dur: 0.4 } });

  // S6 — which leaves the real question: why would noon slide at all?
  P.shot(ev.c4_s6, (ctx, t) => {
    P.bgInk(ctx, t, { color: C.night2, stars: 40 });
    P.clock(ctx, 640, 540, 250, 12 * 60 + (t - ev.c4_s6) * 3, { k: P.pop(t, ev.c4_s6 + 0.1, 0.5) });
    P.sol(ctx, { x: 1300, y: 600, s: 0.9, t, mood: 'think', gesture: 'watch', mouth: P.talk(t), k: P.fin(t, ev.c4_s6 + 0.2, 0.4), look: [-0.6, 0.2], watchT: 12 * 60 + 3 });
    P.slab(ctx, 'WHY WOULD NOON SLIDE?', 960, 960, t, ev.c4_why, { size: 70, color: C.sun, fg: C.ink });
  }, { in: { type: 'wipe', dir: 'up', dur: 0.5, color: C.ink } });
})();
