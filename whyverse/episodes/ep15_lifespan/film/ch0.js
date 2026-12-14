// Cold open — Naomi Whitehead, 116, the world's oldest living person this week · born 1910, before the Titanic was launched ·
// still 6 years short of Jeanne Calment's 122 (died 1997; met Van Gogh as a girl) · ~30 years, nobody has beaten it: a wall or a record? ·
// 3 promises · IS THERE A LIMIT TO HOW LONG A HUMAN CAN LIVE?  + the shared chapter card / hook line used by ch1–ch6.
(function () {
  const { U, G, P, SCORE: S } = globalThis; const { clamp, lerp, ease } = U; const { ev } = S; const C = P.C;
  const W = G.W, H = G.H;

  // ---------- chapter card + hook line (Deco) ----------
  P.chapterLine = (ctx, t, n, title, t0, t1) => {
    const a = P.win(t, t0, t1, 0.3); if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a;
    const k = P.pop(t, t0, 0.5);
    if (k > 0) P.at(ctx, 420, 470, k, 0, () => {
      P.sunburst(ctx, 0, 0, 120, 260, { n: 24, col: C.gold, a: 0.5, rot: t * 0.1 });
      P.circ(ctx, 0, 0, 140, C.night); P.ringL(ctx, 0, 0, 140, C.gold, 6); P.ringL(ctx, 0, 0, 122, C.gold3, 2);
      P.TG(ctx, String(n), 0, 78, { size: 210 }); });
    P.sparkle(ctx, 420, 470, t, t0 + 0.08, { r: 240, seed: n, n: 14 });
    P.write(ctx, 'CHAPTER ' + ['ONE', 'TWO', 'THREE', 'FOUR', 'FIVE', 'SIX'][n - 1], 660, 370, t, t0 + 0.2, { size: 42, align: 'left', color: C.coral, fam: 'sans' });
    const fs = Math.min(100, 100 * 1100 / P.measure(ctx, title, 100)); const tw = P.measure(ctx, title, fs);
    P.write(ctx, title, 660, 380 + fs * 1.05, t, t0 + 0.4, { size: fs, align: 'left', stag: 0.08, color: C.cream, fam: 'deco' });
    const uk = P.oc((t - t0 - 0.7) / 0.5); if (uk > 0) P.rule(ctx, 660 + tw / 2, 430 + fs * 1.3, tw, { k: uk, col: C.gold });
    ctx.restore();
  };
  P.hookLine = (ctx, h, t, t1) => {
    const a = clamp((t - (h.t - 0.3)) / 0.35), b = 1 - clamp((t - (t1 - 0.4)) / 0.35); const k = Math.min(ease.outCubic(a), b); if (k <= 0.01) return;
    const size = 54, maxW = 1360, sp = P.measure(ctx, ' ', size, 'sans'); const lines = [[]]; let x = 0;
    for (const w of h.words) { const ww = P.measure(ctx, w.w, size, 'sans'); if (x + ww > maxW && x > 0) { lines.push([]); x = 0; } lines[lines.length - 1].push({ ...w, x, ww }); x += ww + sp; }
    const lh = size * 1.35, Hh = lines.length * lh + 64, y0 = 730, bx = W / 2 - maxW / 2 - 60, bw = maxW + 120;
    ctx.save(); ctx.globalAlpha *= k; ctx.translate(0, (1 - k) * 30);
    P.panel(ctx, bx, y0 - 34, bw, Hh, { fill: C.cream, shadow: 0.3 });
    lines.forEach((ln, li) => { const lw = ln.length ? ln[ln.length - 1].x + ln[ln.length - 1].ww : 0; const ox = W / 2 - lw / 2;
      for (const w of ln) { const q = clamp((t - w.t) / 0.14); G.text(ctx, w.w, ox + w.x, y0 + 44 + li * lh, { size, fam: 'Josefin', weight: 700, color: C.ink, alpha: 0.22 + 0.78 * q, boil: 0 }); } });
    ctx.restore();
  };
  P.cardShot = (c, n, title, bg, o = {}) => P.shot(S.CH[c].t0, (ctx, t, s) => {
    P.bgDeco(ctx, t, { color: C.navy, cy: H * 0.45, cx: 420, rayA: 0.06 }); if (bg) bg(ctx, t, s);
    const h = S.ev[c + '_hook'], up = h ? ease.inOutCubic(clamp((t - (h.t - 0.45)) / 0.5)) : 0;
    ctx.save(); ctx.translate(0, -150 * up); P.chapterLine(ctx, t, n, title, S.CH[c].t0 + 0.1, S.ev[c + '_cardOut']); ctx.restore();
    if (h) P.hookLine(ctx, h, t, S.ev[c + '_cardOut']);
  }, Object.assign({ in: { type: 'wipe', dir: 'left', dur: 0.6, color: C.gold } }, o));

  // a horizontal age gauge 0..maxAge with markers (shared with ch7)
  P.ageBar = (ctx, x0, x1, y, t, { k = 1, max = 125, fillTo = 0, col = C.coral, ticks = [0, 25, 50, 75, 100, 125] } = {}) => {
    if (k <= 0.01) return; const px = (a) => lerp(x0, x1, a / max);
    P.panel(ctx, x0 - 30, y - 34, (x1 - x0 + 60) * k, 68, { fill: C.night, shadow: 0.2, step: 8, inner: false, lw: 3 });
    const f = clamp(k * 1.4 - 0.4); if (fillTo > 0) P.fill(ctx, P.rrect(x0, y - 16, Math.max(0, px(fillTo) - x0) * f, 32, 10), col);
    for (const a of ticks) { P.line(ctx, px(a), y + 38, px(a), y + 52, C.gold, 3, k); P.T(ctx, String(a), px(a), y + 86, { size: 26, fam: 'sans', color: C.cream2, alpha: k }); }
    return px;
  };

  // S1 — this week: Naomi Whitehead, Pennsylvania, the oldest living person in the world: 116
  P.shot(ev.c0_s1, (ctx, t) => {
    P.bgDeco(ctx, t, { color: C.navy, cy: 1180, rayA: 0.09 });
    P.stars(ctx, t, 40, 3, { y1: 500, a: 0.6 });
    ctx.save(); P.push(ctx, t / ev.c0_s2, 700, 520, 0.03);
    P.cameo(ctx, 640, 470, 1.25, 'curls', t, { k: P.fin(t, 0.2, 0.6), name: 'NAOMI WHITEHEAD', sub: 'Greenville, Pennsylvania, USA', nameT: ev.c0_nw - 0.1 });
    ctx.restore();
    P.chip(ctx, 'THIS WEEK', 1340, 170, t, 0.5, { size: 34, color: C.coral, fg: C.ivory });
    P.plaque(ctx, 'OLDEST LIVING PERSON', 1340, 300, t, ev.c0_oldest, { size: 54, color: C.navy2, fg: C.gold2 });
    const ak = P.fin(t, ev.c0_count0 - 0.6, 0.4); const age = Data.count(t, ev.c0_count0 - 0.3, ev.c0_116, 0, 116, ease.inOutCubic);
    P.odometer(ctx, 1340, 600, age, { size: 170, k: P.pop(t, ev.c0_count0 - 0.6, 0.45), label: 'YEARS OLD' });
    if (t > ev.c0_116) P.sparkle(ctx, 1340, 560, t, ev.c0_116, { r: 260, seed: 4 });
    P.tock(ctx, { x: 1700, y: 1010, s: 0.5, t, mood: t > ev.c0_116 ? 'surprise' : 'happy', mouth: P.talk(t), look: [-1, -0.3], k: P.fin(t, ev.c0_oldest, 0.4), gesture: t > ev.c0_116 ? 'cheer' : 'idle' });
    P.source(ctx, 'Guinness World Records, 11 Dec 2026', t, ev.c0_116 + 0.3);
    void ak;
  });

  // S2 — born 1910: the Titanic hadn't even been launched · she has lived through almost the whole modern age
  P.shot(ev.c0_s2, (ctx, t) => {
    P.bgDeco(ctx, t, { color: C.teal, cy: 1250, rayA: 0.07 });
    // timeline ribbon 1910 → 2026 scrolling
    const run = clamp((t - ev.c0_modern + 0.5) / 2.6); const yr = Math.round(lerp(1910, 2026, P.eio(run)));
    const X0 = 180, X1 = 1740, Y = 800; const px = (y) => lerp(X0, X1, (y - 1910) / (2026 - 1910));
    const rk = P.oc((t - ev.c0_s2) / 0.8);
    P.line(ctx, X0, Y, lerp(X0, X1, rk), Y, C.gold, 6);
    for (let y = 1910; y <= 2026; y += 10) { const x = px(y); if (x > lerp(X0, X1, rk)) continue; P.line(ctx, x, Y - 12, x, Y + 12, C.gold, 3); P.T(ctx, String(y), x, Y + 52, { size: 24, fam: 'sans', color: C.cream2 }); }
    P.T(ctx, '2026', X1, Y + 52, { size: 24, fam: 'sans', color: C.gold2, alpha: rk });
    // the Titanic, in the shipyard (scaffold), 1911 launch
    const tk = P.pop(t, ev.c0_titanic - 0.2, 0.5);
    if (tk > 0) { const lx = t > ev.c0_launched ? lerp(0, 140, P.oc((t - ev.c0_launched) / 1.4)) : 0;
      P.titanic(ctx, 760 + lx, 560, 1.05, { k: tk });
      const sc = 1 - P.oc((t - ev.c0_launched) / 0.6); if (sc > 0) for (let i = 0; i < 9; i++) P.line(ctx, 470 + i * 70, 660, 470 + i * 70, 380, C.gold3, 4, sc * tk);
      P.chip(ctx, 'TITANIC · LAUNCHED MAY 1911', 760, 270, t, ev.c0_launched, { size: 32, color: C.cream, t1: ev.c0_modern + 0.3 }); }
    // she is born: a marker drops on 1910
    const bk = P.pop(t, ev.c0_1910, 0.45); if (bk > 0) { P.at(ctx, px(1910), Y - 90, bk, 0, () => { P.panel(ctx, -100, -60, 200, 100, { fill: C.coral, shadow: 0.25, step: 8 }); P.T(ctx, '1910', 0, 8, { size: 48, color: C.ivory }); P.T(ctx, 'born', 0, 36, { size: 22, fam: 'sans', color: C.ivory }); }); }
    // the modern age rolls past: car, plane, rocket, phone icons along the ribbon
    const ic = [[1928, 'PENICILLIN'], [1953, "DNA'S DOUBLE HELIX"], [1969, 'MOON LANDING'], [1991, 'THE FIRST WEBSITE']];
    if (t > ev.c0_modern - 0.5) ic.forEach(([y, lab], i) => { const x = px(y); if (yr < y) return; const k = P.pop(t, ev.c0_modern - 0.5 + (y - 1910) / 116 * 2.6, 0.35);
      P.at(ctx, x, Y - 70 - (i % 2) * 70, k, 0, () => { P.circ(ctx, 0, 0, 12, C.gold2); P.T(ctx, lab, 0, -24, { size: 22, fam: 'sans', color: C.cream }); }); });
    if (t > ev.c0_modern - 0.5) { const x = px(yr); P.circ(ctx, x, Y, 16, C.coral); P.ring(ctx, x, Y, t, ev.c0_modern, { color: C.coral, r: 60 }); P.T(ctx, String(yr), x, Y - 34, { size: 40, color: C.gold2 }); }
    P.source(ctx, 'Guinness World Records (born 26 Sep 1910)', t, ev.c0_1910 + 0.4, { t1: ev.c0_titanic });
  }, { in: { type: 'push', dir: 'left', dur: 0.55 } });

  // S3 — six years short of a record: Jeanne Calment, died 1997 at 122 · as a girl she met Van Gogh
  P.shot(ev.c0_s3, (ctx, t) => {
    P.bgDeco(ctx, t, { color: C.navy, cy: 1150, rayA: 0.08 });
    const X0 = 260, X1 = 1660, Y = 900; const bk = P.oc((t - ev.c0_s3) / 0.6);
    const px = P.ageBar(ctx, X0, X1, Y, t, { k: bk, max: 125, fillTo: 116, col: C.jade });
    if (bk > 0.3) { P.T(ctx, 'NAOMI 116', px(116) - 10, Y - 50, { size: 30, fam: 'sans', color: C.jade, align: 'right' }); }
    const gk = P.oc((t - ev.c0_six) / 0.5); if (gk > 0) { P.fill(ctx, P.rrect(px(116), Y - 16, (px(122) - px(116)) * gk, 32, 6), C.gold2, 0.9); P.chip(ctx, '+6 YEARS', (px(116) + px(122)) / 2, Y - 110, t, ev.c0_six, { size: 30, color: C.gold2 }); }
    const rk = P.pop(t, ev.c0_122, 0.4); if (rk > 0) { P.line(ctx, px(122), Y - 60, px(122), Y + 30, C.coral, 6, rk); }
    P.cameo(ctx, 560, 410, 1.0, 'bun', t, { k: P.fin(t, ev.c0_s3 + 0.4, 0.5), name: 'JEANNE CALMENT', sub: '1875 – 1997 · Arles, France', nameT: ev.c0_jc });
    P.chip(ctx, 'DIED 1997', 1000, 200, t, ev.c0_1997, { size: 34, color: C.cream });
    P.plaque(ctx, '122 YEARS', 1300, 360, t, ev.c0_122, { size: 96, color: C.coral, fg: C.ivory });
    // Van Gogh: an easel with a palette (no copy of any painting)
    const vk = P.pop(t, ev.c0_vg, 0.5); if (vk > 0) P.at(ctx, 1260, 600, vk, 0, () => {
      P.line(ctx, -50, 90, 0, -80, C.gold3, 7); P.line(ctx, 50, 90, 0, -80, C.gold3, 7); P.fill(ctx, P.rrect(-60, -70, 120, 90, 4), C.cream); P.stroke(ctx, P.rrect(-60, -70, 120, 90, 4), C.gold, 3);
      for (let i = 0; i < 5; i++) P.circ(ctx, -36 + i * 18, -20 + Math.sin(i * 2) * 14, 9, [C.gold2, C.blue, C.coral, C.jade, C.gold][i]);
      P.chip(ctx, 'AS A GIRL, SHE MET VAN GOGH', 290, -20, t, ev.c0_vg + 0.15, { size: 28, color: C.cream, align: 'center' }); });
    P.source(ctx, 'Guinness World Records', t, ev.c0_122 + 0.4);
  }, { in: { type: 'fade', dur: 0.4 } });

  // S4 — nearly 30 years, nobody has beaten it: better medicine, billions more people · a wall in the body, or a record waiting to fall?
  P.shot(ev.c0_s4, (ctx, t) => {
    P.bgDeco(ctx, t, { color: C.night, cy: 1100, rayA: 0.08 });
    const yr = Math.round(lerp(1997, 2026, P.eio((t - ev.c0_s4 - 0.2) / Math.max(0.6, ev.c0_nobody - ev.c0_s4)))) ;
    P.odometer(ctx, 330, 260, yr, { size: 96, digits: 4, k: P.pop(t, ev.c0_s4 + 0.1, 0.45), label: 'NO NEW RECORD' });
    // the 122 monolith (a stepped Deco tower)
    const mk = P.oc((t - ev.c0_s4) / 0.7); const mh = 560 * mk;
    const cr = t > ev.c0_fall ? P.oc((t - ev.c0_fall) / 0.6) : 0;
    ctx.save(); ctx.translate(960, 900); ctx.rotate(cr * 0.06);
    P.fill(ctx, P.path([[-170, 0], [-170, -mh * 0.8], [-130, -mh * 0.8], [-130, -mh * 0.9], [-90, -mh * 0.9], [-90, -mh], [90, -mh], [90, -mh * 0.9], [130, -mh * 0.9], [130, -mh * 0.8], [170, -mh * 0.8], [170, 0]]), P.goldGrad(ctx, -170, -mh, 170, 0));
    if (mk > 0.6) { G.text(ctx, '122', 0, -mh * 0.45, { size: 150, fam: 'Limelight', weight: 400, color: C.night, align: 'center', boil: 0 }); }
    for (let i = 0; i < 4; i++) P.line(ctx, -140 + i * 93, -40, -140 + i * 93, -mh * 0.75 + 30, C.gold4, 3, 0.5 * mk);
    ctx.restore();
    // better medicine (left) and billions more people (right) bounce off it
    const m1 = P.pop(t, ev.c0_medicine, 0.4); if (m1 > 0) P.at(ctx, 420, 650, m1, 0, () => { P.panel(ctx, -150, -110, 300, 220, { fill: C.navy2, step: 8 }); P.fill(ctx, P.rrect(-22, -70, 44, 120, 8), C.coral); P.fill(ctx, P.rrect(-60, -32, 120, 44, 8), C.coral); P.T(ctx, 'BETTER MEDICINE', 0, 90, { size: 26, fam: 'sans' }); });
    const m2 = P.pop(t, ev.c0_billions, 0.4); if (m2 > 0) P.at(ctx, 1500, 650, m2, 0, () => { P.panel(ctx, -150, -110, 300, 220, { fill: C.navy2, step: 8 }); for (let i = 0; i < 12; i++) P.person(ctx, -100 + (i % 6) * 40, -10 + Math.floor(i / 6) * 70, 60, { col: i % 3 ? C.cream : C.gold2 }); P.T(ctx, 'BILLIONS MORE PEOPLE', 0, 90, { size: 26, fam: 'sans' }); });
    P.plaque(ctx, 'A WALL?', 640, 980, t, ev.c0_wall, { size: 56, color: C.navy2, fg: C.gold2 });
    P.plaque(ctx, 'OR A RECORD?', 1280, 980, t, ev.c0_recq, { size: 56, color: C.coral, fg: C.ivory });
    P.tock(ctx, { x: 1700, y: 440, s: 0.45, t, mood: 'think', gesture: 'think', mouth: P.talk(t), look: [-1, 0.3], k: P.fin(t, ev.c0_s4 + 0.6, 0.4) });
  }, { in: { type: 'wipe', dir: 'up', dur: 0.5, color: C.gold } });

  // S5 — three promises
  P.shot(ev.c0_s5, (ctx, t) => {
    P.bgDeco(ctx, t, { color: C.navy, cy: -200, rayA: 0.07 });
    P.write(ctx, 'BY THE END OF THIS VIDEO', 960, 200, t, ev.c0_s5 + 0.2, { size: 52, color: C.gold2 });
    const cards = [['WHY YOU AGE', 'ON A SCHEDULE', ev.c0_p1, C.jade], ['THE STRANGE ODDS', 'AFTER 105', ev.c0_p2, C.coral], ['CAN SOMEONE ALIVE', 'BEAT 122?', ev.c0_p3, C.blue]];
    cards.forEach(([a, b, t0, col], i) => { const k = P.pop(t, i === 0 ? Math.min(t0, ev.c0_s5 + 0.9) : t0, 0.45); if (k <= 0) return; const x = 420 + i * 540, y = 600 + Math.sin(t * 1.5 + i) * 6;
      P.at(ctx, x, y, k, 0, () => { P.panel(ctx, -230, -240, 460, 460, { fill: C.night, shadow: 0.3 }); P.fill(ctx, P.rrect(-200, -210, 400, 14, 4), col);
        if (i === 0) P.hourglass(ctx, 0, -50, 0.62, t, { sand: (t * 0.15) % 1 });
        if (i === 1) P.coin(ctx, 0, -50, 90, Math.sin(t * 2.2) * 1.1);
        if (i === 2) P.cake(ctx, 0, 10, 0.75, t, { candles: 5 });
        P.T(ctx, a, 0, 130, { size: 32, fam: 'sans' }); P.T(ctx, b, 0, 176, { size: 38, color: col }); }); });
    P.chip(ctx, 'THE RECORD: 122', 960, 960, t, ev.c0_beat, { size: 34, color: C.gold2 });
  }, { in: { type: 'fade', dur: 0.35 } });

  // S6 — Tock asks the big question
  P.shot(ev.c0_s6, (ctx, t) => {
    P.bgDeco(ctx, t, { color: C.night, cy: 1200, rayA: 0.12 });
    P.tock(ctx, { x: 960, y: 1000, s: 1.15, t, mood: 'think', gesture: 'think', mouth: P.talk(t), k: P.fin(t, ev.c0_s6 + 0.1, 0.4), look: [0.3, -0.8] });
    P.write(ctx, 'Is there a limit', 960, 200, t, ev.c0_s6 + 0.2, { size: 76, color: C.cream, hl: ['limit'], hlColor: C.gold2 });
    P.write(ctx, 'to how long a human can live?', 960, 300, t, ev.c0_q - 0.05, { size: 64, color: C.cream, hl: ['live?'], hlColor: C.coral });
    P.plaque(ctx, '122', 380, 640, t, ev.c0_q, { size: 120, color: C.coral, fg: C.ivory, spark: false });
    P.plaque(ctx, '?', 1540, 640, t, ev.c0_q + 0.25, { size: 140, color: C.navy2, fg: C.gold2, spark: false });
  }, { in: { type: 'fade', dur: 0.35 } });

  // TITLE
  P.shot(ev.title0, (ctx, t) => {
    P.bgDeco(ctx, t, { color: C.night, cy: 1180, rayA: 0.16, spin: 0.03 });
    P.fan(ctx, 960, 1080, 520, { col: C.gold3, lw: 4, ribs: 14, k: P.oc((t - ev.title0) / 0.8), a: 0.6 });
    const pos = [[960, 190], [960, 340], [960, 490], [960, 640]]; const cols = [C.navy2, C.night, C.navy2, C.coral]; const fgs = [C.gold2, C.cream, C.gold2, C.ivory];
    ev.titleWords.forEach((w, i) => P.plaque(ctx, w.w, pos[i][0], pos[i][1], t, w.t, { size: i === 3 ? 104 : 84, color: cols[i], fg: fgs[i] }));
    P.T(ctx, 'Why nobody has beaten 122 — and whether anyone will', 960, 790, { size: 38, fam: 'sans', color: C.gold2, alpha: P.fin(t, ev.titleSub, 0.4) });
    const bk = P.pop(t, ev.titleBrand, 0.5); if (bk > 0) { P.brandPlanet(ctx, 800, 890, 30 * bk, t, 1); P.T(ctx, 'WHYVERSE', 1010, 912, { size: 60, color: C.cream, alpha: clamp(bk) }); }
    const kk = P.oc((t - ev.titleTock) / 0.6); if (kk > 0) P.tock(ctx, { x: lerp(W + 160, 1620, kk), y: 1010, s: 0.42, t, gesture: 'wave', mood: 'happy', look: [-1, 0] });
  }, { in: { type: 'flash', dur: 0.25 } });
})();
