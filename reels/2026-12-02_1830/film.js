// "34 il, 1 imza" — @bilirdinizmi_az 18:30 animated reel, Wed 2 Dec 2026 (trend), NO voice (ElevenLabs credits used up) — captions carry it.
// Ilham Aliyev met Donald Trump at the White House, 1 Dec 2026: Trump signed a presidential determination permanently ending the
// Section 907 (1992 Freedom Support Act) restrictions; earlier they were waived year by year (from 2002). Gift: a carpet with Trump's
// portrait; Trump asked if you can walk on it — "you really shouldn't … you hang it" (president.az transcript).
// FULL-SCREEN photos, ONE fixed subtitle bar (y 1252-1442), max ONE other text element at a time. Facts only, no praise words.
import * as M from './lib/motion.js';
const { W, H, FORMAT, E, prog, lerp, spring, SPRING, font, text, rrect, shake, hash01, clamp, TAU } = M;

const TIMING = {"dur": 27.0, "chunks": [{"t0": 0, "text": "34 il, 1 imza.", "keys": ["34", "imza."], "t1": 2.2}, {"t0": 2.2, "text": "1 dekabrda İlham Əliyev", "keys": ["İlham", "Əliyev"], "t1": 4.1}, {"t0": 4.1, "text": "Ağ Evdə Donald Trampla görüşdü.", "keys": ["Ağ", "Evdə"], "t1": 6.2}, {"t0": 6.2, "text": "Tramp 907-ci düzəlişin", "keys": ["907-ci"], "t1": 7.8}, {"t0": 7.8, "text": "məhdudiyyətlərini daimi götürdü.", "keys": ["daimi"], "t1": 9.8}, {"t0": 9.8, "text": "Əvvəl onu hər il ayrıca dayandırırdılar.", "keys": ["hər", "il"], "t1": 12.4}, {"t0": 12.4, "text": "Hədiyyə də maraqlı idi:", "keys": ["Hədiyyə"], "t1": 14.3}, {"t0": 14.3, "text": "Əliyev Trampa onun portreti", "keys": ["portreti"], "t1": 16.2}, {"t0": 16.2, "text": "olan xalça bağışladı.", "keys": ["xalça"], "t1": 17.9}, {"t0": 17.9, "text": "Tramp soruşdu: «Üstündə gəzmək olar?»", "keys": ["gəzmək"], "t1": 20.4}, {"t0": 20.4, "text": "Cavab: «Yox, onu divardan asırlar.»", "keys": ["divardan"], "t1": 23.0}, {"t0": 23.0, "text": "Bəyən və izlə —", "keys": ["Bəyən", "izlə"], "t1": 24.5}, {"t0": 24.5, "text": "hər gün bilmədiyin bir fakt!", "keys": ["fakt!"], "t1": 27.0}], "words": [["34", 0.0], ["il,", 0.303], ["1", 0.605], ["imza.", 0.908], ["1", 2.2], ["dekabrda", 2.461], ["İlham", 2.723], ["Əliyev", 2.984], ["Ağ", 4.1], ["Evdə", 4.331], ["Donald", 4.562], ["Trampla", 4.793], ["görüşdü.", 5.024], ["Tramp", 6.2], ["907-ci", 6.493], ["düzəlişin", 6.787], ["məhdudiyyətlərini", 7.8], ["daimi", 8.167], ["götürdü.", 8.533], ["Əvvəl", 9.8], ["onu", 10.038], ["hər", 10.277], ["il", 10.515], ["ayrıca", 10.753], ["dayandırırdılar.", 10.992], ["Hədiyyə", 12.4], ["də", 12.661], ["maraqlı", 12.922], ["idi:", 13.184], ["Əliyev", 14.3], ["Trampa", 14.561], ["onun", 14.822], ["portreti", 15.084], ["olan", 16.2], ["xalça", 16.512], ["bağışladı.", 16.823], ["Tramp", 17.9], ["soruşdu:", 18.175], ["«Üstündə", 18.45], ["gəzmək", 18.725], ["olar?»", 19.0], ["Cavab:", 20.4], ["«Yox,", 20.686], ["onu", 20.972], ["divardan", 21.258], ["asırlar.»", 21.544], ["Bəyən", 23.0], ["və", 23.206], ["izlə", 23.413], ["—", 23.619], ["hər", 24.5], ["gün", 24.775], ["bilmədiyin", 25.05], ["bir", 25.325], ["fakt!", 25.6]]};
const CROPS = {"hook": {"fx": 0.5, "fy": 0.0}, "ali": {"fx": 0.5}, "wh": {"fx": 0.52}, "tru": {"fx": 0.5}, "sign": {"fx": 0.5}, "doc": {"fx": 0.6}, "bush": {}, "years": {"fx": 0.5}, "meet": {"fx": 0.72}, "gift": {"fx": 0.5}, "close": {"crop": [0, 560, 1000, 392], "z0": 1.45, "z1": 1.6}, "ask": {"small": true, "cy": 820, "z0": 1.0, "z1": 1.06}, "wall": {"fx": 0.28}, "end": {"fx": 0.52}};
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
  ctx.font = font(92, 800, D); const w = Math.max(ctx.measureText(name).width, sub ? (ctx.font = font(48, 700, UI), ctx.measureText(sub).width) : 0) + 90;
  rrect(ctx, -w / 2, -118, w, sub ? 196 : 140, 26); ctx.fillStyle = 'rgba(3,10,16,0.74)'; ctx.fill();
  ctx.fillStyle = C.gold; ctx.fillRect(-w / 2 + 30, -118, (w - 60) * q, 8);
  big(ctx, name, 0, -20, 92, C.white, 1, { sw: 0.08 });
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
const S = { A: 0, B: C0(1), C: C0(3), D: C0(5), E: C0(6), F: C0(9), G: C0(11) };
const T = {
  wh: C0(2), tru: C0(2) + 1.05, doc: C0(4), years: C0(5) + 1.0,
  gift: C0(7), close: C0(8), wall: C0(10),
};
const HITS = [
  [B(0.02), 'hook', 'thud'], [B(0.9), '1 İMZA', 'impact'],
  WH(S.B, 600, 2200), [B(S.B + 0.15), 'name', 'whoosh', { len: 0.3, from: 1600, to: 500 }],
  CUT(T.wh, 'wh'), [B(T.wh + 0.12), 'AĞ EV', 'thud'], CUT(T.tru, 'tru'),
  WH(S.C, 2200, 600), [B(S.C + 0.12), '907', 'impact'],
  CUT(T.doc, 'doc'), [B(T.doc + 0.55), 'strike', 'whoosh', { len: 0.25, from: 2400, to: 900 }], [B(T.doc + 0.95), 'DAİMİ', 'thud'],
  WH(S.D, 600, 2200), CUT(T.years, 'years'), [B(T.years + 0.1), 'counter', 'tick', { n: 14, len: 1.2 }],
  WH(S.E, 2200, 600), [B(S.E + 0.12), 'HƏDİYYƏ', 'thud'], CUT(T.gift, 'gift'), [B(T.gift + 0.12), 'xalça', 'impact'], CUT(T.close, 'close'),
  WH(S.F, 600, 2200), [B(S.F + 0.2), 'bubble', 'click'], CUT(T.wall, 'wall'), [B(T.wall + 0.15), 'YOX', 'impact'],
  WH(S.G, 2200, 600), [B(S.G + 0.05), 'BƏYƏN', 'click'], [B(S.G + 0.6), 'İZLƏ', 'thud'], [B(S.G + 1.4), 'send line', 'tick'],
];

// A: hook — 34 years, 1 signature; Aliyev + Trump named on frame 0 (card sits below their faces)
function sHook(ctx, t, IMG) {
  full(ctx, IMG.hook, t, -0.2, P('hook', { z0: 1.0, z1: 1.1, dur: 2.6 }));
  const kH = t < 0.22 ? lerp(1.03, 1, E.outBack(prog(t, 0, 0.22))) : 1;
  ctx.save(); shake(ctx, B(t), B(0.9), 12, 3, 0.2); ctx.translate(cx, 1035); ctx.scale(kH, kH);
  rrect(ctx, -450, -195, 900, 390, 36); ctx.fillStyle = C.gold; ctx.fill(); outline(ctx, 8);
  text(ctx, `34${NB}İL`, 0, -65, font(124, 800, D), C.ink, 'center');
  const sc = 1 + 0.14 * Math.exp(-Math.max(0, t - 0.9) * 7) * (t > 0.9);
  ctx.save(); ctx.translate(0, 65); ctx.scale(sc, sc); text(ctx, `→ 1${NB}İMZA`, 0, 0, font(112, 800, D), C.red, 'center'); ctx.restore();
  text(ctx, 'ƏLİYEV · TRAMP · AĞ EV', 0, 150, font(52, 800, D), C.ink, 'center');
  ctx.restore();
}

// B: Aliyev — White House — Trump
function sWho(ctx, t, IMG) {
  if (t < T.wh) { full(ctx, IMG.ali, t, S.B, P('ali', { z0: 1.0, z1: 1.12, dur: 2 }));
    label(ctx, 'İLHAM ƏLİYEV', 'Azərbaycan Prezidenti', pop(t, S.B + 0.12)); }
  else if (t < T.tru) { full(ctx, IMG.wh, t, T.wh, P('wh', { z0: 1.0, z1: 1.14, dur: 1.4 }));
    stamp(ctx, 'AĞ EV', cx, 520, 120, pop(t, T.wh + 0.08), { rot: -0.04, sub: 'Vaşinqton · 1 dekabr 2026' }); }
  else { full(ctx, IMG.tru, t, T.tru, P('tru', { z0: 1.0, z1: 1.1, dur: 1.3 }));
    label(ctx, 'DONALD TRAMP', 'ABŞ Prezidenti', pop(t, T.tru + 0.08)); }
}

// C: Section 907 — restrictions lifted permanently
function sDoc(ctx, t, IMG) {
  if (t < T.doc) { full(ctx, IMG.sign, t, S.C, P('sign', { z0: 1.0, z1: 1.14, dur: 1.8 }));
    stamp(ctx, '907-ci DÜZƏLİŞ', cx, 540, 104, pop(t, S.C + 0.08), { rot: -0.03, sub: '1992-ci il qanunu' }); }
  else { full(ctx, IMG.doc, t, T.doc, P('doc', { z0: 1.0, z1: 1.12, dur: 2.2, dim: 0.45 }));
    const k = sp(t, T.doc); if (k <= 0) return;
    ctx.save(); ctx.translate(cx, 760); ctx.scale(Math.min(1, k), Math.min(1, k)); ctx.rotate(-0.02);
    rrect(ctx, -380, -300, 760, 560, 18); ctx.fillStyle = C.paper; ctx.fill(); outline(ctx, 7);
    text(ctx, 'MƏHDUDİYYƏT', 0, -170, font(86, 800, D), C.ink, 'center');
    for (let i = 0; i < 5; i++) { ctx.fillStyle = 'rgba(6,16,24,0.18)'; ctx.fillRect(-300, -100 + i * 52, i === 4 ? 360 : 600, 18); }
    const pl = E.outCubic(prog(t, T.doc + 0.55, T.doc + 0.8));
    if (pl > 0) { ctx.strokeStyle = C.red; ctx.lineWidth = 22; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-330, -195); ctx.lineTo(-330 + 660 * pl, -195 + 40 * pl); ctx.stroke(); }
    const kS = pop(t, T.doc + 0.95);
    if (kS > 0) stamp(ctx, 'DAİMİ GÖTÜRÜLDÜ', 0, 170, 76, kS, { bg: C.red, fg: C.white, rot: -0.06 });
    ctx.restore(); }
}

// D: before — waived year by year (2006 Aliyev in the Oval Office; year counter 1992 → 2026)
function sYears(ctx, t, IMG) {
  if (t < T.years) { full(ctx, IMG.bush, t, S.D, P('bush', { z0: 1.0, z1: 1.08, dur: 1.2, small: true }));
    label(ctx, '2006 · AĞ EV', 'Əliyev və Corc Buş', pop(t, S.D + 0.1), 1105); }
  else { full(ctx, IMG.years, t, T.years, P('years', { z0: 1.0, z1: 1.1, dur: 1.8, dim: 0.5 }));
    const q = E.inOutCubic(prog(t, T.years + 0.1, T.years + 1.3)), y = Math.round(1992 + 34 * q);
    const k = Math.min(1, sp(t, T.years));
    ctx.save(); ctx.translate(cx, 760); ctx.scale(k, k);
    rrect(ctx, -420, -210, 840, 400, 36); ctx.fillStyle = 'rgba(3,10,16,0.82)'; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = C.gold; ctx.stroke();
    text(ctx, `${y}`, 0, 50, font(190, 800, D), q >= 1 ? C.gold : C.white, 'center');
    ctx.fillStyle = 'rgba(255,255,255,0.15)'; ctx.fillRect(-340, 110, 680, 18); ctx.fillStyle = C.gold; ctx.fillRect(-340, 110, 680 * q, 18);
    text(ctx, 'HƏR İL YENİ QƏRAR', 0, -120, font(54, 800, UI), C.gold, 'center');
    ctx.restore(); }
}

// E: the gift — a carpet with Trump's portrait (president.az photos of the presentation)
function sGift(ctx, t, IMG) {
  if (t < T.gift) { full(ctx, IMG.meet, t, S.E, P('meet', { z0: 1.0, z1: 1.12, dur: 2 }));
    stamp(ctx, 'HƏDİYYƏ', cx, 1060, 120, pop(t, S.E + 0.08), { rot: 0.04 }); }
  else if (t < T.close) { full(ctx, IMG.gift, t, T.gift, P('gift', { z0: 1.0, z1: 1.12, dur: 2 }));
    label(ctx, 'PORTRETLİ XALÇA', 'Əliyevin Trampa hədiyyəsi', pop(t, T.gift + 0.1), 440); }
  else { full(ctx, IMG.close, t, T.close, P('close', { z0: 1.0, z1: 1.12, dur: 1.8, small: true })); }
}

// F: twist — "can you walk on it?" … "no, you hang it"
function bubble(ctx, str, x, y, k) {
  if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
  ctx.font = font(70, 800, D); const w = ctx.measureText(str).width + 90;
  rrect(ctx, -w / 2, -80, w, 160, 60); ctx.fillStyle = C.white; ctx.fill(); outline(ctx, 7);
  ctx.beginPath(); ctx.moveTo(-60, 78); ctx.lineTo(-110, 150); ctx.lineTo(-10, 80); ctx.closePath(); ctx.fillStyle = C.white; ctx.fill(); outline(ctx, 7);
  ctx.fillStyle = C.white; ctx.fillRect(-58, 70, 46, 14);
  text(ctx, str, 0, 25, font(70, 800, D), C.ink, 'center'); ctx.restore();
}
function sTwist(ctx, t, IMG) {
  if (t < T.wall) { full(ctx, IMG.ask, t, S.F, P('ask', { z0: 1.0, z1: 1.14, dur: 2.6 }));
    bubble(ctx, 'Üstündə gəzmək olar?', cx, 330, pop(t, S.F + 0.2)); }
  else { full(ctx, IMG.wall, t, T.wall, P('wall', { z0: 1.05, z1: 1.2, dur: 2.8 }));
    const kS = pop(t, T.wall + 0.15);
    if (kS > 0) { ctx.save(); shake(ctx, B(t), B(T.wall + 0.15), 8, 3, 0.2); stamp(ctx, 'YOX — DİVARDAN ASILIR', cx, 1090, 74, kS, { bg: C.red, fg: C.white, rot: -0.03 }); ctx.restore(); } }
}

// G: end card
function sEnd(ctx, t, IMG) {
  const t0 = S.G;
  full(ctx, IMG.end, t, t0, P('end', { z0: 1.0, z1: 1.1, dur: 5, dim: 0.55 }));
  big(ctx, '@bilirdinizmi_az', cx, 760, 80, C.chalk, 1, { sw: 0.1 });
  const kB = pop(t, t0 - 0.05), kI = pop(t, t0 + 0.55);
  const pulse = (x) => 1 + 0.05 * Math.sin((t - x) * 5) * (t > x + 0.6);
  if (kB > 0) { ctx.save(); ctx.translate(cx - 215, 915); ctx.scale(kB * pulse(t0), kB * pulse(t0)); ctx.rotate(-0.05);
    rrect(ctx, -195, -75, 390, 150, 40); ctx.fillStyle = C.chalk; ctx.fill(); outline(ctx, 6);
    ctx.save(); ctx.translate(-110, 4); ctx.beginPath(); ctx.moveTo(0, 30); ctx.bezierCurveTo(-60, -10, -40, -60, 0, -32); ctx.bezierCurveTo(40, -60, 60, -10, 0, 30);
    ctx.fillStyle = '#E8384F'; ctx.fill(); ctx.restore();
    text(ctx, 'BƏYƏN', 40, 24, font(64, 800, D), C.ink, 'center'); ctx.restore(); }
  if (kI > 0) { ctx.save(); ctx.translate(cx + 215, 915); ctx.scale(kI * pulse(t0 + 0.9), kI * pulse(t0 + 0.9)); ctx.rotate(0.05);
    rrect(ctx, -195, -75, 390, 150, 40); ctx.fillStyle = C.gold; ctx.fill(); outline(ctx, 6);
    ctx.save(); ctx.translate(-115, 4); ctx.lineWidth = 12; ctx.strokeStyle = C.ink; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(-26, 0); ctx.lineTo(26, 0); ctx.moveTo(0, -26); ctx.lineTo(0, 26); ctx.stroke(); ctx.restore();
    text(ctx, 'İZLƏ', 40, 24, font(64, 800, D), C.ink, 'center'); ctx.restore(); }
  const kS = pop(t, t0 + 1.35);
  if (kS > 0) { ctx.save(); ctx.translate(cx, 1100); ctx.scale(kS, kS);
    rrect(ctx, -440, -72, 880, 144, 34); ctx.fillStyle = C.paper; ctx.fill(); outline(ctx, 5);
    const wig = 0.18 * Math.sin((t - t0) * 8) * (t > t0 + 2 ? Math.exp(-((t - t0 - 2) % 1.6) * 3) : 0);
    ctx.save(); ctx.translate(-355, 0); ctx.rotate(wig); envelope(ctx, 0, 0, 90); ctx.restore();
    text(ctx, 'Xalçaları sevən', 45, -10, font(50, 800, UI), C.ink, 'center'); text(ctx, 'dostuna göndər', 45, 50, font(52, 800, UI), C.ink, 'center'); ctx.restore(); }
}

M.film({
  fonts: [font(40, 800, D), font(40, 800, UI), font(40, 700, UI)],
  images: {"hook": "assets/hook.jpg", "ali": "assets/ali.jpg", "wh": "assets/wh.jpg", "tru": "assets/tru.jpg", "sign": "assets/sign.jpg", "doc": "assets/doc.jpg", "bush": "assets/bush.jpg", "years": "assets/years.jpg", "meet": "assets/meet.jpg", "gift": "assets/gift.jpg", "close": "assets/close.jpg", "ask": "assets/ask.jpg", "wall": "assets/wall.jpg", "end": "assets/end.jpg"},
  hits: HITS,
  draw(ctx, u, t, IMG) {
    const seq = [[0, sHook], [S.B, sWho], [S.C, sDoc], [S.D, sYears], [S.E, sGift], [S.F, sTwist], [S.G, sEnd]];
    let j = 1; while (j < seq.length && t >= seq[j][0] + 0.2) j++;
    if (j >= seq.length) sEnd(ctx, t, IMG);
    else whip(ctx, t, seq[j][0], () => seq[j - 1][1](ctx, t, IMG), () => seq[j][1](ctx, t, IMG), 0.3);
    subtitles(ctx, t);
  },
  post(ctx, u, t) { for (let i = 0; i < 120; i++) { ctx.fillStyle = `rgba(240,230,210,${0.012 + 0.02 * hash01(i, 9)})`;
    ctx.fillRect(hash01(i, Math.floor(t * 30)) * W, hash01(i + 5, Math.floor(t * 30) + 1) * H, 2, 2); } },
});
