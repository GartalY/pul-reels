// Chapter 1 — The page with no bottom. Every book had a last page; your feed was built without one · stopping cues (a chapter
// closes, the newspaper runs out, TV credits roll) · ~2006 infinite scroll: Microsoft search team patent filed 2006; Aza Raskin often
// credited · Raskin: blind to how it would be used; rough guess half a million lifetimes a month · pull to refresh (Loren Brichter):
// "pull to refresh is addictive" · a missing ending explains why nothing stops you, not why you WANT the next one → a pigeon.
(function () {
  const { U, G, P, SCORE: S, Data } = globalThis; const { clamp, lerp, ease } = U; const { ev } = S; const C = P.C;
  const W = G.W, H = G.H;
  P.cardShot('c1', 1, 'The page with no bottom', (ctx, t) => { const t0 = S.CH.c1.t0; P.book(ctx, 1790, 960, 0.3, t, { k: P.pop(t, t0 + 0.6, 0.5), last: true }); });

  // S1 — things came with an ending: a chapter closes · a newspaper runs out of pages · a TV show rolls its credits
  P.shot(ev.c1_s1, (ctx, t) => {
    P.bg(ctx, t, { color: C.paper, stars: 10, seed: 11 });
    P.write(ctx, 'Everything used to end', 960, 160, t, ev.c1_s1 + 0.2, { size: 64, fam: 'script', color: C.tomato2, hl: ['end'] });
    // book: pages flip, then it closes
    const bk = P.pop(t, ev.c1_s1 + 0.3, 0.45); const flip = ((t - ev.c1_chapter) * 1.6) % 1; const closed = t > ev.c1_closed;
    if (bk > 0) P.at(ctx, 380, 560, bk, 0, () => { if (!closed) P.book(ctx, 0, 0, 0.75, t, { page: t > ev.c1_chapter ? flip : 0 });
      else { P.shape(ctx, P.rrect(-110, -150, 220, 300, 10), C.tomato2, { lw: 5, shadow: 0.15 }); P.T(ctx, 'THE END', 0, 12, { size: 36, color: C.white }); } });
    P.chip(ctx, 'A CHAPTER CLOSES', 380, 820, t, ev.c1_closed, { size: 32, color: C.white });
    // newspaper: pages turn until the last one
    const nk = P.pop(t, ev.c1_s1 + 0.5, 0.45); if (nk > 0) P.at(ctx, 960, 540, nk, 0, () => { const n = Math.max(0, Math.min(4, Math.floor((t - ev.c1_news) * 3))); for (let i = 3; i >= Math.min(n, 3); i--) P.newspaper(ctx, (3 - i) * -8, (3 - i) * 6, 0.85, { rot: (i - 2) * 0.03 }); });
    P.chip(ctx, 'RUNS OUT OF PAGES', 960, 820, t, ev.c1_ran, { size: 32, color: C.white });
    // TV: credits roll up
    const tk = P.pop(t, ev.c1_s1 + 0.7, 0.45); P.tv(ctx, 1540, 540, 0.72, t, { k: tk, screen: (c) => { const r = (t - ev.c1_credits) * 60;
      ['THE END', '', 'DIRECTED BY', 'A. PERSON', '', 'MUSIC', 'B. PERSON'].forEach((s, i) => { const y = 80 + i * 44 - Math.max(0, r); if (y > -130 && y < 140) P.T(c, s, 0, y, { size: i === 0 ? 40 : 22, color: C.paper }); }); } });
    P.chip(ctx, 'CREDITS ROLL', 1540, 820, t, ev.c1_credits, { size: 32, color: C.white });
  }, { in: { type: 'fade', dur: 0.4 } });

  // S2 — stopping cues: a tiny moment where your brain asks "do I want more?" — often: no
  P.shot(ev.c1_s2, (ctx, t) => {
    P.bg(ctx, t, { color: C.teal, stars: 12, seed: 12 });
    P.plaque(ctx, 'STOPPING CUES', 960, 160, t, ev.c1_cues, { size: 80, color: C.mustard2, fg: C.ink });
    P.person(ctx, 720, 960, 560, { col: C.tomato, hair: 'bob', hairCol: C.ink, look: 0.6, mood: t > ev.c1_no ? 'happy' : 'plain' });
    // thought bubble
    const bk = P.pop(t, ev.c1_tiny, 0.45); if (bk > 0) P.at(ctx, 1180, 420, bk, 0, () => { P.circ(ctx, -250, 160, 16, C.white); P.circ(ctx, -210, 110, 24, C.white);
      P.shape(ctx, P.blob(0, 0, 230, 150, 4, 8, 0.15), C.white, { lw: 4 }); P.T(ctx, 'DO I WANT', 0, -20, { size: 48 }); P.T(ctx, 'MORE?', 0, 46, { size: 64, color: C.tomato }); });
    P.plaque(ctx, 'OFTEN: NO', 1240, 760, t, ev.c1_no, { size: 72, color: C.olive, fg: C.white });
    P.goldie(ctx, { x: 1700, y: 1060, s: 0.5, t, mood: 'happy', gesture: t > ev.c1_no ? 'cheer' : 'idle', mouth: P.talk(t), k: P.fin(t, ev.c1_s2 + 0.4, 0.4), look: [-1, -0.2] });
  }, { in: { type: 'push', dir: 'left', dur: 0.5 } });

  // S3 — ~2006 infinite scroll: "NEXT PAGE" disappears, the page grows forever · Microsoft patent filed 2006 · Aza Raskin often credited
  P.shot(ev.c1_s3, (ctx, t) => {
    P.bg(ctx, t, { color: C.paper, stars: 8, seed: 13 });
    P.chip(ctx, 'AROUND 2006', 300, 150, t, ev.c1_2006, { size: 40, color: C.mustard2 });
    // a browser window; before "infinite": a NEXT PAGE button at the bottom; after: the page scrolls forever
    const bx = 560, by = 220, bw = 620, bh = 760; P.panel(ctx, bx, by, bw, bh, { fill: C.white, r: 20 });
    P.fill(ctx, P.rrect(bx, by, bw, 60, 20), C.teal); for (let i = 0; i < 3; i++) P.circ(ctx, bx + 34 + i * 30, by + 30, 9, [C.tomato, C.mustard2, C.olive][i]);
    ctx.save(); P.rrect(bx + 20, by + 76, bw - 40, bh - 96, 10)(ctx); ctx.clip();
    const inf = t > ev.c1_inf; const scroll = inf ? (t - ev.c1_inf) * 260 : 0;
    for (let i = 0; i < 30; i++) { const y = by + 96 + i * 120 - scroll; if (y < by - 120 || y > by + bh + 40) continue; const col = [C.sky, C.pink, C.mustard2, C.olive][i % 4];
      P.shape(ctx, P.rrect(bx + 44, y, 150, 96, 10), col, { lw: 3, off: [3, 2] }); P.fill(ctx, P.rrect(bx + 214, y + 14, 300, 14, 7), C.ink, 0.25); P.fill(ctx, P.rrect(bx + 214, y + 44, 240, 12, 6), C.ink, 0.15); P.fill(ctx, P.rrect(bx + 214, y + 70, 180, 12, 6), C.ink, 0.15); }
    if (!inf) { P.shape(ctx, P.rrect(bx + bw / 2 - 140, by + bh - 110, 280, 70, 35), C.tomato, { lw: 4 }); P.T(ctx, 'NEXT PAGE ▸', bx + bw / 2, by + bh - 62, { size: 34, color: C.white }); }
    ctx.restore();
    if (inf) { P.T(ctx, '∞', bx + bw / 2, by + bh + 70, { size: 90, color: C.tomato, alpha: P.fin(t, ev.c1_bottom, 0.3) }); P.ring(ctx, bx + bw / 2, by + bh - 40, t, ev.c1_appears, { r: 200, color: C.tomato }); }
    P.plaque(ctx, 'INFINITE SCROLL', 870, 140, t, ev.c1_inf, { size: 62, color: C.tomato });
    // right: patent + Raskin
    const pk = P.pop(t, ev.c1_ms, 0.45); if (pk > 0) P.at(ctx, 1520, 330, pk, 0.04, () => { P.panel(ctx, -200, -120, 400, 240, { fill: C.white, r: 10 }); P.T(ctx, 'PATENT FILED', 0, -50, { size: 38 }); P.T(ctx, 'MICROSOFT SEARCH TEAM · 2006', 0, 0, { size: 22, weight: 700, color: C.ink2 }); for (let i = 0; i < 3; i++) P.line(ctx, -150, 40 + i * 22, 150, 40 + i * 22, C.ink, 3, 0.25); });
    P.stamp(ctx, '2006', 1640, 430, t, ev.c1_patent, { size: 50, col: C.tomato2 });
    P.cameo(ctx, 1520, 720, 0.75, 'long', t, { k: P.fin(t, ev.c1_aza - 0.3, 0.5), name: 'AZA RASKIN', sub: 'designer · often credited', nameT: ev.c1_cred, bg: C.sky });
    P.source(ctx, 'Wikipedia "Infinite scrolling" (patent filed 14 Feb 2006); NPR', t, ev.c1_cred + 0.3);
  }, { in: { type: 'wipe', dir: 'left', dur: 0.5 } });

  // S4 — Raskin wanted to save you a click · blind to how it would be used · rough guess: half a million lifetimes a month
  P.shot(ev.c1_s4, (ctx, t) => {
    P.bg(ctx, t, { color: C.night, stars: 18, seed: 14 });
    P.cameo(ctx, 360, 420, 0.95, 'long', t, { k: P.fin(t, ev.c1_s4 + 0.1, 0.5), name: 'AZA RASKIN', nameT: ev.c1_s4 + 0.3, bg: C.sky });
    // the click saved: a mouse cursor clicks a NEXT button that pops away
    const ck = P.pop(t, ev.c1_click - 0.4, 0.4) * P.fout(t, ev.c1_blind + 0.2, 0.3); if (ck > 0) P.at(ctx, 1000, 260, ck, 0, () => { const gone = P.oc((t - ev.c1_click) / 0.3);
      P.shape(ctx, P.rrect(-150, -40, 300, 80, 40), C.tomato, { lw: 4, a: 1 - gone }); P.T(ctx, 'NEXT ▸', 0, 16, { size: 40, color: C.white, alpha: 1 - gone }); P.chip(ctx, 'ONE CLICK SAVED', 0, 0, t, ev.c1_click + 0.1, { size: 36, color: C.mustard2 });
      const cx = 60 + Math.sin(t * 2) * 6, cy = 30; P.fill(ctx, P.path([[cx, cy], [cx, cy + 56], [cx + 14, cy + 44], [cx + 26, cy + 68], [cx + 36, cy + 62], [cx + 24, cy + 40], [cx + 42, cy + 40]]), C.white); P.stroke(ctx, P.path([[cx, cy], [cx, cy + 56], [cx + 14, cy + 44], [cx + 26, cy + 68], [cx + 36, cy + 62], [cx + 24, cy + 40], [cx + 42, cy + 40]]), C.ink, 3); });
    P.chip(ctx, '"I WAS BLIND TO IT"', 1000, 260, t, ev.c1_blind + 0.25, { size: 36, color: C.white, t1: ev.c1_half - 0.2 });
    // the guess: hourglasses filling the frame + counter
    P.counter(ctx, { x: 1180, y: 520, t, t0: ev.c1_half - 0.2, t1: ev.c1_lives + 0.3, to: 500000, size: 120, sub: 'human lifetimes of scrolling, per month', subSize: 30, under: C.tomato });
    const n = 40; for (let i = 0; i < n; i++) { const k = P.fin(t, ev.c1_lives + i * 0.04, 0.2); if (k <= 0) continue; const x = 760 + (i % 10) * 84, y = 760 + Math.floor(i / 10) * 66;
      P.at(ctx, x, y, k, 0, () => { P.stroke(ctx, P.path([[-16, -24], [16, -24], [-16, 24], [16, 24]]), C.mustard2, 4); const s = (t * 0.4 + i * 0.13) % 1; P.fill(ctx, P.path([[-10 * (1 - s), -18 + 18 * s], [10 * (1 - s), -18 + 18 * s], [0, 0]]), C.mustard2); P.fill(ctx, P.path([[-10 * s, 18 - 10 * s], [10 * s, 18 - 10 * s], [12, 20], [-12, 20]]), C.mustard2); }); }
    P.chip(ctx, 'HIS ROUGH GUESS', 1180, 360 - 120, t, ev.c1_guess, { size: 30, color: C.pink, t1: ev.c1_half - 0.3 });
    P.chip(ctx, 'EVERY MONTH', 1600, 700, t, ev.c1_month, { size: 34, color: C.mustard2, rot: 0.05 });
    P.source(ctx, 'Aza Raskin, Masters of Scale interview (estimate, "rough")', t, ev.c1_lives + 0.5);
  }, { in: { type: 'push', dir: 'left', dur: 0.5 } });

  // S5 — pull to refresh, popularised by Loren Brichter · years later: "pull to refresh is addictive"
  P.shot(ev.c1_s5, (ctx, t) => {
    P.bg(ctx, t, { color: C.mustard, stars: 10, seed: 15 });
    // the phone: the feed is pulled down, a spinner, it snaps back, again and again
    const cyc = ((t - ev.c1_s5) % 2.2) / 2.2; const pull = cyc < 0.45 ? P.eio(cyc / 0.45) : cyc < 0.7 ? 1 : 1 - P.eio((cyc - 0.7) / 0.3);
    P.phone(ctx, 560, 560, 1.0, t, { seed: 30, mode: (c) => { const off = pull * 150;
        P.fill(c, P.rrect(-150, -300, 300, off + 10, 0), C.paper2); const sp = t * 8; for (let i = 0; i < 8; i++) { const a = sp + i * 0.785; P.line(c, Math.cos(a) * 14, -230 + off * 0.5 + Math.sin(a) * 14, Math.cos(a) * 26, -230 + off * 0.5 + Math.sin(a) * 26, C.ink, 4, (i + 1) / 8 * clamp(off / 80)); }
        for (let i = 0; i < 3; i++) { const y = -276 + off + i * 230; const col = [C.teal, C.tomato, C.olive][(i + Math.floor((t - ev.c1_s5) / 2.2)) % 3]; P.shape(c, P.rrect(-122, y, 244, 206, 18), col, { lw: 3, off: [4, 3] }); P.feedIcon(c, ['dog', 'laugh', 'star'][i], -30, y + 86, 1.1, t); } } });
    P.thumb(ctx, 760, 820, 0.8, pull);
    P.cameo(ctx, 1220, 380, 0.75, 'short', t, { k: P.fin(t, ev.c1_lb - 0.3, 0.5), name: 'LOREN BRICHTER', sub: 'app developer', nameT: ev.c1_lb, bg: C.pink });
    const qk = P.pop(t, ev.c1_quote, 0.45); if (qk > 0) P.at(ctx, 1380, 800, qk, -0.03, () => { P.panel(ctx, -380, -110, 760, 220, { fill: C.white });
      P.T(ctx, '“', -330, 20, { size: 160, color: C.tomato, fam: 'script' }); P.T(ctx, 'Pull to refresh', 30, -20, { size: 56 }); P.T(ctx, 'is addictive.', 30, 50, { size: 56, color: t > ev.c1_addictive ? C.tomato2 : C.ink }); });
    P.chip(ctx, 'YEARS LATER', 1060, 610, t, ev.c1_years, { size: 30, color: C.white });
    P.source(ctx, 'Loren Brichter to The Guardian (Paul Lewis), Oct 2017', t, ev.c1_addictive + 0.3);
  }, { in: { type: 'push', dir: 'left', dur: 0.5 } });

  // S6 — the ending was gone · that explains why nothing stops you, not why you WANT the next one → a pigeon walks in
  P.shot(ev.c1_s6, (ctx, t) => {
    P.bg(ctx, t, { color: C.paper, stars: 10, seed: 16 });
    const gk = P.oc((t - ev.c1_gone) / 0.6);
    P.at(ctx, 520, 470, 1 - gk * 0.3, gk * 0.4, () => { P.book(ctx, 0, 0, 0.8, t, { last: true }); });
    if (gk > 0) { P.fill(ctx, P.circle(520, 470, 220 * gk), C.paper, gk); P.sparkle(ctx, 520, 470, t, ev.c1_gone, { r: 220, seed: 4 }); }
    P.plaque(ctx, 'NO ENDING', 520, 800, t, ev.c1_gone + 0.1, { size: 64, color: C.ink, fg: C.paper });
    P.chip(ctx, 'NOTHING STOPS YOU', 1280, 300, t, ev.c1_nothing, { size: 40, color: C.white });
    P.plaque(ctx, 'BUT WHY DO YOU WANT MORE?', 1280, 440, t, ev.c1_want, { size: 50, color: C.tomato });
    const wk = P.oc((t - ev.c1_pigeon + 0.4) / 0.9); if (wk > 0) P.pigeon(ctx, lerp(W + 150, 1400, wk), 860 + Math.abs(Math.sin(t * 10)) * -10 * (1 - clamp((t - ev.c1_pigeon - 0.5) / 0.2)), 1.3, t, { flip: -1, peck: t > ev.c1_pigeon + 0.6 ? Math.max(0, Math.sin(t * 8)) : 0 });
  }, { in: { type: 'fade', dur: 0.35 } });
})();
