// Whyverse ep18 — assembles every chapter's shots (registered by ch*.js via P.shot) into one film.
// AZULEJO look: flat engine style (no boil), a six-tile progress counter and the ornamental tile wall over everything.
(function () {
  const S = globalThis.SCORE, P = globalThis.P, U = globalThis.U;
  G.setStyle('flat', { amp: 0, textBoil: 0, post: { paper: 0, grain: 0, vignette: 0 } });
  const list = (globalThis.SHOTS || []).slice().sort((a, b) => a.at - b.at);
  const draw = Shots.film(list, { end: S.DURATION });
  const chs = Object.keys(S.CH);
  Studio.film({
    async init() {
      await Studio.loadFont('Yeseva One', 'fonts/yeseva-one-latin-400-normal.woff2', '400');
      for (const w of ['600', '700']) await Studio.loadFont('Cabin', `fonts/cabin-latin-${w}-normal.woff2`, w);
    },
    draw(ctx, t) {
      draw(ctx, t);
      if (S.CH.c1) {
        const c = chs.find((k) => t >= S.CH[k].t0 && t < S.CH[k].t1) || 'c7'; const n = Math.min(6, chs.indexOf(c));
        const hideTitle = U.clamp((t - S.ev.title0) / 0.4) * (1 - U.clamp((t - (S.CH.c1.t0 - 0.2)) / 0.4));
        const onCard = chs.slice(1, 7).some((k) => t >= S.CH[k].t0 - 0.2 && t < S.ev[k + '_cardOut'] + 0.2);
        const hideEnd = U.clamp((t - S.ev.c7_s5) / 0.4);
        const a = (1 - hideTitle) * (1 - hideEnd) * (onCard ? 0 : 1) * U.clamp((t - S.CH.c1.t0) / 0.6);
        P.progress(ctx, t, n, a);
      }
      P.frame(ctx);
    },
    post: { paper: 0, vignette: 0, grain: 0 },
    fadeOut: 1.4,
  });
})();
