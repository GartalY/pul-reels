// Chapter 6 — Putting the ending back. If the problem is a page with no bottom, build your own · 2018, Melissa Hunt and team,
// University of Pennsylvania: 143 students capped three social apps at 10 minutes each (~30 min a day) for three weeks · vs students
// who scrolled as usual: less loneliness, fewer depression symptoms (one small study; J. Social and Clinical Psychology 2018) ·
// stopping cues back: a timer, autoplay off, a number before you start (5 videos), the phone sleeping outside the bedroom ·
// not weak or strong: it gives back the moment we used to get for free — the last page, the end credits, "do I want more?"
(function () {
  const { U, G, P, SCORE: S, Data } = globalThis; const { clamp, lerp, ease } = U; const { ev } = S; const C = P.C;
  const W = G.W, H = G.H;
  P.cardShot('c6', 6, 'Putting the ending back', (ctx, t) => { const t0 = S.CH.c6.t0; P.timer(ctx, 1790, 960, 80, ((t - t0) * 0.08) % 1, { k: P.pop(t, t0 + 0.6, 0.5) }); });

  // S1 — 2018, Melissa Hunt (UPenn): 143 students, three apps × 10 minutes (~30 min/day), three weeks
  P.shot(ev.c6_s1, (ctx, t) => {
    P.bg(ctx, t, { color: C.paper, stars: 8, seed: 61 });
    P.chip(ctx, '2018', 260, 140, t, ev.c6_2018, { size: 40, color: C.mustard2 });
    P.cameo(ctx, 300, 440, 0.7, 'bob', t, { k: P.fin(t, ev.c6_s1 + 0.3, 0.5), name: 'MELISSA HUNT', sub: 'University of Pennsylvania', nameT: ev.c6_mh, bg: C.pink });
    // 143 students
    const sk = P.fin(t, ev.c6_143 - 0.6, 0.2); for (let i = 0; i < 143; i++) { const k = P.fin(t, ev.c6_143 - 0.6 + i * 0.008, 0.2); if (k <= 0 || sk <= 0) break; const x = 700 + (i % 24) * 44, y = 220 + Math.floor(i / 24) * 66;
      P.person(ctx, x, y + 50, 60, { col: [C.teal, C.tomato, C.mustard, C.olive, C.plum][i % 5], hair: ['short', 'bob', 'long', 'bun'][i % 4], legs: false, a: k }); }
    P.chip(ctx, '143 STUDENTS', 1220, 150, t, ev.c6_143, { size: 36, color: C.white });
    // three apps, each with a 10-minute timer
    for (let i = 0; i < 3; i++) { const k = P.pop(t, ev.c6_cap + i * 0.15, 0.4); if (k <= 0) continue; P.at(ctx, 820 + i * 300, 760, k, 0, () => {
      P.shape(ctx, P.rrect(-80, -80, 160, 160, 36), [C.teal, C.tomato, C.plum][i], { lw: 4 }); P.feedIcon(ctx, ['note', 'heart', 'star'][i], 0, 0, 1, t);
      P.timer(ctx, 90, -80, 44, clamp((t - ev.c6_ten) / 4), { k: P.pop(t, ev.c6_ten, 0.3), col: C.tomato }); }); }
    P.chip(ctx, '10 MIN EACH', 1120, 900, t, ev.c6_ten, { size: 34, color: C.mustard2 });
    P.chip(ctx, '≈ 30 MIN A DAY', 1500, 900, t, ev.c6_30, { size: 34, color: C.white });
    P.plaque(ctx, '3 WEEKS', 1640, 620, t, ev.c6_3w, { size: 56, color: C.teal });
    P.source(ctx, 'Hunt et al., J. Social and Clinical Psychology (2018); Penn Today', t, ev.c6_3w + 0.3);
  }, { in: { type: 'fade', dur: 0.4 } });

  // S2 — compared with usual scrolling: less loneliness, fewer depression symptoms · one small study, a clear direction
  P.shot(ev.c6_s2, (ctx, t) => {
    P.bg(ctx, t, { color: C.sky2, stars: 10, seed: 62 });
    P.T(ctx, 'AFTER 3 WEEKS (SCHEMATIC)', 960, 150, { size: 40, alpha: P.fin(t, ev.c6_s2 + 0.2, 0.4) });
    const pair = (x, lab, t0) => { const k = P.oc((t - ev.c6_usual + 0.3) / 0.8); const d = P.oc((t - t0) / 0.8);
      P.T(ctx, lab, x + 170, 900, { size: 38 }); P.line(ctx, x - 20, 840, x + 360, 840, C.ink, 5);
      P.shape(ctx, P.rrect(x, 840 - 480 * k, 140, 480 * k, 10), C.grey, { lw: 4 }); P.shape(ctx, P.rrect(x + 200, 840 - lerp(480, 300, d) * k, 140, lerp(480, 300, d) * k, 10), C.olive, { lw: 4 });
      if (k > 0.8) { P.T(ctx, 'AS USUAL', x + 70, 820 - 480 * k - 20, { size: 22 }); P.T(ctx, '30 MIN', x + 270, 820 - lerp(480, 300, d) * k - 20, { size: 22, color: C.olive2 }); }
      if (d > 0.2) P.arrow(ctx, x + 270, 340, x + 270, 340 + 120 * d, { color: C.tomato, lw: 8 }); };
    pair(300, 'LONELINESS', ev.c6_lonely); pair(1200, 'DEPRESSION SYMPTOMS', ev.c6_dep);
    P.chip(ctx, 'ONE SMALL STUDY', 960, 260, t, ev.c6_small, { size: 34, color: C.white });
    P.plaque(ctx, 'A CLEAR DIRECTION', 960, 1000, t, ev.c6_dir, { size: 44, color: C.tomato });
  }, { in: { type: 'push', dir: 'left', dur: 0.5 } });

  // S3 — bring the stopping cues back: a timer · autoplay off · a number before you start (five) · the phone sleeps outside the bedroom
  P.shot(ev.c6_s3, (ctx, t) => {
    P.bg(ctx, t, { color: C.paper, stars: 10, seed: 63 });
    P.plaque(ctx, 'BRING THE STOPPING CUES BACK', 960, 140, t, ev.c6_back, { size: 56, color: C.mustard2, fg: C.ink });
    const card = (i, t0, lab, draw) => { const k = P.pop(t, t0, 0.45); if (k <= 0) return; const x = 270 + i * 460, y = 560 + Math.sin(t * 1.4 + i) * 6;
      P.at(ctx, x, y, k, (i % 2 ? 0.03 : -0.03), () => { P.panel(ctx, -200, -240, 400, 480, { fill: [C.teal, C.tomato, C.olive, C.plum][i] }); draw(); P.T(ctx, lab, 0, 200, { size: 30, color: C.white }); }); };
    card(0, ev.c6_timer, 'A TIMER', () => P.timer(ctx, 0, -20, 120, clamp((t - ev.c6_timer) / 6), { col: C.mustard2 }));
    card(1, ev.c6_auto, 'AUTOPLAY OFF', () => P.toggle(ctx, 0, -30, 1.4, 1 - P.oc((t - ev.c6_auto) / 0.3)));
    card(2, ev.c6_five, 'PICK A NUMBER', () => { const n = Math.min(5, 1 + Math.floor(Math.max(0, t - ev.c6_five) * 2)); P.TT(ctx, n + ' / 5', 0, 20, { size: 110, col: C.mustard2, ink: C.white }); });
    card(3, ev.c6_bed, 'NOT IN THE BEDROOM', () => { P.shape(ctx, P.rrect(-90, -170, 180, 280, 10), C.brown, { lw: 4 }); P.circ(ctx, 60, -20, 10, C.mustard2); P.phone(ctx, -130, 60, 0.22, t, { mode: 'end', endText: 'zzz' }); });
  }, { in: { type: 'push', dir: 'left', dur: 0.5 } });

  // S4 — not weak or strong: it gives your brain back the moment it used to get for free · last page · end credits · "do I want more?"
  P.shot(ev.c6_s4, (ctx, t) => {
    P.bg(ctx, t, { color: C.teal, stars: 16, seed: 64 });
    P.chip(ctx, 'NOT WEAK · NOT STRONG', 960, 140, t, ev.c6_weak, { size: 36, color: C.white });
    P.book(ctx, 420, 520, 0.75, t, { last: true, k: P.pop(t, ev.c6_s4 + 0.3, 0.45), page: t < ev.c6_last ? ((t - ev.c6_s4) * 1.2) % 1 : 0 });
    P.tv(ctx, 1000, 520, 0.6, t, { k: P.pop(t, ev.c6_s4 + 0.5, 0.45), screen: (c) => { const r = (t - ev.c6_credits) * 50; ['THE END', '', 'THANKS FOR', 'WATCHING'].forEach((s, i) => { const y = 40 + i * 44 - Math.max(0, r) * 0.4; P.T(c, s, 0, y, { size: i === 0 ? 40 : 22, color: C.paper }); }); } });
    P.goldie(ctx, { x: 1560, y: 1040, s: 0.9, t, mood: t > ev.c6_q ? 'happy' : 'think', gesture: t > ev.c6_q ? 'present' : 'think', mouth: P.talk(t), k: P.fin(t, ev.c6_s4 + 0.3, 0.4), look: [-0.6, -0.6] });
    const qk = P.pop(t, ev.c6_q - 0.3, 0.45); if (qk > 0) P.at(ctx, 1500, 340, qk, 0, () => { P.circ(ctx, -60, 170, 16, C.white); P.circ(ctx, -30, 130, 22, C.white); P.shape(ctx, P.blob(0, 0, 240, 120, 4, 8, 0.15), C.white, { lw: 4 }); P.T(ctx, 'DO I WANT MORE?', 0, 18, { size: 46, color: C.tomato2 }); });
    P.plaque(ctx, 'THE MOMENT WE USED TO GET FOR FREE', 760, 930, t, ev.c6_free, { size: 38, color: C.mustard2, fg: C.ink });
  }, { in: { type: 'fade', dur: 0.4 } });
})();
