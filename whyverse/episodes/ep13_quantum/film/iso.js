// Whyverse ep13 — ISOMETRIC look. A night-time isometric toy world: every object is a block with three shaded faces
// (top light, left mid, right dark), a soft contact shadow, thin light edges; words sit on extruded blocks.
// Navy night grid + gold / coral / sky / teal / violet glow. Nothing boils; motion = pure functions of t.
(function () {
  const G = globalThis.G, U = globalThis.U, S = globalThis.SCORE, P = globalThis.P;
  const { clamp, lerp, ease } = U; const C = P.C;
  Object.assign(C, {
    night: '#0D1533', night2: '#141F4A', night3: '#1D2B63', grid: 'rgba(124,196,240,0.10)', ink: '#14204A', ink2: '#5C6894',
    acc: '#F0714F', gold: '#F2B84B', sky: '#7CC4F0', teal: '#2EC4B6', violet: '#8F7BEA', pink: '#F49AB0', mint: '#7BD3A8',
    wht: '#FFF8EC', cream: '#FFF6E4', steel: '#8A95B8', steel2: '#AEB7D3', red: '#E5484D', green: '#4FB477', dawn: '#F6E3C8',
  });
  P.HAND = 'PatrickHand';
  const SQ3 = Math.sqrt(3) / 2;

  // ---------- projection ----------
  // V = { ox, oy, u }: world (i, j, z) → screen. i runs down-right, j runs down-left, z is up.
  P.V = (ox, oy, u = 40) => ({ ox, oy, u });
  P.pj = (V, i, j, z = 0) => [V.ox + (i - j) * V.u * SQ3, V.oy + (i + j) * V.u * 0.5 - z * V.u];
  P.shade = (h, k) => (k >= 0 ? P.mix(h, '#FFFFFF', k) : P.mix(h, '#070C24', -k));
  const poly = (ctx, pts, fill, stroke, lw = 2) => { ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.closePath(); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.lineJoin = 'round'; ctx.stroke(); } };
  P.polyF = poly;

  // an isometric box: corner (i, j, z), size (w along i, d along j, h up). o.k grows the height, o.a alpha, o.top a top colour
  P.box = (ctx, V, i, j, z, w, d, h, color, o = {}) => {
    const { a = 1, k = 1, top = null, edge = true, shadow = 0.35, glow = 0, lid = null } = o; if (a <= 0.01 || k <= 0.001) return;
    const hh = h * k; const p = (ii, jj, zz) => P.pj(V, ii, jj, zz);
    ctx.save(); ctx.globalAlpha *= a;
    if (shadow > 0 && z <= 0.01) { ctx.save(); ctx.globalAlpha *= shadow; poly(ctx, [p(i + 0.25, j + 0.25, 0), p(i + w + 0.35, j + 0.25, 0), p(i + w + 0.35, j + d + 0.35, 0), p(i + 0.25, j + d + 0.35, 0)], '#050A1E'); ctx.restore(); }
    if (glow > 0) { const c = p(i + w / 2, j + d / 2, z + hh / 2); P.glow(ctx, c[0], c[1], V.u * (w + d + hh) * 0.9, top || color, glow); }
    const ed = edge ? 'rgba(255,255,255,0.22)' : null;
    poly(ctx, [p(i + w, j, z), p(i + w, j + d, z), p(i + w, j + d, z + hh), p(i + w, j, z + hh)], P.shade(color, -0.32), ed, 1.5);   // right (+i) face
    poly(ctx, [p(i, j + d, z), p(i + w, j + d, z), p(i + w, j + d, z + hh), p(i, j + d, z + hh)], P.shade(color, -0.1), ed, 1.5);    // left (+j) face
    poly(ctx, [p(i, j, z + hh), p(i + w, j, z + hh), p(i + w, j + d, z + hh), p(i, j + d, z + hh)], top || P.shade(color, 0.22), ed, 1.5); // top
    if (lid) lid(p, z + hh);
    ctx.restore();
  };
  // a column standing at screen point (x, y) (its base centre), w × w world units, h tall; returns the top-centre screen point
  P.col = (ctx, x, y, u, w, h, color, o = {}) => { const V = P.V(x, y, u); P.box(ctx, V, -w / 2, -w / 2, 0, w, w, h, color, o); return P.pj(V, 0, 0, h * clamp(o.k == null ? 1 : o.k)); };
  P.plinth = (ctx, x, y, u, w, d, color = '#1A2660') => { const W2 = w * u * 0.866 / 2, D = d * u * 0.25; P.polyF(ctx, [[x - W2 - D, y], [x - W2, y - D], [x + W2 + D, y - D], [x + W2, y]], P.shade(color, 0.08), 'rgba(255,255,255,0.12)', 1.5); P.rect(ctx, x - W2 - D, y, W2 * 2 + D, 22, 4, P.shade(color, -0.25)); };
  // a flat diamond tile on the floor
  P.tile = (ctx, V, i, j, w, d, color, a = 1, z = 0) => { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; poly(ctx, [P.pj(V, i, j, z), P.pj(V, i + w, j, z), P.pj(V, i + w, j + d, z), P.pj(V, i, j + d, z)], color, 'rgba(255,255,255,0.12)', 1.5); ctx.restore(); };
  // a slab of floor (platform) with thickness
  P.island = (ctx, V, i, j, w, d, color = C.night3, o = {}) => P.box(ctx, V, i, j, -0.6, w, d, 0.6, color, Object.assign({ shadow: 0, top: o.top || P.shade(color, 0.08) }, o));
  // a cylinder (coin stacks, towers): centre (i, j), radius r (world), height h
  P.cyl = (ctx, V, i, j, z, r, h, color, o = {}) => {
    const { a = 1, top = null, k = 1 } = o; if (a <= 0.01 || k <= 0.001) return; const [cx, cy] = P.pj(V, i, j, z); const rx = r * V.u * SQ3 * 1.414, ry = rx * 0.577; const hh = h * k * V.u;
    ctx.save(); ctx.globalAlpha *= a;
    const g = ctx.createLinearGradient(cx - rx, 0, cx + rx, 0); g.addColorStop(0, P.shade(color, -0.05)); g.addColorStop(0.55, P.shade(color, -0.2)); g.addColorStop(1, P.shade(color, -0.4));
    ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI); ctx.lineTo(cx - rx, cy - hh); ctx.ellipse(cx, cy - hh, rx, ry, 0, Math.PI, 0, true); ctx.closePath(); ctx.fill();
    ctx.fillStyle = top || P.shade(color, 0.2); ctx.beginPath(); ctx.ellipse(cx, cy - hh, rx, ry, 0, 0, 7); ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.25)'; ctx.lineWidth = 1.5; ctx.stroke();
    ctx.restore(); return [cx, cy - hh, rx, ry];
  };

  // ---------- backgrounds ----------
  const SCH = {
    night: ['#0B1230', '#16225A', 'rgba(124,196,240,0.09)'], dusk: ['#1A1440', '#3A2A6E', 'rgba(244,154,176,0.10)'], lab: ['#08202E', '#0F3A4E', 'rgba(46,196,182,0.11)'],
    deep: ['#060A1E', '#0F1640', 'rgba(143,123,234,0.10)'], day: ['#E8EEF8', '#F9F3E6', 'rgba(20,32,74,0.07)'], warm: ['#2A1630', '#5A2C3A', 'rgba(242,184,75,0.10)'],
  };
  P.bgIso = (ctx, t, { scheme = 'night', drift = 1, stars = true, grid = true } = {}) => {
    const [a, b, gc] = SCH[scheme] || SCH.night; P.dark = scheme !== 'day';
    const g = ctx.createLinearGradient(0, 0, 0, G.H); g.addColorStop(0, a); g.addColorStop(1, b); ctx.fillStyle = g; ctx.fillRect(-400, -400, G.W + 800, G.H + 800);
    if (stars && P.dark) { ctx.save(); for (let i = 0; i < 70; i++) { const x = U.hash(i, 11) * G.W, y = U.hash(i, 12) * G.H * 0.8; const tw = 0.35 + 0.35 * Math.sin(t * (0.6 + U.hash(i, 13)) + i);
      ctx.globalAlpha = tw * 0.55; ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.arc(x, y, 1 + U.hash(i, 14) * 1.6, 0, 7); ctx.fill(); } ctx.restore(); }
    if (grid) { // a slowly drifting isometric diamond grid
      ctx.save(); ctx.strokeStyle = gc; ctx.lineWidth = 1.5; const s = 74, off = (t * 5 * drift) % s, tn = 0.57735;
      ctx.beginPath();
      for (let c = -G.W * tn - s; c < G.H + s; c += s) { const cc = c + off; ctx.moveTo(-10, cc - 10 * tn); ctx.lineTo(G.W + 10, cc + (G.W + 10) * tn); }
      for (let c = 0; c < G.H + G.W * tn + s; c += s) { const cc = c - off; ctx.moveTo(-10, cc + 10 * tn); ctx.lineTo(G.W + 10, cc - (G.W + 10) * tn); }
      ctx.stroke(); ctx.restore(); }
    // soft horizon glow
    const gg = ctx.createRadialGradient(G.W / 2, G.H * 0.62, 50, G.W / 2, G.H * 0.62, G.W * 0.65); gg.addColorStop(0, P.dark ? 'rgba(124,196,240,0.10)' : 'rgba(255,255,255,0.4)'); gg.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = gg; ctx.fillRect(0, 0, G.W, G.H);
  };
  P.fg = () => (P.dark ? C.wht : C.ink);
  P.fg2 = () => (P.dark ? 'rgba(255,248,236,0.72)' : C.ink2);
  P.isoPost = (ctx) => { const g = ctx.createRadialGradient(G.W / 2, G.H / 2, G.H * 0.45, G.W / 2, G.H / 2, G.W * 0.75); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(3,6,20,0.35)'); ctx.fillStyle = g; ctx.fillRect(0, 0, G.W, G.H); };

  // ---------- words on blocks ----------
  // an extruded word block: a face with a darker depth below/right, slams in (scale 1.4 → 1)
  P.blockRect = (ctx, x, y, w, h, color, dep = 14, r = 12) => {
    P.rect(ctx, x + dep * 0.55, y + dep, w, h, r, P.shade(color, -0.4)); P.rect(ctx, x, y, w, h, r, color); ctx.save(); ctx.globalAlpha *= 0.25; P.rect(ctx, x + 6, y + 6, w - 12, Math.min(10, h * 0.15), 5, '#FFFFFF'); ctx.restore(); };
  P.slab = (ctx, s, x, y, t, t0, { size = 96, color = C.acc, fg = C.wht, rot = 0, t1 = 1e9, fam = 'Inter', weight = 800, pad = 44, dep = null } = {}) => {
    if (t < t0) return; const a = clamp((t - t0) / 0.16), k = lerp(1.4, 1, ease.outCubic(a)) * P.fout(t, t1, 0.3); if (k <= 0.01) return;
    const w = P.measure(ctx, s, size, fam, weight) + pad * 2, h = size * 1.36; const dp = dep == null ? Math.max(8, size * 0.16) : dep;
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(k, k); ctx.globalAlpha *= clamp(a * 2);
    P.blockRect(ctx, -w / 2, -h / 2, w, h, color, dp, 14);
    G.text(ctx, s, 0, size * 0.36, { size, fam, weight: fam === 'Bungee' ? 400 : weight, color: fg, align: 'center', boil: 0 });
    ctx.restore();
    P.burst(ctx, x, y, t, t0, { r: w * 0.55, seed: s.length, n: 10, colors: [color, C.gold, C.sky] });
  };
  P.big = (ctx, s, x, y, { size = 110, color = null, a = 1, align = 'center', fam = 'Inter', weight = 800, shadow = true } = {}) => {
    if (a <= 0.01) return; const col = color || P.fg(); const wt = fam === 'Bungee' ? 400 : weight;
    if (shadow) G.text(ctx, s, x + size * 0.04, y + size * 0.06, { size, fam, weight: wt, color: P.dark ? 'rgba(3,6,20,0.55)' : 'rgba(20,32,74,0.18)', align, boil: 0, alpha: a });
    G.text(ctx, s, x, y, { size, fam, weight: wt, color: col, align, boil: 0, alpha: a });
  };
  P.T = (ctx, s, x, y, o = {}) => G.text(ctx, String(s), x, y, Object.assign({ size: 36, fam: 'Inter', weight: 800, color: P.fg(), align: 'center', boil: 0 }, o, { alpha: o.alpha == null ? 1 : o.alpha }));
  // a small label chip on a stem (points at something below)
  P.chip = (ctx, s, x, y, t, t0, { t1 = 1e9, size = 32, color = C.wht, fg = C.ink, stem = 0, sub = null, fam = 'Inter' } = {}) => {
    const k = P.pop(t, t0, 0.35) * P.fout(t, t1, 0.25); if (k <= 0.01) return;
    const w = Math.max(P.measure(ctx, s, size, fam, 800), sub ? P.measure(ctx, sub, size * 0.6, 'Inter', 700) : 0) + 44, h = size * (sub ? 2.1 : 1.5);
    ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.globalAlpha *= clamp(k * 1.5);
    if (stem) { ctx.strokeStyle = color; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(0, h / 2); ctx.lineTo(0, h / 2 + stem); ctx.stroke(); P.circ(ctx, 0, h / 2 + stem, 6, color); }
    P.blockRect(ctx, -w / 2, -h / 2, w, h, color, 8, 10);
    G.text(ctx, s, 0, sub ? -size * 0.1 : size * 0.36, { size, fam, weight: fam === 'Bungee' ? 400 : 800, color: fg, align: 'center', boil: 0 });
    if (sub) G.text(ctx, sub, 0, size * 0.72, { size: size * 0.6, fam: 'Inter', weight: 700, color: P.shade(fg, 0.3), align: 'center', boil: 0 });
    ctx.restore();
  };
  // counter on a block
  P.count = (ctx, { x, y, from = 0, to, t, t0, t1, size = 130, color = C.gold, prefix = '', suffix = '', decimals = 0, sub = '', subSize = 34, tEnd = 1e9, fmt, card = C.night2, fg = null }) => {
    const k = P.pop(t, t0 - 0.25, 0.4) * P.fout(t, tEnd, 0.3); if (k <= 0.01) return;
    const v = globalThis.Data.count(t, t0, t1, from, to, ease.outCubic); const f = fmt || ((n) => globalThis.Data.number(n, { decimals }));
    const str = prefix + f(v) + suffix, strF = prefix + f(to) + suffix; const land = t >= t1 ? Math.exp(-(t - t1) * 7) : 0;
    const w = Math.max(P.measure(ctx, strF, size, 'Bungee'), sub ? P.measure(ctx, sub, subSize, 'Inter', 800) : 0) + 90, h = size * 1.12 + (sub ? subSize * 1.6 : 0) + 16;
    ctx.save(); ctx.translate(x, y); const sc = k * (1 + 0.05 * land); ctx.scale(sc, sc); ctx.globalAlpha *= clamp(k * 1.4);
    if (card) { P.blockRect(ctx, -w / 2, -size * 0.95, w, h, card, 14, 16); P.rect(ctx, -w / 2, -size * 0.95, w, 10, 5, color); }
    G.text(ctx, str, 0, size * 0.06, { size, fam: 'Bungee', weight: 400, color: fg || color, align: 'center', boil: 0 });
    if (sub) G.text(ctx, sub, 0, size * 0.12 + subSize * 1.3, { size: subSize, fam: 'Inter', weight: 800, color: 'rgba(255,248,236,0.75)', align: 'center', boil: 0 });
    ctx.restore();
  };
  P.source = (ctx, s, t, t0, { t1 = 1e9 } = {}) => { const a = P.win(t, t0, t1, 0.4); if (a <= 0) return; const w = P.measure(ctx, 'Source: ' + s, 24, 'Inter', 700) + 34;
    ctx.save(); ctx.globalAlpha *= a; P.rect(ctx, G.W - 56 - w, G.H - 74, w, 44, 10, P.dark ? 'rgba(5,10,30,0.55)' : 'rgba(255,252,244,0.85)');
    G.text(ctx, 'Source: ' + s, G.W - 73, G.H - 44, { size: 24, fam: 'Inter', weight: 700, color: P.fg2(), align: 'right', boil: 0 }); ctx.restore(); };
  P.note = (ctx, s, x, y, a = 1, o = {}) => { if (a <= 0.01) return; G.text(ctx, s, x, y, Object.assign({ size: 26, fam: 'Inter', weight: 700, color: P.fg2(), align: 'center', boil: 0, alpha: a }, o)); };
  P.cross = (ctx, x, y, s, k, { color = C.red } = {}) => { if (k <= 0) return; const a = clamp(k / 0.5), b = clamp((k - 0.5) / 0.5);
    P.at(ctx, x, y, s, 0.785, () => { if (a > 0) P.blockRect(ctx, -110 * a, -16, 220 * a, 32, color, 8, 8); if (b > 0) P.blockRect(ctx, -16, -110 * b, 32, 220 * b, color, 8, 8); }); };
  P.check = (ctx, x, y, s, k, { color = C.teal } = {}) => { if (k <= 0) return; P.at(ctx, x, y, s * P.pop(k, 0, 1), 0, () => { ctx.save(); ctx.translate(5, 8); poly(ctx, [[-60, -4], [-30, -30], [-8, -6], [50, -64], [78, -36], [-8, 50]], P.shade(color, -0.4)); ctx.restore(); poly(ctx, [[-60, -4], [-30, -30], [-8, -6], [50, -64], [78, -36], [-8, 50]], color); }); };

  // ---------- chapter card + hook line ----------
  P.chapterLine = (ctx, t, n, title, t0, t1) => {
    const a = P.win(t, t0, t1, 0.3); if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a;
    // a stack of n+1 iso cubes rising = the chapter number
    const V = P.V(380, 520, 46);
    const k = P.pop(t, t0, 0.5); P.at(ctx, 0, (1 - clamp(k)) * 60, 1, 0, () => { P.box(ctx, V, -1.5, -1.5, 0, 3, 3, 3 * clamp(k), C.acc, { glow: 0.5, top: P.shade(C.acc, 0.25) }); });
    const [nx, ny] = P.pj(V, 0, 0, 3 * clamp(k)); P.big(ctx, String(n), nx, ny + 52, { size: 150, fam: 'Bungee', color: C.wht, a: P.fin(t, t0 + 0.25, 0.2) });
    P.write(ctx, 'CHAPTER ' + n, 640, 380, t, t0 + 0.2, { size: 42, align: 'left', color: C.gold, weight: 800 });
    const fs = Math.min(100, 100 * 1150 / P.measure(ctx, title, 100, 'Inter', 800)); const tw = P.measure(ctx, title, fs, 'Inter', 800);
    const sk = P.oc((t - t0 - 0.3) / 0.45); if (sk > 0) { ctx.save(); ctx.beginPath(); ctx.rect(600, 390, (tw + 140) * sk, 220); ctx.clip(); P.blockRect(ctx, 610, 415, tw + 70, fs * 1.45, C.wht, 16, 14); ctx.restore(); }
    P.write(ctx, title, 645, 415 + fs * 1.05, t, t0 + 0.4, { size: fs, align: 'left', weight: 800, stag: 0.08, color: C.ink });
    ctx.restore();
  };
  P.hookLine = (ctx, h, t, t1) => {
    const a = clamp((t - (h.t - 0.3)) / 0.35), b = 1 - clamp((t - (t1 - 0.4)) / 0.35); const k = Math.min(ease.outCubic(a), b); if (k <= 0.01) return;
    const size = 58, maxW = 1380, sp = P.measure(ctx, ' ', size, 'Inter', 700); const lines = [[]]; let x = 0;
    for (const w of h.words) { const ww = P.measure(ctx, w.w, size, 'Inter', 700); if (x + ww > maxW && x > 0) { lines.push([]); x = 0; } lines[lines.length - 1].push({ ...w, x, ww }); x += ww + sp; }
    const lh = size * 1.32, Hh = lines.length * lh + 64, y0 = 720, bx = G.W / 2 - maxW / 2 - 60, bw = maxW + 120;
    ctx.save(); ctx.globalAlpha *= k; ctx.translate(0, (1 - k) * 30);
    P.blockRect(ctx, bx, y0 - 32, bw, Hh, C.night2, 16, 18); P.rect(ctx, bx, y0 - 32, 14, Hh, 7, C.gold);
    lines.forEach((ln, li) => { const lw = ln.length ? ln[ln.length - 1].x + ln[ln.length - 1].ww : 0; const ox = G.W / 2 - lw / 2;
      for (const w of ln) { const q = clamp((t - w.t) / 0.14); G.text(ctx, w.w, ox + w.x, y0 + 44 + li * lh, { size, fam: 'Inter', weight: 700, color: C.wht, alpha: 0.25 + 0.75 * q, boil: 0 }); } });
    ctx.restore();
  };
  P.cardShot = (c, n, title, bg, o = {}) => P.shot(S.CH[c].t0, (ctx, t, s) => {
    P.bgIso(ctx, t, { scheme: 'deep' }); if (bg) bg(ctx, t, s);
    const h = S.ev[c + '_hook'], up = h ? ease.inOutCubic(clamp((t - (h.t - 0.45)) / 0.5)) : 0;
    ctx.save(); ctx.translate(0, -150 * up); P.chapterLine(ctx, t, n, title, S.CH[c].t0 + 0.1, S.ev[c + '_cardOut']); ctx.restore();
    if (h) P.hookLine(ctx, h, t, S.ev[c + '_cardOut']);
  }, Object.assign({ in: { type: 'wipe', dir: 'left', dur: 0.6, color: C.acc } }, o));

  // ---------- progress counter: 6 little iso cubes top-right (lit = chapter done) ----------
  P.progress = (ctx, t, n, a = 1) => {
    if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a * 0.95;
    for (let i = 0; i < 6; i++) { const on = i < n, cur = i === n - 1; const hz = on ? 1.6 + (cur ? 0.35 * Math.sin(t * 3) + 0.35 : 0) : 0.6; const V = P.V(G.W - 290 + i * 40, 78, 13);
      P.box(ctx, V, -0.7, -0.7, 0, 1.4, 1.4, hz, on ? C.gold : C.night3, { shadow: 0, glow: cur ? 0.25 : 0 }); }
    P.big(ctx, 'WHYVERSE · EP 13', G.W - 318, 72, { size: 24, color: 'rgba(255,248,236,0.7)', align: 'right', weight: 800, shadow: false });
    ctx.restore();
  };
  // Whyverse ringed planet (brand)
  P.brandPlanet = (ctx, x, y, r, t, a = 1) => { if (r < 1 || a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; const ring = (a0, a1) => { ctx.beginPath(); ctx.ellipse(x, y, r * 1.8, r * 0.45, -0.3, a0, a1); ctx.strokeStyle = C.gold; ctx.lineWidth = r * 0.14; ctx.stroke(); };
    ring(Math.PI, Math.PI * 2); const g = ctx.createRadialGradient(x - r * 0.3, y - r * 0.3, r * 0.1, x, y, r); g.addColorStop(0, '#8FB4FF'); g.addColorStop(1, '#3E63C8'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); ring(0, Math.PI); ctx.restore(); };
})();
