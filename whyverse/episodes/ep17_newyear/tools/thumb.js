// Ep17 thumbnail (1920x1080 → 1280x720): Attic vase. Two-faced Janus splitting a black (old year) / clay (new year) picture,
// a giant JANUARY 1 page with "WHO DECIDED?". Run: tools/thumb.sh
(function () {
  const { U, G, P } = globalThis; const C = P.C;
  G.setStyle('flat', { amp: 0, textBoil: 0, post: { paper: 0, grain: 0, vignette: 0 } });
  Studio.film({
    async init() { for (const w of ['700', '900']) await Studio.loadFont('Cinzel', `fonts/cinzel-latin-${w}-normal.woff2`, w); await Studio.loadFont('Alegreya Sans', 'fonts/alegreya-sans-latin-800-normal.woff2', '800'); },
    draw(ctx) {
      const t = 1.3; P.bg(ctx, t, { color: C.gold2, stars: 0, disc: { x: 1380, y: 520, r: 1000, a: 0.9, col: '#FFE6A6' } });
      ctx.save(); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(610, 0); ctx.lineTo(500, 1080); ctx.lineTo(0, 1080); ctx.closePath(); ctx.clip(); P.bg(ctx, t, { color: C.ink, stars: 10, seed: 5 }); ctx.restore();
      P.janus(ctx, { x: 545, y: 1700, s: 2.75, t, dark: true, gesture: 'idle', mouth: 0 });
      P.page(ctx, 1400, 680, 1.95, 'JANUARY', '1', { rot: 0.05, col: C.ink }); P.T(ctx, '?', 1770, 830, { size: 420, color: C.ox2 });
      P.plaque(ctx, 'WHO DECIDED?', 1310, 225, 5, 0, { size: 116, color: C.ox2, rot: -0.03, spark: false });
      P.frame(ctx);
    }, post: { paper: 0, vignette: 0, grain: 0 }, fadeOut: 0 });
})();
