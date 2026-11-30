// Whyverse ep12 — PAPER CUTOUT look (PLAN NEW LOOKS 2026-11-15: "layered torn-paper shapes with soft shadows, slight parallax").
// Every shape is a piece of torn coloured paper: a jagged edge (fixed per shape, never re-jittered = no boil), a thin white
// fibre rim where the paper tore, and a soft two-step drop shadow that gets deeper for "higher" layers. Backgrounds are
// stacked torn strips that drift a few px at different speeds (parallax). A static paper-fibre texture is laid over every frame.
// FEEDBACK 4 Nov: nothing boils, no camera shake, pushes ≤ 3 %.
(function () {
  const G = globalThis.G, U = globalThis.U, S = globalThis.SCORE, P = globalThis.P;
  const { clamp, lerp, ease } = U; const C = P.C;
  Object.assign(C, {
    pap: '#F4EAD5', pap2: '#E8D9BC', kraft: '#D8B98A', kraft2: '#C9A473', wht: '#FFFCF4',
    ink: '#24304F', ink2: 'rgba(36,48,79,0.62)', ink3: 'rgba(36,48,79,0.18)', ink4: 'rgba(36,48,79,0.08)',
    acc: '#E8604C', acc2: '#C94A38', accW: 'rgba(232,96,76,0.16)', accW2: 'rgba(232,96,76,0.3)',
    teal: '#2F9C95', teal2: '#23807A', mus: '#EDB743', mus2: '#D89D2A', sky: '#A9D8E4', sky2: '#86C3D4',
    pink: '#F2A9B4', pink2: '#E0899A', grass: '#86B96A', grass2: '#6A9E52', navy: '#1F2A52', navy2: '#2C3A6B',
    plum: '#7C5A8E', grey: '#B8B2A6', grey2: '#9A9488', skin1: '#F3C9A0', skin2: '#D99E70', skin3: '#A86F48', skin4: '#7A4C30',
    hair1: '#3A2A22', hair2: '#6B4A2E', hair3: '#C9C2B6', red: '#D9463A', jpRed: '#D33A2C',
  });
  P.HAND = 'PatrickHand';
  P.shade = (h, k = 0.25) => P.mix(h, '#0A1030', k);
  P.fg = () => (P.dark ? C.wht : C.ink);
  P.fg2 = () => (P.dark ? 'rgba(255,252,244,0.72)' : C.ink2);

  // ---------- torn edges (memoised per key: the same shape always tears the same way) ----------
  const MEMO = new Map();
  const tearPts = (pts, seed = 1, amp = 3.2, step = 13, closed = true) => {
    const out = []; const n = pts.length; const lim = closed ? n : n - 1;
    for (let i = 0; i < lim; i++) {
      const a = pts[i], b = pts[(i + 1) % n]; const dx = b[0] - a[0], dy = b[1] - a[1]; const L = Math.hypot(dx, dy) || 1; const nx = -dy / L, ny = dx / L;
      const m = Math.max(1, Math.round(L / step));
      for (let j = 0; j < m; j++) { const u = j / m; const h = U.hash(i * 131 + j, seed); const h2 = U.hash(i * 17 + j, seed + 9);
        const off = (h - 0.5) * 2 * amp + (h2 > 0.88 ? amp * 1.4 : 0); out.push([a[0] + dx * u + nx * off, a[1] + dy * u + ny * off]); }
    }
    if (!closed) out.push(pts[n - 1]);
    return out;
  };
  P.torn = (key, mk, seed = 1, amp = 3.2, step = 13) => { let v = MEMO.get(key); if (!v) { v = tearPts(mk(), seed, amp, step); if (MEMO.size > 4000) MEMO.clear(); MEMO.set(key, v); } return v; };
  P.ellPts = (rx, ry, n = 40) => { const o = []; for (let i = 0; i < n; i++) { const a = (i / n) * 6.2832; o.push([Math.cos(a) * rx, Math.sin(a) * ry]); } return o; };
  P.boxPts = (w, h) => [[-w / 2, -h / 2], [w / 2, -h / 2], [w / 2, h / 2], [-w / 2, h / 2]];
  const pathOf = (pts) => (c) => { c.beginPath(); pts.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); c.closePath(); };

  // one piece of torn paper (pts in local coords, already torn); depth = how high it floats above the layer below
  P.paper = (ctx, pts, color, { x = 0, y = 0, s = 1, rot = 0, a = 1, depth = 1, rim = true, rimColor = null, grain = 0 } = {}) => {
    if (a <= 0.01 || s <= 0.001) return; const path = pathOf(pts);
    ctx.save(); ctx.translate(x, y); if (rot) ctx.rotate(rot); if (s !== 1) ctx.scale(s, s); ctx.globalAlpha *= a;
    if (depth > 0) { const d = depth / Math.max(0.3, s);
      ctx.save(); ctx.fillStyle = 'rgba(52,34,18,0.10)'; ctx.translate(5 * d, 9 * d); path(ctx); ctx.fill(); ctx.restore();
      ctx.save(); ctx.fillStyle = 'rgba(52,34,18,0.13)'; ctx.translate(2.2 * d, 4 * d); path(ctx); ctx.fill(); ctx.restore(); }
    if (rim) { ctx.strokeStyle = rimColor || C.wht; ctx.lineWidth = 5.5 / Math.max(0.3, s); ctx.lineJoin = 'round'; path(ctx); ctx.stroke(); }
    ctx.fillStyle = color; path(ctx); ctx.fill();
    if (grain > 0) { ctx.save(); path(ctx); ctx.clip(); ctx.globalAlpha *= grain; ctx.fillStyle = 'rgba(255,255,255,0.35)'; ctx.fillRect(-2000, -2000, 4000, 2000); ctx.restore(); }
    ctx.restore();
  };
  // shorthand: torn ellipse / box / polygon, keyed by size so they are reused
  P.cEll = (ctx, x, y, rx, ry, color, o = {}) => { const k = 'e' + Math.round(rx) + '_' + Math.round(ry) + '_' + (o.seed || 1); P.paper(ctx, P.torn(k, () => P.ellPts(rx, ry, Math.max(18, Math.round((rx + ry) / 6))), o.seed || 1, o.amp || Math.min(3.2, (rx + ry) / 30)), color, Object.assign({ x, y }, o)); };
  P.cBox = (ctx, x, y, w, h, color, o = {}) => { const k = 'b' + Math.round(w) + '_' + Math.round(h) + '_' + (o.seed || 1); P.paper(ctx, P.torn(k, () => P.boxPts(w, h), o.seed || 1, o.amp || Math.min(3.2, Math.min(w, h) / 10)), color, Object.assign({ x: x + w / 2, y: y + h / 2 }, o)); };
  P.cPoly = (ctx, key, pts, color, o = {}) => P.paper(ctx, P.torn(key, () => pts, o.seed || 1, o.amp || 3.2), color, o);
  // a strip of paper growing from the left (bars): w changes every frame, so tear a fixed long strip and clip it
  P.cBar = (ctx, x, y, w, h, color, o = {}) => { if (w <= 1) return; const full = o.full || 1600; const pts = P.torn('bar' + Math.round(h) + '_' + (o.seed || 1), () => [[0, 0], [full, 0], [full, h], [0, h]], o.seed || 1, 2.6);
    ctx.save(); ctx.beginPath(); ctx.rect(x - 20, y - 30, w + 20, h + 60); ctx.clip(); P.paper(ctx, pts, color, Object.assign({ x, y }, o, { seed: undefined })); ctx.restore();
    // torn right end
    const end = P.torn('barend' + Math.round(h) + '_' + (o.seed || 1), () => { const o2 = []; for (let i = 0; i <= 8; i++) o2.push([-8, (i / 8) * h]); o2.push([8, h], [8, 0]); return o2; }, (o.seed || 1) + 3, 4, 6);
    P.paper(ctx, end, color, { x: x + w, y, depth: o.depth == null ? 1 : o.depth, a: o.a == null ? 1 : o.a, rim: false }); };
  // a vertical bar growing up from a baseline
  P.cCol = (ctx, x, base, w, h, color, o = {}) => { if (h <= 1) return; const full = o.full || 1000; const pts = P.torn('col' + Math.round(w) + '_' + (o.seed || 1), () => [[0, -full], [w, -full], [w, 0], [0, 0]], o.seed || 1, 2.6);
    ctx.save(); ctx.beginPath(); ctx.rect(x - 30, base - h, w + 60, h + 40); ctx.clip(); P.paper(ctx, pts, color, Object.assign({ x, y: base }, o, { seed: undefined })); ctx.restore(); };

  // ---------- backgrounds: stacked torn strips with parallax ----------
  const SCHEMES = {
    warm: { base: C.pap, layers: [[C.pap2, 0.80], [C.kraft, 0.90]] },
    sky: { base: C.sky, layers: [[C.grass, 0.80], [C.grass2, 0.90]] },
    teal: { base: '#CFE7E2', layers: [[C.teal, 0.84], [C.teal2, 0.93]] },
    pink: { base: '#F8DCD8', layers: [[C.pink, 0.84], [C.pink2, 0.93]] },
    mus: { base: '#F6E3B4', layers: [[C.mus, 0.84], [C.mus2, 0.93]] },
    night: { base: C.navy, layers: [[C.navy2, 0.82], ['#16203F', 0.92]], dark: true },
    plain: { base: C.pap, layers: [] },
  };
  const strip = (key, y, seed) => P.torn(key, () => { const o = [[-300, 0]]; for (let i = 0; i <= 12; i++) o.push([-300 + i * 210, Math.sin(i * 1.7 + seed) * 18 + Math.sin(i * 0.6 + seed * 2) * 26]); o.push([2300, 0], [2300, 900], [-300, 900]); return o; }, seed, 5, 16);
  P.bgCut = (ctx, t, { scheme = 'warm', drift = 1, layers = true, base = null } = {}) => {
    const sc = SCHEMES[scheme] || SCHEMES.warm; P.dark = !!sc.dark;
    ctx.fillStyle = base || sc.base; ctx.fillRect(-600, -600, G.W + 1200, G.H + 1200);
    // faint confetti of paper scraps in the base layer (static positions, slow drift)
    ctx.save(); for (let i = 0; i < 14; i++) { const x = (U.hash(i, 41) * 2200 - 140 + t * 4 * drift * (0.5 + U.hash(i, 42))) % 2200 - 100, y = 60 + U.hash(i, 43) * 640;
      P.cEll(ctx, x, y, 14 + 22 * U.hash(i, 44), 10 + 14 * U.hash(i, 45), sc.dark ? 'rgba(255,255,255,0.05)' : 'rgba(255,255,255,0.32)', { depth: 0, rim: false, seed: i + 1, rot: U.hash(i, 46) * 3 }); }
    ctx.restore();
    if (layers) sc.layers.forEach(([col, fy], i) => { const ox = Math.sin(t * 0.13 * drift + i) * (8 + i * 8); P.paper(ctx, strip('strip' + scheme + i, 0, 3 + i * 5), col, { x: ox, y: G.H * fy, depth: 1 + i * 0.4 }); });
  };
  P.bgLine = (ctx, t, o = {}) => P.bgCut(ctx, t, o);
  P.bgInk = (ctx, t, o = {}) => P.bgCut(ctx, t, Object.assign({ scheme: 'night' }, o));

  // ---------- static paper-fibre texture over every frame ----------
  let TEX = null;
  const makeTex = () => { const c = document.createElement('canvas'); c.width = G.W; c.height = G.H; const x = c.getContext('2d');
    for (let i = 0; i < 2600; i++) { const px = U.hash(i, 71) * G.W, py = U.hash(i, 72) * G.H, L = 6 + U.hash(i, 73) * 26, a = U.hash(i, 74) * 6.28;
      x.strokeStyle = U.hash(i, 75) > 0.5 ? 'rgba(90,60,30,0.07)' : 'rgba(255,255,255,0.10)'; x.lineWidth = 0.8 + U.hash(i, 76) * 1.2; x.beginPath(); x.moveTo(px, py); x.quadraticCurveTo(px + Math.cos(a) * L * 0.5 + 3, py + Math.sin(a) * L * 0.5 - 3, px + Math.cos(a) * L, py + Math.sin(a) * L); x.stroke(); }
    for (let i = 0; i < 9000; i++) { x.fillStyle = U.hash(i, 81) > 0.5 ? 'rgba(80,50,20,0.05)' : 'rgba(255,255,255,0.06)'; const s = 1 + U.hash(i, 82) * 2; x.fillRect(U.hash(i, 83) * G.W, U.hash(i, 84) * G.H, s, s); }
    // soft warm vignette
    const g = x.createRadialGradient(G.W / 2, G.H / 2, G.H * 0.45, G.W / 2, G.H / 2, G.H * 1.05); g.addColorStop(0, 'rgba(60,40,20,0)'); g.addColorStop(1, 'rgba(60,40,20,0.16)'); x.fillStyle = g; x.fillRect(0, 0, G.W, G.H);
    return c; };
  P.paperPost = (ctx, a = 1) => { if (typeof document === 'undefined') return; if (!TEX) TEX = makeTex(); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const sx = ctx.canvas.width / G.W; if (sx !== 1) ctx.scale(sx, sx); ctx.globalAlpha = a; ctx.drawImage(TEX, 0, 0); ctx.restore(); };

  // ---------- words on paper ----------
  // a slab of torn paper with a word on it, slapped on (scale 1.5 → 1, tiny tilt)
  P.slab = (ctx, s, x, y, t, t0, { size = 96, color = C.acc, fg = C.wht, rot = -0.025, t1 = 1e9, fam = 'Inter', weight = 900, pad = 46, seed = 3 } = {}) => {
    if (t < t0) return; const a = clamp((t - t0) / 0.16), k = lerp(1.5, 1, ease.outCubic(a)) * P.fout(t, t1, 0.3); if (k <= 0.01) return;
    const w = P.measure(ctx, s, size, fam, weight) + pad * 2, h = size * 1.38;
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(k, k); ctx.globalAlpha *= clamp(a * 2);
    P.cBox(ctx, -w / 2, -h / 2, w, h, color, { seed, depth: 1.6 });
    G.text(ctx, s, 0, size * 0.36, { size, fam, weight: fam === 'Bungee' ? 400 : weight, color: fg, align: 'center', boil: 0 });
    ctx.restore();
  };
  // big plain words (no paper) with a cut-paper shadow
  P.big = (ctx, s, x, y, { size = 110, color = null, a = 1, align = 'center', fam = 'Inter', weight = 900, shadow = true } = {}) => {
    if (a <= 0.01) return; const col = color || P.fg();
    if (shadow) G.text(ctx, s, x + 5, y + 7, { size, fam, weight: fam === 'Bungee' ? 400 : weight, color: P.dark ? 'rgba(0,0,0,0.35)' : 'rgba(52,34,18,0.16)', align, boil: 0, alpha: a });
    G.text(ctx, s, x, y, { size, fam, weight: fam === 'Bungee' ? 400 : weight, color: col, align, boil: 0, alpha: a });
  };
  // a paper price-tag / label with a hole and string
  P.ptag = (ctx, s, x, y, t, t0, { t1 = 1e9, size = 44, color = C.wht, fg = C.ink, rot = -0.06, fam = 'Inter', seed = 5, sub = null } = {}) => {
    const k = P.pop(t, t0, 0.38) * P.fout(t, t1, 0.25); if (k <= 0.01) return; const w = Math.max(P.measure(ctx, s, size, fam, 900), sub ? P.measure(ctx, sub, size * 0.55, 'Inter', 700) : 0) + 110, h = size * (sub ? 2.2 : 1.6);
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot + Math.sin(t * 1.7 + seed) * 0.02); ctx.scale(k, k);
    P.cPoly(ctx, 'tag' + Math.round(w) + '_' + Math.round(h), [[-w / 2 + 34, -h / 2], [w / 2, -h / 2], [w / 2, h / 2], [-w / 2 + 34, h / 2], [-w / 2, 0]], color, { seed, depth: 1.3 });
    P.cEll(ctx, -w / 2 + 34, 0, 9, 9, C.pap2, { depth: 0, rim: false, seed: 2 });
    G.text(ctx, s, 22, sub ? -size * 0.12 : size * 0.36, { size, fam, weight: fam === 'Bungee' ? 400 : 900, color: fg, align: 'center', boil: 0 });
    if (sub) G.text(ctx, sub, 22, size * 0.72, { size: size * 0.55, fam: 'Inter', weight: 700, color: C.ink2, align: 'center', boil: 0 });
    ctx.restore();
  };
  // a counter on a torn paper card
  P.pcount = (ctx, { x, y, from = 0, to, t, t0, t1, size = 130, color = C.acc, prefix = '', suffix = '', decimals = 0, sub = '', subSize = 38, tEnd = 1e9, fmt, card = C.wht, seed = 7, fam = 'Bungee' }) => {
    const k = P.pop(t, t0 - 0.25, 0.4) * P.fout(t, tEnd, 0.3); if (k <= 0.01) return;
    const v = globalThis.Data.count(t, t0, t1, from, to, ease.outCubic); const f = fmt || ((n) => globalThis.Data.number(n, { decimals }));
    const str = prefix + f(v) + suffix, strF = prefix + f(to) + suffix; const land = t >= t1 ? Math.exp(-(t - t1) * 7) : 0;
    const w = Math.max(P.measure(ctx, strF, size, fam, 900), sub ? P.measure(ctx, sub, subSize, 'Inter', 800) : 0) + 100, h = size * 1.12 + (sub ? subSize * 1.7 : 0) + 20;
    ctx.save(); ctx.translate(x, y); const sc = k * (1 + 0.06 * land); ctx.scale(sc, sc); ctx.rotate(-0.015);
    if (card) P.cBox(ctx, -w / 2, -size * 0.95, w, h, card, { seed, depth: 1.4 });
    G.text(ctx, str, 0, size * 0.06, { size, fam, weight: fam === 'Bungee' ? 400 : 900, color, align: 'center', boil: 0 });
    if (sub) G.text(ctx, sub, 0, size * 0.12 + subSize * 1.3, { size: subSize, fam: 'Inter', weight: 800, color: C.ink2, align: 'center', boil: 0 });
    ctx.restore();
  };
  P.source = (ctx, s, t, t0, { t1 = 1e9 } = {}) => { const a = P.win(t, t0, t1, 0.4); if (a <= 0) return; const w = P.measure(ctx, 'Source: ' + s, 24, 'Inter', 700) + 34;
    ctx.save(); ctx.globalAlpha *= a; P.cBox(ctx, G.W - 56 - w, G.H - 74, w, 44, P.dark ? 'rgba(255,252,244,0.12)' : 'rgba(255,252,244,0.8)', { depth: 0, rim: false, seed: 9 });
    G.text(ctx, 'Source: ' + s, G.W - 73, G.H - 44, { size: 24, fam: 'Inter', weight: 700, color: P.fg2(), align: 'right', boil: 0 }); ctx.restore(); };

  // ---------- chapter card (paper) ----------
  P.chapterLine = (ctx, t, n, title, t0, t1) => {
    const a = P.win(t, t0, t1, 0.3); if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a;
    const k = P.pop(t, t0, 0.45); P.at(ctx, 400, 420, k, -0.06, () => { P.cEll(ctx, 0, 0, 150, 150, C.acc, { seed: 4 + n, depth: 2 }); P.big(ctx, String(n), 0, 64, { size: 190, color: C.wht, fam: 'Bungee' }); });
    P.write(ctx, 'CHAPTER ' + n, 610, 360, t, t0 + 0.2, { size: 42, align: 'left', color: C.acc, weight: 900 });
    const fs = Math.min(100, 100 * 1150 / P.measure(ctx, title, 100, 'Inter', 900)); const tw = P.measure(ctx, title, fs, 'Inter', 900);
    const sk = P.oc((t - t0 - 0.3) / 0.45); if (sk > 0) { ctx.save(); ctx.beginPath(); ctx.rect(560, 380, (tw + 120) * sk, 200); ctx.clip(); P.cBox(ctx, 580, 405, tw + 70, fs * 1.45, C.wht, { seed: 11 + n, depth: 1.6, rot: -0.01 }); ctx.restore(); }
    P.write(ctx, title, 615, 405 + fs * 1.05, t, t0 + 0.4, { size: fs, align: 'left', weight: 900, stag: 0.08, color: C.ink });
    ctx.restore();
  };

  // ---------- progress counter: 6 torn paper tabs, top-right ----------
  P.progress = (ctx, t, n, a = 1) => {
    if (a <= 0.01) return; const x0 = G.W - 66 - 5 * 44, y = 66; ctx.save(); ctx.globalAlpha *= a * 0.95;
    for (let i = 0; i < 6; i++) { const on = i < n, cur = i === n - 1; const r = cur ? 17 + Math.sin(t * 3) * 1.2 : 13;
      P.at(ctx, x0 + i * 44, y, r / 13, 0, () => P.cEll(ctx, 0, 0, 13, 13, on ? C.acc : 'rgba(255,252,244,0.85)', { seed: 20 + i, depth: on ? 0.8 : 0.3, amp: 1.6 })); }
    P.big(ctx, 'WHYVERSE · EP 12', x0 - 34, y + 9, { size: 24, color: P.dark ? 'rgba(255,252,244,0.7)' : C.ink2, align: 'right', weight: 800, shadow: false });
    ctx.restore();
  };

  // ---------- world map in torn paper (equirectangular crop) ----------
  // view = { lon0, lon1, lat0, lat1, x, y, w } ; hi = { name: color }; k = 0..1 reveal (countries pop in west→east)
  P.worldMap = (ctx, t, view, { hi = {}, k = 1, land = C.kraft, a = 1, depth = 0.8, lift = {}, card = null, clip = true } = {}) => {
    const GEO = globalThis.GEO; if (!GEO || a <= 0.01) return; const { lon0, lon1, lat0, lat1, x, y, w } = view; const h = w * (lat1 - lat0) / (lon1 - lon0) * 1.15;
    const px = (lo) => x + (lo - lon0) / (lon1 - lon0) * w, py = (la) => y + (lat1 - la) / (lat1 - lat0) * h;
    ctx.save(); ctx.globalAlpha *= a;
    if (card) P.cBox(ctx, x - 24, y - 24, w + 48, h + 48, card, { seed: 77, depth: 1.6 });
    if (clip) { ctx.beginPath(); ctx.rect(x - (card ? 10 : 30), y - (card ? 10 : 30), w + (card ? 20 : 60), h + (card ? 20 : 60)); ctx.clip(); }
    const names = Object.keys(GEO.world);
    for (const pass of [0, 1]) for (const name of names) {
      const isHi = !!hi[name]; if ((pass === 1) !== isHi || name === 'Antarctica' || name === 'Fr. S. Antarctic Lands') continue;
      const rings = GEO.world[name]; let cx = 0, cn = 0;
      for (const r of rings) for (let i = 0; i < r.length; i += 2) { cx += r[i]; cn++; } cx /= cn;
      if (cx < lon0 - 30 || cx > lon1 + 30) continue;
      const rk = clamp(k * 1.6 - (cx - lon0) / (lon1 - lon0) * 0.6); if (rk <= 0) continue;
      const lf = (lift[name] || 0) + (isHi ? 1 : 0);
      for (let ri = 0; ri < rings.length; ri++) { const r = rings[ri]; if (r.length < 8) continue;
        let wrap = false; { let lo = 0, hi2 = 0; for (let i = 0; i < r.length; i += 2) { if (r[i] < -150) lo = 1; if (r[i] > 150) hi2 = 1; } wrap = lo && hi2; }
        const pts = []; for (let i = 0; i < r.length; i += 2) pts.push([px(wrap && r[i] < 0 ? r[i] + 360 : r[i]), py(r[i + 1])]);
        let minx = 1e9, maxx = -1e9; for (const p of pts) { minx = Math.min(minx, p[0]); maxx = Math.max(maxx, p[0]); } if (maxx < -100 || minx > G.W + 100) continue;
        ctx.save(); ctx.globalAlpha *= rk; ctx.translate(0, -lf * 6);
        const path = (c) => { c.beginPath(); pts.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); c.closePath(); };
        ctx.fillStyle = 'rgba(52,34,18,' + (0.12 + lf * 0.06) + ')'; ctx.save(); ctx.translate(3 + lf * 4, 5 + lf * 6); path(ctx); ctx.fill(); ctx.restore();
        ctx.strokeStyle = C.wht; ctx.lineWidth = isHi ? 4 : 2.2; ctx.lineJoin = 'round'; path(ctx); ctx.stroke();
        ctx.fillStyle = hi[name] || land; path(ctx); ctx.fill(); ctx.restore(); }
    }
    ctx.restore();
    return { px, py };
  };

  // ---------- small helpers ----------
  P.arrowCut = (ctx, x0, y0, x1, y1, k, { color = C.acc, w = 26, a = 1, seed = 1 } = {}) => {
    if (k <= 0.01 || a <= 0.01) return; const L = Math.hypot(x1 - x0, y1 - y0) * clamp(k), ang = Math.atan2(y1 - y0, x1 - x0); if (L < 10) return; const hd = Math.min(L * 0.5, w * 2.2);
    ctx.save(); ctx.translate(x0, y0); ctx.rotate(ang); ctx.globalAlpha *= a;
    P.paper(ctx, [[0, -w / 2], [L - hd, -w / 2], [L - hd, -w * 1.2], [L, 0], [L - hd, w * 1.2], [L - hd, w / 2], [0, w / 2]], color, { depth: 1 }); ctx.restore(); };
  P.cross2 = (ctx, x, y, s, k, { color = C.acc } = {}) => { if (k <= 0) return; const a = clamp(k / 0.5), b = clamp((k - 0.5) / 0.5);
    P.at(ctx, x, y, s, 0.785, () => { if (a > 0) P.cBox(ctx, -110 * a, -16, 220 * a, 32, color, { seed: 31, depth: 1.2 }); if (b > 0) P.cBox(ctx, -16, -110 * b, 32, 220 * b, color, { seed: 32, depth: 1.4 }); }); };
  P.check = (ctx, x, y, s, k, { color = C.teal } = {}) => { if (k <= 0) return; P.at(ctx, x, y, s * P.pop(k, 0, 1), 0, () => P.cPoly(ctx, 'chk', [[-60, -4], [-30, -30], [-8, -6], [50, -64], [78, -36], [-8, 50]], color, { seed: 3, depth: 1.4 })); };
})();
