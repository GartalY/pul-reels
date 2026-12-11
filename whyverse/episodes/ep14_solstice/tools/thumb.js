// Ep14 thumbnail (1920x1080 → 1280x720): woodcut London at dusk, Sol sinking behind the skyline, two calendar pages 12 vs 21,
// "SHORTEST DAY ≠ DARKEST EVENING" wood-type slabs. Run: tools/thumb.sh
(function () {
  const { U, G, P } = globalThis; const C = P.C;
  G.setStyle('flat', { amp: 0, textBoil: 0, post: { paper: 0, grain: 0, vignette: 0 } });
  Studio.film({
    async init() { await Studio.loadFont('AlfaSlab', 'fonts/AlfaSlabOne.woff2', '400'); await Studio.loadFont('Zilla', 'fonts/ZillaSlab-700.woff2', '700'); },
    draw(ctx) {
      const t = 3;
      P.londonDusk(ctx, t, 0.62, { sunX: 1690, sunY0: 640, sunY1: 640, solMood: 'surprise', talk: false, lights: 0.8, snow: 0 });
            P.slab(ctx, 'SHORTEST DAY', 560, 200, t, -5, { size: 118, color: C.paper, fg: C.blue2, rot: -0.02, chips: false });
      P.T(ctx, '≠', 560, 410, { size: 170, color: C.sun2 });
      P.slab(ctx, 'DARKEST', 560, 520, t, -5, { size: 130, color: C.coral, rot: 0.015, chips: false });
      P.slab(ctx, 'EVENING?', 560, 700, t, -5, { size: 130, color: C.coral, rot: -0.015, chips: false });
      P.calPage(ctx, 1240, 330, 1.05, 21, { color: C.blue2, rot: -0.08 });
      P.calPage(ctx, 1600, 300, 1.05, 12, { color: C.coral, rot: 0.08, ring: 1 });
      P.plate(ctx);
    },
    post: { paper: 0, vignette: 0, grain: 0 }, fadeOut: 0,
  });
})();
