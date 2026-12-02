// "Warren Buffett dies at 96" — Whyverse 19:00 Baku trend Short, Wed 2 Dec 2026. Pure function of time.
// Facts (2+ sources each): died Tue 1 Dec 2026 aged 96 (Berkshire/Business Wire; Al Jazeera; Fortune; CNBC; ABC; WaPo).
// Worth "more than $150bn" (Al Jazeera) / "$160bn" (Fortune, Bloomberg index) / "$162bn" (CBS) -> "over 150 billion".
// First stock at 11 (Al Jazeera; Fortune). Omaha house bought 1958 for $31,500, lived there nearly 70 years (Al Jazeera; Fortune 2023).
// Took control of Berkshire 1965 (Al Jazeera; Business Wire). $1 trillion valuation in 2024 (Al Jazeera; CNBC Aug 2024).
// Pledged to give away 99% of his fortune (Al Jazeera; Fortune; CBS).
// Look: LEDGER OBITUARY — charcoal + ONE warm gold accent, Lora serif numbers, a 1930→2026 life timeline with a gold dot (the running
// counter), full-bleed photos with VERTICAL PUSH cuts (yesterday: mint exchange board, zoom-through cuts). Sober: no stamps, no shakes.
import * as M from './lib/motion.js';
const { W, H, E, prog, lerp, spring, SPRING, font, text, hash01, clamp, TAU } = M;

const TIMING = {"dur": 28.8, "lines": [{"id": "l1", "t0": 0.1, "t1": 5.445, "words": [{"w": "Warren", "t": 0.13, "key": true, "br": false}, {"w": "Buffett", "t": 0.561, "key": true, "br": false}, {"w": "has", "t": 1.049, "key": false, "br": false}, {"w": "died", "t": 1.307, "key": false, "br": false}, {"w": "at", "t": 1.623, "key": false, "br": false}, {"w": "96,", "t": 1.824, "key": true, "br": false}, {"w": "worth", "t": 2.447, "key": false, "br": false}, {"w": "over", "t": 2.82, "key": false, "br": false}, {"w": "150", "t": 3.136, "key": true, "br": false}, {"w": "billion", "t": 4.399, "key": true, "br": false}, {"w": "dollars.", "t": 4.887, "key": false, "br": false}]}, {"id": "l2", "t0": 6.0, "t1": 7.907, "words": [{"w": "He", "t": 6.03, "key": false, "br": false}, {"w": "bought", "t": 6.19, "key": false, "br": false}, {"w": "his", "t": 6.533, "key": false, "br": false}, {"w": "first", "t": 6.739, "key": true, "br": false}, {"w": "stock", "t": 7.036, "key": true, "br": false}, {"w": "at", "t": 7.334, "key": false, "br": false}, {"w": "11.", "t": 7.494, "key": true, "br": false}]}, {"id": "l3", "t0": 8.5, "t1": 13.88, "words": [{"w": "He", "t": 8.53, "key": false, "br": false}, {"w": "lived", "t": 8.719, "key": false, "br": false}, {"w": "in", "t": 9.07, "key": false, "br": false}, {"w": "a", "t": 9.258, "key": false, "br": false}, {"w": "31,500-dollar", "t": 9.393, "key": true, "br": false}, {"w": "Omaha", "t": 11.633, "key": true, "br": false}, {"w": "house", "t": 11.984, "key": false, "br": true}, {"w": "for", "t": 12.353, "key": false, "br": false}, {"w": "almost", "t": 12.596, "key": false, "br": false}, {"w": "70", "t": 13.001, "key": true, "br": false}, {"w": "years.", "t": 13.459, "key": false, "br": false}]}, {"id": "l4", "t0": 14.5, "t1": 17.97, "words": [{"w": "He", "t": 14.53, "key": false, "br": false}, {"w": "built", "t": 14.72, "key": false, "br": false}, {"w": "Berkshire", "t": 15.074, "key": true, "br": false}, {"w": "Hathaway", "t": 15.644, "key": true, "br": true}, {"w": "into", "t": 16.161, "key": false, "br": false}, {"w": "a", "t": 16.46, "key": false, "br": false}, {"w": "trillion-dollar", "t": 16.595, "key": true, "br": false}, {"w": "company.", "t": 17.438, "key": false, "br": false}]}, {"id": "l5", "t0": 18.75, "t1": 22.527, "words": [{"w": "Yet", "t": 18.78, "key": false, "br": false}, {"w": "he", "t": 19.022, "key": false, "br": false}, {"w": "promised", "t": 19.209, "key": false, "br": false}, {"w": "to", "t": 19.719, "key": false, "br": false}, {"w": "give", "t": 19.907, "key": false, "br": true}, {"w": "99%", "t": 20.203, "key": true, "br": false}, {"w": "of", "t": 21.276, "key": false, "br": false}, {"w": "his", "t": 21.464, "key": false, "br": false}, {"w": "fortune", "t": 21.706, "key": false, "br": false}, {"w": "away.", "t": 22.162, "key": true, "br": false}]}, {"id": "l6", "t0": 23.25, "t1": 25.212, "words": [{"w": "Like", "t": 23.28, "key": true, "br": false}, {"w": "and", "t": 23.557, "key": false, "br": false}, {"w": "follow", "t": 23.783, "key": true, "br": false}, {"w": "Whyverse", "t": 24.16, "key": true, "br": false}, {"w": "for", "t": 24.638, "key": false, "br": false}, {"w": "more.", "t": 24.865, "key": false, "br": false}]}]};
const PHOTOS = {"ku": {"src": "img/ku.jpg", "credit": "Mark Hirschey / CC BY-SA 2.0", "label": null}, "premiere": {"src": "img/premiere.jpg", "credit": "Anthony Quintano / CC BY 4.0", "label": null}, "pitch": {"src": "img/pitch.jpg", "credit": "Minda Haas Kuhlmann / CC BY 2.0", "label": null}, "oldomaha": {"src": "img/oldomaha.jpg", "credit": "General Distributors Co., Omaha (public domain)", "label": null}, "dundee": {"src": "img/dundee.jpg", "credit": "Smallbones (public domain)", "label": null}, "omaha25": {"src": "img/omaha25.jpg", "credit": "Hurstbergn / CC BY 4.0", "label": null}, "kiewit": {"src": "img/kiewit.jpg", "credit": "JonClee86 / CC BY-SA 3.0", "label": null}, "meeting": {"src": "img/meeting.jpg", "credit": "Jon Carrasco / CC BY-SA 4.0", "label": null}, "obama": {"src": "img/obama.jpg", "credit": "Pete Souza / White House (public domain)", "label": null}, "selectusa": {"src": "img/selectusa.jpg", "credit": "US International Trade Administration (public domain)", "label": null}};
const BEAT = {"offset": 0.00103, "period": 0.833368};
const SHOTS = [{"k": "ku", "t0": 0, "t1": 1.95, "z": [1.04, 1.14], "fx": 0.55, "fy": 0.32}, {"k": "premiere", "t0": 1.95, "t1": 3.85, "z": [1.0, 1.1], "fx": 0.5, "fy": 0.28}, {"k": "pitch", "t0": 3.85, "t1": 5.85, "z": [1.0, 1.12], "fx": 0.5, "fy": 0.35}, {"k": "oldomaha", "t0": 5.85, "t1": 8.35, "z": [1.18, 1.3], "fx": 0.5, "fy": 0.72}, {"k": "dundee", "t0": 8.35, "t1": 11.45, "z": [1.0, 1.12], "fx": 0.42, "fy": 0.5}, {"k": "omaha25", "t0": 11.45, "t1": 14.35, "z": [1.0, 1.1], "fx": 0.5, "fy": 0.4}, {"k": "kiewit", "t0": 14.35, "t1": 16.45, "z": [1.0, 1.1], "fx": 0.5, "fy": 0.45}, {"k": "meeting", "t0": 16.45, "t1": 18.6, "z": [1.0, 1.06], "fx": 0.5, "fy": 0.5, "fit": true, "cy": 470}, {"k": "obama", "t0": 18.6, "t1": 20.7, "z": [1.0, 1.12], "fx": 0.33, "fy": 0.45}, {"k": "selectusa", "t0": 20.7, "t1": 23.0, "z": [1.0, 1.12], "fx": 0.55, "fy": 0.3}];
const STATES_IN = [{"at": null, "big": "$150 BILLION+", "cap": "WARREN BUFFETT · 1930 – 2026", "year": 2026}, {"at": 5.9, "big": "AGE 11", "cap": "HIS FIRST STOCK", "year": 1941}, {"at": 9.3, "big": "$31,500", "cap": "HIS OMAHA HOUSE · 1958", "year": 1958}, {"at": 12.55, "big": "NEARLY 70 YEARS", "cap": "SAME HOUSE, SAME CITY", "year": 2026, "sweep": true}, {"at": 14.4, "big": "1965", "cap": "TAKES CONTROL OF BERKSHIRE HATHAWAY", "year": 1965}, {"at": 16.5, "big": "$1 TRILLION", "cap": "BERKSHIRE'S VALUE IN 2024", "year": 2024}, {"at": 20.1, "big": "99%", "cap": "OF HIS FORTUNE, PROMISED TO CHARITY", "year": 2026, "showYear": true}];
const C = { bg: '#121110', bg2: '#1C1A17', ink: '#121110', acc: '#E8B04B', accL: '#F3CB7A', grey: '#B9B2A6', white: '#FFFFFF' };
const D = 'Display', UI = 'UI';
const s = M.FORMAT.safe, cx = W / 2;
const sp = (t, t0, cfg = SPRING.snappy) => (t < t0 ? 0 : spring(t - t0, cfg));
const pop = (t, t0) => Math.min(1.06, sp(t, t0, SPRING.bouncy));
const T = (w, n = 0) => { const m = TIMING.lines.flatMap((l) => l.words).filter((x) => x.w === w); return m[n] ? m[n].t : 0; };
const LT = (id) => TIMING.lines.find((l) => l.id === id);
const END = TIMING.dur;
const B = (t) => (t - BEAT.offset) / BEAT.period;
const BAR_Y = 1390;
const EC = LT('l6').t0 - 0.25;
let IMGS = {}, BG = null;

// ---------------------------------------------------------------- photos: full-bleed, Ken Burns, vertical push cut
function shot(ctx, sh, t, dy = 0) {
  const im = IMGS[sh.k]; if (!im) return;
  const p = prog(t, sh.t0 - 0.3, sh.t1 + 0.3); const z = sh.z[0] * (sh.z[1] / sh.z[0]) ** p;
  ctx.save(); ctx.translate(0, dy);
  if (sh.fit) {   // small photo: blurred darkened copy fills, sharp photo as large as possible on top (no border)
    ctx.save(); ctx.filter = 'blur(28px) brightness(0.45)'; M.cover(ctx, im, -60, -60, W + 120, H + 120, { zoom: 1.1 }); ctx.restore();
    const sc = (W / im.width) * z, w = im.width * sc, h = im.height * sc;
    ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, H); ctx.clip();
    ctx.drawImage(im, cx - w * sh.fx, sh.cy - h / 2, w, h); ctx.restore();
  } else M.cover(ctx, im, 0, 0, W, H, { fx: sh.fx, fy: sh.fy, zoom: z });
  ctx.restore();
}
function grade(ctx) {
  const g = ctx.createLinearGradient(0, H - 900, 0, H); g.addColorStop(0, 'rgba(18,17,16,0)'); g.addColorStop(0.55, 'rgba(18,17,16,0.72)'); g.addColorStop(1, 'rgba(18,17,16,0.96)');
  ctx.fillStyle = g; ctx.fillRect(0, H - 900, W, 900);
  const g2 = ctx.createLinearGradient(0, 0, 0, 260); g2.addColorStop(0, 'rgba(18,17,16,0.6)'); g2.addColorStop(1, 'rgba(18,17,16,0)');
  ctx.fillStyle = g2; ctx.fillRect(0, 0, W, 260);
  const g3 = ctx.createLinearGradient(0, 640, 0, 1240); g3.addColorStop(0, 'rgba(18,17,16,0)'); g3.addColorStop(0.3, 'rgba(18,17,16,0.62)'); g3.addColorStop(1, 'rgba(18,17,16,0.8)');
  ctx.fillStyle = g3; ctx.fillRect(0, 640, W, 600);
  ctx.fillStyle = 'rgba(232,176,75,0.05)'; ctx.fillRect(0, 0, W, H);   // warm wash
}
function photos(ctx, t) {
  const i = SHOTS.findIndex((x) => t >= x.t0 && t < x.t1); if (i < 0) return false;
  const cur = SHOTS[i], prev = SHOTS[i - 1];
  const joined = prev && Math.abs(prev.t1 - cur.t0) < 0.01;
  const p = joined ? E.inOutCubic(prog(t, cur.t0, cur.t0 + 0.3)) : 1;
  ctx.fillStyle = C.bg; ctx.fillRect(0, 0, W, H);
  if (p < 1) { shot(ctx, prev, t, -p * H); shot(ctx, cur, t, (1 - p) * H);
    ctx.fillStyle = C.acc; ctx.fillRect(0, (1 - p) * H - 6, W, 6); }   // thin gold seam rides the push
  else shot(ctx, cur, t);
  grade(ctx);
  const ph = PHOTOS[cur.k];
  if (ph && ph.label && t > cur.t0 + 0.25) { const a = clamp((t - cur.t0 - 0.25) / 0.25);
    ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = C.acc; ctx.fillRect(s.x + 14, 1196, 6, 44);
    text(ctx, ph.label, s.x + 36, 1232, font(38, 800, UI), C.white, 'left', 1); ctx.restore(); }
  if (ph && ph.credit) text(ctx, 'Photo: ' + ph.credit, s.x + 14, 1545, font(22, 700, UI), 'rgba(226,220,210,0.8)', 'left');
  return true;
}
// ---------------------------------------------------------------- the ledger card: big Lora value + caption + life timeline 1930→2026
const STATES = STATES_IN.map((x) => ({ ...x, t: x.at === null ? -1 : x.at }));
const state = (t) => { let i = 0; STATES.forEach((x, j) => { if (t >= x.t) i = j; }); return i; };
const YX = (y) => lerp(s.x + 90, W - s.x - 70, (y - 1930) / 96);
function ledger(ctx, t) {
  if (t >= EC) return;
  const i = state(t), S = STATES[i], P = STATES[Math.max(0, i - 1)];
  const k = i === 0 ? 1 : E.outCubic(prog(t, S.t, S.t + 0.38));
  const top = 760;
  // value: old rolls up and out, new rolls in from below (clipped)
  ctx.save(); ctx.beginPath(); ctx.rect(0, top - 10, W, 260); ctx.clip();
  const big = (str, dy, a) => { if (a <= 0) return; ctx.save(); ctx.globalAlpha = a; const f = M.fitSize(ctx, str, 700, D, W - 2 * s.x - 40, 190);
    text(ctx, str, cx, top + 190 + dy, font(f, 700, D), C.accL, 'center'); ctx.restore(); };
  if (k < 1) big(P.big, -k * 240, 1 - k);
  big(S.big, (1 - k) * 240, k);
  ctx.restore();
  // caption
  const ca = i === 0 ? 1 : clamp((t - S.t - 0.15) / 0.25);
  ctx.save(); ctx.globalAlpha = ca; const f2 = M.fitSize(ctx, S.cap, 800, UI, W - 2 * s.x - 60, 50, 0.03);
  text(ctx, S.cap, cx, top + 290, font(f2, 800, UI), C.white, 'center', 3); ctx.restore();
  // life timeline with a moving gold dot
  const ty = top + 380, yr = lerp(P.year, S.year, i === 0 ? 1 : E.inOutCubic(prog(t, S.t, S.t + (S.sweep ? 1.2 : 0.5))));
  ctx.strokeStyle = 'rgba(255,255,255,0.35)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(YX(1930), ty); ctx.lineTo(YX(2026), ty); ctx.stroke();
  ctx.strokeStyle = C.acc; ctx.lineWidth = 8; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(YX(1930), ty); ctx.lineTo(YX(yr), ty); ctx.stroke();
  text(ctx, '1930', YX(1930), ty + 52, font(30, 800, UI), C.grey, 'center'); text(ctx, '2026', YX(2026), ty + 52, font(30, 800, UI), C.grey, 'center');
  const kp = 1 + 0.25 * M.wobble(t - S.t, 2.5, 6) * (i ? 1 : 0);
  ctx.save(); ctx.translate(YX(yr), ty); ctx.scale(kp, kp); ctx.beginPath(); ctx.arc(0, 0, 17, 0, TAU); ctx.fillStyle = C.acc; ctx.fill();
  ctx.lineWidth = 5; ctx.strokeStyle = C.bg; ctx.stroke(); ctx.restore();
  const yl = String(Math.round(yr)); const lx = clamp(YX(yr), s.x + 190, W - s.x - 190);
  if (Math.abs(YX(yr) - YX(1930)) > 120 && Math.abs(YX(yr) - YX(2026)) > 120 || S.showYear) text(ctx, yl, lx, ty - 34, font(36, 700, D), C.white, 'center');
}
// ---------------------------------------------------------------- end card
function endCard(ctx, t) {
  ctx.drawImage(BG, 0, 0);
  const f = t - EC;
  ctx.strokeStyle = 'rgba(232,176,75,0.12)'; ctx.lineWidth = 2;
  for (let i = 0; i < 9; i++) { const y = 260 + i * 170 + ((f * 22) % 170); ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
  const p = E.inOutCubic(prog(t, EC - 0.05, EC + 0.3)); ctx.save(); ctx.translate(0, (1 - p) * 120); ctx.globalAlpha = p;
  text(ctx, 'WARREN BUFFETT  ·  1930 – 2026', cx, 330, font(40, 800, UI), C.acc, 'center', 3);
  ctx.font = font(150, 700, D); ctx.textAlign = 'center'; ctx.fillStyle = C.white; ctx.fillText('WHYVERSE', cx, 560);
  text(ctx, 'big questions, visual answers', cx, 640, font(40, 800, UI), C.grey, 'center');
  const btn = (lab, x, y, t0, bg, fg) => { const k = pop(t, t0); if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
    ctx.fillStyle = bg; M.rrect(ctx, -200, -70, 400, 140, 70); ctx.fill(); text(ctx, lab, 0, 26, font(70, 800, UI), fg, 'center'); ctx.restore(); };
  btn('LIKE', cx - 220, 820, T('Like*') || T('Like'), C.white, C.ink);
  btn('FOLLOW', cx + 220, 820, T('follow'), C.acc, C.ink);
  const k = sp(t, T('more.') + 0.1);
  if (k > 0) { ctx.save(); ctx.globalAlpha = p * Math.min(1, k); ctx.translate(cx, 1030 + (1 - k) * 40);
    ctx.fillStyle = 'rgba(255,255,255,0.06)'; M.rrect(ctx, -470, -80, 940, 190, 20); ctx.fill(); ctx.strokeStyle = C.acc; ctx.lineWidth = 4; ctx.stroke();
    ctx.save(); ctx.translate(-380, 14); ctx.fillStyle = C.acc; ctx.fillRect(-40, -26, 80, 52); ctx.strokeStyle = C.bg; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(-40, -26); ctx.lineTo(0, 6); ctx.lineTo(40, -26); ctx.stroke(); ctx.restore();
    text(ctx, 'Send this to the friend', 50, -4, font(46, 800, UI), C.white, 'center');
    text(ctx, 'who loves investing', 50, 56, font(46, 800, UI), C.accL, 'center');
    ctx.restore(); }
  ctx.restore();
}
// ---------------------------------------------------------------- fixed subtitle bar (lower third), phrase chunks, never moves
const CHUNKS = (() => {
  const out = [];
  for (const L of TIMING.lines) {
    const sents = []; let cur = [];
    L.words.forEach((w) => { cur.push(w); if (w.br || /[.!?:]$/.test(w.w) || (/,$/.test(w.w) && cur.length >= 3)) { sents.push(cur); cur = []; } }); if (cur.length) sents.push(cur);
    for (const S of sents) { const n = Math.ceil(S.length / 7), per = Math.ceil(S.length / n);
      for (let i = 0; i < S.length; i += per) out.push({ t0: Math.max(0, S[i].t - 0.08) * (out.length ? 1 : 0), words: S.slice(i, i + per) }); }
  }
  for (let i = out.length - 1; i > 0; i--) { const c = out[i], p = out[i - 1];
    const sameLine = TIMING.lines.some((l) => l.words.includes(c.words[0]) && l.words.includes(p.words[0]));
    if (c.words.length <= 2 && sameLine && p.words.length + c.words.length <= 7) { p.words = p.words.concat(c.words); out.splice(i, 1); } }
  out.forEach((c, i) => { const L = TIMING.lines.find((l) => l.words.includes(c.words[c.words.length - 1]));
    const next = out[i + 1]; c.t1 = next ? Math.min(next.t0, L.t1 + 0.7) : Math.min(END, L.t1 + 0.9); });
  return out;
})();
function subtitles(ctx, t) {
  const c = CHUNKS.find((x) => t >= x.t0 && t < x.t1); if (!c) return;
  const fs = 58; ctx.font = font(fs, 800, UI); const gap = 16, maxW = s.w - 80;
  const widths = c.words.map((w) => ctx.measureText(w.w).width);
  const total = widths.reduce((a, b) => a + b, 0) + gap * (c.words.length - 1);
  let lines = [[0, c.words.length]];
  if (total > maxW) { let best = 1, bd = 1e9; for (let k = 1; k < c.words.length; k++) { const a = widths.slice(0, k).reduce((p, q) => p + q, 0) + gap * (k - 1);
      const b = total - a - gap; const d = Math.max(a, b); if (d < bd) { bd = d; best = k; } } lines = [[0, best], [best, c.words.length]]; }
  const lh = 72, h = lines.length * lh + 40;
  ctx.fillStyle = 'rgba(14,13,12,0.9)'; M.rrect(ctx, s.x + 10, BAR_Y - h / 2, s.w - 20, h, 18); ctx.fill();
  lines.forEach(([a, b], li) => {
    const lw = widths.slice(a, b).reduce((p, q) => p + q, 0) + gap * (b - a - 1); let x = cx - lw / 2;
    const y = BAR_Y - h / 2 + 20 + lh * li + 52;
    for (let i = a; i < b; i++) { const w = c.words[i]; ctx.fillStyle = w.key ? C.accL : C.white; ctx.textAlign = 'left'; ctx.fillText(w.w, x, y); x += widths[i] + gap; }
  });
}
const CUT = (t) => [B(t), 'cut', 'whoosh', { len: 0.25, from: 700, to: 1700 }];
const TICK = (t) => [B(t), 'value', 'tick'];
const HITS = [
  [B(0.03), 'hook', 'thud'],
  ...SHOTS.slice(1).filter((x, i) => Math.abs(SHOTS[i].t1 - x.t0) < 0.01).map((x) => CUT(x.t0)),
  ...STATES.slice(1).map((x) => TICK(x.t)),
  [B(STATES[STATES.length - 1].t + 0.4), 'pledge', 'bell'],
  [B(EC - 0.05), 'end', 'whoosh', { len: 0.3, from: 600, to: 1500 }], [B(T('Like*') || T('Like')), 'LIKE', 'click'], [B(T('follow')), 'FOLLOW', 'pop'], [B(T('more.') + 0.1), 'send', 'click'],
];
const images = {}; for (const k of Object.keys(PHOTOS)) images[k] = PHOTOS[k].src;
M.film({
  fonts: [font(40, 700, D), font(40, 800, UI)], samples: 5, images, hits: HITS,
  init(ctx, IMG) { IMGS = IMG;
    BG = document.createElement('canvas'); BG.width = W; BG.height = H; const d = BG.getContext('2d');
    const g = d.createLinearGradient(0, 0, 0, H); g.addColorStop(0, C.bg); g.addColorStop(1, C.bg2); d.fillStyle = g; d.fillRect(0, 0, W, H); },
  draw(ctx, u, t) {
    if (t < EC) { if (!photos(ctx, t)) ctx.drawImage(BG, 0, 0); ledger(ctx, t); }
    else endCard(ctx, t);
    subtitles(ctx, t);
  },
});
