// "11 votes, no winner: the UN can't agree on its next leader, first time since 1961" — Whyverse 19:00 Baku Short, Sun 20 Dec 2026 (trend, political: neutral).
// Look: CHAMBER DOORS PHOTO STORY (midnight navy + ONE sky-blue accent, Inter Display Bold + Inter SemiBold, persistent STRAW-POLL BOARD HUD of 11 ballot slips,
// split-door cuts with a blue seam). Template from 19 Dec Sara Duterte (BALLOT SHUTTER). Pure function of time.
import * as M from './lib/motion.js';
const { W, H, E, prog, lerp, spring, SPRING, font, text, clamp, TAU } = M;
const TIMING = {"dur": 23.94, "lines": [{"id": "l1", "t0": 0.1, "t1": 1.904, "words": [{"w": "Eleven", "t": 0.13, "key": true, "br": false}, {"w": "votes.", "t": 0.607, "key": false, "br": false}, {"w": "No", "t": 1.18, "key": true, "br": false}, {"w": "winner.", "t": 1.38, "key": true, "br": false}]}, {"id": "l2", "t0": 2.5, "t1": 7.685, "words": [{"w": "For", "t": 2.53, "key": false, "br": false}, {"w": "the", "t": 2.754, "key": false, "br": false}, {"w": "first", "t": 2.979, "key": true, "br": false}, {"w": "time", "t": 3.303, "key": false, "br": false}, {"w": "since", "t": 3.577, "key": false, "br": false}, {"w": "1961,", "t": 3.902, "key": true, "br": false}, {"w": "the", "t": 4.96, "key": false, "br": false}, {"w": "UN", "t": 5.359, "key": true, "br": false}, {"w": "can't", "t": 6.0, "key": false, "br": false}, {"w": "agree", "t": 6.267, "key": false, "br": false}, {"w": "on", "t": 6.582, "key": false, "br": false}, {"w": "its", "t": 6.752, "key": false, "br": false}, {"w": "next", "t": 6.97, "key": false, "br": false}, {"w": "leader.", "t": 7.236, "key": true, "br": false}]}, {"id": "l3", "t0": 8.25, "t1": 11.481, "words": [{"w": "António", "t": 8.28, "key": false, "br": false}, {"w": "Guterres", "t": 8.725, "key": true, "br": false}, {"w": "leaves", "t": 9.288, "key": false, "br": false}, {"w": "on", "t": 9.733, "key": false, "br": false}, {"w": "December", "t": 10.17, "key": false, "br": false}, {"w": "31st.", "t": 10.718, "key": true, "br": false}]}, {"id": "l4", "t0": 12.0, "t1": 15.997, "words": [{"w": "Catherine", "t": 12.03, "key": true, "br": false}, {"w": "Pollard,", "t": 12.581, "key": true, "br": false}, {"w": "from", "t": 13.028, "key": false, "br": false}, {"w": "Guyana,", "t": 13.316, "key": false, "br": false}, {"w": "is", "t": 14.09, "key": false, "br": false}, {"w": "set", "t": 14.276, "key": false, "br": false}, {"w": "to", "t": 14.514, "key": false, "br": false}, {"w": "step", "t": 14.7, "key": false, "br": false}, {"w": "in", "t": 14.992, "key": false, "br": false}, {"w": "as", "t": 15.177, "key": false, "br": false}, {"w": "caretaker.", "t": 15.363, "key": true, "br": false}]}, {"id": "l5", "t0": 16.5, "t1": 19.49, "words": [{"w": "The", "t": 16.53, "key": false, "br": false}, {"w": "last", "t": 16.785, "key": false, "br": false}, {"w": "stand-in,", "t": 17.097, "key": false, "br": false}, {"w": "U", "t": 17.579, "key": true, "br": false}, {"w": "Thant,", "t": 17.721, "key": true, "br": false}, {"w": "stayed", "t": 18.27, "key": false, "br": false}, {"w": "for", "t": 18.642, "key": false, "br": false}, {"w": "ten", "t": 18.865, "key": true, "br": false}, {"w": "years.", "t": 19.088, "key": true, "br": false}]}, {"id": "l6", "t0": 20.25, "t1": 22.236, "words": [{"w": "Like", "t": 20.28, "key": true, "br": false}, {"w": "and", "t": 20.559, "key": false, "br": false}, {"w": "follow", "t": 20.788, "key": true, "br": false}, {"w": "Whyverse", "t": 21.169, "key": true, "br": false}, {"w": "for", "t": 21.652, "key": false, "br": false}, {"w": "more.", "t": 21.881, "key": false, "br": false}]}]};
const PHOTOS = {"sc6": {"src": "img/sc6.jpg", "name": "UN Security Council in session", "credit": "Cancilleria Argentina / CC BY 2.0"}, "sc1": {"src": "img/sc1.jpg", "name": "Security Council chamber, New York", "credit": "Jdforrester / CC BY 4.0"}, "hamm": {"src": "img/hamm.jpg", "name": "Dag Hammarskjöld, UN chief 1953-1961", "credit": "UN/DPI via Wikimedia Commons"}, "unhq": {"src": "img/unhq.jpg", "name": "UN headquarters, New York", "credit": "Wikimedia Commons / CC BY-SA 3.0"}, "sc7": {"src": "img/sc7.jpg", "name": "Security Council chamber", "credit": "MusikAnimal / CC BY-SA 4.0"}, "guterres1": {"src": "img/guterres1.jpg", "name": "António Guterres, 2023", "credit": "Palácio do Planalto / CC BY 2.0"}, "guterres2": {"src": "img/guterres2.jpg", "name": "António Guterres, COP30, 2025", "credit": "Xuthoria / CC BY-SA 4.0"}, "pollard": {"src": "img/pollard.jpg", "name": "Catherine Pollard, from Guyana", "credit": "MFA of Poland / CC BY 3.0 pl"}, "delegates": {"src": "img/delegates.jpg", "name": "UN delegates in New York", "credit": "Matthew TenBruggencate / Unsplash"}, "uthant1": {"src": "img/uthant1.jpg", "name": "U Thant, 1963", "credit": "Jack de Nijs, Anefo / CC BY-SA 3.0 nl"}, "uthant2": {"src": "img/uthant2.jpg", "name": "U Thant, UN chief 1961-1971", "credit": "public domain"}};
const BEAT = {"offset": 0.0013, "period": 0.468766};
const SHOTS = [{"k": "sc6", "t0": 0, "t1": 1.13, "z": [1.0, 1.12], "fx": 0.5, "fy": 0.45, "dark": 0.1, "fit": 0, "tint": 0}, {"k": "sc1", "t0": 1.13, "t1": 2.48, "z": [1.0, 1.1], "fx": 0.45, "fy": 0.55, "dark": 0.1, "fit": 0, "tint": 0}, {"k": "hamm", "t0": 2.48, "t1": 4.702, "z": [1.0, 1.1], "fx": 0.5, "fy": 0.5, "dark": 0.1, "fit": 0, "tint": 0}, {"k": "unhq", "t0": 4.702, "t1": 6.92, "z": [1.0, 1.12], "fx": 0.5, "fy": 0.4, "dark": 0.05, "fit": 0, "tint": 0}, {"k": "sc7", "t0": 6.92, "t1": 8.23, "z": [1.0, 1.1], "fx": 0.5, "fy": 0.5, "dark": 0.15, "fit": 0, "tint": 0}, {"k": "guterres1", "t0": 8.23, "t1": 10.12, "z": [1.0, 1.1], "fx": 0.28, "fy": 0.3, "dark": 0.05, "fit": 0, "tint": 0}, {"k": "guterres2", "t0": 10.12, "t1": 11.98, "z": [1.0, 1.1], "fx": 0.7, "fy": 0.3, "dark": 0.1, "fit": 0, "tint": 0}, {"k": "pollard", "t0": 11.98, "t1": 14.226, "z": [1.0, 1.08], "fx": 0.5, "fy": 0.35, "dark": 0.05, "fit": 1, "tint": 0}, {"k": "delegates", "t0": 14.226, "t1": 16.48, "z": [1.0, 1.12], "fx": 0.5, "fy": 0.5, "dark": 0.2, "fit": 0, "tint": 0}, {"k": "uthant1", "t0": 16.48, "t1": 18.815, "z": [1.0, 1.08], "fx": 0.5, "fy": 0.3, "dark": 0.05, "fit": 0, "tint": 0}, {"k": "uthant2", "t0": 18.815, "t1": 20.0, "z": [1.0, 1.08], "fx": 0.6, "fy": 0.35, "dark": 0.1, "fit": 0, "tint": 0}];
const STATES_IN = [{"at": null, "big": "11 VOTES", "size": 230, "cap": "NO NEW UN LEADER"}, {"at": 1.13, "big": "0 WINNERS", "white": true, "size": 220, "cap": "UN SECURITY COUNCIL · 16 DEC 2026"}, {"at": 2.48, "big": "FIRST SINCE 1961", "size": 150, "cap": "UN SECRETARY-GENERAL RACE"}, {"at": 6.2170000000000005, "big": "9 VOTES + NO VETO", "white": true, "size": 120, "cap": "NEEDED · 5 PERMANENT MEMBERS CAN VETO"}, {"at": 8.23, "big": "DEC 31", "size": 230, "cap": "GUTERRES ENDS 10 YEARS AS UN CHIEF"}, {"at": 11.98, "big": "CARETAKER", "size": 190, "cap": "CATHERINE POLLARD · GUYANA"}, {"at": 15.312999999999999, "big": "2 MONTHS", "white": true, "size": 200, "cap": "FIRST TERM · CAN BE EXTENDED"}, {"at": 16.48, "big": "1961", "size": 230, "cap": "U THANT · ACTING UN CHIEF"}, {"at": 18.814999999999998, "big": "10 YEARS", "white": true, "size": 220, "cap": "U THANT LED THE UN 1961–1971"}];
const C = { bg: '#08101C', bg2: '#0F1E33', ink: '#08101C', acc: '#4FB8F0', accL: '#5CC2F5', accD: '#0B5A93', grey: '#B9C6D6', white: '#FFFFFF' };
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
let IMGS = {}, BG = null; const BLUR = {};

// ---------------------------------------------------------------- STRAW-POLL BOARD: persistent HUD, 11 ballot slips that flip to a crossed "NO" one by one on l1; later a status line
const tTal0 = 0.0, tTal1 = T('winner.') + 0.2;
function hud(ctx, t) {
  if (t >= EC) return;
  ctx.save();
  ctx.fillStyle = 'rgba(8,14,26,0.8)'; M.rrect(ctx, 50, 120, W - 100, 200, 14); ctx.fill();
  ctx.strokeStyle = C.acc; ctx.lineWidth = 3; M.rrect(ctx, 50, 120, W - 100, 200, 14); ctx.stroke();
  text(ctx, 'VOTES FOR NEXT UN CHIEF', 90, 176, font(32, 700, UI), 'rgba(236,242,250,0.95)', 'left', 2);
  const n = t < 0.05 ? 11 : Math.round(11 * E.outCubic(prog(t, 0.1, tTal1)));
  const lab = t < T('Catherine') ? (n + ' / 11 FAILED') : 'CARETAKER NEXT';
  text(ctx, lab, W - 90, 176, font(32, 800, UI), C.acc, 'right', 1);
  const X0 = 112, step = (W - 224) / 10;
  for (let i = 0; i < 11; i++) {
    const x = X0 + i * step, y = 252; const on = i < n;
    const k = on ? (t < 0.05 ? 1 : Math.min(1.12, sp(t, 0.1 + (tTal1 - 0.1) * (i / 11), SPRING.bouncy))) : 0;
    ctx.save(); ctx.translate(x, y);
    ctx.fillStyle = on ? 'rgba(236,242,250,0.95)' : 'rgba(236,242,250,0.14)'; M.rrect(ctx, -30, -38, 60, 76, 8); ctx.fill();
    if (on) { ctx.strokeStyle = C.accD; ctx.lineWidth = 7; ctx.lineCap = 'round'; const q = 18 * Math.min(1, k);
      ctx.beginPath(); ctx.moveTo(-q, -q); ctx.lineTo(q, q); ctx.moveTo(q, -q); ctx.lineTo(-q, q); ctx.stroke(); }
    ctx.restore();
  }
  ctx.restore();
}
// ---------------------------------------------------------------- photos: full-bleed, Ken Burns, METEOR WIPE cuts
function shot(ctx, sh, t) {
    const im = IMGS[sh.k]; if (!im) return;
  const p = prog(t, sh.t0 - 0.3, sh.t1 + 0.3); const z = sh.z[0] * (sh.z[1] / sh.z[0]) ** p;
  if (sh.fit) { ctx.drawImage(BLUR[sh.k], 0, 0, W, H); const sc = Math.min((W - 40) / im.width, 1100 / im.height) * (z / sh.z[0]) ** 0.5, w = im.width * sc, h = im.height * sc;
    ctx.drawImage(im, cx - w / 2, (sh.fy || 0.42) * H - h / 2, w, h); }
  else M.cover(ctx, im, 0, 0, W, H, { fx: sh.fx + (sh.pan || 0) * p, fy: sh.fy, zoom: z });
  if (sh.dark) { ctx.fillStyle = `rgba(8,16,28,${sh.dark})`; ctx.fillRect(0, 0, W, H); }
  if (sh.tint) { ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = 'rgb(255,200,120)'; ctx.fillRect(0, 0, W, H); ctx.restore(); }
}
function grade(ctx) {
  const g = ctx.createLinearGradient(0, H - 860, 0, H); g.addColorStop(0, 'rgba(8,16,28,0)'); g.addColorStop(0.5, 'rgba(8,16,28,0.72)'); g.addColorStop(1, 'rgba(8,16,28,0.96)');
  ctx.fillStyle = g; ctx.fillRect(0, H - 860, W, 860);
  const g4 = ctx.createLinearGradient(0, 800, 0, 1180); g4.addColorStop(0, 'rgba(8,16,28,0)'); g4.addColorStop(0.4, 'rgba(8,16,28,0.4)'); g4.addColorStop(0.8, 'rgba(8,16,28,0.4)'); g4.addColorStop(1, 'rgba(8,16,28,0)'); ctx.fillStyle = g4; ctx.fillRect(0, 800, W, 380);
  const g2 = ctx.createLinearGradient(0, 0, 0, 480); g2.addColorStop(0, 'rgba(8,16,28,0.85)'); g2.addColorStop(0.5, 'rgba(8,16,28,0.45)'); g2.addColorStop(1, 'rgba(8,16,28,0)');
  ctx.fillStyle = g2; ctx.fillRect(0, 0, W, 480);
}
function photos(ctx, t) {
  const i = SHOTS.findIndex((x) => t >= x.t0 && t < x.t1); if (i < 0) return false;
  const cur = SHOTS[i], prev = SHOTS[i - 1];
  const p = prev ? E.inOutCubic(prog(t, cur.t0, cur.t0 + 0.34)) : 1;
  ctx.fillStyle = C.bg; ctx.fillRect(0, 0, W, H);
  if (p < 1) { // CHAMBER DOORS: the new photo sits behind; the old one splits down the middle and both halves slide out sideways, blue seam on the inner edges
    shot(ctx, cur, t); const q = p, off = (W / 2 + 40) * q;
    ctx.save(); ctx.beginPath(); ctx.rect(-off, 0, W / 2, H); ctx.clip(); ctx.translate(-off, 0); shot(ctx, prev, t); ctx.restore();
    ctx.save(); ctx.beginPath(); ctx.rect(W / 2 + off, 0, W / 2, H); ctx.clip(); ctx.translate(off, 0); shot(ctx, prev, t); ctx.restore();
    ctx.fillStyle = C.acc; ctx.fillRect(W / 2 - off - 8, 0, 8, H); ctx.fillRect(W / 2 + off, 0, 8, H);
  } else shot(ctx, cur, t);
  grade(ctx);
  const ph = PHOTOS[cur.k];
  if (ph && ph.name && cur.k !== 'cd') text(ctx, ph.name, s.x + 14, 1515, font(34, 800, UI), C.accL, 'left', 2);
  if (ph && ph.credit) text(ctx, 'Photo: ' + ph.credit, s.x + 14, 1556, font(24, 700, UI), 'rgba(232,236,244,0.85)', 'left');
  return true;
}
// ---------------------------------------------------------------- the card: big value + caption (one text element at a time)
const STATES = STATES_IN.map((x) => ({ ...x, t: x.at === null ? -1 : x.at }));
const state = (t) => { let i = 0; STATES.forEach((x, j) => { if (t >= x.t) i = j; }); return i; };
function card(ctx, t) {
  if (t >= EC) return;
  const i = state(t), S = STATES[i];
  if (S.hide) return;
  const k = i === 0 ? 1 : E.outCubic(prog(t, S.t, S.t + 0.25));
  const top = S.y || 1000;
  const f = M.fitSize(ctx, S.big, 700, D, W - 2 * s.x - 40, S.size || 200);
  const kk = i === 0 ? 1 + 0.06 * M.wobble(t, 2, 4) : 1;
  ctx.save(); ctx.translate(cx, top + 60 + (1 - k) * 50); ctx.scale(kk, kk); ctx.globalAlpha = Math.min(1, k * 1.4); ctx.shadowColor = 'rgba(0,0,0,0.9)'; ctx.shadowBlur = 34;
  text(ctx, S.big, 0, 75 + (f - 200) * 0.3, font(f, 700, D), S.white ? C.white : C.accL, 'center', -2); ctx.restore();
  if (S.x && k > 0) { ctx.save(); ctx.strokeStyle = C.acc; ctx.lineWidth = 18; ctx.lineCap = 'round'; const L = 330 * k; ctx.shadowColor = 'rgba(0,0,0,0.7)'; ctx.shadowBlur = 12; ctx.beginPath(); ctx.moveTo(cx - L, top + 175 - 110 * k); ctx.lineTo(cx + L, top + 65 + 0 * k); ctx.stroke(); ctx.restore(); }
  if (!S.cap) return;
  const ca = i === 0 ? 1 : clamp((t - S.t - 0.12) / 0.22);
  ctx.save(); ctx.globalAlpha = ca; const f2 = M.fitSize(ctx, S.cap, 800, UI, W - 2 * s.x - 60, 46, 0.03);
  ctx.font = font(f2, 800, UI); const cw = ctx.measureText(S.cap).width + 3 * S.cap.length + 44; ctx.fillStyle = 'rgba(8,16,28,0.68)'; M.rrect(ctx, cx - cw / 2, top + 222 - f2 * 0.36 - 34, cw, 68, 12); ctx.fill(); ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 8; text(ctx, S.cap, cx, top + 222, font(f2, 800, UI), C.white, 'center', 3); ctx.restore();
}
// ---------------------------------------------------------------- end card
function endCard(ctx, t) {
  ctx.drawImage(BG, 0, 0);
  const p = E.outCubic(prog(t, EC - 0.05, EC + 0.35)); ctx.save(); M.zoomAbout(ctx, 1.15 - 0.15 * p, cx, H / 2); ctx.globalAlpha = p;
  text(ctx, 'UNITED NATIONS  ·  WHO LEADS NEXT?', cx, 330, font(38, 800, UI), C.accL, 'center', 3);
  text(ctx, 'WHYVERSE', cx, 520, font(150, 700, D), C.white, 'center');
  text(ctx, 'big questions, visual answers', cx, 600, font(40, 800, UI), C.grey, 'center');
  const btn = (lab, x, y, t0, bg, fg) => { const k = pop(t, t0); if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
    ctx.fillStyle = bg; M.rrect(ctx, -200, -70, 400, 140, 70); ctx.fill(); text(ctx, lab, 0, 26, font(70, 800, UI), fg, 'center'); ctx.restore(); };
  btn('LIKE', cx - 220, 790, T('Like'), C.white, C.ink);
  btn('FOLLOW', cx + 220, 790, T('follow'), C.acc, C.ink);
  const k = sp(t, T('more.') + 0.1);
  if (k > 0) { ctx.save(); ctx.globalAlpha = p * Math.min(1, k); ctx.translate(cx, 1010 + (1 - k) * 40);
    ctx.fillStyle = 'rgba(255,255,255,0.06)'; M.rrect(ctx, -470, -80, 940, 190, 20); ctx.fill(); ctx.strokeStyle = C.acc; ctx.lineWidth = 4; ctx.stroke();
    ctx.save(); ctx.translate(-390, 14); ctx.fillStyle = C.acc; ctx.fillRect(-40, -26, 80, 52); ctx.strokeStyle = C.bg; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(-40, -26); ctx.lineTo(0, 6); ctx.lineTo(40, -26); ctx.stroke(); ctx.restore();
    text(ctx, 'Send this to the friend who', 50, -4, font(44, 800, UI), C.white, 'center');
    text(ctx, 'should run the UN', 50, 56, font(42, 800, UI), C.accL, 'center');
    ctx.restore(); }
  text(ctx, 'Sources: AP · Reuters · Irish Times · UN', cx, 1545, font(25, 700, UI), 'rgba(180,190,208,0.9)', 'center');
  ctx.restore();
}
// ---------------------------------------------------------------- fixed subtitle bar (lower third), phrase chunks, never moves
const CHUNKS = (() => {
  const out = [];
  for (const L of TIMING.lines) {
    const sents = []; let cur = [];
    L.words.forEach((w) => { cur.push(w); if (w.br || (/[.!?]$/.test(w.w) && w.w.length > 2) || (/,$/.test(w.w) && cur.length >= 3)) { sents.push(cur); cur = []; } }); if (cur.length) sents.push(cur);
    for (const S of sents) { const n = Math.ceil(S.length / 7), per = Math.ceil(S.length / n);
      for (let i = 0; i < S.length; i += per) out.push({ t0: Math.max(0, S[i].t - 0.08) * (out.length ? 1 : 0), words: S.slice(i, i + per) }); }
  }
  for (let i = out.length - 1; i > 0; i--) { const c = out[i], p = out[i - 1];
    const sameLine = TIMING.lines.some((l) => l.words.includes(c.words[0]) && l.words.includes(p.words[0]));
    if (c.words.length <= 2 && sameLine && !p.words[p.words.length - 1].br && p.words.length + c.words.length <= 6) { p.words = p.words.concat(c.words); out.splice(i, 1); } }
  out.forEach((c, i) => { const L = TIMING.lines.find((l) => l.words.includes(c.words[c.words.length - 1]));
    const next = out[i + 1]; c.t1 = next ? Math.min(next.t0, L.t1 + 0.7) : Math.min(END, L.t1 + 0.9); });
  return out;
})();
function subtitles(ctx, t) {
  const c = CHUNKS.find((x) => t >= x.t0 && t < x.t1); if (!c) return;
  const gap = 16, maxW = s.w - 100; let fs = 58, widths, lines;
  for (; fs >= 40; fs -= 2) { ctx.font = font(fs, 800, UI);
    widths = c.words.map((w) => ctx.measureText(w.w).width);
    const total = widths.reduce((a, b) => a + b, 0) + gap * (c.words.length - 1);
    lines = [[0, c.words.length]]; let bd = total;
    if (total > maxW) { let best = 1; bd = 1e9; for (let k = 1; k < c.words.length; k++) { const a = widths.slice(0, k).reduce((p, q) => p + q, 0) + gap * (k - 1);
        const b = total - a - gap; const d = Math.max(a, b); if (d < bd) { bd = d; best = k; } } lines = [[0, best], [best, c.words.length]]; }
    if (bd <= maxW) break; }
  const lh = 72, h = lines.length * lh + 40;
  ctx.fillStyle = 'rgba(8,16,28,0.9)'; M.rrect(ctx, cx - 425, BAR_Y - h / 2, 850, h, 18); ctx.fill();
  lines.forEach(([a, b], li) => {
    const lw = widths.slice(a, b).reduce((p, q) => p + q, 0) + gap * (b - a - 1); let x = cx - lw / 2;
    const y = BAR_Y - h / 2 + 20 + lh * li + 52;
    for (let i = a; i < b; i++) { const w = c.words[i]; ctx.fillStyle = w.key ? C.accL : C.white; ctx.textAlign = 'left'; ctx.fillText(w.w, x, y); x += widths[i] + gap; }
  });
}
const CUT = (t) => [B(t), 'cut', 'whoosh', { len: 0.3, from: 1400, to: 500 }];
const TICK = (t) => [B(t), 'value', 'tick'];
const HITS = [
  [B(0.03), 'hook', 'thud'],
  ...SHOTS.slice(1).filter((x, i) => Math.abs(SHOTS[i].t1 - x.t0) < 0.01).map((x) => CUT(x.t0)),
  ...STATES.slice(1).filter((x) => !x.hide && !SHOTS.some((sh) => Math.abs(sh.t0 - x.t) < 0.15)).map((x) => TICK(x.t)),
  ...[2,4,6,8,10].map((i) => [B(0.1 + (tTal1 - 0.1) * (i / 11)), 'slip' + i, 'tick']), [B(tTal1), 'tally', 'pop'],
  [B(EC - 0.05), 'end', 'whoosh', { len: 0.3, from: 500, to: 1300 }], [B(T('Like')), 'LIKE', 'click'], [B(T('follow')), 'FOLLOW', 'pop'], [B(T('more.') + 0.1), 'send', 'click'],
];
const images = {}; for (const k of Object.keys(PHOTOS)) if (PHOTOS[k].src) images[k] = PHOTOS[k].src;
M.film({
  fonts: [font(40, 700, D), font(40, 800, UI)], samples: 5, images, hits: HITS,
  init(ctx, IMG) { IMGS = IMG;
    for (const sh of SHOTS) if (sh.fit && IMG[sh.k]) { const c = document.createElement('canvas'); c.width = W / 4; c.height = H / 4; const d = c.getContext('2d'); d.filter = 'blur(14px) brightness(0.55)';
      const im = IMG[sh.k], sc = Math.max(c.width / im.width, c.height / im.height) * 1.2; d.drawImage(im, c.width / 2 - (im.width * sc) / 2, c.height / 2 - (im.height * sc) / 2, im.width * sc, im.height * sc); BLUR[sh.k] = c; }
    BG = document.createElement('canvas'); BG.width = W; BG.height = H; const d = BG.getContext('2d');
    const g = d.createLinearGradient(0, 0, 0, H); g.addColorStop(0, C.bg); g.addColorStop(1, C.bg2); d.fillStyle = g; d.fillRect(0, 0, W, H);
    const r = d.createRadialGradient(cx, 700, 40, cx, 700, 900); r.addColorStop(0, 'rgba(79,184,240,0.18)'); r.addColorStop(1, 'rgba(79,184,240,0)'); d.fillStyle = r; d.fillRect(0, 0, W, H);
    for (let i = 0; i < 220; i++) { d.fillStyle = `rgba(255,255,255,${0.1 + 0.5 * M.hash01(i, 77)})`; d.fillRect(M.hash01(i, 71) * W, M.hash01(i, 73) * H, 2.5, 2.5); } },
  draw(ctx, u, t) {
    if (t < EC) {
      if (!photos(ctx, t)) ctx.drawImage(BG, 0, 0);
      hud(ctx, t); card(ctx, t);
    } else endCard(ctx, t);
    subtitles(ctx, t);
  },
});
