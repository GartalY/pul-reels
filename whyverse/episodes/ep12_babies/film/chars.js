// ep12 characters, all in torn paper:
//  Ch.stork — STELLA, the narrator: a white paper stork with black wing tips, an orange beak that opens with the voice (mouth 0..1),
//    blinking eye, legs; gestures: idle | point | up | cheer | shrug | think | wave | worried | carry (a baby bundle in her beak strap).
//    Origin = between her feet. Height ≈ 420 px at s = 1. dir 1 faces right.
//  P.doll — a paper-doll person: kind 'adult' | 'child' | 'elder' | 'woman' | 'grad'; colours by seed; optional grey ghost (a = alpha).
//  P.baby — a swaddled baby bundle.
(function () {
  const G = globalThis.G, U = globalThis.U, Ch = globalThis.Ch, P = globalThis.P; const C = P.C; const { clamp, lerp, ease } = U;
  const limbLine = (ctx, pts, lw, col) => { ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.stroke(); };

  Ch.stork = (ctx, o = {}) => {
    const { x = 0, y = 0, s = 1, t = 0, dir = 1, gesture = 'idle', mouth = 0, eyes = 'open', a = 1, k = 1, bob = 1, sweat = 0, bundle = false, fly = 0 } = o;
    if (a <= 0.01 || k <= 0.01) return; const kk = ease.outBack(clamp(k), 1.6);
    ctx.save(); ctx.translate(x, y); ctx.globalAlpha *= a;
    if (!fly) { ctx.save(); ctx.globalAlpha *= 0.18; ctx.fillStyle = '#3A2410'; ctx.beginPath(); ctx.ellipse(0, 0, 120 * s, 14 * s, 0, 0, 7); ctx.fill(); ctx.restore(); }
    ctx.scale(s * dir * kk, s * kk);
    const breath = Math.sin(t * 2.2) * 3 * bob, hv = fly ? Math.sin(t * 3.1) * 10 : 0;
    // legs (behind)
    if (!fly) { limbLine(ctx, [[-24, -200], [-20, -100], [-16, 0]], 9, '#E58B3A'); limbLine(ctx, [[10, -200], [20, -100], [26, 0]], 9, '#E58B3A'); limbLine(ctx, [[-36, 0], [6, 0]], 7, '#E58B3A'); limbLine(ctx, [[4, 0], [46, 0]], 7, '#E58B3A'); }
    else { limbLine(ctx, [[-30, -170 + hv], [-130, -150 + hv], [-180, -146 + hv]], 9, '#E58B3A'); }
    ctx.translate(0, hv + breath);
    // wing angles from gesture
    let wn = 0, wf = 0; const sw = Math.sin(t * 3) * 0.05;
    switch (gesture) { case 'point': wn = 2.75 + sw; break; case 'up': wn = 2.2 + sw; break; case 'cheer': wn = 1.6 + Math.sin(t * 9) * 0.18; wf = 1.4 + Math.sin(t * 9 + 1) * 0.18; break;
      case 'shrug': wn = 0.9 + sw; wf = 0.7; break; case 'wave': wn = 1.9 + Math.sin(t * 9) * 0.3; break; case 'think': wn = 0.35 + sw; break; case 'worried': wn = 0.5; wf = 0.4; break; default: wn = 0.06 + sw * 0.5; }
    if (fly) { wn = 0.9 + Math.sin(t * 6) * 0.8; wf = 0.8 + Math.sin(t * 6 + 0.4) * 0.8; }
    // wings hinge at the shoulder and lie back along the body (ang 0); positive ang swings them up and forward
    const wing = (side, ang, key) => { ctx.save(); ctx.translate(46 + side * 4, -268); ctx.rotate(ang);
      P.cPoly(ctx, 'stw' + key, [[10, -16], [-60, -30], [-150, -22], [-200, 6], [-140, 30], [-40, 30], [14, 18]], side > 0 ? C.wht : '#EFE8DA', { seed: 5 + key, depth: 1 });
      P.cPoly(ctx, 'stwt' + key, [[-130, -20], [-196, -6], [-236, 22], [-200, 34], [-140, 28]], '#2A2A33', { seed: 7 + key, depth: 0.4 });
      ctx.restore(); };
    wing(-1, wf * 0.9, 0); // far wing
    // body + tail
    P.cPoly(ctx, 'sttail', [[-110, -250], [-196, -232], [-200, -210], [-118, -214]], '#2A2A33', { seed: 9, depth: 0.6 });
    P.cEll(ctx, -14, -246, 118, 66, C.wht, { seed: 11, depth: 1.4, rot: -0.14 });
    // neck: thick white S-curve
    const nk = (c) => { c.beginPath(); c.moveTo(56, -270); c.quadraticCurveTo(96, -330, 70, -372); c.quadraticCurveTo(48, -410, 78, -432); };
    ctx.save(); ctx.lineCap = 'round'; ctx.strokeStyle = 'rgba(52,34,18,0.14)'; ctx.lineWidth = 46; ctx.translate(3, 6); nk(ctx); ctx.stroke(); ctx.restore();
    ctx.save(); ctx.lineCap = 'round'; ctx.strokeStyle = C.wht; ctx.lineWidth = 40; nk(ctx); ctx.stroke(); ctx.restore();
    // head
    const hx = 88, hy = -440; P.cEll(ctx, hx, hy, 40, 36, C.wht, { seed: 13, depth: 1 });
    // beak: upper + lower jaw, opens with the voice
    const mo = clamp(mouth) * 0.28;
    ctx.save(); ctx.translate(hx + 26, hy + 6); ctx.rotate(-mo * 0.5); P.cPoly(ctx, 'stbu', [[0, -12], [120, -2], [124, 4], [0, 6]], '#F08A3C', { seed: 15, depth: 0.7, amp: 1.4 }); ctx.restore();
    ctx.save(); ctx.translate(hx + 26, hy + 10); ctx.rotate(mo * 0.7); P.cPoly(ctx, 'stbl', [[0, -2], [116, 2], [0, 12]], '#D9712A', { seed: 16, depth: 0.5, amp: 1.2 }); ctx.restore();
    if (bundle) { ctx.save(); ctx.translate(hx + 112, hy + 10); limbLine(ctx, [[0, 0], [-10, 60], [0, 90]], 4, '#C9A473'); limbLine(ctx, [[0, 0], [12, 60], [0, 90]], 4, '#C9A473'); P.baby(ctx, 0, 140, 0.9, t, { seed: 3 }); ctx.restore(); }
    // eye
    const bph = (t + 0.7) % 3.9; const blink = bph < 0.14 ? Math.sin((bph / 0.14) * Math.PI) : 0;
    if (eyes === 'happy') { ctx.strokeStyle = '#1D1D26'; ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(hx + 8, hy - 2, 9, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke(); }
    else { const er = eyes === 'wide' ? 12 : 10; ctx.fillStyle = '#1D1D26'; ctx.beginPath(); ctx.ellipse(hx + 8, hy - 6, er, Math.max(1.2, er * (1 - blink * 0.9)), 0, 0, 7); ctx.fill();
      if (blink < 0.5) { ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(hx + 11, hy - 9, 3.4, 0, 7); ctx.fill(); } }
    if (eyes === 'worried' || gesture === 'worried') limbLine(ctx, [[hx - 8, hy - 30], [hx + 22, hy - 22]], 5, '#1D1D26');
    // cheek blush
    P.cEll(ctx, hx - 8, hy + 14, 12, 8, 'rgba(240,138,150,0.55)', { depth: 0, rim: false, seed: 17 });
    if (sweat > 0.01) { ctx.save(); ctx.globalAlpha *= sweat; ctx.fillStyle = '#9FD3E6'; ctx.beginPath(); ctx.moveTo(hx - 36, hy - 30); ctx.quadraticCurveTo(hx - 24, hy - 6, hx - 36, hy); ctx.quadraticCurveTo(hx - 48, hy - 6, hx - 36, hy - 30); ctx.fill(); ctx.restore(); }
    wing(1, wn, 1); // near wing on top
    ctx.restore();
  };

  // ---------- paper-doll people ----------
  const SKINS = [C.skin1, C.skin2, C.skin3, C.skin4]; const SHIRTS = [C.teal, C.acc, C.mus, C.plum, C.sky2, C.pink2, C.grass2, C.navy2];
  P.doll = (ctx, x, y, s, t, { kind = 'adult', seed = 0, a = 1, k = 1, ghost = 0, shirt = null, hop = 0, wave = 0, depth = 0.8 } = {}) => {
    if (a <= 0.01 || k <= 0.01 || s <= 0.01) return; const kk = ease.outBack(clamp(k), 1.7);
    const skin = SKINS[Math.floor(U.hash(seed, 1) * 4)], sh = shirt || SHIRTS[Math.floor(U.hash(seed, 2) * SHIRTS.length)];
    const hair = kind === 'elder' ? C.hair3 : (U.hash(seed, 3) > 0.5 ? C.hair1 : C.hair2);
    const child = kind === 'child', H = child ? 0.62 : 1;
    ctx.save(); ctx.translate(x, y - Math.abs(Math.sin(t * 6 + seed)) * hop * 14); ctx.scale(s * kk, s * kk); ctx.globalAlpha *= a;
    if (ghost > 0) { ctx.globalAlpha *= 1 - ghost * 0.75; }
    const g = (c) => (ghost > 0 ? P.mix(c, '#CFC8BA', ghost) : c);
    const bodyH = 120 * H, headR = (child ? 30 : 32);
    // legs
    ctx.strokeStyle = g(C.ink); ctx.lineWidth = 16 * (child ? 0.85 : 1); ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-14, -70 * H); ctx.lineTo(-16, -4); ctx.moveTo(14, -70 * H); ctx.lineTo(16, -4); ctx.stroke();
    // body (dress for 'woman', cape for grad)
    const top = -70 * H - bodyH;
    if (kind === 'woman' || (kind === 'elder' && U.hash(seed, 4) > 0.5)) P.cPoly(ctx, 'dress' + kind + Math.round(H * 10), [[-26, top], [26, top], [52, -50 * H], [-52, -50 * H]], g(sh), { seed: seed % 5 + 1, depth });
    else P.cPoly(ctx, 'shirt' + Math.round(H * 10), [[-34, top + 6], [34, top + 6], [38, -64 * H], [-38, -64 * H]], g(sh), { seed: seed % 5 + 1, depth });
    // arms
    const wv = wave ? Math.sin(t * 8 + seed) * 0.4 : 0;
    ctx.strokeStyle = g(skin); ctx.lineWidth = 13; ctx.beginPath(); ctx.moveTo(-32, top + 16); ctx.lineTo(-44, top + 80 * H); ctx.moveTo(32, top + 16);
    if (wave) ctx.lineTo(32 + Math.cos(-1.2 + wv) * 70, top + 16 + Math.sin(-1.2 + wv) * 70); else ctx.lineTo(44, top + 80 * H); ctx.stroke();
    if (kind === 'elder') { ctx.strokeStyle = g('#7A5A3A'); ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(48, top + 70); ctx.lineTo(56, -2); ctx.stroke(); }
    // head + hair
    const hy = top - headR - 4;
    P.cEll(ctx, 0, hy, headR, headR * 1.05, g(skin), { seed: 3 + (seed % 4), depth: depth * 0.8, amp: 1.6 });
    if (kind === 'elder') { P.cEll(ctx, -20, hy - 14, 16, 14, g(hair), { seed: 4, depth: 0.3, amp: 1.5 }); P.cEll(ctx, 20, hy - 14, 16, 14, g(hair), { seed: 5, depth: 0.3, amp: 1.5 }); P.cEll(ctx, 0, hy - 26, 20, 11, g(hair), { seed: 6, depth: 0.3, amp: 1.4 }); }
    else if (kind === 'woman' || U.hash(seed, 5) > 0.6) { ctx.save(); ctx.beginPath(); ctx.arc(0, hy - 2, headR + 4, Math.PI * 0.95, Math.PI * 2.05); ctx.lineTo(headR + 6, hy + headR * 0.9); ctx.lineTo(-headR - 6, hy + headR * 0.9); ctx.closePath(); ctx.fillStyle = g(hair); ctx.globalAlpha *= 0.98; ctx.fill(); ctx.restore(); P.cEll(ctx, 0, hy + 6, headR * 0.8, headR * 0.82, g(skin), { seed: 8, depth: 0, rim: false, amp: 1 }); }
    else { ctx.save(); ctx.beginPath(); ctx.arc(0, hy - 2, headR + 2, Math.PI * 1.05, Math.PI * 1.95); ctx.quadraticCurveTo(0, hy - headR * 0.45, -headR - 1, hy - 8); ctx.fillStyle = g(hair); ctx.fill(); ctx.restore(); }
    if (kind === 'grad') { P.cPoly(ctx, 'cap', [[-46, hy - headR + 2], [0, hy - headR - 20], [46, hy - headR + 2], [0, hy - headR + 18]], g(C.ink), { seed: 2, depth: 0.6, amp: 1.2 }); }
    // face: two dots + smile (tiny, friendly)
    const bph = (t + seed * 0.37) % 4.3; const bl = bph < 0.12;
    ctx.fillStyle = g('#2A2018'); if (!bl) { ctx.beginPath(); ctx.arc(-10, hy - 2, 3.6, 0, 7); ctx.arc(10, hy - 2, 3.6, 0, 7); ctx.fill(); } else { ctx.fillRect(-14, hy - 2, 8, 2); ctx.fillRect(6, hy - 2, 8, 2); }
    ctx.strokeStyle = g('#2A2018'); ctx.lineWidth = 2.6; ctx.beginPath(); ctx.arc(0, hy + 7, 8, Math.PI * 0.2, Math.PI * 0.8); ctx.stroke();
    ctx.restore();
  };
  // swaddled baby bundle
  P.baby = (ctx, x, y, s, t, { seed = 0, a = 1, k = 1, color = null, rot = 0 } = {}) => {
    if (a <= 0.01 || k <= 0.01) return; const kk = ease.outBack(clamp(k), 1.8); const col = color || [C.pink, C.sky, C.mus, C.grass][seed % 4];
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot + Math.sin(t * 2 + seed) * 0.04); ctx.scale(s * kk, s * kk); ctx.globalAlpha *= a;
    P.cPoly(ctx, 'swad', [[-34, -30], [0, -44], [34, -30], [40, 20], [22, 52], [-22, 52], [-40, 20]], col, { seed: 21, depth: 1, amp: 2 });
    P.cEll(ctx, 0, -22, 24, 22, [C.skin1, C.skin2, C.skin3][seed % 3], { seed: 22, depth: 0.5, amp: 1.2 });
    P.cPoly(ctx, 'swadf', [[-38, -4], [38, -16], [40, 14], [-36, 20]], P.lt(col, 0.25), { seed: 23, depth: 0.6, amp: 1.6 });
    ctx.fillStyle = '#2A2018'; ctx.beginPath(); ctx.arc(-8, -22, 2.6, 0, 7); ctx.arc(8, -22, 2.6, 0, 7); ctx.fill();
    ctx.fillStyle = 'rgba(240,138,150,0.6)'; ctx.beginPath(); ctx.arc(-14, -14, 4, 0, 7); ctx.arc(14, -14, 4, 0, 7); ctx.fill();
    ctx.restore();
  };
  // a row/grid of dolls helper: returns positions
  P.grid = (n, cols, x0, y0, dx, dy) => Array.from({ length: n }, (_, i) => [x0 + (i % cols) * dx, y0 + Math.floor(i / cols) * dy]);
})();
