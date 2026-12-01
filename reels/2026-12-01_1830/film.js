// "Beş işçidən yeddi yüz əlli milyona!" — @bilirdinizmi_az 18:30 animated reel, Tue 1 Dec 2026 (trend), Arif voice, no music.
// Maria Sharapova at INMerge 2026 in Baku: invested in Supergoop (sunscreen) when it had 5 employees (2014); in her words it was sold
// for more than $750M (Blackstone Growth majority stake, Dec 2021). Sources: apa.az (AZ+EN), idman.biz, trend.az, Blackstone, PR Newswire.
// FULL-SCREEN photos (Gartal 30 Nov), ONE fixed subtitle bar (y 1252-1442), max ONE other text element at a time.
import * as M from './lib/motion.js';
const { W, H, FORMAT, E, prog, lerp, spring, SPRING, font, text, rrect, shake, hash01, clamp, TAU } = M;

const TIMING = {"dur": 27.25, "chunks": [{"t0": 0.0, "text": "Beş işçidən yeddi yüz əlli milyona!", "keys": ["Beş", "milyona!"], "t1": 3.283}, {"t0": 3.283, "text": "Tennis ulduzu Mariya Şarapova", "keys": ["Şarapova"], "t1": 5.283}, {"t0": 5.283, "text": "bunu Bakıda danışdı.", "keys": ["Bakıda"], "t1": 7.323}, {"t0": 7.323, "text": "Kortda həmişə eyni", "keys": ["eyni"], "t1": 8.627}, {"t0": 8.627, "text": "günəş kremindən istifadə edirdi.", "keys": ["günəş"], "t1": 11.057}, {"t0": 11.057, "text": "Həmin kremin şirkətinə pul qoyanda,", "keys": ["pul"], "t1": 13.275}, {"t0": 13.275, "text": "orada cəmi beş nəfər işləyirdi.", "keys": ["beş"], "t1": 16.01}, {"t0": 16.01, "text": "Onun sözlərinə görə,", "keys": ["sözlərinə"], "t1": 17.401}, {"t0": 17.401, "text": "şirkət yeddi yüz əlli milyon", "keys": ["milyon"], "t1": 19.401}, {"t0": 19.401, "text": "dollardan çox qiymətə satıldı.", "keys": ["satıldı."], "t1": 22.092}, {"t0": 22.092, "text": "Bəyən və izlə —", "keys": ["Bəyən", "izlə"], "t1": 23.758}, {"t0": 23.758, "text": "hər gün bilmədiyin bir fakt!", "keys": ["fakt!"], "t1": 27.25}], "words": [["Beş", 0.0], ["işçidən", 0.435], ["yeddi", 1.13], ["yüz", 1.478], ["əlli", 1.739], ["milyona!", 2.0], ["Tennis", 3.343], ["ulduzu", 3.735], ["Mariya", 4.257], ["Şarapova", 4.561], ["bunu", 5.343], ["Bakıda", 5.648], ["danışdı.", 6.126], ["Kortda", 7.383], ["həmişə", 7.875], ["eyni", 8.426], ["günəş", 8.687], ["kremindən", 9.035], ["istifadə", 9.47], ["edirdi.", 10.021], ["Həmin", 11.117], ["kremin", 11.422], ["şirkətinə", 11.77], ["pul", 12.335], ["qoyanda,", 12.552], ["orada", 13.335], ["cəmi", 13.726], ["beş", 14.161], ["nəfər", 14.378], ["işləyirdi.", 14.726], ["Onun", 16.07], ["sözlərinə", 16.287], ["görə,", 16.91], ["şirkət", 17.461], ["yeddi", 18.07], ["yüz", 18.417], ["əlli", 18.765], ["milyon", 19.026], ["dollardan", 19.461], ["çox", 20.07], ["qiymətə", 20.243], ["satıldı.", 20.765], ["Bəyən", 22.152], ["və", 22.804], ["izlə", 22.978], ["hər", 23.818], ["gün", 24.109], ["bilmədiyin", 24.543], ["bir", 25.109], ["fakt!", 25.239]]};
const CROPS = {"ws1": {"fx": 0.5, "fy": 0.22}, "ws2": {"fx": 0.5, "fy": 0.5}, "ws3": {"fx": 0.5, "fy": 0.5}, "wim04": {"fx": 0.5, "fy": 0.5}, "ibi14": {"fx": 0.45, "fy": 0.5}, "baku": {"fx": 0.5, "fy": 0.5}, "rg13": {"fx": 0.5, "fy": 1.0}, "sunscreen": {"fx": 0.5, "fy": 0.5}, "us06": {"fx": 0.55, "fy": 0.6}, "rg14": {"fx": 0.6, "fy": 0.5}, "ao13": {"fx": 0.45, "fy": 0.75}, "tat15": {"fx": 0.5, "fy": 0.3}, "wim19": {"fx": 0.3, "fy": 0.3}, "ao16": {"fx": 0.62, "fy": 0.15}, "rg14b": {"fx": 0.45, "fy": 0.5}};
const C = {
  night: '#04121C', deep: '#0B2436', chalk: '#F4EEE2', white: '#FFFFFF', ink: '#061018', gold: '#FFC629', red: '#FF4D3D',
  sea: '#2FB8D6', paper: '#F3EBDA', rock: '#3A4A55', grid: 'rgba(160,220,240,0.16)',
};
const D = 'Display', UI = 'UI';
const s = FORMAT.safe, cx = s.x + s.w / 2;
const TOP = s.y;
const sp = (t, t0, cfg = SPRING.snappy) => (t < t0 ? 0 : spring(t - t0, cfg));
const pop = (t, t0) => Math.min(1.08, sp(t, t0, SPRING.bouncy));
const out = (t, t1, d = 0.14) => 1 - E.inCubic(clamp((t - t1) / d));
const TW = (i) => TIMING.words[i][1];
const CH = TIMING.chunks;
const S = { A: 0, B: CH[1].t0, C: CH[3].t0, D: CH[5].t0, E: CH[7].t0, F: CH[10].t0 };
const B = (t) => t / 0.5;
const WH = (t, from, to) => [B(t), 'whip', 'whoosh', { len: 0.3, from, to }];
const NB = ' ';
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
  if (sub) { ctx.font = font(Math.max(36, size * 0.36), 700, UI); w = Math.max(w, ctx.measureText(sub).width + size * 0.8); }
  const sz2 = Math.max(36, size * 0.36), h = size * 1.5 + (sub ? sz2 * 1.5 : 0), y0 = -h / 2;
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

// FULL-BLEED photo (Gartal 30 Nov): fills 1080x1920, log Ken-Burns zoom 1.00→1.12, punch-in on its cut, gradients for the bar/top text.
function full(ctx, img, t, t0, { crop = null, z0 = 1.0, z1 = 1.12, dur = 3, fx = 0.5, fy = 0.5, panX = 0, dim = 0, grad = 1 } = {}) {
  if (!img) { ctx.fillStyle = C.deep; ctx.fillRect(0, 0, W, H); return; }
  const p = clamp((t - t0) / dur), z = z0 * (z1 / z0) ** p, punch = 1 + 0.05 * Math.exp(-Math.max(0, t - t0) * 9);
  const [sx, sy, sw, sh] = crop || [0, 0, img.width, img.height];
  const sc = Math.max(W / sw, H / sh) * z * punch, dw = sw * sc, dh = sh * sc;
  const ox = (W - dw) * clamp(fx + panX * (p - 0.5)), oy = (H - dh) * fy;
  ctx.drawImage(img, sx, sy, sw, sh, ox, oy, dw, dh);
  if (dim > 0) { ctx.fillStyle = `rgba(2,10,16,${dim})`; ctx.fillRect(0, 0, W, H); }
  if (grad > 0) { const g = ctx.createLinearGradient(0, 1000, 0, H); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, `rgba(0,0,0,${0.75 * grad})`); ctx.fillStyle = g; ctx.fillRect(0, 1000, W, H - 1000);
    const g2 = ctx.createLinearGradient(0, 0, 0, 380); g2.addColorStop(0, `rgba(0,0,0,${0.4 * grad})`); g2.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g2; ctx.fillRect(0, 0, W, 380); }
}
// clean lower label on the photo (no box frame): name + small sub, above the subtitle bar
function label(ctx, name, sub, k, y = 1105) {
  if (k <= 0) return; const q = Math.min(1, k);
  ctx.save(); ctx.globalAlpha = q; ctx.translate(cx + (1 - q) * -120, y);
  ctx.font = font(96, 800, D); const w = Math.max(ctx.measureText(name).width, sub ? (ctx.font = font(46, 700, UI), ctx.measureText(sub).width) : 0) + 90;
  rrect(ctx, -w / 2, -118, w, sub ? 196 : 140, 26); ctx.fillStyle = 'rgba(3,10,16,0.72)'; ctx.fill();
  ctx.fillStyle = C.gold; ctx.fillRect(-w / 2 + 30, -118, (w - 60) * q, 8);
  big(ctx, name, 0, -20, 96, C.white, 1, { sw: 0.08 });
  if (sub) big(ctx, sub, 0, 46, 46, C.gold, 1, { fam: UI, wt: 700, sw: 0.12 });
  ctx.restore();
}

// ---------------------------------------------------------------- SUBTITLE BAR (fixed, lower third, phrases)
function subtitles(ctx, t) {
  const y0 = BAR0, y1 = BAR1;
  ctx.save(); rrect(ctx, 36, y0, W - 72, y1 - y0, 26); ctx.fillStyle = 'rgba(3,10,16,0.86)'; ctx.fill();
  ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(255,198,41,0.55)'; ctx.stroke(); ctx.restore();
  const ch = CH.find((c) => t >= c.t0 && t < c.t1); if (!ch) return;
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
  lines.forEach((ln, li) => {
    const tw = ln.reduce((q, w) => q + ctx.measureText(w).width, 0) + sw * (ln.length - 1); let x = W / 2 - tw / 2;
    ln.forEach((w) => { ctx.lineWidth = size * 0.14; ctx.strokeStyle = C.ink; ctx.strokeText(w, x, yc + li * lh);
      ctx.fillStyle = ch.keys.includes(w) ? C.gold : C.white; ctx.fillText(w, x, yc + li * lh); x += ctx.measureText(w).width + sw; });
  });
  ctx.restore();
}


// ---------------------------------------------------------------- photo params (fx/fy = where the 9:16 window sits)
const P = (k, o = {}) => ({ ...(CROPS[k] || {}), ...o });
const CUT = (t, l) => [B(t - 0.02), l, 'click'];
const T = {
  wim04: TW(6) - 0.05, ibi14: TW(8) - 0.05, baku: TW(10) - 0.05,
  rg13: S.C, sun: TW(16) - 0.05, us06: TW(18) - 0.05,
  rg14: S.D, five: TW(25) - 0.05,
  tat15: S.E, ws2: TW(33) - 0.05, ws3: TW(38) - 0.05,
};
const HITS = [
  [B(0.02), 'hook', 'thud'], [B(TW(5) + 0.05), 'milyona', 'impact'],
  WH(S.B, 600, 2200), CUT(T.ibi14, 'ibi14'), [B(T.ibi14 + 0.15), 'name', 'whoosh', { len: 0.3, from: 1600, to: 500 }],
  CUT(T.baku, 'baku'), [B(T.baku + 0.15), 'BAKI', 'thud'],
  WH(S.C, 2200, 600), CUT(T.sun, 'sun'), [B(T.sun + 0.12), 'krem', 'thud'], CUT(T.us06, 'us06'),
  WH(S.D, 600, 2200), [B(S.D + 0.15), '2014', 'impact'],
  CUT(T.five, 'five'), ...[0, 1, 2, 3, 4].map((i) => [B(TW(25 + i) + 0.02), 'p' + (i + 1), 'tick']), [B(TW(29) + 0.25), '5 nəfər', 'thud'],
  WH(S.E, 2200, 600), CUT(T.ws2, 'ws2'), [B(T.ws2 + 0.1), 'counter', 'tick', { n: 16, len: 2.2 }], [B(TW(37) + 0.05), '750', 'impact'],
  CUT(T.ws3, 'ws3'), [B(T.ws3 + 0.15), 'SATILDI', 'thud'],
  WH(S.F, 600, 2200), [B(TW(42)), 'BƏYƏN', 'click'], [B(TW(44)), 'İZLƏ', 'thud'], [B(TW(46)), 'send line', 'tick'],
];

// ---------------------------------------------------------------- A: hook — 5 employees → $750M, Maria Sharapova (named on frame 0)
function sHook(ctx, t, IMG) {
  full(ctx, IMG.ws1, t, -0.2, P('ws1', { z0: 1.0, z1: 1.32, dur: 3.5 }));
  const kH = t < 0.22 ? lerp(1.03, 1, E.outBack(prog(t, 0, 0.22))) : 1;
  ctx.save(); shake(ctx, B(t), B(TW(5) + 0.05), 12, 3, 0.2); ctx.translate(cx, 960); ctx.scale(kH, kH);
  rrect(ctx, -440, -250, 880, 470, 36); ctx.fillStyle = C.gold; ctx.fill(); outline(ctx, 8);
  text(ctx, `5${NB}İŞÇİ`, 0, -100, font(120, 800, D), C.ink, 'center');
  const sc = 1 + 0.12 * Math.exp(-Math.max(0, t - TW(5)) * 7) * (t > TW(5));
  ctx.save(); ctx.translate(0, 50); ctx.scale(sc, sc); text(ctx, `→ 750${NB}MLN${NB}$`, 0, 0, font(116, 800, D), C.red, 'center'); ctx.restore();
  text(ctx, 'MARİYA ŞARAPOVA', 0, 160, font(58, 800, D), C.ink, 'center');
  ctx.restore();
}

// ---------------------------------------------------------------- B: tennis star Maria Sharapova told this in Baku
function sWho(ctx, t, IMG) {
  if (t < T.ibi14) { full(ctx, IMG.wim04, t, S.B, P('wim04', { z0: 1.0, z1: 1.12, dur: 2 }));
    label(ctx, '2004', '17 yaşında Uimbldon çempionu', pop(t, S.B + 0.15)); }
  else if (t < T.baku) { full(ctx, IMG.ibi14, t, T.ibi14, P('ibi14', { z0: 1.0, z1: 1.12, dur: 2 }));
    label(ctx, 'MARİYA ŞARAPOVA', 'tennis ulduzu', pop(t, T.ibi14 + 0.1)); }
  else { full(ctx, IMG.baku, t, T.baku, P('baku', { z0: 1.0, z1: 1.14, dur: 2.4 }));
    stamp(ctx, 'BAKI · INMerge', cx, 560, 92, pop(t, T.baku + 0.1), { rot: -0.04, sub: '30 noyabr – 1 dekabr 2026' }); }
}

// ---------------------------------------------------------------- C: on court she always used the same sunscreen
function sunIcon(ctx, x, y, r, t, k) {
  if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.rotate(t * 0.8);
  ctx.strokeStyle = C.gold; ctx.lineWidth = 12; ctx.lineCap = 'round';
  for (let i = 0; i < 12; i++) { const a = (i / 12) * TAU; ctx.beginPath(); ctx.moveTo(Math.cos(a) * r * 1.3, Math.sin(a) * r * 1.3); ctx.lineTo(Math.cos(a) * r * 1.7, Math.sin(a) * r * 1.7); ctx.stroke(); }
  ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.fillStyle = C.gold; ctx.fill(); outline(ctx, 7); ctx.restore();
}
function sCourt(ctx, t, IMG) {
  if (t < T.sun) { full(ctx, IMG.rg13, t, S.C, P('rg13', { z0: 1.18, z1: 1.32, dur: 2 }));
    sunIcon(ctx, 860, 330, 70, t, pop(t, S.C + 0.2)); }
  else if (t < T.us06) { full(ctx, IMG.sunscreen, t, T.sun, P('sunscreen', { z0: 1.0, z1: 1.16, dur: 1.6 }));
    stamp(ctx, 'GÜNƏŞ KREMİ', cx, 560, 100, pop(t, T.sun + 0.08), { rot: 0.03, sub: 'şirkət: Supergoop!' }); }
  else { full(ctx, IMG.us06, t, T.us06, P('us06', { z0: 1.0, z1: 1.12, dur: 2 }));
    label(ctx, 'HƏR OYUNDA', 'eyni krem', pop(t, T.us06 + 0.1)); }
}

// ---------------------------------------------------------------- D: 2014 — she invested; only 5 people worked there (progress counter)
function person(ctx, x, y, s, k, col) {
  if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * k, s * k);
  ctx.beginPath(); ctx.arc(0, -70, 34, 0, TAU); ctx.fillStyle = col; ctx.fill(); outline(ctx, 6);
  ctx.beginPath(); ctx.moveTo(-58, 40); ctx.quadraticCurveTo(-58, -26, 0, -26); ctx.quadraticCurveTo(58, -26, 58, 40); ctx.closePath(); ctx.fillStyle = col; ctx.fill(); outline(ctx, 6);
  ctx.restore();
}
function sFive(ctx, t, IMG) {
  if (t < T.five) { full(ctx, IMG.rg14, t, S.D, P('rg14', { z0: 1.0, z1: 1.14, dur: 2.6 }));
    stamp(ctx, '2014', cx, 520, 150, pop(t, S.D + 0.08), { rot: -0.04, sub: 'Şarapova pul qoyur' }); }
  else { full(ctx, IMG.rg14b, t, T.five, P('rg14b', { z0: 1.0, z1: 1.12, dur: 3, dim: 0.55 }));
    const n = [0, 1, 2, 3, 4].filter((i) => t >= TW(25 + i)).length;
    const ky = sp(t, T.five);
    ctx.save(); ctx.globalAlpha = Math.min(1, ky);
    rrect(ctx, 60, 330, W - 120, 560, 40); ctx.fillStyle = 'rgba(3,10,16,0.78)'; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(255,198,41,0.7)'; ctx.stroke();
    for (let i = 0; i < 5; i++) { const x = 190 + i * 175; person(ctx, x, 560, 1.15, pop(t, TW(25 + i)), i < n ? C.gold : 'rgba(255,255,255,0.12)'); }
    text(ctx, `${n}${NB}/${NB}5`, cx, 800, font(120, 800, D), C.white, 'center');
    ctx.restore();
    const kS = pop(t, TW(29) + 0.25);
    if (kS > 0) { ctx.save(); shake(ctx, B(t), B(TW(29) + 0.25), 8, 3, 0.2); stamp(ctx, 'CƏMİ 5 İŞÇİ', cx, 1000, 84, kS, { bg: C.red, fg: C.white, rot: -0.03 }); ctx.restore(); }
  }
}

// ---------------------------------------------------------------- E: in her words — sold for more than $750M (counter), 2021
function sSold(ctx, t, IMG) {
  if (t < T.ws2) { full(ctx, IMG.tat15, t, S.E, P('tat15', { z0: 1.0, z1: 1.12, dur: 1.8 }));
    stamp(ctx, '«ONUN SÖZLƏRİNƏ GÖRƏ»', cx, 1080, 70, pop(t, S.E + 0.1), { bg: C.chalk, rot: 0.03 }); }
  else if (t < T.ws3) { full(ctx, IMG.ws2, t, T.ws2, P('ws2', { z0: 1.0, z1: 1.14, dur: 3, dim: 0.35 }));
    const q = E.outCubic(prog(t, T.ws2 + 0.1, TW(37) + 0.05)), v = Math.round(750 * q);
    const kI = (t > TW(37) + 0.05 ? 1 + 0.12 * Math.exp(-(t - TW(37) - 0.05) * 7) : 1) * Math.min(1, sp(t, T.ws2));
    ctx.save(); shake(ctx, B(t), B(TW(37) + 0.05), 12, 3, 0.2); ctx.translate(cx, 1010); ctx.scale(kI, kI);
    rrect(ctx, -430, -170, 860, 330, 36); ctx.fillStyle = C.gold; ctx.fill(); outline(ctx, 8);
    text(ctx, `${v}${q >= 1 ? '+' : ''}${NB}MLN${NB}$`, 0, 10, font(150, 800, D), C.ink, 'center');
    text(ctx, 'onun sözlərinə görə', 0, 110, font(52, 800, UI), C.rock, 'center'); ctx.restore(); }
  else { full(ctx, IMG.ws3, t, T.ws3, P('ws3', { z0: 1.0, z1: 1.12, dur: 2.4 }));
    stamp(ctx, 'SATILDI · 2021', cx, 1040, 100, pop(t, T.ws3 + 0.1), { bg: C.red, fg: C.white, rot: -0.04, sub: 'əksər payı aldı: Blackstone' }); }
}

// ---------------------------------------------------------------- F: end card
function sEnd(ctx, t, IMG) {
  const t0 = S.F;
  full(ctx, IMG.wim19, t, t0, P('wim19', { z0: 1.0, z1: 1.1, dur: 5, dim: 0.5 }));
  big(ctx, '@bilirdinizmi_az', cx, 800, 80, C.chalk, 1, { sw: 0.1 });
  const kB = pop(t, TW(42) - 0.05), kI = pop(t, TW(44) - 0.05);
  const pulse = (x) => 1 + 0.05 * Math.sin((t - x) * 5) * (t > x + 0.6);
  if (kB > 0) { ctx.save(); ctx.translate(cx - 215, 945); ctx.scale(kB * pulse(TW(42)), kB * pulse(TW(42))); ctx.rotate(-0.05);
    rrect(ctx, -195, -75, 390, 150, 40); ctx.fillStyle = C.chalk; ctx.fill(); outline(ctx, 6);
    ctx.save(); ctx.translate(-110, 4); ctx.beginPath(); ctx.moveTo(0, 30); ctx.bezierCurveTo(-60, -10, -40, -60, 0, -32); ctx.bezierCurveTo(40, -60, 60, -10, 0, 30);
    ctx.fillStyle = '#E8384F'; ctx.fill(); ctx.restore();
    text(ctx, 'BƏYƏN', 40, 24, font(64, 800, D), C.ink, 'center'); ctx.restore(); }
  if (kI > 0) { ctx.save(); ctx.translate(cx + 215, 945); ctx.scale(kI * pulse(TW(44) + 0.4), kI * pulse(TW(44) + 0.4)); ctx.rotate(0.05);
    rrect(ctx, -195, -75, 390, 150, 40); ctx.fillStyle = C.gold; ctx.fill(); outline(ctx, 6);
    ctx.save(); ctx.translate(-115, 4); ctx.lineWidth = 12; ctx.strokeStyle = C.ink; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(-26, 0); ctx.lineTo(26, 0); ctx.moveTo(0, -26); ctx.lineTo(0, 26); ctx.stroke(); ctx.restore();
    text(ctx, 'İZLƏ', 40, 24, font(64, 800, D), C.ink, 'center'); ctx.restore(); }
  const kS = pop(t, TW(46) - 0.05);
  if (kS > 0) { ctx.save(); ctx.translate(cx, 1120); ctx.scale(kS, kS);
    rrect(ctx, -420, -72, 840, 144, 34); ctx.fillStyle = C.paper; ctx.fill(); outline(ctx, 5);
    const wig = 0.18 * Math.sin((t - TW(46)) * 8) * (t > TW(49) + 0.3 ? Math.exp(-((t - TW(49) - 0.3) % 1.6) * 3) : 0);
    ctx.save(); ctx.translate(-335, 0); ctx.rotate(wig); envelope(ctx, 0, 0, 90); ctx.restore();
    text(ctx, 'Biznes qurmaq istəyən', 45, -10, font(48, 800, UI), C.ink, 'center'); text(ctx, 'dostuna göndər', 45, 50, font(52, 800, UI), C.ink, 'center'); ctx.restore(); }
}

M.film({
  fonts: [font(40, 800, D), font(40, 800, UI), font(40, 700, UI)],
  images: {"ws1": "assets/ws1.jpg", "ws2": "assets/ws2.jpg", "ws3": "assets/ws3.jpg", "wim04": "assets/wim04.jpg", "ibi14": "assets/ibi14.jpg", "baku": "assets/baku.jpg", "rg13": "assets/rg13.jpg", "sunscreen": "assets/sunscreen.jpg", "us06": "assets/us06.jpg", "rg14": "assets/rg14.jpg", "ao13": "assets/ao13.jpg", "tat15": "assets/tat15.jpg", "wim19": "assets/wim19.jpg", "rg14b": "assets/rg14b.jpg"},
  hits: HITS,
  draw(ctx, u, t, IMG) {
    const seq = [[0, sHook], [S.B, sWho], [S.C, sCourt], [S.D, sFive], [S.E, sSold], [S.F, sEnd]];
    let j = 1; while (j < seq.length && t >= seq[j][0] + 0.2) j++;
    if (j >= seq.length) sEnd(ctx, t, IMG);
    else whip(ctx, t, seq[j][0], () => seq[j - 1][1](ctx, t, IMG), () => seq[j][1](ctx, t, IMG), 0.3);
    subtitles(ctx, t);
  },
  post(ctx, u, t) { for (let i = 0; i < 120; i++) { ctx.fillStyle = `rgba(240,230,210,${0.012 + 0.02 * hash01(i, 9)})`;
    ctx.fillRect(hash01(i, Math.floor(t * 30)) * W, hash01(i + 5, Math.floor(t * 30) + 1) * H, 2, 2); } },
});
