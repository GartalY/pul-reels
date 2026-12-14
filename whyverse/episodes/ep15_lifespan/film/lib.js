// Whyverse ep15 — ART DECO look. Base library: pure functions of their args + t.
// Deep midnight navy / teal grounds, gold-foil line work (gradient gold, double rules), sunburst rays that turn very slowly,
// stepped (ziggurat) corners, fans and chevrons, cream panels with gold borders, coral + jade accents.
// Type: Limelight (Deco display) + Josefin Sans (geometric). Nothing boils (FEEDBACK 2026-11-04); shake only on real impacts.
(function () {
  const G = globalThis.G, U = globalThis.U, Data = globalThis.Data, S = globalThis.SCORE;
  const { clamp, lerp, ease } = U;
  const P = {};
  const C = P.C = {
    night: '#0D1626', navy: '#14213A', navy2: '#1D2E4F', navy3: '#2A3F66', teal: '#103A40', teal2: '#18545B', jade: '#3E9A86', jade2: '#2B7766',
    gold: '#D7B25E', gold2: '#F1D892', gold3: '#A9823A', gold4: '#6F5426', cream: '#F3EAD3', cream2: '#E4D6B4', ivory: '#FBF6E9',
    coral: '#E0715A', coral2: '#B9503D', rose: '#E9A28C', ink: '#141B2C', blue: '#5C8FC4', sky: '#9CC3E6', plum: '#5B3F6E', grey: '#8D93A3', red: '#C9473B',
  };
  P.FT = { deco: 'Limelight', sans: 'Josefin' };
  const pop = P.pop = (t, t0, d = 0.32, s = 1.7) => (t < t0 ? 0 : ease.outBack(clamp((t - t0) / d), s));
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

  // ---------- paths ----------
  P.path = (pts, closed = true) => (c) => { c.beginPath(); pts.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); if (closed) c.closePath(); };
  // stepped (ziggurat) corner rectangle: each corner cut in `steps` square notches of size s
  P.stepPts = (x, y, w, h, s = 14, steps = 2) => {
    const pts = []; const q = s;
    const corner = (cx, cy, dx, dy, first) => { // walk a stepped corner; dx,dy = direction into the shape
      const out = []; for (let i = 0; i <= steps; i++) { out.push([cx + dx * q * i, cy + dy * q * (steps - i)]); if (i < steps) out.push([cx + dx * q * (i + 1), cy + dy * q * (steps - i)]); }
      return first ? out : out; };
    // top-left: from (x, y+steps*q) going up/right
    for (let i = 0; i <= steps; i++) { pts.push([x + q * i, y + q * (steps - i)]); if (i < steps) pts.push([x + q * (i + 1), y + q * (steps - i)]); }
    for (let i = 0; i <= steps; i++) { pts.push([x + w - q * (steps - i), y + q * i]); if (i < steps) pts.push([x + w - q * (steps - i), y + q * (i + 1)]); }
    for (let i = 0; i <= steps; i++) { pts.push([x + w - q * i, y + h - q * (steps - i)]); if (i < steps) pts.push([x + w - q * (i + 1), y + h - q * (steps - i)]); }
    for (let i = 0; i <= steps; i++) { pts.push([x + q * (steps - i), y + h - q * i]); if (i < steps) pts.push([x + q * (steps - i), y + h - q * (i + 1)]); }
    void corner; return pts;
  };
  P.stepRect = (x, y, w, h, s = 14, steps = 2) => P.path(P.stepPts(x, y, w, h, s, steps));
  P.rrect = (x, y, w, h, r = 18) => (c) => { c.beginPath(); c.roundRect ? c.roundRect(x, y, w, h, r) : c.rect(x, y, w, h); };

  // ---------- gold foil ----------
  P.goldGrad = (ctx, x0, y0, x1, y1, light = 1) => { const g = ctx.createLinearGradient(x0, y0, x1, y1);
    g.addColorStop(0, P.mix(C.gold3, C.gold2, 0.2 * light)); g.addColorStop(0.35, P.mix(C.gold, C.gold2, 0.6 * light)); g.addColorStop(0.5, C.gold2); g.addColorStop(0.65, C.gold); g.addColorStop(1, C.gold3); return g; };
  P.fill = (ctx, path, color, a = 1) => { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = color; path(ctx); ctx.fill(); ctx.restore(); };
  P.stroke = (ctx, path, color, lw = 6, a = 1, dash = null) => { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = color; ctx.lineWidth = lw; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; if (dash) ctx.setLineDash(dash); path(ctx); ctx.stroke(); ctx.restore(); };
  P.circ = (ctx, x, y, r, color, a = 1) => { if (r <= 0) return; P.fill(ctx, (c) => { c.beginPath(); c.arc(x, y, r, 0, 6.2832); }, color, a); };
  P.ringL = (ctx, x, y, r, color, lw = 4, a = 1) => { if (r <= 0) return; P.stroke(ctx, (c) => { c.beginPath(); c.arc(x, y, r, 0, 6.2832); }, color, lw, a); };
  P.line = (ctx, x0, y0, x1, y1, color = C.gold, lw = 6, a = 1, k = 1, dash = null) => { if (k <= 0.001) return; P.stroke(ctx, (c) => { c.beginPath(); c.moveTo(x0, y0); c.lineTo(lerp(x0, x1, k), lerp(y0, y1, k)); }, color, lw, a, dash); };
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
  P.ring = (ctx, x, y, t, t0, { r = 110, color = C.gold2, dur = 0.7, lw = 6 } = {}) => {
    const a = (t - t0) / dur; if (a < 0 || a > 1) return; ctx.save(); ctx.globalAlpha *= (1 - a) * 0.9; ctx.strokeStyle = color; ctx.lineWidth = lw * (1 - a) + 1.5; ctx.beginPath(); ctx.arc(x, y, r * ease.outCubic(a), 0, 7); ctx.stroke(); ctx.restore();
  };
  // four-point Deco star
  P.star4 = (ctx, x, y, s, color = C.gold2, a = 1, rot = 0) => { if (s <= 0.1) return; P.fill(ctx, (c) => { c.save(); c.translate(x, y); c.rotate(rot); c.beginPath(); c.moveTo(0, -s); c.lineTo(s * 0.22, -s * 0.22); c.lineTo(s, 0); c.lineTo(s * 0.22, s * 0.22); c.lineTo(0, s); c.lineTo(-s * 0.22, s * 0.22); c.lineTo(-s, 0); c.lineTo(-s * 0.22, -s * 0.22); c.closePath(); c.restore(); }, color, a); };
  // sparkle burst on a hit (geometric stars + short rays)
  P.sparkle = (ctx, x, y, t, t0, { n = 10, r = 130, colors = [C.gold2, C.cream, C.coral], seed = 1 } = {}) => {
    const a = t - t0; if (a < 0 || a > 0.7) return; const k = a / 0.7;
    for (let i = 0; i < n; i++) { const ang = (i / n) * 6.283 + H(i, seed) * 0.4, d = r * ease.outCubic(k) * (0.55 + 0.6 * H(i, seed + 1));
      const px = x + Math.cos(ang) * d, py = y + Math.sin(ang) * d; P.star4(ctx, px, py, (6 + 10 * H(i, seed + 2)) * (1 - k * 0.7), colors[i % colors.length], 1 - k, k * 2); }
    P.ring(ctx, x, y, t, t0, { r: r * 0.9, color: C.gold2, dur: 0.6, lw: 4 });
  };
  P.glow = (ctx, x, y, r, color = C.gold2, a = 1) => { if (a <= 0.005 || r <= 1) return; const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, P.rgba(color, 0.42 * a)); g.addColorStop(0.5, P.rgba(color, 0.12 * a)); g.addColorStop(1, P.rgba(color, 0)); ctx.save(); ctx.fillStyle = g; ctx.fillRect(x - r, y - r, r * 2, r * 2); ctx.restore(); };

  // ---------- Deco ornaments ----------
  // sunburst: alternating rays from (x,y); rot turns slowly with t
  P.sunburst = (ctx, x, y, r0, r1, { n = 36, col = C.gold, a = 0.12, rot = 0, a0 = 0, a1 = 6.2832 } = {}) => {
    if (a <= 0.005) return; ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = col; const span = (a1 - a0) / n;
    for (let i = 0; i < n; i += 2) { const s = a0 + rot + i * span, e = s + span; ctx.beginPath(); ctx.moveTo(x + Math.cos(s) * r0, y + Math.sin(s) * r0); ctx.lineTo(x + Math.cos(s) * r1, y + Math.sin(s) * r1); ctx.lineTo(x + Math.cos(e) * r1, y + Math.sin(e) * r1); ctx.lineTo(x + Math.cos(e) * r0, y + Math.sin(e) * r0); ctx.closePath(); ctx.fill(); }
    ctx.restore(); };
  // a Deco fan (half disc with ribs + concentric arcs)
  P.fan = (ctx, x, y, r, { col = C.gold, a = 1, k = 1, ribs = 9, up = true, fill = null, lw = 4 } = {}) => {
    if (k <= 0.01 || a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); if (!up) ctx.scale(1, -1);
    const R = r * k; if (fill) { ctx.fillStyle = fill; ctx.beginPath(); ctx.moveTo(-R, 0); ctx.arc(0, 0, R, Math.PI, 0); ctx.closePath(); ctx.fill(); }
    ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.lineCap = 'round';
    for (const f of [1, 0.72, 0.44]) { ctx.beginPath(); ctx.arc(0, 0, R * f, Math.PI, 0); ctx.stroke(); }
    for (let i = 0; i <= ribs; i++) { const an = Math.PI + (i / ribs) * Math.PI; ctx.beginPath(); ctx.moveTo(Math.cos(an) * R * 0.2, Math.sin(an) * R * 0.2); ctx.lineTo(Math.cos(an) * R, Math.sin(an) * R); ctx.stroke(); }
    ctx.beginPath(); ctx.moveTo(-R, 0); ctx.lineTo(R, 0); ctx.stroke(); ctx.restore(); };
  P.chevrons = (ctx, x, y, w, { n = 5, col = C.gold, a = 0.6, h = 16, lw = 3, t = 0 } = {}) => { ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = col; ctx.lineWidth = lw; const dx = w / n;
    for (let i = 0; i < n; i++) { const xx = x - w / 2 + i * dx + dx / 2; ctx.beginPath(); ctx.moveTo(xx - dx * 0.35, y - h / 2); ctx.lineTo(xx, y + h / 2); ctx.lineTo(xx + dx * 0.35, y - h / 2); ctx.stroke(); } ctx.restore(); };
  // a horizontal Deco rule: line — diamond — line
  P.rule = (ctx, x, y, w, { col = C.gold, a = 1, k = 1, lw = 3 } = {}) => { if (k <= 0.01) return; const hw = (w / 2) * k; P.line(ctx, x - hw, y, x - 18, y, col, lw, a); P.line(ctx, x + 18, y, x + hw, y, col, lw, a);
    P.fill(ctx, P.path([[x, y - 11], [x + 11, y], [x, y + 11], [x - 11, y]]), col, a); P.line(ctx, x - hw, y + 9, x - hw * 0.55, y + 9, col, lw * 0.6, a * 0.7); P.line(ctx, x + hw * 0.55, y + 9, x + hw, y + 9, col, lw * 0.6, a * 0.7); };
  // panel: stepped-corner card with a fill and a double gold border
  P.panel = (ctx, x, y, w, h, { fill = C.cream, line = C.gold, k = 1, a = 1, shadow = 0.25, step = 12, lw = 4, inner = true } = {}) => {
    if (k <= 0.01 || a <= 0) return; ctx.save(); ctx.globalAlpha *= a * clamp(k * 1.4); ctx.translate(x + w / 2, y + h / 2); ctx.scale(k, k); const X = -w / 2, Y = -h / 2;
    if (shadow) P.fill(ctx, P.stepRect(X + 10, Y + 12, w, h, step, 2), '#000000', shadow);
    P.fill(ctx, P.stepRect(X, Y, w, h, step, 2), fill);
    const gl = P.goldGrad(ctx, X, Y, X + w, Y + h); P.stroke(ctx, P.stepRect(X, Y, w, h, step, 2), gl, lw);
    if (inner) P.stroke(ctx, P.stepRect(X + 10, Y + 10, w - 20, h - 20, step * 0.7, 2), line, 1.6, 0.8);
    ctx.restore(); };

  // ---------- type (static) ----------
  const famOf = (f) => (f === 'deco' ? 'Limelight' : f === 'sans' || f === 'slab' ? 'Josefin' : f || 'Josefin');
  const wOf = (fam, w) => (fam === 'Limelight' ? 400 : (w || 700));
  P.T = (ctx, s, x, y, o = {}) => { const fam = famOf(o.fam || 'deco'); return G.text(ctx, String(s), x, y, Object.assign({ size: 56, color: C.cream, boil: 0, align: 'center' }, o, { fam, weight: wOf(fam, o.weight) })); };
  P.measure = (ctx, s, size, fam = 'deco', w) => { const f = famOf(fam); return G.measure(ctx, String(s), size, f, wOf(f, w)); };
  // gold-foil text: gradient fill
  P.TG = (ctx, s, x, y, { size = 80, fam = 'deco', align = 'center', alpha = 1 } = {}) => { const f = famOf(fam); const w = P.measure(ctx, s, size, fam); const x0 = align === 'center' ? x - w / 2 : align === 'right' ? x - w : x;
    return G.text(ctx, String(s), x, y, { size, fam: f, weight: wOf(f), color: P.goldGrad(ctx, x0, y - size, x0 + w, y), align, boil: 0, alpha }); };
  // words that appear one after another (each fades up with a small lift)
  P.write = (ctx, s, x, y, t, t0, { size = 64, fam = 'deco', color = C.cream, align = 'center', a = 1, t1 = 1e9, stag = 0.07, hl = null, hlColor = C.coral } = {}) => {
    if (t < t0) return; const al = a * fout(t, t1, 0.3); if (al <= 0.01) return;
    const words = s.split(' '); const sp = P.measure(ctx, ' ', size, fam) * 0.9; const ws = words.map((w) => P.measure(ctx, w, size, fam));
    const tw = ws.reduce((p, q) => p + q, 0) + sp * (words.length - 1); let xx = align === 'center' ? x - tw / 2 : align === 'right' ? x - tw : x;
    words.forEach((w, i) => { const k = clamp((t - t0 - i * stag) / 0.22); if (k > 0) { const c = hl && hl.includes(w.replace(/[^A-Za-z0-9%°']/g, '')) ? hlColor : color;
        G.text(ctx, w, xx + ws[i] / 2, y + (1 - ease.outCubic(k)) * 18, { size, fam: famOf(fam), weight: wOf(famOf(fam)), color: c, align: 'center', boil: 0, alpha: al * k }); }
      xx += ws[i] + sp; });
  };
  // Deco plaque: a stepped plate with the word in Limelight, a light sweep crosses it as it lands, sparkles
  P.plaque = (ctx, s, x, y, t, t0, { size = 84, color = C.coral, fg = C.ivory, rot = 0, t1 = 1e9, seed = 0, spark = true, border = true } = {}) => {
    if (t < t0) return; const a = clamp((t - t0) / 0.16), k = lerp(1.3, 1, ease.outCubic(a)) * fout(t, t1, 0.3); if (k <= 0.01) return;
    const w = P.measure(ctx, s, size) + size * 1.0, h = size * 1.45;
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(k, k); ctx.globalAlpha *= clamp(a * 2);
    P.fill(ctx, P.stepRect(-w / 2 + 8, -h / 2 + 10, w, h, 12, 2), '#000000', 0.25);
    P.fill(ctx, P.stepRect(-w / 2, -h / 2, w, h, 12, 2), color);
    if (border) { P.stroke(ctx, P.stepRect(-w / 2, -h / 2, w, h, 12, 2), P.goldGrad(ctx, -w / 2, -h / 2, w / 2, h / 2), 4); P.stroke(ctx, P.stepRect(-w / 2 + 9, -h / 2 + 9, w - 18, h - 18, 8, 2), C.gold2, 1.5, 0.7); }
    G.text(ctx, s, 0, size * 0.36, { size, fam: 'Limelight', weight: 400, color: fg, align: 'center', boil: 0 });
    // light sweep
    const sw = clamp((t - t0 - 0.05) / 0.5); if (sw > 0 && sw < 1) { ctx.save(); P.stepRect(-w / 2, -h / 2, w, h, 12, 2)(ctx); ctx.clip(); const sx = lerp(-w / 2 - 80, w / 2 + 80, sw); const g = ctx.createLinearGradient(sx - 60, 0, sx + 60, 0); g.addColorStop(0, 'rgba(255,250,230,0)'); g.addColorStop(0.5, 'rgba(255,250,230,0.45)'); g.addColorStop(1, 'rgba(255,250,230,0)'); ctx.fillStyle = g; ctx.fillRect(-w, -h, w * 2, h * 2); ctx.restore(); }
    ctx.restore();
    if (spark) P.sparkle(ctx, x, y, t, t0, { r: w * 0.55, seed: s.length + seed });
  };
  // small label chip: rounded dark/cream pill with gold edge
  P.chip = (ctx, s, x, y, t, t0, { size = 34, color = C.cream, fg = C.ink, t1 = 1e9, rot = 0, sub = null, subSize = 24, align = 'center', fam = 'sans', edge = true } = {}) => {
    const k = pop(t, t0) * fout(t, t1, 0.25); if (k <= 0.01) return 0;
    const w = Math.max(P.measure(ctx, s, size, fam), sub ? P.measure(ctx, sub, subSize, 'sans') : 0) + 48, h = size * 1.5 + (sub ? subSize * 1.3 : 0);
    const ox = align === 'left' ? w / 2 : align === 'right' ? -w / 2 : 0;
    ctx.save(); ctx.translate(x + ox, y); ctx.rotate(rot); ctx.scale(k, k); ctx.globalAlpha *= clamp(k * 1.5);
    P.fill(ctx, P.stepRect(-w / 2 + 5, -h / 2 + 6, w, h, 8, 1), '#000000', 0.2);
    P.fill(ctx, P.stepRect(-w / 2, -h / 2, w, h, 8, 1), color); if (edge) P.stroke(ctx, P.stepRect(-w / 2, -h / 2, w, h, 8, 1), C.gold, 3);
    const ty = sub ? -h / 2 + size * 1.12 : size * 0.38;
    G.text(ctx, s, 0, ty, { size, fam: famOf(fam), weight: wOf(famOf(fam)), color: fg, align: 'center', boil: 0 });
    if (sub) G.text(ctx, sub, 0, ty + subSize * 1.25, { size: subSize, fam: 'Josefin', weight: 700, color: P.mix(fg, color, 0.3), align: 'center', boil: 0 });
    ctx.restore(); return w;
  };
  // counter on a Deco plate
  P.counter = (ctx, { x, y, from = 0, to, t, t0, t1, size = 130, color = C.gold2, prefix = '', suffix = '', decimals = 0, sub = '', subSize = 32, card = true, tEnd = 1e9, fmt, fill = C.navy, fg = null, subColor = C.cream }) => {
    const k = pop(t, t0 - 0.25, 0.35) * fout(t, tEnd, 0.3); if (k <= 0.01) return;
    const v = Data.count(t, t0, t1, from, to, ease.outCubic); const f = fmt || ((n) => Data.number(n, { decimals }));
    const str = prefix + f(v) + suffix, strF = prefix + f(to) + suffix; const land = t >= t1 ? Math.exp(-(t - t1) * 8) : 0;
    const w = Math.max(P.measure(ctx, strF, size), sub ? P.measure(ctx, sub, subSize, 'sans') : 0) + 90, h = size * 1.15 + (sub ? subSize * 1.6 : 0);
    ctx.save(); ctx.translate(x, y); const sc = k * (1 + 0.05 * land); ctx.scale(sc, sc); ctx.globalAlpha *= clamp(k * 1.4);
    if (card) P.panel(ctx, -w / 2, -size * 0.98, w, h + 14, { fill, shadow: 0.3 });
    if (fg) G.text(ctx, str, 0, size * 0.1, { size, fam: 'Limelight', weight: 400, color: fg, align: 'center', boil: 0 }); else P.TG(ctx, str, 0, size * 0.1, { size });
    if (sub) G.text(ctx, sub, 0, size * 0.14 + subSize * 1.35, { size: subSize, fam: 'Josefin', weight: 700, color: subColor, align: 'center', boil: 0 });
    ctx.restore();
  };
  P.source = (ctx, s, t, t0, { t1 = 1e9 } = {}) => { const a = P.win(t, t0, t1, 0.4); if (a <= 0) return;
    G.text(ctx, 'Source: ' + s, G.W - 84, G.H - 58, { size: 23, fam: 'Josefin', weight: 700, color: C.cream2, alpha: a * 0.85, align: 'right', boil: 0 }); };
  P.note = (ctx, s, x, y, t, t0, { t1 = 1e9, size = 26, color = C.cream, align = 'center' } = {}) => { const a = P.win(t, t0, t1, 0.3); if (a <= 0) return; G.text(ctx, s, x, y, { size, fam: 'Josefin', weight: 700, color, alpha: a, align, boil: 0 }); };

  // ---------- backgrounds ----------
  // midnight ground with a slow sunburst and faint vertical pinstripes
  P.bgDeco = (ctx, t, { color = C.navy, ray = C.gold, rayA = 0.07, cx = G.W / 2, cy = G.H * 1.05, spin = 0.012, stripes = true, color2 = null } = {}) => {
    const g = ctx.createLinearGradient(0, 0, 0, G.H); g.addColorStop(0, color2 || P.mix(color, '#000000', 0.25)); g.addColorStop(1, color); ctx.fillStyle = g; ctx.fillRect(-400, -400, G.W + 800, G.H + 800);
    P.sunburst(ctx, cx, cy, 120, 2600, { n: 44, col: ray, a: rayA, rot: t * spin });
    if (stripes) { ctx.save(); ctx.globalAlpha = 0.05; ctx.strokeStyle = C.gold2; ctx.lineWidth = 1; ctx.beginPath(); for (let x = 48; x < G.W; x += 48) { ctx.moveTo(x, 0); ctx.lineTo(x, G.H); } ctx.stroke(); ctx.restore(); }
  };
  // cream "paper" ground (for charts) with faint gold rays
  P.bgCream = (ctx, t, { color = C.cream, cx = G.W / 2, cy = -200, rayA = 0.06 } = {}) => {
    ctx.fillStyle = color; ctx.fillRect(-400, -400, G.W + 800, G.H + 800); P.sunburst(ctx, cx, cy, 100, 2600, { n: 52, col: C.gold, a: rayA, rot: t * 0.01 + 0.03 });
  };
  P.stars = (ctx, t, n = 60, seed = 9, { y1 = G.H * 0.75, a = 1 } = {}) => { for (let i = 0; i < n; i++) { const x = H(i, seed) * G.W, y = H(i, seed + 1) * y1, s = 3 + H(i, seed + 2) * 7; const tw = 0.55 + 0.45 * Math.sin(t * (0.8 + H(i, seed + 3) * 1.6) + i);
      P.star4(ctx, x, y, s, i % 4 ? C.cream : C.gold2, a * tw); } };

  // ---------- the frame over every picture: gold double rule with stepped corners (cached) ----------
  let frameTex = null;
  P.frame = (ctx) => { if (!frameTex) { const cv = document.createElement('canvas'); cv.width = G.W; cv.height = G.H; const c = cv.getContext('2d');
      c.fillStyle = C.night; c.fillRect(0, 0, G.W, G.H); c.globalCompositeOperation = 'destination-out'; P.stepRect(26, 22, G.W - 52, G.H - 44, 16, 2)(c); c.fill(); c.globalCompositeOperation = 'source-over';
      c.strokeStyle = P.goldGrad(c, 0, 0, G.W, G.H); c.lineWidth = 5; P.stepRect(26, 22, G.W - 52, G.H - 44, 16, 2)(c); c.stroke();
      c.strokeStyle = C.gold3; c.lineWidth = 1.5; P.stepRect(36, 32, G.W - 72, G.H - 64, 12, 2)(c); c.stroke();
      // little fans at the middle of top and bottom edges
      for (const [y, up] of [[22, false], [G.H - 22, true]]) { c.fillStyle = C.night; c.beginPath(); c.arc(G.W / 2, y, 26, 0, 6.283); c.fill(); P.fan(c, G.W / 2, y, 22, { col: C.gold, up, lw: 2, ribs: 6 }); }
      frameTex = cv; }
    ctx.drawImage(frameTex, 0, 0); };

  // ---------- film helpers ----------
  P.talk = (t) => { const s = S && S.MOUTH; if (!s) return 0; const c = s.charCodeAt(Math.round(t * S.FPS)); return c >= 48 && c <= 57 ? (c - 48) / 9 : 0; };
  P.shot = (at, draw, o = {}) => { (globalThis.SHOTS = globalThis.SHOTS || []).push(Object.assign({ at, draw }, o)); };
  P.push = (ctx, u, cx = G.W / 2, cy = G.H / 2, amt = 0.03) => { const s = 1 + amt * ease.inOutQuad(clamp(u)); ctx.translate(cx, cy); ctx.scale(s, s); ctx.translate(-cx, -cy); };
  P.shake = (ctx, t, t0, amp = 5, dur = 0.25) => { const a = (t - t0) / dur; if (a < 0 || a > 1) return; const k = (1 - a) * amp; ctx.translate(Math.sin(t * 90) * k, Math.cos(t * 77) * k); };
  P.cam = (ctx, t, t0, t1, A, B, e = P.eio) => { const k = e((t - t0) / Math.max(0.01, t1 - t0)); const x = lerp(A.x, B.x, k), y = lerp(A.y, B.y, k), z = lerp(A.z, B.z, k);
    ctx.translate(G.W / 2, G.H / 2); ctx.scale(z, z); ctx.translate(-x, -y); return { x, y, z }; };
  globalThis.P = P;
})();
