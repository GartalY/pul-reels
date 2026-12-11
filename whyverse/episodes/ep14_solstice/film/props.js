// Whyverse ep14 — woodcut props + Sol, the guide (a carved almanac sun with a face). Pure functions of args + t.
(function () {
  const { U, G, P } = globalThis; const { clamp, lerp, ease } = U; const C = P.C; const H = (i, s) => U.hash(i, s);

  // ================= SOL — the woodcut sun guide =================
  // mood: happy | worry | think | cold | surprise | proud | sleepy; gesture: none | wave | point | watch | shrug | cheer | stop
  P.sol = (ctx, { x, y, s = 1, t, mood = 'happy', mouth = null, look = [0, 0], k = 1, gesture = 'none', point = 0, scarf = false, spin = 1, glow = 0.6, shiver = 0, watchT = null } = {}) => {
    if (k <= 0.01) return; const R = 120;
    const m = mouth == null ? 0 : mouth; const bob = Math.sin(t * 2.1) * 4 + (shiver ? Math.sin(t * 40) * 2.5 * shiver : 0);
    ctx.save(); ctx.translate(x, y + bob * s); ctx.scale(s * k, s * k);
    P.glow(ctx, 0, 0, R * 2.6, C.sun, glow);
    // rays: alternating straight spikes and flame-waves, carved
    const rot = t * 0.12 * spin; const nR = 16;
    for (let i = 0; i < nR; i++) { const a = rot + (i / nR) * 6.2832; const long = i % 2 === 0; const L = long ? R * 1.62 : R * 1.38; const wb = long ? 0.13 : 0.11;
      const pts = []; if (long) { pts.push([Math.cos(a - wb) * R * 0.92, Math.sin(a - wb) * R * 0.92], [Math.cos(a) * L, Math.sin(a) * L], [Math.cos(a + wb) * R * 0.92, Math.sin(a + wb) * R * 0.92]); }
      else { for (let q = 0; q <= 8; q++) { const f = q / 8; const rr = lerp(R * 0.92, L, f); const off = Math.sin(f * 6.28 + t * 3 + i) * 0.05 * (1 - f * 0.4); pts.push([Math.cos(a - wb * (1 - f) + off) * rr, Math.sin(a - wb * (1 - f) + off) * rr]); }
        for (let q = 8; q >= 0; q--) { const f = q / 8; const rr = lerp(R * 0.92, L, f); const off = Math.sin(f * 6.28 + t * 3 + i) * 0.05 * (1 - f * 0.4); pts.push([Math.cos(a + wb * (1 - f) + off) * rr, Math.sin(a + wb * (1 - f) + off) * rr]); } }
      P.block(ctx, P.path(pts), long ? C.gold : C.sun, { lw: 4 }); }
    // disc with carved halo rings
    P.block(ctx, P.rCirc(0, 0, R, 77, 2), C.sun2, { lw: 5 });
    P.arcs(ctx, 0, 0, R * 0.78, R * 0.94, { gap: 7, col: C.gold, wd: 3, a: 0.8, seed: 5 });
    // face
    const lx = look[0] * 8, ly = look[1] * 6; const blink = (() => { const ph = (t + 0.7) % 4.3; return ph < 0.12 ? 1 - Math.abs(ph - 0.06) / 0.06 : 0; })();
    const sleepy = mood === 'sleepy';
    P.circ(ctx, -58, 28, 17, C.coral, 0.55); P.circ(ctx, 58, 28, 17, C.coral, 0.55);
    for (const sx of [-1, 1]) { const ex = sx * 38 + lx, ey = -14 + ly; const open = (sleepy ? 0.25 : mood === 'surprise' ? 1.25 : 1) * (1 - blink);
      ctx.save(); ctx.fillStyle = C.white; ctx.beginPath(); ctx.ellipse(ex, ey, 19, Math.max(1.5, 15 * open), 0, 0, 6.283); ctx.fill(); ctx.lineWidth = 3.5; ctx.strokeStyle = C.ink; ctx.stroke();
      if (open > 0.2) { ctx.fillStyle = C.ink; ctx.beginPath(); ctx.arc(ex + lx * 0.6, ey + ly * 0.4 + 1, 8, 0, 6.283); ctx.fill(); ctx.fillStyle = C.white; ctx.beginPath(); ctx.arc(ex + lx * 0.6 + 3, ey + ly * 0.4 - 2, 2.6, 0, 6.283); ctx.fill(); }
      ctx.restore();
      // brows
      const bt = mood === 'worry' || mood === 'cold' ? -0.35 * sx : mood === 'think' ? (sx > 0 ? -0.3 : 0.1) : mood === 'surprise' ? 0 : 0.12 * sx; const by = ey - 26 - (mood === 'surprise' ? 8 : 0);
      ctx.save(); ctx.translate(sx * 38, by); ctx.rotate(bt); P.fill(ctx, P.path([[-20, 3], [0, -4], [20, 2], [0, 1]]), C.ink); ctx.restore(); }
    // nose
    P.stroke(ctx, (c) => { c.beginPath(); c.moveTo(4, -6); c.quadraticCurveTo(12, 14, 0, 18); }, C.ink, 3.5);
    // mouth: talk opens it, mood shapes it
    const smile = mood === 'happy' || mood === 'proud' ? 1 : mood === 'worry' || mood === 'cold' ? -0.7 : mood === 'surprise' ? 0 : 0.3;
    const mo = clamp(m) * 22 + (mood === 'surprise' ? 14 : 0) + (mood === 'cold' ? 3 + Math.abs(Math.sin(t * 30)) * 3 : 0);
    ctx.save(); ctx.translate(0, 46); ctx.fillStyle = C.ink;
    ctx.beginPath(); ctx.moveTo(-24, -smile * 6); ctx.quadraticCurveTo(0, smile * 12, 24, -smile * 6); ctx.quadraticCurveTo(0, smile * 12 + mo + 4, -24, -smile * 6); ctx.fill();
    if (mo > 8) { ctx.fillStyle = C.coral; ctx.beginPath(); ctx.ellipse(0, smile * 8 + mo * 0.55, 10, Math.min(8, mo * 0.25), 0, 0, 6.283); ctx.fill(); }
    ctx.restore();
    if (mood === 'cold') { for (const sx of [-1, 1]) P.stroke(ctx, (c) => { c.beginPath(); c.moveTo(sx * 92, -40); c.lineTo(sx * 104, -50); c.moveTo(sx * 96, -20); c.lineTo(sx * 112, -22); }, C.ice2, 4); }
    if (scarf) { P.block(ctx, P.rPoly([[-100, 70], [100, 70], [92, 104], [-92, 104]], 31, 2), C.coral, { lw: 4 }); P.block(ctx, P.rPoly([[40, 96], [74, 96], [80 + Math.sin(t * 3) * 6, 176], [46 + Math.sin(t * 3) * 6, 176]], 32, 2), C.coral, { lw: 4 });
      for (let q = 0; q < 6; q++) P.line(ctx, -80 + q * 32, 74, -88 + q * 32, 100, C.coral2, 4); }
    // arms (ink lines with mitten hands)
    const arm = (side, ang, len = 95, bend = 0.4) => { const sx = side; const ax = sx * 108, ay = 40; const ex = ax + Math.cos(ang) * len * 0.55, ey = ay + Math.sin(ang) * len * 0.55; const hx = ex + Math.cos(ang - sx * bend) * len * 0.5, hy = ey + Math.sin(ang - sx * bend) * len * 0.5;
      P.stroke(ctx, (c) => { c.beginPath(); c.moveTo(ax, ay); c.quadraticCurveTo(ex, ey, hx, hy); }, C.ink, 9); P.block(ctx, P.rCirc(hx, hy, 15, 9 + side, 1.2), C.sun2, { lw: 4 }); return [hx, hy]; };
    if (gesture === 'wave') { arm(-1, 2.3); const w = Math.sin(t * 9) * 0.35; arm(1, -1.05 + w, 110, -0.6); }
    else if (gesture === 'point') { arm(-1, 2.2); arm(1, lerp(0.6, -0.35, clamp(point)), 120, 0.05); }
    else if (gesture === 'pointL') { arm(1, 0.9); arm(-1, lerp(2.5, 3.5, clamp(point)), 120, -0.05); }
    else if (gesture === 'shrug') { const w = Math.sin(t * 3) * 0.08; arm(-1, 3.6 + w, 90, -0.9); arm(1, -0.45 - w, 90, 0.9); }
    else if (gesture === 'cheer') { const w = Math.sin(t * 7) * 0.12; arm(-1, 4.1 + w, 110, 0.3); arm(1, -0.95 - w, 110, -0.3); }
    else if (gesture === 'stop') { arm(-1, 2.3); arm(1, -0.2, 120, -1.2); }
    else if (gesture === 'think') { arm(-1, 2.2); arm(1, 2.0, 100, 1.9); }
    else if (gesture === 'watch') { arm(-1, 2.0); const [hx, hy] = arm(1, 1.2, 110, 1.4); P.pocketWatch(ctx, hx - 20, hy - 34, 34, watchT == null ? t : watchT); }
    else if (gesture === 'hug') { const w = Math.sin(t * 30) * 0.05 * shiver; arm(-1, 0.9 + w, 100, -1.3); arm(1, 2.25 - w, 100, 1.3); }
    ctx.restore();
  };
  P.pocketWatch = (ctx, x, y, r, mins) => { P.line(ctx, x, y - r, x + 10, y - r - 30, C.gold, 4); P.block(ctx, P.rCirc(x, y, r, 51, 1), C.gold, { lw: 4 }); P.circ(ctx, x, y, r * 0.78, C.white);
    const h = (mins / 60) % 12, mm = mins % 60; P.line(ctx, x, y, x + Math.sin(h / 12 * 6.283) * r * 0.45, y - Math.cos(h / 12 * 6.283) * r * 0.45, C.ink, 4); P.line(ctx, x, y, x + Math.sin(mm / 60 * 6.283) * r * 0.66, y - Math.cos(mm / 60 * 6.283) * r * 0.66, C.coral, 3); };

  // ================= EARTH (woodcut globe) =================
  const LANDS = [[50, 10, 0.32], [10, 20, 0.36], [-15, 25, 0.25], [45, 80, 0.42], [60, 100, 0.3], [25, 78, 0.2], [-25, 135, 0.24], [45, -100, 0.38], [15, -90, 0.16], [-15, -60, 0.32], [72, -40, 0.18], [62, -150, 0.18], [35, 115, 0.24]];
  P.globe = (ctx, x, y, r, t, { tilt = 0, spin = 0, light = null, axis = false, axisLen = 1.45, k = 1, night = 0.62, seed = 3, star = false, label = false, equator = true, a = 1 } = {}) => {
    if (k <= 0.01 || a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(k, k);
    const disc = P.rCirc(0, 0, r, seed, Math.max(1, r * 0.012));
    P.block(ctx, disc, C.blue, { lw: 0 });
    ctx.save(); disc(ctx); ctx.clip();
    ctx.save(); ctx.rotate(tilt);
    P.arcs(ctx, 0, 0, r * 0.3, r * 1.0, { gap: Math.max(8, r * 0.09), col: C.ice, wd: Math.max(2, r * 0.014), a: 0.35, seed: seed + 4 });
    for (const [la, lo, sz] of LANDS) { const lat = la * Math.PI / 180, lon = lo * Math.PI / 180 + spin; const cz = Math.cos(lat) * Math.cos(lon); if (cz < -0.1) continue;
      const px = Math.cos(lat) * Math.sin(lon) * r, py = -Math.sin(lat) * r; const sq = Math.max(0.15, cz); const rr = sz * r * 0.6;
      P.block(ctx, P.rEll(px, py, rr * Math.sqrt(sq), rr * 0.8, (la * 7 + lo) | 0, rr * 0.12), la > 60 ? C.snow : C.green, { lw: Math.max(1.5, r * 0.012) }); }
    P.block(ctx, P.rEll(0, -r * 0.97, r * 0.55, r * 0.16, seed + 9, 2), C.snow, { lw: 0 }); P.block(ctx, P.rEll(0, r * 0.98, r * 0.6, r * 0.15, seed + 8, 2), C.snow, { lw: 0 });
    if (equator) P.stroke(ctx, (c) => { c.beginPath(); c.ellipse(0, 0, r, r * 0.1, 0, 0, Math.PI); }, C.paper, Math.max(2, r * 0.015), 0.55, [r * 0.06, r * 0.05]);
    ctx.restore();
    // night side (half-plane facing away from the light) — ink with carved hatching
    if (light != null && night > 0) { ctx.save(); ctx.rotate(light); ctx.globalAlpha *= night; ctx.fillStyle = C.night; ctx.fillRect(-r * 1.2, -r * 1.2, r * 1.2 - r * 0.02, r * 2.4);
      ctx.restore(); ctx.save(); ctx.rotate(light); ctx.beginPath(); ctx.rect(-r * 1.2, -r * 1.2, r * 1.18, r * 2.4); ctx.clip(); P.hatchLines(ctx, [-r, -r, r * 2, r * 2], { ang: 0.6, gap: Math.max(6, r * 0.06), col: C.paper, wd: Math.max(1, r * 0.01), a: 0.18 * night }); ctx.restore(); }
    ctx.restore();
    ctx.strokeStyle = C.ink; ctx.lineWidth = Math.max(3, r * 0.03); disc(ctx); ctx.stroke();
    if (axis) { ctx.save(); ctx.rotate(tilt); const L = r * axisLen; P.line(ctx, 0, -L, 0, L, C.ink, Math.max(4, r * 0.035)); P.circ(ctx, 0, -L, Math.max(5, r * 0.04), C.coral); P.circ(ctx, 0, L, Math.max(4, r * 0.03), C.ink);
      if (star) { ctx.save(); ctx.translate(0, -L - r * 0.25); P.star(ctx, 0, 0, Math.max(14, r * 0.12), C.sun2, t); ctx.restore(); }
      ctx.restore(); }
    ctx.restore();
  };
  P.star = (ctx, x, y, s, color, t = 0) => { const tw = 1 + 0.08 * Math.sin(t * 4); const pts = []; for (let i = 0; i < 8; i++) { const a = (i / 8) * 6.283 - 1.5708; const rr = (i % 2 ? 0.32 : 1) * s * tw; pts.push([x + Math.cos(a) * rr, y + Math.sin(a) * rr]); } P.block(ctx, P.path(pts), color, { lw: 3 }); };

  // ================= the Sun as an object (no face): carved disc with rays =================
  P.sunDisc = (ctx, x, y, r, t, { a = 1, rays = true, glow = 0.8 } = {}) => { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; P.glow(ctx, x, y, r * 3, C.sun, glow);
    if (rays) { const n = 18; for (let i = 0; i < n; i++) { const ang = t * 0.1 + (i / n) * 6.283; const L = r * (i % 2 ? 1.35 : 1.6); P.block(ctx, P.path([[x + Math.cos(ang - 0.1) * r * 0.9, y + Math.sin(ang - 0.1) * r * 0.9], [x + Math.cos(ang) * L, y + Math.sin(ang) * L], [x + Math.cos(ang + 0.1) * r * 0.9, y + Math.sin(ang + 0.1) * r * 0.9]]), C.gold, { lw: Math.max(2, r * 0.03) }); } }
    P.block(ctx, P.rCirc(x, y, r, 12, Math.max(1, r * 0.02)), C.sun2, { lw: Math.max(3, r * 0.04) }); P.arcs(ctx, x, y, r * 0.55, r * 0.92, { gap: Math.max(5, r * 0.09), col: C.gold, wd: Math.max(2, r * 0.03), a: 0.8, seed: 3 }); ctx.restore(); };
  P.orbit = (ctx, cx, cy, rx, ry, { k = 1, color = C.ink, lw = 4, a = 0.7, rot = 0 } = {}) => { if (k <= 0.001) return; ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = color; ctx.lineWidth = lw; ctx.setLineDash([18, 14]); ctx.beginPath(); ctx.ellipse(cx, cy, rx, ry, rot, -1.5708, -1.5708 + 6.2832 * clamp(k)); ctx.stroke(); ctx.restore(); };

  // ================= London skyline (Elizabeth Tower, a dome, terraces) =================
  P.london = (ctx, x0, yb, s, t, { color = C.ink, lights = 0, seed = 2, a = 1 } = {}) => {
    if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x0, yb); ctx.scale(s, s);
    const shapes = [
      [[-40, 0], [-40, -150], [0, -170], [40, -150], [40, 0]], [[40, 0], [40, -120], [140, -120], [140, 0]],
      // Elizabeth Tower
      [[150, 0], [150, -380], [160, -400], [160, -470], [178, -520], [196, -470], [196, -400], [206, -380], [206, 0]],
      [[206, 0], [206, -160], [420, -160], [420, 0]], [[230, -160], [230, -200], [250, -200], [250, -160]], [[300, -160], [300, -215], [318, -215], [318, -160]], [[370, -160], [370, -205], [390, -205], [390, -160]],
      [[420, 0], [420, -110], [520, -110], [520, 0]],
      // dome
      [[520, 0], [520, -150], [560, -150], [560, -190], [700, -190], [700, -150], [740, -150], [740, 0]],
      [[600, -190], [600, -230], [660, -230], [660, -190]],
      [[740, 0], [740, -100], [800, -130], [860, -100], [860, 0]], [[860, 0], [860, -90], [980, -90], [980, 0]], [[980, 0], [980, -140], [1040, -140], [1040, 0]],
    ];
    shapes.forEach((sh, i) => P.block(ctx, P.rPoly(sh, seed + i * 3, 2, 18), color, { lw: 0 }));
    P.fill(ctx, (c) => { c.beginPath(); c.ellipse(630, -230, 72, 70, 0, Math.PI, 0); c.fill(); }, color);
    P.line(ctx, 630, -300, 630, -340, color, 6); P.circ(ctx, 630, -344, 7, color);
    // clock face on the tower
    P.circ(ctx, 178, -350, 20, C.sun2, 0.5 + 0.5 * lights); P.line(ctx, 178, -350, 178, -364, C.ink, 3); P.line(ctx, 178, -350, 188, -346, C.ink, 3);
    // windows that light up
    if (lights > 0) { for (let i = 0; i < 46; i++) { const wx = -30 + H(i, seed) * 1060, wy = -10 - H(i, seed + 1) * 140; const on = clamp((lights - H(i, seed + 2) * 0.8) * 5);
        if (on > 0 && !(wx > 140 && wx < 210)) P.fill(ctx, P.rRect(wx, wy, 12, 16, i, 1), C.sun2, on); } }
    ctx.restore();
  };

  // ================= clock, calendar, torch =================
  P.clock = (ctx, x, y, r, mins, { k = 1, face = C.white, rim = C.ink2, hl = null, numerals = true } = {}) => { if (k <= 0.01) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
    P.block(ctx, P.rCirc(0, 0, r * 1.12, 61, 2), rim, { lw: 5, shadow: 0.15 }); P.block(ctx, P.rCirc(0, 0, r, 62, 1.5), face, { lw: 4 });
    for (let i = 0; i < 60; i++) { const a = i / 60 * 6.283; const big = i % 5 === 0; P.line(ctx, Math.sin(a) * r * (big ? 0.8 : 0.88), -Math.cos(a) * r * (big ? 0.8 : 0.88), Math.sin(a) * r * 0.94, -Math.cos(a) * r * 0.94, C.ink, big ? 5 : 2); }
    if (numerals) [['XII', 0], ['III', 3], ['VI', 6], ['IX', 9]].forEach(([s, h]) => { const a = h / 12 * 6.283; P.T(ctx, s, Math.sin(a) * r * 0.63, -Math.cos(a) * r * 0.63 + r * 0.07, { size: r * 0.2, color: C.ink }); });
    if (hl) { ctx.save(); ctx.globalAlpha *= 0.35; ctx.fillStyle = hl.color || C.coral; ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, r * 0.92, -1.5708 + hl.a0, -1.5708 + hl.a1); ctx.closePath(); ctx.fill(); ctx.restore(); }
    const hh = (mins / 60) % 12, mm = mins % 60; P.line(ctx, 0, 0, Math.sin(hh / 12 * 6.283) * r * 0.48, -Math.cos(hh / 12 * 6.283) * r * 0.48, C.ink, r * 0.07); P.line(ctx, 0, 0, Math.sin(mm / 60 * 6.283) * r * 0.76, -Math.cos(mm / 60 * 6.283) * r * 0.76, C.coral, r * 0.045);
    P.circ(ctx, 0, 0, r * 0.06, C.ink); ctx.restore(); };
  P.calPage = (ctx, x, y, s, day, { month = 'DECEMBER', color = C.coral, k = 1, rot = 0, sub = null, ring = 0, t = 0 } = {}) => { if (k <= 0.01) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s * k, s * k);
    P.block(ctx, P.rRect(-110, -130, 220, 260, day * 3 + 1, 2.5), C.white, { lw: 5, shadow: 0.18 }); P.block(ctx, P.rRect(-110, -130, 220, 64, day * 3 + 2, 2), color, { lw: 5 });
    P.T(ctx, month, 0, -86, { size: 30, color: C.paper, fam: 'slab' }); P.T(ctx, String(day), 0, 60, { size: 118, color: C.ink });
    if (sub) P.T(ctx, sub, 0, 108, { size: 24, color: C.ink, fam: 'slab' });
    for (const rx of [-60, 60]) { P.circ(ctx, rx, -130, 10, C.ink); }
    if (ring > 0) P.stroke(ctx, P.rEll(0, 20, 150, 150, day, 6), C.coral, 8, ring, null);
    ctx.restore(); };
  P.torch = (ctx, x, y, ang, s, { on = 1, len = 520, spread = 0.2 } = {}) => { ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.scale(s, s);
    if (on > 0) { ctx.save(); ctx.globalAlpha *= 0.42 * on; ctx.fillStyle = C.sun2; ctx.beginPath(); ctx.moveTo(0, -36); ctx.lineTo(len, -36 - len * spread); ctx.lineTo(len, 36 + len * spread); ctx.lineTo(0, 36); ctx.closePath(); ctx.fill(); ctx.restore(); }
    P.block(ctx, P.rRect(-190, -30, 160, 60, 5, 2), C.blue2, { lw: 5 }); P.block(ctx, P.rPoly([[-34, -30], [0, -44], [0, 44], [-34, 30]], 6, 1.5), C.stone, { lw: 5 }); P.circ(ctx, -4, 0, 30, C.sun2, on); ctx.restore(); };

  // ================= Newgrange + Stonehenge =================
  const spiral = (ctx, x, y, r, turns = 2.6, lw = 4, color = C.ink) => P.stroke(ctx, (c) => { c.beginPath(); for (let i = 0; i <= 80; i++) { const f = i / 80; const a = f * turns * 6.283; const rr = r * f; (i ? c.lineTo : c.moveTo).call(c, x + Math.cos(a) * rr, y + Math.sin(a) * rr); } }, color, lw);
  P.triSpiral = (ctx, x, y, r, color = C.ink) => { [[-0.9, 0.5], [0.9, 0.5], [0, -0.9]].forEach(([dx, dy]) => spiral(ctx, x + dx * r, y + dy * r, r * 0.85, 2.4, Math.max(2, r * 0.12), color)); };
  P.newgrange = (ctx, cx, gy, s, t, { k = 1, glowBox = 0, seed = 7 } = {}) => { if (k <= 0.01) return; ctx.save(); ctx.translate(cx, gy); ctx.scale(s, s * k);
    const mound = []; for (let i = 0; i <= 40; i++) { const f = i / 40; const a = Math.PI * f; mound.push([-560 * Math.cos(a), -250 * Math.pow(Math.sin(a), 0.75)]); }
    P.block(ctx, P.path(P.roughPts(mound, seed, 4, 24, false).concat([[560, 0], [-560, 0]])), C.green, { lw: 6, gouge: { col: C.green2, wd: 3, gap: 16, ang: 0.05, cover: 0.7, seed, len: [0.08, 0.3] }, bbox: [-560, -260, 1120, 260] });
    // white quartz facade band
    const fac = P.rPoly([[-380, 0], [-360, -130], [360, -130], [380, 0]], seed + 1, 3); P.block(ctx, fac, C.white, { lw: 5 });
    ctx.save(); fac(ctx); ctx.clip(); for (let i = 0; i < 140; i++) { const px = -370 + H(i, seed) * 740, py = -125 + H(i, seed + 1) * 122; P.block(ctx, P.rCirc(px, py, 7 + H(i, seed + 2) * 7, i, 1.5), H(i, seed + 3) < 0.25 ? C.stone : C.snow, { lw: 2 }); } ctx.restore();
    // kerb stones along the base
    for (let i = 0; i < 18; i++) { const px = -540 + i * 63; P.block(ctx, P.rRect(px, -26, 56, 30, i + 40, 2), C.stone, { lw: 3 }); }
    // the door, lintel and roof-box above
    P.block(ctx, P.rPoly([[-46, 0], [-40, -104], [40, -104], [46, 0]], seed + 2, 2), C.night, { lw: 5 });
    P.block(ctx, P.rRect(-80, -134, 160, 30, seed + 3, 2), C.stone2, { lw: 5 });
    P.block(ctx, P.rRect(-56, -180, 112, 46, seed + 4, 2), C.stone2, { lw: 5 });
    P.block(ctx, P.rRect(-38, -170, 76, 26, seed + 5, 1.5), glowBox > 0 ? P.mix(C.night, C.sun2, glowBox) : C.night, { lw: 3 });
    if (glowBox > 0) P.glow(ctx, 0, -157, 120, C.sun, glowBox);
    // entrance stone with the triple spiral
    P.block(ctx, P.rPoly([[-200, 6], [-190, -62], [190, -70], [200, 6]], seed + 6, 3), C.stone, { lw: 5 });
    P.triSpiral(ctx, -100, -30, 20); spiral(ctx, 40, -32, 22); spiral(ctx, 120, -30, 20);
    ctx.restore(); };
  // cross-section of the passage: the beam enters the roof-box and creeps to the chamber
  P.passage = (ctx, x0, gy, s, t, beam, { k = 1 } = {}) => { ctx.save(); ctx.translate(x0, gy); ctx.scale(s, s); ctx.globalAlpha *= k;
    const mound = []; for (let i = 0; i <= 40; i++) { const f = i / 40; mound.push([f * 1400, -320 * Math.pow(Math.sin(Math.PI * f), 0.8)]); }
    P.block(ctx, P.path([[0, 0]].concat(mound, [[1400, 0]])), C.green, { lw: 6, gouge: { col: C.green2, wd: 3, gap: 18, cover: 0.6, seed: 4, len: [0.06, 0.25] }, bbox: [0, -330, 1400, 330] });
    // stone passage (rises ~2 m towards the chamber), chamber at the far end
    const pass = P.rPoly([[150, -20], [1000, -80], [1000, -160], [150, -110]], 5, 3); P.block(ctx, pass, C.night, { lw: 6 });
    P.block(ctx, P.rCirc(1090, -140, 96, 6, 4), C.night, { lw: 6 });
    for (let i = 0; i < 11; i++) { const px = 170 + i * 78; P.block(ctx, P.rRect(px, -122 - i * 5.5, 40, 16, i + 60, 2), C.stone2, { lw: 2 }); P.block(ctx, P.rRect(px, -30 - i * 5.5, 40, 16, i + 80, 2), C.stone2, { lw: 2 }); }
    P.block(ctx, P.rRect(120, -170, 70, 40, 7, 2), C.stone2, { lw: 4 }); // roof-box
    // the beam: from the roof-box to the chamber floor
    if (beam > 0) { const bx = lerp(160, 1110, clamp(beam)); ctx.save(); ctx.globalAlpha *= 0.85; ctx.fillStyle = C.sun2; ctx.beginPath(); ctx.moveTo(130, -150); ctx.lineTo(bx, lerp(-130, -160, clamp(beam)) + 26); ctx.lineTo(bx, lerp(-130, -160, clamp(beam)) + 56); ctx.lineTo(150, -128); ctx.closePath(); ctx.fill(); ctx.restore();
      P.glow(ctx, bx, -110, 140 * clamp(beam * 2), C.sun, 1); if (beam >= 1) P.glow(ctx, 1090, -140, 200, C.sun, 0.9); }
    ctx.restore(); };
  P.stonehenge = (ctx, cx, gy, s, { color = C.ink, k = 1, seed = 9 } = {}) => { if (k <= 0.01) return; ctx.save(); ctx.translate(cx, gy); ctx.scale(s, s * k);
    const tri = (x, w, h, lean = 0) => { P.block(ctx, P.rPoly([[x - w, 0], [x - w + lean, -h], [x - w * 0.35 + lean, -h], [x - w * 0.35, 0]], x | 0, 3), color, { lw: 0 }); P.block(ctx, P.rPoly([[x + w * 0.35, 0], [x + w * 0.35 + lean, -h], [x + w + lean, -h], [x + w, 0]], (x | 0) + 1, 3), color, { lw: 0 }); P.block(ctx, P.rRect(x - w - 8 + lean, -h - 46, w * 2 + 16, 46, (x | 0) + 2, 3), color, { lw: 0 }); };
    tri(-520, 70, 230); tri(-250, 80, 280, 4); tri(0, 70, 330); tri(260, 80, 280, -4); tri(520, 70, 230);
    for (const [x, h] of [[-700, 160], [-640, 120], [690, 150], [-380, 90], [400, 100]]) P.block(ctx, P.rRect(x, -h, 46, h, x + 900, 3), color, { lw: 0 });
    ctx.restore(); };

  // ================= people: woodcut villagers =================
  P.villager = (ctx, x, y, s, t, { coat = C.blue2, scarf = C.coral, hat = 'beanie', shiver = 0, wave = 0, beach = false, dir = 1, k = 1, mood = 'happy', seed = 1 } = {}) => { if (k <= 0.01) return; ctx.save(); ctx.translate(x + (shiver ? Math.sin(t * 38 + seed) * 2 * shiver : 0), y); ctx.scale(s * dir * k, s * k);
    const breathe = Math.sin(t * 2 + seed) * 2;
    P.block(ctx, P.rRect(-26, -80, 18, 80, seed, 1.5), C.ink, { lw: 0 }); P.block(ctx, P.rRect(8, -80, 18, 80, seed + 1, 1.5), C.ink, { lw: 0 });
    const body = P.rPoly([[-58, -70], [-40, -210 + breathe], [40, -210 + breathe], [58, -70]], seed + 2, 2.5);
    P.block(ctx, body, beach ? C.sun2 : coat, { lw: 5, gouge: beach ? null : { col: P.mix(coat, C.paper, 0.35), wd: 2.5, gap: 14, cover: 0.6, seed, len: [0.1, 0.3] }, bbox: [-60, -215, 120, 150] });
    const armA = wave ? -2.2 + Math.sin(t * 8) * 0.3 : 0.25 + (shiver ? Math.sin(t * 30) * 0.05 : 0);
    const ax = 42, ay = -190 + breathe; P.stroke(ctx, (c) => { c.beginPath(); c.moveTo(ax, ay); c.lineTo(ax + Math.sin(-armA + 3.14) * -0 + Math.cos(armA - 1.57) * 80, ay + Math.sin(armA + 1.57) * 80); }, beach ? C.sun2 : coat, 20);
    P.stroke(ctx, (c) => { c.beginPath(); c.moveTo(-ax, ay); c.lineTo(-ax - 14, ay + 82); }, beach ? C.sun2 : coat, 20);
    const hy = -262 + breathe; P.block(ctx, P.rCirc(0, hy, 46, seed + 3, 1.5), C.white, { lw: 5 });
    P.circ(ctx, 14, hy - 4, 5, C.ink); P.circ(ctx, -12, hy - 4, 5, C.ink); P.circ(ctx, 26, hy + 12, 8, C.coral, 0.5);
    P.stroke(ctx, (c) => { c.beginPath(); if (mood === 'cold') { c.moveTo(-6, hy + 22); c.lineTo(14, hy + 20); } else { c.moveTo(-8, hy + 18); c.quadraticCurveTo(4, hy + 28, 18, hy + 16); } }, C.ink, 4);
    if (beach) { P.block(ctx, P.rEll(0, hy - 34, 80, 18, seed + 4, 2), C.ochre, { lw: 4 }); P.block(ctx, P.rEll(0, hy - 48, 40, 24, seed + 5, 2), C.ochre, { lw: 4 }); P.fill(ctx, P.rRect(-24, hy - 12, 50, 14, seed + 6, 1), C.ink); }
    else { if (hat === 'beanie') { P.block(ctx, P.path([[-48, hy - 10], [-40, hy - 50], [0, hy - 62], [40, hy - 50], [48, hy - 10]]), scarf, { lw: 4 }); P.circ(ctx, 0, hy - 66, 12, C.white); }
      if (scarf) P.block(ctx, P.rRect(-44, -222 + breathe, 88, 26, seed + 7, 2), scarf, { lw: 4 }); }
    ctx.restore(); };

  // ================= planets, brand, progress =================
  P.planet = (ctx, x, y, r, t, { color = C.ice2, color2 = C.teal, tilt = 0, rings = false, light = null, night = 0.7, k = 1, poleGlow = 0 } = {}) => { if (k <= 0.01) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
    if (rings) { ctx.save(); ctx.rotate(tilt); P.stroke(ctx, (c) => { c.beginPath(); c.ellipse(0, 0, r * 0.35, r * 1.75, 0, Math.PI * 0.5, Math.PI * 1.5); }, C.ink, 4, 0.8); ctx.restore(); }
    const disc = P.rCirc(0, 0, r, 21, Math.max(1, r * 0.015)); P.block(ctx, disc, color, { lw: 0 }); ctx.save(); disc(ctx); ctx.clip(); ctx.rotate(tilt);
    for (let i = -3; i <= 3; i++) P.fill(ctx, P.rRect(i * r * 0.28 - r * 0.06, -r * 1.1, r * 0.12, r * 2.2, i + 30, 2), color2, 0.35);
    if (poleGlow > 0) P.glow(ctx, -r * 0.95, 0, r * 0.9, C.sun2, poleGlow);
    ctx.restore(); if (light != null) { ctx.save(); disc(ctx); ctx.clip(); ctx.rotate(light); ctx.globalAlpha *= night; ctx.fillStyle = C.night; ctx.fillRect(-r * 1.2, -r * 1.2, r * 1.2, r * 2.4); ctx.restore(); }
    ctx.restore(); ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.strokeStyle = C.ink; ctx.lineWidth = Math.max(3, r * 0.03); disc(ctx); ctx.stroke();
    if (rings) { ctx.rotate(tilt); P.stroke(ctx, (c) => { c.beginPath(); c.ellipse(0, 0, r * 0.35, r * 1.75, 0, -Math.PI * 0.5, Math.PI * 0.5); }, C.ink, 4, 0.8); }
    ctx.restore(); };
  P.brandPlanet = (ctx, x, y, r, t, k = 1) => { if (k <= 0.01) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
    P.stroke(ctx, (c) => { c.beginPath(); c.ellipse(0, 0, r * 1.9, r * 0.5, -0.35, Math.PI, Math.PI * 2); }, C.gold, r * 0.14);
    P.block(ctx, P.rCirc(0, 0, r, 4, r * 0.03), C.blue, { lw: Math.max(3, r * 0.08), gouge: { col: C.ice, wd: Math.max(1.5, r * 0.05), gap: Math.max(5, r * 0.18), cover: 0.6, seed: 2, len: [0.2, 0.5] }, bbox: [-r, -r, 2 * r, 2 * r] });
    P.stroke(ctx, (c) => { c.beginPath(); c.ellipse(0, 0, r * 1.9, r * 0.5, -0.35, 0, Math.PI); }, C.gold, r * 0.14); ctx.restore(); };
  // progress: six little suns in the top-right corner; a chapter's sun gets printed in gold when its chapter starts
  P.progress = (ctx, t, n, a = 1) => { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a;
    const x0 = G.W - 96 - 5 * 46, y = 86; P.block(ctx, P.rRect(x0 - 34, y - 30, 5 * 46 + 68, 60, 3, 2), C.paper, { lw: 4 });
    for (let i = 0; i < 6; i++) { const x = x0 + i * 46; const on = i < n; P.circ(ctx, x, y, on ? 13 : 10, on ? C.gold : C.paper2); if (on) for (let q = 0; q < 8; q++) { const ang = q / 8 * 6.283; P.line(ctx, x + Math.cos(ang) * 15, y + Math.sin(ang) * 15, x + Math.cos(ang) * 20, y + Math.sin(ang) * 20, C.gold, 3); }
      ctx.strokeStyle = C.ink; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(x, y, on ? 13 : 10, 0, 6.283); ctx.stroke(); }
    ctx.restore(); };
})();
