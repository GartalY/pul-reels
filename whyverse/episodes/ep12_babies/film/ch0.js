// Cold open — Japan 1949: ~2.7 M babies → 2025: 671,236 (fewest since 1899) · LDP draft ¥10 M for every 3rd child · not alone: Korea,
// China, France · paradox: 8.2 billion people, still short of babies · 3 promises · WHY? · title FEWER BABIES, MORE PEOPLE?
(function () {
  const { U, G, Ch, P, Data, SCORE: S } = globalThis; const { clamp, lerp, ease } = U; const { ev, L } = S; const C = P.C;
  const W = G.W, H = G.H;
  P.narr = (ctx, t, x, y, s, gesture = 'idle', o = {}) => Ch.stork(ctx, Object.assign({ x, y, s, t, gesture, mouth: P.talk(t) }, o));

  // S1 — Japan: two columns of babies, 1949 vs 2025
  P.shot(0, (ctx, t) => {
    P.bgCut(ctx, t, { scheme: 'warm' });
    P.flagJP(ctx, 200, 520, 0.9, t, { k: P.fin(t, 0.3, 0.5) });
    P.big(ctx, 'JAPAN', 275, 590, { size: 54, a: P.fin(t, 0.5, 0.3) });
    const base = 900, cols = [[640, ev.c0_1949, ev.c0_27, 2696638, '1949', C.teal], [1090, ev.c0_last, ev.c0_671, 671236, '2025', C.acc]];
    cols.forEach(([x, tc, tg, v, yr, col], i) => {
      P.calendar(ctx, x + 100, base + 150, 0.55, yr, { k: P.fin(t, tc - 0.15, 0.4), color: col });
      const hk = P.oc((t - tg) / 1.6); const h = 560 * v / 2696638 * hk;
      P.cCol(ctx, x, base, 200, h, col, { seed: 4 + i, depth: 1.4 });
      // babies dropping onto the column while it grows
      for (let j = 0; j < 7; j++) { const td = tg + j * 0.2; const u = (t - td) / 0.6; if (u < 0 || u > 1 || hk >= 1) continue; P.baby(ctx, x + 50 + (j % 3) * 50, lerp(80, base - h - 30, ease.inQuad(u)), 0.55, t, { seed: j, a: 1 - Math.max(0, u - 0.8) * 5 }); }
      if (hk > 0) P.baby(ctx, x + 100, base - h - 44, 0.8, t, { seed: i + 2, k: P.fin(t, tg + 0.3, 0.3) });
      P.pcount(ctx, { x: x + 100, y: base - h - 150, from: 0, to: v, t, t0: tg, t1: tg + 1.6, size: 64, color: col, sub: i ? 'JAPANESE BABIES' : 'BABIES BORN', subSize: 24, seed: 11 + i });
    });
    P.slab(ctx, 'FEWEST SINCE RECORDS BEGAN', 1330, 330, t, ev.c0_fewest, { size: 54, color: C.ink });
    P.ptag(ctx, '1899', 1700, 460, t, ev.c0_1899, { size: 46, sub: 'first records', rot: 0.06 });
    P.narr(ctx, t, 1640, 1000, 0.8, t > ev.c0_fewest ? 'point' : 'idle', { k: P.fin(t, 0.3, 0.6), dir: -1, eyes: t > ev.c0_fewest ? 'wide' : 'open' });
    P.source(ctx, "Japan health ministry (MHLW), June 2026", t, ev.c0_671 + 0.5);
  }, { in: { type: 'fade', dur: 0.6 } });

  // S2 — the LDP draft: ¥10 million for every third child
  P.shot(ev.c0_s2, (ctx, t) => {
    P.bgCut(ctx, t, { scheme: 'pink' });
    P.kicker(ctx, 'Japan · late November 2026', t, ev.c0_s2 + 0.2, { color: C.acc });
    // the draft document
    const dk = P.pop(t, ev.c0_party - 0.1, 0.45); P.at(ctx, 400, 560, dk, -0.05, () => { P.cBox(ctx, -170, -230, 340, 460, C.wht, { seed: 31, depth: 1.6 });
      P.T(ctx, 'RULING PARTY', 0, -170, { size: 30 }); P.T(ctx, 'DRAFT PLAN', 0, -128, { size: 40, color: C.acc });
      for (let i = 0; i < 6; i++) { const lk = P.oc((t - ev.c0_plan - i * 0.12) / 0.3); ctx.fillStyle = C.ink3; ctx.fillRect(-120, -80 + i * 44, 240 * lk * (i === 5 ? 0.6 : 1), 12); } });
    P.slab(ctx, 'DRAFT', 470, 760, t, ev.c0_plan + 0.4, { size: 54, color: C.acc, rot: -0.12 });
    P.pcount(ctx, { x: 1180, y: 330, from: 0, to: 10000000, t, t0: ev.c0_yen, t1: ev.c0_yen + 1.0, size: 110, prefix: '¥', color: C.acc, sub: '≈ $63,000', subSize: 44 });
    // a family: 2 parents + 3 kids, the third one glows
    const fk = (i) => P.fin(t, ev.c0_usd + i * 0.12, 0.3);
    const fam = [[800, 'adult', 3], [960, 'woman', 6], [1110, 'child', 7], [1240, 'child', 8], [1370, 'child', 9]];
    fam.forEach(([x, kind, seed], i) => P.doll(ctx, 140 + x * 1.0, 1000, kind === 'child' ? 1.45 : 1.35, t, { kind, seed, k: fk(i), hop: i === 4 && t > ev.c0_third ? 1 : 0 }));
    const tk = P.pop(t, ev.c0_third, 0.4); if (tk > 0) { P.ptag(ctx, '3RD CHILD', 1510, 640, t, ev.c0_third, { size: 40, color: C.mus }); }
    for (let i = 0; i < 9; i++) { const u = (t - ev.c0_third - i * 0.12) / 1.6; if (u < 0 || u > 1) continue; P.bill(ctx, 1150 + Math.sin(i * 2.1) * 260, lerp(520, 960, ease.inQuad(u)), 0.55, Math.sin(t * 3 + i) * 0.4, '¥', { a: 1 - Math.max(0, u - 0.8) * 5 }); }
    P.note(ctx, 'a proposal, not a law (yet)', null, null, 1560, 560, t, ev.c0_third + 0.8, { size: 44 });
    P.source(ctx, 'Jiji / Yomiuri via Japan Times & The Standard, 28 Nov 2026', t, ev.c0_yen + 0.3);
  }, { in: { type: 'push', dir: 'left', dur: 0.5 } });

  // S3 — not alone: South Korea, China, France light up
  P.shot(ev.c0_s3, (ctx, t) => {
    P.bgCut(ctx, t, { scheme: 'sky', layers: false });
    const hi = { Japan: C.acc }; if (t > ev.c0_kr) hi['South Korea'] = C.teal; if (t > ev.c0_cn) hi.China = C.mus; if (t > ev.c0_fr) hi.France = C.plum;
    const zm = 1 + 0.03 * P.eio((t - ev.c0_s3) / 6);
    ctx.save(); ctx.translate(W / 2, H / 2); ctx.scale(zm, zm); ctx.translate(-W / 2, -H / 2);
    const m = P.worldMap(ctx, t, { lon0: -15, lon1: 158, lat0: 5, lat1: 68, x: 100, y: 90, w: 1720 }, { hi, k: P.fin(t, ev.c0_s3, 0.9) });
    const lab = [[ev.c0_kr, 'SOUTH KOREA', 127.8, 36, C.teal, 120, 120], [ev.c0_cn, 'CHINA', 103, 34, C.mus, -60, 140], [ev.c0_fr, 'FRANCE', 2.5, 46.5, C.plum, 90, -130]];
    lab.forEach(([t0, s, lo, la, col, dx, dy]) => { if (!m) return; const x = m.px(lo), y = m.py(la);
      P.arrowCut(ctx, x + dx * 0.35, y + dy * 0.35 - 30, x + dx * 0.35, y + dy * 0.35 + 50, P.oc((t - t0 - 0.2) / 0.4), { color: C.ink, w: 16 });
      P.ptag(ctx, s, x + dx, y + dy, t, t0, { size: 36, color: col, fg: C.wht, rot: 0.03 }); });
    if (m) P.ptag(ctx, 'JAPAN', m.px(138) - 10, m.py(40) - 120, t, ev.c0_s3 + 0.3, { size: 36, color: C.acc, fg: C.wht });
    ctx.restore();
    P.slab(ctx, 'FEWER BABIES', 960, 960, t, ev.c0_fewer, { size: 80, color: C.ink });
  }, { in: { type: 'fade', dur: 0.45 } });

  // S4 — the paradox: 8.2 billion people… and still short of babies
  P.shot(ev.c0_s4, (ctx, t) => {
    P.bgCut(ctx, t, { scheme: 'warm' });
    P.slab(ctx, "HERE'S THE STRANGE PART", 960, 300, t, ev.c0_s4 + 0.15, { size: 70, color: C.acc, t1: ev.c0_more - 0.1 });
    // a crowd that fills from the back rows forward
    const n = 66; for (let i = 0; i < n; i++) { const r = Math.floor(i / 11), c = i % 11; const x = 110 + c * 82 + (r % 2) * 40, y = 560 + r * 78; const k = P.fin(t, ev.c0_more - 0.3 + (5 - r) * 0.12 + c * 0.02, 0.3);
      P.doll(ctx, x, y, 0.55 + r * 0.03, t, { kind: ['adult', 'woman', 'elder', 'child'][Math.floor(U.hash(i, 3) * 4)], seed: i + 30, k, depth: 0.5 }); }
    P.pcount(ctx, { x: 560, y: 300, from: 0, to: 8.2, t, t0: ev.c0_82 - 0.6, t1: ev.c0_82, size: 120, decimals: 1, suffix: ' BILLION', color: C.teal, sub: 'PEOPLE ON EARTH · MORE THAN EVER', subSize: 30 });
    // the other side: a cradle with one lonely baby
    const ck = P.fin(t, ev.c0_many - 0.1, 0.4); P.cradle(ctx, 1450, 900, 1.2, { k: ck, rock: 1, t }); P.baby(ctx, 1450, 790, 0.9, t, { seed: 1, k: P.fin(t, ev.c0_many + 0.3, 0.3) });
    P.slab(ctx, 'SHORT OF BABIES?', 1450, 520, t, ev.c0_short, { size: 64, color: C.acc, rot: 0.03 });
    P.narr(ctx, t, 1760, 1010, 0.62, t > ev.c0_short ? 'shrug' : 'think', { dir: -1, k: P.fin(t, ev.c0_strange - 0.2, 0.4) });
    P.source(ctx, 'UN World Population Prospects 2024', t, ev.c0_82 + 0.4);
  }, { in: { type: 'push', dir: 'up', dur: 0.5 } });

  // S5 — the promise: 3 cards
  P.shot(ev.c0_s5, (ctx, t) => {
    P.bgCut(ctx, t, { scheme: 'mus' });
    P.big(ctx, 'BY THE END OF THIS VIDEO', 960, 170, { size: 60, a: P.fin(t, ev.c0_s5, 0.4) });
    const cards = [[ev.c0_q1, 'THE MAGIC', 'NUMBER', '2.1', C.acc], [ev.c0_q2, 'THE REAL', 'REASONS', '?', C.teal], [ev.c0_q3, 'WILL WE RUN', 'OUT OF PEOPLE?', '8.2B', C.plum]];
    cards.forEach(([t0, a, b, big, col], i) => { const k = P.pop(t, t0 - 0.1, 0.45); if (k <= 0.01) return; const x = 420 + i * 540, y = 520 + Math.sin(t * 1.6 + i) * 6;
      P.at(ctx, x, y, k, (i - 1) * 0.04, () => { P.cBox(ctx, -210, -210, 420, 420, C.wht, { seed: 40 + i, depth: 1.8 }); P.cEll(ctx, 0, -70, 92, 92, col, { seed: 44 + i, depth: 1 });
        P.T(ctx, big, 0, -70 + 28, { size: big.length > 3 ? 54 : 78, fam: 'Bungee', weight: 400, color: C.wht }); P.T(ctx, a, 0, 100, { size: 40 }); P.T(ctx, b, 0, 150, { size: 40, color: col }); }); });
    P.narr(ctx, t, 960, 1060, 0.48, 'cheer', { k: P.fin(t, ev.c0_s5 + 0.3, 0.4) });
  }, { in: { type: 'wipe', dir: 'right', dur: 0.5, color: C.mus } });

  // S6 — the question
  P.shot(ev.c0_s6, (ctx, t) => {
    P.bgCut(ctx, t, { scheme: 'night' });
    for (let i = 0; i < 40; i++) P.cEll(ctx, U.hash(i, 5) * W, U.hash(i, 6) * 560, 3 + U.hash(i, 7) * 4, 3 + U.hash(i, 7) * 4, 'rgba(255,248,220,' + (0.4 + 0.4 * Math.sin(t * 2 + i)) + ')', { depth: 0, rim: false, seed: i });
    P.cEll(ctx, 1600, 190, 80, 80, '#F6E7B8', { seed: 3, depth: 0.6 });
    const fx = lerp(-200, W + 200, (t - ev.c0_s6) / 4.2); Ch.stork(ctx, { x: fx, y: 420 + Math.sin(t * 2) * 20, s: 0.5, t, fly: 1, bundle: true });
    P.big(ctx, 'SO, WHY IS THE WORLD HAVING', 960, 640, { size: 78, a: P.fin(t, ev.c0_s6 + 0.1, 0.4) });
    P.slab(ctx, 'FEWER BABIES?', 960, 800, t, ev.c0_why - 0.05, { size: 110, color: C.acc });
  }, { in: { type: 'fade', dur: 0.5 } });

  // TITLE
  P.shot(ev.title0, (ctx, t) => {
    P.bgCut(ctx, t, { scheme: 'night' });
    const cols = [C.acc, C.teal, C.mus, C.pink2]; const pos = [[640, 360], [1230, 360], [640, 560], [1210, 560]];
    ev.titleWords.forEach((w, i) => P.slab(ctx, w.w, pos[i][0], pos[i][1], t, w.t, { size: 120, color: cols[i], rot: (i % 2 ? 0.03 : -0.03), seed: 60 + i }));
    P.big(ctx, 'Why is the world having fewer babies?', 960, 740, { size: 46, a: P.fin(t, ev.titleSub, 0.4), color: 'rgba(255,252,244,0.85)', weight: 700 });
    const bk = P.pop(t, ev.titleBrand, 0.5); if (bk > 0) { P.brandPlanet(ctx, 730, 880, 34 * bk, t, 1); P.big(ctx, 'WHYVERSE', 1000, 900, { size: 64, a: clamp(bk), fam: 'Inter' }); }
    const sk = (t - ev.titleStork) / 3; if (sk > 0) Ch.stork(ctx, { x: lerp(W + 200, 1500, P.oc(sk * 1.5)), y: 950 + Math.sin(t * 2) * 10, s: 0.45, t, fly: 1, bundle: true, dir: -1 });
  }, { in: { type: 'fade', dur: 0.3 } });
})();
