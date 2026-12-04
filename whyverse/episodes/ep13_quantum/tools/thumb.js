// Ep12 thumbnail (1920x1080 → 1280x720): paper cutout cover — "FEWER BABIES / EVERYWHERE?" slabs, a crowd of paper dolls (8.2 BILLION)
// against one lonely baby in a cradle, Stella the stork carrying a bundle, "0.72" tag, WHYVERSE. Run: tools/thumb.sh
(function () {
  const { U, G, Ch, P } = globalThis; const C = P.C;
  G.setStyle('flat', { amp: 0, textBoil: 0, post: { paper: 0, grain: 0, vignette: 0 } });
  Studio.film({
    async init() { await Studio.loadFont('PatrickHand', 'fonts/PatrickHand-Regular.ttf', '400'); },
    draw(ctx) {
      const t = 3; P.bgCut(ctx, t, { scheme: 'mus' });
      for (let i = 0; i < 30; i++) { const r = Math.floor(i / 10), c = i % 10; P.doll(ctx, 90 + c * 74 + (r % 2) * 30, 900 + r * 80, 0.5, t, { kind: ['adult', 'woman', 'elder', 'adult'][i % 4], seed: i + 30 }); }
      P.slab(ctx, '8.2 BILLION PEOPLE', 470, 690, t, -5, { size: 56, color: C.teal, rot: -0.02 });
      P.slab(ctx, 'FEWER BABIES', 620, 200, t, -5, { size: 150, color: C.acc, rot: -0.03 });
      P.slab(ctx, 'EVERYWHERE?', 600, 410, t, -5, { size: 130, color: C.ink, rot: 0.02 });
      P.cradle(ctx, 1430, 1050, 1.3, { k: 1, t }); P.baby(ctx, 1430, 930, 1.1, t, { seed: 1 });
      Ch.stork(ctx, { x: 1560, y: 820, s: 0.85, t: 1.2, gesture: 'point', bundle: false, mouth: 0.6, eyes: 'wide', dir: -1 });
      P.ptag(ctx, '0.72', 1660, 170, t, -5, { size: 100, color: C.wht, fg: C.acc, sub: 'SOUTH KOREA', rot: 0.06, fam: 'Bungee' });
      P.paperPost(ctx, 1);
    },
    post: { paper: 0, vignette: 0, grain: 0 }, fadeOut: 0,
  });
})();
