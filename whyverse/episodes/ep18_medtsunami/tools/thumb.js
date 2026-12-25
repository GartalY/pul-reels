// Ep18 thumbnail (1920x1080 → 1280x720): azulejo tiles. A holiday beach, a wall of water behind it, worried Olivia and the number. Run: tools/thumb.sh
(function () {
  const { U, G, P } = globalThis; const C = P.C;
  G.setStyle('flat', { amp: 0, textBoil: 0, post: { paper: 0, grain: 0, vignette: 0 } });
  Studio.film({
    async init() { await Studio.loadFont('Yeseva One', 'fonts/yeseva-one-latin-400-normal.woff2', '400'); for (const w of ['600', '700']) await Studio.loadFont('Cabin', `fonts/cabin-latin-${w}-normal.woff2`, w); },
    draw(ctx) { const t = 1.3; P.bg(ctx, t, { kind: 'dawn' });
      P.sea(ctx, t, 640, { amp: 26, len: 520, cols: [C.c3, C.c2, C.c1], bottom: 1000, prof: (x) => -330 * (1 / (1 + Math.exp((x - 1050) / 170))) - 60 }); for (let i = 0; i < 26; i++) P.circ(ctx, 60 + i * 42, 262 + Math.sin(i * 1.7) * 26 + Math.max(0, i - 19) * 34, 20 + (i * 7) % 24, C.white);
      P.paint(ctx, P.poly2([[-60, 900], [900, 870], [1980, 900], [1980, 1140], [-60, 1140]], 30), C.sand, { lw: 9, line: C.white, pw: 30 }); P.umbrella(ctx, 1130, 1030, 1.15, { cols: [C.c2, C.white] }); P.sunbed(ctx, 1330, 1030, 1.4, C.gold);
      P.octo(ctx, { x: 400, y: 1050, s: 1.95, t, mood: 'worried', gesture: 'cheer', gt: 0, mouth: 0.75, look: 0.6, lookY: -0.3 });
      ctx.save(); ctx.translate(1290, 0); ctx.rotate(-0.02); P.T(ctx, '≈100%', 12, 372, { size: 318, color: C.c1 }); P.T(ctx, '≈100%', 0, 360, { size: 318, color: C.ox2 }); ctx.restore(); P.plaque(ctx, 'TSUNAMI', 1290, 560, 5, 0, { size: 180, color: C.c1, rot: -0.02, spark: false }); P.frame(ctx); }, post: { paper: 0, vignette: 0, grain: 0 }, fadeOut: 0 });
})();
