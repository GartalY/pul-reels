// Chapter 6 — The new locks: MYTH 2 "quantum computers will break all encryption" ✗ · AES (the data lock) barely notices — NIST: secure for decades ·
// the weak spot = the handshake (agreeing on a secret key) · Aug 2024: NIST's 3 new standards — a maze of points in hundreds of dimensions (lattices)
// or chains of hashes; no known quantum shortcut · by Dec 2025 more than half of human web traffic through Cloudflare was post-quantum ·
// the hard part is the plumbing: billions of devices, bank cards and old systems to upgrade before the machine arrives.
(function () {
  const { U, G, Ch, P, SCORE: S } = globalThis; const { clamp, lerp, ease } = U; const { ev, L } = S; const C = P.C;
  const W = G.W, H = G.H;

  P.cardShot('c6', 6, 'The new locks', (ctx, t) => { const t0 = S.CH.c6.t0; P.lock(ctx, 1680, 400, 0.7, t, { k: P.fin(t, t0 + 0.5, 0.4), color: C.teal, glow: 0.4 });
    const mk = P.fin(t, S.ev.c6_hook.t - 0.2, 0.3); if (mk > 0) P.chip(ctx, 'MYTH #2', 1680, 160, t, S.ev.c6_hook.t - 0.2, { size: 34, color: C.red, fg: C.wht }); });

  // S1 — AES (the data lock) barely notices · the weak spot is the handshake
  P.shot(ev.c6_s1, (ctx, t) => {
    P.bgIso(ctx, t, { scheme: 'lab' });
    const sw = P.eio((t - ev.c6_weak + 0.3) / 0.6);
    // left: a big AES safe
    const V = P.V(520, 700, 52); const sk = P.oc((t - ev.c6_s1 - 0.15) / 0.6);
    P.box(ctx, V, -2.2, -2.2, 0, 4.4, 4.4, 4.2, '#2B6A6A', { k: sk, glow: 0.2 });
    if (sk > 0.98) { const [dx, dy] = P.pj(V, 0.2, 2.2, 2.2); P.circ(ctx, dx, dy, 50, C.steel2); P.circ(ctx, dx, dy, 34, C.steel); for (let q = 0; q < 6; q++) { const a = q / 6 * 6.283 + t * 0.4; P.line(ctx, dx, dy, dx + Math.cos(a) * 46, dy + Math.sin(a) * 46, C.steel2, 4); } }
    P.chip(ctx, 'AES · YOUR ACTUAL DATA', 520, 170, t, Math.min(ev.c6_aes, ev.c6_s1 + 0.4), { size: 32, color: C.teal, fg: C.ink });
    P.qubit(ctx, 900, 420, 36, t, { k: P.fin(t, ev.c6_notice - 0.4, 0.3), ang: t * 2 }); P.check(ctx, 820, 640, 0.6, P.fin(t, ev.c6_notice, 0.4));
    P.chip(ctx, 'SECURE FOR DECADES', 520, 980, t, ev.c6_decades, { size: 32, color: C.wht, fg: C.ink, sub: 'NIST' });
    // right: two servers shaking hands — the key passes through the old lock (red ring)
    const V2 = P.V(1420, 720, 40); const hk = P.fin(t, ev.c6_weak - 0.4, 0.4);
    if (hk > 0) { P.server(ctx, V2, -6, -1, t, { k: hk, h: 3 }); P.server(ctx, V2, 4, -1, t, { k: hk, h: 3, seed: 4 });
      const a = P.pj(V2, -4.6, -0.3, 1.8), b = P.pj(V2, 4, -0.3, 1.8); P.line(ctx, a[0], a[1], b[0], b[1], C.steel2, 5, hk, 1, [12, 10]);
      const u = ((t - ev.c6_hand) * 0.5) % 1; if (t > ev.c6_hand) Ch.kip(ctx, { x: lerp(a[0], b[0], u), y: lerp(a[1], b[1], u) + 40, s: 0.28, t, k: 1, gesture: 'idle' });
      const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2; P.lock(ctx, mx, my - 30, 0.4, t, { k: P.fin(t, ev.c6_hand, 0.3), label: 'RSA', lsize: 50 });
      P.ring(ctx, mx, my, t, ev.c6_weak + 0.3, { r: 160, color: C.red, dur: 0.9 }); if (t > ev.c6_weak) P.ring(ctx, mx, my, t, ev.c6_weak + 0.3 + Math.floor((t - ev.c6_weak) / 1.2) * 1.2, { r: 160, color: C.red, dur: 0.9 }); }
    P.chip(ctx, 'THE WEAK SPOT: THE HANDSHAKE', 1420, 240, t, ev.c6_weak, { size: 32, color: C.red, fg: C.wht });
    P.chip(ctx, 'AGREEING ON A SECRET KEY', 1420, 960, t, ev.c6_agree, { size: 30, color: C.wht, fg: C.ink });
    P.source(ctx, 'NIST post-quantum FAQ', t, ev.c6_decades);
  }, { in: { type: 'wipe', dir: 'up', dur: 0.5, color: C.teal } });

  // S2 — Aug 2024: NIST's 3 new standards · a maze of points in hundreds of dimensions · chains of hashes · no quantum shortcut (as far as anyone knows)
  P.shot(ev.c6_s2, (ctx, t) => {
    P.bgIso(ctx, t, { scheme: 'deep' });
    P.chip(ctx, 'NIST · 13 AUG 2024', 960, 110, t, Math.min(ev.c6_aug, ev.c6_s2 + 0.3), { size: 40, color: C.wht, fg: C.ink });
    const std = [['ML-KEM', 'FIPS 203 · lattice'], ['ML-DSA', 'FIPS 204 · lattice'], ['SLH-DSA', 'FIPS 205 · hashes']];
    std.forEach(([a, b], q) => P.chip(ctx, a, 480 + q * 480, 520, t, ev.c6_three + q * 0.15, { size: 64, color: [C.teal, C.sky, C.mint][q], fg: C.ink, sub: b, t1: ev.c6_maze - 0.2 }));
    P.cross(ctx, 300, 260, 0.6, P.oc((t - ev.c6_primes) / 0.4) * (1 - P.fin(t, ev.c6_maze - 0.3, 0.3))); P.T(ctx, 'NO PRIMES', 300, 380, { size: 28, color: C.acc, alpha: P.fin(t, ev.c6_primes, 0.3) * (1 - P.fin(t, ev.c6_maze - 0.3, 0.3)) });
    // lattice: a rotating 3D grid of points, one hidden point glows
    const lk = P.fin(t, ev.c6_maze - 0.3, 0.5) * (1 - P.fin(t, ev.c6_hash - 0.3, 0.4)); if (lk > 0) { ctx.save(); ctx.globalAlpha *= lk; const cx = 960, cy = 590, a = t * 0.35, b = 0.5;
      const pts = []; for (let x = -3; x <= 3; x++) for (let y = -3; y <= 3; y++) for (let z = -3; z <= 3; z++) { const sk = x * 0.25; let X = x + y * 0.3 + z * 0.15, Y = y + z * 0.2, Z = z + x * 0.1;
        const X1 = X * Math.cos(a) - Z * Math.sin(a), Z1 = X * Math.sin(a) + Z * Math.cos(a); const Y1 = Y * Math.cos(b) - Z1 * Math.sin(b), Z2 = Y * Math.sin(b) + Z1 * Math.cos(b); pts.push([X1, Y1, Z2, x === 1 && y === -2 && z === 2]); }
      pts.sort((p, q) => p[2] - q[2]); for (const [X, Y, Z, hid] of pts) { const s = 70 / (1 - Z * 0.06); const px = cx + X * s, py = cy + Y * s; const r = Math.max(2, 7 + Z * 0.9);
        if (hid) { P.glow(ctx, px, py, 80, C.gold, 0.9); P.circ(ctx, px, py, r + 6, C.gold); } else P.circ(ctx, px, py, r, P.mix(C.sky, C.violet, (Z + 4) / 8), { a: 0.4 + (Z + 4) / 12 }); }
      ctx.restore(); P.chip(ctx, 'A MAZE OF POINTS', 400, 470, t, ev.c6_maze, { size: 32, color: C.sky, fg: C.ink, t1: ev.c6_hash - 0.2 }); P.chip(ctx, 'IN HUNDREDS OF DIMENSIONS', 1520, 470, t, ev.c6_dims, { size: 30, color: C.violet, fg: C.wht, t1: ev.c6_hash - 0.2 }); }
    // hash chain
    const hk = P.fin(t, ev.c6_hash - 0.3, 0.4); if (hk > 0) { const V = P.V(960, 560, 36); for (let q = 0; q < 7; q++) { const k = P.oc((t - ev.c6_hash - q * 0.1) / 0.4); P.box(ctx, V, -10 + q * 3, -1, 0, 2, 2, 1.4, P.mix(C.mint, C.teal, q / 6), { k, shadow: 0.2 });
        const [x, y] = P.pj(V, -9 + q * 3, 0, 1.4 * k); if (k > 0.5) P.T(ctx, '#' + Math.floor(U.hash(q, 9) * 0xfff).toString(16), x, y + 10, { size: 22, color: C.ink });
        if (q < 6) { const a = P.pj(V, -8 + q * 3, 0, 0.7), b = P.pj(V, -7 + q * 3, 0, 0.7); P.line(ctx, a[0], a[1], b[0], b[1], C.wht, 5, k); } }
      P.chip(ctx, 'CHAINS OF HASHES', 960, 380, t, ev.c6_hash, { size: 32, color: C.mint, fg: C.ink }); }
    // a quantum key tries a shortcut and bounces off
    const bk = clamp((t - ev.c6_short + 0.5) / 1.0); if (bk > 0) { const x = bk < 0.5 ? lerp(1900, 1500, bk * 2) : lerp(1500, 1700, (bk - 0.5) * 2); P.qubit(ctx, x, 860, 46, t, { ang: t * 3, a: 1 - clamp((bk - 0.8) * 5) * 0.5 });
      P.shield(ctx, 1380, 860, 0.8, P.fin(t, ev.c6_short - 0.6, 0.3), C.teal); }
    P.slab(ctx, 'NO KNOWN QUANTUM SHORTCUT', 760, 920, t, ev.c6_short, { size: 46, color: C.teal, fg: C.ink });
    P.source(ctx, 'NIST, 13 Aug 2024 (FIPS 203 / 204 / 205)', t, ev.c6_three + 0.3);
  }, { in: { type: 'push', dir: 'left', dur: 0.5 } });

  // S3 — the switch has started: Cloudflare, post-quantum share of human web traffic 29 % (Jan 2025) → 52 % (Dec 2025)
  P.shot(ev.c6_s3, (ctx, t) => {
    P.bgIso(ctx, t, { scheme: 'night' });
    P.plinth(ctx, 700, 880, 46, 16, 5);
    const k1 = P.oc((t - ev.c6_s3 - 0.3) / 0.8), k2 = P.oc((t - ev.c6_dec) / 1.0);
    const [a1, b1] = P.col(ctx, 470, 880, 46, 2.8, 2.9, C.sky, { k: k1 }); P.col(ctx, 900, 880, 46, 2.8, 5.2, C.teal, { k: k2, glow: 0.3 }); if (k1 > 0.1) P.T(ctx, Math.round(29 * k1) + '%', a1, b1 - 20, { size: 52, fam: 'Bungee', weight: 400, color: C.wht });
    const a2 = 900, b2 = 880 - 5.2 * 46 * k2; if (k2 > 0.1) P.T(ctx, Math.round(52 * k2) + '%', a2, b2 - 20, { size: 60, fam: 'Bungee', weight: 400, color: C.wht });
    const x1 = 470, y1 = 900, x2 = 900, y2 = 900; P.T(ctx, 'JAN 2025', x1, y1 + 110, { size: 30, color: C.sky, alpha: k1 }); P.T(ctx, 'DEC 2025', x2, y2 + 110, { size: 30, color: C.teal, alpha: k2 });
    P.big(ctx, 'HUMAN WEB TRAFFIC PROTECTED BY POST-QUANTUM ENCRYPTION', 960, 130, { size: 36, a: P.fin(t, ev.c6_started, 0.4), color: C.gold });
    P.chip(ctx, 'VIA CLOUDFLARE', 640, 230, t, ev.c6_cf, { size: 30, color: C.wht, fg: C.ink });
    P.slab(ctx, 'MORE THAN HALF', 1400, 420, t, ev.c6_half, { size: 66, color: C.teal, fg: C.ink });
    P.phone(ctx, 1440, 760, 0.75, t, { k: P.fin(t, ev.c6_using - 0.2, 0.4), screen: '#123A4C' }); P.shield(ctx, 1440, 740, 0.55, P.fin(t, ev.c6_using, 0.4), C.teal, 'PQ');
    P.chip(ctx, 'MAYBE YOU, RIGHT NOW', 1440, 1000, t, ev.c6_using + 0.2, { size: 28, color: C.wht, fg: C.ink });
    P.source(ctx, 'Cloudflare Radar 2025 Year in Review', t, ev.c6_half);
  }, { in: { type: 'fade', dur: 0.4 } });

  // S4 — the plumbing: billions of devices, bank cards and old systems → upgraded in waves, before the machine arrives
  P.shot(ev.c6_s4, (ctx, t) => {
    P.bgIso(ctx, t, { scheme: 'night' });
    ctx.save(); P.push(ctx, (t - ev.c6_s4) / 9, 960, 560, 0.03);
    const V = P.V(960, 330, 30); P.island(ctx, V, -12, -12, 24, 24, '#1A2660');
    const items = []; for (let q = 0; q < 64; q++) { const i = -11 + (q % 8) * 2.8, j = -11 + Math.floor(q / 8) * 2.8; items.push([i, j, q]); }
    for (const [i, j, q] of items) { const kind = q % 4; const k = P.fin(t, ev.c6_bill + U.hash(q, 2) * 1.0, 0.3); if (k <= 0) continue;
      const col = kind === 0 ? '#2E418C' : kind === 1 ? '#3A4C96' : kind === 2 ? '#2B3A78' : '#34478F'; const h = kind === 0 ? 1.8 : kind === 1 ? 0.4 : kind === 2 ? 2.4 : 1.0;
      if (kind === 2) P.server(ctx, V, i, j, t, { k, h, seed: q }); else P.box(ctx, V, i, j, 0, kind === 1 ? 1.6 : 1.4, kind === 1 ? 1.0 : 1.4, h, kind === 1 ? C.gold : col, { k, shadow: 0.2 });
      const [lx, ly] = P.pj(V, i + 0.7, j + 0.7, h); const up = ev.c6_up + ((i + j + 22) / 44) * 1.6; const u = clamp((t - up) / 0.3);
      P.circ(ctx, lx, ly - 16, 9, u > 0.5 ? C.teal : C.acc, { a: k }); if (u > 0 && u < 1) P.ring(ctx, lx, ly - 16, t, up, { r: 30, color: C.teal, dur: 0.5, lw: 4 }); }
    ctx.restore();
    P.slab(ctx, 'THE HARD PART: THE PLUMBING', 960, 130, t, ev.c6_plumb, { size: 54, color: C.gold, fg: C.ink });
    P.chip(ctx, 'BILLIONS OF DEVICES', 360, 880, t, ev.c6_bill, { size: 32, color: C.wht, fg: C.ink }); P.chip(ctx, 'BANK CARDS', 960, 950, t, ev.c6_cards, { size: 32, color: C.gold, fg: C.ink }); P.chip(ctx, 'OLD SYSTEMS', 1560, 880, t, ev.c6_old, { size: 32, color: C.acc, fg: C.wht });
    P.ghostQC(ctx, 1700, 360, 0.4, t, P.fin(t, ev.c6_arr - 0.2, 0.4));
    P.chip(ctx, 'BEFORE THE MACHINE ARRIVES', 1540, 560, t, ev.c6_arr, { size: 28, color: C.violet, fg: C.wht });
  }, { in: { type: 'push', dir: 'up', dur: 0.5 } });
})();
