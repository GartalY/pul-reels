// Whyverse ep18 — AZULEJO look: hand-painted Mediterranean ceramic tiles. Base library: pure functions of args + t.
// White tin glaze with cobalt brushwork (five washes of blue), maiolica yellow, orange, copper green and a coral accent;
// a fixed wall of 16 x 9 tiles (grout, glaze shine, tiny tone differences) lies over every picture; ornamental border tiles;
// scenes change by flipping the wall tile by tile (P.flip). Type: Yeseva One (display) + Cabin 600/700 (body), both OFL.
// Nothing boils, no camera shake (FEEDBACK 2026-11-04).
(function () {
  const G = globalThis.G, U = globalThis.U, Data = globalThis.Data, S = globalThis.SCORE;
  const { clamp, lerp, ease } = U;
  const P = {};
  const C = P.C = {
    white: '#FBF9F0', cream: '#F3F0E2', cream2: '#D9E3EE', cream3: '#B9CBE2', paper: '#F3F0E2',
    ink: '#122B66', ink2: '#2C4A86', black: '#0E1F4D', black2: '#17357A', black3: '#24489A',
    c1: '#14337C', c2: '#2A57AE', c3: '#6B94CF', c4: '#A9C5E6', c5: '#D6E3F1',
    gold: '#F0B429', gold2: '#F8CF63', gold3: '#C6861A', ox: '#C4552D', ox2: '#DE6A3A', ox3: '#8C3A20',
    sea: '#2A57AE', sea2: '#1D4390', sea3: '#A9C5E6', olive: '#5E8F57', olive2: '#3E6B45', grey: '#8FA3C0', pink: '#EFB79B',
    clay: '#DE6A3A', clay2: '#EE9A6E', clay3: '#B4532C', clay4: '#7A3318', skin: '#F2D3B4', skin2: '#D9A67F', skin3: '#9C6A48', sand: '#F6DFA4', sand2: '#E6C271',
  };
  P.FT = { head: 'Yeseva One', body: 'Cabin' };
  const pop = P.pop = (t, t0, d = 0.32, s = 1.7) => (t < t0 ? 0 : ease.outBack(clamp((t - t0) / d), s));
  const fin = P.fin = (t, t0, d = 0.3) => clamp((t - t0) / d);
  const fout = P.fout = (t, t1, d = 0.3) => 1 - clamp((t - (t1 - d)) / d);
  P.win = (t, t0, t1, d = 0.3) => Math.min(fin(t, t0, d), fout(t, t1, d));
  P.at = (ctx, x, y, s, rot, fn) => { ctx.save(); ctx.translate(x, y); if (rot) ctx.rotate(rot); if (s !== 1) ctx.scale(s, s); fn(); ctx.restore(); };
  P.eio = (x) => ease.inOutCubic(clamp(x));
  P.oc = (x) => ease.outCubic(clamp(x));
  const hex = (h) => { const m = /^#?([0-9a-f]{6})$/i.exec(h || ''); if (!m) return null; const n = parseInt(m[1], 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
  P.mix = (a, b, k) => { const pa = hex(a), pb = hex(b); if (!pa || !pb) return a; const f = (i) => Math.round(pa[i] + (pb[i] - pa[i]) * clamp(k)); return '#' + [0, 1, 2].map((i) => f(i).toString(16).padStart(2, '0')).join(''); };
  P.rgba = (h, a) => { const p = hex(h); return p ? `rgba(${p[0]},${p[1]},${p[2]},${a})` : h; };
  P.isDark = (h) => (hex(h) || [255, 255, 255]).reduce((p, q) => p + q, 0) < 330;
  const H = P.H = (i, s) => U.hash(i, s);

  // ---------- paths ----------
  P.path = (pts, closed = true) => (c) => { c.beginPath(); pts.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); if (closed) c.closePath(); };
  P.rrect = (x, y, w, h, r = 18) => (c) => { c.beginPath(); c.roundRect ? c.roundRect(x, y, w, h, r) : c.rect(x, y, w, h); };
  P.ell = (x, y, rx, ry, rot = 0) => (c) => { c.beginPath(); c.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), rot, 0, 6.2832); };
  P.circle = (x, y, r) => (c) => { c.beginPath(); c.arc(x, y, Math.max(0.1, r), 0, 6.2832); };
  // kidney / blob: a closed smooth curve through n points around (x,y) with radii from a seed
  P.blob = (x, y, rx, ry, seed = 1, n = 7, wob = 0.22) => (c) => { const pts = []; for (let i = 0; i < n; i++) { const a = (i / n) * 6.2832; const r = 1 + wob * (H(i, seed) - 0.5) * 2; pts.push([x + Math.cos(a) * rx * r, y + Math.sin(a) * ry * r]); }
    c.beginPath(); for (let i = 0; i <= n; i++) { const p0 = pts[i % n], p1 = pts[(i + 1) % n]; const mx = (p0[0] + p1[0]) / 2, my = (p0[1] + p1[1]) / 2; if (i === 0) c.moveTo(mx, my); else c.quadraticCurveTo(p0[0], p0[1], mx, my); } c.closePath(); };

  // ---------- dry-brush speckle texture (cached; static, never re-jittered) ----------
  let speck = null;
  const speckle = (ctx) => { if (!speck) { const cv = document.createElement('canvas'); cv.width = 256; cv.height = 256; const c = cv.getContext('2d');
      for (let i = 0; i < 900; i++) { const x = H(i, 31) * 256, y = H(i, 32) * 256, r = 0.6 + H(i, 33) * 1.6; c.fillStyle = i % 3 ? 'rgba(0,0,0,0.5)' : 'rgba(255,255,255,0.6)'; c.beginPath(); c.arc(x, y, r, 0, 6.283); c.fill(); }
      for (let i = 0; i < 40; i++) { const x = H(i, 41) * 256, y = H(i, 42) * 256; c.strokeStyle = 'rgba(0,0,0,0.35)'; c.lineWidth = 0.8; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 6 + H(i, 43) * 14, y + (H(i, 44) - 0.5) * 3); c.stroke(); }
      speck = ctx.createPattern(cv, 'repeat'); }
    return speck; };

  // ---------- the core MCM shape: off-register colour + ink line ----------
  // path: fn(c) that builds the path in local coords. fill colour printed offset by off=[dx,dy]; ink outline in place.
  P.shape = (ctx, path, fill, { line = C.ink, lw = 4, off = [0, 0], a = 1, tex = 0.08, shadow = 0 } = {}) => {
    if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a;
    if (shadow) { ctx.save(); ctx.translate(8, 12); ctx.fillStyle = 'rgba(40,14,4,' + shadow + ')'; path(ctx); ctx.fill(); ctx.restore(); }
    if (fill) { ctx.save(); ctx.translate(off[0], off[1]); ctx.fillStyle = fill; path(ctx); ctx.fill(); if (tex) { ctx.globalAlpha *= tex; ctx.fillStyle = speckle(ctx); ctx.fill(); } ctx.restore(); }
    if (line && lw > 0) { ctx.strokeStyle = line; ctx.lineWidth = lw; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; path(ctx); ctx.stroke(); }
    ctx.restore(); };
  P.fill = (ctx, path, color, a = 1) => { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = color; path(ctx); ctx.fill(); ctx.restore(); };
  P.stroke = (ctx, path, color, lw = 4, a = 1, dash = null) => { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = color; ctx.lineWidth = lw; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; if (dash) ctx.setLineDash(dash); path(ctx); ctx.stroke(); ctx.restore(); };
  P.circ = (ctx, x, y, r, color, a = 1) => { if (r <= 0) return; P.fill(ctx, P.circle(x, y, r), color, a); };
  P.ringL = (ctx, x, y, r, color, lw = 4, a = 1) => { if (r <= 0) return; P.stroke(ctx, P.circle(x, y, r), color, lw, a); };
  P.line = (ctx, x0, y0, x1, y1, color = C.ink, lw = 4, a = 1, k = 1, dash = null) => { if (k <= 0.001) return; P.stroke(ctx, (c) => { c.beginPath(); c.moveTo(x0, y0); c.lineTo(lerp(x0, x1, k), lerp(y0, y1, k)); }, color, lw, a, dash); };
  P.trace = (ctx, pts, k, color, lw = 4, a = 1, dash = null) => {
    if (k <= 0.001 || a <= 0) return; let L = 0; const seg = []; for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(d); L += d; }
    let rem = L * clamp(k); P.stroke(ctx, (c) => { c.beginPath(); c.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length && rem > 0; i++) { const d = seg[i - 1]; const f = Math.min(1, rem / d); c.lineTo(lerp(pts[i - 1][0], pts[i][0], f), lerp(pts[i - 1][1], pts[i][1], f)); rem -= d; } }, color, lw, a, dash);
  };
  P.arrow = (ctx, ax, ay, bx, by, { color = C.ox2, lw = 8, head = 26, k = 1, a = 1 } = {}) => {
    if (k <= 0.001 || a <= 0) return; const ex = lerp(ax, bx, k), ey = lerp(ay, by, k), ang = Math.atan2(by - ay, bx - ax);
    P.line(ctx, ax, ay, ex - Math.cos(ang) * head * 0.5, ey - Math.sin(ang) * head * 0.5, color, lw, a);
    P.fill(ctx, P.path([[ex, ey], [ex - Math.cos(ang - 0.45) * head, ey - Math.sin(ang - 0.45) * head], [ex - Math.cos(ang + 0.45) * head, ey - Math.sin(ang + 0.45) * head]]), color, a);
  };
  P.ring = (ctx, x, y, t, t0, { r = 110, color = C.gold2, dur = 0.7, lw = 6 } = {}) => {
    const a = (t - t0) / dur; if (a < 0 || a > 1) return; ctx.save(); ctx.globalAlpha *= (1 - a) * 0.9; ctx.strokeStyle = color; ctx.lineWidth = lw * (1 - a) + 1.5; ctx.beginPath(); ctx.arc(x, y, r * ease.outCubic(a), 0, 7); ctx.stroke(); ctx.restore();
  };

  // ---------- atomic-age ornaments ----------
  // the classic 1950s "atomic star": long thin 4 spikes + 4 short ones + a dot
  // rosette: dot + petals (the filling ornament of vase painting)
  P.atom = (ctx, x, y, s, color = C.gold, a = 1, rot = 0, n = 8) => { if (s <= 0.5 || a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(rot); ctx.fillStyle = color;
    for (let i = 0; i < n; i++) { ctx.save(); ctx.rotate((i / n) * 6.2832); ctx.beginPath(); ctx.ellipse(s * 0.66, 0, s * 0.36, s * 0.17, 0, 0, 6.283); ctx.fill(); ctx.restore(); }
    ctx.beginPath(); ctx.arc(0, 0, s * 0.2, 0, 6.283); ctx.fill(); ctx.restore(); };
  // Greek-key (meander) band: pts of one unit, stroked across the width; off scrolls it
  P.meander = (ctx, x, y, w, h, color = C.cream, a = 1, off = 0, lw) => { if (a <= 0.01) return; ctx.save(); ctx.beginPath(); ctx.rect(x, y - 2, w, h + 4); ctx.clip(); ctx.globalAlpha *= a; ctx.strokeStyle = color; ctx.lineWidth = lw || h * 0.13; ctx.lineJoin = 'miter'; ctx.lineCap = 'butt';
    const u = h * 1.28; const n = Math.ceil(w / u) + 2; const o = ((off % u) + u) % u - u; ctx.beginPath();
    for (let i = 0; i < n; i++) { const X = x + o + i * u; const q = (px, py) => [X + px * u, y + h * 0.1 + py * h * 0.8];
      const P0 = [[0, 1], [0, 0], [0.8, 0], [0.8, 0.72], [0.36, 0.72], [0.36, 0.4], [0.56, 0.4]].map((p) => q(...p)); P0.forEach((p, j) => (j ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])));
      const p1 = q(0, 1), p2 = q(1, 1); ctx.moveTo(p1[0], p1[1]); ctx.lineTo(p2[0], p2[1]); }
    ctx.stroke(); ctx.restore(); };
  // tongue / ray band (the foot of a vase)
  P.rays = (ctx, x, y, w, h, color = C.ink, a = 1, step = 46) => { ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = color; for (let xx = x; xx < x + w; xx += step) { ctx.beginPath(); ctx.moveTo(xx, y + h); ctx.lineTo(xx + step / 2, y); ctx.lineTo(xx + step, y + h); ctx.closePath(); ctx.fill(); } ctx.restore(); };
  // starburst (sunburst of triangles) behind numbers
  P.burst = (ctx, x, y, r0, r1, { n = 16, col = C.gold, a = 1, rot = 0, line = C.ink, lw = 4, k = 1 } = {}) => { if (k <= 0.01 || a <= 0.01) return; const pts = [];
    for (let i = 0; i < n * 2; i++) { const an = rot + (i / (n * 2)) * 6.2832; const r = (i % 2 ? r0 : r1) * k; pts.push([x + Math.cos(an) * r, y + Math.sin(an) * r]); }
    P.shape(ctx, P.path(pts), col, { line, lw, a, off: [5, 4] }); };
  P.boomerang = (ctx, x, y, s, rot, col, a = 1) => { P.at(ctx, x, y, s, rot, () => { P.shape(ctx, (c) => { c.beginPath(); c.moveTo(-60, 10); c.quadraticCurveTo(0, -50, 60, 10); c.quadraticCurveTo(66, 22, 52, 22); c.quadraticCurveTo(0, -18, -52, 22); c.quadraticCurveTo(-66, 22, -60, 10); c.closePath(); }, col, { a, lw: 0, line: null }); }); };
  // sparkle burst on a hit
  P.sparkle = (ctx, x, y, t, t0, { n = 10, r = 130, colors = [C.gold2, C.ox2, C.sea2], seed = 1 } = {}) => {
    const a = t - t0; if (a < 0 || a > 0.7) return; const k = a / 0.7;
    for (let i = 0; i < n; i++) { const ang = (i / n) * 6.283 + H(i, seed) * 0.4, d = r * ease.outCubic(k) * (0.55 + 0.6 * H(i, seed + 1));
      P.atom(ctx, x + Math.cos(ang) * d, y + Math.sin(ang) * d, (10 + 14 * H(i, seed + 2)) * (1 - k * 0.6), colors[i % colors.length], 1 - k, k * 2); }
    P.ring(ctx, x, y, t, t0, { r: r * 0.9, color: C.gold2, dur: 0.6, lw: 4 });
  };
  P.glow = (ctx, x, y, r, color = C.gold2, a = 1) => { if (a <= 0.005 || r <= 1) return; const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, P.rgba(color, 0.5 * a)); g.addColorStop(0.5, P.rgba(color, 0.15 * a)); g.addColorStop(1, P.rgba(color, 0)); ctx.save(); ctx.fillStyle = g; ctx.fillRect(x - r, y - r, r * 2, r * 2); ctx.restore(); };
  P.dots = (ctx, x, y, w, h, { col = C.ink, a = 0.12, step = 34, r = 3 } = {}) => { ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = col; for (let yy = y; yy < y + h; yy += step) for (let xx = x + ((yy / step) % 2 ? step / 2 : 0); xx < x + w; xx += step) { ctx.beginPath(); ctx.arc(xx, yy, r, 0, 6.283); ctx.fill(); } ctx.restore(); };

  // ---------- panels ----------
  // card: rounded rectangle printed off-register with an ink outline and a soft drop shadow
  P.panel = (ctx, x, y, w, h, { fill = C.cream, line = C.ink, k = 1, a = 1, shadow = 0.22, r = 8, lw = 5, inner = true } = {}) => {
    if (k <= 0.01 || a <= 0) return; ctx.save(); ctx.globalAlpha *= a * clamp(k * 1.4); ctx.translate(x + w / 2, y + h / 2); ctx.scale(k, k);
    P.shape(ctx, P.rrect(-w / 2, -h / 2, w, h, r), fill, { line, lw, shadow });
    if (inner && w > 90 && h > 60) P.stroke(ctx, P.rrect(-w / 2 + 10, -h / 2 + 10, w - 20, h - 20, r * 0.6), P.isDark(fill) ? C.clay2 : C.ink, 2, 0.55); ctx.restore(); };

  // ---------- type (static) ----------
  const famOf = (f) => (f === 'body' ? 'Cabin' : 'Yeseva One');
  const wOf = (fam, w) => (fam === 'Yeseva One' ? 400 : (w || 700) >= 700 ? 700 : 600);
  P.T = (ctx, s, x, y, o = {}) => { const fam = famOf(o.fam); return G.text(ctx, String(s), x, y, Object.assign({ size: 56, color: C.ink, boil: 0, align: 'center' }, o, { fam, weight: wOf(fam, o.weight) })); };
  P.measure = (ctx, s, size, fam = 'head', w) => { const f = famOf(fam); return G.measure(ctx, String(s), size, f, wOf(f, w)); };
  // off-register two-colour title text: colour layer offset, ink layer on top
  P.TT = (ctx, s, x, y, { size = 90, col = C.ox2, ink = C.ink, align = 'center', alpha = 1, fam = 'head', off = [4, 5], weight } = {}) => {
    if (alpha <= 0.01) return; P.T(ctx, s, x + off[0], y + off[1], { size, color: col, align, alpha, fam, weight }); P.T(ctx, s, x, y, { size, color: ink, align, alpha, fam, weight }); };
  // words that appear one after another (each pops up with a small lift)
  P.write = (ctx, s, x, y, t, t0, { size = 64, fam = 'head', color = C.ink, align = 'center', a = 1, t1 = 1e9, stag = 0.07, hl = null, hlColor = C.ox2, weight } = {}) => {
    if (t < t0) return; const al = a * fout(t, t1, 0.3); if (al <= 0.01) return;
    const words = s.split(' '); const sp = P.measure(ctx, ' ', size, fam, weight) * 0.9; const ws = words.map((w) => P.measure(ctx, w, size, fam, weight));
    const tw = ws.reduce((p, q) => p + q, 0) + sp * (words.length - 1); let xx = align === 'center' ? x - tw / 2 : align === 'right' ? x - tw : x;
    words.forEach((w, i) => { const k = clamp((t - t0 - i * stag) / 0.22); if (k > 0) { const c = hl && hl.includes(w.replace(/[^A-Za-z0-9%€'?]/g, '')) ? hlColor : color;
        G.text(ctx, w, xx + ws[i] / 2, y + (1 - ease.outBack(k, 2)) * 22, { size, fam: famOf(fam), weight: wOf(famOf(fam), weight), color: c, align: 'center', boil: 0, alpha: al * clamp(k * 2) }); }
      xx += ws[i] + sp; });
  };
  // sign: a tilted MCM card (lands with a squash), word in Jost 800, sparkles
  P.plaque = (ctx, s, x, y, t, t0, { size = 84, color = C.ox2, fg = C.white, rot = -0.03, t1 = 1e9, seed = 0, spark = true, line = C.ink } = {}) => {
    if (t < t0) return; const a = clamp((t - t0) / 0.18), k = lerp(1.35, 1, ease.outBack(a, 2.2)) * fout(t, t1, 0.3); if (k <= 0.01) return;
    const w = P.measure(ctx, s, size) + size * 0.9, h = size * 1.4;
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(k, k); ctx.globalAlpha *= clamp(a * 2.5);
    P.shape(ctx, P.rrect(-w / 2, -h / 2, w, h, 8), color, { line, lw: 5, shadow: 0.25 }); P.stroke(ctx, P.rrect(-w / 2 + 9, -h / 2 + 9, w - 18, h - 18, 4), fg, 2.5, 0.6);
    G.text(ctx, s, 0, size * 0.35, { size, fam: 'Yeseva One', weight: 400, color: fg, align: 'center', boil: 0 });
    ctx.restore();
    if (spark) P.sparkle(ctx, x, y, t, t0, { r: w * 0.55, seed: s.length + seed });
  };
  // small label chip: rounded pill
  P.chip = (ctx, s, x, y, t, t0, { size = 34, color = C.cream, fg = P.isDark(color) ? C.cream : C.ink, t1 = 1e9, rot = 0, sub = null, subSize = 24, align = 'center', fam = 'head', weight = 900 } = {}) => {
    const k = pop(t, t0) * fout(t, t1, 0.25); if (k <= 0.01) return 0;
    const w = Math.max(P.measure(ctx, s, size, fam, weight), sub ? P.measure(ctx, sub, subSize, 'body', 500) : 0) + 50, h = size * 1.5 + (sub ? subSize * 1.3 : 0);
    const ox = align === 'left' ? w / 2 : align === 'right' ? -w / 2 : 0;
    ctx.save(); ctx.translate(x + ox, y); ctx.rotate(rot); ctx.scale(k, k); ctx.globalAlpha *= clamp(k * 1.5);
    P.shape(ctx, P.rrect(-w / 2, -h / 2, w, h, 8), color, { lw: 4, shadow: 0.18 });
    const ty = sub ? -h / 2 + size * 1.12 : size * 0.36;
    G.text(ctx, s, 0, ty, { size, fam: famOf(fam), weight: wOf(famOf(fam), weight), color: fg, align: 'center', boil: 0 });
    if (sub) G.text(ctx, sub, 0, ty + subSize * 1.25, { size: subSize, fam: 'Cabin', weight: 500, color: P.mix(fg, color, 0.25), align: 'center', boil: 0 });
    ctx.restore(); return w;
  };
  // big counter on a card
  P.counter = (ctx, { x, y, from = 0, to, t, t0, t1, size = 130, color = C.ink, prefix = '', suffix = '', decimals = 0, sub = '', subSize = 32, card = true, tEnd = 1e9, fmt, fill = C.white, under = C.gold2, subColor = C.ink2 }) => {
    const k = pop(t, t0 - 0.25, 0.35) * fout(t, tEnd, 0.3); if (k <= 0.01) return;
    const v = Data.count(t, t0, t1, from, to, ease.outCubic); const f = fmt || ((n) => Data.number(n, { decimals }));
    const str = prefix + f(v) + suffix, strF = prefix + f(to) + suffix; const land = t >= t1 ? Math.exp(-(t - t1) * 8) : 0;
    const w = Math.max(P.measure(ctx, strF, size), sub ? P.measure(ctx, sub, subSize, 'body', 700) : 0) + 90, h = size * 1.15 + (sub ? subSize * 1.6 : 0);
    ctx.save(); ctx.translate(x, y); const sc = k * (1 + 0.06 * land); ctx.scale(sc, sc); ctx.globalAlpha *= clamp(k * 1.4);
    if (card) P.panel(ctx, -w / 2, -size * 0.98, w, h + 14, { fill, shadow: 0.18 });
    P.TT(ctx, str, 0, size * 0.1, { size, col: under, ink: color });
    if (sub) G.text(ctx, sub, 0, size * 0.14 + subSize * 1.35, { size: subSize, fam: 'Cabin', weight: 700, color: subColor, align: 'center', boil: 0 });
    ctx.restore();
  };
  P.source = (ctx, s, t, t0, { t1 = 1e9, color = null } = {}) => { const a = P.win(t, t0, t1, 0.4); if (a <= 0) return;
    const sz = 27, w = P.measure(ctx, 'Source: ' + s, sz, 'body', 700); ctx.save(); ctx.globalAlpha *= a; P.fill(ctx, P.rrect(G.W - 64 - w - 28, G.H - 104, w + 28, 42, 5), C.ink, 0.92); P.T(ctx, 'Source: ' + s, G.W - 78, G.H - 74, { size: sz, fam: 'body', weight: 700, color: C.cream, align: 'right' }); ctx.restore(); };
  P.note = (ctx, s, x, y, t, t0, { t1 = 1e9, size = 26, color = C.ink2, align = 'center' } = {}) => { const a = P.win(t, t0, t1, 0.3); if (a <= 0) return; G.text(ctx, s, x, y, { size, fam: 'Cabin', weight: 700, color, alpha: a, align, boil: 0 }); };

  // ---------- grounds ----------
  // 'white' = glazed tile with a pale cobalt sky wash; 'night' = deep cobalt; 'deep' = under water; 'dawn' = yellow sky wash
  P.TS = 120; // tile size: 16 x 9 tiles fill the frame exactly
  const band = (ctx, stops, y0 = 0, y1 = G.H) => { const g = ctx.createLinearGradient(0, y0, 0, y1); stops.forEach(([o, c]) => g.addColorStop(o, c)); ctx.fillStyle = g; ctx.fillRect(-500, -500, G.W + 1000, G.H + 1000); };
  const SKY = { white: [[0, C.c5], [0.55, C.white], [1, C.white]], night: [[0, '#0E2560'], [0.6, C.c1], [1, C.c2]], deep: [[0, C.c2], [0.45, C.c1], [1, '#0C1F52']], dawn: [[0, C.c4], [0.42, C.cream], [0.72, C.gold2], [1, C.gold2]], plain: [[0, C.white], [1, C.white]], pale: [[0, C.c4], [1, C.c5]], sun: [[0, C.gold2], [1, C.cream]] };
  P.mode = () => {}; P.fgc = C.ink; P.icc = C.white;
  P.bg = (ctx, t, { kind = 'white', orn = 0, ornCol = null } = {}) => { band(ctx, SKY[kind] || SKY.white); const dark = kind === 'night' || kind === 'deep'; P.dark = dark; P.srcColor = dark ? C.cream2 : C.ink2;
    // azulejo quatrefoils, slowly turning, very pale (one per 2x2 tiles)
    if (orn) for (let j = 0; j < 5; j++) for (let i = 0; i < 8; i++) { const x = 120 + i * 240, y = 60 + j * 240; P.quatre(ctx, x, y, 74, ornCol || (dark ? C.c3 : C.c3), orn, ((i + j) % 2 ? 1 : -1) * t * 0.05); } };
  // four-petal ornament
  P.quatre = (ctx, x, y, r, col = C.c2, a = 1, rot = 0) => { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(rot); ctx.fillStyle = col; for (let k = 0; k < 4; k++) { ctx.rotate(Math.PI / 2); ctx.beginPath(); ctx.moveTo(0, 0); ctx.bezierCurveTo(r * 0.5, -r * 0.2, r * 0.62, -r * 0.72, 0, -r); ctx.bezierCurveTo(-r * 0.62, -r * 0.72, -r * 0.5, -r * 0.2, 0, 0); ctx.fill(); }
    ctx.rotate(Math.PI / 4); for (let k = 0; k < 4; k++) { ctx.rotate(Math.PI / 2); ctx.beginPath(); ctx.ellipse(0, -r * 0.78, r * 0.09, r * 0.24, 0, 0, 6.283); ctx.fill(); } ctx.beginPath(); ctx.arc(0, 0, r * 0.13, 0, 6.283); ctx.fillStyle = C.gold; ctx.fill(); ctx.restore(); };

  // ---------- the tile wall over every picture ----------
  let wall = null;
  const buildWall = () => { const cv = document.createElement('canvas'); cv.width = G.W; cv.height = G.H; const c = cv.getContext('2d'); const T = P.TS;
    for (let j = 0; j < 9; j++) for (let i = 0; i < 16; i++) { const x = i * T, y = j * T, h = H(i * 31 + j, 5);
      c.fillStyle = h > 0.5 ? `rgba(20,50,120,${(h - 0.5) * 0.11})` : `rgba(255,250,225,${(0.5 - h) * 0.16})`; c.fillRect(x, y, T, T);
      let g = c.createLinearGradient(x, y, x + T, y + T); g.addColorStop(0, 'rgba(255,255,255,0.20)'); g.addColorStop(0.22, 'rgba(255,255,255,0.03)'); g.addColorStop(0.8, 'rgba(10,30,80,0)'); g.addColorStop(1, 'rgba(10,30,80,0.10)'); c.fillStyle = g; c.fillRect(x, y, T, T);
      c.strokeStyle = 'rgba(255,255,255,0.38)'; c.lineWidth = 2; c.beginPath(); c.moveTo(x + 4, y + T - 5); c.lineTo(x + 4, y + 4); c.lineTo(x + T - 5, y + 4); c.stroke();
      if (H(i, j + 40) > 0.62) { c.strokeStyle = 'rgba(30,50,100,0.10)'; c.lineWidth = 1; c.beginPath(); let px = x + H(i, j) * T, py = y + 3; c.moveTo(px, py); for (let k = 0; k < 6; k++) { px = clamp((px - x + (H(i + k, j + 9) - 0.5) * 40) / T) * T + x; py += T / 6.4; c.lineTo(px, py); } c.stroke(); } }
    c.strokeStyle = 'rgba(70,90,130,0.40)'; c.lineWidth = 3; c.beginPath(); for (let i = 0; i <= 16; i++) { c.moveTo(i * T, 0); c.lineTo(i * T, G.H); } for (let j = 0; j <= 9; j++) { c.moveTo(0, j * T); c.lineTo(G.W, j * T); } c.stroke();
    c.strokeStyle = 'rgba(240,240,232,0.38)'; c.lineWidth = 1; c.stroke();
    // border: narrow ornamental tiles all around
    const B = 38; const edge = (x, y, w, h) => { c.fillStyle = C.white; c.fillRect(x, y, w, h); }; edge(0, 0, G.W, B); edge(0, G.H - B, G.W, B); edge(0, 0, B, G.H); edge(G.W - B, 0, B, G.H);
    const cell = (x, y, k) => { c.save(); c.translate(x, y); c.fillStyle = C.c2; c.beginPath(); c.moveTo(-20, 0); c.quadraticCurveTo(-9, -4, 0, -15); c.quadraticCurveTo(9, -4, 20, 0); c.quadraticCurveTo(9, 4, 0, 15); c.quadraticCurveTo(-9, 4, -20, 0); c.fill(); c.fillStyle = k % 2 ? C.gold : C.white; c.beginPath(); c.arc(0, 0, 5.4, 0, 7); c.fill(); c.restore(); };
    for (let i = 0; i < 48; i++) { cell(20 + i * 40, B / 2, i); cell(20 + i * 40, G.H - B / 2, i + 1); } for (let j = 1; j < 26; j++) { cell(B / 2, 20 + j * 40, j); cell(G.W - B / 2, 20 + j * 40, j + 1); }
    c.strokeStyle = C.c1; c.lineWidth = 4; c.strokeRect(B, B, G.W - B * 2, G.H - B * 2); c.strokeStyle = C.gold; c.lineWidth = 3; c.strokeRect(B + 7, B + 7, G.W - B * 2 - 14, G.H - B * 2 - 14); return cv; };
  P.frame = (ctx) => { if (!wall) wall = buildWall(); ctx.drawImage(wall, 0, 0, G.W, G.H);
    // a slow band of light slides over the glaze
    const t = G.t || 0, q = ((t * 0.045) % 1.5) * (G.W + 1600) - 1000; ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createLinearGradient(q, 0, q + 520, 190); g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(0.5, 'rgba(255,255,255,0.055)'); g.addColorStop(1, 'rgba(255,255,255,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, G.W, G.H); ctx.restore(); };

  // ---------- film helpers ----------
  P.talk = (t) => { const s = S && S.MOUTH; if (!s) return 0; const c = s.charCodeAt(Math.round(t * S.FPS)); return c >= 48 && c <= 57 ? (c - 48) / 9 : 0; };
  P.shot = (at, draw, o = {}) => { (globalThis.SHOTS = globalThis.SHOTS || []).push(Object.assign({ at, draw }, o)); };
  P.push = (ctx, u, cx = G.W / 2, cy = G.H / 2, amt = 0.03) => { const s = 1 + amt * ease.inOutQuad(clamp(u)); ctx.translate(cx, cy); ctx.scale(s, s); ctx.translate(-cx, -cy); };
  P.cam = (ctx, t, t0, t1, A, B, e = P.eio) => { const k = e((t - t0) / Math.max(0.01, t1 - t0)); const x = lerp(A.x, B.x, k), y = lerp(A.y, B.y, k), z = lerp(A.z, B.z, k);
    ctx.translate(G.W / 2, G.H / 2); ctx.scale(z, z); ctx.translate(-x, -y); return { x, y, z }; };
  globalThis.P = P;
})();
