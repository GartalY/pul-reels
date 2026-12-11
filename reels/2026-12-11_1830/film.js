// "21 yaş, 1,45 milyon dollar!" — @bilirdinizmi_az 18:30 animated reel, Fri 11 Dec 2026 (trend), NO voice (ElevenLabs credits used up until 13 Dec).
// Javokhir (Cavohir) Sindarov, 21, beat Gukesh 7.5–5.5 in Geneva (10 Dec) = 19th world chess champion; won game 12 on his 21st birthday; Baku-born Kasparov was 22.
// FULL-SCREEN photos, ONE fixed subtitle bar, max one decoration at a time.
import * as M from './lib/motion.js';
const { W, H, FORMAT, E, prog, lerp, spring, SPRING, font, text, rrect, shake, hash01, clamp, TAU } = M;

const TIMING = {"dur": 26.5, "chunks": [{"t0": 0.0, "text": "21 yaş, 1,45 milyon dollar!", "keys": ["21", "yaş", "1,45", "milyon", "dollar!"], "t1": 2.4}, {"t0": 2.4, "text": "Özbəkistanlı|Cavohir Sindarov", "keys": ["Cavohir", "Sindarov"], "t1": 4.4}, {"t0": 4.4, "text": "dünya şahmat çempionu oldu.", "keys": ["çempionu"], "t1": 6.4}, {"t0": 6.4, "text": "O, Qukeşi", "keys": ["Qukeşi"], "t1": 7.7}, {"t0": 7.7, "text": "7,5 : 5,5 hesabla udu.", "keys": ["7,5", "5,5"], "t1": 9.9}, {"t0": 9.9, "text": "12-ci partiyanı", "keys": ["12-ci"], "t1": 11.5}, {"t0": 11.5, "text": "ad günündə qazandı.", "keys": ["ad", "günündə"], "t1": 13.5}, {"t0": 13.5, "text": "Bakıda doğulan Kasparov", "keys": ["Bakıda", "Kasparov"], "t1": 15.5}, {"t0": 15.5, "text": "22 yaşında çempion olmuşdu.", "keys": ["22"], "t1": 17.7}, {"t0": 17.7, "text": "Sindarov ondan|da gəncdir.", "keys": ["gəncdir."], "t1": 20.0}, {"t0": 20.0, "text": "Bəyən və izlə —", "keys": ["Bəyən", "izlə"], "t1": 21.6}, {"t0": 21.6, "text": "hər gün bilmədiyin bir fakt!", "keys": ["fakt!"], "t1": 26.5}]};
const C = {
  night: '#04121C', deep: '#0B2436', chalk: '#F4EEE2', white: '#FFFFFF', ink: '#061018', gold: '#FFC629', red: '#FF4D3D',
  sea: '#2FB8D6', paper: '#F3EBDA', rock: '#3A4A55', blue: '#1F5FBF',
};
const D = 'Display', UI = 'UI';
const s = FORMAT.safe, cx = W / 2;
const sp = (t, t0, cfg = SPRING.snappy) => (t < t0 ? 0 : spring(t - t0, cfg));
const pop = (t, t0) => Math.min(1.08, sp(t, t0, SPRING.bouncy));
const CH = TIMING.chunks;
const C0 = (i) => CH[i].t0;
const B = (t) => t / 0.5;
const WH = (t, from, to) => [B(t), 'whip', 'whoosh', { len: 0.3, from, to }];
const NB = ' ';
const NOBAR = false;
const BAR0 = 1252, BAR1 = 1442;

// ---------------------------------------------------------------- helpers
function outline(ctx, w = 6, col = C.ink) { ctx.lineWidth = w; ctx.strokeStyle = col; ctx.lineJoin = 'round'; ctx.stroke(); }
function big(ctx, str, x, y, size, col, k, { stroke = C.ink, fam = D, wt = 800, sw = 0.1 } = {}) {
  if (k <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
  ctx.font = font(size, wt, fam); ctx.textAlign = 'center'; ctx.lineJoin = 'round';
  if (stroke) { ctx.lineWidth = size * sw; ctx.strokeStyle = stroke; ctx.strokeText(str, 0, 0); }
  ctx.fillStyle = col; ctx.fillText(str, 0, 0); ctx.restore();
}
function stamp(ctx, label, x, y, size, k, { bg = C.gold, fg = C.ink, rot = -0.04, edge = C.ink, sub = '' } = {}) {
  if (k <= 0) return; const q = Math.min(1, k), sc = lerp(1.4, 1, q) * (k > 1 ? k : 1);
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(sc, sc);
  ctx.font = font(size, 800, D); let w = ctx.measureText(label).width + size * 1.1;
  if (sub) { ctx.font = font(Math.max(40, size * 0.38), 700, UI); w = Math.max(w, ctx.measureText(sub).width + size * 0.8); }
  const sz2 = Math.max(40, size * 0.38), h = size * 1.5 + (sub ? sz2 * 1.5 : 0), y0 = -h / 2;
  rrect(ctx, -w / 2, y0, w, h, size * 0.22); ctx.fillStyle = bg; ctx.fill(); outline(ctx, 7, edge);
  text(ctx, label, 0, y0 + size * 1.08, font(size, 800, D), fg, 'center');
  if (sub) text(ctx, sub, 0, y0 + size * 1.2 + sz2 * 1.15, font(sz2, 700, UI), fg === C.white ? C.white : C.rock, 'center');
  ctx.restore();
}
function whip(ctx, t, t0, a, b, dur = 0.3) {
  const p = E.inOutCubic(prog(t, t0 - dur * 0.55, t0 + dur * 0.45));
  if (p <= 0) return a(); if (p >= 1) return b();
  const clip = () => { ctx.beginPath(); ctx.rect(0, 0, W, H); ctx.clip(); };
  ctx.save(); ctx.translate(-p * W, 0); clip(); a(); ctx.restore(); ctx.save(); ctx.translate((1 - p) * W, 0); clip(); b(); ctx.restore();
}
function envelope(ctx, x, y, w) {
  const h = w * 0.68; ctx.save(); ctx.translate(x, y);
  rrect(ctx, -w / 2, -h / 2, w, h, 6); ctx.fillStyle = C.chalk; ctx.fill(); outline(ctx, 4);
  ctx.beginPath(); ctx.moveTo(-w / 2 + 3, -h / 2 + 3); ctx.lineTo(0, h * 0.08); ctx.lineTo(w / 2 - 3, -h / 2 + 3); outline(ctx, 4); ctx.restore();
}

// FULL-BLEED photo: fills 1080x1920, log Ken-Burns zoom, punch-in on its cut. Small photos: blurred copy behind + sharp on top.
function full(ctx, img, t, t0, { crop = null, z0 = 1.0, z1 = 1.12, dur = 3, fx = 0.5, fy = 0.5, panX = 0, dim = 0, grad = 1, small = false, cy = 680, bright = 0.45, filt = '' } = {}) {
  if (!img) { ctx.fillStyle = C.deep; ctx.fillRect(0, 0, W, H); return; }
  const p = clamp((t - t0) / dur), z = z0 * (z1 / z0) ** p, punch = 1 + 0.05 * Math.exp(-Math.max(0, t - t0) * 9);
  const [sx, sy, sw, sh] = crop || [0, 0, img.width, img.height];
  if (small) {
    const sc0 = Math.max(W / sw, H / sh) * 1.1; ctx.save(); ctx.filter = `blur(28px) brightness(${bright})`;
    ctx.drawImage(img, sx, sy, sw, sh, (W - sw * sc0) / 2, (H - sh * sc0) / 2, sw * sc0, sh * sc0); ctx.restore();
    const sc = (W / sw) * z * punch, dw = sw * sc, dh = sh * sc;
    ctx.drawImage(img, sx, sy, sw, sh, (W - dw) / 2, cy - dh / 2, dw, dh);
  } else {
    const sc = Math.max(W / sw, H / sh) * z * punch, dw = sw * sc, dh = sh * sc;
    const ox = (W - dw) * clamp(fx + panX * (p - 0.5)), oy = (H - dh) * fy;
    if (filt) ctx.filter = filt; ctx.drawImage(img, sx, sy, sw, sh, ox, oy, dw, dh); ctx.filter = 'none';
  }
  if (dim > 0) { ctx.fillStyle = `rgba(2,10,16,${dim})`; ctx.fillRect(0, 0, W, H); }
  if (grad > 0) { const g = ctx.createLinearGradient(0, 1000, 0, H); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, `rgba(0,0,0,${0.75 * grad})`); ctx.fillStyle = g; ctx.fillRect(0, 1000, W, H - 1000);
    const g2 = ctx.createLinearGradient(0, 0, 0, 380); g2.addColorStop(0, `rgba(0,0,0,${0.4 * grad})`); g2.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g2; ctx.fillRect(0, 0, W, 380); }
}
// clean lower label on the photo (no box frame): name + small sub, above the subtitle bar
function label(ctx, name, sub, k, y = 1105) {
  if (k <= 0) return; const q = Math.min(1, k);
  ctx.save(); ctx.globalAlpha = q; ctx.translate(cx + (1 - q) * -120, y);
  let ns = 92; ctx.font = font(ns, 800, D); while (ctx.measureText(name).width > W - 200 && ns > 50) { ns -= 4; ctx.font = font(ns, 800, D); }
  const w = Math.max(ctx.measureText(name).width, sub ? (ctx.font = font(54, 700, UI), ctx.measureText(sub).width) : 0) + 90;
  rrect(ctx, -w / 2, -118, w, sub ? 196 : 140, 26); ctx.fillStyle = 'rgba(3,10,16,0.74)'; ctx.fill();
  ctx.fillStyle = C.gold; ctx.fillRect(-w / 2 + 30, -118, (w - 60) * q, 8);
  big(ctx, name, 0, -20, ns, C.white, 1, { sw: 0.08 });
  if (sub) big(ctx, sub, 0, 50, 54, C.gold, 1, { fam: UI, wt: 700, sw: 0.12 });
  ctx.restore();
}

// ---------------------------------------------------------------- SUBTITLE BAR (fixed, lower third, phrases)
function subtitles(ctx, t) {
  const y0 = BAR0, y1 = BAR1;
  ctx.save(); rrect(ctx, 36, y0, W - 72, y1 - y0, 26); ctx.fillStyle = 'rgba(3,10,16,0.86)'; ctx.fill();
  ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(255,198,41,0.55)'; ctx.stroke(); ctx.restore();
  const ch = CH.find((c) => t >= c.t0 && t < c.t1) || (t >= CH[CH.length - 1].t1 ? CH[CH.length - 1] : null); if (!ch) return;
  const a = ch.t0 <= 0 ? 1 : clamp((t - ch.t0) / 0.08);
  const brk = ch.text.indexOf('|'), words = ch.text.replace('|', ' ').split(' '); const maxW = W - 72 - 80;
  let size = 76, lines;
  for (;;) {
    ctx.font = font(size, 800, D); const sw = ctx.measureText(' ').width; lines = [[]]; let lw = 0;
    for (const w of words) { const ww = ctx.measureText(w).width;
      if (lines[lines.length - 1].length && lw + sw + ww > maxW) { lines.push([]); lw = 0; }
      lw += (lines[lines.length - 1].length ? sw : 0) + ww; lines[lines.length - 1].push(w); }
    if (lines.length <= 2 || size < 50) break; size -= 4;
  }
  if (lines.length === 2) { // balanced split: no orphan word on line 2
    const ww = (a) => ctx.measureText(a.join(' ')).width; let best = null;
    for (let i = 1; i < words.length; i++) { const m = Math.max(ww(words.slice(0, i)), ww(words.slice(i))); if (m <= maxW && (!best || m < best[0])) best = [m, i]; }
    if (brk > 0) best = [0, ch.text.slice(0, brk).split(' ').length];
    if (best) lines = [words.slice(0, best[1]), words.slice(best[1])];
  }
  ctx.save(); ctx.globalAlpha = a; ctx.font = font(size, 800, D); ctx.textAlign = 'left'; ctx.lineJoin = 'round';
  const sw = ctx.measureText(' ').width, lh = size * 1.18, yc = (y0 + y1) / 2 - ((lines.length - 1) * lh) / 2 + size * 0.36;
  const strip = (w) => w.replace(/[«»:,.!?—]/g, '');
  lines.forEach((ln, li) => {
    const tw = ln.reduce((q, w) => q + ctx.measureText(w).width, 0) + sw * (ln.length - 1); let x = W / 2 - tw / 2;
    ln.forEach((w) => { ctx.lineWidth = size * 0.14; ctx.strokeStyle = C.ink; ctx.strokeText(w, x, yc + li * lh);
      ctx.fillStyle = ch.keys.some((k) => strip(k) === strip(w)) ? C.gold : C.white; ctx.fillText(w, x, yc + li * lh); x += ctx.measureText(w).width + sw; });
  });
  ctx.restore();
}


// ---------------------------------------------------------------- shots
const S = { A: 0, B: C0(1), B2: C0(1) + 1.0, C: C0(2), C2: C0(2) + 1.0, D: C0(3), E: C0(4), F: C0(5), F2: C0(6), G: C0(7), G2: C0(7) + 1.0, H: C0(8), I: C0(9), L: C0(10) };
const BLUE = '#8FD3FF';
const GAMES = [0.5, 0.5, 0.5, 0.5, 1, 1, 0.5, 0.5, 0.5, 0.5, 0, 1, 0.5];
const card = (ctx, w, h, edge = C.gold) => { rrect(ctx, -w / 2, -h / 2, w, h, 40); ctx.fillStyle = 'rgba(3,10,16,0.88)'; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = edge; ctx.stroke(); };
const thou = (n) => String(Math.round(n)).replace(/\B(?=(\d{3})+$)/g, NB);
const hit = (t, t0, a = 0.18) => (t < t0 ? 1 : 1 + a * Math.exp(-(t - t0) * 8));
const half = (v) => (v % 1 ? (Math.floor(v) || '') + '½' : String(v));
const HITS = [
  [B(0.02), 'hook', 'thud'], [B(0.1), 'count', 'type', { n: 8, len: 0.6 }], [B(0.75), '1 450 000', 'impact'],
  WH(S.B, 600, 2200), [B(S.B + 0.15), 'Daşkənd', 'tick'], WH(S.B2, 2200, 600), [B(S.B2 + 0.15), 'name', 'thud'],
  WH(S.C, 600, 2200), [B(S.C + 0.2), 'Cenevrə', 'tick'], WH(S.C2, 2200, 600), [B(S.C2 + 0.15), 'crown', 'thud'], [B(S.C2 + 0.5), '19', 'impact'],
  WH(S.D, 600, 2200), [B(S.D + 0.15), 'Qukeş', 'tick'],
  WH(S.E, 2200, 600), [B(S.E + 0.1), 'games', 'type', { n: 13, len: 1.2 }], [B(S.E + 1.4), '7½ : 5½', 'impact'],
  WH(S.F, 600, 2200), [B(S.F + 0.1), '12', 'impact'], WH(S.F2, 2200, 600), [B(S.F2 + 0.15), '8 dekabr', 'tick'], [B(S.F2 + 0.6), 'candle', 'click'],
  WH(S.G, 600, 2200), [B(S.G + 0.2), 'pin', 'thud'], WH(S.G2, 2200, 600), [B(S.G2 + 0.15), 'Kasparov', 'tick'],
  WH(S.H, 600, 2200), [B(S.H + 0.1), '22', 'impact'],
  WH(S.I, 2200, 600), [B(S.I + 0.2), 'bar 22', 'tick'], [B(S.I + 0.6), 'bar 21', 'tick'], [B(S.I + 1.0), 'bar 18', 'tick'], [B(S.I + 1.5), 'gəncdir', 'thud'],
  WH(S.L, 600, 2200), [B(S.L + 0.05), 'BƏYƏN', 'click'], [B(S.L + 0.6), 'İZLƏ', 'thud'], [B(S.L + 1.4), 'send line', 'tick'],
];

// A: hook — 21 YAŞ + prize counter, his face, his name on frame 0
function sHook(ctx, t, IMG) {
  full(ctx, IMG.s_olymp, t, -0.3, { z0: 1.0, z1: 1.05, dur: 2.7, fy: 0.25 });
  big(ctx, '21 YAŞ', cx, 330, 190, C.white, 1, { sw: 0.1 });
  const v = 1450000 * (t < 0.1 ? 1 : lerp(0.1, 1, E.outCubic(prog(t, 0.1, 0.75)))), k = hit(t, 0.75, 0.12);
  ctx.save(); ctx.translate(cx, 470); ctx.scale(k, k); big(ctx, thou(v) + NB + '$', 0, 0, 120, C.gold, 1, { sw: 0.1 }); ctx.restore();
  label(ctx, 'CAVOHİR SİNDAROV', 'dünya şahmat çempionu', 1, 1150);
}
// B: Tashkent, then his portrait with the name
function sTashkent(ctx, t, IMG) { full(ctx, IMG.tashkent, t, S.B, { z0: 1.0, z1: 1.14, dur: 1.4, fy: 0.55 }); label(ctx, 'ÖZBƏKİSTAN', 'Daşkənd · doğulduğu şəhər', pop(t, S.B + 0.1)); }
function sName(ctx, t, IMG) { full(ctx, IMG.s_miro, t, S.B2, { z0: 1.0, z1: 1.1, dur: 1.4, fy: 0.2 }); label(ctx, 'CAVOHİR SİNDAROV', 'Javokhir Sindarov · 21 yaş', pop(t, S.B2 + 0.1)); }
// C: Geneva, then the king gets a crown
function sGeneva(ctx, t, IMG) { full(ctx, IMG.geneva, t, S.C, { z0: 1.0, z1: 1.14, dur: 1.4, fx: 0.3, fy: 0.4 }); label(ctx, 'CENEVRƏ', '10 dekabr 2026', pop(t, S.C + 0.15)); }
function crown(ctx, x, y, w) { ctx.save(); ctx.translate(x, y); ctx.beginPath(); ctx.moveTo(-w / 2, 0); ctx.lineTo(-w / 2, -w * 0.5); ctx.lineTo(-w / 4, -w * 0.22); ctx.lineTo(0, -w * 0.62); ctx.lineTo(w / 4, -w * 0.22); ctx.lineTo(w / 2, -w * 0.5); ctx.lineTo(w / 2, 0); ctx.closePath(); ctx.fillStyle = C.gold; ctx.fill(); outline(ctx, 7); ctx.restore(); }
function sKing(ctx, t, IMG) {
  full(ctx, IMG.king, t, S.C2, { z0: 1.05, z1: 1.2, dur: 1.4, fy: 0.45, filt: 'brightness(1.15)' });
  const k = sp(t, S.C2 + 0.05, SPRING.bouncy); if (k > 0) crown(ctx, cx, lerp(-100, 690, Math.min(1.02, k)), 200);
  const q = pop(t, S.C2 + 0.5); if (q > 0) { ctx.save(); ctx.translate(cx, 300); ctx.scale(q, q); card(ctx, 1000, 220); text(ctx, '19-CU DÜNYA ÇEMPİONU', 0, 26, font(70, 800, D), C.gold, 'center'); ctx.restore(); }
}
// D: the opponent
function sGukesh(ctx, t, IMG) { full(ctx, IMG.gukesh, t, S.D, { z0: 1.0, z1: 1.1, dur: 1.4, fy: 0.15 }); label(ctx, 'QUKEŞ', 'Hindistan · əvvəlki çempion', pop(t, S.D + 0.1)); }
// E: scoreboard — 13 games fill, 7½ : 5½
function sScore(ctx, t, IMG) {
  full(ctx, IMG.board, t, S.E, { z0: 1.0, z1: 1.12, dur: 2.2, fy: 0.5, dim: 0.25 });
  ctx.save(); ctx.translate(cx, 640); card(ctx, 980, 760);
  let a = 0, b = 0; const n = Math.min(13, Math.floor((t - S.E - 0.1) / 0.09) + 1);
  for (let i = 0; i < 13; i++) { const r = GAMES[i], on = i < n, x = (i - 6) * 70;
    ctx.beginPath(); ctx.arc(x, -250, 27, 0, TAU); ctx.fillStyle = !on ? 'rgba(244,238,226,0.15)' : r === 1 ? C.gold : r === 0 ? C.red : 'rgba(244,238,226,0.75)'; ctx.fill();
    if (on) { a += r; b += 1 - r; } }
  text(ctx, `PARTİYA ${Math.max(0, n)}/13`, 0, -165, font(52, 700, UI), C.chalk, 'center');
  text(ctx, 'SİNDAROV', -230, -60, font(64, 800, D), C.gold, 'center'); text(ctx, 'QUKEŞ', 230, -60, font(64, 800, D), C.white, 'center');
  const h = hit(t, S.E + 1.4, 0.2); ctx.save(); ctx.translate(0, 140); ctx.scale(h, h);
  text(ctx, half(a), -230, 0, font(200, 800, D), C.gold, 'center'); text(ctx, ':', 0, -10, font(170, 800, D), C.chalk, 'center'); text(ctx, half(b), 230, 0, font(200, 800, D), C.white, 'center'); ctx.restore();
  ctx.fillStyle = C.gold; ctx.beginPath(); ctx.arc(-250, 250, 16, 0, TAU); ctx.fill(); text(ctx, 'qələbə', -220, 266, font(44, 700, UI), C.chalk, 'left');
  ctx.fillStyle = 'rgba(244,238,226,0.75)'; ctx.beginPath(); ctx.arc(30, 250, 16, 0, TAU); ctx.fill(); text(ctx, 'heç-heçə', 60, 266, font(44, 700, UI), C.chalk, 'left');
  ctx.restore();
}
// F: game 12, then the birthday
function sGame12(ctx, t, IMG) { full(ctx, IMG.s_young, t, S.F, { z0: 1.0, z1: 1.12, dur: 1.6, fy: 0.2 });
  const k = pop(t, S.F + 0.08); if (k > 0) { ctx.save(); ctx.translate(cx, 420); ctx.scale(lerp(1.5, 1, Math.min(1, k)), lerp(1.5, 1, Math.min(1, k))); big(ctx, '12', 0, 0, 300, C.gold, 1, { sw: 0.09 }); big(ctx, 'PARTİYA', 0, 110, 90, C.white, 1, { sw: 0.1 }); ctx.restore(); } }
function sBirthday(ctx, t, IMG) {
  full(ctx, IMG.s_rapid, t, S.F2, { z0: 1.0, z1: 1.12, dur: 2.0, fy: 0.15 });
  const k = pop(t, S.F2 + 0.1); if (k <= 0) return; ctx.save(); ctx.translate(cx, 760); ctx.scale(k, k);
  rrect(ctx, -230, -200, 460, 400, 34); ctx.fillStyle = C.chalk; ctx.fill(); outline(ctx, 7);
  rrect(ctx, -230, -200, 460, 110, 34); ctx.fillStyle = C.red; ctx.fill(); ctx.fillRect(-230, -130, 460, 40);
  text(ctx, 'DEKABR', 0, -122, font(64, 800, D), C.white, 'center'); text(ctx, '8', 0, 115, font(230, 800, D), C.ink, 'center');
  const q = pop(t, S.F2 + 0.6); if (q > 0) { ctx.save(); ctx.translate(270, -170); ctx.scale(q, q); ctx.rotate(0.12);
    rrect(ctx, -110, -60, 220, 120, 30); ctx.fillStyle = C.gold; ctx.fill(); outline(ctx, 6); text(ctx, '21 yaş', 0, 22, font(64, 800, D), C.ink, 'center');
    const fl = 1 + 0.15 * Math.sin(t * 22); ctx.save(); ctx.translate(0, -95); ctx.scale(fl, 1 / fl); ctx.beginPath(); ctx.moveTo(0, -38); ctx.quadraticCurveTo(22, 0, 0, 14); ctx.quadraticCurveTo(-22, 0, 0, -38); ctx.fillStyle = '#FF9A2E'; ctx.fill(); ctx.restore();
    ctx.restore(); }
  ctx.restore();
}
// G: Baku pin, Kasparov
function sBaku(ctx, t, IMG) {
  full(ctx, IMG.baku, t, S.G, { z0: 1.0, z1: 1.14, dur: 1.4, fy: 0.5, panX: 0.3 });
  const k = sp(t, S.G + 0.2, SPRING.bouncy); if (k > 0) { ctx.save(); ctx.translate(cx, 760 - (1 - Math.min(1, k)) * 500); ctx.scale(1.4, 1.4);
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.bezierCurveTo(-20, -60, -80, -90, -80, -150); ctx.arc(0, -150, 80, Math.PI, 0); ctx.bezierCurveTo(80, -90, 20, -60, 0, 0); ctx.fillStyle = C.red; ctx.fill(); outline(ctx, 6);
    ctx.beginPath(); ctx.arc(0, -150, 34, 0, TAU); ctx.fillStyle = C.white; ctx.fill(); outline(ctx, 5); ctx.restore(); }
  label(ctx, 'BAKI', 'Kasparov burada doğulub', pop(t, S.G + 0.1));
}
function sKasp(ctx, t, IMG) { full(ctx, IMG.kasp_a, t, S.G2, { z0: 1.0, z1: 1.1, dur: 1.4, fy: 0.3 }); label(ctx, 'QARRİ KASPAROV', 'Bakı, 1963', pop(t, S.G2 + 0.1)); }
function sKasp22(ctx, t, IMG) { full(ctx, IMG.kasp_b, t, S.H, { z0: 1.16, z1: 1.28, dur: 2.2, fy: 0.04 });
  const k = pop(t, S.H + 0.08); if (k > 0) { ctx.save(); ctx.translate(cx, 420); ctx.scale(lerp(1.5, 1, Math.min(1, k)), lerp(1.5, 1, Math.min(1, k))); big(ctx, '22 YAŞ', 0, 0, 220, C.gold, 1, { sw: 0.09 }); big(ctx, '1985', 0, 120, 100, C.white, 1, { sw: 0.1 }); ctx.restore(); } }
// I: age ruler — Kasparov 22, Sindarov 21, Gukesh 18
function sAges(ctx, t, IMG) {
  full(ctx, IMG.s_port, t, S.I, { z0: 1.0, z1: 1.1, dur: 2.3, fy: 0.15 });
  const k = pop(t, S.I + 0.05); if (k <= 0) return; ctx.save(); ctx.translate(cx, 935); ctx.scale(k, k); card(ctx, 980, 540);
  text(ctx, 'ÇEMPİON OLANDA', 0, -200, font(60, 800, D), C.chalk, 'center');
  [['KASPAROV', 22, S.I + 0.2, C.white], ['SİNDAROV', 21, S.I + 0.6, C.gold], ['QUKEŞ', 18, S.I + 1.0, BLUE]].forEach(([n, a, t0, col], i) => {
    const p = E.outCubic(prog(t, t0, t0 + 0.4)); if (p <= 0) return; const y = -90 + i * 120;
    text(ctx, n, -440, y + 20, font(54, 800, D), col, 'left');
    rrect(ctx, -140, y - 30, 520 * (a / 22) * p, 60, 20); ctx.fillStyle = col; ctx.fill();
    text(ctx, String(a), -140 + 520 * (a / 22) * p + 20, y + 22, font(60, 800, D), col, 'left'); });
  ctx.restore();
}
// L: end card
function sEnd(ctx, t, IMG) {
  const t0 = S.L;
  full(ctx, IMG.team, t, t0, { z0: 1.0, z1: 1.16, dur: 6.5, fx: 0.5, panX: 0.3, dim: 0.55 });
  big(ctx, '@bilirdinizmi_az', cx, 610, 80, C.chalk, 1, { sw: 0.1 });
  const kQ = pop(t, t0 + 0.1);
  if (kQ > 0) { ctx.save(); ctx.translate(cx, 470); ctx.scale(kQ, kQ); big(ctx, 'Sindarov, yoxsa Kasparov?', 0, 0, 72, C.gold, 1, { sw: 0.1 }); ctx.restore(); }
  const kB = pop(t, t0 - 0.05), kI = pop(t, t0 + 0.55);
  const pulse = (x) => 1 + 0.05 * Math.sin((t - x) * 5) * (t > x + 0.6);
  if (kB > 0) { ctx.save(); ctx.translate(cx - 215, 780); ctx.scale(kB * pulse(t0), kB * pulse(t0)); ctx.rotate(-0.05);
    rrect(ctx, -195, -75, 390, 150, 40); ctx.fillStyle = C.chalk; ctx.fill(); outline(ctx, 6);
    ctx.save(); ctx.translate(-128, 4); ctx.beginPath(); ctx.moveTo(0, 30); ctx.bezierCurveTo(-60, -10, -40, -60, 0, -32); ctx.bezierCurveTo(40, -60, 60, -10, 0, 30);
    ctx.fillStyle = '#E8384F'; ctx.fill(); ctx.restore();
    text(ctx, 'BƏYƏN', 48, 24, font(64, 800, D), C.ink, 'center'); ctx.restore(); }
  if (kI > 0) { ctx.save(); ctx.translate(cx + 215, 780); ctx.scale(kI * pulse(t0 + 0.9), kI * pulse(t0 + 0.9)); ctx.rotate(0.05);
    rrect(ctx, -195, -75, 390, 150, 40); ctx.fillStyle = C.gold; ctx.fill(); outline(ctx, 6);
    ctx.save(); ctx.translate(-115, 4); ctx.lineWidth = 12; ctx.strokeStyle = C.ink; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(-26, 0); ctx.lineTo(26, 0); ctx.moveTo(0, -26); ctx.lineTo(0, 26); ctx.stroke(); ctx.restore();
    text(ctx, 'İZLƏ', 40, 24, font(64, 800, D), C.ink, 'center'); ctx.restore(); }
  const kS = pop(t, t0 + 1.35);
  if (kS > 0) { ctx.save(); ctx.translate(cx, 1000); ctx.scale(kS, kS);
    rrect(ctx, -440, -88, 880, 176, 34); ctx.fillStyle = C.paper; ctx.fill(); outline(ctx, 5);
    const wig = 0.18 * Math.sin((t - t0) * 8) * (t > t0 + 2 ? Math.exp(-((t - t0 - 2) % 1.6) * 3) : 0);
    ctx.save(); ctx.translate(-355, 0); ctx.rotate(wig); envelope(ctx, 0, 0, 90); ctx.restore();
    text(ctx, 'Şahmat oynayan', 45, -10, font(60, 800, UI), C.ink, 'center'); text(ctx, 'dostuna göndər', 45, 56, font(60, 800, UI), C.ink, 'center'); ctx.restore(); }
}

M.film({
  fonts: [font(40, 800, D), font(40, 800, UI), font(40, 700, UI)],
  images: {"baku": "assets/baku.jpg", "board": "assets/board.jpg", "geneva": "assets/geneva.jpg", "gukesh": "assets/gukesh.jpg", "gukesh2": "assets/gukesh2.jpg", "kasp_a": "assets/kasp_a.jpg", "kasp_b": "assets/kasp_b.jpg", "king": "assets/king.jpg", "s_miro": "assets/s_miro.jpg", "s_olymp": "assets/s_olymp.jpg", "s_port": "assets/s_port.jpg", "s_rapid": "assets/s_rapid.jpg", "s_young": "assets/s_young.jpg", "tashkent": "assets/tashkent.jpg", "team": "assets/team.jpg"},
  hits: HITS,
  draw(ctx, u, t, IMG) {
    const seq = [[0, sHook], [S.B, sTashkent], [S.B2, sName], [S.C, sGeneva], [S.C2, sKing], [S.D, sGukesh], [S.E, sScore], [S.F, sGame12], [S.F2, sBirthday], [S.G, sBaku], [S.G2, sKasp], [S.H, sKasp22], [S.I, sAges], [S.L, sEnd]];
    let j = 1; while (j < seq.length && t >= seq[j][0] + 0.2) j++;
    if (j >= seq.length) sEnd(ctx, t, IMG);
    else whip(ctx, t, seq[j][0], () => seq[j - 1][1](ctx, t, IMG), () => seq[j][1](ctx, t, IMG), 0.3);
    subtitles(ctx, t);
  },
  post(ctx, u, t) { for (let i = 0; i < 120; i++) { ctx.fillStyle = `rgba(240,230,210,${0.012 + 0.02 * hash01(i, 9)})`;
    ctx.fillRect(hash01(i, Math.floor(t * 30)) * W, hash01(i + 5, Math.floor(t * 30) + 1) * H, 2, 2); } },
});
