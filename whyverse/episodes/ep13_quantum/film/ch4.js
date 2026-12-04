// Chapter 4 — Steal now, read later: encrypted messages cross the internet every second; anyone who taps a cable can copy them — today just noise ·
// US security agencies: attackers may collect encrypted data now to break it later — "harvest now, decrypt later" · so the deadline isn't Q-Day:
// medical records, state secrets, business plans must stay secret for decades → stolen today = already at risk · the clock: NIST retire after 2030,
// ban after 2035; EU critical systems by end of 2030; Google 2029 · one kind of money can't wait and see.
(function () {
  const { U, G, Ch, P, SCORE: S } = globalThis; const { clamp, lerp, ease } = U; const { ev, L } = S; const C = P.C;
  const W = G.W, H = G.H;
  const GLYPH = '#%&@$*?!{}<>/=+';
  const noise = (n, seed, t) => { let s = ''; for (let q = 0; q < n; q++) s += GLYPH[Math.floor(U.hash(q + Math.floor(t * 8), seed) * GLYPH.length)]; return s; };

  P.cardShot('c4', 4, 'Steal now, read later', (ctx, t) => { const t0 = S.CH.c4.t0; P.doc(ctx, 1640, 340, 0.7, t, { k: P.fin(t, t0 + 0.5, 0.4), title: 'SECRET', strip: C.red, rot: 0.06 }); P.clock(ctx, 1820, 520, 60, t, { k: P.fin(t, t0 + 0.7, 0.4), speed: 3 }); });

  // S1 — packets fly through an undersea cable · a tap copies them · today: noise
  P.shot(ev.c4_s1, (ctx, t) => {
    P.bgIso(ctx, t, { scheme: 'night' });
    const V = P.V(960, 470, 34);
    // sea band + two islands
    ctx.save(); const sea = [P.pj(V, -16, -2, 0), P.pj(V, 16, -2, 0), P.pj(V, 16, 2, 0), P.pj(V, -16, 2, 0)]; P.polyF(ctx, sea, 'rgba(31,111,168,0.35)'); ctx.restore();
    P.island(ctx, V, -14, -4, 6, 8, '#24357A'); P.island(ctx, V, 8, -4, 6, 8, '#24357A');
    [[-13, -3, 3.2], [-11, -1, 2], [-13, 0.5, 2.6]].forEach(([i, j, h], q) => P.tower(ctx, V, i, j, h, '#33478F', t, { seed: q + 2, w: 1.6 }));
    P.server(ctx, V, 9, -3, t, { h: 2.6 }); P.server(ctx, V, 11, -1, t, { h: 2, seed: 3 }); P.server(ctx, V, 9, 1, t, { h: 2.2, seed: 5 });
    // the cable (dashed) along j = 0
    const a = P.pj(V, -8, 0, -0.3), b = P.pj(V, 8, 0, -0.3); P.line(ctx, a[0], a[1], b[0], b[1], C.steel2, 8, 0.9);
    // packets crossing (locked cubes)
    for (let q = 0; q < 9; q++) { const u = ((t - ev.c4_fly) * 0.35 + q / 9) % 1; if (t < ev.c4_fly - 0.5) break; const [x, y] = P.pj(V, lerp(-8, 8, u), 0, 0.2); P.packet(ctx, x, y - 10, 24, q % 2 ? C.sky : C.mint, P.fin(t, ev.c4_fly - 0.3, 0.3)); }
    // the tap: a dark box clamped on the cable, a copy line down to a crate
    const tk = P.oc((t - ev.c4_tap + 0.2) / 0.5); const [cx, cy] = P.pj(V, 0, 0, -0.3);
    if (tk > 0) { P.box(ctx, V, -0.8, -0.8, -0.4, 1.6, 1.6, 1.0, '#3A1F2A', { k: tk, shadow: 0, top: C.red });
      const ck = P.fin(t, ev.c4_copy, 0.3); P.line(ctx, cx, cy, cx, cy + 260, C.red, 5, ck, P.oc((t - ev.c4_copy) / 0.4), [10, 8]);
      for (let q = 0; q < 6; q++) { const u = ((t - ev.c4_copy) * 0.9 + q / 6) % 1; if (t < ev.c4_copy) break; P.packet(ctx, cx, cy + u * 250, 16, C.red, 0.8); } }
    P.chip(ctx, 'COPIED!', cx + 200, cy + 130, t, ev.c4_copy, { size: 30, color: C.red, fg: C.wht });
    // noise box
    const nk = P.pop(t, ev.c4_noise - 0.1, 0.4); if (nk > 0) P.at(ctx, cx, cy + 380, nk, 0, () => { P.blockRect(ctx, -330, -60, 660, 120, C.night2, 12, 16); G.text(ctx, noise(16, 3, t), 0, 18, { size: 46, fam: 'Bungee', weight: 400, color: 'rgba(124,196,240,0.85)', align: 'center', boil: 0 }); });
    P.chip(ctx, 'TODAY: JUST NOISE', 1500, 900, t, ev.c4_noise + 0.2, { size: 32, color: C.wht, fg: C.ink });
  }, { in: { type: 'wipe', dir: 'up', dur: 0.5, color: C.red } });

  // S2 — harvest now, decrypt later: crates pile up · years pass · the machine arrives → the crates open
  P.shot(ev.c4_s2, (ctx, t) => {
    P.bgIso(ctx, t, { scheme: 'warm' });
    P.chip(ctx, 'U.S. SECURITY AGENCIES WARN', 960, 120, t, ev.c4_agencies, { size: 34, color: C.wht, fg: C.ink, sub: 'NSA · CISA · NIST (2023)' });
    const V = P.V(700, 640, 38); P.island(ctx, V, -5, -4, 10, 8, '#3A2440');
    const n = 18; for (let q = 0; q < n; q++) { const i = -4 + (q % 6) * 1.3, j = -3 + Math.floor(q / 6) * 1.3, z = 0; const t0 = Math.min(ev.c4_coll, ev.c4_s2 + 0.8) + q * 0.1; const k = P.oc((t - t0) / 0.35);
      if (k <= 0) continue; const open = P.oc((t - ev.c4_arrives - 0.3 - q * 0.04) / 0.4); P.box(ctx, V, i, j, z + (1 - k) * 3, 1.1, 1.1, 1.0, open > 0.5 ? C.gold : '#6A4A3A', { shadow: 0.2, glow: open * 0.3 }); }
    P.chip(ctx, 'COLLECTING NOW', 700, 300, t, ev.c4_coll, { size: 32, color: C.acc, fg: C.wht });
    P.clock(ctx, 1260, 420, 90, t, { k: P.fin(t, ev.c4_later - 0.2, 0.4), speed: t > ev.c4_later ? 14 : 1 });
    P.count(ctx, { x: 1260, y: 640, from: 2026, to: 2040, t, t0: ev.c4_later, t1: ev.c4_arrives, size: 72, color: C.wht, card: null, fmt: (v) => String(Math.round(v)) + '…?' });
    P.ghostQC(ctx, 1600, 360, 0.55, t, P.fin(t, ev.c4_arrives - 0.1, 0.5));
    P.slab(ctx, 'HARVEST NOW', 760, 900, t, ev.c4_harvest, { size: 60, color: C.gold, fg: C.ink, rot: -0.02 }); P.slab(ctx, 'DECRYPT LATER', 1300, 900, t, ev.c4_decrypt, { size: 60, color: C.violet, rot: 0.02 });
    P.source(ctx, 'CISA / NSA / NIST Quantum-Readiness factsheet, Aug 2023', t, ev.c4_harvest);
  }, { in: { type: 'push', dir: 'left', dur: 0.5 } });

  // S3 — the deadline isn't the day it's switched on: secrets that must stay secret for decades → at risk already
  P.shot(ev.c4_s3, (ctx, t) => {
    P.bgIso(ctx, t, { scheme: 'night' });
    const x0 = 360, x1 = 1760, xq = 1120; const ak = P.oc((t - ev.c4_s3) / 0.6);
    P.line(ctx, x0, 300, lerp(x0, x1, ak), 300, C.steel2, 6);
    P.chip(ctx, 'TODAY', x0, 230, t, ev.c4_s3 + 0.1, { size: 30, color: C.wht, fg: C.ink });
    const qk = P.pop(t, ev.c4_on, 0.4); if (qk > 0) { P.line(ctx, xq, 260, xq, 1000, C.violet, 5, qk, 1, [12, 10]); P.chip(ctx, 'MACHINE SWITCHED ON?', xq, 220, t, ev.c4_on, { size: 28, color: C.violet, fg: C.wht }); }
    P.chip(ctx, 'THE REAL DEADLINE?', 1500, 120, t, ev.c4_dead, { size: 30, color: C.gold, fg: C.ink });
    [['MEDICAL RECORDS', ev.c4_med, C.sky, 1.0], ['STATE SECRETS', ev.c4_state, C.acc, 0.95], ['BUSINESS PLANS', ev.c4_biz, C.mint, 0.72]].forEach(([n, t0, col, len], q) => {
      const y = 470 + q * 190; P.doc(ctx, 230, y, 0.5, t, { k: P.fin(t, t0 - 0.1, 0.35), title: n.split(' ')[0], strip: col });
      const lk = P.oc((t - ev.c4_decades - q * 0.12) / 0.9); const w = (x1 - x0) * len * lk;
      if (lk > 0) { P.rect(ctx, x0, y - 26, w, 52, 26, col); const over = Math.max(0, x0 + w - xq); if (over > 0 && t > ev.c4_stolen) { ctx.save(); ctx.globalAlpha *= P.fin(t, ev.c4_stolen + q * 0.1, 0.3) * (0.7 + 0.3 * Math.sin(t * 6)); P.rect(ctx, xq, y - 26, over, 52, 26, C.red); ctx.restore(); } }
      P.T(ctx, n, x0 + 30, y + 12, { size: 26, align: 'left', color: C.ink, alpha: P.fin(t, ev.c4_decades, 0.3) }); });
    P.chip(ctx, 'MUST STAY SECRET FOR DECADES', 760, 380, t, ev.c4_decades + 0.3, { size: 26, color: C.wht, fg: C.ink });
    P.slab(ctx, 'STOLEN TODAY = AT RISK', 1340, 990, t, ev.c4_risk, { size: 48, color: C.red });
    P.note(ctx, 'schematic', 1800, 1050, P.fin(t, ev.c4_decades, 0.3), { align: 'right' });
  }, { in: { type: 'fade', dur: 0.4 } });

  // S4 — the clock: NIST retire after 2030, ban after 2035 · EU critical systems by end of 2030 · Google 2029
  P.shot(ev.c4_s4, (ctx, t) => {
    P.bgIso(ctx, t, { scheme: 'deep' });
    const V = P.V(960, 640, 46); const yrs = [2026, 2029, 2030, 2035]; const X = (y) => -9 + (y - 2026) * 2;
    P.island(ctx, V, -10, -1.5, 20, 3, '#1E2B66');
    for (let y = 2026; y <= 2035; y++) { const [x, yy] = P.pj(V, X(y) + 0.5, 1.5, 0); P.T(ctx, String(y), x - 6, yy + 40, { size: 22, color: 'rgba(255,248,236,0.55)', alpha: P.fin(t, ev.c4_s4 + (y - 2026) * 0.04, 0.3) }); }
    const flag = (y, lab, t0, col, row) => { const k = P.oc((t - t0) / 0.5); if (k <= 0) return; P.box(ctx, V, X(y), -0.4, 0, 0.8, 0.8, 2.2 + row * 2.2, P.shade(col, -0.2), { k });
      const [x, yy] = P.pj(V, X(y) + 0.4, 0, (2.2 + row * 2.2) * k); P.chip(ctx, lab, x, yy - 40, t, t0 + 0.15, { size: 28, color: col, fg: C.ink }); };
    flag(2030, 'NIST: RETIRE OLD LOCKS', ev.c4_2030, C.gold, 1); flag(2035, 'NIST: BANNED', ev.c4_2035, C.acc, 2);
    flag(2030.6, 'EU: CRITICAL SYSTEMS', ev.c4_eu30, C.sky, 0); flag(2029, 'GOOGLE', ev.c4_2029, C.mint, 0);
    P.clock(ctx, 300, 260, 90, t, { k: P.fin(t, ev.c4_clock - 0.2, 0.4), speed: 6 });
    P.chip(ctx, 'THE CLOCK IS TICKING', 640, 260, t, ev.c4_clock, { size: 34, color: C.wht, fg: C.ink });
    P.source(ctx, 'NIST IR 8547 · EU PQC roadmap · Google, Mar 2026', t, ev.c4_2035);
  }, { in: { type: 'push', dir: 'up', dur: 0.5 } });

  // S5 — one kind of money can't simply wait and see (a coin rolls in)
  P.shot(ev.c4_s5, (ctx, t) => {
    P.bgIso(ctx, t, { scheme: 'night' });
    const k = P.oc((t - ev.c4_money + 0.4) / 0.9); P.coin(ctx, lerp(-150, 960, k), 560, 150, t, { spin: (1 - k) * 12 + Math.sin(t * 2) * 0.3 });
    P.glow(ctx, 960, 560, 340, C.gold, k * 0.6);
    P.narr(ctx, t, 1500, 960, 0.6, 'worry', { k: P.fin(t, ev.c4_wait - 0.3, 0.4), dir: -1 });
    P.chip(ctx, "CAN'T JUST WAIT AND SEE", 960, 860, t, ev.c4_wait, { size: 36, color: C.gold, fg: C.ink });
  }, { in: { type: 'fade', dur: 0.35 } });
})();
