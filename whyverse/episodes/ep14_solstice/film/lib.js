// Whyverse ep14 — WOODCUT / LINOCUT almanac look. Base library: pure functions of their args + t.
// Paper: warm cream with static fibre speckle. Ink: navy-black. Colour blocks (gold, vermilion, winter blue, ice) are printed
// slightly off-register from the ink, like a hand-pulled linocut. Shapes have rough, carved edges (static, seeded — never boil),
// dark areas carry white gouge strokes, light areas ink hatching. Type: Alfa Slab One (wood type) + Zilla Slab.
// FEEDBACK 2026-11-04: nothing boils; shake only on real impacts (≤ 6 px, ≤ 0.3 s); pushes ≤ 3 %.
(function () {
  const G = globalThis.G, U = globalThis.U, Data = globalThis.Data, S = globalThis.SCORE;
  const { clamp, lerp, ease } = U;
  const P = {};
  const C = P.C = {
    paper: '#EFE2C4', paper2: '#E2D1AA', paper3: '#D6C298', ink: '#1C2140', ink2: '#2C3462', ink3: '#3E4778',
    gold: '#E9A93A', sun: '#F2B640', sun2: '#F7CF6A', coral: '#D5573B', coral2: '#B8432C', blue: '#3D6B9B', blue2: '#2A4E78', blue3: '#1E3A5E',
    ice: '#BFD5E3', ice2: '#9EBFD3', snow: '#F8F2E4', green: '#5F8C5B', green2: '#46704A', ochre: '#C98F45', stone: '#A69A84', stone2: '#7F7563',
    night: '#161B38', night2: '#232A55', dusk: '#6B4A73', rose: '#E58C6B', white: '#FBF6EA', violet: '#6E5C9E', teal: '#3E8F8A', sand: '#E7CC8E',
  };
  P.FT = { wood: 'AlfaSlab', slab: 'Zilla' };
  const pop = P.pop = (t, t0, d = 0.32, s = 1.8) => (t < t0 ? 0 : ease.outBack(clamp((t - t0) / d), s));
  const fin = P.fin = (t, t0, d = 0.3) => clamp((t - t0) / d);
  const fout = P.fout = (t, t1, d = 0.3) => 1 - clamp((t - (t1 - d)) / d);
  P.win = (t, t0, t1, d = 0.3) => Math.min(fin(t, t0, d), fout(t, t1, d));
  P.at = (ctx, x, y, s, rot, fn) => { ctx.save(); ctx.translate(x, y); if (rot) ctx.rotate(rot); if (s !== 1) ctx.scale(s, s); fn(); ctx.restore(); };
  P.eio = (x) => ease.inOutCubic(clamp(x));
  P.oc = (x) => ease.outCubic(clamp(x));
  P.ios = (x) => 0.5 - 0.5 * Math.cos(Math.PI * clamp(x));
  const hex = (h) => { const m = /^#?([0-9a-f]{6})$/i.exec(h || ''); if (!m) return null; const n = parseInt(m[1], 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
  P.mix = (a, b, k) => { const pa = hex(a), pb = hex(b); if (!pa || !pb) return a; const f = (i) => Math.round(pa[i] + (pb[i] - pa[i]) * clamp(k)); return '#' + [0, 1, 2].map((i) => f(i).toString(16).padStart(2, '0')).join(''); };
  P.rgba = (h, a) => { const p = hex(h); return p ? `rgba(${p[0]},${p[1]},${p[2]},${a})` : h; };
  const H = (i, s) => U.hash(i, s);

  // ---------- rough (carved) paths: static, seeded jitter along the outline ----------
  // subdivide a polygon and push every point along its normal by a hashed amount
  P.roughPts = (pts, seed = 1, amp = 3, step = 22, closed = true) => {
    const out = []; const n = pts.length; const lim = closed ? n : n - 1; let q = 0;
    for (let i = 0; i < lim; i++) { const a = pts[i], b = pts[(i + 1) % n]; const L = Math.hypot(b[0] - a[0], b[1] - a[1]); const k = Math.max(1, Math.round(L / step));
      const nx = -(b[1] - a[1]) / (L || 1), ny = (b[0] - a[0]) / (L || 1);
      for (let j = 0; j < k; j++) { const f = j / k; const d = (H(q++, seed) - 0.5) * 2 * amp; out.push([lerp(a[0], b[0], f) + nx * d, lerp(a[1], b[1], f) + ny * d]); } }
    if (!closed) out.push(pts[n - 1]);
    return out;
  };
  P.path = (pts, closed = true) => (c) => { c.beginPath(); pts.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); if (closed) c.closePath(); };
  P.rPoly = (pts, seed = 1, amp = 3, step = 22) => P.path(P.roughPts(pts, seed, amp, step));
  P.rRect = (x, y, w, h, seed = 1, amp = 3) => P.rPoly([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], seed, amp, 26);
  P.rCirc = (x, y, r, seed = 1, amp = 2.5, rot = 0) => { const n = Math.max(18, Math.round(r / 5)); const pts = [];
    for (let i = 0; i < n; i++) { const a = rot + (i / n) * 6.2832; const rr = r + (H(i, seed) - 0.5) * 2 * amp; pts.push([x + Math.cos(a) * rr, y + Math.sin(a) * rr]); } return P.path(pts); };
  P.rEll = (x, y, rx, ry, seed = 1, amp = 2.5, rot = 0) => { const n = Math.max(20, Math.round(Math.max(rx, ry) / 5)); const pts = []; const cr = Math.cos(rot), sr = Math.sin(rot);
    for (let i = 0; i < n; i++) { const a = (i / n) * 6.2832; const k = 1 + (H(i, seed) - 0.5) * 2 * amp / Math.max(rx, ry); const px = Math.cos(a) * rx * k, py = Math.sin(a) * ry * k; pts.push([x + px * cr - py * sr, y + px * sr + py * cr]); } return P.path(pts); };

  // ---------- printing a block: colour (off-register) + carved texture + ink edge ----------
  P.REG = [3, -2]; // the colour plate sits a few px off the ink plate
  P.block = (ctx, path, color, o = {}) => {
    const { a = 1, ink = C.ink, lw = 0, reg = true, gouge = null, hatch = null, bbox = null, shadow = 0 } = o;
    if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a;
    if (shadow) { ctx.save(); ctx.globalAlpha *= shadow; ctx.translate(8, 10); ctx.fillStyle = C.ink; path(ctx); ctx.fill(); ctx.restore(); }
    ctx.save(); if (reg && lw) ctx.translate(P.REG[0], P.REG[1]); ctx.fillStyle = color; path(ctx); ctx.fill(); ctx.restore();
    if ((gouge || hatch) && bbox) { ctx.save(); path(ctx); ctx.clip(); if (gouge) P.gouges(ctx, bbox, gouge); if (hatch) P.hatchLines(ctx, bbox, hatch); ctx.restore(); }
    if (lw) { ctx.strokeStyle = ink; ctx.lineWidth = lw; ctx.lineJoin = 'round'; path(ctx); ctx.stroke(); }
    ctx.restore();
  };
  // carved gouge strokes: tapered lens shapes along parallel lines (static, seeded)
  P.gouges = (ctx, [x, y, w, h], { ang = -0.35, gap = 16, col = C.paper, wd = 4, len = [0.25, 0.7], seed = 3, cover = 0.8, a = 1 } = {}) => {
    ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = col; const cx = x + w / 2, cy = y + h / 2; const R = Math.hypot(w, h) / 2 + 10;
    ctx.translate(cx, cy); ctx.rotate(ang); let i = 0;
    for (let yy = -R; yy <= R; yy += gap, i++) {
      let xx = -R + H(i, seed) * gap * 2; let j = 0;
      while (xx < R) { const L = (len[0] + (len[1] - len[0]) * H(i * 31 + j, seed + 1)) * R; if (H(i * 17 + j, seed + 2) < cover) {
          const ww = wd * (0.6 + 0.8 * H(i * 7 + j, seed + 3)); const yo = (H(i * 5 + j, seed + 4) - 0.5) * gap * 0.4;
          ctx.beginPath(); ctx.moveTo(xx, yy + yo); ctx.quadraticCurveTo(xx + L / 2, yy + yo - ww, xx + L, yy + yo); ctx.quadraticCurveTo(xx + L / 2, yy + yo + ww * 0.6, xx, yy + yo); ctx.fill(); }
        xx += L + gap * (0.6 + H(i * 13 + j, seed + 5) * 1.6); j++; }
    }
    ctx.restore();
  };
  P.hatchLines = (ctx, [x, y, w, h], { ang = 0.7, gap = 10, col = C.ink, wd = 2, a = 0.5 } = {}) => {
    ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = col; ctx.lineWidth = wd; const cx = x + w / 2, cy = y + h / 2, R = Math.hypot(w, h) / 2 + 4;
    ctx.translate(cx, cy); ctx.rotate(ang); ctx.beginPath(); for (let yy = -R; yy <= R; yy += gap) { ctx.moveTo(-R, yy); ctx.lineTo(R, yy); } ctx.stroke(); ctx.restore();
  };
  // concentric carved arcs (water, sky glow, sun halo)
  P.arcs = (ctx, x, y, r0, r1, { gap = 18, col = C.paper, wd = 3, a = 0.6, seed = 2, a0 = 0, a1 = 6.283 } = {}) => {
    ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = col; ctx.lineCap = 'round'; let i = 0;
    for (let r = r0; r <= r1; r += gap, i++) { const s = a0 + H(i, seed) * 0.6, e = Math.min(a1, s + (a1 - a0) * (0.45 + 0.5 * H(i, seed + 1))); ctx.lineWidth = wd * (0.6 + 0.8 * H(i, seed + 2)); ctx.beginPath(); ctx.arc(x, y, r, s, e); ctx.stroke(); }
    ctx.restore();
  };

  // simple fills / lines
  P.fill = (ctx, path, color, a = 1) => { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = color; path(ctx); ctx.fill(); ctx.restore(); };
  P.stroke = (ctx, path, color, lw = 6, a = 1, dash = null) => { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = color; ctx.lineWidth = lw; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; if (dash) ctx.setLineDash(dash); path(ctx); ctx.stroke(); ctx.restore(); };
  P.circ = (ctx, x, y, r, color, a = 1) => { if (r <= 0) return; P.fill(ctx, (c) => { c.beginPath(); c.arc(x, y, r, 0, 6.2832); }, color, a); };
  P.line = (ctx, x0, y0, x1, y1, color = C.ink, lw = 6, a = 1, k = 1, dash = null) => { if (k <= 0.001) return; P.stroke(ctx, (c) => { c.beginPath(); c.moveTo(x0, y0); c.lineTo(lerp(x0, x1, k), lerp(y0, y1, k)); }, color, lw, a, dash); };
  P.trace = (ctx, pts, k, color, lw = 6, a = 1, dash = null) => {
    if (k <= 0.001 || a <= 0) return; let L = 0; const seg = []; for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(d); L += d; }
    let rem = L * clamp(k); P.stroke(ctx, (c) => { c.beginPath(); c.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length && rem > 0; i++) { const d = seg[i - 1]; const f = Math.min(1, rem / d); c.lineTo(lerp(pts[i - 1][0], pts[i][0], f), lerp(pts[i - 1][1], pts[i][1], f)); rem -= d; } }, color, lw, a, dash);
  };
  P.along = (pts, k) => { let L = 0; const seg = []; for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(d); L += d; }
    let rem = L * clamp(k); for (let i = 1; i < pts.length; i++) { const d = seg[i - 1]; if (rem <= d) { const f = rem / (d || 1); return [lerp(pts[i - 1][0], pts[i][0], f), lerp(pts[i - 1][1], pts[i][1], f), Math.atan2(pts[i][1] - pts[i - 1][1], pts[i][0] - pts[i - 1][0])]; } rem -= d; }
    const n = pts.length; return [pts[n - 1][0], pts[n - 1][1], 0]; };
  P.arrow = (ctx, ax, ay, bx, by, { color = C.coral, lw = 9, head = 28, k = 1, a = 1 } = {}) => {
    if (k <= 0.001 || a <= 0) return; const ex = lerp(ax, bx, k), ey = lerp(ay, by, k), ang = Math.atan2(by - ay, bx - ax);
    P.line(ctx, ax, ay, ex - Math.cos(ang) * head * 0.5, ey - Math.sin(ang) * head * 0.5, color, lw, a);
    P.fill(ctx, P.path([[ex, ey], [ex - Math.cos(ang - 0.45) * head, ey - Math.sin(ang - 0.45) * head], [ex - Math.cos(ang + 0.45) * head, ey - Math.sin(ang + 0.45) * head]]), color, a);
  };
  P.ring = (ctx, x, y, t, t0, { r = 110, color = C.gold, dur = 0.7, lw = 7 } = {}) => {
    const a = (t - t0) / dur; if (a < 0 || a > 1) return; ctx.save(); ctx.globalAlpha *= (1 - a) * 0.9; ctx.strokeStyle = color; ctx.lineWidth = lw * (1 - a) + 1.5; ctx.beginPath(); ctx.arc(x, y, r * ease.outCubic(a), 0, 7); ctx.stroke(); ctx.restore();
  };
  // carved chips flying off a hit (like wood shavings)
  P.chips = (ctx, x, y, t, t0, { n = 12, r = 120, colors = [C.gold, C.coral, C.ink], seed = 1 } = {}) => {
    const a = t - t0; if (a < 0 || a > 0.6) return; const k = a / 0.6;
    ctx.save(); for (let i = 0; i < n; i++) { const ang = (i / n) * 6.283 + H(i, seed) * 0.6, d = r * ease.outCubic(k) * (0.5 + 0.7 * H(i, seed + 1));
      ctx.globalAlpha = 1 - k; ctx.fillStyle = colors[i % colors.length]; ctx.save(); ctx.translate(x + Math.cos(ang) * d, y + Math.sin(ang) * d); ctx.rotate(ang + k * 2);
      const s = 5 + 7 * H(i, seed + 2); ctx.beginPath(); ctx.moveTo(-s, 0); ctx.quadraticCurveTo(0, -s * 0.5, s, 0); ctx.quadraticCurveTo(0, s * 0.3, -s, 0); ctx.fill(); ctx.restore(); }
    ctx.restore();
  };
  P.glow = (ctx, x, y, r, color = C.sun, a = 1) => { if (a <= 0.005 || r <= 1) return; const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, P.rgba(color, 0.4 * a)); g.addColorStop(0.5, P.rgba(color, 0.12 * a)); g.addColorStop(1, P.rgba(color, 0)); ctx.save(); ctx.fillStyle = g; ctx.fillRect(x - r, y - r, r * 2, r * 2); ctx.restore(); };

  // ---------- type (static, never boils) ----------
  const famOf = (f) => (f === 'wood' ? 'AlfaSlab' : f === 'slab' ? 'Zilla' : f || 'Zilla');
  P.T = (ctx, s, x, y, o = {}) => { const fam = famOf(o.fam || 'wood'); return G.text(ctx, String(s), x, y, Object.assign({ size: 56, color: C.ink, boil: 0, align: 'center' }, o, { fam, weight: fam === 'AlfaSlab' ? 400 : (o.weight || 700) })); };
  P.measure = (ctx, s, size, fam = 'wood') => { const f = famOf(fam); return G.measure(ctx, String(s), size, f, f === 'AlfaSlab' ? 400 : 700); };
  // words that print one after another (each lands with a little press)
  P.write = (ctx, s, x, y, t, t0, { size = 64, fam = 'wood', color = C.ink, align = 'center', a = 1, t1 = 1e9, stag = 0.07, hl = null, hlColor = C.coral } = {}) => {
    if (t < t0) return; const al = a * fout(t, t1, 0.3); if (al <= 0.01) return;
    const words = s.split(' '); const sp = P.measure(ctx, ' ', size, fam) * 0.9; const ws = words.map((w) => P.measure(ctx, w, size, fam));
    const tw = ws.reduce((p, q) => p + q, 0) + sp * (words.length - 1); let xx = align === 'center' ? x - tw / 2 : align === 'right' ? x - tw : x;
    words.forEach((w, i) => { const k = clamp((t - t0 - i * stag) / 0.18); if (k > 0) { const sc = lerp(1.25, 1, ease.outCubic(k));
        const c = hl && hl.includes(w.replace(/[^A-Za-z0-9%°]/g, '')) ? hlColor : color;
        ctx.save(); ctx.translate(xx + ws[i] / 2, y); ctx.scale(sc, sc); G.text(ctx, w, 0, 0, { size, fam: famOf(fam), weight: famOf(fam) === 'AlfaSlab' ? 400 : 700, color: c, align: 'center', boil: 0, alpha: al * k }); ctx.restore(); }
      xx += ws[i] + sp; });
  };
  // a carved wood-type slab: rough block of colour, the word cut out of it in paper colour, slams in with chips
  P.slab = (ctx, s, x, y, t, t0, { size = 84, color = C.coral, fg = C.paper, rot = -0.02, t1 = 1e9, seed = 0, chips = true } = {}) => {
    if (t < t0) return; const a = clamp((t - t0) / 0.13), k = lerp(1.5, 1, ease.outCubic(a)) * fout(t, t1, 0.3); if (k <= 0.01) return;
    const w = P.measure(ctx, s, size) + size * 0.9, h = size * 1.38; const sd = seed || s.length * 7 + 3;
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(k, k); ctx.globalAlpha *= clamp(a * 2);
    P.block(ctx, P.rRect(-w / 2, -h / 2, w, h, sd, 3.5), color, { shadow: 0.22, lw: 0 });
    ctx.save(); P.rRect(-w / 2, -h / 2, w, h, sd, 3.5)(ctx); ctx.clip(); P.gouges(ctx, [-w / 2, -h / 2, w, h], { col: P.mix(color, '#000000', 0.12), wd: 2.5, gap: 13, cover: 0.5, seed: sd, a: 0.7, len: [0.1, 0.35] }); ctx.restore();
    G.text(ctx, s, 0, size * 0.36, { size, fam: 'AlfaSlab', weight: 400, color: fg, align: 'center', boil: 0 });
    ctx.restore();
    if (chips) P.chips(ctx, x, y, t, t0, { r: w * 0.55, seed: sd, colors: [color, C.ink, C.gold] });
  };
  // a small label tag (paper with an ink border), pops in
  P.chip = (ctx, s, x, y, t, t0, { size = 34, color = C.paper, fg = C.ink, border = C.ink, t1 = 1e9, rot = 0, sub = null, subSize = 24, align = 'center', fam = 'slab' } = {}) => {
    const k = pop(t, t0) * fout(t, t1, 0.25); if (k <= 0.01) return 0;
    const w = Math.max(P.measure(ctx, s, size, fam), sub ? P.measure(ctx, sub, subSize, 'slab') : 0) + 44, h = size * 1.45 + (sub ? subSize * 1.3 : 0);
    const ox = align === 'left' ? w / 2 : align === 'right' ? -w / 2 : 0;
    ctx.save(); ctx.translate(x + ox, y); ctx.rotate(rot); ctx.scale(k, k); ctx.globalAlpha *= clamp(k * 1.5);
    P.block(ctx, P.rRect(-w / 2, -h / 2, w, h, s.length * 5 + 1, 2.2), color, { lw: border ? 4 : 0, ink: border || C.ink, shadow: 0.12 });
    const ty = sub ? -h / 2 + size * 1.08 : size * 0.36;
    G.text(ctx, s, 0, ty, { size, fam: famOf(fam), weight: famOf(fam) === 'AlfaSlab' ? 400 : 700, color: fg, align: 'center', boil: 0 });
    if (sub) G.text(ctx, sub, 0, ty + subSize * 1.25, { size: subSize, fam: 'Zilla', weight: 700, color: P.mix(fg, color, 0.3), align: 'center', boil: 0 });
    ctx.restore(); return w;
  };
  // a counter printed in wood type on a carved card
  P.counter = (ctx, { x, y, from = 0, to, t, t0, t1, size = 130, color = C.coral, prefix = '', suffix = '', decimals = 0, sub = '', subSize = 34, card = true, tEnd = 1e9, fmt, fill = C.paper, fg = null }) => {
    const k = pop(t, t0 - 0.25, 0.35) * fout(t, tEnd, 0.3); if (k <= 0.01) return;
    const v = Data.count(t, t0, t1, from, to, ease.outCubic); const f = fmt || ((n) => Data.number(n, { decimals }));
    const str = prefix + f(v) + suffix, strF = prefix + f(to) + suffix; const land = t >= t1 ? Math.exp(-(t - t1) * 8) : 0;
    const w = Math.max(P.measure(ctx, strF, size), sub ? P.measure(ctx, sub, subSize, 'slab') : 0) + 80, h = size * 1.1 + (sub ? subSize * 1.5 : 0);
    ctx.save(); ctx.translate(x, y); const sc = k * (1 + 0.05 * land); ctx.scale(sc, sc); ctx.globalAlpha *= clamp(k * 1.4);
    if (card) { P.block(ctx, P.rRect(-w / 2, -size * 0.95, w, h + 12, 41, 3), fill, { lw: 5, shadow: 0.15 }); P.block(ctx, P.rRect(-w / 2 + 10, -size * 0.95 + 10, w - 20, 10, 42, 1.5), color); }
    G.text(ctx, str, 0, size * 0.08, { size, fam: 'AlfaSlab', weight: 400, color: fg || color, align: 'center', boil: 0 });
    if (sub) G.text(ctx, sub, 0, size * 0.12 + subSize * 1.3, { size: subSize, fam: 'Zilla', weight: 700, color: C.ink, align: 'center', boil: 0 });
    ctx.restore();
  };
  P.source = (ctx, s, t, t0, { t1 = 1e9, dark = false } = {}) => { const a = P.win(t, t0, t1, 0.4); if (a <= 0) return;
    G.text(ctx, 'Source: ' + s, G.W - 74, G.H - 50, { size: 23, fam: 'Zilla', weight: 700, color: dark ? C.paper : C.ink, alpha: a * 0.8, align: 'right', boil: 0 }); };
  P.note = (ctx, s, x, y, t, t0, { t1 = 1e9, size = 26, color = C.ink, align = 'center' } = {}) => { const a = P.win(t, t0, t1, 0.3); if (a <= 0) return; G.text(ctx, s, x, y, { size, fam: 'Zilla', weight: 700, color, alpha: a, align, boil: 0 }); };

  // ---------- static paper texture (built once per worker, deterministic) ----------
  let paperTex = null;
  const getPaper = () => { if (paperTex) return paperTex; const cv = document.createElement('canvas'); cv.width = G.W; cv.height = G.H; const c = cv.getContext('2d');
    for (let i = 0; i < 9000; i++) { const x = H(i, 71) * G.W, y = H(i, 72) * G.H; const r = 0.6 + H(i, 73) * 1.6; c.fillStyle = H(i, 74) < 0.6 ? 'rgba(90,70,40,0.10)' : 'rgba(255,255,255,0.18)'; c.fillRect(x, y, r, r); }
    for (let i = 0; i < 260; i++) { const x = H(i, 81) * G.W, y = H(i, 82) * G.H, L = 8 + H(i, 83) * 26, a = H(i, 84) * 6.28; c.strokeStyle = 'rgba(110,85,50,0.10)'; c.lineWidth = 1; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + Math.cos(a) * L * 0.5 + 4, y + Math.sin(a) * L * 0.5, x + Math.cos(a) * L, y + Math.sin(a) * L); c.stroke(); }
    paperTex = cv; return cv; };
  P.paperGrain = (ctx, a = 1) => { ctx.save(); ctx.globalAlpha *= a; ctx.drawImage(getPaper(), 0, 0); ctx.restore(); };
  // the printed plate: a carved ink frame around every picture, like a page in an almanac
  let frameTex = null;
  P.plate = (ctx) => { if (!frameTex) { const cv = document.createElement('canvas'); cv.width = G.W; cv.height = G.H; const c = cv.getContext('2d');
      c.fillStyle = C.paper; c.fillRect(0, 0, G.W, G.H); c.globalCompositeOperation = 'destination-out'; P.rRect(30, 26, G.W - 60, G.H - 52, 909, 2.5)(c); c.fill(); c.globalCompositeOperation = 'source-over';
      c.strokeStyle = C.ink; c.lineWidth = 7; P.rRect(30, 26, G.W - 60, G.H - 52, 909, 2.5)(c); c.stroke(); frameTex = cv; }
    ctx.drawImage(frameTex, 0, 0); P.paperGrain(ctx, 0.9); };

  // ---------- backgrounds ----------
  P.bgPaper = (ctx, t, { color = C.paper } = {}) => { ctx.fillStyle = color; ctx.fillRect(-400, -400, G.W + 800, G.H + 800); };
  P.bgInk = (ctx, t, { color = C.night, stars = 0, seed = 5 } = {}) => { ctx.fillStyle = color; ctx.fillRect(-400, -400, G.W + 800, G.H + 800);
    P.gouges(ctx, [0, 0, G.W, G.H], { col: P.mix(color, C.paper, 0.08), wd: 2, gap: 30, cover: 0.35, seed, ang: -0.05, len: [0.03, 0.1] }); if (stars) P.stars(ctx, t, stars, seed); };
  // banded woodcut sky: colour bands with wavy carved seams (drift slowly)
  P.bandSky = (ctx, t, cols, { y0 = 0, y1 = G.H, seed = 4, drift = 1 } = {}) => {
    const n = cols.length; const bh = (y1 - y0) / n;
    ctx.fillStyle = cols[0]; ctx.fillRect(-400, y0 - 400, G.W + 800, y1 - y0 + 800);
    for (let i = 1; i < n; i++) { const yb = y0 + i * bh; const pts = [[-400, y1 + 400]]; for (let x = -400; x <= G.W + 400; x += 40) pts.push([x, yb + Math.sin(x * 0.006 + i * 1.7 + t * 0.15 * drift) * 14 + Math.sin(x * 0.017 + i) * 5]); pts.push([G.W + 400, y1 + 400]);
      P.fill(ctx, P.path(pts), cols[i]);
      ctx.save(); ctx.strokeStyle = P.mix(cols[i - 1], C.paper, 0.35); ctx.lineWidth = 3; ctx.globalAlpha = 0.5; ctx.setLineDash([30 + i * 7, 22]); ctx.lineDashOffset = -t * 8 * drift; ctx.beginPath(); pts.slice(1, -1).forEach((p, j) => (j ? ctx.lineTo(p[0], p[1] - 10) : ctx.moveTo(p[0], p[1] - 10))); ctx.stroke(); ctx.restore(); }
  };
  P.stars = (ctx, t, n = 60, seed = 9, { y1 = G.H * 0.7, a = 1 } = {}) => { ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = C.snow;
    for (let i = 0; i < n; i++) { const x = H(i, seed) * G.W, y = H(i, seed + 1) * y1, s = 2 + H(i, seed + 2) * 5; const tw = 0.6 + 0.4 * Math.sin(t * (1 + H(i, seed + 3) * 2) + i);
      ctx.globalAlpha = a * tw; ctx.beginPath(); ctx.moveTo(x, y - s * 1.6); ctx.lineTo(x + s * 0.35, y); ctx.lineTo(x, y + s * 1.6); ctx.lineTo(x - s * 0.35, y); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.moveTo(x - s * 1.6, y); ctx.lineTo(x, y + s * 0.3); ctx.lineTo(x + s * 1.6, y); ctx.lineTo(x, y - s * 0.3); ctx.closePath(); ctx.fill(); }
    ctx.restore(); };
  P.snowfall = (ctx, t, { n = 70, seed = 11, a = 1, speed = 1 } = {}) => { ctx.save(); ctx.fillStyle = C.snow; for (let i = 0; i < n; i++) { const sp = (30 + 50 * H(i, seed)) * speed; const x = (H(i, seed + 1) * (G.W + 100) + Math.sin(t * 0.8 + i) * 20) % (G.W + 100); const y = ((H(i, seed + 2) * (G.H + 60) + t * sp) % (G.H + 60)) - 30; const r = 2.5 + 3.5 * H(i, seed + 3);
      ctx.globalAlpha = a * (0.7 + 0.3 * H(i, seed + 4)); P.rCirc(x, y, r, i, 0.8)(ctx); ctx.fill(); } ctx.restore(); };
  // rolling hills with carved furrows
  P.hills = (ctx, t, y, { color = C.green2, seed = 3, amp = 40, freq = 0.004, gouge = true, a = 1 } = {}) => {
    const pts = [[-400, G.H + 400]]; for (let x = -400; x <= G.W + 400; x += 30) pts.push([x, y - amp * (0.5 + 0.5 * Math.sin(x * freq + seed)) - amp * 0.4 * Math.sin(x * freq * 2.7 + seed * 2)]); pts.push([G.W + 400, G.H + 400]);
    const p = P.path(pts); P.block(ctx, p, color, { a, gouge: gouge ? { col: P.mix(color, C.paper, 0.35), wd: 2.6, gap: 18, ang: 0.08, cover: 0.55, seed, len: [0.1, 0.35] } : null, bbox: [-100, y - amp * 2, G.W + 200, G.H - y + amp * 2] });
  };

  // ---------- film helpers ----------
  P.talk = (t) => { const s = S && S.MOUTH; if (!s) return 0; const c = s.charCodeAt(Math.round(t * S.FPS)); return c >= 48 && c <= 57 ? (c - 48) / 9 : 0; };
  P.shot = (at, draw, o = {}) => { (globalThis.SHOTS = globalThis.SHOTS || []).push(Object.assign({ at, draw }, o)); };
  P.push = (ctx, u, cx = G.W / 2, cy = G.H / 2, amt = 0.03) => { const s = 1 + amt * ease.inOutQuad(clamp(u)); ctx.translate(cx, cy); ctx.scale(s, s); ctx.translate(-cx, -cy); };
  P.shake = (ctx, t, t0, amp = 5, dur = 0.25) => { const a = (t - t0) / dur; if (a < 0 || a > 1) return; const k = (1 - a) * amp; ctx.translate(Math.sin(t * 90) * k, Math.cos(t * 77) * k); };
  P.cam = (ctx, t, t0, t1, A, B, e = P.eio) => { const k = e((t - t0) / Math.max(0.01, t1 - t0)); const x = lerp(A.x, B.x, k), y = lerp(A.y, B.y, k), z = lerp(A.z, B.z, k);
    ctx.translate(G.W / 2, G.H / 2); ctx.scale(z, z); ctx.translate(-x, -y); return { x, y, z }; };
  globalThis.P = P;
})();
