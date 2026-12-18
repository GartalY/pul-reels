// Whyverse ep16 — props and the guide. Guide "GOLDIE": a 1950s cartoon goldfish in a round bowl on a little three-legged
// atomic-age stand. Big eyes (blink), line eyebrows for moods, an "o" mouth driven by the measured voice (bubbles rise when she
// talks), a front fin that gestures (wave, point, think, cheer, shrug, present). Real people = silhouette cameos (profile in an
// oval mat + name plate), no faces, no photos. Everything is drawn MCM style (off-register fills, ink lines) — nothing boils.
(function () {
  const { U, G, P } = globalThis; const { clamp, lerp, ease } = U; const C = P.C; const H = P.H;
  const sh = P.shape;

  // ---------- GOLDIE ----------
  // o: x, y (feet of the stand / bottom of the fish when bowl=false), s, t, mood (happy|think|surprise|sad|worry|proud|sleepy),
  //    mouth 0..1, gesture (idle|wave|point|think|cheer|shrug|present), look [dx,dy], k pop-in, pointAng, bowl (true), flip
  P.goldie = (ctx, o) => {
    const { x, y, s = 1, t, mood = 'happy', mouth = 0, gesture = 'idle', look = [0, 0], k = 1, pointAng = -0.4, bowl = true, flip = 1 } = o;
    if (k <= 0.01) return; const kk = ease.outBack(clamp(k), 1.6);
    ctx.save(); ctx.translate(x, y); ctx.scale(s * kk * flip, s * kk); ctx.globalAlpha *= clamp(k * 2);
    const by = -250; // bowl centre
    if (bowl) {
      // stand: tapered legs + a little kidney top
      for (const lx of [-70, 0, 70]) P.line(ctx, lx * 0.55, -96, lx, 0, C.ink, 6);
      for (const lx of [-70, 0, 70]) P.circ(ctx, lx, 0, 7, C.ink);
      sh(ctx, P.ell(0, -100, 118, 22), C.mustard, { lw: 4 });
      // water + glass
      ctx.save(); P.circle(0, by, 150)(ctx); ctx.clip();
      const wl = by - 104 + Math.sin(t * 1.3) * 3;
      P.fill(ctx, (c) => { c.beginPath(); c.moveTo(-160, wl); for (let i = 0; i <= 16; i++) c.lineTo(-160 + i * 20, wl + Math.sin(t * 2 + i * 0.8) * 3); c.lineTo(160, by + 160); c.lineTo(-160, by + 160); c.closePath(); }, C.sky, 0.75);
      for (let i = 0; i < 11; i++) P.circ(ctx, -110 + i * 22, by + 128 + H(i, 5) * 8, 11 + H(i, 6) * 6, [C.tomato, C.mustard2, C.teal, C.paper][i % 4], 0.9);
      // a little weed
      P.stroke(ctx, (c) => { c.beginPath(); c.moveTo(-90, by + 130); c.quadraticCurveTo(-110 + Math.sin(t * 1.2) * 12, by + 60, -86, by + 10); }, C.olive2, 7);
      P.stroke(ctx, (c) => { c.beginPath(); c.moveTo(-74, by + 132); c.quadraticCurveTo(-60 + Math.sin(t * 1.4 + 1) * 10, by + 70, -78, by + 40); }, C.olive, 6);
      ctx.restore();
    }
    // the fish
    const fx = bowl ? Math.sin(t * 0.9) * 16 : 0, fy = bowl ? by + 4 + Math.sin(t * 1.7) * 7 : -90;
    ctx.save(); ctx.translate(fx, fy);
    const sw = Math.sin(t * 5.2) * 0.22;
    // tail (two lobes, sways)
    ctx.save(); ctx.translate(-58, 0); ctx.rotate(sw);
    sh(ctx, (c) => { c.beginPath(); c.moveTo(6, 0); c.quadraticCurveTo(-30, -60, -72, -54); c.quadraticCurveTo(-46, -14, -50, 0); c.quadraticCurveTo(-46, 14, -72, 54); c.quadraticCurveTo(-30, 60, 6, 0); c.closePath(); }, C.orange2, { lw: 4 });
    for (const yy of [-24, 0, 24]) P.line(ctx, -6, 0, -48, yy * 1.6, C.ink, 2, 0.5);
    ctx.restore();
    // back fin (behind body) + dorsal fin
    sh(ctx, (c) => { c.beginPath(); c.moveTo(-30, -40); c.quadraticCurveTo(-4, -92 + Math.sin(t * 3) * 6, 30, -44); c.closePath(); }, C.orange2, { lw: 4 });
    // body
    sh(ctx, (c) => { c.beginPath(); c.moveTo(-64, 0); c.bezierCurveTo(-50, -58, 40, -62, 70, -10); c.bezierCurveTo(78, 8, 60, 52, 0, 50); c.bezierCurveTo(-40, 48, -60, 24, -64, 0); c.closePath(); }, C.orange, { lw: 4.5 });
    P.fill(ctx, P.ell(10, 26, 44, 16, -0.08), C.mustard2, 0.55);
    // scales: three little arcs
    for (let i = 0; i < 3; i++) P.stroke(ctx, (c) => { c.beginPath(); c.arc(-34 + i * 16, -4 + (i % 2) * 14, 9, -1.2, 1.2); }, C.orange2, 2.5, 0.8);
    // eyes (blink every ~3.3 s), pupils follow look
    const bl = (t % 3.3) < 0.11 || mood === 'sleepy' ? 0.18 : 1; const wide = mood === 'surprise' ? 1.25 : 1;
    const eyes = [[20, -18], [46, -20]];
    for (const [ex, ey] of eyes) { P.fill(ctx, P.ell(ex, ey, 13 * wide, 15 * wide * bl), C.white); P.stroke(ctx, P.ell(ex, ey, 13 * wide, 15 * wide * bl), C.ink, 3);
      if (bl > 0.5) { P.circ(ctx, ex + 3 + look[0] * 4, ey + 2 + look[1] * 4, 6.5, C.ink); P.circ(ctx, ex + 5 + look[0] * 4, ey - 1 + look[1] * 4, 2.2, C.white); } }
    // eyebrows (line), mood
    const brow = { happy: 0.12, think: -0.3, surprise: 0.3, sad: -0.45, worry: -0.5, proud: 0.05, sleepy: 0 }[mood] || 0;
    eyes.forEach(([ex, ey], i) => { const sx = i ? 1 : -1; const yy = ey - 24 - (mood === 'surprise' ? 7 : 0); P.line(ctx, ex - 10, yy + sx * brow * 10, ex + 10, yy - sx * brow * 10, C.ink, 4); });
    // mouth
    const mx = 66, my = 8; const m = clamp(mouth);
    if (m > 0.08) { P.fill(ctx, P.ell(mx, my, 6 + m * 3, 4 + m * 9), C.tomato2); P.stroke(ctx, P.ell(mx, my, 6 + m * 3, 4 + m * 9), C.ink, 3); }
    else if (mood === 'sad' || mood === 'worry') P.stroke(ctx, (c) => { c.beginPath(); c.arc(mx - 4, my + 10, 9, -2.6, -0.6); }, C.ink, 3.5);
    else if (mood === 'surprise') { P.fill(ctx, P.ell(mx, my, 7, 9), C.tomato2); }
    else P.stroke(ctx, (c) => { c.beginPath(); c.arc(mx - 6, my - 4, 10, 0.3, 2.0); }, C.ink, 3.5);
    if (mood === 'happy' || mood === 'proud') P.circ(ctx, 34, 6, 7, C.tomato, 0.35);
    // front fin (gesture)
    let fa; switch (gesture) {
      case 'wave': fa = -1.9 + Math.sin(t * 9) * 0.45; break; case 'point': fa = pointAng; break; case 'think': fa = -2.6; break;
      case 'cheer': fa = -2.1 + Math.sin(t * 12) * 0.25; break; case 'shrug': fa = -0.9 + Math.sin(t * 2) * 0.1; break; case 'present': fa = -0.2; break;
      default: fa = 0.9 + Math.sin(t * 3.4) * 0.25; }
    const fl = gesture === 'point' || gesture === 'present' ? 66 : 50;
    ctx.save(); ctx.translate(4, 22); ctx.rotate(fa);
    sh(ctx, (c) => { c.beginPath(); c.moveTo(0, -10); c.quadraticCurveTo(fl * 0.6, -22, fl, 0); c.quadraticCurveTo(fl * 0.6, 22, 0, 10); c.closePath(); }, C.orange2, { lw: 3.5 });
    ctx.restore();
    // bubbles while talking (from the mouth, rise)
    for (let i = 0; i < 5; i++) { const ph = (t * 0.9 + i / 5) % 1; const live = P.talk(t - ph * 1.1); if (live < 0.25) continue;
      P.ringL(ctx, mx + 10 + Math.sin(ph * 9 + i) * 8, my - 20 - ph * 130, 4 + ph * 7, C.white, 2.5, (1 - ph) * 0.9); }
    ctx.restore();
    if (bowl) { // glass on top
      P.stroke(ctx, (c) => { c.beginPath(); c.arc(0, by, 150, -1.05, Math.PI + 1.05); }, C.ink, 5);
      P.stroke(ctx, P.ell(0, by - 130, 76, 14), C.ink, 4); P.stroke(ctx, (c) => { c.beginPath(); c.arc(0, by, 128, -2.6, -2.1); }, C.white, 8, 0.8);
      P.stroke(ctx, (c) => { c.beginPath(); c.arc(0, by, 128, 0.35, 0.5); }, C.white, 6, 0.5);
    }
    ctx.restore();
  };

  // ---------- UPA-style person (geometric) ----------
  // feet at (x,y), height h. kind: adult|teen|kid. hair: short|bob|long|bun|bald. pose: stand|sit
  P.person = (ctx, x, y, h, { col = C.teal, skin = '#F0C9A0', hair = 'short', hairCol = C.ink, a = 1, look = 0, arm = 0, legs = true, mood = 'plain', phone = false, t = 0 } = {}) => {
    if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); const s = h / 300; ctx.scale(s, s);
    if (legs) { P.line(ctx, -22, -120, -26, -4, C.ink, 9); P.line(ctx, 22, -120, 26, -4, C.ink, 9); P.line(ctx, -26, -4, -44, -2, C.ink, 9); P.line(ctx, 26, -4, 44, -2, C.ink, 9); }
    sh(ctx, P.path([[-44, -110], [-30, -226], [30, -226], [44, -110]]), col, { lw: 4 });
    // arms
    const ar = arm; P.line(ctx, -32, -214, -58 - ar * 10, -150 - ar * 60, C.ink, 7); P.line(ctx, 32, -214, 58, -150, C.ink, 7);
    if (phone) { sh(ctx, P.rrect(40, -190, 30, 50, 6), C.ink2, { lw: 2.5, off: [3, 2] }); P.glow(ctx, 55, -170, 60, C.sky2, 0.5); }
    // head
    P.line(ctx, 0, -226, 0, -244, C.ink, 9);
    sh(ctx, P.ell(0, -286, 40, 48), skin, { lw: 4 });
    if (hair === 'short') sh(ctx, (c) => { c.beginPath(); c.moveTo(-42, -280); c.quadraticCurveTo(-46, -344, 4, -338); c.quadraticCurveTo(46, -334, 42, -290); c.quadraticCurveTo(10, -318, -42, -280); c.closePath(); }, hairCol, { lw: 3 });
    if (hair === 'bob' || hair === 'long') sh(ctx, (c) => { c.beginPath(); c.moveTo(-46, hair === 'long' ? -200 : -250); c.quadraticCurveTo(-56, -346, 2, -340); c.quadraticCurveTo(56, -344, 46, hair === 'long' ? -200 : -250); c.lineTo(36, -300); c.quadraticCurveTo(0, -330, -36, -300); c.closePath(); }, hairCol, { lw: 3 });
    if (hair === 'bun') { sh(ctx, P.circle(4, -342, 18), hairCol, { lw: 3 }); sh(ctx, (c) => { c.beginPath(); c.moveTo(-42, -276); c.quadraticCurveTo(-44, -338, 2, -334); c.quadraticCurveTo(44, -336, 42, -276); c.quadraticCurveTo(6, -312, -42, -276); c.closePath(); }, hairCol, { lw: 3 }); }
    // face: dot eyes, nose line, mouth
    const lx = look * 8; P.circ(ctx, -14 + lx, -288, 4.5, C.ink); P.circ(ctx, 14 + lx, -288, 4.5, C.ink); P.line(ctx, 2 + lx, -284, 8 + lx, -268, C.ink, 3);
    if (mood === 'tired') { P.line(ctx, -22 + lx, -298, -6 + lx, -294, C.ink, 3); P.line(ctx, 6 + lx, -294, 22 + lx, -298, C.ink, 3); P.line(ctx, -8 + lx, -256, 10 + lx, -256, C.ink, 3); }
    else if (mood === 'happy') P.stroke(ctx, (c) => { c.beginPath(); c.arc(lx, -262, 12, 0.3, 2.8); }, C.ink, 3);
    else P.line(ctx, -8 + lx, -256, 8 + lx, -256, C.ink, 3);
    ctx.restore();
  };

  // ---------- the phone with a feed ----------
  // scroll = pixels the feed has moved; seed picks the card contents; mode 'feed' | 'end' (a last page) | fn(ctx) custom screen
  const ICONS = ['cat', 'star', 'laugh', 'ball', 'heart', 'mount', 'note', 'cake', 'dog', 'wow'];
  P.feedIcon = (ctx, kind, x, y, s, t) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    switch (kind) {
      case 'cat': sh(ctx, (c) => { c.beginPath(); c.moveTo(-40, 30); c.lineTo(-40, -20); c.lineTo(-30, -50); c.lineTo(-14, -30); c.lineTo(14, -30); c.lineTo(30, -50); c.lineTo(40, -20); c.lineTo(40, 30); c.closePath(); }, C.mustard, { lw: 3 }); P.circ(ctx, -14, -2, 5, C.ink); P.circ(ctx, 14, -2, 5, C.ink); P.line(ctx, -4, 12, 4, 12, C.ink, 3); break;
      case 'star': P.atom(ctx, 0, 0, 50, C.mustard2, 1, t * 0.5); break;
      case 'laugh': sh(ctx, P.circle(0, 0, 40), C.mustard2, { lw: 3 }); P.stroke(ctx, (c) => { c.beginPath(); c.arc(-14, -6, 7, 3.4, 6.0); }, C.ink, 3); P.stroke(ctx, (c) => { c.beginPath(); c.arc(14, -6, 7, 3.4, 6.0); }, C.ink, 3); P.fill(ctx, (c) => { c.beginPath(); c.arc(0, 8, 18, 0, Math.PI); c.closePath(); }, C.tomato2); break;
      case 'ball': sh(ctx, P.circle(0, 0, 38), C.white, { lw: 3 }); P.fill(ctx, P.path([[0, -14], [13, -4], [8, 12], [-8, 12], [-13, -4]]), C.ink); break;
      case 'heart': sh(ctx, (c) => { c.beginPath(); c.moveTo(0, 34); c.bezierCurveTo(-60, -6, -26, -50, 0, -20); c.bezierCurveTo(26, -50, 60, -6, 0, 34); c.closePath(); }, C.tomato, { lw: 3 }); break;
      case 'mount': sh(ctx, P.path([[-50, 30], [-14, -30], [6, 0], [20, -18], [50, 30]]), C.teal, { lw: 3 }); P.circ(ctx, 26, -36, 10, C.mustard2); break;
      case 'note': P.line(ctx, 10, 20, 10, -36, C.ink, 6); P.line(ctx, 10, -36, 34, -28, C.ink, 6); sh(ctx, P.ell(-2, 22, 16, 12, -0.4), C.ink, { lw: 0, line: null }); break;
      case 'cake': sh(ctx, P.rrect(-38, -10, 76, 40, 6), C.pink, { lw: 3 }); P.line(ctx, 0, -10, 0, -32, C.ink, 4); P.fill(ctx, P.ell(0, -40, 5, 9), C.mustard2); break;
      case 'dog': sh(ctx, P.ell(0, 0, 38, 32), C.brown, { lw: 3 }); sh(ctx, P.ell(-36, -6, 12, 24, 0.3), C.ink, { lw: 0, line: null }); sh(ctx, P.ell(36, -6, 12, 24, -0.3), C.ink, { lw: 0, line: null }); P.circ(ctx, -12, -6, 5, C.ink); P.circ(ctx, 12, -6, 5, C.ink); P.circ(ctx, 0, 12, 7, C.ink); break;
      default: sh(ctx, P.circle(0, 0, 40), C.sky, { lw: 3 }); P.circ(ctx, -14, -8, 6, C.ink); P.circ(ctx, 14, -8, 6, C.ink); P.circ(ctx, 0, 14, 10, C.ink);
    }
    ctx.restore(); };
  P.phone = (ctx, x, y, s, t, { k = 1, scroll = 0, seed = 1, rot = 0, mode = 'feed', glow = 0, body = C.ink, bright = 1, endText = 'THE END' } = {}) => {
    if (k <= 0.01) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s * k, s * k); ctx.globalAlpha *= clamp(k * 2);
    if (glow > 0) P.glow(ctx, 0, 0, 520, C.sky2, glow);
    sh(ctx, P.rrect(-160, -320, 320, 640, 46), body, { lw: 5, shadow: 0.2, off: [9, 7] });
    ctx.save(); P.rrect(-140, -290, 280, 580, 26)(ctx); ctx.clip();
    ctx.fillStyle = P.mix(C.paper, C.white, 0.5); ctx.fillRect(-150, -300, 300, 600);
    if (typeof mode === 'function') mode(ctx);
    else if (mode === 'end') { P.T(ctx, endText, 0, 10, { size: 44 }); P.line(ctx, -80, 40, 80, 40, C.ink, 3); }
    else { const ch = 230; const first = Math.floor(scroll / ch) - 1;
      for (let i = first; i < first + 5; i++) { const yy = -290 + 14 + i * ch - scroll; const id = i + seed * 13; const col = [C.teal, C.mustard, C.tomato, C.olive, C.sky, C.pink, C.plum][Math.floor(H(id, 2) * 7)];
        sh(ctx, P.rrect(-122, yy, 244, ch - 24, 18), col, { lw: 3, off: [4, 3], tex: 0.08 });
        P.feedIcon(ctx, ICONS[Math.floor(H(id, 3) * ICONS.length)], -30, yy + 86, 1.1, t);
        P.fill(ctx, P.rrect(-100, yy + 160, 140, 12, 6), C.white, 0.75); P.fill(ctx, P.rrect(-100, yy + 182, 90, 10, 5), C.white, 0.55);
        P.feedIcon(ctx, 'heart', 82, yy + 172, 0.32, t); }
    }
    if (bright < 1) { ctx.fillStyle = 'rgba(10,20,25,' + (1 - bright) + ')'; ctx.fillRect(-150, -300, 300, 600); }
    ctx.restore();
    P.fill(ctx, P.rrect(-40, -306, 80, 10, 5), C.ink2);
    ctx.restore(); };
  // a cartoon hand with the thumb; swipe 0..1 moves the thumb up
  P.thumb = (ctx, x, y, s, swipe = 0, { col = '#F0C9A0' } = {}) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    sh(ctx, (c) => { c.beginPath(); c.moveTo(-70, 260); c.quadraticCurveTo(-90, 80, -30, 40); c.lineTo(60, 30); c.quadraticCurveTo(110, 60, 90, 260); c.closePath(); }, col, { lw: 4 });
    const ty = -swipe * 70; ctx.save(); ctx.translate(-20, 50); ctx.rotate(-0.35 + swipe * 0.15);
    sh(ctx, P.rrect(-24, -120 + ty, 48, 150, 24), col, { lw: 4 }); P.stroke(ctx, P.rrect(-14, -112 + ty, 28, 30, 10), C.ink, 2.5, 0.6); ctx.restore(); ctx.restore(); };

  // ---------- bedroom at night ----------
  P.bedroom = (ctx, t, { k = 1, phoneGlow = 1, clock = '1:00', mood = 'tired' } = {}) => {
    // window with a crescent moon + atomic stars
    sh(ctx, P.rrect(180, 150, 380, 300, 20), C.night2, { lw: 5 });
    P.line(ctx, 370, 150, 370, 450, C.ink, 5); P.line(ctx, 180, 300, 560, 300, C.ink, 5);
    P.fill(ctx, P.circle(470, 220, 40), C.paper); P.fill(ctx, P.circle(488, 210, 36), C.night2);
    for (let i = 0; i < 6; i++) P.atom(ctx, 210 + H(i, 7) * 330, 170 + H(i, 8) * 260, 10 + H(i, 9) * 8, C.mustard2, 0.6 + 0.4 * Math.sin(t * 2 + i), 0);
    // bed
    sh(ctx, P.rrect(560, 560, 1000, 120, 26), C.brown, { lw: 5 });
    sh(ctx, P.rrect(560, 440, 60, 300, 20), C.brown, { lw: 5 });
    for (const lx of [600, 1520]) P.line(ctx, lx, 680, lx - (lx < 1000 ? 20 : -20), 780, C.ink, 9);
    sh(ctx, P.ell(720, 520, 110, 48, -0.1), C.white, { lw: 4 });
    // sleeper: head on the pillow, blanket
    sh(ctx, P.ell(740, 488, 54, 60, 0.15), '#F0C9A0', { lw: 4 });
    sh(ctx, (c) => { c.beginPath(); c.moveTo(690, 450); c.quadraticCurveTo(700, 410, 760, 418); c.quadraticCurveTo(800, 430, 792, 470); c.quadraticCurveTo(750, 440, 690, 450); c.closePath(); }, C.ink, { lw: 3 });
    const blink = (t % 2.9) < 0.12 ? 0.2 : 1;
    for (const ex of [752, 778]) { if (mood === 'tired') { P.line(ctx, ex - 8, 482, ex + 8, 484, C.ink, 4); P.fill(ctx, P.ell(ex, 490, 5, 4 * blink), C.ink); } else P.circ(ctx, ex, 488, 5, C.ink); }
    P.line(ctx, 760, 518, 778, 516, C.ink, 3);
    sh(ctx, (c) => { c.beginPath(); c.moveTo(790, 470); c.quadraticCurveTo(1100, 430, 1540, 470); c.lineTo(1560, 600); c.quadraticCurveTo(1100, 640, 800, 600); c.closePath(); }, C.teal, { lw: 5 });
    P.dots(ctx, 820, 490, 700, 100, { col: C.white, a: 0.12, step: 30, r: 4 });
    // arm holding the phone over the face
    P.line(ctx, 880, 520, 930, 420, '#E3B58A', 18); P.line(ctx, 880, 520, 930, 420, C.ink, 3, 0.4);
    // night table + alarm clock
    sh(ctx, P.rrect(1600, 560, 180, 40, 10), C.mustard, { lw: 4 }); for (const lx of [1620, 1760]) P.line(ctx, lx, 600, lx + (lx < 1700 ? -10 : 10), 760, C.ink, 7);
    P.alarm(ctx, 1690, 500, 0.9, clock, t);
    void k; void phoneGlow;
  };
  P.alarm = (ctx, x, y, s, txt, t) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    for (const bx of [-50, 50]) sh(ctx, P.circle(bx, -66, 20), C.tomato, { lw: 3 });
    sh(ctx, P.rrect(-80, -60, 160, 110, 24), C.tomato, { lw: 4 }); P.fill(ctx, P.rrect(-60, -38, 120, 64, 10), C.night2);
    P.T(ctx, txt, 0, 12, { size: 42, color: C.tomato, fam: 'head' }); ctx.restore(); };

  // ---------- stopping-cue objects ----------
  P.book = (ctx, x, y, s, t, { open = 1, page = 0, k = 1, last = false } = {}) => { if (k <= 0.01) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * k, s * k);
    sh(ctx, P.path([[-190, -110], [0, -96], [190, -110], [190, 110], [0, 124], [-190, 110]]), C.tomato2, { lw: 4 });
    sh(ctx, P.path([[-176, -100], [0, -88], [0, 112], [-176, 100]]), C.white, { lw: 3, off: [3, 2] });
    sh(ctx, P.path([[0, -88], [176, -100], [176, 100], [0, 112]]), C.white, { lw: 3, off: [3, 2] });
    for (let i = 0; i < 6; i++) { P.line(ctx, -150, -60 + i * 24, -30, -56 + i * 24, C.ink, 3, 0.35); if (!last || i < 3) P.line(ctx, 30, -56 + i * 24, 150, -60 + i * 24, C.ink, 3, 0.35); }
    if (last) P.T(ctx, 'THE END', 90, 60, { size: 26, fam: 'head' });
    if (page > 0 && page < 1) { const a = page * Math.PI; P.shape(ctx, P.path([[0, -88], [Math.cos(a) * 176, -100 + Math.sin(a) * -20], [Math.cos(a) * 176, 100 + Math.sin(a) * -20], [0, 112]]), C.paper, { lw: 3, off: [2, 2] }); }
    ctx.restore(); };
  P.newspaper = (ctx, x, y, s, { k = 1, rot = 0 } = {}) => { if (k <= 0.01) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s * k, s * k);
    sh(ctx, P.rrect(-150, -200, 300, 400, 6), C.white, { lw: 4 });
    P.T(ctx, 'THE DAILY', 0, -150, { size: 40, fam: 'head' }); P.line(ctx, -130, -130, 130, -130, C.ink, 3);
    sh(ctx, P.rrect(-130, -114, 120, 100, 6), C.sky, { lw: 2.5, off: [3, 2] });
    for (let i = 0; i < 10; i++) P.line(ctx, i < 4 ? 0 : -130, -104 + i * 26, 130, -104 + i * 26, C.ink, 3, 0.35);
    P.T(ctx, 'LAST PAGE', 0, 186, { size: 22, fam: 'head', color: C.tomato2 }); ctx.restore(); };
  P.tv = (ctx, x, y, s, t, { k = 1, screen = null, ant = true } = {}) => { if (k <= 0.01) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * k, s * k);
    if (ant) { P.line(ctx, 0, -160, -70, -260, C.ink, 5); P.line(ctx, 0, -160, 80, -250, C.ink, 5); P.circ(ctx, -70, -260, 8, C.ink); P.circ(ctx, 80, -250, 8, C.ink); }
    for (const lx of [-120, 120]) P.line(ctx, lx * 0.7, 140, lx, 230, C.ink, 8);
    sh(ctx, P.rrect(-230, -170, 460, 320, 60), C.teal, { lw: 5, shadow: 0.15 });
    ctx.save(); P.rrect(-190, -136, 300, 250, 50)(ctx); ctx.clip(); ctx.fillStyle = C.night2; ctx.fillRect(-200, -150, 320, 280); if (screen) { ctx.translate(-40, -11); screen(ctx); } ctx.restore();
    P.stroke(ctx, P.rrect(-190, -136, 300, 250, 50), C.ink, 4);
    P.circ(ctx, 170, -80, 22, C.mustard2); P.ringL(ctx, 170, -80, 22, C.ink, 3); P.circ(ctx, 170, -10, 22, C.mustard2); P.ringL(ctx, 170, -10, 22, C.ink, 3);
    for (let i = 0; i < 4; i++) P.line(ctx, 150, 40 + i * 16, 190, 40 + i * 16, C.ink, 3);
    ctx.restore(); };

  // ---------- pigeon + Skinner box ----------
  P.pigeon = (ctx, x, y, s, t, { peck = 0, k = 1, flip = 1, col = '#8E97A6', happy = 0 } = {}) => { if (k <= 0.01) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * k * flip, s * k);
    P.line(ctx, -10, 0, -14, 50, C.tomato2, 6); P.line(ctx, 16, 0, 20, 50, C.tomato2, 6);
    sh(ctx, (c) => { c.beginPath(); c.moveTo(-90, -10); c.lineTo(-130, 10); c.lineTo(-84, 20); c.quadraticCurveTo(-60, 40, 10, 30); c.quadraticCurveTo(60, 20, 56, -30); c.quadraticCurveTo(20, -70, -50, -50); c.closePath(); }, col, { lw: 4 });
    sh(ctx, (c) => { c.beginPath(); c.moveTo(-60, -30); c.quadraticCurveTo(-10, -50, 30, -10); c.quadraticCurveTo(-20, 10, -60, -30); c.closePath(); }, P.mix(col, C.ink, 0.25), { lw: 3 });
    const a = -peck * 0.9; ctx.save(); ctx.translate(40, -40); ctx.rotate(a);
    sh(ctx, P.circle(14, -26, 26), col, { lw: 4 }); P.fill(ctx, P.ell(4, -2, 16, 10), C.teal, 0.8);
    sh(ctx, P.path([[36, -30], [62, -22], [36, -16]]), C.mustard, { lw: 3, off: [2, 2] });
    P.circ(ctx, 20, -32, 6, C.ink); P.circ(ctx, 21, -34, 2, C.white);
    if (happy > 0) for (let i = 0; i < 3; i++) P.atom(ctx, 30 + i * 26, -80 - i * 10, 10 * happy, C.mustard2, happy);
    ctx.restore(); ctx.restore(); };
  P.skinnerBox = (ctx, x, y, s, t, { k = 1, light = 0, food = 0, keyPress = 0 } = {}) => { if (k <= 0.01) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * k, s * k);
    sh(ctx, P.rrect(-300, -240, 600, 400, 24), C.mustard, { lw: 5, shadow: 0.15 });
    P.fill(ctx, P.rrect(-270, -210, 540, 340, 14), C.paper, 0.95);
    // the key (round button) on the back wall, the light above it, the food tray under it
    P.circ(ctx, 170, -150, 18, light > 0 ? P.mix(C.paper2, C.mustard2, light) : C.paper2); P.ringL(ctx, 170, -150, 18, C.ink, 3); if (light > 0) P.glow(ctx, 170, -150, 80, C.mustard2, light);
    sh(ctx, P.circle(170, -70 + keyPress * 4, 26), C.tomato, { lw: 4 });
    sh(ctx, P.rrect(120, 40, 100, 40, 8), C.ink2, { lw: 3 });
    for (let i = 0; i < 6; i++) if (food > 0) P.circ(ctx, 140 + (i % 3) * 22, 50 - Math.floor(i / 3) * 10 - (1 - food) * 40 * (i % 2 + 1), 7, C.brown, clamp(food * 3 - i * 0.3));
    P.line(ctx, -270, 130, 270, 130, C.ink, 4);
    ctx.restore(); };

  // ---------- monkey, juice, light ----------
  P.monkey = (ctx, x, y, s, t, { k = 1, happy = 0, look = 0, sip = 0 } = {}) => { if (k <= 0.01) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * k, s * k);
    P.stroke(ctx, (c) => { c.beginPath(); c.moveTo(-60, 40); c.quadraticCurveTo(-150, 20 + Math.sin(t * 2) * 10, -130, -60); }, C.brown, 10);
    sh(ctx, P.ell(0, 30, 70, 80), C.brown, { lw: 4 });
    for (const ex of [-74, 74]) { sh(ctx, P.circle(ex, -110, 26), C.brown, { lw: 4 }); P.circ(ctx, ex, -110, 12, C.pink); }
    sh(ctx, P.circle(0, -100, 70), C.brown, { lw: 4 });
    sh(ctx, P.ell(0, -82, 50, 46), '#E7C29A', { lw: 3, off: [3, 2] });
    for (const ex of [-20, 20]) { P.circ(ctx, ex + look * 5, -104, 8, C.ink); P.circ(ctx, ex + 2 + look * 5, -107, 2.5, C.white); }
    if (happy > 0.5) P.stroke(ctx, (c) => { c.beginPath(); c.arc(0, -70, 18, 0.3, 2.84); }, C.ink, 4); else if (sip > 0) P.fill(ctx, P.ell(0, -62, 8, 6), C.ink); else P.line(ctx, -12, -62, 12, -62, C.ink, 4);
    ctx.restore(); };
  P.bulb = (ctx, x, y, s, on, { k = 1 } = {}) => { if (k <= 0.01) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * k, s * k);
    if (on > 0) { P.glow(ctx, 0, -10, 170, C.mustard2, on); for (let i = 0; i < 8; i++) { const a = i / 8 * 6.283; P.line(ctx, Math.cos(a) * 64, -10 + Math.sin(a) * 64, Math.cos(a) * (64 + 26 * on), -10 + Math.sin(a) * (64 + 26 * on), C.mustard3, 5, on); } }
    sh(ctx, P.circle(0, -10, 46), on > 0.3 ? C.mustard2 : C.paper2, { lw: 4 }); sh(ctx, P.rrect(-24, 30, 48, 34, 6), C.grey, { lw: 3 }); ctx.restore(); };
  P.drop = (ctx, x, y, s, col = C.orange) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); sh(ctx, (c) => { c.beginPath(); c.moveTo(0, -30); c.quadraticCurveTo(24, 4, 0, 22); c.quadraticCurveTo(-24, 4, 0, -30); c.closePath(); }, col, { lw: 3, off: [3, 2] }); ctx.restore(); };
  // a neuron "spike train" strip: base line with spikes at given times (relative 0..1 positions), drawn up to k
  P.spikes = (ctx, x, y, w, list, k, { col = C.ink, h = 70, quiet = null } = {}) => { const xe = x + w * clamp(k); P.line(ctx, x, y, xe, y, col, 3);
    for (const p of list) { const px = x + w * p; if (px > xe) continue; P.line(ctx, px, y, px, y - h, col, 4); }
    if (quiet) { const [a, b] = quiet; const qa = x + w * a, qb = Math.min(xe, x + w * b); if (qb > qa) P.fill(ctx, P.rrect(qa, y - 8, qb - qa, 16, 8), C.sky, 0.6); } };

  // ---------- mouse ----------
  P.mouse = (ctx, x, y, s, t, { k = 1, run = 0, flip = 1, col = '#B9B4AA', happy = 0 } = {}) => { if (k <= 0.01) return; ctx.save(); ctx.translate(x, y + Math.abs(Math.sin(t * 14)) * -8 * run); ctx.scale(s * k * flip, s * k);
    P.stroke(ctx, (c) => { c.beginPath(); c.moveTo(-70, 0); c.quadraticCurveTo(-130, -10 + Math.sin(t * 6) * 10, -150, -50); }, C.pink, 5);
    sh(ctx, (c) => { c.beginPath(); c.moveTo(-74, 10); c.quadraticCurveTo(-70, -60, 10, -52); c.quadraticCurveTo(60, -40, 80, 0); c.quadraticCurveTo(40, 14, -74, 10); c.closePath(); }, col, { lw: 4 });
    sh(ctx, P.circle(20, -60, 24), col, { lw: 3.5 }); P.circ(ctx, 20, -60, 12, C.pink);
    P.circ(ctx, 52, -22, 5, C.ink); P.circ(ctx, 82, -2, 6, C.pink);
    for (const d of [-6, 6]) P.line(ctx, 80, -2 + d * 0.3, 110, -8 + d * 1.4, C.ink, 2, 0.6);
    if (happy > 0) P.stroke(ctx, (c) => { c.beginPath(); c.arc(64, 2, 8, 0.2, 2.6); }, C.ink, 3);
    ctx.restore(); };
  P.sweet = (ctx, x, y, s) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); sh(ctx, P.ell(0, 0, 40, 26), C.pink, { lw: 3.5 }); P.fill(ctx, P.ell(-10, -8, 12, 6), C.white, 0.6);
    for (const sx of [-1, 1]) sh(ctx, P.path([[sx * 38, 0], [sx * 70, -22], [sx * 70, 22]]), C.pink, { lw: 3.5 }); ctx.restore(); };

  // ---------- goldfish lever (Plymouth) ----------
  P.lever = (ctx, x, y, s, press = 0) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); P.line(ctx, 0, 0, 0, -120, C.ink, 6); ctx.rotate(-0.3 + press * 0.5); sh(ctx, P.rrect(-8, -130, 16, 120, 8), C.tomato, { lw: 3 }); sh(ctx, P.circle(0, -134, 16), C.tomato, { lw: 3 }); ctx.restore(); };

  // ---------- EU stars, stamps, timers ----------
  P.euFlag = (ctx, x, y, r, t, { k = 1, spin = 0 } = {}) => { if (k <= 0.01) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
    sh(ctx, P.rrect(-r * 1.5, -r * 1.05, r * 3, r * 2.1, 18), '#2C4FA3', { lw: 4 });
    for (let i = 0; i < 12; i++) { const a = (i / 12) * 6.283 + spin; const sx = Math.cos(a) * r * 0.66, sy = Math.sin(a) * r * 0.66; ctx.save(); ctx.translate(sx, sy); ctx.fillStyle = C.mustard2; ctx.beginPath(); for (let j = 0; j < 10; j++) { const rr = j % 2 ? r * 0.045 : r * 0.11; const aa = -Math.PI / 2 + j * Math.PI / 5; ctx.lineTo(Math.cos(aa) * rr, Math.sin(aa) * rr); } ctx.closePath(); ctx.fill(); ctx.restore(); }
    ctx.restore(); };
  P.stamp = (ctx, s, x, y, t, t0, { size = 90, col = C.tomato2, rot = -0.12 } = {}) => { if (t < t0) return; const a = clamp((t - t0) / 0.14); const k = lerp(1.8, 1, ease.outCubic(a));
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(k, k); ctx.globalAlpha *= a; const w = P.measure(ctx, s, size) + 60, h = size * 1.3;
    P.stroke(ctx, P.rrect(-w / 2, -h / 2, w, h, 16), col, 8); P.stroke(ctx, P.rrect(-w / 2 + 12, -h / 2 + 12, w - 24, h - 24, 10), col, 3);
    G.text(ctx, s, 0, size * 0.35, { size, fam: 'Jost', weight: 800, color: col, align: 'center', boil: 0 }); ctx.restore(); };
  P.timer = (ctx, x, y, r, frac, { k = 1, col = C.tomato } = {}) => { if (k <= 0.01) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
    sh(ctx, P.rrect(-16, -r - 34, 32, 22, 6), C.ink2, { lw: 3 }); sh(ctx, P.circle(0, 0, r), C.white, { lw: 5 });
    if (frac > 0) P.fill(ctx, (c) => { c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, r * 0.86, -Math.PI / 2, -Math.PI / 2 + 6.283 * clamp(frac)); c.closePath(); }, col, 0.9);
    for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283; P.line(ctx, Math.cos(a) * r * 0.86, Math.sin(a) * r * 0.86, Math.cos(a) * r * 0.96, Math.sin(a) * r * 0.96, C.ink, 3); }
    ctx.restore(); };
  P.toggle = (ctx, x, y, s, on, { k = 1, label = '' } = {}) => { if (k <= 0.01) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * k, s * k);
    sh(ctx, P.rrect(-70, -38, 140, 76, 38), on > 0.5 ? C.olive : C.grey, { lw: 4 }); sh(ctx, P.circle(lerp(-32, 32, clamp(on)), 0, 28), C.white, { lw: 3.5 });
    if (label) P.T(ctx, label, 0, 92, { size: 34 }); ctx.restore(); };

  // ---------- silhouette cameos (real people: profile only, no features) ----------
  // kind: 'short' | 'long' (shoulder-length hair) | 'bald' | 'bob' (woman) | 'glasses'
  const profile = (c) => {
    c.beginPath(); c.moveTo(-120, 170); c.quadraticCurveTo(-110, 100, -40, 88); c.lineTo(-30, 50);
    c.quadraticCurveTo(-78, 20, -74, -40); c.quadraticCurveTo(-70, -112, 0, -120); c.quadraticCurveTo(52, -118, 58, -60);
    c.quadraticCurveTo(60, -40, 64, -30); c.lineTo(80, -4); c.lineTo(62, 4); c.quadraticCurveTo(66, 14, 60, 18); c.quadraticCurveTo(66, 24, 58, 30);
    c.quadraticCurveTo(60, 50, 40, 56); c.quadraticCurveTo(28, 62, 26, 80); c.quadraticCurveTo(70, 96, 120, 120); c.lineTo(130, 170); c.closePath(); };
  const hairPath = (c, kind) => { c.beginPath();
    if (kind === 'long') { c.moveTo(-84, 70); c.quadraticCurveTo(-96, -60, -40, -124); c.quadraticCurveTo(30, -150, 64, -80); c.quadraticCurveTo(20, -98, -20, -80); c.quadraticCurveTo(-40, 0, -30, 70); c.closePath(); }
    else if (kind === 'bob') { c.moveTo(-86, 40); c.quadraticCurveTo(-100, -80, -20, -130); c.quadraticCurveTo(50, -150, 70, -70); c.quadraticCurveTo(30, -100, -6, -86); c.quadraticCurveTo(-20, -20, -40, 50); c.closePath(); }
    else if (kind === 'bald') { c.moveTo(-76, -20); c.quadraticCurveTo(-80, -60, -60, -70); c.quadraticCurveTo(-50, -40, -62, -10); c.closePath(); }
    else { c.moveTo(-78, -30); c.quadraticCurveTo(-84, -120, -10, -132); c.quadraticCurveTo(50, -134, 62, -78); c.quadraticCurveTo(20, -104, -30, -96); c.quadraticCurveTo(-50, -60, -60, -20); c.closePath(); } };
  P.cameo = (ctx, x, y, s, kind, t, { k = 1, name = null, sub = null, bg = C.mustard2, nameT = 0, fill = C.ink } = {}) => {
    if (k <= 0.01) return; const kk = ease.outBack(clamp(k), 1.5);
    ctx.save(); ctx.translate(x, y); ctx.scale(s * kk, s * kk); ctx.globalAlpha *= clamp(k * 2);
    sh(ctx, P.ell(0, 0, 150, 185), bg, { lw: 5, shadow: 0.18, off: [8, 6] });
    ctx.save(); P.ell(0, 0, 146, 181)(ctx); ctx.clip(); ctx.translate(-6, 30);
    P.fill(ctx, profile, fill); P.fill(ctx, (c) => hairPath(c, kind), fill);
    if (kind === 'glasses') P.stroke(ctx, (c) => { c.beginPath(); c.arc(42, -44, 16, 0, 6.283); c.moveTo(26, -44); c.lineTo(-30, -40); }, bg, 4);
    ctx.restore();
    if (name) { const nk = pop(t, nameT, 0.4); if (nk > 0) P.at(ctx, 0, 220, nk, 0, () => { const w = Math.max(P.measure(ctx, name, 40), sub ? P.measure(ctx, sub, 26, 'head', 500) : 0) + 60;
        P.shape(ctx, P.rrect(-w / 2, -40, w, sub ? 100 : 70, 20), C.white, { lw: 4, off: [6, 4], shadow: 0.12 }); P.T(ctx, name, 0, 10, { size: 40 }); if (sub) P.T(ctx, sub, 0, 46, { size: 26, weight: 500, color: C.ink2 }); }); }
    ctx.restore(); };
  const pop = P.pop;

  // ---------- brand + progress ----------
  P.brandPlanet = (ctx, x, y, r, t, k = 1) => { if (k <= 0.01) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
    P.stroke(ctx, (c) => { c.beginPath(); c.ellipse(0, 0, r * 1.9, r * 0.5, -0.35, Math.PI, Math.PI * 2); }, C.mustard, r * 0.14);
    sh(ctx, P.circle(0, 0, r), C.teal, { lw: Math.max(2, r * 0.07), off: [r * 0.08, r * 0.06] });
    P.stroke(ctx, (c) => { c.beginPath(); c.ellipse(0, 0, r * 1.9, r * 0.5, -0.35, 0, Math.PI); }, C.mustard, r * 0.14); ctx.restore(); };
  // progress: six atomic stars top-right in a pill; a chapter's star turns mustard when its chapter starts
  P.progress = (ctx, t, n, a = 1) => { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= a;
    const x0 = G.W - 108 - 5 * 42, y = 88; P.shape(ctx, P.rrect(x0 - 36, y - 32, 5 * 42 + 72, 64, 32), C.white, { lw: 3, off: [4, 3] });
    for (let i = 0; i < 6; i++) { const x = x0 + i * 42; const on = i < n; P.atom(ctx, x, y, on ? 21 : 13, on ? C.tomato : C.grey, on ? 1 : 0.7, on ? t * 0.3 : 0); }
    ctx.restore(); };
})();
