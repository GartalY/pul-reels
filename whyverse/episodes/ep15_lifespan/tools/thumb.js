// Ep15 thumbnail (1920x1080 → 1280x720): Art Deco night, the gold "122" tower with a crack, TOCK looking up at it,
// "THE LIMIT?" plaque, Naomi Whitehead's silhouette cameo (116) next to Jeanne Calment's (122). Run: tools/thumb.sh
(function () {
  const { U, G, P } = globalThis; const C = P.C;
  G.setStyle('flat', { amp: 0, textBoil: 0, post: { paper: 0, grain: 0, vignette: 0 } });
  Studio.film({
    async init() { await Studio.loadFont('Limelight', 'fonts/Limelight.woff2', '400'); await Studio.loadFont('Josefin', 'fonts/JosefinSans-700.woff2', '700'); },
    draw(ctx) {
      const t = 3;
      P.bgDeco(ctx, t, { color: C.navy, cy: 1150, cx: 600, rayA: 0.16 });
      // the 122 tower
      ctx.save(); ctx.translate(560, 1040); const mh = 860;
      P.fill(ctx, P.path([[-250, 0], [-250, -mh * 0.8], [-190, -mh * 0.8], [-190, -mh * 0.9], [-130, -mh * 0.9], [-130, -mh], [130, -mh], [130, -mh * 0.9], [190, -mh * 0.9], [190, -mh * 0.8], [250, -mh * 0.8], [250, 0]]), P.goldGrad(ctx, -250, -mh, 250, 0));
      G.text(ctx, '122', 0, -mh * 0.42, { size: 250, fam: 'Limelight', weight: 400, color: C.night, align: 'center', boil: 0 });
      P.trace(ctx, [[-60, -mh * 0.98], [-10, -mh * 0.8], [-70, -mh * 0.62], [20, -mh * 0.46], [-30, -mh * 0.3]], 1, C.night, 10);
      ctx.restore();
      P.plaque(ctx, 'THE LIMIT?', 1360, 220, t, -5, { size: 130, color: C.coral, fg: C.ivory, spark: false });
      P.cameo(ctx, 1150, 640, 0.95, 'curls', t, { k: 1 }); P.chip(ctx, '116', 1150, 860, t, -5, { size: 70, color: C.jade, fg: C.ivory, fam: 'deco' });
      P.cameo(ctx, 1580, 640, 0.95, 'bun', t, { k: 1 }); P.chip(ctx, '122', 1580, 860, t, -5, { size: 70, color: C.coral, fg: C.ivory, fam: 'deco' });
      P.tock(ctx, { x: 960, y: 1050, s: 0.55, t: 0.5, mood: 'surprise', gesture: 'point', pointAng: -2.5, look: [-1, -1], k: 1 });
      P.frame(ctx);
    },
    post: { paper: 0, vignette: 0, grain: 0 }, fadeOut: 0,
  });
})();
