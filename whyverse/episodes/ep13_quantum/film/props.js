// Ep13 props — isometric toy objects (screen-space helpers + world-space buildings). Pure functions of their args + t.
(function () {
  const { U, G, P } = globalThis; const { clamp, lerp, ease } = U; const C = P.C; const SQ3 = Math.sqrt(3) / 2;

  // a screen-space iso cube centred at (x, y) (centre of the top face), edge s px; label drawn on its front
  P.cube = (ctx, x, y, s, color, { k = 1, a = 1, label = null, lsize = null, lcolor = C.wht, glow = 0, h = 1 } = {}) => {
    if (k <= 0.01 || a <= 0.01) return; const sc = ease.outBack(clamp(k), 1.7); const u = s * sc * 0.82; const V = { ox: x, oy: y + u * h * 0.5, u };
    ctx.save(); ctx.globalAlpha *= a; P.box(ctx, V, -0.5, -0.5, 0, 1, 1, h, color, { shadow: 0, glow, edge: true }); ctx.restore();
    if (label != null) { const ls = (lsize || s * 0.5) * sc; G.text(ctx, String(label), x + 3, y + ls * 0.36 + 4, { size: ls, fam: 'Bungee', weight: 400, color: 'rgba(5,10,30,0.45)', align: 'center', boil: 0, alpha: a }); G.text(ctx, String(label), x, y + ls * 0.36, { size: ls, fam: 'Bungee', weight: 400, color: lcolor, align: 'center', boil: 0, alpha: a }); }
  };
  // a glowing data packet (small cube)
  P.packet = (ctx, x, y, s, color = C.sky, a = 1) => { if (a <= 0.01) return; P.glow(ctx, x, y, s * 2.4, color, a * 0.8); P.cube(ctx, x, y, s, color, { a }); };

  // padlock (2.5D with an extruded side): open 0..1 lifts + swings the shackle; label on the body
  P.lock = (ctx, x, y, s, t, { open = 0, color = C.gold, k = 1, a = 1, label = null, lsize = 46, glow = 0, crack = 0, rot = 0 } = {}) => {
    if (k <= 0.01 || a <= 0.01) return; const sc = s * ease.outBack(clamp(k), 1.6);
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(sc, sc); ctx.globalAlpha *= a * clamp(k * 2);
    if (glow) P.glow(ctx, 0, -40, 260, color, glow);
    const dk = P.shade(color, -0.38);
    // shackle
    ctx.save(); const lift = 46 * clamp(open); ctx.translate(55, -30 - lift); ctx.rotate(-0.5 * clamp((open - 0.5) * 2)); ctx.translate(-55, 0);
    ctx.lineCap = 'butt'; ctx.strokeStyle = '#4A5478'; ctx.lineWidth = 34; ctx.beginPath(); ctx.moveTo(-55 + 5, 10); ctx.lineTo(-55 + 5, -70); ctx.arc(5, -70, 60, Math.PI, 0); ctx.lineTo(65, 10); ctx.stroke();
    ctx.strokeStyle = C.steel2; ctx.lineWidth = 26; ctx.beginPath(); ctx.moveTo(-55, 10); ctx.lineTo(-55, -70); ctx.arc(0, -70, 55, Math.PI, 0); ctx.lineTo(55, 10); ctx.stroke();
    ctx.strokeStyle = 'rgba(255,255,255,0.5)'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(-62, 0); ctx.lineTo(-62, -70); ctx.stroke();
    ctx.restore();
    // body
    P.rect(ctx, -105 + 14, -30 + 14, 210, 170, 26, dk); P.rect(ctx, -105, -30, 210, 170, 26, color);
    ctx.save(); ctx.globalAlpha *= 0.35; P.rect(ctx, -95, -22, 190, 16, 8, '#FFFFFF'); ctx.restore();
    if (label) G.text(ctx, label, 0, 72, { size: lsize, fam: 'Bungee', weight: 400, color: C.ink, align: 'center', boil: 0 });
    else { P.circ(ctx, 0, 40, 18, C.ink); P.rect(ctx, -7, 46, 14, 40, 5, C.ink); }
    if (crack > 0) { ctx.strokeStyle = C.ink; ctx.lineWidth = 6; ctx.lineJoin = 'round'; P.trace(ctx, [[-60, -30], [-30, 20], [-48, 60], [-10, 100], [-20, 140]], crack, C.ink, 6); }
    ctx.restore();
  };

  // a bitcoin-like coin: gold disc with a "B" and two ticks; spin squashes it horizontally
  P.coin = (ctx, x, y, r, t, { spin = 0, k = 1, a = 1, color = C.gold, sym = true } = {}) => {
    if (k <= 0.01 || a <= 0.01) return; const sc = ease.outBack(clamp(k), 1.6); const sx = Math.cos(spin);
    ctx.save(); ctx.translate(x, y); ctx.scale(sc, sc); ctx.globalAlpha *= a;
    P.ell(ctx, 0, r * 0.12, Math.abs(sx) * r + 4, r, P.shade(color, -0.4)); P.ell(ctx, 0, 0, Math.abs(sx) * r, r, color);
    P.ell(ctx, 0, 0, Math.abs(sx) * r * 0.78, r * 0.78, 'rgba(0,0,0,0)', { stroke: P.shade(color, -0.25), lw: r * 0.06 });
    if (sym && Math.abs(sx) > 0.3) { ctx.save(); ctx.scale(sx, 1); G.text(ctx, 'B', 0, r * 0.36, { size: r * 1.0, fam: 'Inter', weight: 800, color: P.shade(color, -0.45), align: 'center', boil: 0 });
      ctx.fillStyle = P.shade(color, -0.45); ctx.fillRect(-r * 0.14, -r * 0.62, r * 0.09, r * 0.22); ctx.fillRect(r * 0.03, -r * 0.62, r * 0.09, r * 0.22); ctx.fillRect(-r * 0.14, r * 0.42, r * 0.09, r * 0.2); ctx.fillRect(r * 0.03, r * 0.42, r * 0.09, r * 0.2); ctx.restore(); }
    ctx.restore();
  };

  // world-space buildings (V = projection). k grows them up from the ground.
  P.house = (ctx, V, i, j, color = C.sky, k = 1, o = {}) => { if (k <= 0.01) return; P.box(ctx, V, i, j, 0, 2, 2, 1.6, color, { k });
    if (k > 0.98) { const p = (a, b, c) => P.pj(V, a, b, c); const z = 1.6;
      P.polyF(ctx, [p(i + 2, j, z), p(i + 2, j + 2, z), p(i + 2, j + 1, z + 1.1)], P.shade(o.roof || C.acc, -0.35));
      P.polyF(ctx, [p(i, j + 2, z), p(i + 2, j + 2, z), p(i + 2, j + 1, z + 1.1), p(i, j + 1, z + 1.1)], o.roof || C.acc);
      const w = P.pj(V, i + 1, j + 2, 0.5); P.rect(ctx, w[0] - 12, w[1] - 30, 24, 30, 3, o.lit ? C.gold : P.shade(color, -0.45)); } };
  P.tower = (ctx, V, i, j, h, color, t, { k = 1, w = 1.6, seed = 1, lit = 0.6 } = {}) => {
    if (k <= 0.01) return; P.box(ctx, V, i, j, 0, w, w, h, color, { k });
    const hh = h * clamp(k); for (let z = 0.5; z < hh - 0.3; z += 0.7) for (let q = 0; q < 2; q++) { const on = U.hash(Math.floor(z * 3) + q * 17, seed + Math.floor(t * 0.3)) < lit;
      const p = P.pj(V, i + 0.4 + q * 0.7, j + w, z); ctx.fillStyle = on ? 'rgba(242,184,75,0.9)' : 'rgba(5,10,30,0.4)'; ctx.fillRect(p[0] - 9, p[1] - 14, 12, 12); }
  };
  P.server = (ctx, V, i, j, t, { k = 1, color = '#2B3A78', h = 3, seed = 1 } = {}) => {
    if (k <= 0.01) return; P.box(ctx, V, i, j, 0, 1.4, 1.4, h, color, { k }); const hh = h * clamp(k);
    for (let z = 0.4; z < hh - 0.2; z += 0.5) { const a = P.pj(V, i + 0.15, j + 1.4, z), b = P.pj(V, i + 1.25, j + 1.4, z); ctx.strokeStyle = 'rgba(255,255,255,0.15)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke();
      const on = U.hash(Math.floor(t * 4 + z * 7), seed) > 0.4; const l = P.pj(V, i + 1.1, j + 1.4, z + 0.18); P.circ(ctx, l[0], l[1], 4, on ? C.mint : 'rgba(123,211,168,0.25)'); }
  };
  P.bank = (ctx, V, i, j, { k = 1, color = C.wht } = {}) => {
    if (k <= 0.01) return; P.box(ctx, V, i, j, 0, 3.4, 2.4, 0.4, P.shade(color, -0.15), { k: clamp(k * 3) });
    const ck = clamp(k * 2 - 0.5); for (let q = 0; q < 4; q++) P.box(ctx, V, i + 0.3 + q * 0.85, j + 1.8, 0.4, 0.4, 0.4, 1.6, color, { k: ck, shadow: 0 });
    P.box(ctx, V, i, j, 0.4, 3.4, 1.7, 1.6, P.shade(color, -0.2), { k: ck, shadow: 0 });
    if (k > 0.98) { const p = (a, b, c) => P.pj(V, a, b, c); P.box(ctx, V, i - 0.1, j - 0.1, 2.0, 3.6, 2.6, 0.3, color, { shadow: 0 });
      P.polyF(ctx, [p(i - 0.1, j + 2.5, 2.3), p(i + 3.5, j + 2.5, 2.3), p(i + 1.7, j + 2.5, 3.1)], P.shade(color, -0.05)); }
  };

  // a phone (screen-space), with optional chat bubbles
  P.phone = (ctx, x, y, s, t, { k = 1, screen = '#18275E', lines = [], tilt = -0.06 } = {}) => {
    if (k <= 0.01) return; const sc = s * ease.outBack(clamp(k), 1.5); ctx.save(); ctx.translate(x, y); ctx.rotate(tilt); ctx.scale(sc, sc);
    P.rect(ctx, -95 + 12, -190 + 12, 190, 380, 30, '#070C24'); P.rect(ctx, -95, -190, 190, 380, 30, '#2A3460'); P.rect(ctx, -82, -170, 164, 330, 18, screen);
    lines.forEach((ln, i) => { const kk = clamp(ln.k == null ? 1 : ln.k); if (kk <= 0) return; const w = ln.w || 110; const xx = ln.me ? 70 - w : -70; P.rect(ctx, xx, -140 + i * 64, w * kk, 44, 14, ln.color || (ln.me ? C.sky : '#E8ECF8')); });
    ctx.restore();
  };
  // a wave line (sine) between x0 and x0 + w
  P.wave = (ctx, x0, y, w, amp, freq, phase, color, { lw = 6, a = 1, k = 1, env = null } = {}) => {
    if (a <= 0.01 || k <= 0.001) return; ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = color; ctx.lineWidth = lw; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath();
    const n = Math.max(8, Math.round(w * k / 6)); for (let q = 0; q <= n; q++) { const x = x0 + (w * k) * q / n; const e = env ? env(q / n) : 1; const yy = y + Math.sin((x - x0) / w * freq * 6.283 + phase) * amp * e; q ? ctx.lineTo(x, yy) : ctx.moveTo(x, yy); }
    ctx.stroke(); ctx.restore();
  };
  // a wall of digits (a giant number), rows of monospace-ish digits that scroll in
  P.digits = (ctx, x, y, w, rows, t, t0, { size = 30, color = C.sky, seed = 3, a = 1, speed = 40, hi = -1 } = {}) => {
    if (a <= 0.01 || t < t0) return; const cw = size * 0.68, per = Math.floor(w / cw); ctx.save(); ctx.globalAlpha *= a;
    ctx.beginPath(); ctx.rect(x - 10, y - size, w + 20, rows * size * 1.25 + 10); ctx.clip();
    const shown = Math.floor((t - t0) * speed);
    for (let r = 0; r < rows; r++) { let s = ''; for (let q = 0; q < per; q++) { const idx = r * per + q; if (idx > shown) break; s += String(Math.floor(U.hash(idx, seed) * 10)); }
      G.text(ctx, s, x, y + r * size * 1.25, { size, fam: 'Bungee', weight: 400, color: r === hi ? C.gold : color, align: 'left', boil: 0, alpha: 0.85 }); }
    ctx.restore();
  };
  // the quantum "chandelier" fridge: stacked gold plates linked by rods and coils, frost glow
  P.fridge = (ctx, x, y, s, t, { k = 1, frost = 0.6, chip = true } = {}) => {
    if (k <= 0.01) return; const sc = s * ease.outBack(clamp(k), 1.3); ctx.save(); ctx.translate(x, y); ctx.scale(sc, sc);
    P.glow(ctx, 0, 120, 360, C.sky, frost * (0.7 + 0.15 * Math.sin(t * 2)));
    const plates = [[-360, 220], [-210, 190], [-70, 160], [60, 130], [180, 100]];
    for (let q = 0; q < plates.length - 1; q++) { const [y0, w0] = plates[q], [y1] = plates[q + 1]; for (const sx of [-0.7, -0.25, 0.25, 0.7]) { P.rect(ctx, sx * w0 / 2 - 5, y0, 10, y1 - y0, 4, '#B98B3A'); }
      // coils
      ctx.strokeStyle = '#D9A24A'; ctx.lineWidth = 4; ctx.beginPath(); for (let z = 0; z <= 30; z++) { const yy = lerp(y0 + 14, y1 - 6, z / 30); const xx = w0 * 0.12 + Math.sin(z * 1.2 + t * 0.6) * 12; z ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); } ctx.stroke(); }
    for (const [yy, w] of plates) { P.ell(ctx, 0, yy + 8, w / 2, 16, '#8C6420'); P.ell(ctx, 0, yy, w / 2, 16, C.gold); P.ell(ctx, -w * 0.12, yy - 3, w * 0.25, 5, 'rgba(255,255,255,0.35)'); }
    if (chip) { P.rect(ctx, -40, 120, 80, 50, 6, '#2B3A78'); for (let q = 0; q < 4; q++) P.circ(ctx, -24 + q * 16, 145, 4, q % 2 ? C.sky : C.mint); }
    // frost sparkles
    for (let q = 0; q < 14; q++) { const ph = (t * 0.4 + U.hash(q, 4)) % 1; const xx = (U.hash(q, 5) - 0.5) * 320, yy = 200 - ph * 520; ctx.globalAlpha = Math.sin(ph * Math.PI) * frost; P.circ(ctx, xx, yy, 3, '#E8F6FF'); }
    ctx.restore();
  };
  // a qubit: a glowing sphere with an arrow that can point anywhere (Bloch-ish), phase = wave inside
  P.qubit = (ctx, x, y, r, t, { k = 1, ang = 0.6, color = C.violet, a = 1 } = {}) => {
    if (k <= 0.01 || a <= 0.01) return; const sc = ease.outBack(clamp(k), 1.6); ctx.save(); ctx.translate(x, y); ctx.scale(sc, sc); ctx.globalAlpha *= a;
    P.glow(ctx, 0, 0, r * 2.2, color, 0.9); const g = ctx.createRadialGradient(-r * 0.35, -r * 0.35, r * 0.1, 0, 0, r); g.addColorStop(0, P.shade(color, 0.5)); g.addColorStop(1, P.shade(color, -0.2)); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, r, 0, 7); ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.35)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(0, 0, r, r * 0.3, 0, 0, 7); ctx.stroke();
    const ax = Math.sin(ang) * r * 0.85, ay = -Math.cos(ang) * r * 0.85; P.arrow(ctx, 0, 0, ax, ay, { color: '#FFFFFF', lw: 6, head: 18 });
    G.text(ctx, '0', 0, -r - 14, { size: r * 0.38, fam: 'Bungee', weight: 400, color: 'rgba(255,255,255,0.75)', align: 'center', boil: 0 }); G.text(ctx, '1', 0, r + r * 0.45, { size: r * 0.38, fam: 'Bungee', weight: 400, color: 'rgba(255,255,255,0.75)', align: 'center', boil: 0 });
    ctx.restore();
  };
  // a document / file block (screen-space), with a title strip
  P.doc = (ctx, x, y, s, t, { k = 1, title = 'FILE', color = C.wht, strip = C.acc, rot = 0, a = 1 } = {}) => {
    if (k <= 0.01 || a <= 0.01) return; const sc = s * ease.outBack(clamp(k), 1.6); ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(sc, sc); ctx.globalAlpha *= a;
    P.blockRect(ctx, -90, -120, 180, 240, color, 12, 12); P.rect(ctx, -90, -120, 180, 54, 12, strip);
    G.text(ctx, title, 0, -82, { size: 28, fam: 'Inter', weight: 800, color: C.wht, align: 'center', boil: 0 });
    for (let q = 0; q < 5; q++) P.rect(ctx, -66, -40 + q * 30, 132 - (q % 3) * 26, 12, 6, 'rgba(20,32,74,0.25)');
    ctx.restore();
  };
  // headphones icon
  P.headphones = (ctx, x, y, s, k = 1, color = C.sky) => { if (k <= 0.01) return; P.at(ctx, x, y, s * ease.outBack(clamp(k), 1.6), 0, () => {
    ctx.strokeStyle = P.shade(color, -0.3); ctx.lineWidth = 22; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(0, 0, 90, Math.PI * 1.05, Math.PI * 1.95); ctx.stroke();
    for (const sx of [-1, 1]) { P.rect(ctx, sx * 92 - 30 + 6, -10 + 6, 60, 90, 20, P.shade(color, -0.4)); P.rect(ctx, sx * 92 - 30, -10, 60, 90, 20, color); } }); };
  // shield
  P.shield = (ctx, x, y, s, k = 1, color = C.teal, label = null) => { if (k <= 0.01) return; P.at(ctx, x, y, s * ease.outBack(clamp(k), 1.6), 0, () => {
    const pts = [[0, -120], [100, -80], [92, 30], [0, 120], [-92, 30], [-100, -80]]; ctx.save(); ctx.translate(10, 12); P.polyF(ctx, pts, P.shade(color, -0.45)); ctx.restore(); P.polyF(ctx, pts, color);
    P.polyF(ctx, [[0, -100], [78, -68], [72, 24], [0, 98]], P.shade(color, 0.18)); if (label) G.text(ctx, label, 0, 22, { size: 54, fam: 'Bungee', weight: 400, color: C.wht, align: 'center', boil: 0 }); }); };
  // a little clock face
  P.clock = (ctx, x, y, r, t, { k = 1, speed = 1, color = C.wht } = {}) => { if (k <= 0.01) return; P.at(ctx, x, y, ease.outBack(clamp(k), 1.6), 0, () => {
    P.circ(ctx, 8, 10, r, P.shade(color, -0.45)); P.circ(ctx, 0, 0, r, color); for (let q = 0; q < 12; q++) { const a = q / 12 * 6.283; P.circ(ctx, Math.sin(a) * r * 0.8, -Math.cos(a) * r * 0.8, r * 0.04, C.ink); }
    P.line(ctx, 0, 0, Math.sin(t * speed) * r * 0.7, -Math.cos(t * speed) * r * 0.7, C.acc, r * 0.07); P.line(ctx, 0, 0, Math.sin(t * speed / 12) * r * 0.45, -Math.cos(t * speed / 12) * r * 0.45, C.ink, r * 0.09); P.circ(ctx, 0, 0, r * 0.07, C.ink); }); };
  // company tile (no logos: a coloured block with the name)
  P.coTile = (ctx, name, x, y, t, t0, color) => P.chip(ctx, name, x, y, t, t0, { size: 34, color, fg: C.wht });
})();
