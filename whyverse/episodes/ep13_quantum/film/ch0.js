// Cold open — Thursday: Bitcoin loses more than a tenth in a day, lowest in 2+ years, because of a computer that doesn't exist yet ·
// the NSA: switch encryption immediately; 8 tech giants back it · nothing hacked, "no immediate, widespread threat" — so why the rush? ·
// everything online sits behind a lock made of math; a quantum computer could pick it · 4 promises · CAN A QUANTUM COMPUTER BREAK THE INTERNET?
(function () {
  const { U, G, Ch, P, SCORE: S } = globalThis; const { clamp, lerp, ease } = U; const { ev, L } = S; const C = P.C;
  const W = G.W, H = G.H;
  // the "machine that doesn't exist yet": a ghostly violet quantum chandelier
  P.ghostQC = (ctx, x, y, s, t, k = 1) => { if (k <= 0.01) return; ctx.save(); ctx.globalAlpha *= 0.42 * clamp(k); P.glow(ctx, x, y + 40 * s, 420 * s, C.violet, 0.9); P.fridge(ctx, x, y, s, t, { k: 1, frost: 0.2, chip: false }); ctx.restore();
    ctx.save(); ctx.globalAlpha *= clamp(k) * (0.6 + 0.3 * Math.sin(t * 3)); G.text(ctx, '?', x, y + 60 * s, { size: 150 * s, fam: 'Bungee', weight: 400, color: C.violet, align: 'center', boil: 0 }); ctx.restore(); };

  // S1 — Thursday: Bitcoin falls more than a tenth, lowest in 2+ years… because of a computer that doesn't exist yet
  P.shot(ev.c0_s1, (ctx, t) => {
    P.bgIso(ctx, t, { scheme: 'night' });
    ctx.save(); P.push(ctx, (t - ev.c0_s1) / 10, 960, 600, 0.03);
    const V = P.V(560, 560, 46);
    P.island(ctx, V, -4, -4, 9, 9, C.night3);
    [[-3.6, -3.6, 4.2, C.night3, 2], [-1.4, -3.6, 6, '#24357A', 3], [1, -3.7, 3.2, '#2C3F86', 4], [-3.6, -1.2, 2.6, '#22306E', 5]].forEach(([i, j, h, c, sd]) => P.tower(ctx, V, i, j, h, c, t, { seed: sd, k: P.oc((t + 0.3 - sd * 0.08) / 0.5) }));
    P.box(ctx, V, 0.2, 0.6, 0, 2.6, 2.6, 1.2, '#3A4C96', { k: P.oc((t + 0.2) / 0.4) });
    const [cx, cy] = P.pj(V, 1.5, 1.9, 1.2); const ck = P.pop(t, 0.05, 0.5); const fall = ev.c0_tenth ? P.eio((t - ev.c0_tenth) / 0.8) : 0;
    P.glow(ctx, cx, cy - 140, 260, C.gold, ck * (1 - 0.5 * fall));
    P.coin(ctx, cx, cy - 150 + Math.sin(t * 2) * 8 + fall * 40, 110, t, { spin: t * 1.4, k: ck });
    ctx.restore();
    // chart panel
    const pk = P.oc((t - 0.15) / 0.5); if (pk > 0) { ctx.save(); ctx.globalAlpha *= pk; ctx.translate((1 - pk) * 80, 0);
      P.blockRect(ctx, 1020, 250, 760, 470, C.night2, 18, 22); P.T(ctx, 'BITCOIN', 1070, 312, { size: 34, align: 'left', color: C.gold });
      const pts = []; for (let q = 0; q <= 30; q++) { const x = 1070 + q * 22; const base = 360 + q * 3.2 + Math.sin(q * 1.7) * 14; pts.push([x, base]); }
      const tail = []; for (let q = 0; q <= 8; q++) tail.push([1070 + 660 + q * 0, 0]);
      const dropPts = [[1730, 456], [1742, 640]];
      P.trace(ctx, pts, P.oc((t - 0.2) / 1.6), C.sky, 6); const dk = P.oc((t - ev.c0_tenth) / 0.5); if (dk > 0) P.trace(ctx, [pts[30], [1735, 470], [1742, 650]], dk, C.red, 8);
      if (dk > 0.9) { P.circ(ctx, 1742, 650, 10 + Math.sin(t * 8) * 2, C.red); }
      ctx.restore(); }
    P.chip(ctx, '3 DECEMBER 2026', 1180, 200, t, Math.min(ev.c0_thu, 0.4), { size: 30, color: C.gold, fg: C.ink });
    P.chip(ctx, 'MORE THAN 1/10 GONE', 1420, 560, t, ev.c0_tenth + 0.2, { size: 36, color: C.red, fg: C.wht, sub: 'IN A SINGLE DAY' });
    P.slab(ctx, 'LOWEST IN 2+ YEARS', 1400, 820, t, ev.c0_lowest, { size: 64, color: C.acc, t1: ev.c0_comp - 0.1 });
    // the reason: a machine that doesn't exist yet
    const gk = P.oc((t - ev.c0_comp + 0.2) / 0.7); if (gk > 0) { ctx.save(); ctx.fillStyle = `rgba(6,10,30,${0.55 * gk})`; ctx.fillRect(0, 0, W, H); ctx.restore(); P.ghostQC(ctx, 960, 420, 0.95, t, gk); }
    P.slab(ctx, "DOESN'T EXIST YET", 960, 900, t, ev.c0_exist, { size: 70, color: C.violet });
    P.source(ctx, 'Forbes · Euronews · Reuters, 3 Dec 2026', t, ev.c0_lowest + 0.3);
  });

  // S2 — the NSA: switch to new encryption, immediately; 8 tech giants back it
  P.shot(ev.c0_s2, (ctx, t) => {
    P.bgIso(ctx, t, { scheme: 'deep' });
    const V = P.V(470, 560, 44);
    P.island(ctx, V, -3.5, -3.5, 7, 7, '#1B2760');
    const bk = P.oc((t - ev.c0_s2 - 0.1) / 0.6); P.box(ctx, V, -2.5, -2.5, 0, 5, 5, 3.2, '#33447F', { k: bk }); P.box(ctx, V, -1.2, -1.2, 3.2, 2.4, 2.4, 1.2, '#3E5090', { k: clamp(bk * 2 - 1) });
    if (bk > 0.98) { const [dx, dy] = P.pj(V, 0, 0, 4.4); P.ell(ctx, dx, dy - 40, 60, 26, C.steel2); P.line(ctx, dx, dy, dx, dy - 40, C.steel, 6); P.circ(ctx, dx, dy - 70, 8, C.red, { a: 0.5 + 0.5 * Math.sin(t * 6) }); }
    P.chip(ctx, 'U.S. NATIONAL SECURITY AGENCY', 470, 200, t, ev.c0_nsa, { size: 30, color: C.wht, fg: C.ink });
    // alert bubble
    const ak = P.pop(t, ev.c0_systems, 0.45); if (ak > 0) P.at(ctx, 1240, 300, ak, -0.02, () => { P.blockRect(ctx, -380, -110, 760, 220, C.wht, 16, 22); P.polyF(ctx, [[-300, 110], [-250, 110], [-360, 180]], C.wht);
      G.text(ctx, 'SWITCH TO NEW', 0, -20, { size: 58, fam: 'Inter', weight: 800, color: C.ink, align: 'center', boil: 0 }); G.text(ctx, 'ENCRYPTION', 0, 52, { size: 58, fam: 'Inter', weight: 800, color: C.ink, align: 'center', boil: 0 }); });
    P.slab(ctx, 'IMMEDIATELY', 1240, 470, t, ev.c0_imm, { size: 62, color: C.red, rot: -0.03 });
    const names = ['Amazon', 'Anthropic', 'Apple', 'Cloudflare', 'Google', 'Microsoft', 'OpenAI', 'Oracle']; const hi = { Apple: ev.c0_apple, Google: ev.c0_google, Microsoft: ev.c0_ms };
    const cols = [C.acc, C.teal, C.sky, C.gold, C.violet, C.mint, C.pink, C.acc];
    names.forEach((n, i) => { const x = 920 + (i % 4) * 250, y = 690 + Math.floor(i / 4) * 120; const t0 = ev.c0_eight + i * 0.09; const lift = hi[n] ? 10 * Math.exp(-Math.max(0, t - hi[n]) * 4) * (t > hi[n] ? 1 : 0) : 0;
      P.chip(ctx, n.toUpperCase(), x + 110, y - lift, t, t0, { size: 30, color: cols[i], fg: C.ink }); });
    P.slab(ctx, '8 TECH GIANTS: "SWITCH!"', 1340, 960, t, ev.c0_backed, { size: 50, color: C.gold, fg: C.ink });
    P.narr(ctx, t, 300, 1010, 0.5, t > ev.c0_imm ? 'worry' : 'idle', { k: P.fin(t, ev.c0_s2 + 0.6, 0.4), eyes: t > ev.c0_imm ? 'wide' : 'open' });
    P.source(ctx, 'NSA advisory, 2 Dec 2026 · joint statement of 8 companies', t, ev.c0_eight);
  }, { in: { type: 'push', dir: 'left', dur: 0.5 } });

  // S3 — nothing hacked, "no immediate, widespread threat" … so why is everyone changing locks?
  P.shot(ev.c0_s3, (ctx, t) => {
    P.bgIso(ctx, t, { scheme: 'night' });
    const V = P.V(960, 560, 38);
    P.island(ctx, V, -7, -7, 14, 14, '#1A2660');
    const blds = []; for (let q = 0; q < 16; q++) { const i = -6 + (q % 4) * 3.2, j = -6 + Math.floor(q / 4) * 3.2; blds.push([i, j, 1.2 + U.hash(q, 3) * 2.4, q]); }
    blds.sort((a, b) => (a[0] + a[1]) - (b[0] + b[1]));
    for (const [i, j, h, q] of blds) {
      const c = [C.night3, '#2A3C84', '#34478F', '#22306E'][q % 4]; P.box(ctx, V, i, j, 0, 2, 2, h, c, { k: P.oc((t - ev.c0_s3 - q * 0.03) / 0.5) });
      const [lx, ly] = P.pj(V, i + 1, j + 1, h); const swap = ev.c0_locks + (q % 8) * 0.12 + Math.floor(q / 8) * 0.05; const sw = clamp((t - swap) / 0.35);
      if (sw < 1) P.lock(ctx, lx, ly - 34 - sw * 120, 0.22, t, { color: C.gold, a: 1 - sw, k: 1 });
      if (t > swap) P.lock(ctx, lx, ly - 34 - (1 - P.oc((t - swap - 0.15) / 0.35)) * 140, 0.22, t, { color: C.teal, k: P.fin(t, swap + 0.1, 0.2) });
    }
    P.slab(ctx, 'NOTHING HACKED', 480, 130, t, ev.c0_nothing, { size: 60, color: C.teal, t1: ev.c0_why });
    P.chip(ctx, '"no immediate and widespread threat"', 1400, 130, t, ev.c0_noimm, { size: 32, color: C.wht, fg: C.ink, sub: 'NSA · CISA · White House cyber office', t1: ev.c0_why });
    P.slab(ctx, 'SO WHY THE RUSH?', 960, 120, t, ev.c0_why + 0.1, { size: 74, color: C.acc });
    P.chip(ctx, 'EVERYONE IS CHANGING THE LOCKS', 960, 1000, t, ev.c0_locks, { size: 40, color: C.gold, fg: C.ink });
  }, { in: { type: 'fade', dur: 0.4 } });

  // S4 — bank, messages, passwords → all behind a lock made of math → a quantum computer could pick it
  P.shot(ev.c0_s4, (ctx, t) => {
    P.bgIso(ctx, t, { scheme: 'dusk' });
    P.big(ctx, 'EVERYTHING YOU DO ONLINE', 760, 200, { size: 50, a: P.fin(t, ev.c0_s4 + 0.1, 0.4), color: C.gold });
    const V = P.V(380, 660, 46); P.bank(ctx, V, -1.7, -1.2, { k: P.oc((t - Math.min(ev.c0_bank, ev.c0_s4 + 0.4) + 0.2) / 0.6), color: C.sky });
    P.chip(ctx, 'BANK', 380, 330, t, ev.c0_bank, { size: 32, color: C.wht, fg: C.ink });
    P.phone(ctx, 760, 560, 0.85, t, { k: P.fin(t, ev.c0_msg - 0.2, 0.4), lines: [{ w: 110, k: P.fin(t, ev.c0_msg, 0.3) }, { me: true, w: 90, k: P.fin(t, ev.c0_msg + 0.25, 0.3) }, { w: 120, k: P.fin(t, ev.c0_msg + 0.5, 0.3) }] });
    P.chip(ctx, 'MESSAGES', 760, 330, t, ev.c0_msg, { size: 32, color: C.wht, fg: C.ink });
    const pk = P.pop(t, ev.c0_pw - 0.1, 0.4); if (pk > 0) P.at(ctx, 1110, 560, pk, 0.04, () => { P.blockRect(ctx, -150, -50, 300, 100, C.wht, 12, 18); for (let q = 0; q < 6; q++) P.circ(ctx, -100 + q * 40, 0, 12, C.ink); });
    P.chip(ctx, 'PASSWORDS', 1110, 330, t, ev.c0_pw, { size: 32, color: C.wht, fg: C.ink });
    // the big lock of math
    const mk = P.pop(t, ev.c0_math - 0.15, 0.5); const pick = clamp((t - ev.c0_pick) / 0.5); const jig = t > ev.c0_qc ? Math.sin(t * 30) * 0.03 * (1 - pick) : 0;
    if (mk > 0) { P.lock(ctx, 1560, 640, 1.1, t, { k: mk, label: '91 = ? × ?', lsize: 40, glow: 0.4, open: pick * 0.6, rot: jig }); }
    for (const x of [380, 760, 1110]) P.line(ctx, x + 90, 800, 1420, 760, C.gold, 4, P.fin(t, ev.c0_math, 0.3) * 0.6, P.oc((t - ev.c0_math) / 0.5), [10, 12]);
    P.slab(ctx, 'A LOCK MADE OF MATH', 960, 950, t, ev.c0_math, { size: 58, color: C.gold, fg: C.ink });
    // quantum pick: a violet glowing key approaching the lock
    const qk = P.oc((t - ev.c0_qc) / 0.8); if (qk > 0) { ctx.save(); ctx.globalAlpha *= qk; P.glow(ctx, 1760, 430, 160, C.violet, 1); P.qubit(ctx, lerp(1900, 1760, qk), 430, 44, t, { ang: t * 2 }); ctx.restore(); }
    P.chip(ctx, 'QUANTUM COMPUTER', 1640, 300, t, ev.c0_qc + 0.2, { size: 28, color: C.violet, fg: C.wht });
  }, { in: { type: 'push', dir: 'left', dur: 0.5 } });

  // S5 — four promises
  P.shot(ev.c0_s5, (ctx, t) => {
    P.bgIso(ctx, t, { scheme: 'deep' });
    P.big(ctx, 'BY THE END OF THIS VIDEO', 960, 230, { size: 52, a: P.fin(t, ev.c0_s5 + 0.2, 0.4), color: C.gold });
    const cards = [['HOW THE LOCK', 'WORKS', ev.c0_p1, C.gold], ['HOW A QUANTUM', 'COMPUTER PICKS IT', ev.c0_p2, C.violet], ['HOW CLOSE', 'THE MACHINE IS', ev.c0_p3, C.sky], ['STOLEN TODAY,', 'READ TOMORROW?', ev.c0_p4, C.acc]];
    cards.forEach(([a, b, t0, col], i) => { const k = P.pop(t, t0, 0.45); if (k <= 0) return; const x = 270 + i * 460, y = 600 + Math.sin(t * 1.6 + i) * 6;
      P.at(ctx, x, y, k, (i % 2 ? 0.02 : -0.02), () => { P.blockRect(ctx, -200, -170, 400, 340, C.night2, 18, 22); P.rect(ctx, -200, -170, 400, 16, 8, col);
        const V = P.V(0, -30, 26); P.box(ctx, V, -0.9, -0.9, 0, 1.8, 1.8, 1.8, col, { shadow: 0, glow: 0.2 }); G.text(ctx, String(i + 1), 0, -20, { size: 64, fam: 'Bungee', weight: 400, color: C.wht, align: 'center', boil: 0 });
        G.text(ctx, a, 0, 80, { size: 32, fam: 'Inter', weight: 800, color: C.wht, align: 'center', boil: 0 }); G.text(ctx, b, 0, 122, { size: 32, fam: 'Inter', weight: 800, color: col, align: 'center', boil: 0 }); }); });
  }, { in: { type: 'wipe', dir: 'up', dur: 0.5, color: C.violet } });

  // S6 — Kip asks the big question
  P.shot(ev.c0_s6, (ctx, t) => {
    P.bgIso(ctx, t, { scheme: 'night' });
    const V = P.V(960, 760, 40); P.island(ctx, V, -3, -3, 6, 6, '#1E2B66');
    P.narr(ctx, t, 960, 760, 0.95, 'think', { k: P.fin(t, ev.c0_s6 + 0.1, 0.4), look: 0.5 });
    P.ghostQC(ctx, 1520, 560, 0.55, t, P.fin(t, ev.c0_s6 + 0.3, 0.6));
    P.lock(ctx, 400, 520, 0.8, t, { k: P.fin(t, ev.c0_s6 + 0.2, 0.4), crack: P.oc((t - ev.c0_break) / 0.6), glow: 0.3 });
    P.write(ctx, 'Can a quantum computer break the internet?', 960, 200, t, ev.c0_s6 + 0.2, { size: 60, weight: 800, stag: 0.07, color: C.wht, hl: ['quantum', 'break', 'internet'], hlColor: C.gold });
  }, { in: { type: 'fade', dur: 0.35 } });

  // TITLE
  P.shot(ev.title0, (ctx, t) => {
    P.bgIso(ctx, t, { scheme: 'deep' });
    const V = P.V(960, 640, 50);
    // a glowing city grid of tiny packets behind the title
    for (let q = 0; q < 36; q++) { const i = -9 + (q % 6) * 3.4, j = -9 + Math.floor(q / 6) * 3.4; const h = 0.4 + U.hash(q, 8) * 1.6; P.box(ctx, V, i, j, 0, 1.6, 1.6, h, ['#1E2B66', '#25357A', '#2E418C'][q % 3], { k: P.oc((t - ev.title0 - U.hash(q, 9) * 0.5) / 0.5), shadow: 0.2 }); }
    ctx.save(); ctx.fillStyle = 'rgba(6,10,30,0.45)'; ctx.fillRect(0, 0, W, H); ctx.restore();
    const pos = [[960, 190], [960, 330], [960, 470], [960, 610]]; const cols = [C.wht, C.violet, C.acc, C.gold]; const fgs = [C.ink, C.wht, C.wht, C.ink];
    ev.titleWords.forEach((w, i) => P.slab(ctx, w.w, pos[i][0], pos[i][1], t, w.t, { size: 92, color: cols[i], fg: fgs[i], rot: i % 2 ? 0.015 : -0.015 }));
    P.big(ctx, 'Why a computer that does not exist yet just shook the world', 960, 760, { size: 40, a: P.fin(t, ev.titleSub, 0.4), color: 'rgba(255,248,236,0.85)', weight: 700 });
    const bk = P.pop(t, ev.titleBrand, 0.5); if (bk > 0) { P.brandPlanet(ctx, 760, 890, 34 * bk, t, 1); P.big(ctx, 'WHYVERSE', 1010, 912, { size: 64, a: clamp(bk) }); }
    const kk = P.oc((t - ev.titleKip) / 0.6); if (kk > 0) Ch.kip(ctx, { x: lerp(W + 120, 1600, kk), y: 1000, s: 0.5, t, gesture: 'wave', k: 1, dir: -1, eyes: 'happy' });
  }, { in: { type: 'flash', dur: 0.25 } });
})();
