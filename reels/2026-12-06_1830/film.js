// "54 komanda, 24 yer" — @bilirdinizmi_az 18:30 animated reel, Sun 6 Dec 2026 (trend), NO voice (ElevenLabs credits used up) — subtitle bar carries it.
// UEFA EURO 2028 qualifying draw tonight 21:00 Baku (Belfast). 54 teams / 24 places; Azerbaijan pot 5 -> 5-team group: 4 opponents, 8 games,
// one pot-1 team per 5-team group; Baku hosted 4 EURO 2020 games. FULL-SCREEN photos, ONE fixed subtitle bar.
import * as M from './lib/motion.js';
const { W, H, FORMAT, E, prog, lerp, spring, SPRING, font, text, rrect, shake, hash01, clamp, TAU } = M;

const TIMING = {"dur": 27.6, "chunks": [{"t0": 0.0, "text": "54 komanda, 24 yer!", "keys": ["54", "24"], "t1": 2.1}, {"t0": 2.1, "text": "Bu axşam Avro-2028-in", "keys": ["Avro-2028-in"], "t1": 3.8}, {"t0": 3.8, "text": "seçmə püşkü atılır.", "keys": ["püşkü"], "t1": 5.5}, {"t0": 5.5, "text": "Azərbaycan 5-ci səbətdədir.", "keys": ["Azərbaycan", "5-ci"], "t1": 7.5}, {"t0": 7.5, "text": "Yəni 4 rəqib, 8 oyun.", "keys": ["4", "8"], "t1": 9.6}, {"t0": 9.6, "text": "Rəqiblərdən biri Avropanın", "keys": ["biri"], "t1": 11.2}, {"t0": 11.2, "text": "ən güclülərindən olacaq.", "keys": ["güclülərindən"], "t1": 12.9}, {"t0": 12.9, "text": "Bəlkə Fransa,", "keys": ["Fransa,"], "t1": 14.2}, {"t0": 14.2, "text": "bəlkə İspaniya?", "keys": ["İspaniya?"], "t1": 15.7}, {"t0": 15.7, "text": "Bakı Avro-2020-də", "keys": ["Bakı"], "t1": 17.1}, {"t0": 17.1, "text": "4 oyun qəbul etmişdi.", "keys": ["4", "oyun"], "t1": 19.0}, {"t0": 19.0, "text": "İndi növbə millimizindir!", "keys": ["millimizindir!"], "t1": 20.9}, {"t0": 20.9, "text": "Cavab saat 21:00-da bəlli olacaq.", "keys": ["21:00-da"], "t1": 23.4}, {"t0": 23.4, "text": "Bəyən və izlə —", "keys": ["Bəyən", "izlə"], "t1": 25.0}, {"t0": 25.0, "text": "hər gün bilmədiyin bir fakt!", "keys": ["fakt!"], "t1": 27.6}]};
const CROPS = {"hook": {"fx": 0.5, "fy": 0.6}, "trophy": {"fx": 0.5}, "team1": {"fx": 0.5}, "team2": {"fx": 0.5, "fy": 0.3}, "match": {"fx": 0.58}, "fra": {"fx": 0.3, "fy": 0.15}, "esp": {"fx": 0.5, "fy": 0.3}, "stadium": {"fx": 0.5}, "pano": {"fx": 0.5}, "turn": {"crop": [0, 0, 750, 555]}, "clock": {"fx": 0.58}, "belfast": {"fx": 0.55}, "end": {"fx": 0.5}};
const C = {
  night: '#04121C', deep: '#0B2436', chalk: '#F4EEE2', white: '#FFFFFF', ink: '#061018', gold: '#FFC629', red: '#FF4D3D',
  sea: '#2FB8D6', paper: '#F3EBDA', rock: '#3A4A55', blue: '#1F5FBF',
};
const D = 'Display', UI = 'UI';
const s = FORMAT.safe, cx = s.x + s.w / 2;
const sp = (t, t0, cfg = SPRING.snappy) => (t < t0 ? 0 : spring(t - t0, cfg));
const pop = (t, t0) => Math.min(1.08, sp(t, t0, SPRING.bouncy));
const CH = TIMING.chunks;
const C0 = (i) => CH[i].t0;
const B = (t) => t / 0.5;
const WH = (t, from, to) => [B(t), 'whip', 'whoosh', { len: 0.3, from, to }];
const NB = ' ';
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
  if (k <= 0) return; const q = Math.min(1, k), sc = lerp(1.8, 1, q) * (k > 1 ? k : 1);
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
  ctx.save(); ctx.translate(-p * W, 0); a(); ctx.restore(); ctx.save(); ctx.translate((1 - p) * W, 0); b(); ctx.restore();
}
function envelope(ctx, x, y, w) {
  const h = w * 0.68; ctx.save(); ctx.translate(x, y);
  rrect(ctx, -w / 2, -h / 2, w, h, 6); ctx.fillStyle = C.chalk; ctx.fill(); outline(ctx, 4);
  ctx.beginPath(); ctx.moveTo(-w / 2 + 3, -h / 2 + 3); ctx.lineTo(0, h * 0.08); ctx.lineTo(w / 2 - 3, -h / 2 + 3); outline(ctx, 4); ctx.restore();
}

// FULL-BLEED photo: fills 1080x1920, log Ken-Burns zoom, punch-in on its cut. Small photos: blurred copy behind + sharp on top.
function full(ctx, img, t, t0, { crop = null, z0 = 1.0, z1 = 1.12, dur = 3, fx = 0.5, fy = 0.5, panX = 0, dim = 0, grad = 1, small = false, cy = 680, bright = 0.45 } = {}) {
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
    ctx.drawImage(img, sx, sy, sw, sh, ox, oy, dw, dh);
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
  const w = Math.max(ctx.measureText(name).width, sub ? (ctx.font = font(48, 700, UI), ctx.measureText(sub).width) : 0) + 90;
  rrect(ctx, -w / 2, -118, w, sub ? 196 : 140, 26); ctx.fillStyle = 'rgba(3,10,16,0.74)'; ctx.fill();
  ctx.fillStyle = C.gold; ctx.fillRect(-w / 2 + 30, -118, (w - 60) * q, 8);
  big(ctx, name, 0, -20, ns, C.white, 1, { sw: 0.08 });
  if (sub) big(ctx, sub, 0, 48, 48, C.gold, 1, { fam: UI, wt: 700, sw: 0.12 });
  ctx.restore();
}

// ---------------------------------------------------------------- SUBTITLE BAR (fixed, lower third, phrases)
function subtitles(ctx, t) {
  const y0 = BAR0, y1 = BAR1;
  ctx.save(); rrect(ctx, 36, y0, W - 72, y1 - y0, 26); ctx.fillStyle = 'rgba(3,10,16,0.86)'; ctx.fill();
  ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(255,198,41,0.55)'; ctx.stroke(); ctx.restore();
  const ch = CH.find((c) => t >= c.t0 && t < c.t1) || (t >= CH[CH.length - 1].t1 ? CH[CH.length - 1] : null); if (!ch) return;
  const a = ch.t0 <= 0 ? 1 : clamp((t - ch.t0) / 0.08);
  const words = ch.text.split(' '); const maxW = W - 72 - 80;
  let size = 76, lines;
  for (;;) {
    ctx.font = font(size, 800, D); const sw = ctx.measureText(' ').width; lines = [[]]; let lw = 0;
    for (const w of words) { const ww = ctx.measureText(w).width;
      if (lines[lines.length - 1].length && lw + sw + ww > maxW) { lines.push([]); lw = 0; }
      lw += (lines[lines.length - 1].length ? sw : 0) + ww; lines[lines.length - 1].push(w); }
    if (lines.length <= 2 || size < 50) break; size -= 4;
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
const P = (k, o = {}) => ({ ...o, ...(CROPS[k] || {}) });
const CUT = (t, l) => [B(t - 0.02), l, 'click'];
// scene starts (seconds) follow subtitle chunks
const S = { A: 0, B: C0(1), C: C0(3), D: C0(5), E: C0(7), F: C0(9), G: C0(11), H: C0(12), I: C0(13) };
const T = { belf: C0(2), grp: C0(4), es: C0(8), pano: C0(10) };
const POT5 = ['MALTA', 'AZƏRBAYCAN', 'LİTVA', 'ANDORRA', 'CƏBƏLLÜTARİQ', 'LİXTENŞTEYN'];
const HITS = [
  [B(0.02), 'hook', 'thud'], [B(0.35), 'drop', 'tick', { n: 10, len: 0.55 }], [B(0.95), '24', 'impact'],
  WH(S.B, 600, 2200), [B(S.B + 0.12), 'AVRO', 'thud'],
  CUT(T.belf, 'belf'), [B(T.belf + 0.12), '21:00', 'impact'],
  WH(S.C, 2200, 600), [B(S.C + 0.15), 'pot', 'tick', { n: 6, len: 0.9 }], [B(S.C + 1.1), 'AZ', 'thud'],
  CUT(T.grp, 'grp'), [B(T.grp + 0.2), 'slots', 'tick', { n: 4, len: 0.8 }], [B(T.grp + 1.1), '4·8', 'impact'],
  WH(S.D, 600, 2200), [B(S.D + 0.12), 'POT1', 'thud'],
  WH(S.E, 2200, 600), [B(S.E + 0.1), 'FRA', 'thud'], CUT(T.es, 'es'), [B(T.es + 0.1), 'ESP', 'thud'],
  WH(S.F, 600, 2200), [B(S.F + 0.12), 'BAKI', 'thud'], CUT(T.pano, 'pano'), [B(T.pano + 0.15), 'count', 'tick', { n: 4, len: 0.7 }], [B(T.pano + 0.95), '4 OYUN', 'impact'],
  WH(S.G, 2200, 600), [B(S.G + 0.12), 'NÖVBƏ', 'impact'],
  WH(S.H, 600, 2200), [B(S.H + 0.2), 'clock', 'tick', { n: 6, len: 1.2 }], [B(S.H + 1.5), '21:00', 'thud'],
  WH(S.I, 2200, 600), [B(S.I + 0.05), 'BƏYƏN', 'click'], [B(S.I + 0.6), 'İZLƏ', 'thud'], [B(S.I + 1.4), 'send line', 'tick'],
];

function card(ctx, x, y, w, h, k) { ctx.save(); ctx.translate(x, y); ctx.scale(k, k); rrect(ctx, -w / 2, -h / 2, w, h, 40); ctx.fillStyle = 'rgba(3,10,16,0.86)'; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = C.gold; ctx.stroke(); }

// A: hook — 54 KOMANDA · 24 YER, 54 dots -> 24 lit, AVRO-2028 + AZƏRBAYCAN named on frame 0
function sHook(ctx, t, IMG) {
  full(ctx, IMG.hook, t, -0.2, P('hook', { z0: 1.0, z1: 1.08, dur: 2.4 }));
  const kH = t < 0.22 ? lerp(1.04, 1, E.outBack(prog(t, 0, 0.22))) : 1;
  ctx.save(); shake(ctx, B(t), B(0.95), 12, 3, 0.2); ctx.translate(cx, 600); ctx.scale(kH, kH);
  rrect(ctx, -470, -300, 940, 600, 36); ctx.fillStyle = C.gold; ctx.fill(); outline(ctx, 8);
  text(ctx, 'AVRO-2028 PÜŞKÜ', 0, -215, font(62, 800, D), C.red, 'center');
  text(ctx, '54' + NB + 'KOMANDA', 0, -110, font(108, 800, D), C.ink, 'center');
  const sc = 1 + 0.14 * Math.exp(-Math.max(0, t - 0.95) * 7) * (t > 0.95);
  ctx.save(); ctx.translate(0, 5); ctx.scale(sc, sc); text(ctx, '24' + NB + 'YER', 0, 0, font(108, 800, D), C.ink, 'center'); ctx.restore();
  // 54 dots (18 x 3); 30 go dark between 0.35 and 0.95 s, 24 stay lit
  const off = Math.round(30 * E.outCubic(prog(t, 0.35, 0.95)));
  for (let i = 0; i < 54; i++) { const c = i % 18, r = Math.floor(i / 18); const lit = i < 24 || i >= 24 + off;
    ctx.beginPath(); ctx.arc(-400 + c * 47, 75 + r * 44, 17, 0, TAU); ctx.fillStyle = lit ? C.ink : 'rgba(0,0,0,0.14)'; ctx.fill(); }
  text(ctx, 'AZƏRBAYCAN · BU AXŞAM 21:00', 0, 255, font(52, 800, D), C.ink, 'center');
  ctx.restore();
}

// B: the trophy -> Belfast tonight
function sDraw(ctx, t, IMG) {
  if (t < T.belf) { full(ctx, IMG.trophy, t, S.B, P('trophy', { z0: 1.0, z1: 1.14, dur: 1.8 }));
    label(ctx, 'AVRO-2028', 'Böyük Britaniya və İrlandiya', pop(t, S.B + 0.1)); }
  else { full(ctx, IMG.belfast, t, T.belf, P('belfast', { z0: 1.0, z1: 1.12, dur: 1.8 }));
    stamp(ctx, 'BU AXŞAM 21:00', cx, 560, 104, pop(t, T.belf + 0.08), { rot: -0.04, sub: 'Belfast · Bakı vaxtı ilə' }); }
}

// C: pot 5 board -> group of 5: 4 rəqib, 8 oyun
function sPot(ctx, t, IMG) {
  if (t < T.grp) { full(ctx, IMG.team1, t, S.C, P('team1', { z0: 1.0, z1: 1.12, dur: 2.0 }));
    const k = Math.min(1, sp(t, S.C + 0.05)); if (k <= 0) return; card(ctx, cx, 600, 900, 720, k);
    text(ctx, '5-ci SƏBƏT', 0, -270, font(84, 800, D), C.gold, 'center');
    POT5.forEach((n, i) => { const ki = Math.min(1, sp(t, S.C + 0.15 + i * 0.13)); if (ki <= 0) return; const az = i === 1;
      const y = -170 + i * 88, glow = az ? E.outCubic(prog(t, S.C + 1.1, S.C + 1.4)) : 0;
      ctx.save(); ctx.translate((1 - ki) * 300, y); rrect(ctx, -360, -36, 720, 72, 20); ctx.fillStyle = az ? (glow > 0 ? C.gold : 'rgba(255,255,255,0.14)') : 'rgba(255,255,255,0.10)'; ctx.fill();
      text(ctx, n, 0, 21, font(58, 800, D), az && glow > 0 ? C.ink : C.white, 'center'); ctx.restore(); });
    ctx.restore(); }
  else { full(ctx, IMG.team2, t, T.grp, P('team2', { z0: 1.0, z1: 1.12, dur: 2.2 }));
    const k = Math.min(1, sp(t, T.grp + 0.02)); if (k <= 0) return; card(ctx, cx, 860, 900, 600, k);
    text(ctx, '5 KOMANDALI QRUP', 0, -200, font(70, 800, D), C.gold, 'center');
    for (let i = 0; i < 5; i++) { const x = -340 + i * 170, az = i === 4, ki = Math.min(1, sp(t, T.grp + 0.2 + i * 0.16));
      ctx.save(); ctx.translate(x, -40); ctx.scale(ki, ki); rrect(ctx, -70, -70, 140, 140, 24); ctx.fillStyle = az ? C.gold : 'rgba(255,255,255,0.12)'; ctx.fill(); outline(ctx, 4, C.gold);
      text(ctx, az ? 'AZ' : '?', 0, 26, font(az ? 64 : 80, 800, D), az ? C.ink : C.white, 'center'); ctx.restore(); }
    const kb = pop(t, T.grp + 1.05);
    if (kb > 0) { ctx.save(); ctx.translate(0, 150); ctx.scale(kb, kb); text(ctx, '4' + NB + 'RƏQİB · 8' + NB + 'OYUN', 0, 25, font(84, 800, D), C.white, 'center'); ctx.restore(); }
    ctx.restore(); }
}

// D: one of them from pot 1
function sGiant(ctx, t, IMG) {
  full(ctx, IMG.match, t, S.D, P('match', { z0: 1.0, z1: 1.14, dur: 3.4 }));
  stamp(ctx, '1-ci SƏBƏTDƏN', cx, 1010, 104, pop(t, S.D + 0.1), { bg: C.red, fg: C.white, rot: -0.04, sub: 'bir nəhəng mütləq' });
}

// E: France? Spain?
function sTeams(ctx, t, IMG) {
  if (t < T.es) { full(ctx, IMG.fra, t, S.E, P('fra', { z0: 1.0, z1: 1.12, dur: 1.4 }));
    label(ctx, 'FRANSA?', 'Kilian Mbappe', pop(t, S.E + 0.08)); }
  else { full(ctx, IMG.esp, t, T.es, P('esp', { z0: 1.0, z1: 1.12, dur: 1.6 }));
    label(ctx, 'İSPANİYA?', 'Lamine Yamal', pop(t, T.es + 0.08)); }
}

// F: Baku hosted EURO 2020 -> 4 games
function sBaku(ctx, t, IMG) {
  if (t < T.pano) { full(ctx, IMG.stadium, t, S.F, P('stadium', { z0: 1.0, z1: 1.12, dur: 1.6 }));
    label(ctx, 'BAKI OLİMPİYA STADİONU', 'Avro-2020', pop(t, S.F + 0.1)); }
  else { full(ctx, IMG.pano, t, T.pano, P('pano', { z0: 1.0, z1: 1.12, dur: 2.0, panX: 0.4 }));
    const k = Math.min(1, sp(t, T.pano + 0.05)); if (k <= 0) return; card(ctx, cx, 560, 860, 520, k);
    text(ctx, 'AVRO-2020 BAKIDA', 0, -150, font(68, 800, D), C.gold, 'center');
    const v = Math.round(4 * E.outCubic(prog(t, T.pano + 0.15, T.pano + 0.9)));
    const sc = 1 + 0.15 * Math.exp(-Math.max(0, t - T.pano - 0.95) * 7) * (t > T.pano + 0.95);
    ctx.save(); ctx.translate(0, 60); ctx.scale(sc, sc); text(ctx, v + NB + 'OYUN', 0, 0, font(150, 800, D), C.white, 'center'); ctx.restore();
    text(ctx, '3 qrup oyunu + 1/4 final', 0, 170, font(50, 700, UI), C.gold, 'center');
    ctx.restore(); }
}

// G: now it's our team's turn
function sTurn(ctx, t, IMG) {
  full(ctx, IMG.turn, t, S.G, P('turn', { z0: 1.0, z1: 1.06, dur: 1.9, small: true, cy: 620 }));
  stamp(ctx, 'NÖVBƏ MİLLİNİNDİR', cx, 1020, 92, pop(t, S.G + 0.1), { bg: C.gold, fg: C.ink, rot: 0.03, sub: 'Avro-2028 seçmə mərhələsi' });
}

// H: clock 18:30 -> 21:00
function sClock(ctx, t, IMG) {
  full(ctx, IMG.clock, t, S.H, P('clock', { z0: 1.0, z1: 1.12, dur: 2.6, dim: 0.25 }));
  const k = Math.min(1, sp(t, S.H + 0.05)); if (k <= 0) return; card(ctx, cx, 600, 760, 760, k);
  const q = E.inOutCubic(prog(t, S.H + 0.2, S.H + 1.4)); const mins = 18 * 60 + 30 + Math.round(150 * q);
  const hh = Math.floor(mins / 60), mm = mins % 60; const ang = (mins / 60) * TAU / 12 - TAU / 4, mang = (mins % 60) / 60 * TAU - TAU / 4;
  ctx.save(); ctx.translate(0, -100); ctx.beginPath(); ctx.arc(0, 0, 190, 0, TAU); ctx.fillStyle = C.chalk; ctx.fill(); outline(ctx, 10, C.gold);
  for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; ctx.beginPath(); ctx.moveTo(Math.cos(a) * 160, Math.sin(a) * 160); ctx.lineTo(Math.cos(a) * 178, Math.sin(a) * 178); outline(ctx, 8); }
  ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(ang) * 100, Math.sin(ang) * 100); outline(ctx, 16);
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(mang) * 150, Math.sin(mang) * 150); outline(ctx, 10, C.red); ctx.restore();
  const sc = 1 + 0.15 * Math.exp(-Math.max(0, t - S.H - 1.45) * 7) * (t > S.H + 1.45);
  ctx.save(); ctx.translate(0, 240); ctx.scale(sc, sc); text(ctx, `${hh}:${String(mm).padStart(2, '0')}`, 0, 0, font(130, 800, D), q >= 1 ? C.gold : C.white, 'center'); ctx.restore();
  ctx.restore();
}

// I: end card
function sEnd(ctx, t, IMG) {
  const t0 = S.I;
  full(ctx, IMG.end, t, t0, P('end', { z0: 1.0, z1: 1.1, dur: 5, dim: 0.55 }));
  big(ctx, '@bilirdinizmi_az', cx, 610, 80, C.chalk, 1, { sw: 0.1 });
  const kQ = pop(t, t0 + 0.1);
  if (kQ > 0) { ctx.save(); ctx.translate(cx, 480); ctx.scale(kQ, kQ); text(ctx, 'Sən kimi istəyirsən?', 0, 0, font(76, 800, D), C.gold, 'center'); ctx.restore(); }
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
    rrect(ctx, -440, -72, 880, 144, 34); ctx.fillStyle = C.paper; ctx.fill(); outline(ctx, 5);
    const wig = 0.18 * Math.sin((t - t0) * 8) * (t > t0 + 2 ? Math.exp(-((t - t0 - 2) % 1.6) * 3) : 0);
    ctx.save(); ctx.translate(-355, 0); ctx.rotate(wig); envelope(ctx, 0, 0, 90); ctx.restore();
    text(ctx, 'Futbolsevər', 45, -10, font(52, 800, UI), C.ink, 'center'); text(ctx, 'dostuna göndər', 45, 50, font(52, 800, UI), C.ink, 'center'); ctx.restore(); }
}

M.film({
  fonts: [font(40, 800, D), font(40, 800, UI), font(40, 700, UI)],
  images: {"hook": "assets/hook.jpg", "trophy": "assets/trophy.jpg", "belfast": "assets/belfast.jpg", "team1": "assets/team1.jpg", "team2": "assets/team2.jpg", "match": "assets/match.jpg", "fra": "assets/fra.jpg", "esp": "assets/esp.jpg", "stadium": "assets/stadium.jpg", "pano": "assets/pano.jpg", "turn": "assets/turn.jpg", "clock": "assets/clock.jpg", "end": "assets/end.jpg"},
  hits: HITS,
  draw(ctx, u, t, IMG) {
    const seq = [[0, sHook], [S.B, sDraw], [S.C, sPot], [S.D, sGiant], [S.E, sTeams], [S.F, sBaku], [S.G, sTurn], [S.H, sClock], [S.I, sEnd]];
    let j = 1; while (j < seq.length && t >= seq[j][0] + 0.2) j++;
    if (j >= seq.length) sEnd(ctx, t, IMG);
    else whip(ctx, t, seq[j][0], () => seq[j - 1][1](ctx, t, IMG), () => seq[j][1](ctx, t, IMG), 0.3);
    subtitles(ctx, t);
  },
  post(ctx, u, t) { for (let i = 0; i < 120; i++) { ctx.fillStyle = `rgba(240,230,210,${0.012 + 0.02 * hash01(i, 9)})`;
    ctx.fillRect(hash01(i, Math.floor(t * 30)) * W, hash01(i + 5, Math.floor(t * 30) + 1) * H, 2, 2); } },
});
