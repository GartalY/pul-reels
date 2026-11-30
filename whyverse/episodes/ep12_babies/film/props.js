// ep12 props — every object is torn coloured paper (P.cBox / P.cEll / P.cPoly from cut.js). Origin = bottom centre unless noted.
(function () {
  const G = globalThis.G, U = globalThis.U, P = globalThis.P; const C = P.C; const { clamp, lerp, ease } = U;
  const T = (ctx, s, x, y, o = {}) => G.text(ctx, s, x, y, Object.assign({ size: 30, fam: 'Inter', weight: 900, color: C.ink, align: 'center', boil: 0 }, o));
  P.T = T;
  // house with roof + door + windows (lit windows flicker on with k)
  P.house = (ctx, x, y, s, { color = C.mus, roof = C.acc, k = 1, a = 1, seed = 1 } = {}) => { if (k <= 0.01) return; P.at(ctx, x, y, s * ease.outBack(clamp(k), 1.6), 0, () => { ctx.globalAlpha *= a;
    P.cBox(ctx, -90, -150, 180, 150, color, { seed, depth: 1.2 }); P.cPoly(ctx, 'roof', [[-112, -146], [0, -250], [112, -146]], roof, { seed: seed + 1, depth: 1.4 });
    P.cBox(ctx, -24, -86, 48, 86, C.ink, { seed: seed + 2, depth: 0.4 }); P.cBox(ctx, -72, -120, 36, 36, C.wht, { seed: seed + 3, depth: 0.3 }); P.cBox(ctx, 36, -120, 36, 36, C.wht, { seed: seed + 4, depth: 0.3 }); }); };
  // apartment block (w x h, window grid)
  P.block = (ctx, x, y, w, h, { color = C.sky2, k = 1, seed = 1, a = 1 } = {}) => { if (k <= 0.01) return; const hh = h * ease.outCubic(clamp(k)); ctx.save(); ctx.globalAlpha *= a;
    ctx.beginPath(); ctx.rect(x - 20, y - hh - 20, w + 40, hh + 40); ctx.clip(); P.cBox(ctx, x, y - h, w, h, color, { seed, depth: 1.2 });
    for (let r = 0; r < Math.floor((h - 40) / 60); r++) for (let c = 0; c < Math.floor((w - 20) / 50); c++) P.cBox(ctx, x + 18 + c * 50, y - h + 26 + r * 60, 28, 34, U.hash(r * 7 + c, seed) > 0.4 ? '#FFF3C4' : C.ink3, { seed: 3, depth: 0, rim: false, amp: 1.2 });
    ctx.restore(); };
  P.barn = (ctx, x, y, s, { k = 1 } = {}) => { if (k <= 0.01) return; P.at(ctx, x, y, s * ease.outBack(clamp(k), 1.5), 0, () => {
    P.cPoly(ctx, 'barn', [[-120, 0], [-120, -150], [-70, -210], [70, -210], [120, -150], [120, 0]], C.red, { seed: 2, depth: 1.4 }); P.cBox(ctx, -44, -110, 88, 110, C.wht, { seed: 3, depth: 0.5 }); P.cBox(ctx, -36, -102, 72, 102, C.acc2, { seed: 4, depth: 0.2 }); }); };
  P.tree = (ctx, x, y, s, { k = 1, seed = 1 } = {}) => { if (k <= 0.01) return; P.at(ctx, x, y, s * ease.outBack(clamp(k), 1.6), Math.sin(seed) * 0.02, () => { P.cBox(ctx, -10, -90, 20, 90, C.hair2, { seed, depth: 0.6 }); P.cEll(ctx, 0, -130, 64, 58, seed % 2 ? C.grass2 : C.grass, { seed: seed + 1, depth: 1.2 }); }); };
  P.school = (ctx, x, y, s, { k = 1 } = {}) => { if (k <= 0.01) return; P.at(ctx, x, y, s * ease.outBack(clamp(k), 1.5), 0, () => {
    P.cBox(ctx, -170, -170, 340, 170, C.pink2, { seed: 5, depth: 1.3 }); P.cPoly(ctx, 'sroof', [[-196, -166], [0, -250], [196, -166]], C.navy2, { seed: 6, depth: 1.4 });
    P.cEll(ctx, 0, -205, 26, 26, C.wht, { seed: 7, depth: 0.3 }); P.cBox(ctx, -30, -90, 60, 90, C.ink, { seed: 8, depth: 0.3 });
    for (const dx of [-130, -80, 80, 130]) P.cBox(ctx, dx - 18, -140, 36, 40, C.wht, { seed: 9 + dx, depth: 0.2 }); }); };
  P.book = (ctx, x, y, s, { color = C.teal, k = 1, rot = 0 } = {}) => { if (k <= 0.01) return; P.at(ctx, x, y, s * ease.outBack(clamp(k), 1.8), rot, () => { P.cBox(ctx, -50, -66, 100, 66, color, { seed: 31, depth: 1 }); P.cBox(ctx, -42, -60, 84, 10, C.wht, { seed: 32, depth: 0, rim: false }); }); };
  P.briefcase = (ctx, x, y, s, { k = 1 } = {}) => { if (k <= 0.01) return; P.at(ctx, x, y, s * ease.outBack(clamp(k), 1.8), 0, () => { P.cBox(ctx, -26, -96, 52, 22, C.hair2, { seed: 33, depth: 0.5 }); P.cBox(ctx, -70, -80, 140, 80, C.hair2, { seed: 34, depth: 1.1 }); P.cBox(ctx, -70, -50, 140, 8, C.kraft2, { seed: 35, depth: 0, rim: false }); }); };
  P.pills = (ctx, x, y, s, { k = 1 } = {}) => { if (k <= 0.01) return; P.at(ctx, x, y, s * ease.outBack(clamp(k), 1.8), -0.1, () => { P.cBox(ctx, -70, -100, 140, 100, C.sky, { seed: 36, depth: 1.1 }); for (let i = 0; i < 8; i++) P.cEll(ctx, -46 + (i % 4) * 31, -72 + Math.floor(i / 4) * 44, 11, 11, C.wht, { seed: 37 + i, depth: 0.3, amp: 1 }); }); };
  // calendar page with big text
  P.calendar = (ctx, x, y, s, label, { k = 1, color = C.acc, sub = null } = {}) => { if (k <= 0.01) return; P.at(ctx, x, y, s * ease.outBack(clamp(k), 1.6), -0.03, () => {
    P.cBox(ctx, -100, -220, 200, 220, C.wht, { seed: 41, depth: 1.3 }); P.cBox(ctx, -100, -220, 200, 56, color, { seed: 42, depth: 0.4 });
    for (const dx of [-50, 50]) P.cBox(ctx, dx - 7, -236, 14, 32, C.ink, { seed: 43, depth: 0.3, amp: 1 });
    T(ctx, label, 0, -78, { size: label.length > 4 ? 58 : 76, fam: 'Bungee', weight: 400 }); if (sub) T(ctx, sub, 0, -26, { size: 24, color: C.ink2, weight: 800 }); }); };
  P.clock = (ctx, x, y, r, t, { k = 1, speed = 1, color = C.wht } = {}) => { if (k <= 0.01) return; P.at(ctx, x, y, ease.outBack(clamp(k), 1.6), 0, () => {
    P.cEll(ctx, 0, 0, r, r, color, { seed: 44, depth: 1.2 }); for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283; ctx.fillStyle = C.ink; ctx.beginPath(); ctx.arc(Math.cos(a) * r * 0.78, Math.sin(a) * r * 0.78, r * 0.04, 0, 7); ctx.fill(); }
    ctx.strokeStyle = C.ink; ctx.lineCap = 'round'; ctx.lineWidth = r * 0.08; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(t * speed * 0.5 - 1.57) * r * 0.45, Math.sin(t * speed * 0.5 - 1.57) * r * 0.45); ctx.stroke();
    ctx.strokeStyle = C.acc; ctx.lineWidth = r * 0.05; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(t * speed * 6 - 1.57) * r * 0.7, Math.sin(t * speed * 6 - 1.57) * r * 0.7); ctx.stroke(); }); };
  P.wring = (ctx, x, y, s, { k = 1 } = {}) => { if (k <= 0.01) return; P.at(ctx, x, y, s * ease.outBack(clamp(k), 1.8), 0, () => { ctx.strokeStyle = C.mus; ctx.lineWidth = 16; ctx.beginPath(); ctx.arc(0, 0, 46, 0, 7); ctx.stroke(); ctx.strokeStyle = C.wht; ctx.lineWidth = 3; ctx.stroke(); P.cPoly(ctx, 'gem', [[-18, -46], [18, -46], [26, -62], [0, -86], [-26, -62]], C.sky, { seed: 45, depth: 0.8, amp: 1.2 }); }); };
  // coins: a stack of n coins
  P.coins = (ctx, x, y, n, s, { k = 1, color = C.mus, label = null } = {}) => { if (k <= 0.01) return; const m = Math.ceil(n * clamp(k)); P.at(ctx, x, y, s, 0, () => {
    for (let i = 0; i < m; i++) { P.cEll(ctx, Math.sin(i * 2.3) * 4, -14 - i * 16, 46, 15, i % 2 ? color : P.shade(color, 0.12), { seed: 46 + (i % 3), depth: 0.6, amp: 1.4 }); }
    if (label && m === n) T(ctx, label, 0, -14 - n * 16 - 36, { size: 34, fam: 'Bungee', weight: 400, color: C.ink }); }); };
  P.moneyBag = (ctx, x, y, s, sym, { k = 1, color = C.grass2 } = {}) => { if (k <= 0.01) return; P.at(ctx, x, y, s * ease.outBack(clamp(k), 1.7), 0, () => {
    P.cEll(ctx, 0, -90, 92, 90, color, { seed: 47, depth: 1.4 }); P.cPoly(ctx, 'bagneck', [[-34, -170], [34, -170], [50, -214], [-50, -214]], color, { seed: 48, depth: 1 }); P.cBox(ctx, -40, -184, 80, 18, C.mus2, { seed: 49, depth: 0.4 });
    T(ctx, sym, 0, -64, { size: 96, fam: 'Bungee', weight: 400, color: C.wht }); }); };
  P.note = P.note; // keep line.js handwritten notes
  P.bill = (ctx, x, y, s, rot, sym, { color = '#B9D9A8', a = 1 } = {}) => P.at(ctx, x, y, s, rot, () => { ctx.globalAlpha *= a; P.cBox(ctx, -80, -40, 160, 80, color, { seed: 51, depth: 1 }); P.cEll(ctx, 0, 0, 24, 24, P.lt(color, 0.35), { seed: 52, depth: 0, rim: false }); T(ctx, sym, 0, 11, { size: 30, fam: 'Bungee', weight: 400, color: P.shade(color, 0.45) }); });
  P.cradle = (ctx, x, y, s, { k = 1, rock = 0, t = 0 } = {}) => { if (k <= 0.01) return; P.at(ctx, x, y, s * ease.outBack(clamp(k), 1.6), Math.sin(t * 2) * 0.05 * rock, () => {
    P.cPoly(ctx, 'cradle', [[-150, -110], [150, -110], [120, -10], [-120, -10]], C.kraft2, { seed: 53, depth: 1.3 }); ctx.strokeStyle = C.kraft2; ctx.lineWidth = 14; ctx.beginPath(); ctx.arc(0, -40, 170, 0.35, Math.PI - 0.35); ctx.stroke(); }); };
  P.robot = (ctx, x, y, s, t, { k = 1 } = {}) => { if (k <= 0.01) return; P.at(ctx, x, y, s * ease.outBack(clamp(k), 1.7), Math.sin(t * 3) * 0.03, () => {
    P.cBox(ctx, -60, -150, 120, 110, C.grey, { seed: 54, depth: 1.2 }); P.cBox(ctx, -50, -250, 100, 86, C.grey, { seed: 55, depth: 1.2 }); P.cEll(ctx, -20, -208, 12, 12, C.sky, { seed: 56, depth: 0.2 }); P.cEll(ctx, 20, -208, 12, 12, C.sky, { seed: 57, depth: 0.2 });
    ctx.strokeStyle = C.ink; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(0, -250); ctx.lineTo(0, -280); ctx.stroke(); P.cEll(ctx, 0, -286, 10, 10, C.acc, { seed: 58, depth: 0.2 });
    P.cBox(ctx, -40, -40, 24, 40, C.grey2, { seed: 59, depth: 0.6 }); P.cBox(ctx, 16, -40, 24, 40, C.grey2, { seed: 60, depth: 0.6 }); }); };
  P.plane = (ctx, x, y, s, { k = 1, rot = -0.1 } = {}) => { if (k <= 0.01) return; P.at(ctx, x, y, s * ease.outBack(clamp(k), 1.6), rot, () => {
    P.cPoly(ctx, 'plw', [[-20, 0], [40, -90], [70, -90], [40, 0]], C.sky2, { seed: 61, depth: 0.8 }); P.cEll(ctx, 0, 0, 150, 26, C.wht, { seed: 62, depth: 1.2 }); P.cPoly(ctx, 'plt', [[-150, -4], [-176, -60], [-130, -60], [-110, -10]], C.acc, { seed: 63, depth: 0.8 });
    P.cPoly(ctx, 'plw2', [[-20, 6], [40, 80], [70, 80], [40, 6]], C.sky, { seed: 64, depth: 1.1 }); }); };
  P.ship = (ctx, x, y, s, t, { k = 1 } = {}) => { if (k <= 0.01) return; P.at(ctx, x, y + Math.sin(t * 1.6) * 6, s * ease.outBack(clamp(k), 1.4), Math.sin(t * 1.3) * 0.02, () => {
    P.cPoly(ctx, 'hull', [[-260, -80], [260, -80], [200, 20], [-220, 20]], C.navy2, { seed: 65, depth: 1.4 }); P.cBox(ctx, -150, -170, 220, 92, C.wht, { seed: 66, depth: 1.1 });
    P.cBox(ctx, 90, -230, 46, 150, C.acc, { seed: 67, depth: 1.2 }); for (let i = 0; i < 4; i++) P.cEll(ctx, -120 + i * 50, -126, 13, 13, C.sky2, { seed: 68 + i, depth: 0.2 }); }); };
  P.cake = (ctx, x, y, s, { k = 1 } = {}) => { if (k <= 0.01) return; P.at(ctx, x, y, s * ease.outBack(clamp(k), 1.7), 0, () => {
    P.cBox(ctx, -110, -90, 220, 90, C.wht, { seed: 71, depth: 1.2 }); P.cBox(ctx, -80, -170, 160, 80, C.pink, { seed: 72, depth: 1.2 }); P.cBox(ctx, -50, -230, 100, 60, C.wht, { seed: 73, depth: 1.2 });
    P.cEll(ctx, -20, -250, 14, 22, C.ink, { seed: 74, depth: 0.5 }); P.cEll(ctx, 20, -250, 14, 22, C.wht, { seed: 75, depth: 0.5 }); }); };
  P.heart = (ctx, x, y, s, { k = 1, color = C.acc } = {}) => { if (k <= 0.01) return; P.at(ctx, x, y, s * ease.outBack(clamp(k), 2), 0, () => P.cPoly(ctx, 'heart', [[0, 40], [-60, -10], [-62, -44], [-34, -62], [0, -40], [34, -62], [62, -44], [60, -10]], color, { seed: 76, depth: 1.3, amp: 2 })); };
  P.lever = (ctx, x, y, s, on, { k = 1 } = {}) => { if (k <= 0.01) return; P.at(ctx, x, y, s * ease.outBack(clamp(k), 1.6), 0, () => {
    P.cBox(ctx, -90, -60, 180, 60, C.grey2, { seed: 77, depth: 1.2 }); ctx.save(); ctx.translate(0, -40); ctx.rotate(lerp(-0.6, 0.6, on)); P.cBox(ctx, -10, -160, 20, 160, C.ink, { seed: 78, depth: 0.8 }); P.cEll(ctx, 0, -168, 30, 30, C.acc, { seed: 79, depth: 1 }); ctx.restore(); }); };
  // see-saw: left/right loads drawn by callbacks at the plank ends; tilt in radians (+ = right side down)
  P.seesaw = (ctx, x, y, w, tilt, left, right, { k = 1 } = {}) => { if (k <= 0.01) return; ctx.save(); ctx.translate(x, y); ctx.globalAlpha *= clamp(k * 2);
    P.cPoly(ctx, 'fulcrum', [[-60, 0], [0, -100], [60, 0]], C.kraft2, { seed: 80, depth: 1.2 });
    ctx.translate(0, -100); ctx.rotate(tilt); P.cBox(ctx, -w / 2, -14, w, 28, C.hair2, { seed: 81, depth: 1.2 });
    ctx.save(); ctx.translate(-w / 2 + 120, -14); ctx.rotate(-tilt); left(); ctx.restore(); ctx.save(); ctx.translate(w / 2 - 120, -14); ctx.rotate(-tilt); right(); ctx.restore(); ctx.restore(); };
  // a paper "line chart": torn ribbon along points (k reveal), dots + labels at chosen points
  P.ribbon = (ctx, pts, k, { color = C.acc, w = 16, a = 1 } = {}) => { if (k <= 0.001 || a <= 0.01) return; const n = pts.length; let L = 0; const seg = []; for (let i = 1; i < n; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(d); L += d; }
    let rem = L * clamp(k); const pp = [pts[0]]; for (let i = 1; i < n && rem > 0; i++) { const f = Math.min(1, rem / seg[i - 1]); pp.push([lerp(pts[i - 1][0], pts[i][0], f), lerp(pts[i - 1][1], pts[i][1], f)]); rem -= seg[i - 1]; }
    ctx.save(); ctx.globalAlpha *= a; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    const path = () => { ctx.beginPath(); pp.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); };
    ctx.save(); ctx.translate(4, 7); ctx.strokeStyle = 'rgba(52,34,18,0.16)'; ctx.lineWidth = w; path(); ctx.stroke(); ctx.restore();
    ctx.strokeStyle = C.wht; ctx.lineWidth = w + 6; path(); ctx.stroke(); ctx.strokeStyle = color; ctx.lineWidth = w; path(); ctx.stroke(); ctx.restore();
    return pp[pp.length - 1]; };
  // smooth curve through key points (Catmull-Rom) sampled
  P.smooth = (key, n = 80) => { const o = []; const g = (j) => key[Math.max(0, Math.min(key.length - 1, j))];
    for (let i = 0; i < key.length - 1; i++) for (let s = 0; s < n / (key.length - 1); s++) { const u = s / (n / (key.length - 1)); const p0 = g(i - 1), p1 = g(i), p2 = g(i + 1), p3 = g(i + 2);
      const f = (a, b, c, d) => 0.5 * (2 * b + (-a + c) * u + (2 * a - 5 * b + 4 * c - d) * u * u + (-a + 3 * b - 3 * c + d) * u * u * u); o.push([f(p0[0], p1[0], p2[0], p3[0]), f(p0[1], p1[1], p2[1], p3[1])]); }
    o.push(key[key.length - 1]); return o; };
  P.dot = (ctx, x, y, t, t0, { color = C.acc, r = 16 } = {}) => { const k = P.pop(t, t0, 0.35); if (k <= 0.01) return; P.cEll(ctx, x, y, r * k, r * k, color, { seed: 82, depth: 1, amp: 1.2 }); };
  // tile grid of n squares: count `on` coloured, revealed by k
  P.tiles = (ctx, x, y, cols, n, size, gap, on, t, t0, { color = C.acc, off = 'rgba(255,252,244,0.85)', stag = 0.006, onT = null } = {}) => {
    for (let i = 0; i < n; i++) { const k = P.pop(t, t0 + i * stag, 0.3); if (k <= 0.01) continue; const isOn = i < on && (onT == null || t >= onT + i * stag * 0.6);
      P.cBox(ctx, x + (i % cols) * (size + gap), y + Math.floor(i / cols) * (size + gap), size * k, size * k, isOn ? color : off, { seed: 90 + (i % 7), depth: isOn ? 0.7 : 0.2, amp: 1.4 }); } };
  // donut with share (0..1) in torn paper slices
  P.donut = (ctx, x, y, r, share, k, { color = C.acc, rest = C.pap2, label = null } = {}) => { if (k <= 0.01) return; const a1 = -Math.PI / 2 + 6.2832 * share * clamp(k);
    ctx.save(); ctx.translate(x, y); ctx.fillStyle = 'rgba(52,34,18,0.14)'; ctx.beginPath(); ctx.arc(5, 8, r, 0, 7); ctx.fill();
    ctx.fillStyle = rest; ctx.beginPath(); ctx.arc(0, 0, r, 0, 7); ctx.fill(); ctx.fillStyle = color; ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, r, -Math.PI / 2, a1); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = C.wht; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(0, 0, r, 0, 7); ctx.stroke(); P.cEll(ctx, 0, 0, r * 0.55, r * 0.55, C.wht, { seed: 95, depth: 0.6 });
    if (label) T(ctx, label, 0, r * 0.16, { size: r * 0.42, fam: 'Bungee', weight: 400, color }); ctx.restore(); };
  // Japan flag on a stick
  P.flagJP = (ctx, x, y, s, t, { k = 1 } = {}) => { if (k <= 0.01) return; P.at(ctx, x, y, s * ease.outBack(clamp(k), 1.6), 0, () => { ctx.strokeStyle = C.hair2; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -230); ctx.stroke();
    ctx.save(); ctx.translate(0, -226); ctx.rotate(Math.sin(t * 2) * 0.03); P.cBox(ctx, 0, 0, 150, 100, C.wht, { seed: 96, depth: 1 }); P.cEll(ctx, 75, 50, 30, 30, C.jpRed, { seed: 97, depth: 0.3 }); ctx.restore(); }); };
  // clipboard survey
  P.clip = (ctx, x, y, s, t, { k = 1, rows = 4, ticks = 0 } = {}) => { if (k <= 0.01) return; P.at(ctx, x, y, s * ease.outBack(clamp(k), 1.6), -0.04, () => {
    P.cBox(ctx, -120, -320, 240, 320, C.hair2, { seed: 98, depth: 1.3 }); P.cBox(ctx, -100, -290, 200, 270, C.wht, { seed: 99, depth: 0.5 }); P.cBox(ctx, -40, -336, 80, 34, C.grey, { seed: 100, depth: 0.6 });
    for (let i = 0; i < rows; i++) { P.cBox(ctx, -78, -250 + i * 60, 30, 30, C.pap2, { seed: 101 + i, depth: 0, amp: 1 }); ctx.fillStyle = C.ink3; ctx.fillRect(-34, -240 + i * 60, 110, 10);
      if (i < ticks) P.check(ctx, -63, -235 + i * 60, 0.3, 1, { color: C.acc }); } }); };
})();
