// Chapter 5 — Why Bitcoin panicked: no bank, no password reset — the math decides · every bitcoin is locked with an elliptic-curve signature,
// and Shor's trick breaks elliptic curves too · private key (yours) vs public key (can end up on the ledger) → a big enough quantum computer could
// work back to the private key · Deloitte: ~1/4 of all bitcoin (~4 million coins) in addresses with visible public keys · switching needs agreement
// and owners moving coins: years · the warning → sellers didn't wait (+ weeks of selling before) · the good news: the new locks already exist.
(function () {
  const { U, G, Ch, P, SCORE: S } = globalThis; const { clamp, lerp, ease } = U; const { ev, L } = S; const C = P.C;
  const W = G.W, H = G.H;
  // the curve y² = x³ + 7 (secp256k1 shape) as screen points
  const curvePts = (cx, cy, sx, sy) => { const up = [], dn = []; for (let q = 0; q <= 80; q++) { const x = -1.913 + q * 0.06; const v = x * x * x + 7; if (v < 0) continue; const y = Math.sqrt(v); up.push([cx + x * sx, cy - y * sy]); dn.push([cx + x * sx, cy + y * sy]); } return dn.reverse().concat(up); };

  P.cardShot('c5', 5, 'Why Bitcoin panicked', (ctx, t) => { const t0 = S.CH.c5.t0; P.coin(ctx, 1790, 320, 90, t, { k: P.fin(t, t0 + 0.5, 0.4), spin: Math.sin(t * 1.2) * 0.6 });
    const rk = P.fin(t, S.ev.c5_h - 0.3, 0.3); if (rk > 0) { P.at(ctx, 1680, 560, rk, 0, () => { P.blockRect(ctx, -170, -40, 340, 80, '#3A4370', 10, 14); G.text(ctx, 'RESET PASSWORD', 0, 12, { size: 28, fam: 'Inter', weight: 800, color: 'rgba(255,255,255,0.4)', align: 'center', boil: 0 }); });
      P.cross(ctx, 1680, 560, 0.7, P.oc((t - S.ev.c5_h) / 0.4)); } });

  // S1 — the math decides: an elliptic-curve signature locks every coin · Shor's trick breaks it too
  P.shot(ev.c5_s1, (ctx, t) => {
    P.bgIso(ctx, t, { scheme: 'night' });
    P.coin(ctx, 420, 520, 160, t, { k: P.fin(t, ev.c5_s1, 0.4), spin: Math.sin(t * 1.2) * 0.5 });
    P.chip(ctx, 'NO BANK · NO RESET · JUST MATH', 420, 220, t, ev.c5_math, { size: 30, color: C.wht, fg: C.ink });
    // signature scribble under the coin
    P.trace(ctx, [[260, 820], [300, 780], [340, 840], [390, 770], [430, 830], [480, 790], [540, 820], [600, 800]], P.oc((t - ev.c5_sig) / 0.7), C.gold, 7);
    P.chip(ctx, 'SIGNATURE', 430, 900, t, ev.c5_sig + 0.2, { size: 30, color: C.gold, fg: C.ink });
    // the curve
    const ck = P.oc((t - ev.c5_curve) / 1.2); const pts = curvePts(1240, 540, 150, 50);
    if (ck > 0) { P.line(ctx, 880, 540, 1640, 540, 'rgba(255,255,255,0.25)', 3); P.line(ctx, 1240, 200, 1240, 880, 'rgba(255,255,255,0.25)', 3);
      ctx.save(); P.glow(ctx, 1240, 540, 300, C.sky, 0.4 * ck); ctx.restore(); P.trace(ctx, pts, ck, C.sky, 9); }
    P.chip(ctx, 'ELLIPTIC CURVE', 1240, 170, t, ev.c5_curve + 0.3, { size: 34, color: C.sky, fg: C.ink, sub: 'y² = x³ + 7' });
    // Shor's violet wave cracks it
    const sk = P.oc((t - ev.c5_shor) / 0.6); if (sk > 0) { P.wave(ctx, 900, 820, 680, 30, 4, t * 4, C.violet, { lw: 7, k: sk }); P.qubit(ctx, 1700, 820, 40, t, { ang: t * 2 }); }
    const cr = P.oc((t - ev.c5_too) / 0.4); if (cr > 0) { P.trace(ctx, [[1180, 280], [1230, 420], [1200, 520], [1270, 640], [1240, 800]], cr, C.acc, 8); P.slab(ctx, "SHOR'S TRICK BREAKS IT TOO", 1240, 960, t, ev.c5_too, { size: 46, color: C.violet }); }
    P.source(ctx, 'Euronews 3 Dec 2026 · NIST PQC FAQ', t, ev.c5_too + 0.3);
  }, { in: { type: 'wipe', dir: 'up', dur: 0.5, color: C.gold } });

  // S2 — private key (yours) · public key on the ledger · a quantum computer works backwards to the private key
  P.shot(ev.c5_s2, (ctx, t) => {
    P.bgIso(ctx, t, { scheme: 'deep' });
    // ledger = a chain of blocks along the floor
    const V = P.V(1060, 420, 40);
    for (let q = 0; q < 6; q++) { const i = -6 + q * 2.6; P.box(ctx, V, i, 0, 0, 1.8, 1.8, 1.2, q === 3 ? C.sky : '#2E418C', { k: P.oc((t - Math.min(ev.c5_ledger - 0.6, ev.c5_s2 + 0.5) - q * 0.08) / 0.4), glow: q === 3 ? 0.3 * P.fin(t, ev.c5_pub, 0.3) : 0 });
      if (q < 5) { const a = P.pj(V, i + 1.8, 0.9, 0.6), b = P.pj(V, i + 2.6, 0.9, 0.6); P.line(ctx, a[0], a[1], b[0], b[1], C.steel2, 5, P.fin(t, ev.c5_ledger, 0.3)); } }
    P.chip(ctx, 'THE PUBLIC LEDGER', 1120, 160, t, ev.c5_ledger, { size: 32, color: C.wht, fg: C.ink });
    const [px, py] = P.pj(V, 1.8 + 0.9, 0.9, 1.2); P.chip(ctx, 'PUBLIC KEY', px, py - 70, t, ev.c5_pub, { size: 30, color: C.sky, fg: C.ink, stem: 30 });
    // the private key = Kip, safe in a vault
    const vk = P.oc((t - ev.c5_s2 - 0.15) / 0.5); P.at(ctx, 360, 700, vk, 0, () => { P.blockRect(ctx, -210, -260, 420, 420, '#3A4C96', 20, 24); P.rect(ctx, -170, -220, 340, 340, 18, '#1E2B66'); });
    Ch.kip(ctx, { x: 360, y: 830, s: 0.62, t, gesture: t > ev.c5_key ? 'worry' : 'idle', mouth: P.talk(t), k: P.fin(t, ev.c5_s2 + 0.4, 0.4), eyes: t > ev.c5_key ? 'wide' : 'open' });
    P.chip(ctx, 'PRIVATE KEY (YOURS)', 360, 1010, t, ev.c5_priv + 0.1, { size: 28, color: C.gold, fg: C.ink });
    // quantum machine works backwards: a violet beam from the public key to the vault
    const qk = P.fin(t, ev.c5_qc - 0.2, 0.4); P.ghostQC(ctx, 1500, 610, 0.5, t, qk);
    const bk = P.oc((t - ev.c5_back) / 1.0); if (bk > 0) { const pts = [[px, py], [1100, 640], [700, 700], [520, 700]]; P.trace(ctx, pts, bk, C.violet, 10, 0.9, [18, 12]); const [ax, ay] = P.along(pts, bk); P.glow(ctx, ax, ay, 80, C.violet, 1); }
    P.slab(ctx, 'WORKS BACKWARDS', 1100, 900, t, ev.c5_back + 0.2, { size: 52, color: C.violet, t1: ev.c5_key + 1.6 });
    if (t > ev.c5_key) { ctx.save(); ctx.globalAlpha *= 0.25 * (0.5 + 0.5 * Math.sin(t * 8)) * P.fin(t, ev.c5_key, 0.2); ctx.fillStyle = C.red; ctx.fillRect(0, 0, W, H); ctx.restore(); }
  }, { in: { type: 'push', dir: 'left', dur: 0.5 } });

  // S3 — Deloitte: about a quarter of all bitcoin (≈ 4 million coins) sat in addresses whose public keys were visible
  P.shot(ev.c5_s3, (ctx, t) => {
    P.bgIso(ctx, t, { scheme: 'night' });
    P.chip(ctx, 'DELOITTE ESTIMATE', 520, 140, t, ev.c5_del, { size: 34, color: C.wht, fg: C.ink, sub: 'a few years ago' });
    for (let q = 0; q < 100; q++) { const r = Math.floor(q / 20), c = q % 20; const x = 150 + c * 56, y = 380 + r * 105; const vis = q % 4 === 0; const rk = vis ? P.fin(t, ev.c5_quarter + (q / 100) * 0.8, 0.3) : 0;
      P.coin(ctx, x, y, 26, t, { k: P.fin(t, ev.c5_s3 + 0.1 + c * 0.02 + r * 0.04, 0.3), color: rk > 0.5 ? C.acc : C.gold, sym: false, spin: rk * Math.PI * 2 });
      if (rk > 0.5 && t > ev.c5_vis) P.ring(ctx, x, y, t, ev.c5_vis + (q % 7) * 0.05, { r: 40, color: C.red, dur: 0.6, lw: 4 }); }
    P.slab(ctx, '≈ 1 IN 4', 1620, 400, t, ev.c5_quarter, { size: 80, color: C.acc });
    P.count(ctx, { x: 1590, y: 690, from: 0, to: 4, t, t0: ev.c5_4m - 0.2, t1: ev.c5_4m + 0.6, size: 84, color: C.gold, suffix: ' MILLION', sub: 'BITCOINS', subSize: 30 });
    P.chip(ctx, 'PUBLIC KEYS VISIBLE', 1620, 930, t, ev.c5_vis, { size: 32, color: C.red, fg: C.wht });
    P.source(ctx, 'Deloitte via WEF 2022 / FXStreet', t, ev.c5_4m);
  }, { in: { type: 'fade', dur: 0.4 } });

  // S4 — switching needs agreement + owners moving coins (years) · the warning → sellers didn't wait · + weeks of selling before
  P.shot(ev.c5_s4, (ctx, t) => {
    P.bgIso(ctx, t, { scheme: 'dusk' });
    const sw = P.eio((t - ev.c5_warn + 0.3) / 0.6);
    ctx.save(); ctx.translate(-sw * 1920, 0);
    const V = P.V(960, 560, 40);
    P.island(ctx, V, -10, -2, 6, 5, '#3A2A6E'); P.island(ctx, V, 4, -2, 6, 5, '#2A4A6E');
    P.box(ctx, V, -9, -1, 0, 3, 3, 2.4, '#5A4A8A', { k: P.fin(t, ev.c5_s4, 0.4) }); P.box(ctx, V, 5, -1, 0, 3, 3, 2.4, C.teal, { k: P.fin(t, ev.c5_switch, 0.4), glow: 0.3 });
    P.chip(ctx, 'OLD SIGNATURES', ...P.pj(V, -7.5, 0.5, 4), t, ev.c5_s4 + 0.2, { size: 28, color: C.wht, fg: C.ink }); P.chip(ctx, 'NEW SIGNATURES', ...P.pj(V, 6.5, 0.5, 4), t, ev.c5_switch, { size: 28, color: C.teal, fg: C.ink });
    // agree: a row of figures with ✓/? bubbles
    for (let q = 0; q < 7; q++) { const x = 560 + q * 130, y = 980; P.fig(ctx, x, y, 0.9, t, { color: [C.sky, C.mint, C.pink, C.gold, C.acc, C.violet, C.sky][q], k: P.fin(t, ev.c5_agree + q * 0.06, 0.3), seed: q });
      const yes = U.hash(q, 4) > 0.45; P.chip(ctx, yes ? '✓' : '?', x, y - 160, t, ev.c5_agree + 0.3 + q * 0.07, { size: 28, color: yes ? C.teal : C.wht, fg: C.ink }); }
    // coins walking slowly along the path
    for (let q = 0; q < 6; q++) { const u = clamp(((t - ev.c5_move) * 0.12) - q * 0.12); if (t < ev.c5_move) break; const [x, y] = P.pj(V, lerp(-5, 4, u), 0.5 + (q % 2) * 0.8, 0.6); P.coin(ctx, x, y, 22, t, { sym: false, spin: t * 3 + q }); }
    P.slab(ctx, 'COULD TAKE YEARS', 960, 180, t, ev.c5_years, { size: 58, color: C.gold, fg: C.ink });
    ctx.restore();
    if (sw > 0) { ctx.save(); ctx.translate((1 - sw) * 1920, 0);
      P.blockRect(ctx, 260, 230, 1400, 560, C.night2, 18, 22); P.T(ctx, 'BITCOIN · DEC 2026', 320, 300, { size: 30, align: 'left', color: C.gold });
      const pts = []; for (let q = 0; q <= 40; q++) pts.push([320 + q * 32, 360 + q * 4 + Math.sin(q * 1.3) * 16]); P.trace(ctx, pts, P.oc((t - ev.c5_warn) / 1.0), C.sky, 6);
      const dk = P.oc((t - ev.c5_sell) / 0.6); if (dk > 0) P.trace(ctx, [pts[40], [1620, 690]], dk, C.red, 9);
      P.chip(ctx, 'SELLERS DIDN’T WAIT', 1240, 860, t, ev.c5_sell, { size: 36, color: C.red, fg: C.wht });
      P.chip(ctx, '+ WEEKS OF SELLING BEFORE', 620, 860, t, ev.c5_weeks, { size: 30, color: C.wht, fg: C.ink, sub: 'e.g. Bitcoin ETF outflows' });
      P.source(ctx, 'Forbes, 3 Dec 2026', t, ev.c5_weeks); ctx.restore(); }
  }, { in: { type: 'push', dir: 'up', dur: 0.5 } });

  // S5 — the good news: the new locks already exist
  P.shot(ev.c5_s5, (ctx, t) => {
    P.bgIso(ctx, t, { scheme: 'lab' });
    const dk = P.oc((t - ev.c5_good) / 0.7); P.lock(ctx, 1240, lerp(-200, 560, dk), 1.15, t, { color: C.teal, glow: 0.5, label: 'NEW', lsize: 60 });
    P.narr(ctx, t, 560, 960, 0.9, t > ev.c5_good ? 'cheer' : 'idle', { k: P.fin(t, ev.c5_s5 + 0.1, 0.4), eyes: t > ev.c5_good ? 'happy' : 'open' });
    P.slab(ctx, 'THE NEW LOCKS ALREADY EXIST', 1240, 950, t, ev.c5_exist, { size: 50, color: C.teal, fg: C.ink });
  }, { in: { type: 'fade', dur: 0.35 } });
})();
