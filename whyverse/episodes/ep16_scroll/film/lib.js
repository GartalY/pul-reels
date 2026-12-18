// Whyverse ep16 — MID-CENTURY MODERN look (1950s UPA cartoon / atomic-age print). Base library: pure functions of args + t.
// Flat geometric shapes, ink outlines with the colour fill printed slightly OFF-REGISTER (offset), dry-brush speckle in the fills,
// atomic starbursts, boomerangs, kidney shapes and dots; palette teal / mustard / tomato / olive on warm paper.
// Type: Jost (Futura-like geometric, OFL) + Yellowtail (1950s script, Apache-2.0). Nothing boils (FEEDBACK 2026-11-04).
(function () {
  const G = globalThis.G, U = globalThis.U, Data = globalThis.Data, S = globalThis.SCORE;
  const { clamp, lerp, ease } = U;
  const P = {};
  const C = P.C = {
    paper: '#F3E9D2', paper2: '#E7D8B8', paper3: '#D9C59C', white: '#FFF9EC', ink: '#2A2A30', ink2: '#45444C',
    teal: '#2E8B88', teal2: '#1F6468', teal3: '#174A50', night: '#12333B', night2: '#0D252B',
    mustard: '#E6A82E', mustard2: '#F4C75B', mustard3: '#B98319', tomato: '#E2553E', tomato2: '#B73F2D', olive: '#97A23F', olive2: '#6E7A2A',
    pink: '#EBA7A0', sky: '#8EC5D2', sky2: '#BFE0E6', brown: '#7B5133', plum: '#5E4560', grey: '#9A988F', orange: '#EE8A2E', orange2: '#C96A1A',
  };
  P.FT = { head: 'Jost', script: 'Yellowtail' };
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
  P.shape = (ctx, path, fill, { line = C.ink, lw = 4, off = [6, 4], a = 1, tex = 0.13, shadow = 0 } = {}) => {
    if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a;
    if (shadow) { ctx.save(); ctx.translate(10, 12); ctx.fillStyle = 'rgba(20,20,30,' + shadow + ')'; path(ctx); ctx.fill(); ctx.restore(); }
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
  P.arrow = (ctx, ax, ay, bx, by, { color = C.tomato, lw = 8, head = 26, k = 1, a = 1 } = {}) => {
    if (k <= 0.001 || a <= 0) return; const ex = lerp(ax, bx, k), ey = lerp(ay, by, k), ang = Math.atan2(by - ay, bx - ax);
    P.line(ctx, ax, ay, ex - Math.cos(ang) * head * 0.5, ey - Math.sin(ang) * head * 0.5, color, lw, a);
    P.fill(ctx, P.path([[ex, ey], [ex - Math.cos(ang - 0.45) * head, ey - Math.sin(ang - 0.45) * head], [ex - Math.cos(ang + 0.45) * head, ey - Math.sin(ang + 0.45) * head]]), color, a);
  };
  P.ring = (ctx, x, y, t, t0, { r = 110, color = C.mustard2, dur = 0.7, lw = 6 } = {}) => {
    const a = (t - t0) / dur; if (a < 0 || a > 1) return; ctx.save(); ctx.globalAlpha *= (1 - a) * 0.9; ctx.strokeStyle = color; ctx.lineWidth = lw * (1 - a) + 1.5; ctx.beginPath(); ctx.arc(x, y, r * ease.outCubic(a), 0, 7); ctx.stroke(); ctx.restore();
  };

  // ---------- atomic-age ornaments ----------
  // the classic 1950s "atomic star": long thin 4 spikes + 4 short ones + a dot
  P.atom = (ctx, x, y, s, color = C.mustard, a = 1, rot = 0) => { if (s <= 0.5 || a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate(rot); ctx.fillStyle = color;
    const spike = (len, w) => { ctx.beginPath(); ctx.moveTo(0, -len); ctx.lineTo(w, 0); ctx.lineTo(0, len); ctx.lineTo(-w, 0); ctx.closePath(); ctx.fill(); };
    spike(s, s * 0.09); ctx.rotate(Math.PI / 2); spike(s, s * 0.09); ctx.rotate(Math.PI / 4); spike(s * 0.45, s * 0.07); ctx.rotate(Math.PI / 2); spike(s * 0.45, s * 0.07);
    ctx.beginPath(); ctx.arc(0, 0, s * 0.12, 0, 6.283); ctx.fill(); ctx.restore(); };
  // starburst (sunburst of triangles) behind numbers
  P.burst = (ctx, x, y, r0, r1, { n = 16, col = C.mustard, a = 1, rot = 0, line = C.ink, lw = 4, k = 1 } = {}) => { if (k <= 0.01 || a <= 0.01) return; const pts = [];
    for (let i = 0; i < n * 2; i++) { const an = rot + (i / (n * 2)) * 6.2832; const r = (i % 2 ? r0 : r1) * k; pts.push([x + Math.cos(an) * r, y + Math.sin(an) * r]); }
    P.shape(ctx, P.path(pts), col, { line, lw, a, off: [5, 4] }); };
  P.boomerang = (ctx, x, y, s, rot, col, a = 1) => { P.at(ctx, x, y, s, rot, () => { P.shape(ctx, (c) => { c.beginPath(); c.moveTo(-60, 10); c.quadraticCurveTo(0, -50, 60, 10); c.quadraticCurveTo(66, 22, 52, 22); c.quadraticCurveTo(0, -18, -52, 22); c.quadraticCurveTo(-66, 22, -60, 10); c.closePath(); }, col, { a, lw: 0, line: null }); }); };
  // sparkle burst on a hit
  P.sparkle = (ctx, x, y, t, t0, { n = 10, r = 130, colors = [C.mustard2, C.tomato, C.teal], seed = 1 } = {}) => {
    const a = t - t0; if (a < 0 || a > 0.7) return; const k = a / 0.7;
    for (let i = 0; i < n; i++) { const ang = (i / n) * 6.283 + H(i, seed) * 0.4, d = r * ease.outCubic(k) * (0.55 + 0.6 * H(i, seed + 1));
      P.atom(ctx, x + Math.cos(ang) * d, y + Math.sin(ang) * d, (10 + 14 * H(i, seed + 2)) * (1 - k * 0.6), colors[i % colors.length], 1 - k, k * 2); }
    P.ring(ctx, x, y, t, t0, { r: r * 0.9, color: C.mustard2, dur: 0.6, lw: 4 });
  };
  P.glow = (ctx, x, y, r, color = C.mustard2, a = 1) => { if (a <= 0.005 || r <= 1) return; const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, P.rgba(color, 0.5 * a)); g.addColorStop(0.5, P.rgba(color, 0.15 * a)); g.addColorStop(1, P.rgba(color, 0)); ctx.save(); ctx.fillStyle = g; ctx.fillRect(x - r, y - r, r * 2, r * 2); ctx.restore(); };
  P.dots = (ctx, x, y, w, h, { col = C.ink, a = 0.12, step = 34, r = 3 } = {}) => { ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = col; for (let yy = y; yy < y + h; yy += step) for (let xx = x + ((yy / step) % 2 ? step / 2 : 0); xx < x + w; xx += step) { ctx.beginPath(); ctx.arc(xx, yy, r, 0, 6.283); ctx.fill(); } ctx.restore(); };

  // ---------- panels ----------
  // card: rounded rectangle printed off-register with an ink outline and a soft drop shadow
  P.panel = (ctx, x, y, w, h, { fill = C.white, line = C.ink, k = 1, a = 1, shadow = 0.18, r = 26, lw = 4 } = {}) => {
    if (k <= 0.01 || a <= 0) return; ctx.save(); ctx.globalAlpha *= a * clamp(k * 1.4); ctx.translate(x + w / 2, y + h / 2); ctx.scale(k, k);
    P.shape(ctx, P.rrect(-w / 2, -h / 2, w, h, r), fill, { line, lw, shadow, off: [7, 5] }); ctx.restore(); };

  // ---------- type (static) ----------
  const famOf = (f) => (f === 'script' ? 'Yellowtail' : 'Jost');
  const wOf = (fam, w) => (fam === 'Yellowtail' ? 400 : (w || 800));
  P.T = (ctx, s, x, y, o = {}) => { const fam = famOf(o.fam); return G.text(ctx, String(s), x, y, Object.assign({ size: 56, color: C.ink, boil: 0, align: 'center' }, o, { fam, weight: wOf(fam, o.weight) })); };
  P.measure = (ctx, s, size, fam = 'head', w) => { const f = famOf(fam); return G.measure(ctx, String(s), size, f, wOf(f, w)); };
  // off-register two-colour title text: colour layer offset, ink layer on top
  P.TT = (ctx, s, x, y, { size = 90, col = C.tomato, ink = C.ink, align = 'center', alpha = 1, fam = 'head', off = [5, 4], weight } = {}) => {
    if (alpha <= 0.01) return; P.T(ctx, s, x + off[0], y + off[1], { size, color: col, align, alpha, fam, weight }); P.T(ctx, s, x, y, { size, color: ink, align, alpha, fam, weight }); };
  // words that appear one after another (each pops up with a small lift)
  P.write = (ctx, s, x, y, t, t0, { size = 64, fam = 'head', color = C.ink, align = 'center', a = 1, t1 = 1e9, stag = 0.07, hl = null, hlColor = C.tomato, weight } = {}) => {
    if (t < t0) return; const al = a * fout(t, t1, 0.3); if (al <= 0.01) return;
    const words = s.split(' '); const sp = P.measure(ctx, ' ', size, fam, weight) * 0.9; const ws = words.map((w) => P.measure(ctx, w, size, fam, weight));
    const tw = ws.reduce((p, q) => p + q, 0) + sp * (words.length - 1); let xx = align === 'center' ? x - tw / 2 : align === 'right' ? x - tw : x;
    words.forEach((w, i) => { const k = clamp((t - t0 - i * stag) / 0.22); if (k > 0) { const c = hl && hl.includes(w.replace(/[^A-Za-z0-9%€'?]/g, '')) ? hlColor : color;
        G.text(ctx, w, xx + ws[i] / 2, y + (1 - ease.outBack(k, 2)) * 22, { size, fam: famOf(fam), weight: wOf(famOf(fam), weight), color: c, align: 'center', boil: 0, alpha: al * clamp(k * 2) }); }
      xx += ws[i] + sp; });
  };
  // sign: a tilted MCM card (lands with a squash), word in Jost 800, sparkles
  P.plaque = (ctx, s, x, y, t, t0, { size = 84, color = C.tomato, fg = C.white, rot = -0.03, t1 = 1e9, seed = 0, spark = true, line = C.ink } = {}) => {
    if (t < t0) return; const a = clamp((t - t0) / 0.18), k = lerp(1.35, 1, ease.outBack(a, 2.2)) * fout(t, t1, 0.3); if (k <= 0.01) return;
    const w = P.measure(ctx, s, size) + size * 0.9, h = size * 1.4;
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(k, k); ctx.globalAlpha *= clamp(a * 2.5);
    P.shape(ctx, P.rrect(-w / 2, -h / 2, w, h, h * 0.22), color, { line, lw: 4.5, shadow: 0.2, off: [8, 6] });
    G.text(ctx, s, 0, size * 0.35, { size, fam: 'Jost', weight: 800, color: fg, align: 'center', boil: 0 });
    ctx.restore();
    if (spark) P.sparkle(ctx, x, y, t, t0, { r: w * 0.55, seed: s.length + seed });
  };
  // small label chip: rounded pill
  P.chip = (ctx, s, x, y, t, t0, { size = 34, color = C.white, fg = C.ink, t1 = 1e9, rot = 0, sub = null, subSize = 24, align = 'center', fam = 'head', weight = 700 } = {}) => {
    const k = pop(t, t0) * fout(t, t1, 0.25); if (k <= 0.01) return 0;
    const w = Math.max(P.measure(ctx, s, size, fam, weight), sub ? P.measure(ctx, sub, subSize, 'head', 500) : 0) + 50, h = size * 1.5 + (sub ? subSize * 1.3 : 0);
    const ox = align === 'left' ? w / 2 : align === 'right' ? -w / 2 : 0;
    ctx.save(); ctx.translate(x + ox, y); ctx.rotate(rot); ctx.scale(k, k); ctx.globalAlpha *= clamp(k * 1.5);
    P.shape(ctx, P.rrect(-w / 2, -h / 2, w, h, Math.min(h / 2, 30)), color, { lw: 3.5, off: [5, 4], shadow: 0.12 });
    const ty = sub ? -h / 2 + size * 1.12 : size * 0.36;
    G.text(ctx, s, 0, ty, { size, fam: famOf(fam), weight: wOf(famOf(fam), weight), color: fg, align: 'center', boil: 0 });
    if (sub) G.text(ctx, sub, 0, ty + subSize * 1.25, { size: subSize, fam: 'Jost', weight: 500, color: P.mix(fg, color, 0.25), align: 'center', boil: 0 });
    ctx.restore(); return w;
  };
  // big counter on a card
  P.counter = (ctx, { x, y, from = 0, to, t, t0, t1, size = 130, color = C.ink, prefix = '', suffix = '', decimals = 0, sub = '', subSize = 32, card = true, tEnd = 1e9, fmt, fill = C.white, under = C.mustard2, subColor = C.ink2 }) => {
    const k = pop(t, t0 - 0.25, 0.35) * fout(t, tEnd, 0.3); if (k <= 0.01) return;
    const v = Data.count(t, t0, t1, from, to, ease.outCubic); const f = fmt || ((n) => Data.number(n, { decimals }));
    const str = prefix + f(v) + suffix, strF = prefix + f(to) + suffix; const land = t >= t1 ? Math.exp(-(t - t1) * 8) : 0;
    const w = Math.max(P.measure(ctx, strF, size), sub ? P.measure(ctx, sub, subSize, 'head', 700) : 0) + 90, h = size * 1.15 + (sub ? subSize * 1.6 : 0);
    ctx.save(); ctx.translate(x, y); const sc = k * (1 + 0.06 * land); ctx.scale(sc, sc); ctx.globalAlpha *= clamp(k * 1.4);
    if (card) P.panel(ctx, -w / 2, -size * 0.98, w, h + 14, { fill, shadow: 0.18 });
    P.TT(ctx, str, 0, size * 0.1, { size, col: under, ink: color });
    if (sub) G.text(ctx, sub, 0, size * 0.14 + subSize * 1.35, { size: subSize, fam: 'Jost', weight: 700, color: subColor, align: 'center', boil: 0 });
    ctx.restore();
  };
  P.source = (ctx, s, t, t0, { t1 = 1e9, color = null } = {}) => { const a = P.win(t, t0, t1, 0.4); if (a <= 0) return;
    G.text(ctx, 'Source: ' + s, G.W - 70, G.H - 46, { size: 23, fam: 'Jost', weight: 700, color: color || P.srcColor || C.ink2, alpha: a * 0.9, align: 'right', boil: 0 }); };
  P.note = (ctx, s, x, y, t, t0, { t1 = 1e9, size = 26, color = C.ink2, align = 'center' } = {}) => { const a = P.win(t, t0, t1, 0.3); if (a <= 0) return; G.text(ctx, s, x, y, { size, fam: 'Jost', weight: 700, color, alpha: a, align, boil: 0 }); };

  // ---------- backgrounds ----------
  // flat ground + two slow drifting kidney shapes + sprinkled atomic stars (twinkle) — dark grounds set P.srcColor light
  P.bg = (ctx, t, { color = C.paper, blob = null, blob2 = null, stars = 0, seed = 3, dots = false, starCol = null } = {}) => {
    ctx.fillStyle = color; ctx.fillRect(-400, -400, G.W + 800, G.H + 800);
    const dark = (hex(color) || [255, 255, 255]).reduce((p, q) => p + q, 0) < 330; P.srcColor = dark ? C.paper2 : C.ink2;
    const b1 = blob || P.mix(color, dark ? '#FFFFFF' : '#000000', dark ? 0.06 : 0.05), b2 = blob2 || P.mix(color, dark ? '#000000' : '#FFFFFF', dark ? 0.18 : 0.25);
    P.fill(ctx, P.blob(380 + Math.sin(t * 0.13 + seed) * 40, 300 + Math.cos(t * 0.11) * 30, 520, 300, seed, 7, 0.25), b1);
    P.fill(ctx, P.blob(1560 + Math.cos(t * 0.12 + seed) * 40, 800 + Math.sin(t * 0.1) * 30, 560, 320, seed + 5, 7, 0.25), b2);
    if (dots) P.dots(ctx, 0, 0, G.W, G.H, { col: dark ? '#FFFFFF' : C.ink, a: dark ? 0.06 : 0.07 });
    for (let i = 0; i < stars; i++) { const x = 80 + H(i, seed + 10) * (G.W - 160), y = 70 + H(i, seed + 11) * (G.H - 140), s = 10 + H(i, seed + 12) * 18; const tw = 0.55 + 0.45 * Math.sin(t * (0.9 + H(i, seed + 13) * 1.4) + i * 2);
      P.atom(ctx, x, y, s * (0.85 + 0.15 * tw), starCol || (i % 3 === 0 ? C.mustard2 : dark ? C.paper : C.ink), (dark ? 0.55 : 0.18) * tw, t * 0.05 * (i % 2 ? 1 : -1)); }
  };

  // ---------- overlay over every picture: rounded paper mat + static paper grain ----------
  let frameTex = null, grainTex = null;
  P.frame = (ctx) => { if (!frameTex) { const cv = document.createElement('canvas'); cv.width = G.W; cv.height = G.H; const c = cv.getContext('2d');
      c.fillStyle = C.paper; c.fillRect(0, 0, G.W, G.H); c.globalCompositeOperation = 'destination-out'; P.rrect(22, 20, G.W - 44, G.H - 40, 34)(c); c.fill(); c.globalCompositeOperation = 'source-over';
      c.strokeStyle = C.ink; c.lineWidth = 4; P.rrect(22, 20, G.W - 44, G.H - 40, 34)(c); c.stroke();
      frameTex = cv;
      const g = document.createElement('canvas'); g.width = G.W; g.height = G.H; const gc = g.getContext('2d');
      for (let i = 0; i < 26000; i++) { const x = H(i, 71) * G.W, y = H(i, 72) * G.H; gc.fillStyle = i % 2 ? 'rgba(60,40,20,0.10)' : 'rgba(255,250,235,0.10)'; gc.fillRect(x, y, 1.6, 1.6); }
      grainTex = g; }
    ctx.drawImage(grainTex, 0, 0); ctx.drawImage(frameTex, 0, 0); };

  // ---------- film helpers ----------
  P.talk = (t) => { const s = S && S.MOUTH; if (!s) return 0; const c = s.charCodeAt(Math.round(t * S.FPS)); return c >= 48 && c <= 57 ? (c - 48) / 9 : 0; };
  P.shot = (at, draw, o = {}) => { (globalThis.SHOTS = globalThis.SHOTS || []).push(Object.assign({ at, draw }, o)); };
  P.push = (ctx, u, cx = G.W / 2, cy = G.H / 2, amt = 0.03) => { const s = 1 + amt * ease.inOutQuad(clamp(u)); ctx.translate(cx, cy); ctx.scale(s, s); ctx.translate(-cx, -cy); };
  P.cam = (ctx, t, t0, t1, A, B, e = P.eio) => { const k = e((t - t0) / Math.max(0.01, t1 - t0)); const x = lerp(A.x, B.x, k), y = lerp(A.y, B.y, k), z = lerp(A.z, B.z, k);
    ctx.translate(G.W / 2, G.H / 2); ctx.scale(z, z); ctx.translate(-x, -y); return { x, y, z }; };
  globalThis.P = P;
})();
