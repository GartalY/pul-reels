// "1 milyon dollar!" — @bilirdinizmi_az 18:30 animated reel, Thu 10 Dec 2026 (trend), NO voice (ElevenLabs credits used up until 13 Dec).
// Babək Rzazadə, English teacher from Astara, top-50 finalist of the GEMS Education Global Teacher Prize 2027 ($1M).
// Twist: Mahammad Garakishiyev from Balakən was a finalist in 2015. FULL-SCREEN photos, ONE fixed subtitle bar, max one decoration at a time.
import * as M from './lib/motion.js';
const { W, H, FORMAT, E, prog, lerp, spring, SPRING, font, text, rrect, shake, hash01, clamp, TAU } = M;

const TIMING = {"dur": 26.5, "chunks": [{"t0": 0.0, "text": "1 milyon dollar!", "keys": ["1", "milyon", "dollar!"], "t1": 1.5}, {"t0": 1.5, "text": "Astaralı müəllim Babək Rzazadə", "keys": ["Babək", "Rzazadə"], "t1": 3.5}, {"t0": 3.5, "text": "«müəllimlərin Nobeli»|adlanan", "keys": ["müəllimlərin", "Nobeli"], "t1": 5.2}, {"t0": 5.2, "text": "mükafatın finalçısıdır.", "keys": ["finalçısıdır"], "t1": 6.6}, {"t0": 6.6, "text": "20 mindən çox müraciətdən", "keys": ["20", "mindən"], "t1": 8.5}, {"t0": 8.5, "text": "50 nəfər seçilib.", "keys": ["50"], "t1": 10.1}, {"t0": 10.1, "text": "O, internetsiz işləyən", "keys": ["internetsiz"], "t1": 11.7}, {"t0": 11.7, "text": "ingilis dili tətbiqi hazırlayıb.", "keys": ["tətbiqi"], "t1": 13.6}, {"t0": 13.6, "text": "Mətnləri özü səsləndirib.", "keys": ["özü"], "t1": 15.5}, {"t0": 15.5, "text": "2015-ci ildə", "keys": ["2015-ci"], "t1": 16.8}, {"t0": 16.8, "text": "balakənli bir|müəllim də finalçı idi.", "keys": ["balakənli"], "t1": 19.0}, {"t0": 19.0, "text": "Qalib fevralda bəlli olacaq.", "keys": ["fevralda"], "t1": 21.2}, {"t0": 21.2, "text": "Bəyən və izlə —", "keys": ["Bəyən", "izlə"], "t1": 22.8}, {"t0": 22.8, "text": "hər gün bilmədiyin bir fakt!", "keys": ["fakt!"], "t1": 26.5}]};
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
const S = { A: 0, B: C0(1), C: C0(2), D: C0(4), E: C0(5), F: C0(6), G: C0(7), H: C0(8), I: C0(9), J: C0(10), K: C0(11), L: C0(12) };
const BLUE = '#8FD3FF';
const HITS = [
  [B(0.02), 'hook', 'thud'], [B(0.1), 'count', 'type', { n: 7, len: 0.5 }], [B(0.6), '1 000 000', 'impact'],
  WH(S.B, 600, 2200), [B(S.B + 0.15), 'Astara', 'tick'], [B(S.B + 0.35), 'pin', 'thud'],
  WH(S.C, 2200, 600), [B(S.C + 0.2), 'prize', 'thud'], [B(C0(3)), 'FİNALÇI', 'impact'],
  WH(S.D, 600, 2200), [B(S.D + 0.15), 'counter', 'type', { n: 8, len: 0.8 }], [B(S.D + 1.0), '20 000', 'impact'],
  WH(S.E, 2200, 600), [B(S.E + 0.1), 'grid', 'type', { n: 10, len: 0.6 }], [B(S.E + 0.85), 'one lights up', 'thud'],
  WH(S.F, 600, 2200), [B(S.F + 0.3), 'wifi', 'tick'], [B(S.F + 0.75), 'crossed out', 'impact'],
  WH(S.G, 2200, 600), [B(S.G + 0.2), '75 mətn', 'tick'], [B(S.G + 0.7), '75 səs', 'tick'],
  WH(S.H, 600, 2200), [B(S.H + 0.2), 'özü', 'thud'],
  WH(S.I, 2200, 600), [B(S.I + 0.1), '2015', 'impact'], WH(S.J, 600, 2200), [B(S.J + 0.15), 'Balakən', 'tick'],
  WH(S.K, 2200, 600), [B(S.K + 0.15), '50', 'tick'], [B(S.K + 0.6), '10', 'tick'], [B(S.K + 1.05), '1', 'impact'],
  WH(S.L, 600, 2200), [B(S.L + 0.05), 'BƏYƏN', 'click'], [B(S.L + 0.6), 'İZLƏ', 'thud'], [B(S.L + 1.4), 'send line', 'tick'],
];
function card(ctx, w, h, edge = C.gold) { rrect(ctx, -w / 2, -h / 2, w, h, 40); ctx.fillStyle = 'rgba(3,10,16,0.88)'; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = edge; ctx.stroke(); }
const thou = (n) => String(Math.round(n)).replace(/\B(?=(\d{3})+$)/g, NB);
const hit = (t, t0, a = 0.18) => (t < t0 ? 1 : 1 + a * Math.exp(-(t - t0) * 8));

// A: hook — the number, his face, his name on frame 0
function sHook(ctx, t, IMG) {
  full(ctx, IMG.teacher, t, -0.3, { z0: 1.0, z1: 1.04, dur: 2.2, fy: 0.3 });
  const v = 1e6 * (t < 0.1 ? 1 : lerp(0.1, 1, E.outCubic(prog(t, 0.1, 0.6)))), k = hit(t, 0.6, 0.1);
  ctx.save(); ctx.translate(cx, 335); ctx.scale(k, k); big(ctx, thou(v) + NB + '$', 0, 0, 158, C.gold, 1, { sw: 0.1 }); ctx.restore();
  label(ctx, 'BABƏK RZAZADƏ', 'Astaralı müəllim', 1, 1150);
}
// B: Astara aerial + pin
function sAstara(ctx, t, IMG) {
  full(ctx, IMG.astara, t, S.B, { z0: 1.0, z1: 1.14, dur: 2.2, fx: 0.5, panX: 0.35 });
  const k = sp(t, S.B + 0.2, SPRING.bouncy); if (k > 0) { ctx.save(); ctx.translate(cx, 720 - (1 - Math.min(1, k)) * 500); ctx.scale(1.5, 1.5);
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.bezierCurveTo(-20, -60, -80, -90, -80, -150); ctx.arc(0, -150, 80, Math.PI, 0); ctx.bezierCurveTo(80, -90, 20, -60, 0, 0); ctx.fillStyle = C.red; ctx.fill(); outline(ctx, 6);
    ctx.beginPath(); ctx.arc(0, -150, 34, 0, TAU); ctx.fillStyle = C.white; ctx.fill(); outline(ctx, 5); ctx.restore(); }
  label(ctx, 'ASTARA', '1 nömrəli məktəb', pop(t, S.B + 0.15));
}
// C: the prize
function sPrize(ctx, t, IMG) {
  full(ctx, IMG.dollar, t, S.C, { z0: 1.0, z1: 1.16, dur: 3.2, fx: 0.7, fy: 0.5, dim: 0.1 });
  const t2 = C0(3), kc = pop(t, S.C + 0.15); if (kc <= 0) return;
  ctx.save(); ctx.translate(cx, 960); ctx.scale(kc, kc); card(ctx, 960, 400);
  text(ctx, 'GLOBAL TEACHER PRIZE', 0, -95, font(68, 800, D), C.white, 'center');
  if (t < t2) { text(ctx, '2027', 0, 60, font(120, 800, D), C.gold, 'center'); text(ctx, 'mükafat: 1 milyon dollar', 0, 145, font(54, 700, UI), C.chalk, 'center'); }
  else { const h = hit(t, t2, 0.25); ctx.save(); ctx.translate(0, 45); ctx.scale(h, h); rrect(ctx, -330, -90, 660, 180, 34); ctx.fillStyle = C.gold; ctx.fill(); text(ctx, 'FİNALÇI', 0, 46, font(128, 800, D), C.ink, 'center'); ctx.restore(); }
  ctx.restore();
}
// D: world map — 20 000+ applications from 125 countries, Azerbaijan pinned
function sWorld(ctx, t, IMG) {
  const img = IMG.earth; if (!img) return; const z = 1.3 * 1.22 ** clamp((t - S.D) / 2);
  const lon = 48.9, lat = 38.5, px = ((lon + 180) / 360) * img.width, py = ((90 - lat) / 180) * img.height, X = 560, Y = 520 ;
  const ox = Math.min(0, Math.max(W - img.width * z, X - px * z)), oy = Math.min(0, Math.max(H - img.height * z, Y - py * z));
  ctx.drawImage(img, ox, oy, img.width * z, img.height * z);
  const ax = ox + px * z, ay = oy + py * z;
  for (let i = 0; i < 3; i++) { const q = ((t - S.D) * 0.9 + i / 3 + 4) % 1; ctx.beginPath(); ctx.arc(ax, ay, 20 + 260 * q, 0, TAU); ctx.lineWidth = 6; ctx.strokeStyle = `rgba(255,198,41,${0.9 * (1 - q)})`; ctx.stroke(); }
  ctx.beginPath(); ctx.arc(ax, ay, 16, 0, TAU); ctx.fillStyle = C.red; ctx.fill(); outline(ctx, 5, C.white);
  const k = pop(t, S.D + 0.1); if (k <= 0) return; const v = 20000 * E.outCubic(prog(t, S.D + 0.15, S.D + 1.0)), h = hit(t, S.D + 1.0, 0.1);
  ctx.save(); ctx.translate(cx, 960); ctx.scale(k, k); card(ctx, 900, 430, BLUE);
  ctx.save(); ctx.translate(0, 0); ctx.scale(h, h); text(ctx, thou(v) + '+', 0, 5, font(190, 800, D), C.white, 'center'); ctx.restore();
  text(ctx, '125 ÖLKƏDƏN MÜRACİƏT', 0, 130, font(60, 800, D), BLUE, 'center'); ctx.restore();
}
// E: 50 seats, one of them is his
function sFifty(ctx, t, IMG) {
  full(ctx, IMG.cls_city, t, S.E, { z0: 1.0, z1: 1.12, dur: 1.8, dim: 0, filt: 'brightness(1.7)' });
  ctx.save(); ctx.translate(cx, 690); card(ctx, 960, 860);
  const h = hit(t, S.E + 0.1, 0.2); ctx.save(); ctx.translate(0, -230); ctx.scale(h, h); text(ctx, '50 FİNALÇI', 0, 0, font(120, 800, D), C.white, 'center'); ctx.restore();
  for (let i = 0; i < 50; i++) { const c = i % 10, r = (i / 10) | 0, k = pop(t, S.E + 0.05 + i * 0.011); if (k <= 0) continue; const me = i === 27, kk = me && t > S.E + 0.85 ? 1 + 0.45 * Math.min(1, sp(t, S.E + 0.85)) : 1;
    ctx.save(); ctx.translate((c - 4.5) * 86, -115 + r * 98); ctx.scale(k * kk, k * kk); ctx.fillStyle = me && t > S.E + 0.85 ? C.gold : 'rgba(244,238,226,0.55)';
    ctx.beginPath(); ctx.arc(0, -16, 17, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.arc(0, 38, 32, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.restore(); }
  text(ctx, 'biri Astaradandır', 0, 385, font(60, 800, UI), t > S.E + 0.85 ? C.gold : 'rgba(0,0,0,0)', 'center'); ctx.restore();
}
// F: phone, Wi-Fi crossed out
function sPhone(ctx, t, IMG) {
  full(ctx, IMG.phone, t, S.F, { z0: 1.12, z1: 1.28, dur: 1.8, fx: 0.5, fy: 0.62 });
  const k = pop(t, S.F + 0.2); if (k <= 0) return; ctx.save(); ctx.translate(cx, 400); ctx.scale(k, k);
  ctx.beginPath(); ctx.arc(0, 0, 190, 0, TAU); ctx.fillStyle = 'rgba(3,10,16,0.88)'; ctx.fill(); ctx.lineWidth = 8; ctx.strokeStyle = C.chalk; ctx.stroke();
  ctx.lineCap = 'round'; ctx.strokeStyle = C.white; ctx.lineWidth = 24; [55, 100, 145].forEach((r) => { ctx.beginPath(); ctx.arc(0, 75, r, -Math.PI * 0.75, -Math.PI * 0.25); ctx.stroke(); });
  ctx.beginPath(); ctx.arc(0, 75, 20, 0, TAU); ctx.fillStyle = C.white; ctx.fill();
  const q = E.outCubic(prog(t, S.F + 0.65, S.F + 0.85)); if (q > 0) { ctx.lineWidth = 30; ctx.strokeStyle = C.red; ctx.beginPath(); ctx.moveTo(-125, -125); ctx.lineTo(-125 + 250 * q, -125 + 250 * q); ctx.stroke(); }
  ctx.restore();
}
// G: what's inside the app
function sApp(ctx, t, IMG) {
  full(ctx, IMG.cls_warm, t, S.G, { z0: 1.0, z1: 1.12, dur: 2.1, panX: 0.3, dim: 0, filt: 'brightness(1.35)' });
  const k = pop(t, S.G + 0.08); if (k <= 0) return; ctx.save(); ctx.translate(cx, 680); ctx.scale(k, k); card(ctx, 920, 560);
  [[-215, 'OXU MƏTNİ', S.G + 0.2, 0], [215, 'SƏS YAZISI', S.G + 0.7, 1]].forEach(([x, n, t0, i]) => { const p = E.outCubic(prog(t, t0, t0 + 0.5)), h = hit(t, t0 + 0.5, 0.12);
    if (t < t0) return; ctx.save(); ctx.translate(x, 0);
    if (!i) { ctx.fillStyle = C.chalk; rrect(ctx, -55, -220, 110, 130, 12); ctx.fill(); ctx.fillStyle = C.rock; for (let j = 0; j < 4; j++) ctx.fillRect(-36, -196 + j * 26, j === 3 ? 44 : 72, 10); }
    else { for (let j = 0; j < 9; j++) { const hh = 30 + 90 * Math.abs(Math.sin(t * 7 + j * 1.1)) * (0.4 + 0.6 * hash01(j, 2)); ctx.fillStyle = BLUE; rrect(ctx, -76 + j * 17, -155 - hh / 2, 11, hh, 5); ctx.fill(); } }
    ctx.save(); ctx.translate(0, 110); ctx.scale(h, h); text(ctx, String(Math.round(75 * p)), 0, 0, font(200, 800, D), i ? BLUE : C.gold, 'center'); ctx.restore();
    text(ctx, n, 0, 195, font(58, 800, D), C.white, 'center'); ctx.restore(); });
  ctx.restore();
}
// H: microphone — he voiced them himself
function sMic(ctx, t, IMG) {
  full(ctx, IMG.mic, t, S.H, { z0: 1.0, z1: 1.14, dur: 2.1, fx: 0.5, fy: 0.9 });
  const a = clamp((t - S.H - 0.15) / 0.2); ctx.save(); ctx.globalAlpha = a;
  for (let j = 0; j < 27; j++) { const env = Math.sin(((j + 0.5) / 27) * Math.PI), hh = 24 + 250 * env * Math.abs(Math.sin(t * 6.5 + j * 0.9) * Math.sin(t * 3.1 + j * 0.37)); ctx.fillStyle = C.gold; rrect(ctx, cx - 470 + j * 35.5, 1080 - hh / 2, 20, hh, 10); ctx.fill(); }
  ctx.restore();
}
// I, J: the 2015 finalist
function s2015(ctx, t, IMG) { full(ctx, IMG.bal_minare, t, S.I, { z0: 1.0, z1: 1.1, dur: 1.5, fy: 0.25 }); const k = pop(t, S.I + 0.08);
  if (k > 0) { ctx.save(); ctx.translate(cx, 690); ctx.scale(lerp(1.5, 1, Math.min(1, k)), lerp(1.5, 1, Math.min(1, k))); big(ctx, '2015', 0, 0, 330, C.gold, 1, { sw: 0.09 }); ctx.restore(); } }
function sBalaken(ctx, t, IMG) { full(ctx, IMG.bal_city, t, S.J, { z0: 1.0, z1: 1.14, dur: 2.4, fx: 0.75, panX: -0.5 }); label(ctx, 'BALAKƏN', 'Mahammad Garakishiyev · 2015', pop(t, S.J + 0.15)); }
// K: payoff — 50 → 10 → 1, Dubai, February 2027
function sDubai(ctx, t, IMG) {
  full(ctx, IMG.dubai, t, S.K, { z0: 1.0, z1: 1.14, dur: 2.4, fy: 0.4, dim: 0.1 });
  const k = pop(t, S.K + 0.05); if (k <= 0) return; ctx.save(); ctx.translate(cx, 940); ctx.scale(k, k); card(ctx, 960, 540);
  text(ctx, 'DUBAY · FEVRAL 2027', 0, -175, font(70, 800, D), C.gold, 'center');
  [[-320, '50', 130, S.K + 0.15], [-15, '10', 150, S.K + 0.6], [300, '1', 230, S.K + 1.05]].forEach(([x, n, sz, t0], i) => { if (t < t0) return; const h = hit(t, t0, 0.3);
    if (i) { ctx.save(); ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.strokeStyle = C.chalk; const a = x - (i === 1 ? 150 : 160); ctx.beginPath(); ctx.moveTo(a - 34, 20); ctx.lineTo(a + 26, 20); ctx.moveTo(a + 2, -6); ctx.lineTo(a + 28, 20); ctx.lineTo(a + 2, 46); ctx.stroke(); ctx.restore(); }
    ctx.save(); ctx.translate(x, 20 + sz * 0.36); ctx.scale(h, h); text(ctx, n, 0, 0, font(sz, 800, D), i === 2 ? C.gold : C.white, 'center'); ctx.restore(); });
  text(ctx, t >= S.K + 1.05 ? '1 nəfərə 1 milyon dollar' : 'kim seçiləcək?', 0, 215, font(58, 800, UI), C.chalk, 'center'); ctx.restore();
}
// L: end card
function sEnd(ctx, t, IMG) {
  const t0 = S.L;
  full(ctx, IMG.cls_dark, t, t0, { z0: 1.0, z1: 1.16, dur: 5.5, fx: 0.4, panX: 0.3, dim: 0.48 });
  big(ctx, '@bilirdinizmi_az', cx, 610, 80, C.chalk, 1, { sw: 0.1 });
  const kQ = pop(t, t0 + 0.1);
  if (kQ > 0) { ctx.save(); ctx.translate(cx, 470); ctx.scale(kQ, kQ); big(ctx, 'Sevimli müəllimin kimdir?', 0, 0, 72, C.gold, 1, { sw: 0.1 }); ctx.restore(); }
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
    text(ctx, 'Ən sevdiyin', 45, -10, font(60, 800, UI), C.ink, 'center'); text(ctx, 'müəlliminə göndər', 45, 56, font(60, 800, UI), C.ink, 'center'); ctx.restore(); }
}

M.film({
  fonts: [font(40, 800, D), font(40, 800, UI), font(40, 700, UI)],
  images: {"astara": "assets/astara.jpg", "bal_city": "assets/bal_city.jpg", "bal_minare": "assets/bal_minare.jpg", "cls_city": "assets/cls_city.jpg", "cls_dark": "assets/cls_dark.jpg", "cls_warm": "assets/cls_warm.jpg", "dollar": "assets/dollar.jpg", "dubai": "assets/dubai.jpg", "earth": "assets/earth.jpg", "mic": "assets/mic.jpg", "phone": "assets/phone.jpg", "teacher": "assets/teacher.jpg"},
  hits: HITS,
  draw(ctx, u, t, IMG) {
    const seq = [[0, sHook], [S.B, sAstara], [S.C, sPrize], [S.D, sWorld], [S.E, sFifty], [S.F, sPhone], [S.G, sApp], [S.H, sMic], [S.I, s2015], [S.J, sBalaken], [S.K, sDubai], [S.L, sEnd]];
    let j = 1; while (j < seq.length && t >= seq[j][0] + 0.2) j++;
    if (j >= seq.length) sEnd(ctx, t, IMG);
    else whip(ctx, t, seq[j][0], () => seq[j - 1][1](ctx, t, IMG), () => seq[j][1](ctx, t, IMG), 0.3);
    subtitles(ctx, t);
  },
  post(ctx, u, t) { for (let i = 0; i < 120; i++) { ctx.fillStyle = `rgba(240,230,210,${0.012 + 0.02 * hash01(i, 9)})`;
    ctx.fillRect(hash01(i, Math.floor(t * 30)) * W, hash01(i + 5, Math.floor(t * 30) + 1) * H, 2, 2); } },
});
