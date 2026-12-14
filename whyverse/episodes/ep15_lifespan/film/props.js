// Whyverse ep15 — props and the guide. Guide "TOCK": a gold Art Deco mantel clock with a face in its dial (eyes, clock-hand
// eyebrows, a mouth driven by the measured voice), thin arms with white gloves, a swinging pendulum, little feet.
// Real people appear only as silhouette cameos (profile in an oval gold frame + name plate) — no faces, no photos.
(function () {
  const { U, G, P } = globalThis; const { clamp, lerp, ease } = U; const C = P.C; const H = (i, s) => U.hash(i, s);

  // ---------- TOCK ----------
  // o: x, y (feet), s scale, t, mood (happy|think|surprise|sad|proud|worry), mouth 0..1, gesture (idle|wave|point|think|shrug|cheer|present|flip|count),
  //    look [dx,dy], k (pop-in 0..1), pointAng (radians, for 'point')
  P.tock = (ctx, o) => {
    const { x, y, s = 1, t, mood = 'happy', mouth = 0, gesture = 'idle', look = [0, 0], k = 1, pointAng = -0.3, flip = 1 } = o;
    if (k <= 0.01) return; const kk = ease.outBack(clamp(k), 1.6);
    ctx.save(); ctx.translate(x, y); ctx.scale(s * kk * flip, s * kk); ctx.globalAlpha *= clamp(k * 2);
    const bob = Math.sin(t * 3.1) * 3 + (gesture === 'cheer' ? Math.abs(Math.sin(t * 7)) * -10 : 0);
    // legs + feet
    const st = Math.sin(t * 2.2) * 2;
    for (const sx of [-1, 1]) { P.line(ctx, sx * 34, -40, sx * 38, -6 + (sx > 0 ? st : -st) * 0.3, C.gold3, 9); P.fill(ctx, P.rrect(sx * 38 - 22 + sx * 6, -12, 44, 16, 8), C.ink); }
    ctx.translate(0, bob);
    // arms (behind the case at the shoulder, gloves in front)
    const sh = [[-92, -150], [92, -150]];
    const pose = (side) => { // returns [elbow, hand] relative to shoulder for side -1 (left) / +1 (right)
      const w = Math.sin(t * 9) * 0.35;
      switch (gesture) {
        case 'wave': return side > 0 ? [[40, -60], [62 + Math.sin(t * 8) * 18, -140]] : [[-18, 60], [-12, 120]];
        case 'point': { const a = pointAng; return side > 0 ? [[Math.cos(a) * 70, Math.sin(a) * 70], [Math.cos(a) * 140, Math.sin(a) * 140]] : [[-18, 60], [-12, 120]]; }
        case 'think': return side > 0 ? [[40, 50], [-28, -2]] : [[-30, 56], [-6, 104]];
        case 'shrug': return [[side * 60, 10], [side * 96, -40]];
        case 'cheer': return [[side * 50, -60], [side * 70 + side * w * 20, -150]];
        case 'present': return [[side * 70, 20], [side * 140, -10]];
        case 'count': return side > 0 ? [[60, -20], [96, -90]] : [[-18, 60], [-12, 120]];
        default: return [[side * 26, 60 + Math.sin(t * 2 + side) * 4], [side * 20, 124 + Math.sin(t * 2 + side) * 5]];
      }
    };
    const arms = [-1, 1].map((side) => { const [e, h] = pose(side); const [sx, sy] = sh[side > 0 ? 1 : 0]; return { sx, sy, ex: sx + e[0], ey: sy + e[1], hx: sx + h[0], hy: sy + h[1] }; });
    for (const a of arms) P.trace(ctx, [[a.sx, a.sy], [a.ex, a.ey], [a.hx, a.hy]], 1, C.gold3, 9);
    // case: stepped ziggurat top + body
    const bodyPts = [[-96, -40], [-96, -230], [-80, -230], [-80, -262], [-56, -262], [-56, -290], [-24, -290], [-24, -312], [24, -312], [24, -290], [56, -290], [56, -262], [80, -262], [80, -230], [96, -230], [96, -40]];
    P.fill(ctx, P.path(bodyPts.map(([a, b]) => [a + 6, b + 8])), '#000000', 0.25);
    P.fill(ctx, P.path(bodyPts), P.goldGrad(ctx, -96, -312, 96, -40));
    P.stroke(ctx, P.path(bodyPts), C.gold4, 4);
    // vertical fluting on the case
    for (const fx of [-82, -70, 70, 82]) P.line(ctx, fx, -210, fx, -60, C.gold4, 2.5, 0.6);
    // the base step
    P.fill(ctx, P.stepRect(-110, -52, 220, 30, 8, 1), C.navy3); P.stroke(ctx, P.stepRect(-110, -52, 220, 30, 8, 1), C.gold, 3);
    // pendulum window
    P.fill(ctx, P.rrect(-30, -112, 60, 56, 10), C.night); const pa = Math.sin(t * 3.6) * 0.35; P.line(ctx, 0, -112, Math.sin(pa) * 34, -112 + Math.cos(pa) * 34, C.gold2, 3); P.circ(ctx, Math.sin(pa) * 36, -112 + Math.cos(pa) * 36, 9, C.gold2);
    // dial = face
    const fy = -186; P.circ(ctx, 0, fy, 74, C.gold4); P.circ(ctx, 0, fy, 68, C.ivory); P.ringL(ctx, 0, fy, 60, C.gold, 2);
    for (let i = 0; i < 12; i++) { const a = (i / 12) * 6.283; const r0 = i % 3 ? 56 : 50; P.line(ctx, Math.cos(a) * r0, fy + Math.sin(a) * r0, Math.cos(a) * 62, fy + Math.sin(a) * 62, C.ink, i % 3 ? 2 : 4); }
    // eyes (blink every ~3.7 s), pupils follow look
    const bl = (t % 3.7) < 0.12 || mood === 'proud' ? 0.15 : 1; const ex = 22, ey = fy - 10;
    const wide = mood === 'surprise' ? 1.25 : 1;
    for (const sx of [-1, 1]) { P.fill(ctx, (c) => { c.beginPath(); c.ellipse(sx * ex + look[0] * 4, ey + look[1] * 3, 9 * wide, 13 * bl * wide, 0, 0, 6.283); }, C.ink); if (bl > 0.5) P.circ(ctx, sx * ex + look[0] * 4 + 3, ey + look[1] * 3 - 5, 3, '#FFFFFF'); }
    // eyebrows = little clock hands
    const brow = { happy: 0.15, think: -0.25, surprise: 0.35, sad: -0.4, proud: 0.1, worry: -0.45 }[mood] || 0;
    for (const sx of [-1, 1]) { const bx = sx * ex, by = ey - 26 - (mood === 'surprise' ? 6 : 0); const a = sx * brow; P.line(ctx, bx - Math.cos(a) * 14 * sx, by - Math.sin(a) * 14, bx + Math.cos(a) * 14 * sx, by + Math.sin(a) * 14 * 1, C.coral2, 5); }
    // mouth
    const my = fy + 26; const m = clamp(mouth);
    if (m > 0.08) P.fill(ctx, (c) => { c.beginPath(); c.ellipse(0, my + 2, 13 + m * 4, 3 + m * 13, 0, 0, 6.283); }, C.coral2);
    else if (mood === 'sad' || mood === 'worry') P.stroke(ctx, (c) => { c.beginPath(); c.arc(0, my + 12, 13, -2.6, -0.54); }, C.ink, 4);
    else if (mood === 'surprise') P.fill(ctx, (c) => { c.beginPath(); c.ellipse(0, my + 4, 8, 10, 0, 0, 6.283); }, C.coral2);
    else P.stroke(ctx, (c) => { c.beginPath(); c.arc(0, my - 6, 16, 0.5, 2.64); }, C.ink, 4);
    // gloves
    for (const a of arms) { P.circ(ctx, a.hx, a.hy, 17, C.ivory); P.ringL(ctx, a.hx, a.hy, 17, C.ink, 3); }
    ctx.restore();
  };

  // ---------- silhouette cameos (real people: profile only, no features) ----------
  // kind: 'bun' (woman, hair up) | 'curls' (woman, short curls) | 'whiskers' (19th-c. man, side whiskers, high collar) | 'glasses' (man, glasses) | 'short' (man)
  const profile = (c, kind) => {
    c.beginPath();
    // neck + shoulders (facing right)
    c.moveTo(-120, 170); c.quadraticCurveTo(-110, 100, -40, 88); c.lineTo(-30, 50); // back of neck
    c.quadraticCurveTo(-78, 20, -74, -40); c.quadraticCurveTo(-70, -112, 0, -120); // back of head → crown
    c.quadraticCurveTo(52, -118, 58, -60); // forehead
    c.quadraticCurveTo(60, -40, 64, -30); c.lineTo(80, -4); c.lineTo(62, 4); // nose
    c.quadraticCurveTo(66, 14, 60, 18); c.quadraticCurveTo(66, 24, 58, 30); // lips
    c.quadraticCurveTo(60, 50, 40, 56); // chin
    c.quadraticCurveTo(28, 62, 26, 80); c.quadraticCurveTo(70, 96, 120, 120); c.lineTo(130, 170); c.closePath();
  };
  P.cameo = (ctx, x, y, s, kind, t, { k = 1, name = null, sub = null, bg = C.cream, fg = C.navy, nameT = 0 } = {}) => {
    if (k <= 0.01) return; const kk = ease.outBack(clamp(k), 1.5);
    ctx.save(); ctx.translate(x, y); ctx.scale(s * kk, s * kk); ctx.globalAlpha *= clamp(k * 2);
    P.fill(ctx, (c) => { c.beginPath(); c.ellipse(8, 12, 150, 190, 0, 0, 6.283); }, '#000000', 0.25);
    P.fill(ctx, (c) => { c.beginPath(); c.ellipse(0, 0, 150, 190, 0, 0, 6.283); }, bg);
    ctx.save(); ctx.beginPath(); ctx.ellipse(0, 0, 140, 180, 0, 0, 6.283); ctx.clip();
    P.sunburst(ctx, 0, 0, 20, 260, { n: 28, col: C.gold, a: 0.12, rot: t * 0.05 });
    ctx.translate(-6, 10); ctx.fillStyle = fg; profile(ctx, kind); ctx.fill();
    // hair / accessories
    if (kind === 'bun') { P.circ(ctx, -62, -96, 34, fg); P.fill(ctx, (c) => { c.beginPath(); c.ellipse(-8, -104, 72, 30, -0.15, 0, 6.283); }, fg); }
    if (kind === 'curls') for (let i = 0; i < 11; i++) { const a = Math.PI * 0.95 + (i / 10) * Math.PI * 0.95; P.circ(ctx, -8 + Math.cos(a) * 76, -52 + Math.sin(a) * 74, 22, fg); }
    if (kind === 'whiskers') { P.fill(ctx, (c) => { c.beginPath(); c.moveTo(-10, -20); c.quadraticCurveTo(10, 30, 0, 60); c.lineTo(-30, 40); c.closePath(); }, fg); P.fill(ctx, P.path([[-60, 100], [60, 70], [80, 110], [-80, 140]]), C.ivory, 0.9); }
    if (kind === 'glasses') { ctx.strokeStyle = bg; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(30, -44); ctx.lineTo(-20, -42); ctx.stroke(); ctx.beginPath(); ctx.ellipse(50, -40, 14, 12, 0, 0, 6.283); ctx.stroke(); }
    if (kind === 'short' || kind === 'glasses') P.fill(ctx, (c) => { c.beginPath(); c.ellipse(-10, -100, 70, 28, -0.2, 0, 6.283); }, fg);
    ctx.restore();
    ctx.lineWidth = 8; ctx.strokeStyle = P.goldGrad(ctx, -150, -190, 150, 190); ctx.beginPath(); ctx.ellipse(0, 0, 150, 190, 0, 0, 6.283); ctx.stroke();
    ctx.lineWidth = 2; ctx.strokeStyle = C.gold3; ctx.beginPath(); ctx.ellipse(0, 0, 138, 178, 0, 0, 6.283); ctx.stroke();
    P.fan(ctx, 0, -192, 34, { col: C.gold, up: true, lw: 3, fill: C.navy, ribs: 6 });
    ctx.restore();
    if (name) { const nk = P.pop(t, nameT, 0.35); if (nk > 0) P.at(ctx, x, y + 205 * s, nk, 0, () => { const w = P.measure(ctx, name, 34, 'sans') + 60; P.panel(ctx, -w / 2, -30, w, sub ? 92 : 60, { fill: C.navy, shadow: 0.2, step: 8 });
      P.T(ctx, name, 0, 12, { size: 34, fam: 'sans', color: C.gold2 }); if (sub) P.T(ctx, sub, 0, 48, { size: 24, fam: 'sans', color: C.cream }); }); }
  };

  // ---------- generic silhouette people (no features), for crowds / families ----------
  P.person = (ctx, x, y, h, { col = C.cream, a = 1, kind = 'adult', bend = 0 } = {}) => { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = col; ctx.translate(x, y);
    const r = h * (kind === 'baby' ? 0.22 : 0.13); ctx.rotate(bend);
    if (kind === 'baby') { ctx.beginPath(); ctx.ellipse(0, -h * 0.35, h * 0.32, h * 0.35, 0, 0, 6.283); ctx.fill(); ctx.beginPath(); ctx.arc(0, -h * 0.82, r, 0, 6.283); ctx.fill(); }
    else { ctx.beginPath(); ctx.arc(0, -h + r, r, 0, 6.283); ctx.fill(); ctx.beginPath(); ctx.moveTo(-h * 0.17, -h + r * 2.3); ctx.quadraticCurveTo(0, -h + r * 1.9, h * 0.17, -h + r * 2.3); ctx.lineTo(h * 0.13, -h * 0.4); ctx.lineTo(h * 0.1, 0); ctx.lineTo(-h * 0.1, 0); ctx.lineTo(-h * 0.13, -h * 0.4); ctx.closePath(); ctx.fill(); }
    ctx.restore(); };

  // ---------- coin (Deco): heads = clock dial, tails = fan. spin = angle (cos → width) ----------
  P.coin = (ctx, x, y, r, spin = 0, { k = 1, face = null } = {}) => { if (k <= 0.01) return; const sx = Math.cos(spin); const heads = face != null ? face : sx >= 0;
    ctx.save(); ctx.translate(x, y); ctx.scale(Math.max(0.04, Math.abs(sx)) * k, k);
    P.circ(ctx, 4, 6, r, '#000000', 0.25); P.circ(ctx, 0, 0, r, P.goldGrad(ctx, -r, -r, r, r)); P.ringL(ctx, 0, 0, r * 0.86, C.gold4, 3);
    if (heads) { P.circ(ctx, 0, 0, r * 0.62, C.ivory); for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283; P.line(ctx, Math.cos(a) * r * 0.5, Math.sin(a) * r * 0.5, Math.cos(a) * r * 0.58, Math.sin(a) * r * 0.58, C.ink, 2); } P.line(ctx, 0, 0, 0, -r * 0.42, C.ink, 4); P.line(ctx, 0, 0, r * 0.3, r * 0.1, C.ink, 4); }
    else P.fan(ctx, 0, r * 0.35, r * 0.6, { col: C.gold4, lw: 3, ribs: 7 });
    ctx.restore(); };

  // ---------- cells, chromosomes ----------
  P.cell = (ctx, x, y, r, t, { col = C.rose, a = 1, split = 0, nucleus = C.plum, seed = 1, dead = 0 } = {}) => { if (a <= 0.01 || r <= 1) return; ctx.save(); ctx.globalAlpha *= a;
    const d = r * 0.95 * split; const wob = (i) => 1 + 0.04 * Math.sin(t * 2 + i + seed);
    const body = P.mix(col, C.grey, dead);
    if (split > 0.02) { for (const sx of [-1, 1]) { P.fill(ctx, (c) => { c.beginPath(); c.ellipse(x + sx * d, y, r * (1 - split * 0.25) * wob(sx), r * (1 - split * 0.25), 0, 0, 6.283); }, body); P.circ(ctx, x + sx * d, y, r * 0.32, nucleus); } }
    else { P.fill(ctx, (c) => { c.beginPath(); c.ellipse(x, y, r * wob(0) * (1 + split), r, 0, 0, 6.283); }, body); P.circ(ctx, x, y, r * 0.36, P.mix(nucleus, C.grey, dead)); }
    ctx.restore(); };
  // X chromosome: two arms; telomere caps (gold) shrink with cap (0..1)
  P.chromo = (ctx, x, y, s, t, { cap = 1, col = C.blue, capCol = C.gold2, k = 1, rot = 0 } = {}) => { if (k <= 0.01) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot + Math.sin(t * 0.8) * 0.04); ctx.scale(s * k, s * k);
    for (const [a, b] of [[-0.5, 0.5], [0.5, -0.5]]) { ctx.save(); ctx.rotate(a * 0.55); P.fill(ctx, P.rrect(-26, -200, 52, 400, 26), col); P.stroke(ctx, P.rrect(-26, -200, 52, 400, 26), C.ink, 4);
      for (let i = -3; i <= 3; i++) P.line(ctx, -22, i * 46, 22, i * 46, P.mix(col, C.ink, 0.35), 5);
      const ch = 60 * clamp(cap); if (ch > 1) { P.fill(ctx, P.rrect(-28, -200 - ch * 0.15, 56, ch, 22), capCol); P.fill(ctx, P.rrect(-28, 200 - ch * 0.85, 56, ch, 22), capCol); }
      ctx.restore(); void b; }
    P.circ(ctx, 0, 0, 22, P.mix(col, C.ink, 0.3)); ctx.restore(); };
  // a glass culture dish seen from above
  P.dish = (ctx, x, y, r, { k = 1 } = {}) => { if (k <= 0.01) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
    P.fill(ctx, (c) => { c.beginPath(); c.ellipse(6, 10, r, r * 0.92, 0, 0, 6.283); }, '#000000', 0.25);
    P.fill(ctx, (c) => { c.beginPath(); c.ellipse(0, 0, r, r * 0.92, 0, 0, 6.283); }, P.rgba(C.sky, 0.25)); P.stroke(ctx, (c) => { c.beginPath(); c.ellipse(0, 0, r, r * 0.92, 0, 0, 6.283); }, C.cream, 6);
    P.stroke(ctx, (c) => { c.beginPath(); c.ellipse(0, 0, r - 14, r * 0.92 - 14, 0, 0, 6.283); }, C.cream, 2, 0.6);
    P.stroke(ctx, (c) => { c.beginPath(); c.arc(0, 0, r * 0.8, -2.4, -1.6); }, '#FFFFFF', 6, 0.35); ctx.restore(); };

  // ---------- animals (flat Deco: solid shapes, gold rim, simple eye) ----------
  P.shark = (ctx, x, y, s, t, { k = 1, col = '#566479', belly = '#8C96A8' } = {}) => { if (k <= 0.01) return; ctx.save(); ctx.translate(x, y + Math.sin(t * 1.2) * 6); ctx.scale(s * k, s * k);
    const sw = Math.sin(t * 1.6) * 0.08;
    const body = (c) => { c.beginPath(); c.moveTo(-300, 0); c.quadraticCurveTo(-200, -60, 40, -70); c.quadraticCurveTo(220, -66, 300, -10); c.quadraticCurveTo(310, 10, 290, 22); c.quadraticCurveTo(160, 60, -40, 54); c.quadraticCurveTo(-220, 40, -300, 0); c.closePath(); };
    ctx.save(); ctx.translate(-300, 0); ctx.rotate(sw); P.fill(ctx, P.path([[0, 0], [-110, -80], [-80, 0], [-100, 60]]), col); ctx.restore();
    P.fill(ctx, body, col); P.fill(ctx, (c) => { c.beginPath(); c.moveTo(-200, 30); c.quadraticCurveTo(0, 70, 270, 20); c.quadraticCurveTo(160, 40, -200, 30); }, belly);
    P.fill(ctx, P.path([[-20, -66], [10, -120], [50, -68]]), col); P.fill(ctx, P.path([[60, 40], [20, 110], [120, 46]]), col);
    P.circ(ctx, 220, -22, 7, C.ink); P.circ(ctx, 222, -24, 2, C.cream);
    for (let i = 0; i < 5; i++) P.line(ctx, 150 - i * 14, -30, 146 - i * 14, 10, P.mix(col, C.ink, 0.3), 3);
    P.stroke(ctx, body, C.gold, 3, 0.7); ctx.restore(); };
  P.whale = (ctx, x, y, s, t, { k = 1, col = '#2B3546' } = {}) => { if (k <= 0.01) return; ctx.save(); ctx.translate(x, y + Math.sin(t * 0.9) * 8); ctx.scale(s * k, s * k);
    const body = (c) => { c.beginPath(); c.moveTo(-320, 10); c.quadraticCurveTo(-120, -40, 80, -110); c.quadraticCurveTo(250, -170, 330, -30); c.quadraticCurveTo(320, 60, 160, 80); c.quadraticCurveTo(-80, 90, -320, 10); c.closePath(); };
    ctx.save(); ctx.translate(-320, 10); ctx.rotate(Math.sin(t * 1.1) * 0.12); P.fill(ctx, P.path([[0, 0], [-90, -70], [-60, 0], [-90, 60]]), col); ctx.restore();
    P.fill(ctx, body, col); P.fill(ctx, (c) => { c.beginPath(); c.moveTo(150, 60); c.quadraticCurveTo(260, 70, 318, -10); c.quadraticCurveTo(300, 50, 200, 76); c.closePath(); }, C.ivory);
    P.stroke(ctx, (c) => { c.beginPath(); c.moveTo(130, -40); c.quadraticCurveTo(220, 30, 320, -30); }, C.ink, 4);
    P.circ(ctx, 170, -10, 7, C.ivory); P.fill(ctx, P.path([[20, 60], [-10, 130], [70, 70]]), col);
    P.stroke(ctx, body, C.gold, 3, 0.7); ctx.restore(); };
  P.clam = (ctx, x, y, s, t, { k = 1, bands = 1 } = {}) => { if (k <= 0.01) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * k, s * k);
    const sh = (c) => { c.beginPath(); c.moveTo(-160, 60); c.quadraticCurveTo(-170, -110, 0, -130); c.quadraticCurveTo(170, -110, 160, 60); c.quadraticCurveTo(0, 90, -160, 60); c.closePath(); };
    P.fill(ctx, sh, '#6B5440'); ctx.save(); sh(ctx); ctx.clip(); const nb = Math.round(28 * clamp(bands));
    for (let i = 0; i < nb; i++) { const f = 1 - i / 30; P.stroke(ctx, (c) => { c.beginPath(); c.ellipse(0, 70, 165 * f, 200 * f, 0, Math.PI, 0); }, i % 2 ? '#8A7055' : '#4F3D2E', 3); }
    ctx.restore(); P.stroke(ctx, sh, C.gold, 4); P.fill(ctx, (c) => { c.beginPath(); c.ellipse(0, -128, 24, 12, 0, 0, 6.283); }, '#4F3D2E'); ctx.restore(); };
  P.moleRat = (ctx, x, y, s, t, { k = 1 } = {}) => { if (k <= 0.01) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * k, s * k);
    const b = Math.sin(t * 4) * 3; const col = '#E9A9A0', dark = '#C9847C';
    const body = (c) => { c.beginPath(); c.moveTo(-150, 20); c.quadraticCurveTo(-160, -60, -40, -70 + b); c.quadraticCurveTo(80, -76, 140, -30); c.quadraticCurveTo(170, 0, 150, 30); c.quadraticCurveTo(20, 50, -150, 20); c.closePath(); };
    P.fill(ctx, body, col); for (let i = 0; i < 6; i++) P.stroke(ctx, (c) => { c.beginPath(); c.arc(-100 + i * 36, -10, 40, -1.9, -1.2); }, dark, 3);
    P.fill(ctx, P.rrect(150, 10, 10, 26, 3), C.ivory); P.fill(ctx, P.rrect(162, 10, 10, 26, 3), C.ivory); P.circ(ctx, 120, -36, 4, C.ink);
    for (const fx of [-110, -40, 50, 110]) P.fill(ctx, P.rrect(fx - 12, 24, 24, 20, 8), dark);
    P.stroke(ctx, (c) => { c.beginPath(); c.moveTo(-150, 10); c.quadraticCurveTo(-190, 20, -200, -6 + Math.sin(t * 3) * 6); }, dark, 6);
    P.stroke(ctx, body, C.gold, 3, 0.7); ctx.restore(); };

  // ---------- objects ----------
  P.titanic = (ctx, x, y, s, { k = 1, col = C.cream } = {}) => { if (k <= 0.01) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * k, s * k);
    P.fill(ctx, P.path([[-300, -30], [300, -30], [260, 40], [-270, 40]]), C.ink); P.fill(ctx, P.path([[-300, -30], [300, -30], [296, -18], [-298, -18]]), C.coral2);
    P.fill(ctx, P.rrect(-230, -70, 440, 42, 4), col); for (let i = 0; i < 4; i++) { P.fill(ctx, P.path([[-160 + i * 96, -70], [-130 + i * 96, -70], [-124 + i * 96, -150], [-152 + i * 96, -150]]), C.gold); P.fill(ctx, P.rrect(-154 + i * 96, -152, 30, 16, 2), C.ink); }
    for (let i = 0; i < 18; i++) P.circ(ctx, -210 + i * 24, -50, 4, C.navy); ctx.restore(); };
  P.cake = (ctx, x, y, s, t, { k = 1, candles = 5, lit = 1 } = {}) => { if (k <= 0.01) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * k, s * k);
    P.fill(ctx, P.stepRect(-130, -70, 260, 90, 8, 1), C.rose); P.fill(ctx, P.stepRect(-90, -140, 180, 74, 8, 1), C.cream); P.stroke(ctx, P.stepRect(-130, -70, 260, 90, 8, 1), C.gold, 3); P.stroke(ctx, P.stepRect(-90, -140, 180, 74, 8, 1), C.gold, 3);
    P.chevrons(ctx, 0, -30, 220, { n: 6, col: C.gold, a: 0.9, h: 16 });
    for (let i = 0; i < candles; i++) { const cx = -60 + (candles > 1 ? (i / (candles - 1)) * 120 : 60); P.fill(ctx, P.rrect(cx - 5, -190, 10, 50, 3), i % 2 ? C.sky : C.coral); if (lit > 0) { const f = 1 + 0.15 * Math.sin(t * 13 + i * 2); P.fill(ctx, (c) => { c.beginPath(); c.ellipse(cx, -200, 7 * f, 13 * f, 0, 0, 6.283); }, C.gold2, lit); P.glow(ctx, cx, -200, 40, C.gold2, lit * 0.7); } }
    P.fill(ctx, P.rrect(-150, 18, 300, 14, 6), C.gold3); ctx.restore(); };
  P.hourglass = (ctx, x, y, s, t, { k = 1, sand = 0.5, rot = 0 } = {}) => { if (k <= 0.01) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s * k, s * k);
    P.fill(ctx, P.rrect(-90, -150, 180, 18, 6), P.goldGrad(ctx, -90, 0, 90, 0)); P.fill(ctx, P.rrect(-90, 132, 180, 18, 6), P.goldGrad(ctx, -90, 0, 90, 0));
    const glass = (c) => { c.beginPath(); c.moveTo(-70, -132); c.lineTo(70, -132); c.quadraticCurveTo(70, -40, 8, 0); c.quadraticCurveTo(70, 40, 70, 132); c.lineTo(-70, 132); c.quadraticCurveTo(-70, 40, -8, 0); c.quadraticCurveTo(-70, -40, -70, -132); c.closePath(); };
    P.fill(ctx, glass, P.rgba(C.sky, 0.18)); ctx.save(); glass(ctx); ctx.clip(); const top = clamp(1 - sand); P.fill(ctx, P.rrect(-80, -120 + (1 - top) * 110, 160, top * 120 + 2, 0), C.gold2); P.fill(ctx, P.path([[-80, 132], [80, 132], [0, 132 - 120 * clamp(sand)]]), C.gold2);
    if (sand < 0.99) P.line(ctx, 0, 0, 0, 132, C.gold2, 3); ctx.restore(); P.stroke(ctx, glass, C.cream, 4);
    for (const sx of [-1, 1]) P.line(ctx, sx * 84, -132, sx * 84, 132, C.gold3, 8); ctx.restore(); };
  P.brandPlanet = (ctx, x, y, r, t, k = 1) => { if (k <= 0.01) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
    P.stroke(ctx, (c) => { c.beginPath(); c.ellipse(0, 0, r * 1.9, r * 0.5, -0.35, Math.PI, Math.PI * 2); }, C.gold, r * 0.14);
    P.circ(ctx, 0, 0, r, C.blue); P.fill(ctx, (c) => { c.beginPath(); c.arc(0, 0, r, 0, 6.283); c.clip(); c.rect(-r, r * 0.1, 2 * r, r); }, P.mix(C.blue, C.night, 0.3)); P.ringL(ctx, 0, 0, r, C.gold2, Math.max(2, r * 0.06));
    P.stroke(ctx, (c) => { c.beginPath(); c.ellipse(0, 0, r * 1.9, r * 0.5, -0.35, 0, Math.PI); }, C.gold, r * 0.14); ctx.restore(); };
  // progress: six small fans top-right; a chapter's fan is gilded when its chapter starts
  P.progress = (ctx, t, n, a = 1) => { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a;
    const x0 = G.W - 110 - 5 * 44, y = 96; P.panel(ctx, x0 - 36, y - 40, 5 * 44 + 72, 60, { fill: C.night, shadow: 0, step: 7, inner: false, lw: 2.5 });
    for (let i = 0; i < 6; i++) { const x = x0 + i * 44; const on = i < n; P.fan(ctx, x, y + 6, on ? 18 : 14, { col: on ? C.gold2 : C.navy3, fill: on ? C.gold4 : null, lw: 2.5, ribs: 5 }); }
    ctx.restore(); };
  // a big year/age plate that ticks like an odometer
  P.odometer = (ctx, x, y, val, { size = 120, k = 1, digits = 3, col = C.gold2, label = null } = {}) => { if (k <= 0.01) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
    const dw = size * 0.78, w = dw * digits + 40; P.panel(ctx, -w / 2, -size * 0.75, w, size * 1.3, { fill: C.night, shadow: 0.3 });
    for (let d = 0; d < digits; d++) { const p = Math.pow(10, digits - 1 - d); const v = val / p; const dig = Math.floor(v) % 10; const fr = d === digits - 1 ? v - Math.floor(v) : clamp((v % 1 - (1 - 1 / p)) * p); const xx = -w / 2 + 20 + dw * (d + 0.5);
      ctx.save(); ctx.beginPath(); ctx.rect(xx - dw / 2 + 4, -size * 0.6, dw - 8, size * 1.0); ctx.clip(); P.fill(ctx, P.rrect(xx - dw / 2 + 4, -size * 0.6, dw - 8, size * 1.0, 6), C.navy2);
      const off = (d === digits - 1 ? fr : fr) * size; G.text(ctx, String(dig), xx, size * 0.3 - off, { size, fam: 'Limelight', weight: 400, color: col, align: 'center', boil: 0 }); G.text(ctx, String((dig + 1) % 10), xx, size * 0.3 - off + size, { size, fam: 'Limelight', weight: 400, color: col, align: 'center', boil: 0 }); ctx.restore(); }
    if (label) P.T(ctx, label, 0, size * 0.98, { size: 30, fam: 'sans', color: C.cream });
    ctx.restore(); };
})();
