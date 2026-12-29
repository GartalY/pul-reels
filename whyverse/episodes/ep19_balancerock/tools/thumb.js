// Ep19 thumbnail (1920x1080 → 1280x720): the real outline of Balance Rock between an orange earthquake sky and a storm, worried Tor. Run: tools/thumb.sh
(function () {
  const { U, G, P } = globalThis; const C = P.C; G.setStyle('flat', { amp: 0, textBoil: 0, post: { paper: 0, grain: 0, vignette: 0 } });
  Studio.film({ async init() { await Studio.loadFont('Staatliches', 'fonts/staatliches-latin-400-normal.woff2', '400'); for (const w of ['600', '700']) await Studio.loadFont('National Park', `fonts/national-park-latin-${w}-normal.woff2`, w); },
    draw(ctx) { const t = 1.3; P.sky(ctx, t, 'dusk', { x: 1240, y: 520, r: 0, step: 230 }); P.sea(ctx, t, 640, { amp: 20, len: 420, cols: ['#4C7F88', '#2F6270', '#1D4656'], bottom: 1140 }); P.wave(ctx, 760, 330, 900, t, { w: 900 }); P.shore(ctx, t, 850, { seed: 3, col: '#1F2A33', big: false });
      P.balance(ctx, 1230, 830, 1.5, { tilt: 0.2, col: '#77848E', top: '#B5C08E' }); P.splash(ctx, 800, 640, 0.35, 0, { r: 520, n: 34 });
      P.tor(ctx, { x: 300, y: 1050, s: 1.45, t, mood: 'worried', gesture: 'cheer', gt: 0, mouth: 0.8, look: 0.8, lookY: -0.4 });
      P.TT(ctx, 'IT SURVIVED 8.1', 70, 250, { size: 264, col: C.ink, ink: C.cream, align: 'left', off: 12 }); P.plaque(ctx, 'THEN THIS CAME', 1290, 948, 5, 0, { size: 138, color: C.orange, fg: C.cream, rot: -0.015, spark: false }); P.frame(ctx); }, post: { paper: 0, vignette: 0, grain: 0 }, fadeOut: 0 });
})();
