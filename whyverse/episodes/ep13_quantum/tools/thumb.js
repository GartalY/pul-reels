// Ep13 thumbnail (1920x1080 → 1280x720): isometric night — a giant gold padlock cracking open under violet quantum light,
// the quantum "chandelier" fridge glowing behind it, Kip the key worried, "QUANTUM vs THE INTERNET?" slabs. Run: tools/thumb.sh
(function () {
  const { U, G, Ch, P } = globalThis; const C = P.C;
  G.setStyle('flat', { amp: 0, textBoil: 0, post: { paper: 0, grain: 0, vignette: 0 } });
  Studio.film({
    async init() { await Studio.loadFont('PatrickHand', 'fonts/PatrickHand-Regular.ttf', '400'); },
    draw(ctx) {
      const t = 3; P.bgIso(ctx, t, { scheme: 'night' });
      P.glow(ctx, 1380, 520, 700, C.violet, 0.9);
      P.fridge(ctx, 1560, 330, 1.25, t, { k: 1, frost: 0.4, chip: true });
      P.glow(ctx, 1260, 640, 380, C.gold, 0.7);
      P.lock(ctx, 1240, 640, 1.55, t, { color: C.gold, k: 1, crack: 1, open: 0.35, label: 'RSA', lsize: 76, glow: 0.6 });
      Ch.kip(ctx, { x: 1700, y: 1040, s: 1.0, t: 1.3, gesture: 'worry', mouth: 0.7, eyes: 'wide', dir: -1 });
      P.slab(ctx, 'QUANTUM', 470, 200, t, -5, { size: 140, color: C.violet, rot: -0.03 });
      P.slab(ctx, 'vs THE', 380, 410, t, -5, { size: 110, color: C.wht, fg: C.ink, rot: 0.02 });
      P.slab(ctx, 'INTERNET?', 520, 610, t, -5, { size: 150, color: C.acc, rot: -0.02 });
      P.chip(ctx, 'NEEDED: UNDER 1 MILLION QUBITS', 520, 860, t, -5, { size: 44, color: C.gold, fg: C.ink });
      P.isoPost(ctx);
    },
    post: { paper: 0, vignette: 0, grain: 0 }, fadeOut: 0,
  });
})();
