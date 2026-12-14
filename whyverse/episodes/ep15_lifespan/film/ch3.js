// Chapter 3 — The countdown in your cells. ~50 years of "cells can live forever" (Carrel 1912) · early 1960s: Leonard Hayflick's cells
// divide, divide, then stop · fetal cells: ~40–60 divisions = the Hayflick limit · telomeres = protective caps (shoelace tips) that shorten with
// each division · Nobel 2009 (telomeres + telomerase); cancer cells keep rebuilding caps · telomeres are one clock among many: damage piling up
// in many places, no single switch · so the oldest should die faster and faster… then someone counted.
(function () {
  const { U, G, P, SCORE: S, Data } = globalThis; const { clamp, lerp, ease } = U; const { ev } = S; const C = P.C;
  const W = G.W, H = G.H;
  P.cardShot('c3', 3, 'The countdown in your cells', (ctx, t) => { const t0 = S.CH.c3.t0; const k = P.pop(t, t0 + 0.6, 0.5); if (k > 0) { P.dish(ctx, 1640, 640, 120, { k }); P.cell(ctx, 1640, 640, 46, t, { split: 0.5 + 0.5 * Math.sin(t * 2) }); } });

  // cells in a dish: n generations of doubling laid out in a grid inside radius R
  const colony = (ctx, cx, cy, R, t, gen, { dead = 0, red = false } = {}) => { const n = Math.min(64, Math.pow(2, Math.floor(gen))); const fr = gen - Math.floor(gen);
    const r = Math.max(10, R * 0.55 / Math.sqrt(n)); let i = 0;
    for (let q = 0; q < n; q++) { const a = q * 2.39996, d = n === 1 ? 0 : R * 0.78 * Math.sqrt((q + 0.5) / n); const x = cx + Math.cos(a) * d, y = cy + Math.sin(a) * d * 0.92;
      P.cell(ctx, x, y, r, t, { seed: q, split: n < 64 ? fr : 0, dead, col: red ? C.red : C.rose }); i++; } return n; };

  // S1 — early 1960s: Leonard Hayflick grows human cells in glass dishes; they divide, divide… and stop
  P.shot(ev.c3_s1, (ctx, t) => {
    P.bgDeco(ctx, t, { color: C.navy, cy: 1150, rayA: 0.07 });
    P.cameo(ctx, 470, 470, 1.0, 'glasses', t, { k: P.fin(t, ev.c3_s1 + 0.1, 0.5), name: 'LEONARD HAYFLICK', sub: 'cell biologist, USA', nameT: ev.c3_hay });
    P.chip(ctx, 'EARLY 1960s', 470, 130, t, ev.c3_60s, { size: 34, color: C.coral, fg: C.ivory });
    const dk = P.pop(t, ev.c3_dish - 0.1, 0.45); P.dish(ctx, 1250, 540, 330, { k: dk });
    if (dk > 0.5) { const g = t < ev.c3_div1 ? 0 : Math.min(6, 1 + (t - ev.c3_div1) * 2.2); const dead = P.fin(t, ev.c3_stop, 0.6); colony(ctx, 1250, 540, 300, t, t > ev.c3_stop ? Math.floor(g) : g, { dead }); }
    P.plaque(ctx, 'THEY STOPPED', 1250, 960, t, ev.c3_stop, { size: 60, color: C.coral, fg: C.ivory });
  });

  // S2 — fetal cells split ~40–60 times, no more → THE HAYFLICK LIMIT
  P.shot(ev.c3_s2, (ctx, t) => {
    P.bgDeco(ctx, t, { color: C.plum, color2: C.night, cy: 1150, rayA: 0.06 });
    const run = clamp((t - ev.c3_s2 - 0.2) / Math.max(1, ev.c3_nomore - ev.c3_s2 - 0.2)); const n = Math.round(lerp(0, 50, P.ios(run)));
    // a gauge 0..70 with the 40–60 band
    const X0 = 300, X1 = 1620, Y = 760; const px = (v) => lerp(X0, X1, v / 70); const gk = P.oc((t - ev.c3_s2) / 0.6);
    P.panel(ctx, X0 - 30, Y - 40, (X1 - X0 + 60) * gk, 80, { fill: C.night, step: 8, inner: false, lw: 3 });
    const bk = P.oc((t - ev.c3_40) / 0.6); if (bk > 0) P.fill(ctx, P.rrect(px(40), Y - 26, (px(60) - px(40)) * bk, 52, 8), C.gold3, 0.9);
    P.fill(ctx, P.rrect(X0, Y - 14, Math.max(0, px(n) - X0), 28, 8), C.rose);
    for (let v = 0; v <= 70; v += 10) { P.line(ctx, px(v), Y + 44, px(v), Y + 60, C.gold, 3, gk); P.T(ctx, String(v), px(v), Y + 96, { size: 28, fam: 'sans', color: C.cream2, alpha: gk }); }
    P.chip(ctx, '40 – 60 DIVISIONS', (px(40) + px(60)) / 2, Y - 100, t, ev.c3_60, { size: 34, color: C.gold2 });
    P.counter(ctx, { x: 520, y: 380, from: 0, to: 50, t, t0: ev.c3_s2 + 0.2, t1: ev.c3_nomore, size: 130, sub: 'DIVISIONS', fmt: (v) => String(Math.round(v)) });
    P.cell(ctx, 1200, 360, 110, t, { split: (t * 0.8) % 1, dead: P.fin(t, ev.c3_nomore, 0.5) });
    P.chip(ctx, 'FETAL CELLS', 1200, 540, t, ev.c3_fetus, { size: 30, color: C.cream });
    P.plaque(ctx, 'THE HAYFLICK LIMIT', 960, 960, t, ev.c3_limit, { size: 70, color: C.coral, fg: C.ivory });
    P.source(ctx, 'Hayflick 1961/1965, via Embryo Project (ASU)', t, ev.c3_limit + 0.4);
  }, { in: { type: 'push', dir: 'left', dur: 0.5 } });

  // S3 — telomeres: caps at the chromosome tips, like the plastic tips on a shoelace · shorter with every division
  P.shot(ev.c3_s3, (ctx, t) => {
    P.bgDeco(ctx, t, { color: C.navy, cy: -200, rayA: 0.07 });
    const div = t < ev.c3_shorter - 0.3 ? 0 : Math.floor((t - ev.c3_shorter + 0.3) / 0.55); const cap = Math.max(0.15, 1 - div * 0.12);
    P.chromo(ctx, 640, 560, 1.0, t, { cap, k: P.pop(t, ev.c3_s3 + 0.1, 0.5) });
    const tk = P.oc((t - ev.c3_tips) / 0.5); if (tk > 0) { P.arrow(ctx, 900, 220, 760, 330, { color: C.gold2, k: tk, lw: 6 }); P.chip(ctx, 'TELOMERES', 1040, 200, t, ev.c3_telo, { size: 40, color: C.gold2 }); }
    // the shoelace with its aglet
    const lk = P.pop(t, ev.c3_lace - 0.1, 0.45); if (lk > 0) P.at(ctx, 1380, 560, lk, -0.3, () => { const pts = []; for (let i = 0; i <= 20; i++) pts.push([-240 + i * 22, Math.sin(i * 0.6 + t) * 16]);
      P.trace(ctx, pts, 1, C.cream, 18); P.fill(ctx, P.rrect(200, -12, 90 * cap, 24, 10), C.gold2); P.stroke(ctx, P.rrect(200, -12, 90 * cap, 24, 10), C.gold3, 3); });
    P.chip(ctx, 'LIKE THE TIP OF A SHOELACE', 1380, 760, t, ev.c3_lace + 0.2, { size: 30, color: C.cream });
    P.counter(ctx, { x: 1380, y: 330, from: 0, to: 1, t, t0: ev.c3_shorter - 0.3, t1: ev.c3_shorter, size: 80, sub: 'DIVISIONS', fmt: () => String(div), tEnd: 1e9 });
    P.chip(ctx, 'SHORTER WITH EVERY DIVISION', 640, 980, t, ev.c3_every, { size: 34, color: C.coral, fg: C.ivory });
    P.source(ctx, 'Nobel Prize in Physiology or Medicine 2009, press release', t, ev.c3_every + 0.4);
  }, { in: { type: 'fade', dur: 0.4 } });

  // S4 — 2009 Nobel Prize (Blackburn, Greider, Szostak): telomeres + telomerase · cancer cells cheat: they rebuild their caps, never stop
  P.shot(ev.c3_s4, (ctx, t) => {
    P.bgDeco(ctx, t, { color: C.teal, cy: 1150, rayA: 0.08 });
    const mk = P.pop(t, ev.c3_nobel - 0.2, 0.5); if (mk > 0) P.at(ctx, 440, 430, mk, 0, () => { P.sunburst(ctx, 0, 0, 120, 240, { n: 30, col: C.gold, a: 0.4, rot: t * 0.1 });
      P.circ(ctx, 0, 0, 150, P.goldGrad(ctx, -150, -150, 150, 150)); P.ringL(ctx, 0, 0, 128, C.gold4, 4); G.text(ctx, '2009', 0, 30, { size: 90, fam: 'Limelight', weight: 400, color: C.gold4, align: 'center', boil: 0 }); });
    P.chip(ctx, 'NOBEL PRIZE · 2009', 440, 680, t, ev.c3_nobel, { size: 34, color: C.cream, sub: 'Blackburn · Greider · Szostak', subSize: 26 });
    // telomerase: a little gold builder adding to the cap
    const ek = P.pop(t, ev.c3_enz - 0.1, 0.45); if (ek > 0) { P.chromo(ctx, 1000, 520, 0.55, t, { cap: 0.6 + 0.4 * Math.abs(Math.sin(t * 2)), k: ek }); P.chip(ctx, 'TELOMERASE', 1000, 820, t, ev.c3_enz, { size: 30, color: C.gold2 }); }
    // the cancer cell that never stops dividing
    const ck = P.pop(t, ev.c3_cancer - 0.1, 0.45); if (ck > 0) { P.at(ctx, 1500, 500, ck, 0, () => { P.panel(ctx, -260, -260, 520, 520, { fill: C.night, step: 10 }); });
      colony(ctx, 1500, 500, 220, t, ((t - ev.c3_cancer) * 1.5) % 6, { red: true }); P.chip(ctx, 'CANCER CELLS CHEAT', 1500, 820, t, ev.c3_cancer + 0.1, { size: 32, color: C.red, fg: C.ivory }); }
    P.chip(ctx, 'NEVER STOP DIVIDING', 1500, 900, t, ev.c3_never, { size: 30, color: C.cream });
  }, { in: { type: 'push', dir: 'left', dur: 0.5 } });

  // S5 — one clock among many: damage piling up in many places at once · no single switch
  P.shot(ev.c3_s5, (ctx, t) => {
    P.bgDeco(ctx, t, { color: C.navy, cy: 1150, rayA: 0.07 });
    const labs = ['TELOMERES', 'DNA DAMAGE', 'WORN PROTEINS', 'TIRED MITOCHONDRIA', 'INFLAMMATION', 'STEM CELLS', 'CELL SIGNALS', 'ZOMBIE CELLS', 'GUT MICROBES'];
    labs.forEach((lab, i) => { const k = P.pop(t, (i === 0 ? ev.c3_clock : ev.c3_many) + i * 0.09, 0.4); if (k <= 0) return; const x = 380 + (i % 3) * 300, y = 260 + Math.floor(i / 3) * 250;
      P.at(ctx, x, y, k, 0, () => { P.circ(ctx, 0, 0, 86, C.ivory); P.ringL(ctx, 0, 0, 86, C.gold, 7); const sp = 0.6 + i * 0.37; P.line(ctx, 0, 0, Math.cos(t * sp) * 60, Math.sin(t * sp) * 60, C.ink, 5); P.line(ctx, 0, 0, Math.cos(t * sp / 12) * 40, Math.sin(t * sp / 12) * 40, C.ink, 7); P.circ(ctx, 0, 0, 7, C.coral);
        const dk = P.fin(t, ev.c3_damage + i * 0.12, 0.3); if (dk > 0) P.trace(ctx, [[-50, -60], [-20, -20], [-40, 10], [0, 50]], dk, C.coral2, 4);
        P.T(ctx, lab, 0, 126, { size: 22, fam: 'sans', color: C.cream }); }); });
    // the switch that doesn't exist
    const sk = P.pop(t, ev.c3_switch - 0.2, 0.45); if (sk > 0) P.at(ctx, 1520, 560, sk, 0, () => { P.panel(ctx, -170, -230, 340, 460, { fill: C.night });
      P.fill(ctx, P.rrect(-50, -120, 100, 240, 20), C.navy3); P.line(ctx, 0, 0, 0, -110, C.gold2, 18); P.circ(ctx, 0, -110, 26, C.coral); P.T(ctx, 'OFF', 0, 170, { size: 36, color: C.cream });
      const xk = P.oc((t - ev.c3_switch) / 0.3); P.trace(ctx, [[-130, -190], [130, 190]], xk, C.coral, 16); P.trace(ctx, [[130, -190], [-130, 190]], P.oc((t - ev.c3_switch - 0.1) / 0.3), C.coral, 16); });
    P.chip(ctx, 'NO SINGLE SWITCH', 1520, 870, t, ev.c3_switch + 0.2, { size: 34, color: C.coral, fg: C.ivory });
    P.source(ctx, 'López-Otín et al., Hallmarks of aging, Cell 2023', t, ev.c3_damage + 0.3);
  }, { in: { type: 'wipe', dir: 'up', dur: 0.5, color: C.gold } });

  // S6 — so the oldest should die faster and faster… that's what everyone expected. Then someone counted.
  P.shot(ev.c3_s6, (ctx, t) => {
    P.bgCream(ctx, t);
    const X0 = 300, X1 = 1500, Y0 = 220, Y1 = 880; const px = (a) => lerp(X0, X1, (a - 80) / 35), py = (p) => lerp(Y1, Y0, p);
    const fk = P.oc((t - ev.c3_s6) / 0.6); P.trace(ctx, [[X0, Y0], [X0, Y1], [X1, Y1]], fk, C.navy, 5);
    for (let a = 80; a <= 115; a += 5) P.T(ctx, String(a), px(a), Y1 + 46, { size: 28, fam: 'sans', color: C.navy, alpha: fk });
    P.T(ctx, 'RISK OF DYING WITHIN A YEAR', X0, Y0 - 40, { size: 28, fam: 'sans', color: C.navy, align: 'left', alpha: fk }); P.T(ctx, 'AGE', X1 + 50, Y1 + 10, { size: 28, fam: 'sans', color: C.navy, alpha: fk });
    const pts = []; for (let a = 80; a <= 112; a += 0.5) { const p = 0.1 * Math.pow(2, (a - 80) / 8); if (p > 1.02) break; pts.push([px(a), py(Math.min(1, p))]); }
    P.trace(ctx, pts, P.ios((t - ev.c3_s6 - 0.3) / Math.max(1, ev.c3_faster - ev.c3_s6)), C.coral, 7, 1, [18, 12]);
    P.chip(ctx, 'EXPECTED', px(104), py(0.85), t, ev.c3_expected, { size: 34, color: C.coral, fg: C.ivory });
    P.plaque(ctx, 'THEN SOMEONE COUNTED', 960, 990, t, ev.c3_counted, { size: 60, color: C.navy, fg: C.gold2 });
    P.tock(ctx, { x: 1700, y: 900, s: 0.5, t, mood: t > ev.c3_counted ? 'surprise' : 'think', mouth: P.talk(t), look: [-1, -0.4], k: P.fin(t, ev.c3_s6 + 0.4, 0.4), gesture: t > ev.c3_counted ? 'point' : 'idle', pointAng: -2.8 });
    P.note(ctx, 'Schematic', W - 90, H - 60, t, ev.c3_s6 + 1, { align: 'right', color: C.navy, size: 24 });
  }, { in: { type: 'fade', dur: 0.4 } });
})();
