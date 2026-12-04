// Ep13 characters. Guide = KIP, a little gold key: round bow with a face (lip-synced mouth, blinks), a shaft with teeth,
// two thin arms. Gestures: idle, point, cheer, shrug, worry, wave, think. People = toy figurines (capsule body + round head).
(function () {
  const { U, G, P } = globalThis; const { clamp, lerp, ease } = U; const C = P.C; const Ch = globalThis.Ch;
  // origin = tip of the shaft (where it "stands"); s = scale (1 → about 300 px tall)
  Ch.kip = (ctx, { x, y, s = 1, t = 0, gesture = 'idle', mouth = 0, eyes = 'open', dir = 1, k = 1, color = C.gold, look = 0, hop = 0 } = {}) => {
    if (k <= 0.01) return; const sc = s * ease.outBack(clamp(k), 1.6);
    const bob = Math.sin(t * 2.2) * 5 + (gesture === 'cheer' ? -Math.abs(Math.sin(t * 7)) * 18 : 0) - hop;
    const tilt = gesture === 'point' ? 0.08 : gesture === 'worry' ? Math.sin(t * 9) * 0.03 : gesture === 'think' ? -0.07 : Math.sin(t * 1.3) * 0.03;
    ctx.save(); ctx.translate(x, y); ctx.scale(sc * dir, sc); ctx.globalAlpha *= clamp(k * 2);
    // contact shadow
    ctx.save(); ctx.globalAlpha *= 0.35; ctx.fillStyle = '#03061A'; ctx.beginPath(); ctx.ellipse(0, 4, 46 - bob * 0.6, 12, 0, 0, 7); ctx.fill(); ctx.restore();
    ctx.translate(0, bob); ctx.rotate(tilt);
    const dk = P.shade(color, -0.38), lt = P.shade(color, 0.3);
    // shaft + teeth (with a darker extruded side)
    const shaft = (c, ox, oy) => { c.save(); c.translate(ox, oy); c.beginPath(); c.moveTo(-13, -170); c.lineTo(13, -170); c.lineTo(13, -6); c.quadraticCurveTo(0, 6, -13, -6); c.closePath();
      c.moveTo(13, -70); c.lineTo(46, -70); c.lineTo(46, -46); c.lineTo(34, -46); c.lineTo(34, -34); c.lineTo(46, -34); c.lineTo(46, -12); c.lineTo(13, -12); c.closePath(); c.restore(); };
    ctx.fillStyle = dk; shaft(ctx, 6, 4); ctx.fill(); ctx.fillStyle = color; shaft(ctx, 0, 0); ctx.fill();
    ctx.fillStyle = lt; ctx.fillRect(-9, -166, 5, 150);
    // collar
    P.rect(ctx, -28 + 5, -186 + 4, 56, 20, 6, dk); P.rect(ctx, -28, -186, 56, 20, 6, color);
    // arms (behind the bow), hands = little circles
    const arm = (side) => { // side -1 = left, 1 = right
      let ax = side * 66, ay = -250, hx, hy;
      if (gesture === 'point' && side === 1) { hx = 150; hy = -280 + Math.sin(t * 4) * 4; }
      else if (gesture === 'cheer') { hx = side * 110; hy = -390 + Math.sin(t * 7 + side) * 10; }
      else if (gesture === 'shrug') { hx = side * 120; hy = -300; }
      else if (gesture === 'worry') { hx = side * 40; hy = -235; }
      else if (gesture === 'wave' && side === 1) { hx = 130 + Math.sin(t * 8) * 18; hy = -360; }
      else if (gesture === 'think' && side === 1) { hx = 30; hy = -190; }
      else { hx = side * 105; hy = -175 + Math.sin(t * 2 + side) * 6; }
      ctx.strokeStyle = dk; ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(ax, ay); ctx.quadraticCurveTo((ax + hx) / 2 + side * 10, (ay + hy) / 2 + 20, hx, hy); ctx.stroke();
      P.circ(ctx, hx, hy, 13, color); P.circ(ctx, hx - 3, hy - 3, 5, lt);
      if (gesture === 'shrug') { /* palms up: nothing extra */ }
    };
    arm(-1); arm(1);
    // the bow: a thick ring-plate with a face
    const R = 82, cy = -262;
    P.circ(ctx, 7, cy + 6, R, dk); const g = ctx.createRadialGradient(-26, cy - 30, 10, 0, cy, R); g.addColorStop(0, lt); g.addColorStop(1, color); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, cy, R, 0, 7); ctx.fill();
    // key-ring hole at the top
    P.circ(ctx, 0, cy - R + 22, 11, C.night); P.circ(ctx, 0, cy - R + 22, 11, 'rgba(0,0,0,0)');
    ctx.strokeStyle = dk; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(0, cy - R + 22, 11, 0, 7); ctx.stroke();
    // face
    const blink = (t % 3.7) < 0.12 || eyes === 'closed'; const ex = 26, ey = cy - 4, lx = look * 6;
    if (eyes === 'happy') { ctx.strokeStyle = C.ink; ctx.lineWidth = 6; ctx.lineCap = 'round'; for (const sx of [-1, 1]) { ctx.beginPath(); ctx.arc(sx * ex, ey + 6, 11, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke(); } }
    else for (const sx of [-1, 1]) { if (blink) { ctx.strokeStyle = C.ink; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(sx * ex - 10 + lx, ey); ctx.lineTo(sx * ex + 10 + lx, ey); ctx.stroke(); }
      else { const big = eyes === 'wide' ? 1.25 : 1; P.ell(ctx, sx * ex + lx, ey, 11 * big, 14 * big, C.ink); P.circ(ctx, sx * ex + lx + 4, ey - 5, 4, '#FFFFFF'); } }
    if (gesture === 'worry') { ctx.strokeStyle = C.ink; ctx.lineWidth = 4; for (const sx of [-1, 1]) { ctx.beginPath(); ctx.moveTo(sx * (ex + 14), ey - 26); ctx.lineTo(sx * (ex - 8), ey - 32); ctx.stroke(); } }
    // cheeks
    ctx.save(); ctx.globalAlpha *= 0.35; P.ell(ctx, -48, cy + 20, 12, 7, C.acc); P.ell(ctx, 48, cy + 20, 12, 7, C.acc); ctx.restore();
    // mouth
    const mo = clamp(mouth); const my = cy + 30;
    if (mo > 0.06) { P.ell(ctx, 0, my, 12 + mo * 6, 4 + mo * 13, '#5A1F1A'); P.ell(ctx, 0, my + 4 + mo * 6, 8, 3 + mo * 3, C.acc); }
    else { ctx.strokeStyle = C.ink; ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(0, my - 8, 14, Math.PI * 0.2, Math.PI * 0.8); ctx.stroke(); }
    ctx.restore();
  };
  // the narrator helper: Kip, talking whenever the voice is on
  P.narr = (ctx, t, x, y, s, gesture = 'idle', o = {}) => Ch.kip(ctx, Object.assign({ x, y, s, t, gesture, mouth: P.talk(t) }, o));

  // toy figurine (capsule body + round head + tiny dot eyes), a person without features
  P.fig = (ctx, x, y, s, t, { color = C.sky, skin = '#F1C9A5', k = 1, ghost = 0, seed = 1, bob = true, hair = null, glow = 0 } = {}) => {
    if (k <= 0.01) return; const sc = s * ease.outBack(clamp(k), 1.6); const b = bob ? Math.sin(t * 2.4 + seed) * 2.5 : 0;
    ctx.save(); ctx.translate(x, y + b); ctx.scale(sc, sc); ctx.globalAlpha *= clamp(k * 2) * (1 - ghost * 0.85);
    ctx.save(); ctx.globalAlpha *= 0.3; P.ell(ctx, 0, 2, 30, 9, '#03061A'); ctx.restore();
    if (glow) P.glow(ctx, 0, -60, 90, color, glow);
    P.rect(ctx, -24 + 4, -78 + 3, 48, 78, 22, P.shade(color, -0.4)); P.rect(ctx, -24, -78, 48, 78, 22, color); P.rect(ctx, -18, -72, 10, 50, 5, P.shade(color, 0.25));
    P.circ(ctx, 3, -100, 21, P.shade(skin, -0.3)); P.circ(ctx, 0, -103, 21, skin);
    if (hair) { ctx.fillStyle = hair; ctx.beginPath(); ctx.arc(0, -106, 21, Math.PI * 1.05, Math.PI * 1.95); ctx.fill(); }
    P.circ(ctx, -7, -102, 2.6, C.ink); P.circ(ctx, 7, -102, 2.6, C.ink);
    ctx.restore();
  };
})();
