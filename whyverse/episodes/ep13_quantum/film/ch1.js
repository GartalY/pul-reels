// Chapter 1 — A lock made of primes: 7 × 13 = 91 is easy, 91 = ? × ? is harder, now 600 digits · RSA 1977 (Rivest, Shamir, Adleman, MIT):
// anyone can lock with the big number, only the primes open it · Scientific American 1977: $100, a 129-digit number, ≈ 40 quadrillion years ·
// it took 17 (1994: 600+ volunteers, ~1,600 machines, "the magic words are squeamish ossifrage") · locks got bigger: 250 digits in 2020 =
// ~2,700 years of computer time; today 617 digits · hopeless for ordinary computers… but in 1994 a mathematician found a way to cheat.
(function () {
  const { U, G, Ch, P, SCORE: S } = globalThis; const { clamp, lerp, ease } = U; const { ev, L } = S; const C = P.C;
  const W = G.W, H = G.H;

  P.cardShot('c1', 1, 'A lock made of primes', (ctx, t) => { const t0 = S.CH.c1.t0; P.cube(ctx, 1640, 300, 110, C.sky, { k: P.fin(t, t0 + 0.5, 0.4), label: '7' }); P.cube(ctx, 1780, 380, 110, C.acc, { k: P.fin(t, t0 + 0.65, 0.4), label: '13' }); });

  // S1 — 7 × 13 = 91 (easy) · 91 = ? × ? (harder) · now 600 digits
  P.shot(ev.c1_s1, (ctx, t) => {
    P.bgIso(ctx, t, { scheme: 'night' });
    const back = P.eio((t - ev.c1_back) / 0.6), wall = P.eio((t - ev.c1_imagine) / 0.7);
    ctx.save(); ctx.translate(0, -wall * 420); ctx.globalAlpha *= 1 - wall * 0.75;
    const m = P.eio((t - ev.c1_mult) / 0.6) * (1 - back);
    const x7 = lerp(560, 860, m), x13 = lerp(1360, 1060, m);
    P.cube(ctx, x7, 520, 190, C.sky, { k: P.fin(t, Math.min(ev.c1_7 - 0.1, ev.c1_s1 + 0.15), 0.35), label: '7', a: 1 - clamp((t - ev.c1_91) / 0.3) * (1 - back) });
    P.cube(ctx, x13, 520, 190, C.acc, { k: P.fin(t, Math.min(ev.c1_13 - 0.1, ev.c1_s1 + 0.3), 0.35), label: '13', a: 1 - clamp((t - ev.c1_91) / 0.3) * (1 - back) });
    P.big(ctx, '×', 960, 560, { size: 120, a: P.fin(t, ev.c1_mult, 0.3) * (1 - clamp((t - ev.c1_91) / 0.3)) * (1 - back) + back * P.fin(t, ev.c1_which, 0.3), color: C.gold });
    const k91 = P.fin(t, ev.c1_91 - 0.05, 0.3); P.cube(ctx, 960, 520 - back * 0, 250, C.gold, { k: k91 * (1 - back), label: '91', lcolor: C.ink, glow: 0.3 });
    P.check(ctx, 1300, 760, 0.8, P.fin(t, ev.c1_easy, 0.4) * (1 - back)); P.slab(ctx, 'EASY', 1300, 900, t, ev.c1_easy, { size: 60, color: C.teal, t1: ev.c1_back });
    // backwards: 91 on top, ? × ? below
    if (back > 0) { P.cube(ctx, 960, 330, 170, C.gold, { k: back, label: '91', lcolor: C.ink });
      P.cube(ctx, 620, 600, 150, C.night3, { k: P.fin(t, ev.c1_which, 0.3), label: '?' }); P.cube(ctx, 1300, 600, 150, C.night3, { k: P.fin(t, ev.c1_which + 0.15, 0.3), label: '?' });
      P.narr(ctx, t, 1620, 1000, 0.55, 'think', { k: P.fin(t, ev.c1_which, 0.4), look: -0.6 }); }
    P.slab(ctx, 'HARDER…', 960, 900, t, ev.c1_harder, { size: 64, color: C.acc });
    ctx.restore();
    // a 600-digit number scrolls up from below
    if (wall > 0) { P.digits(ctx, 210, 470, 1500, 13, t, ev.c1_imagine + 0.1, { size: 34, speed: 260, seed: 11 });
      P.slab(ctx, '600 DIGITS', 960, 960, t, ev.c1_600, { size: 74, color: C.gold, fg: C.ink }); }
  }, { in: { type: 'wipe', dir: 'up', dur: 0.5, color: C.sky } });

  // S2 — RSA, 1977, MIT: Rivest, Shamir, Adleman · anyone can lock with the big number · only the primes open it
  P.shot(ev.c1_s2, (ctx, t) => {
    P.bgIso(ctx, t, { scheme: 'night' });
    const sw = P.eio((t - ev.c1_anyone + 0.3) / 0.6);
    ctx.save(); ctx.translate(-sw * 1920, 0);
    P.slab(ctx, 'RSA', 520, 200, t, ev.c1_rsa, { size: 110, color: C.gold, fg: C.ink });
    P.chip(ctx, '1977', 760, 200, t, ev.c1_1977, { size: 44, color: C.wht, fg: C.ink, fam: 'Bungee' });
    const V = P.V(1260, 600, 40); P.island(ctx, V, -4, -3, 8, 6, '#1E2B66');
    const bk = P.oc((t - ev.c1_s2 - 0.2) / 0.6); P.box(ctx, V, -3, -2, 0, 6, 4, 2.4, C.steel2, { k: bk });
    for (let q = 0; q < 5; q++) P.box(ctx, V, -2.6 + q * 1.15, 2.05, 0, 0.45, 0.45, 2.0, C.wht, { k: bk, shadow: 0 });
    if (bk > 0.98) { const [dx, dy] = P.pj(V, 0, 0, 2.4); ctx.fillStyle = C.steel; ctx.beginPath(); ctx.ellipse(dx, dy - 10, 90, 45, 0, Math.PI, 0); ctx.fill(); ctx.fillStyle = P.shade(C.steel2, 0.2); ctx.beginPath(); ctx.arc(dx, dy - 10, 70, Math.PI, 0); ctx.fill(); }
    P.chip(ctx, 'MIT', 1260, 260, t, ev.c1_mit, { size: 40, color: C.acc, fg: C.wht });
    [['RON RIVEST', ev.c1_ron, C.sky, '#3A2A1A'], ['ADI SHAMIR', ev.c1_adi, C.mint, '#2A1A10'], ['LEONARD ADLEMAN', ev.c1_len, C.pink, '#5A3A20']].forEach(([n, t0, col, hair], i) => {
      const x = 300 + i * 290, y = 880; P.fig(ctx, x, y, 1.5, t, { color: col, k: P.fin(t, t0 - 0.1, 0.35), seed: i, hair }); P.chip(ctx, n, x, y + 60, t, t0 + 0.1, { size: 24, color: C.wht, fg: C.ink }); });
    ctx.restore();
    if (sw > 0) { ctx.save(); ctx.translate((1 - sw) * 1920, 0);
      // public big number = an open padlock anyone can snap shut; the primes = the key (Kip) that opens it
      const shut = P.oc((t - ev.c1_anyone) / 0.35), op = P.oc((t - ev.c1_open) / 0.5);
      P.lock(ctx, 760, 620, 1.1, t, { open: (1 - shut) + op, label: '91', lsize: 64, glow: 0.3 });
      P.chip(ctx, 'ANYONE CAN LOCK', 760, 250, t, ev.c1_anyone, { size: 40, color: C.sky, fg: C.ink, sub: 'with the big number' });
      for (let q = 0; q < 5; q++) { const k = P.oc((t - ev.c1_anyone - 0.2 - q * 0.15) / 0.6); if (k > 0 && k < 1) P.packet(ctx, lerp(150, 700, k), 620 + (q - 2) * 50, 26, C.sky, 1 - k * 0.3); }
      Ch.kip(ctx, { x: lerp(1500, 1180, P.oc((t - ev.c1_only) / 0.7)), y: 900, s: 0.75, t, gesture: t > ev.c1_open ? 'cheer' : 'point', mouth: P.talk(t), dir: -1, k: P.fin(t, ev.c1_only - 0.2, 0.4) });
      P.cube(ctx, 1500, 330, 90, C.sky, { k: P.fin(t, ev.c1_only, 0.3), label: '7' }); P.cube(ctx, 1640, 330, 90, C.acc, { k: P.fin(t, ev.c1_only + 0.15, 0.3), label: '13' });
      P.chip(ctx, 'ONLY THE PRIMES OPEN IT', 1570, 190, t, ev.c1_only + 0.2, { size: 36, color: C.gold, fg: C.ink });
      ctx.restore(); }
  }, { in: { type: 'push', dir: 'left', dur: 0.5 } });

  // S3 — Scientific American, Aug 1977: $100 for a 129-digit number · Rivest: ≈ 40 quadrillion years
  P.shot(ev.c1_s3, (ctx, t) => {
    P.bgIso(ctx, t, { scheme: 'dusk' });
    const mk = P.pop(t, Math.min(ev.c1_sciam - 0.1, ev.c1_s3 + 0.2), 0.5); if (mk > 0) P.at(ctx, 470, 560, mk, -0.05, () => {
      P.blockRect(ctx, -250, -330, 500, 660, C.wht, 18, 14); P.rect(ctx, -250, -330, 500, 110, 14, C.acc);
      G.text(ctx, 'SCIENTIFIC', 0, -282, { size: 40, fam: 'Inter', weight: 800, color: C.wht, align: 'center', boil: 0 }); G.text(ctx, 'AMERICAN · AUG 1977', 0, -238, { size: 30, fam: 'Inter', weight: 700, color: C.wht, align: 'center', boil: 0 });
      G.text(ctx, 'MATHEMATICAL GAMES', 0, -160, { size: 30, fam: 'Inter', weight: 800, color: C.ink, align: 'center', boil: 0 });
      for (let q = 0; q < 6; q++) P.rect(ctx, -200, -120 + q * 34, 400 - (q % 3) * 60, 14, 7, 'rgba(20,32,74,0.2)'); });
    P.coin(ctx, 470, 920, 70, t, { k: P.fin(t, ev.c1_100 - 0.1, 0.4), sym: false, spin: Math.sin(t * 2) * 0.4 }); P.chip(ctx, '$100 PRIZE', 470, 790, t, ev.c1_100, { size: 36, color: C.gold, fg: C.ink });
    P.digits(ctx, 880, 300, 900, 4, t, ev.c1_129 - 0.1, { size: 36, speed: 90, seed: 29, color: C.wht });
    P.chip(ctx, '129 DIGITS', 1330, 210, t, ev.c1_129, { size: 34, color: C.sky, fg: C.ink });
    P.narr(ctx, t, 1060, 1010, 0.45, 'worry', { k: P.fin(t, ev.c1_est, 0.4) });
    P.count(ctx, { x: 1380, y: 700, from: 0, to: 40, t, t0: ev.c1_est + 0.1, t1: ev.c1_40q + 0.2, size: 150, color: C.gold, sub: 'QUADRILLION YEARS · RIVEST’S ESTIMATE', subSize: 30 });
    P.source(ctx, 'MIT News 2011 · Scientific American, Aug 1977', t, ev.c1_40q);
  }, { in: { type: 'wipe', dir: 'left', dur: 0.5, color: C.acc } });

  // S4 — it took 17 · 1994: 600+ volunteers, ~1,600 computers · "the magic words are squeamish ossifrage"
  P.shot(ev.c1_s4, (ctx, t) => {
    P.bgIso(ctx, t, { scheme: 'night' });
    const V = P.V(960, 440, 22); const n = 160; // a field of small computers lighting up (each = 10 machines)
    for (let q = 0; q < n; q++) { const i = (q % 16) * 2.2 - 17, j = Math.floor(q / 16) * 2.2 - 6; const t0 = ev.c1_vol + U.hash(q, 4) * 1.6; const on = t > t0;
      P.box(ctx, V, i, j, 0, 1.4, 1.4, 0.9, on ? '#2E4A9A' : '#1A255A', { shadow: 0.2, k: P.fin(t, ev.c1_s4 + 0.1 + (q % 16) * 0.02, 0.3), top: on ? P.mix(C.sky, C.mint, U.hash(q, 6)) : null }); }
    P.slab(ctx, 'IT TOOK 17 YEARS', 900, 110, t, ev.c1_17, { size: 76, color: C.acc, rot: -0.02 });
    P.chip(ctx, '1994', 1370, 110, t, ev.c1_1994, { size: 40, fam: 'Bungee', color: C.wht, fg: C.ink });
    P.chip(ctx, '600+ VOLUNTEERS', 420, 960, t, ev.c1_vol, { size: 38, color: C.sky, fg: C.ink }); P.chip(ctx, '~1,600 COMPUTERS', 1500, 960, t, ev.c1_1600, { size: 38, color: C.mint, fg: C.ink });
    const mk = P.pop(t, ev.c1_secret, 0.5); if (mk > 0) { ctx.save(); ctx.fillStyle = `rgba(6,10,30,${0.5 * clamp(mk)})`; ctx.fillRect(0, 0, W, H); ctx.restore();
      P.at(ctx, 960, 620, mk, -0.015, () => { P.blockRect(ctx, -720, -120, 1440, 240, C.wht, 18, 20); P.rect(ctx, -720, -120, 18, 240, 9, C.gold);
        G.text(ctx, 'SECRET MESSAGE', -660, -60, { size: 28, fam: 'Inter', weight: 800, color: C.acc, align: 'left', boil: 0 }); }); }
    if (t > ev.c1_magic - 0.2) P.write(ctx, 'THE MAGIC WORDS ARE SQUEAMISH OSSIFRAGE', 960, 650, t, ev.c1_magic - 0.15, { size: 54, weight: 800, color: C.ink, stag: 0.09 });
    P.source(ctx, 'MIT News 2011 · RSA-129', t, ev.c1_magic + 0.5);
  }, { in: { type: 'flash', dur: 0.25 } });

  // S5 — locks got bigger: 129 → 250 digits (2020, ~2,700 years of computer time) → 617 digits today
  P.shot(ev.c1_s5, (ctx, t) => {
    P.bgIso(ctx, t, { scheme: 'night' });
    const V = P.V(860, 860, 46); P.island(ctx, V, -5, -2, 12, 4, '#1A2660');
    const cols = [['129', 1994, 129, C.sky, ev.c1_s5 + 0.3, 'CRACKED 1994'], ['250', 2020, 250, C.mint, ev.c1_250, 'CRACKED 2020'], ['617', 0, 617, C.acc, ev.c1_617, 'TODAY’S LOCKS']];
    cols.forEach(([lab, yr, d, col, t0, cap], q) => { const h = d / 617 * 13; const k = P.oc((t - t0) / 0.9); const i = -3.6 + q * 4;
      P.box(ctx, V, i, -1, 0, 2, 2, h, col, { k, glow: q === 2 ? 0.35 : 0 }); const [tx, ty] = P.pj(V, i + 1, 0, h * k);
      if (k > 0.05) { P.T(ctx, lab, tx, ty - 30, { size: 56, fam: 'Bungee', weight: 400, color: C.wht }); P.T(ctx, 'DIGITS', tx, ty + 6, { size: 22, color: 'rgba(255,248,236,0.7)' }); }
    });
    cols.forEach(([lab, yr, d, col, t0, cap], q) => { const [bx, by] = P.pj(V, -3.6 + q * 4, 1, 0); P.chip(ctx, cap, bx - 10, by + 50, t, t0 + 0.3, { size: 28, color: q === 2 ? C.acc : C.wht, fg: q === 2 ? C.wht : C.ink }); });
    P.count(ctx, { x: 470, y: 330, from: 0, to: 2700, t, t0: ev.c1_2700 - 0.1, t1: ev.c1_2700 + 0.9, size: 96, color: C.mint, sub: 'YEARS OF COMPUTER TIME (2020)', subSize: 26, tEnd: ev.c1_617 + 0.3 });
    P.slab(ctx, 'BIGGER LOCKS', 960, 160, t, ev.c1_bigger, { size: 66, color: C.gold, fg: C.ink, t1: ev.c1_2700 - 0.2 });
    P.source(ctx, 'UC San Diego / Inria (RSA-250, 2020)', t, ev.c1_2700);
  }, { in: { type: 'push', dir: 'up', dur: 0.5 } });

  // S6 — hopeless for an ordinary computer… but in 1994 a mathematician found a way to cheat
  P.shot(ev.c1_s6, (ctx, t) => {
    P.bgIso(ctx, t, { scheme: 'deep' });
    const V = P.V(620, 640, 44); P.box(ctx, V, -2, -1.4, 0, 4, 2.8, 0.35, C.steel, { k: P.fin(t, ev.c1_s6, 0.4) });
    const lk = P.fin(t, ev.c1_s6 + 0.1, 0.4); if (lk > 0) { const a = P.pj(V, -2, -1.4, 0.35), b = P.pj(V, 2, -1.4, 0.35); ctx.save(); ctx.globalAlpha *= lk; P.polyF(ctx, [a, b, [b[0], b[1] - 230], [a[0], a[1] - 230]], '#2A3460', 'rgba(255,255,255,0.2)');
      const cx = (a[0] + b[0]) / 2, cy = (a[1] + b[1]) / 2 - 115; ctx.strokeStyle = C.sky; ctx.lineWidth = 10; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(cx, cy, 50, t * 4, t * 4 + 4.2); ctx.stroke(); ctx.restore(); }
    P.chip(ctx, 'ORDINARY COMPUTER', 620, 260, t, ev.c1_s6 + 0.2, { size: 30, color: C.wht, fg: C.ink });
    P.slab(ctx, 'HOPELESS', 620, 860, t, ev.c1_hope, { size: 66, color: C.red });
    const dk = P.oc((t - ev.c1_same) / 0.6); if (dk > 0) { ctx.save(); ctx.globalAlpha *= dk; P.glow(ctx, 1380, 560, 380, C.violet, 1); ctx.restore();
      P.fig(ctx, 1380, 760, 2.2, t, { color: '#1A1F3A', skin: '#1A1F3A', k: dk }); P.chip(ctx, '1994', 1380, 300, t, ev.c1_same, { size: 44, fam: 'Bungee', color: C.violet, fg: C.wht }); }
    P.slab(ctx, 'A WAY TO CHEAT', 1380, 880, t, ev.c1_cheat, { size: 64, color: C.violet });
  }, { in: { type: 'fade', dur: 0.4 } });
})();
