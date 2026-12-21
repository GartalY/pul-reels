// Cold open — the last night of December: a crowd counts down · the sky does nothing (solstice ten days ago, no season, no star) ·
// who decided? · the trail: war, dictator, pope, ten missing days · DECEMBER = TEN · 4 promises · title. + shared chapter card / hook line.
(function () {
  const { U, G, P, SCORE: S } = globalThis; const { clamp, lerp, ease } = U; const { ev } = S; const C = P.C;
  const W = G.W, H = G.H;
  const NUMS = ['ONE', 'TWO', 'THREE', 'FOUR', 'FIVE', 'SIX'], ROM = ['I', 'II', 'III', 'IV', 'V', 'VI'];

  // ---------- chapter card: a round medallion (the inside of a cup) + title + hook line ----------
  P.chapterLine = (ctx, t, n, title, t0, t1) => {
    const a = P.win(t, t0, t1, 0.3); if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; const k = P.pop(t, t0, 0.5);
    if (k > 0) P.at(ctx, 410, 480, k, 0, () => { P.fill(ctx, P.circle(0, 0, 226), C.ink); ctx.save(); ctx.rotate(t * 0.12); for (let i = 0; i < 28; i++) { ctx.rotate(6.2832 / 28); P.fill(ctx, P.path([[-15, -176], [0, -216], [15, -176]]), C.clay); } ctx.restore(); P.shape(ctx, P.circle(0, 0, 166), C.ox, { lw: 6, line: C.gold }); P.T(ctx, ROM[n - 1], 0, 62, { size: 172, color: C.cream }); });
    P.sparkle(ctx, 410, 480, t, t0 + 0.08, { r: 290, seed: n, n: 14, colors: [C.gold, C.ox2, C.cream] });
    P.write(ctx, 'CHAPTER ' + NUMS[n - 1], 700, 370, t, t0 + 0.2, { size: 46, align: 'left', color: C.ox, stag: 0.1 });
    const fs = Math.min(100, 100 * 1080 / P.measure(ctx, title.toUpperCase(), 100)); const tw = P.measure(ctx, title.toUpperCase(), fs);
    P.write(ctx, title.toUpperCase(), 700, 390 + fs * 1.02, t, t0 + 0.4, { size: fs, align: 'left', stag: 0.08, color: C.ink });
    const uk = P.oc((t - t0 - 0.7) / 0.6); if (uk > 0) P.meander(ctx, 700, 420 + fs * 1.15, tw * uk, 40, C.ox, 1, 0, 6); ctx.restore(); };
  P.hookLine = (ctx, h, t, t1) => {
    const a = clamp((t - (h.t - 0.3)) / 0.35), b = 1 - clamp((t - (t1 - 0.4)) / 0.35); const k = Math.min(ease.outCubic(a), b); if (k <= 0.01) return;
    const size = 56, maxW = 1380, sp = P.measure(ctx, ' ', size, 'body', 700); const lines = [[]]; let x = 0;
    for (const w of h.words) { const ww = P.measure(ctx, w.w, size, 'body', 700); if (x + ww > maxW && x > 0) { lines.push([]); x = 0; } lines[lines.length - 1].push({ ...w, x, ww }); x += ww + sp; }
    const lh = size * 1.3, Hh = lines.length * lh + 66, y0 = 740, bx = W / 2 - maxW / 2 - 60, bw = maxW + 120;
    ctx.save(); ctx.globalAlpha *= k; ctx.translate(0, (1 - k) * 30); P.panel(ctx, bx, y0 - 34, bw, Hh, { fill: C.ink, line: C.gold });
    lines.forEach((ln, li) => { const lw = ln.length ? ln[ln.length - 1].x + ln[ln.length - 1].ww : 0; const ox = W / 2 - lw / 2;
      for (const w of ln) { const q = clamp((t - w.t) / 0.14); P.T(ctx, w.w, ox + w.x, y0 + 46 + li * lh, { size, fam: 'body', weight: 700, align: 'left', color: C.cream, alpha: 0.22 + 0.78 * q }); } }); ctx.restore(); };
  P.cardShot = (c, n, title, bg, o = {}) => P.shot(S.CH[c].t0, (ctx, t, s) => {
    P.bg(ctx, t, { color: C.clay, stars: 10, seed: n * 3, disc: { x: 1450, y: 330, r: 520, a: 0.4 } }); if (bg) bg(ctx, t, s);
    const h = ev[c + '_hook'], up = h ? P.eio((t - (h.t - 0.45)) / 0.5) : 0;
    ctx.save(); ctx.translate(0, -130 * up); P.chapterLine(ctx, t, n, title, S.CH[c].t0 + 0.1, ev[c + '_cardOut']); ctx.restore();
    if (h) P.hookLine(ctx, h, t, ev[c + '_cardOut']);
  }, Object.assign({ in: { type: 'wipe', dir: 'left', dur: 0.6 } }, o));

  // crowd seen from behind/profile, arms up on the beat
  P.crowd = (ctx, t, y, n, { up = 0, s = 0.55, seed = 1, x0 = 60, x1 = W - 60, k = 1, robes = ['tunic', 'toga', 'tunic', 'gown'], cols = [C.ox, C.cream2, C.sea2, C.gold3, C.ox2], hold, enter = 1, nod = 0, lift = 0 } = {}) => { for (let i = 0; i < n; i++) { const q = clamp(k * (n + 4) / 4 - i / 4); if (q <= 0) continue; const h = P.H(i, seed), x = lerp(x0, x1, (i + 0.5) / n) + (h - 0.5) * 40; const j = up * Math.abs(Math.sin(t * (4.5 + h * 2) + i)) * 18; const u = up; const wv = Math.sin(t * 5 + i * 1.7) * 0.2 * up; const en = P.oc(clamp(enter * 1.5 - (i % 4) * 0.12)), side = i < n / 2 ? -1 : 1, moving = en < 0.97;
      P.man(ctx, { x: x + side * (1 - en) * 900, walk: moving ? 1.5 : 0, nod: nod * (i % 2 ? 1 : 1), y: y - j - lift + (P.H(i, seed + 3)) * 18, s: s * (0.9 + 0.2 * P.H(i, seed + 1)), t: t + i, seed: i, dir: moving || nod ? -side : i % 2 ? 1 : -1, robe: robes[i % robes.length], col: cols[i % cols.length], trim: C.gold, arm: [lerp(1.2, -1.1, u) + wv, lerp(0.6, -1.4, u)], arm2: [lerp(1.9, -2.0, u) - wv, lerp(1.5, -1.7, u)], beard: i % 5 === 0 ? C.black3 : null, mouth: u * (0.4 + 0.4 * Math.sin(t * 9 + i)), k: q, hold: hold ? hold(i) : null }); } };
  // the orbit seen from above: sun, ellipse with month ticks, Earth at angle a
  P.orbit = (ctx, cx, cy, rx, ry, a, t, { er = 40, label = true, trail = 0 } = {}) => { P.stroke(ctx, P.ell(cx, cy, rx, ry), C.clay2, 4, 0.75, [4, 16]); if (trail) P.stroke(ctx, (c) => { c.beginPath(); c.ellipse(cx, cy, rx, ry, 0, a - trail, a); }, C.gold, 7); P.sun(ctx, cx, cy, 78, t); if (label) for (let i = 0; i < 12; i++) { const q = -Math.PI / 2 + i * Math.PI / 6; P.circ(ctx, cx + Math.cos(q) * rx, cy + Math.sin(q) * ry, 6, C.cream2); } P.earth(ctx, cx + Math.cos(a) * rx, cy + Math.sin(a) * ry, er, t); return [cx + Math.cos(a) * rx, cy + Math.sin(a) * ry]; };

  // S1 — midnight, a crowd, a clock, the countdown
  P.shot(ev.c0_s1, (ctx, t) => {
    P.bg(ctx, t, { color: C.ink, stars: 16, seed: 2, floor: 958 }); const m = 59 + clamp((t - 0.3) / (ev.c0_ten - 0.3)); const look = P.eio((t - ev.c0_clock + 0.55) / 0.45), back = P.fin(t, ev.c0_bil - 0.15, 0.9);
    // camera: starts inside the clock face, pulls back to the crowd, then leans in for the countdown
    const z = lerp(3.4, 1, P.eio((t + 0.25) / 2.3)) * (1 + 0.06 * P.eio((t - ev.c0_clock) / 2.6)); ctx.save(); ctx.translate(960, 385); ctx.scale(z, z); ctx.translate(-960, -385);
    P.floor(ctx, 958, C.clay); for (let i = 0; i < 5; i++) { const x = 130 + i * 415; P.column(ctx, x + (i > 2 ? 40 : -10), 958, 520 + (i % 2) * 60, 86, C.black3, 1); }
    // swinging pendulum + ticking second hand
    const pa = Math.sin(t * Math.PI) * 0.34; P.at(ctx, 960, 385, 1, pa, () => { P.line(ctx, 0, 250, 0, 430, C.gold3, 10); P.shape(ctx, P.circle(0, 450, 40), C.gold, { lw: 5 }); });
    const pl = 1 + 0.05 * Math.exp(-Math.max(0, t - ev.c0_clock) * 5) * (t > ev.c0_clock ? 1 : 0); P.at(ctx, 960, 385, pl, 0, () => { P.clock(ctx, 0, 0, 270, 11, m); const sec = Math.floor(t * 2) + P.oc(clamp((t * 2 % 1) / 0.18)) - 1; P.at(ctx, 0, 0, 1, (sec / 60) * 6.2832 * 2.5 - 0.6, () => { P.line(ctx, 0, 34, 0, -196, C.sea2, 5); P.circ(ctx, 0, 0, 11, C.sea2); }); });
    P.ring(ctx, 960, 385, t, ev.c0_ten, { r: 420, lw: 12, color: C.gold });
    // the back row arrives on "billions"
    if (back > 0) { ctx.save(); ctx.globalAlpha *= 0.8; P.crowd(ctx, t + 3, 900, 18, { s: 0.56, seed: 21, enter: back, up: P.fin(t, ev.c0_count - 0.1, 0.4), nod: -0.35 * look, x0: 20, x1: W - 20 }); ctx.restore(); }
    P.crowd(ctx, t, 956, 15, { up: P.fin(t, ev.c0_count - 0.2, 0.4), s: 0.7, enter: clamp((t + 0.2) / 2.2), nod: -0.35 * look }); ctx.restore();
    P.chip(ctx, '31 DECEMBER', 330, 190, t, ev.c0_night, { size: 46, color: C.ox2, rot: -0.03 }); P.chip(ctx, 'BILLIONS OF PEOPLE', 1560, 190, t, ev.c0_bil, { size: 40, color: C.cream, rot: 0.03 });
    [['4', ev.c0_count], ['3', ev.c0_count + 0.42], ['2', ev.c0_count + 0.84], ['1', ev.c0_count + 1.26]].forEach(([s, t0], i) => { const q = t - t0; if (q >= 0 && (q < 0.42 || (i === 3 && q < 0.9))) { const e = 1.3 - 0.3 * P.oc(q / 0.2); for (const x of [400, 1520]) P.at(ctx, x, 470, e, 0, () => P.TT(ctx, s, 0, 80, { size: 260, col: C.ox2, ink: C.gold2 })); } });
    for (let i = 0; i < 6; i++) P.firework(ctx, [300, 1620, 520, 1400, 180, 1740][i], [300, 280, 170, 180, 520, 500][i], t, ev.c0_ten + i * 0.16, 170, [C.gold, C.ox2, C.sea3][i % 3], i);
  }, { in: { type: 'fade', dur: 0.2 } });

  // S2 — the sky at that exact moment: nothing. Earth keeps rolling along its orbit
  P.shot(ev.c0_s2, (ctx, t) => {
    P.bg(ctx, t, { color: C.ink, stars: 26, seed: 11 }); const a = -Math.PI / 2 - 0.55 + (t - ev.c0_s2) * 0.055 + P.eio((t - ev.c0_earth) / 2.4) * 0.5;
    const [ex, ey] = P.orbit(ctx, 700, 560, 520, 340, a, t, { er: 58, trail: P.fin(t, ev.c0_earth, 1) * 0.7 });
    P.moon(ctx, ex + Math.cos(t * 0.9) * 100, ey + Math.sin(t * 0.9) * 54, 15);
    P.man(ctx, { x: 260, y: 1010, s: 0.62, t, robe: 'tunic', nod: -0.5 * P.fin(t, ev.c0_look, 0.4), arm: [-0.9, -1.0], k: P.fin(t, ev.c0_s2 + 0.1, 0.4) });
    P.plaque(ctx, 'NOTHING HAPPENS', 1510, 250, t, ev.c0_noth, { size: 58, color: C.ox2 });
    [['SOLSTICE', '10 days ago', ev.c0_sol], ['NEW SEASON', 'no', ev.c0_sea], ['STARS LINE UP', 'no', ev.c0_star]].forEach(([s, r, t0], i) => { const k = P.pop(t, t0 - 0.25, 0.4); if (k <= 0) return; P.at(ctx, 1510, 440 + i * 145, k, 0, () => { P.panel(ctx, -300, -58, 600, 116); P.T(ctx, s, -262, 18, { size: 44, align: 'left' }); if (i) { const q = P.oc((t - t0) / 0.25); P.line(ctx, 206, -24, lerp(206, 254, q), lerp(-24, 24, q), C.ox2, 13); P.line(ctx, 254, -24, lerp(254, 206, q), lerp(-24, 24, q), C.ox2, 13); } else P.T(ctx, r, 270, 14, { size: 36, fam: 'body', align: 'right', color: C.ox }); }); });
    P.chip(ctx, 'EARTH JUST KEEPS ROLLING', 1510, 900, t, ev.c0_earth, { size: 36, color: C.gold });
  }, { in: { type: 'push', dir: 'up', dur: 0.5 } });

  // S3 — who decided this ordinary midnight is the edge of a year? a door in the dark
  P.shot(ev.c0_s3, (ctx, t) => {
    P.bg(ctx, t, { color: C.ink, stars: 18, seed: 13, floor: 930 }); const op = P.eio((t - ev.c0_mid) / 1.1);
    P.glow(ctx, 960, 560, 620 * op + 1, C.gold2, op); P.door(ctx, 960, 930, 430, 640, op, { inside: () => { P.sun(ctx, 960, 610, 110, t, { a: op }); P.crowd(ctx, t, 940, 3, { s: 0.4, x0: 800, x1: 1120 }); } });
    P.T(ctx, 'THIS YEAR', 400, 480, { size: 70, color: C.clay2, alpha: P.fin(t, ev.c0_who, 0.4) }); P.T(ctx, 'NEXT YEAR', 1520, 480, { size: 70, color: C.gold2, alpha: P.fin(t, ev.c0_edge - 0.3, 0.4) });
    P.plaque(ctx, 'WHO DECIDED?', 960, 170, t, ev.c0_who, { size: 80, color: C.ox2 });
    P.man(ctx, { x: lerp(330, 560, P.eio((t - ev.c0_s3) / 3.5)), y: 926, s: 0.95, t, walk: t < ev.c0_edge ? 0.8 : 0, robe: 'tunic', col: C.sea2 });
  }, { in: { type: 'fade', dur: 0.4 } });

  // S4 — the trail: a war, a dictator, a pope, ten days that never existed (a procession on the vase)
  P.shot(ev.c0_s4, (ctx, t) => {
    P.bg(ctx, t, { color: C.clay, stars: 8, seed: 14, floor: 900 }); const y = 896; const wk = 0.55; P.write(ctx, 'THE TRAIL', 960, 170, t, ev.c0_s4 + 0.15, { size: 72, color: C.ox3 }); { const n = 30, q = clamp((t - ev.c0_s4) / (ev.c0_days - ev.c0_s4)) * n; for (let i = 0; i < q; i++) P.fill(ctx, P.ell(110 + i * 58, 872 + (i % 2) * 18, 17, 7), C.ox3, 0.55); }
    const put = (x, t0, lab, fn) => { const k = P.fin(t, t0 - 0.3, 0.45); if (k <= 0) return; const xx = x + (1 - P.oc(k)) * 260 - (t - t0) * 9; ctx.save(); ctx.globalAlpha *= k; fn(xx); ctx.restore(); P.chip(ctx, lab, xx, 260, t, t0, { size: 40, color: C.ink, fg: C.gold2 }); };
    put(300, ev.c0_war, 'A WAR', (x) => { P.man(ctx, { x: x - 80, y, s: 1.05, t, walk: wk, robe: 'armor', hat: 'helmet', hold2: P.spear, arm2: [0.4, -0.5] }); P.man(ctx, { x: x + 90, y, s: 1.05, t: t + 0.5, walk: wk, robe: 'armor', hat: 'helmet', col: C.sea2, hold2: P.spear, arm2: [0.4, -0.5] }); });
    put(760, ev.c0_dict, 'A DICTATOR', (x) => P.man(ctx, { x, y, s: 1.18, t, robe: 'toga', col: C.cream, trim: C.ox2, hat: 'laurel', arm: [-0.3, -0.7], walk: wk }));
    put(1160, ev.c0_pope, 'A POPE', (x) => P.man(ctx, { x, y, s: 1.12, t, robe: 'gown', col: C.white, trim: C.gold, hat: 'mitre', beard: C.white, hold: P.staff, arm: [0.5, -0.2] }));
    put(1600, ev.c0_days, 'TEN LOST DAYS', (x) => P.tablet(ctx, x, 610, 0.86, { title: 'OCTOBER', n: 31, gone: (d) => (d > 4 && d < 15 ? (t - ev.c0_days - 0.35 - (d - 5) * 0.08) / 0.8 : 0) }));
  }, { in: { type: 'wipe', dir: 'left', dur: 0.5 } });

  // S4b — DECEMBER. It means ten.
  P.shot(ev.c0_s4b, (ctx, t) => {
    P.bg(ctx, t, { color: C.ox3, stars: 14, seed: 15, disc: { x: 960, y: 470, r: 620, a: 0.35, col: C.ox } }); P.push(ctx, (t - ev.c0_s4b) / 6, 960, 480, 0.03);
    P.write(ctx, 'A WORD YOU KNOW', 960, 210, t, ev.c0_clue - 0.1, { size: 54, color: C.gold2 });
    const w = 'DECEMBER'; const size = 210; { const bw = 150; for (let i = 0; i < 8; i++) { const q = P.pop(t, ev.c0_s4b + 0.1 + i * 0.07, 0.3) * P.fout(t, ev.c0_dec + 0.1, 0.25); if (q > 0) P.at(ctx, 960 + (i - 3.5) * bw * 1.12, 430 + Math.sin(t * 4 + i) * 8, q, 0, () => { P.panel(ctx, -bw / 2, -95, bw, 190, { fill: C.ox }); P.T(ctx, '?', 0, 34, { size: 100, color: C.gold2 }); }); } } let x = 960 - P.measure(ctx, w, size) / 2; for (let i = 0; i < 8; i++) { const cw = P.measure(ctx, w[i], size); const k = P.pop(t, ev.c0_dec - 0.1 + i * 0.05, 0.35); const hot = i < 5 && t > ev.c0_means - 0.1; if (k > 0) P.at(ctx, x + cw / 2, 500 + (hot ? -14 * Math.sin(clamp((t - ev.c0_means - i * 0.06) / 0.35) * Math.PI) : 0), k, 0, () => P.TT(ctx, w[i], 0, 0, { size, col: C.ink, ink: hot ? C.gold : C.cream })); x += cw; }
    const hx = 960 - P.measure(ctx, w, size) / 2, hw = P.measure(ctx, 'DECEM', size); const q = P.oc((t - ev.c0_means) / 0.4); if (q > 0) P.line(ctx, hx, 545, hx + hw * q, 545, C.gold, 12);
    const tk = P.pop(t, ev.c0_ten2, 0.45); if (tk > 0) P.at(ctx, hx + hw / 2, 760, tk, -0.03, () => { P.panel(ctx, -290, -95, 580, 190, { fill: C.cream }); P.T(ctx, 'DECEM = 10', 0, 32, { size: 88, color: C.ox }); }); P.sparkle(ctx, hx + hw / 2, 760, t, ev.c0_ten2, { r: 330, n: 14, colors: [C.gold, C.cream] });
    const mk = P.pop(t, ev.c0_ten2 + 0.5, 0.4); if (mk > 0) P.at(ctx, 1500, 770, mk, 0.05, () => { P.panel(ctx, -190, -70, 380, 140, { fill: C.ink, line: C.gold }); P.T(ctx, 'MONTH 12?', 0, 18, { size: 50, color: C.cream }); });
  }, { in: { type: 'push', dir: 'left', dur: 0.45 } });

  // S5 — four promises
  P.shot(ev.c0_s5, (ctx, t) => {
    P.bg(ctx, t, { color: C.cream, stars: 10, seed: 16, floor: 960 }); P.write(ctx, 'BY THE END OF THIS VIDEO', 960, 180, t, ev.c0_s5 + 0.2, { size: 62, color: C.ox });
    const cards = [['MONTH TWELVE', 'CALLED TEN', ev.c0_p1, C.ox], ['A YEAR OF', '445 DAYS', ev.c0_p2, C.ink], ['BORN', 'TWICE', ev.c0_p3, C.sea2], ['A TWO-FACED', 'GOD', ev.c0_p4, C.ox2]];
    cards.forEach(([a, b, t0, col], i) => { const gk = P.pop(t, ev.c0_s5 + 0.25 + i * 0.12, 0.35); if (gk > 0) P.at(ctx, 290 + i * 446, 580, gk, 0, () => { P.stroke(ctx, P.rrect(-196, -296, 392, 592, 8), C.cream3, 6, 1, [22, 18]); P.T(ctx, ['I', 'II', 'III', 'IV'][i], 0, 40, { size: 130, color: C.cream3 }); }); const k = P.pop(t, t0 - 0.1, 0.45); if (k <= 0) return; P.at(ctx, 290 + i * 446, 580 + Math.sin(t * 1.4 + i) * 6, k, i % 2 ? 0.02 : -0.02, () => { P.panel(ctx, -200, -300, 400, 600, { fill: col, line: C.ink }); P.mode(C.ink);
      ctx.save(); P.rrect(-184, -284, 368, 430, 4)(ctx); ctx.clip();
      if (i === 0) { P.T(ctx, 'XII', 0, -100, { size: 130, color: C.cream }); P.T(ctx, 'X', 0, 80, { size: 190, color: C.gold2 }); P.strike(ctx, -110, -90, 110, -170, t, t0 + 0.4, C.gold, 12); }
      if (i === 1) { P.wheel(ctx, 0, -80, 150, { months: Array.from({ length: 15 }, (_, q) => ({ n: '', d: q < 13 ? 29 : 34, col: q > 11 ? C.ox2 : undefined })), total: 445, rot: t * 0.25, center: () => P.T(ctx, '445', 0, 20, { size: 54, color: C.cream }) }); }
      if (i === 2) { P.man(ctx, { x: -40, y: 220, s: 0.95, t, robe: 'coat', col: C.ink, hat: 'wig', arm: [-0.4, -0.9] }); P.chip(ctx, '1731', 110, -230, t, t0 + 0.2, { size: 34 }); P.chip(ctx, '1732', 110, -160, t, t0 + 0.45, { size: 34, color: C.gold }); }
      if (i === 3) { P.janus(ctx, { x: 0, y: 330, s: 1.0, t, col: C.ink, gesture: 'cheer', gt: t0 }); }
      ctx.restore(); P.T(ctx, a, 0, 200, { size: 34, color: C.cream }); P.T(ctx, b, 0, 258, { size: 52, color: C.gold2 }); P.mode(C.cream); }); });
  }, { in: { type: 'fade', dur: 0.35 } });

  // S6 — the question
  P.shot(ev.c0_s6, (ctx, t) => {
    P.bg(ctx, t, { color: C.clay, stars: 10, seed: 17, floor: 930, disc: { x: 1300, y: 500, r: 560 } });
    P.janus(ctx, { x: 560, y: 928, s: 1.5, t, mouth: P.talk(t), gesture: 'present', gt: ev.c0_s6 + 0.3 }); P.page(ctx, 1320, 540, 1.7, 'JANUARY', '1', { k: P.pop(t, ev.c0_jan - 0.1, 0.45), rot: 0.03 }); P.T(ctx, 'WHY?', 900, 270, { size: 100, color: C.ox, alpha: P.fin(t, ev.c0_s6 + 0.35, 0.3) });
  }, { in: { type: 'fade', dur: 0.35 } });

  // TITLE
  P.shot(ev.title0, (ctx, t) => {
    P.bg(ctx, t, { color: C.ink, stars: 22, seed: 9, disc: { x: 960, y: 430, r: 760, a: 0.5, col: C.ox3 } });
    const pos = [[960, 230], [960, 390], [960, 590]], cols = [C.cream, C.clay, C.ox2], fgs = [C.ink, C.ink, C.white], sz = [78, 84, 150];
    ev.titleWords.forEach((w, i) => P.plaque(ctx, w.w, pos[i][0], pos[i][1], t, w.t, { size: sz[i], color: cols[i], fg: fgs[i], rot: [-0.02, 0.015, -0.012][i] }));
    P.T(ctx, 'A war, a dictator, a pope, and ten days that never existed', 960, 790, { size: 44, fam: 'body', weight: 500, color: C.cream, alpha: P.fin(t, ev.titleSub, 0.4) });
    const bk = P.pop(t, ev.titleBrand, 0.5); if (bk > 0) { P.brandPlanet(ctx, 775, 912, 30 * bk, t, 1); P.T(ctx, 'WHYVERSE', 1010, 933, { size: 62, color: C.cream, alpha: clamp(bk) }); }
    const kk = P.oc((t - ev.titleJ) / 0.8); if (kk > 0) P.janus(ctx, { x: lerp(W + 220, 1680, kk), y: 1040, s: 0.92, t, gesture: 'wave' });
    P.man(ctx, { x: lerp(-200, 230, P.oc((t - ev.titleBrand) / 0.9)), y: 1030, s: 0.95, t, robe: 'armor', hat: 'helmet', hold: P.spear, arm: [0.5, -0.2], walk: t < ev.titleBrand + 0.8 ? 1 : 0 });
  }, { in: { type: 'flash', dur: 0.25 } });
})();
