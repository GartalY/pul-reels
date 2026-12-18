// Cold open — 1 a.m., "one more video" ×3, suddenly it's 2 · half of them you didn't even enjoy, and you still couldn't stop ·
// this week: on 17 Dec 2026 the EU fined TikTok €1.91 billion — not for a data leak, for its design · the same tricks live in
// almost every feed, maybe the one you're watching · 4 promises · WHY CAN'T YOU STOP SCROLLING?  + the shared chapter card / hook line.
(function () {
  const { U, G, P, SCORE: S, Data } = globalThis; const { clamp, lerp, ease } = U; const { ev } = S; const C = P.C;
  const W = G.W, H = G.H;

  // ---------- chapter card + hook line (MCM) ----------
  const NUMS = ['ONE', 'TWO', 'THREE', 'FOUR', 'FIVE', 'SIX'];
  const CARD_COL = [C.teal, C.mustard, C.tomato, C.olive, C.plum, C.teal2];
  P.chapterLine = (ctx, t, n, title, t0, t1) => {
    const a = P.win(t, t0, t1, 0.3); if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a;
    const k = P.pop(t, t0, 0.5);
    if (k > 0) P.at(ctx, 430, 470, k, -0.06, () => {
      P.burst(ctx, 0, 0, 150, 230, { n: 14, col: C.mustard2, rot: t * 0.15 });
      P.shape(ctx, P.blob(0, 0, 160, 140, n + 3, 7, 0.18), CARD_COL[n - 1], { lw: 5, off: [9, 7] });
      P.TT(ctx, String(n), 0, 78, { size: 230, col: C.ink, ink: C.white, off: [7, 6] }); });
    P.sparkle(ctx, 430, 470, t, t0 + 0.08, { r: 260, seed: n, n: 14 });
    P.write(ctx, 'Chapter ' + NUMS[n - 1].toLowerCase(), 680, 360, t, t0 + 0.2, { size: 64, align: 'left', color: C.tomato2, fam: 'script', stag: 0.1 });
    const fs = Math.min(104, 104 * 1080 / P.measure(ctx, title.toUpperCase(), 104)); const tw = P.measure(ctx, title.toUpperCase(), fs);
    P.write(ctx, title.toUpperCase(), 680, 380 + fs * 1.0, t, t0 + 0.4, { size: fs, align: 'left', stag: 0.08, color: C.ink });
    const uk = P.oc((t - t0 - 0.7) / 0.5); if (uk > 0) { P.line(ctx, 680, 410 + fs * 1.25, 680 + tw * uk, 410 + fs * 1.25, C.tomato, 10); P.atom(ctx, 680 + tw * uk + 26, 410 + fs * 1.25, 26 * uk, C.mustard, 1, t); }
    ctx.restore();
  };
  P.hookLine = (ctx, h, t, t1) => {
    const a = clamp((t - (h.t - 0.3)) / 0.35), b = 1 - clamp((t - (t1 - 0.4)) / 0.35); const k = Math.min(ease.outCubic(a), b); if (k <= 0.01) return;
    const size = 54, maxW = 1360, sp = P.measure(ctx, ' ', size, 'head', 700); const lines = [[]]; let x = 0;
    for (const w of h.words) { const ww = P.measure(ctx, w.w, size, 'head', 700); if (x + ww > maxW && x > 0) { lines.push([]); x = 0; } lines[lines.length - 1].push({ ...w, x, ww }); x += ww + sp; }
    const lh = size * 1.35, Hh = lines.length * lh + 64, y0 = 730, bx = W / 2 - maxW / 2 - 60, bw = maxW + 120;
    ctx.save(); ctx.globalAlpha *= k; ctx.translate(0, (1 - k) * 30);
    P.panel(ctx, bx, y0 - 34, bw, Hh, { fill: C.white, shadow: 0.15 });
    P.atom(ctx, bx + 10, y0 - 30, 34, C.tomato, 1, t * 0.4);
    lines.forEach((ln, li) => { const lw = ln.length ? ln[ln.length - 1].x + ln[ln.length - 1].ww : 0; const ox = W / 2 - lw / 2;
      for (const w of ln) { const q = clamp((t - w.t) / 0.14); G.text(ctx, w.w, ox + w.x, y0 + 44 + li * lh, { size, fam: 'Jost', weight: 700, color: C.ink, alpha: 0.2 + 0.8 * q, boil: 0 }); } });
    ctx.restore();
  };
  P.cardShot = (c, n, title, bg, o = {}) => P.shot(S.CH[c].t0, (ctx, t, s) => {
    P.bg(ctx, t, { color: C.paper, stars: 10, seed: n * 3 }); if (bg) bg(ctx, t, s);
    const h = S.ev[c + '_hook'], up = h ? ease.inOutCubic(clamp((t - (h.t - 0.45)) / 0.5)) : 0;
    ctx.save(); ctx.translate(0, -150 * up); P.chapterLine(ctx, t, n, title, S.CH[c].t0 + 0.1, S.ev[c + '_cardOut']); ctx.restore();
    if (h) P.hookLine(ctx, h, t, S.ev[c + '_cardOut']);
  }, Object.assign({ in: { type: 'wipe', dir: 'left', dur: 0.6 } }, o));

  // S1 — 1 a.m. in bed, phone glowing: "one more" ×3, the clock jumps to 2:00
  P.shot(ev.c0_s1, (ctx, t) => {
    P.bg(ctx, t, { color: C.night, stars: 0, seed: 2 });
    ctx.save(); P.push(ctx, t / ev.c0_s2, 900, 600, 0.035); ctx.translate(-40, 150);
    const late = t > ev.c0_two; P.bedroom(ctx, t, { clock: late ? '2:00' : '1:00' });
    // the phone over the face, glowing, feed always moving
    P.phone(ctx, 990, 380, 0.42, t, { scroll: t * 160, seed: 3, rot: 0.25, glow: 0.6 + 0.1 * Math.sin(t * 3) });
    ctx.restore();
    // "ONE MORE" chips stack
    [ev.c0_m1, ev.c0_m2, ev.c0_m3].forEach((t0, i) => P.chip(ctx, i === 0 ? 'ONE MORE' : i === 1 ? 'ONE MORE…' : 'JUST ONE MORE', 1200 + i * 60, 210 + i * 90, t, t0, { size: 40, color: [C.mustard2, C.pink, C.tomato][i], fg: i === 2 ? C.white : C.ink, rot: -0.04 + i * 0.03 }));
    P.ring(ctx, 1650, 650, t, ev.c0_two, { r: 160, color: C.tomato, lw: 8 });
    P.chip(ctx, '1:00 → 2:00', 1650, 470, t, ev.c0_two, { size: 38, color: C.white });
  }, { in: { type: 'fade', dur: 0.3 } });

  // S2 — the phone up close: half the videos you didn't even enjoy (grey "meh" faces) · and still couldn't stop
  P.shot(ev.c0_s2, (ctx, t) => {
    P.bg(ctx, t, { color: C.teal3, stars: 8, seed: 4 });
    const sc = t * 300 + Math.max(0, t - ev.c0_stop) * 300;
    P.phone(ctx, 760, 560, 1.15, t, { scroll: sc, seed: 7, glow: 0.35 });
    P.thumb(ctx, 900, 840, 0.9, (Math.sin(t * 6) * 0.5 + 0.5));
    // enjoyment meter: faces tick by, half go grey
    const n = 10; for (let i = 0; i < n; i++) { const k = P.pop(t, ev.c0_s2 + 0.3 + i * 0.16, 0.3); if (k <= 0) continue; const x = 1260 + (i % 5) * 110, y = 360 + Math.floor(i / 5) * 130;
      const meh = i % 2 === 1 && t > ev.c0_half; P.at(ctx, x, y, k, 0, () => { P.shape(ctx, P.circle(0, 0, 42), meh ? C.grey : C.mustard2, { lw: 3.5, off: [4, 3] });
        P.circ(ctx, -14, -8, 5, C.ink); P.circ(ctx, 14, -8, 5, C.ink); if (meh) P.line(ctx, -14, 16, 14, 16, C.ink, 4); else P.stroke(ctx, (c) => { c.beginPath(); c.arc(0, 6, 14, 0.3, 2.84); }, C.ink, 4); }); }
    P.chip(ctx, "HALF: NOT EVEN FUN", 1480, 240, t, ev.c0_half, { size: 38, color: C.white });
    P.plaque(ctx, "COULDN'T STOP", 1480, 700, t, ev.c0_stop, { size: 74, color: C.tomato });
    P.goldie(ctx, { x: 1560, y: 1040, s: 0.62, t, mood: t > ev.c0_fun ? 'worry' : 'think', mouth: P.talk(t), look: [-1, -0.3], k: P.fin(t, ev.c0_strange - 0.3, 0.5), gesture: t > ev.c0_strange && t < ev.c0_half ? 'think' : 'idle' });
  }, { in: { type: 'push', dir: 'left', dur: 0.5 } });

  // S3 — this week, history: 17 Dec 2026, the EU fined TikTok €1.91 billion · not for a data leak · for its design
  P.shot(ev.c0_s3, (ctx, t) => {
    P.bg(ctx, t, { color: C.paper, stars: 12, seed: 5 });
    P.chip(ctx, 'THIS WEEK', 300, 150, t, ev.c0_s3 + 0.2, { size: 36, color: C.tomato, fg: C.white });
    P.chip(ctx, '17 DECEMBER 2026', 330, 250, t, ev.c0_dec, { size: 40, color: C.white, rot: -0.03 });
    P.euFlag(ctx, 470, 500, 150, t, { k: P.pop(t, ev.c0_eu, 0.5), spin: t * 0.1 });
    P.T(ctx, 'EUROPEAN COMMISSION', 470, 700, { size: 34, alpha: P.fin(t, ev.c0_eu + 0.2, 0.4) });
    P.counter(ctx, { x: 1260, y: 330, t, t0: ev.c0_cnt0, t1: ev.c0_bn, to: 1.91, decimals: 2, prefix: '€', suffix: ' BILLION', size: 120, sub: 'fine for TikTok', under: C.mustard2 });
    P.stamp(ctx, 'FINED', 1600, 170, t, ev.c0_fined, { size: 64 });
    // not a data leak (crossed) · its design (phone blueprint)
    const lk = P.pop(t, ev.c0_leak - 0.2, 0.4); if (lk > 0) P.at(ctx, 980, 700, lk, -0.04, () => { P.panel(ctx, -200, -60, 400, 120, { fill: C.white }); P.T(ctx, 'A DATA LEAK', 0, 16, { size: 44, color: C.ink2 });
      const x = P.oc((t - ev.c0_leak - 0.15) / 0.3); P.line(ctx, -190, -40, lerp(-190, 190, x), lerp(-40, 40, x), C.tomato, 10); });
    const dk = P.pop(t, ev.c0_design, 0.5); if (dk > 0) P.at(ctx, 1480, 760, dk, 0.03, () => { P.phone(ctx, 0, 0, 0.5, t, { scroll: t * 120, seed: 9 });
      P.chip(ctx, 'INFINITE SCROLL', -260, -90, t, ev.c0_design + 0.25, { size: 28, color: C.mustard2 }); P.chip(ctx, 'AUTOPLAY', 240, -30, t, ev.c0_design + 0.4, { size: 28, color: C.sky }); P.chip(ctx, 'PERSONAL FEED', -250, 90, t, ev.c0_design + 0.55, { size: 28, color: C.pink }); });
    P.plaque(ctx, 'FOR ITS DESIGN', 1480, 1000, t, ev.c0_design, { size: 54, color: C.teal, spark: true });
    P.source(ctx, 'European Commission, 17 Dec 2026', t, ev.c0_bn + 0.3, { t1: ev.c0_design - 0.2 });
  }, { in: { type: 'wipe', dir: 'up', dur: 0.5 } });

  // S4 — not only one app: the same tricks live in almost every feed · maybe even the one you're watching right now
  P.shot(ev.c0_s4, (ctx, t) => {
    P.bg(ctx, t, { color: C.mustard, stars: 10, seed: 6 });
    const cols = [C.teal, C.tomato, C.plum, C.olive, C.ink, C.teal2];
    for (let i = 0; i < 6; i++) { const k = P.pop(t, ev.c0_s4 + 0.2 + i * 0.12, 0.4); const x = 260 + i * 280, y = 470 + (i % 2) * 40 + Math.sin(t * 1.4 + i) * 8;
      P.phone(ctx, x, y, 0.55, t, { k, scroll: t * (140 + i * 25), seed: 20 + i, body: cols[i], rot: (i - 2.5) * 0.03 }); }
    P.plaque(ctx, 'THE SAME TRICKS', 960, 140, t, ev.c0_tricks, { size: 64, color: C.white, fg: C.ink });
    // this screen: a little "you are here" pointer at the viewer
    const mk = P.pop(t, ev.c0_maybe, 0.45); if (mk > 0) { P.at(ctx, 960, 880, mk, 0, () => { P.panel(ctx, -330, -70, 660, 140, { fill: C.tomato }); P.T(ctx, 'MAYBE EVEN THIS ONE', 0, 18, { size: 50, color: C.white }); }); }
    P.goldie(ctx, { x: 1700, y: 1060, s: 0.55, t, mood: 'surprise', gesture: t > ev.c0_now - 0.3 ? 'point' : 'idle', pointAng: 0.6, look: [0.4, 0.6], k: P.fin(t, ev.c0_maybe - 0.4, 0.4) });
  }, { in: { type: 'push', dir: 'left', dur: 0.5 } });

  // S5 — by the end: 4 promises (page with no bottom · hungry pigeon · the "pleasure chemical" · put the ending back)
  P.shot(ev.c0_s5, (ctx, t) => {
    P.bg(ctx, t, { color: C.paper, stars: 12, seed: 7 });
    P.write(ctx, 'By the end of this video', 960, 170, t, ev.c0_s5 + 0.2, { size: 70, fam: 'script', color: C.tomato2 });
    const cards = [['A PAGE WITH', 'NO BOTTOM', ev.c0_p1, C.teal], ['A HUNGRY', 'PIGEON', ev.c0_p2, C.mustard], ['THE "PLEASURE', 'CHEMICAL"', ev.c0_p3, C.tomato], ['PUT THE', 'ENDING BACK', ev.c0_p4, C.olive]];
    cards.forEach(([a, b, t0, col], i) => { const k = P.pop(t, t0, 0.45); if (k <= 0) return; const x = 300 + i * 440, y = 600 + Math.sin(t * 1.5 + i) * 7;
      P.at(ctx, x, y, k, (i % 2 ? 0.03 : -0.03), () => { P.panel(ctx, -190, -250, 380, 470, { fill: col });
        if (i === 0) { P.fill(ctx, P.rrect(-90, -210, 180, 230, 10), C.white); for (let j = 0; j < 7; j++) P.line(ctx, -70, -190 + j * 30 + ((t * 40) % 30), 70, -190 + j * 30 + ((t * 40) % 30), C.ink, 3, 0.4); P.T(ctx, '↓', 0, 70, { size: 60, color: C.white }); }
        if (i === 1) P.pigeon(ctx, 10, -50, 0.9, t, { peck: Math.max(0, Math.sin(t * 7)) });
        if (i === 2) { P.T(ctx, 'DOPAMINE', 0, -80, { size: 40, color: C.white }); P.T(ctx, '?', 0, 30, { size: 110, color: C.mustard2 }); }
        if (i === 3) P.book(ctx, 0, -70, 0.42, t, { last: true });
        P.T(ctx, a, 0, 120, { size: 32, color: C.white }); P.T(ctx, b, 0, 168, { size: 40, color: C.white }); }); });
  }, { in: { type: 'fade', dur: 0.35 } });

  // S6 — Goldie asks the big question, a thumb keeps swiping
  P.shot(ev.c0_s6, (ctx, t) => {
    P.bg(ctx, t, { color: C.teal, stars: 14, seed: 8 });
    P.goldie(ctx, { x: 700, y: 1040, s: 1.25, t, mood: 'think', gesture: 'think', mouth: P.talk(t), k: P.fin(t, ev.c0_s6 + 0.1, 0.4), look: [0.6, -0.5] });
    P.write(ctx, "So, why can't you", 1350, 300, t, ev.c0_s6 + 0.2, { size: 70, fam: 'script', color: C.white });
    P.plaque(ctx, 'STOP SCROLLING?', 1350, 470, t, ev.c0_q, { size: 86, color: C.tomato });
    P.phone(ctx, 1350, 820, 0.5, t, { scroll: t * 260, seed: 12, rot: 0.04 });
  }, { in: { type: 'fade', dur: 0.35 } });

  // TITLE
  P.shot(ev.title0, (ctx, t) => {
    P.bg(ctx, t, { color: C.night, stars: 26, seed: 9 });
    P.burst(ctx, 960, 420, 300, 520, { n: 22, col: C.teal2, rot: t * 0.05, lw: 0, line: null, k: P.oc((t - ev.title0) / 0.8) });
    const pos = [[960, 250], [960, 430], [960, 640]]; const cols = [C.white, C.mustard2, C.tomato]; const fgs = [C.ink, C.ink, C.white]; const sz = [80, 130, 120];
    ev.titleWords.forEach((w, i) => P.plaque(ctx, w.w, pos[i][0], pos[i][1], t, w.t, { size: sz[i], color: cols[i], fg: fgs[i], rot: [-0.04, 0.03, -0.02][i] }));
    P.T(ctx, 'Infinite scroll, a hungry pigeon, and the truth about dopamine', 960, 810, { size: 40, weight: 500, color: C.paper, alpha: P.fin(t, ev.titleSub, 0.4) });
    const bk = P.pop(t, ev.titleBrand, 0.5); if (bk > 0) { P.brandPlanet(ctx, 790, 915, 30 * bk, t, 1); P.T(ctx, 'WHYVERSE', 1000, 938, { size: 62, color: C.paper, alpha: clamp(bk) }); }
    const kk = P.oc((t - ev.titleFish) / 0.7); if (kk > 0) P.goldie(ctx, { x: lerp(W + 200, 1660, kk), y: 1060, s: 0.5, t, gesture: 'wave', mood: 'happy', look: [-1, 0] });
  }, { in: { type: 'flash', dur: 0.25 } });
})();
