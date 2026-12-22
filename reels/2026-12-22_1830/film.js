// «Son 7 mövsümdə 7/7 — «Sabah» yenə qış çempionu» — @bilirdinizmi_az 18:30 animated reel, Tue 22 Dec 2026 (trend), voice = Arif (ElevenLabs, atempo 0.92, 0.3 s sentence pauses).
// İmişli 0:5 Sabah (Yevlax, 21 Dec 2026); Sabah 37 = Neftçi 37, top on tiebreak; winter leader = champion in the last 7 seasons; 2025/26 winter leader Sabah → first title. Photos: Wikimedia Commons (credits in day JSON).
import * as M from './lib/motion.js';
const { W, H, FORMAT, E, prog, lerp, spring, SPRING, font, text, rrect, shake, hash01, clamp, TAU } = M;

const TIMING = {"dur": 25.4, "chunks": [{"t0": 0.0, "text": "Son yeddi mövsümdə|yeddidə yeddi:", "keys": ["yeddi", "yeddidə"], "w": 0, "t1": 2.351}, {"t0": 2.351, "text": "qışda birinci olan komanda|çempion olub!", "keys": ["birinci", "çempion"], "w": 5, "t1": 5.759}, {"t0": 5.759, "text": "İndi zirvədə «Sabah» var.", "keys": ["«Sabah»", "zirvədə"], "w": 11, "t1": 8.299}, {"t0": 8.299, "text": "Dünən «İmişli»ni|beş-sıfır məğlub etdi.", "keys": ["beş-sıfır"], "w": 15, "t1": 11.164}, {"t0": 11.164, "text": "Amma «Neftçi»nin də|xalı eynidir:", "keys": ["«Neftçi»nin", "eynidir"], "w": 20, "t1": 13.077}, {"t0": 13.077, "text": "otuz yeddi.", "keys": ["otuz", "yeddi"], "w": 25, "t1": 14.507}, {"t0": 14.507, "text": "Ötən mövsüm də «Sabah»", "keys": ["«Sabah»"], "w": 27, "t1": 15.724}, {"t0": 15.724, "text": "qışda birinci idi,", "keys": ["birinci"], "w": 31, "t1": 17.029}, {"t0": 17.029, "text": "yazda isə ilk dəfə|çempion oldu.", "keys": ["ilk", "dəfə", "çempion"], "w": 34, "t1": 20.068}, {"t0": 20.068, "text": "Bəyən və izlə —", "keys": ["Bəyən", "izlə"], "w": 40, "t1": 21.488}, {"t0": 21.488, "text": "hər gün bilmədiyin bir fakt!", "keys": ["fakt"], "w": 44, "t1": 25.4}], "words": [{"text": "Son", "start": 0.15, "end": 0.44}, {"text": "yeddi", "start": 0.498, "end": 0.802}, {"text": "mövsümdə", "start": 0.846, "end": 1.367}, {"text": "yeddidə", "start": 1.367, "end": 1.628}, {"text": "yeddi:", "start": 1.715, "end": 2.063}, {"text": "qışda", "start": 2.411, "end": 3.02}, {"text": "birinci", "start": 3.107, "end": 3.541}, {"text": "olan", "start": 3.607, "end": 3.889}, {"text": "komanda", "start": 3.911, "end": 4.237}, {"text": "çempion", "start": 4.302, "end": 4.889}, {"text": "olub!", "start": 4.933, "end": 5.237}, {"text": "İndi", "start": 5.819, "end": 6.103}, {"text": "zirvədə", "start": 6.146, "end": 7.016}, {"text": "«Sabah»", "start": 7.103, "end": 7.45}, {"text": "var.", "start": 7.581, "end": 8.059}, {"text": "Dünən", "start": 8.359, "end": 8.663}, {"text": "«İmişli»ni", "start": 8.692, "end": 9.272}, {"text": "beş-sıfır", "start": 9.315, "end": 9.793}, {"text": "məğlub", "start": 9.837, "end": 10.141}, {"text": "etdi.", "start": 10.228, "end": 10.924}, {"text": "Amma", "start": 11.224, "end": 11.398}, {"text": "«Neftçi»nin", "start": 11.455, "end": 11.919}, {"text": "də", "start": 11.949, "end": 12.006}, {"text": "xalı", "start": 12.093, "end": 12.354}, {"text": "eynidir:", "start": 12.441, "end": 13.05}, {"text": "otuz", "start": 13.137, "end": 13.311}, {"text": "yeddi.", "start": 13.398, "end": 14.523}, {"text": "Ötən", "start": 14.567, "end": 14.828}, {"text": "mövsüm", "start": 14.871, "end": 15.219}, {"text": "də", "start": 15.262, "end": 15.393}, {"text": "«Sabah»", "start": 15.45, "end": 15.741}, {"text": "qışda", "start": 15.784, "end": 16.089}, {"text": "birinci", "start": 16.175, "end": 16.523}, {"text": "idi,", "start": 16.654, "end": 17.045}, {"text": "yazda", "start": 17.089, "end": 17.48}, {"text": "isə", "start": 17.567, "end": 17.915}, {"text": "ilk", "start": 18.002, "end": 18.089}, {"text": "dəfə", "start": 18.175, "end": 18.436}, {"text": "çempion", "start": 18.48, "end": 18.871}, {"text": "oldu.", "start": 18.958, "end": 20.099}, {"text": "Bəyən", "start": 20.128, "end": 20.533}, {"text": "və", "start": 20.62, "end": 20.707}, {"text": "izlə", "start": 20.794, "end": 21.142}, {"text": "—", "start": 21.49, "end": 21.519}, {"text": "hər", "start": 21.548, "end": 21.664}, {"text": "gün", "start": 21.751, "end": 22.012}, {"text": "bilmədiyin", "start": 22.099, "end": 22.62}, {"text": "bir", "start": 22.707, "end": 22.794}, {"text": "fakt!", "start": 22.881, "end": 23.49}]};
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
const WD = TIMING.words; const wt = (i) => WD[i].start;
const WH = (t, from, to) => [B(t), 'whip', 'whoosh', { len: 0.3, from, to }];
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
  if (sub) { ctx.font = font(Math.max(50, size * 0.4), 700, UI); w = Math.max(w, ctx.measureText(sub).width + size * 0.8); }
  const sz2 = Math.max(50, size * 0.4), h = size * 1.5 + (sub ? sz2 * 1.5 : 0), y0 = -h / 2;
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
function full(ctx, img, t, t0, { crop = null, z0 = 1.0, z1 = 1.12, dur = 3, fx = 0.5, fy = 0.5, panX = 0, dim = 0, grad = 1, small = false, cy = 680, bright = 0.45, filt = '', fw = 1 } = {}) {
  if (!img) { ctx.fillStyle = C.deep; ctx.fillRect(0, 0, W, H); return; }
  const p = clamp((t - t0) / dur), z = z0 * (z1 / z0) ** p, punch = 1 + 0.05 * Math.exp(-Math.max(0, t - t0) * 9);
  const [sx, sy, sw, sh] = crop || [0, 0, img.width, img.height];
  if (small) {
    const sc0 = Math.max(W / sw, H / sh) * 1.1; ctx.save(); ctx.filter = `blur(28px) brightness(${bright})`;
    ctx.drawImage(img, sx, sy, sw, sh, (W - sw * sc0) / 2, (H - sh * sc0) / 2, sw * sc0, sh * sc0); ctx.restore();
    const sc = (W * fw / sw) * z * punch, dw = sw * sc, dh = sh * sc;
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
const S = { A: 0, B: C0(1), C: C0(2), D: C0(3), E: C0(4), F: C0(6), G: C0(8), P: wt(39) + 0.35, L: C0(10) };
const hit = (t, t0, a = 0.18) => (t < t0 ? 1 : 1 + a * Math.exp(-(t - t0) * 8));
const RED = '#E0262F';
const SEASONS = [['2019/20', 'QARABAĞ'], ['2020/21', 'NEFTÇİ'], ['2021/22', 'QARABAĞ'], ['2022/23', 'QARABAĞ'], ['2023/24', 'QARABAĞ'], ['2024/25', 'QARABAĞ'], ['2025/26', 'SABAH']];
const chkT = (i) => lerp(S.B + 0.35, wt(10) + 0.1, i / 6);
const HITS = [
  [B(0.02), 'hook', 'thud'], [B(wt(3) + 0.02), '7/7', 'thud'],
  WH(S.B, 600, 1800), ...SEASONS.map((q, i) => [B(chkT(i)), 'check ' + q[0], i === 6 ? 'thud' : 'tick']),
  WH(S.C, 1800, 600), [B(wt(13) + 0.02), 'SABAH 1', 'thud'],
  WH(S.D, 600, 1800), [B(S.D + 0.15), 'board', 'click'], ...[0, 1, 2, 3, 4].map((i) => [B(lerp(wt(17) - 0.05, wt(19), i / 4)), 'goal ' + (i + 1), i === 4 ? 'thud' : 'tick']),
  WH(S.E, 1800, 600), [B(S.E + 0.1), 'table', 'click'], [B(wt(24) + 0.05), '=', 'thud'], [B(wt(26) + 0.05), '37', 'thud'],
  WH(S.F, 600, 1800), [B(S.F + 0.15), '2025/26', 'click'],
  WH(S.G, 1800, 600), [B(wt(36) - 0.02), 'first title', 'thud'],
  WH(S.P, 600, 1800), [B(S.P + 0.12), '8/8?', 'thud'],
  WH(S.L, 1800, 600), [B(S.L + 0.05), 'BƏYƏN', 'click'], [B(S.L + 0.6), 'İZLƏ', 'click'], [B(S.L + 1.3), 'send line', 'tick'],
];
function check(ctx, x, y, r, k) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.fillStyle = '#2FB36B'; ctx.fill(); outline(ctx, 5);
  ctx.beginPath(); ctx.moveTo(-r * 0.45, r * 0.02); ctx.lineTo(-r * 0.1, r * 0.38); ctx.lineTo(r * 0.5, -r * 0.36); ctx.lineWidth = r * 0.24; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.strokeStyle = C.white; ctx.stroke(); ctx.restore(); }
// A: hook on frame 0 — SON 7 MÖVSÜMDƏ / 7/7 / qışda 1-ci = çempion / İNDİ: «SABAH»
function sHook(ctx, t, IMG) {
  full(ctx, IMG.tifo, t, -0.3, { z0: 1.02, z1: 1.14, dur: 3, fx: 0.5, fy: 0.35, dim: 0.5 });
  big(ctx, 'SON 7 MÖVSÜMDƏ', cx, 330, 104, C.white, hit(t, 0.02, 0.05), { sw: 0.12 });
  big(ctx, '7/7', cx, 660, 330, C.gold, hit(t, wt(3) + 0.02, 0.14), { sw: 0.06 });
  big(ctx, 'qışda 1-ci olan → çempion', cx, 800, 70, C.white, 1, { fam: UI, wt: 700, sw: 0.14 });
  stamp(ctx, 'İNDİ: «SABAH»', cx, 1030, 96, 1, { bg: C.gold, rot: -0.03 });
}
// B: seven seasons, each ticks green
function sSeasons(ctx, t, IMG) {
  full(ctx, IMG.night, t, S.B, { z0: 1.05, z1: 1.15, dur: 3.5, fx: 0.5, fy: 0.5, filt: 'blur(6px) brightness(0.45)' });
  let n = 0; SEASONS.forEach((q, i) => { if (t >= chkT(i)) n = i + 1; });
  big(ctx, `${n}/7`, cx, 255, 120, C.gold, hit(t, chkT(Math.max(0, n - 1)), 0.08), { sw: 0.08 });
  SEASONS.forEach(([yr, club], i) => {
    const k = Math.min(1, pop(t, S.B + 0.04 * i)); if (k <= 0) return; const y = 350 + i * 118, last = i === 6;
    ctx.save(); ctx.translate((1 - k) * -260, 0); ctx.globalAlpha = k;
    rrect(ctx, 80, y, W - 160, 100, 24); ctx.fillStyle = last ? 'rgba(255,198,41,0.92)' : 'rgba(3,10,16,0.8)'; ctx.fill();
    text(ctx, yr, 115, y + 72, font(68, 800, D), last ? C.ink : C.gold, 'left');
    text(ctx, club, 430, y + 72, font(68, 800, D), last ? C.ink : C.white, 'left');
    check(ctx, W - 150, y + 50, 36, pop(t, chkT(i))); ctx.restore();
  });
}
// C: now Sabah top
function sTop(ctx, t, IMG) {
  full(ctx, IMG.team, t, S.C, { z0: 1.0, z1: 1.12, dur: 2.6, fx: 0.6, fy: 0.62, dim: 0.08 });
  label(ctx, '«SABAH»', 'Premyer Liqa · 1-ci yer', pop(t, wt(13) - 0.1));
}
// D: İmişli 0:5 Sabah
function sScore(ctx, t, IMG) {
  full(ctx, IMG.fans, t, S.D, { z0: 1.08, z1: 1.2, dur: 2.9, fx: 0.5, fy: 0.3, dim: 0.45 });
  const k = Math.min(1, pop(t, S.D + 0.1)); if (k <= 0) return;
  let g = 0; for (let i = 0; i < 5; i++) if (t >= lerp(wt(17) - 0.05, wt(19), i / 4)) g = i + 1;
  ctx.save(); ctx.translate(cx, 760); ctx.scale(k, k);
  rrect(ctx, -460, -230, 920, 400, 40); ctx.fillStyle = 'rgba(3,10,16,0.88)'; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = C.gold; ctx.stroke();
  text(ctx, 'İMİŞLİ', -250, -120, font(62, 800, D), C.white, 'center'); text(ctx, 'SABAH', 250, -120, font(62, 800, D), C.gold, 'center');
  big(ctx, '0', -250, 90, 220, C.white, 1, { stroke: null });
  big(ctx, ':', 0, 70, 180, C.white, 1, { stroke: null });
  big(ctx, String(g), 250, 90, 220, C.gold, hit(t, lerp(wt(17) - 0.05, wt(19), Math.max(0, g - 1) / 4), 0.12), { stroke: null });
  ctx.restore();
  big(ctx, 'Yevlax · 21 dekabr', cx, 1080, 66, C.white, k, { fam: UI, wt: 700, sw: 0.14 });
}
// E: table — Sabah 37 = Neftçi 37
function sTable(ctx, t, IMG) {
  full(ctx, IMG.stands, t, S.E, { z0: 1.05, z1: 1.16, dur: 3.4, fx: 0.5, fy: 0.5, filt: 'blur(8px) brightness(0.5)' });
  const p = E.outCubic(prog(t, S.E + 0.2, wt(26) + 0.1)), v = Math.round(37 * p);
  const row = (y, pos, club, t0, gold) => { const q = Math.min(1, pop(t, t0)); if (q <= 0) return; ctx.save(); ctx.translate((1 - q) * -300, 0); ctx.globalAlpha = q;
    rrect(ctx, 80, y - 110, W - 160, 220, 40); ctx.fillStyle = gold ? 'rgba(255,198,41,0.94)' : 'rgba(3,10,16,0.85)'; ctx.fill(); outline(ctx, 5);
    text(ctx, pos, 150, y + 34, font(96, 800, D), gold ? C.ink : C.gold, 'left'); text(ctx, club, 260, y + 30, font(84, 800, D), gold ? C.ink : C.white, 'left');
    text(ctx, String(v), W - 140, y + 40, font(130, 800, D), gold ? C.ink : C.white, 'right'); ctx.restore(); };
  big(ctx, 'XAL', W - 215, 360, 60, C.white, Math.min(1, pop(t, S.E + 0.1)), { fam: UI, wt: 700, sw: 0.14 });
  row(560, '1', '«SABAH»', S.E + 0.05, true); row(850, '2', '«NEFTÇİ»', S.E + 0.25, false);
  const kq = pop(t, wt(24)); if (kq > 0) { ctx.save(); ctx.translate(W - 215, 705); ctx.scale(kq, kq); ctx.beginPath(); ctx.arc(0, 0, 70, 0, TAU); ctx.fillStyle = RED; ctx.fill(); outline(ctx, 6);
    big(ctx, '=', 0, 36, 120, C.white, 1, { stroke: null }); ctx.restore(); }
  big(ctx, 'xallar bərabərdir', cx, 1080, 66, C.white, Math.min(1, pop(t, wt(24) + 0.2)), { fam: UI, wt: 700, sw: 0.14 });
}
// F: last season — winter leader
function sLast(ctx, t, IMG) {
  full(ctx, IMG.tifo2, t, S.F, { z0: 1.0, z1: 1.14, dur: 2.6, fx: 0.55, fy: 0.3, dim: 0.3 });
  big(ctx, '2025/26', cx, 700, 210, C.gold, Math.min(1, pop(t, S.F + 0.1)), { sw: 0.07 });
  big(ctx, 'qış: 1-ci yer', cx, 850, 88, C.white, Math.min(1, pop(t, wt(32) - 0.1)), { fam: UI, wt: 700, sw: 0.14 });
}
// G: spring — first-ever title
function sTitle(ctx, t, IMG) {
  full(ctx, IMG.fire, t, S.G, { z0: 1.0, z1: 1.12, dur: 2.6, fx: 0.5, fy: 0.3, dim: 0.1 });
  stamp(ctx, 'İLK ÇEMPİONLUQ', cx, 760, 104, Math.min(1.06, pop(t, wt(36) - 0.05)), { bg: C.gold, rot: -0.04, sub: '«Sabah» · 2025/26' });
}
// P: payoff — 8/8?
function sNext(ctx, t, IMG) {
  full(ctx, IMG.stadium, t, S.P, { z0: 1.02, z1: 1.14, dur: 2.4, fx: 0.5, fy: 0.5, dim: 0.42 });
  big(ctx, '8/8?', cx, 760, 330, C.gold, Math.min(1, pop(t, S.P + 0.1)) * hit(t, S.P + 0.12, 0.08), { sw: 0.06 });
  big(ctx, 'cavab yazda bilinəcək', cx, 920, 76, C.white, Math.min(1, pop(t, S.P + 0.4)), { fam: UI, wt: 700, sw: 0.14 });
}

// L: end card
function sEnd(ctx, t, IMG) {
  const t0 = S.L;
  full(ctx, IMG.baku, t, t0, { z0: 1.0, z1: 1.2, dur: 4.4, fx: 0.5, fy: 0.45, dim: 0.42 });
  big(ctx, '@bilirdinizmi_az', cx, 560, 96, C.white, 1, { sw: 0.1 });
  const kB = pop(t, t0 - 0.05), kI = pop(t, t0 + 0.55);
  const pulse = (x) => 1 + 0.03 * Math.sin((t - x) * 4) * (t > x + 0.6);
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
    text(ctx, '«Neftçi» azarkeşi', 45, -10, font(56, 800, UI), C.ink, 'center'); text(ctx, 'dostuna göndər', 45, 56, font(56, 800, UI), C.ink, 'center'); ctx.restore(); }
}



M.film({
  fonts: [font(40, 800, D), font(40, 800, UI), font(40, 700, UI)],
  images: {"baku": "assets/baku.jpg", "fans": "assets/fans.jpg", "fire": "assets/fire.jpg", "night": "assets/night.jpg", "stadium": "assets/stadium.jpg", "stands": "assets/stands.jpg", "team": "assets/team.jpg", "tifo": "assets/tifo.jpg", "tifo2": "assets/tifo2.jpg"},
  hits: HITS,
  draw(ctx, u, t, IMG) {
    const seq = [[0, sHook], [S.B, sSeasons], [S.C, sTop], [S.D, sScore], [S.E, sTable], [S.F, sLast], [S.G, sTitle], [S.P, sNext], [S.L, sEnd]];
    let j = 1; while (j < seq.length && t >= seq[j][0] + 0.2) j++;
    if (j >= seq.length) sEnd(ctx, t, IMG);
    else whip(ctx, t, seq[j][0], () => seq[j - 1][1](ctx, t, IMG), () => seq[j][1](ctx, t, IMG), 0.3);
    subtitles(ctx, t);
  },
  post(ctx, u, t) { for (let i = 0; i < 120; i++) { ctx.fillStyle = `rgba(240,230,210,${0.012 + 0.02 * hash01(i, 9)})`;
    ctx.fillRect(hash01(i, Math.floor(t * 30)) * W, hash01(i + 5, Math.floor(t * 30) + 1) * H, 2, 2); } },
});
