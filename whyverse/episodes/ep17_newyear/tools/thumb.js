// Ep16 thumbnail (1920x1080 → 1280x720): mid-century modern night teal, "WHY CAN'T YOU STOP?" in big off-register type,
// a giant phone whose feed runs off the bottom of the frame (no end), a thumb mid-swipe, Goldie wide-eyed, "1 A.M." clock. Run: tools/thumb.sh
(function () {
  const { U, G, P } = globalThis; const C = P.C;
  G.setStyle('flat', { amp: 0, textBoil: 0, post: { paper: 0, grain: 0, vignette: 0 } });
  Studio.film({
    async init() { await Studio.loadFont('Jost', 'fonts/jost-latin-800-normal.woff2', '800'); await Studio.loadFont('Jost', 'fonts/jost-latin-700-normal.woff2', '700'); await Studio.loadFont('Yellowtail', 'fonts/yellowtail-latin-400-normal.woff2', '400'); },
    draw(ctx) {
      const t = 2.2;
      P.bg(ctx, t, { color: C.teal3, stars: 16, seed: 5 });
      P.burst(ctx, 1380, 560, 330, 620, { n: 20, col: C.teal2, lw: 0, line: null });
      // the phone: bigger than the frame, feed running off the bottom
      P.phone(ctx, 1380, 700, 1.45, t, { scroll: 120, seed: 7, rot: 0.06, glow: 0.5 });
      P.thumb(ctx, 1560, 1010, 1.1, 0.7);
      // words
      P.TT(ctx, "WHY CAN'T", 520, 300, { size: 150, col: C.tomato, ink: C.paper, off: [9, 7] });
      P.TT(ctx, 'YOU STOP?', 520, 470, { size: 150, col: C.tomato, ink: C.paper, off: [9, 7] });
      P.plaque(ctx, 'NO BOTTOM', 520, 640, 5, -5, { size: 80, color: C.mustard2, fg: C.ink, spark: false, rot: -0.04 });
      P.alarm(ctx, 300, 900, 1.3, '1:00', t);
      P.goldie(ctx, { x: 640, y: 1070, s: 0.7, t: 0.4, mood: 'surprise', gesture: 'point', pointAng: -0.3, look: [1, -0.5], k: 1 });
      P.frame(ctx);
    },
    post: { paper: 0, vignette: 0, grain: 0 }, fadeOut: 0,
  });
})();
