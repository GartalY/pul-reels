// "First ever: the Philippines removes its vice president, Sara Duterte" — Whyverse 19:00 Baku Short, Sat 19 Dec 2026 (trend, political: neutral).
// Look: BALLOT SHUTTER (charcoal + one Philippine-sun yellow accent, Inter Display Bold, persistent SENATE TALLY HUD of 20 seats, 5-slat shutter cuts).
// was: "HBO's new Harry Potter premieres — guess how long the series will take" — Whyverse 19:00 Baku Short, Fri 18 Dec 2026 (GUESS format).
// Look: OWL-POST NIGHT (ink-indigo + one frost-blue accent, Lora display serif, persistent SEASON SHELF HUD of 7 book spines, OWL-POST SLIDE cuts,
// 3-2-1 ring countdown). Facts: CBS News 17 Dec, Variety 16/17 Dec, GamesRadar 7 Dec. Template from 17 Dec MacKenzie Scott. Pure function of time.
import * as M from './lib/motion.js';
const { W, H, E, prog, lerp, spring, SPRING, font, text, clamp, TAU } = M;
const TIMING = {"dur": 27.44, "lines": [{"id": "l1", "t0": 0.1, "t1": 5.144, "words": [{"w": "For", "t": 0.13, "key": false, "br": false}, {"w": "the", "t": 0.385, "key": false, "br": false}, {"w": "first", "t": 0.64, "key": true, "br": false}, {"w": "time", "t": 1.009, "key": false, "br": false}, {"w": "ever,", "t": 1.321, "key": true, "br": false}, {"w": "the", "t": 1.652, "key": false, "br": false}, {"w": "Philippines", "t": 1.908, "key": false, "br": false}, {"w": "removed", "t": 2.616, "key": false, "br": false}, {"w": "its", "t": 3.098, "key": false, "br": false}, {"w": "vice", "t": 3.353, "key": false, "br": false}, {"w": "president:", "t": 3.665, "key": false, "br": false}, {"w": "Sara", "t": 4.281, "key": true, "br": false}, {"w": "Duterte.", "t": 4.592, "key": true, "br": false}]}, {"id": "l2", "t0": 5.75, "t1": 8.148, "words": [{"w": "The", "t": 5.78, "key": false, "br": false}, {"w": "Senate", "t": 5.991, "key": false, "br": false}, {"w": "voted", "t": 6.343, "key": false, "br": false}, {"w": "fifteen", "t": 6.648, "key": true, "br": false}, {"w": "to", "t": 7.046, "key": false, "br": false}, {"w": "four", "t": 7.211, "key": true, "br": false}, {"w": "on", "t": 7.469, "key": false, "br": false}, {"w": "Thursday.", "t": 7.633, "key": false, "br": false}]}, {"id": "l3", "t0": 8.75, "t1": 11.782, "words": [{"w": "The", "t": 8.78, "key": false, "br": false}, {"w": "charge:", "t": 9.054, "key": false, "br": false}, {"w": "unexplained", "t": 9.531, "key": true, "br": false}, {"w": "wealth.", "t": 10.291, "key": true, "br": false}, {"w": "She", "t": 10.769, "key": false, "br": false}, {"w": "denies", "t": 11.043, "key": true, "br": false}, {"w": "it.", "t": 11.499, "key": false, "br": false}]}, {"id": "l4", "t0": 12.25, "t1": 16.66, "words": [{"w": "Before", "t": 12.28, "key": false, "br": false}, {"w": "her,", "t": 12.74, "key": false, "br": false}, {"w": "only", "t": 13.038, "key": false, "br": false}, {"w": "one", "t": 13.376, "key": true, "br": false}, {"w": "official", "t": 13.652, "key": false, "br": false}, {"w": "was", "t": 14.235, "key": false, "br": false}, {"w": "ever", "t": 14.512, "key": false, "br": false}, {"w": "convicted:", "t": 14.849, "key": false, "br": false}, {"w": "a", "t": 15.516, "key": false, "br": false}, {"w": "chief", "t": 15.669, "key": true, "br": false}, {"w": "justice.", "t": 16.068, "key": true, "br": false}]}, {"id": "l5", "t0": 17.25, "t1": 19.29, "words": [{"w": "Now", "t": 17.28, "key": false, "br": false}, {"w": "she", "t": 17.483, "key": false, "br": false}, {"w": "is", "t": 17.686, "key": false, "br": false}, {"w": "barred", "t": 17.844, "key": true, "br": false}, {"w": "from", "t": 18.182, "key": false, "br": false}, {"w": "office", "t": 18.43, "key": false, "br": false}, {"w": "for", "t": 18.769, "key": false, "br": false}, {"w": "life,", "t": 18.972, "key": true, "br": false}]}, {"id": "l6", "t0": 19.75, "t1": 22.843, "words": [{"w": "and", "t": 19.78, "key": false, "br": false}, {"w": "her", "t": 20.016, "key": false, "br": false}, {"w": "bid", "t": 20.253, "key": false, "br": false}, {"w": "for", "t": 20.489, "key": false, "br": false}, {"w": "president", "t": 20.725, "key": false, "br": false}, {"w": "in", "t": 21.277, "key": false, "br": false}, {"w": "2028", "t": 21.46, "key": true, "br": false}, {"w": "is", "t": 22.301, "key": false, "br": false}, {"w": "over.", "t": 22.484, "key": true, "br": false}]}, {"id": "l7", "t0": 23.75, "t1": 25.736, "words": [{"w": "Like", "t": 23.78, "key": true, "br": false}, {"w": "and", "t": 24.06, "key": false, "br": false}, {"w": "follow", "t": 24.29, "key": true, "br": false}, {"w": "Whyverse", "t": 24.672, "key": true, "br": false}, {"w": "for", "t": 25.156, "key": false, "br": false}, {"w": "more.", "t": 25.386, "key": false, "br": false}]}]};
const PHOTOS = {"sd_dfa": {"src": "img/sd_dfa.jpg", "name": "Vice President Sara Duterte, 2022", "credit": "Philippine DFA / public domain"}, "flagmuseum": {"src": "img/flagmuseum.jpg", "name": "Manila", "credit": "angela victorio / Unsplash"}, "sd_oath2": {"src": "img/sd_oath2.jpg", "name": "Sara Duterte takes office, June 2022", "credit": "City Government of Davao / public domain"}, "mace": {"src": "img/mace.jpg", "name": "The Philippine Senate mace", "credit": "Congress of the Philippines / public domain"}, "peso": {"src": "img/peso.jpg", "name": "", "credit": "ethan / Unsplash"}, "sd_2009": {"src": "img/sd_2009.jpg", "name": "Sara Duterte, 2009", "credit": "George Parrilla / CC BY 2.0"}, "cj2": {"src": "img/cj2.jpg", "name": "Supreme Court of the Philippines, 2012", "credit": "Ramon FVelasquez / CC BY-SA 3.0"}, "corona": {"src": "img/corona.jpg", "name": "Renato Corona (right), 2010", "credit": "Malacañang Photo / public domain"}, "sd_inaug": {"src": "img/sd_inaug.jpg", "name": "Inauguration day, 30 June 2022", "credit": "Avito Dalan, PNA / public domain"}, "sd_oath3": {"src": "img/sd_oath3.jpg", "name": "Sara Duterte and Bongbong Marcos, 2022", "credit": "City Government of Davao / public domain"}, "flagwave": {"src": "img/flagwave.jpg", "name": "", "credit": "engin akyurt / Unsplash"}};
const BEAT = {"offset": 0.00084, "period": 0.625022};
const SHOTS = [{"k": "sd_dfa", "t0": 0, "t1": 2.566, "z": [1.0, 1.12], "fx": 0.5, "fy": 0.28, "dark": 0.05, "fit": 0, "tint": 0}, {"k": "flagmuseum", "t0": 2.566, "t1": 4.231, "z": [1.0, 1.12], "fx": 0.3, "fy": 0.45, "dark": 0.15, "fit": 0, "tint": 0}, {"k": "sd_oath2", "t0": 4.231, "t1": 5.73, "z": [1.0, 1.1], "fx": 0.5, "fy": 0.4, "dark": 0.1, "fit": 0, "tint": 0}, {"k": "mace", "t0": 5.73, "t1": 8.73, "z": [1.0, 1.1], "fx": 0.5, "fy": 0.4, "dark": 0.25, "fit": 0, "tint": 0}, {"k": "peso", "t0": 8.73, "t1": 10.719, "z": [1.0, 1.12], "fx": 0.5, "fy": 0.55, "dark": 0.35, "fit": 0, "tint": 0}, {"k": "sd_2009", "t0": 10.719, "t1": 12.23, "z": [1.0, 1.1], "fx": 0.2, "fy": 0.35, "dark": 0.1, "fit": 0, "tint": 0}, {"k": "cj2", "t0": 12.23, "t1": 14.462, "z": [1.0, 1.12], "fx": 0.5, "fy": 0.4, "dark": 0.2, "fit": 0, "tint": 0}, {"k": "corona", "t0": 14.462, "t1": 17.23, "z": [1.0, 1.06], "fx": 0.5, "fy": 0.42, "dark": 0.1, "fit": 1, "tint": 0}, {"k": "sd_inaug", "t0": 17.23, "t1": 19.73, "z": [1.0, 1.1], "fx": 0.44, "fy": 0.35, "dark": 0.1, "fit": 0, "tint": 0}, {"k": "sd_oath3", "t0": 19.73, "t1": 21.41, "z": [1.0, 1.06], "fx": 0.5, "fy": 0.45, "dark": 0.15, "fit": 1, "tint": 0}, {"k": "flagwave", "t0": 21.41, "t1": 23.5, "z": [1.0, 1.12], "fx": 0.35, "fy": 0.5, "dark": 0.35, "fit": 0, "tint": 0}];
const STATES_IN = [{"at": null, "big": "FIRST EVER", "size": 200, "cap": "SARA DUTERTE · VICE PRESIDENT REMOVED"}, {"at": 2.5660000000000003, "big": "REMOVED", "white": true, "size": 200, "cap": "BY IMPEACHMENT · 17 DEC 2026"}, {"at": 4.231, "big": "SARA DUTERTE", "size": 150, "cap": "VICE PRESIDENT SINCE 2022"}, {"at": 5.73, "hide": true}, {"at": 7.511, "big": "15 – 4", "size": 230, "cap": "SENATE VOTE · 1 ABSTAINED"}, {"at": 8.73, "big": "UNEXPLAINED WEALTH", "white": true, "size": 120, "cap": "THE ONE CHARGE LEFT AT TRIAL"}, {"at": 10.719, "big": "SHE DENIES IT", "size": 150, "cap": "SHE CALLS THE TRIAL POLITICAL"}, {"at": 12.23, "big": "ONLY 1 BEFORE", "white": true, "size": 160, "cap": "CONVICTED BY THE SENATE"}, {"at": 15.619, "big": "2012", "size": 230, "cap": "CHIEF JUSTICE RENATO CORONA"}, {"at": 17.23, "big": "BARRED FOR LIFE", "size": 140, "cap": "FROM ANY PUBLIC OFFICE"}, {"at": 19.73, "big": "2028", "white": true, "size": 240, "x": true, "cap": "HER PRESIDENTIAL BID ENDS"}];
const C = { bg: '#0E0E10', bg2: '#1A1A1E', ink: '#0E0E10', acc: '#FFC72C', accL: '#FFC72C', grey: '#C9C9C4', white: '#FFFFFF' };
const D = 'Display', UI = 'UI';
const s = M.FORMAT.safe, cx = W / 2;
const sp = (t, t0, cfg = SPRING.snappy) => (t < t0 ? 0 : spring(t - t0, cfg));
const pop = (t, t0) => Math.min(1.06, sp(t, t0, SPRING.bouncy));
const T = (w, n = 0) => { const m = TIMING.lines.flatMap((l) => l.words).filter((x) => x.w === w); return m[n] ? m[n].t : 0; };
const LT = (id) => TIMING.lines.find((l) => l.id === id);
const END = TIMING.dur;
const B = (t) => (t - BEAT.offset) / BEAT.period;
const BAR_Y = 1390;
const EC = LT('l7').t0 - 0.25;
let IMGS = {}, BG = null; const BLUR = {};

// ---------------------------------------------------------------- SENATE TALLY: persistent HUD, 20 senators present; fills 15 GUILTY (sun yellow) / 4 / 1 on l2, "14 NEEDED" marker
const tTal0 = T('voted') - 0.05, tTal1 = T('four') + 0.25;
function hud(ctx, t) {
  if (t >= EC) return;
  ctx.save();
  ctx.fillStyle = 'rgba(14,14,16,0.78)'; M.rrect(ctx, 50, 120, W - 100, 210, 14); ctx.fill();
  ctx.fillStyle = C.acc; ctx.fillRect(50, 120, 10, 210);
  const n = Math.round(20 * E.outCubic(prog(t, tTal0, tTal1)));
  const g = Math.min(15, n), nn = Math.max(0, Math.min(4, n - 15)), ab = n >= 20 ? 1 : 0;
  text(ctx, 'PHILIPPINE SENATE VOTE', 100, 178, font(36, 700, UI), 'rgba(240,240,236,0.95)', 'left', 2);
  if (n > 0) { const k = t >= tTal1 ? pop(t, tTal1) : 1; ctx.save(); ctx.translate(W - 100, 168); ctx.scale(k, k); text(ctx, g + '\u2013' + nn, 0, 18, font(58, 700, D), C.acc, 'right'); ctx.restore(); }
  const X0 = 120, step = (W - 240) / 19;
  for (let i = 0; i < 20; i++) {
    const x = X0 + i * step, y = 262; let col = 'rgba(240,240,236,0.13)', r = 17;
    if (i < g) col = C.acc; else if (i >= 15 && i < 15 + nn) col = '#F0F0EC'; else if (i === 19 && ab) col = 'rgba(240,240,236,0.45)';
    const on = (i < n); const k = on ? Math.min(1.15, sp(t, tTal0 + (tTal1 - tTal0) * (i / 20), SPRING.bouncy)) : 1;
    ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y, r * (on ? k : 0.8), 0, TAU); ctx.fill();
  }
  // 14 needed marker between seat 14 and 15
  const mx = X0 + 13.5 * step; ctx.strokeStyle = 'rgba(240,240,236,0.8)'; ctx.lineWidth = 3; ctx.setLineDash([6, 6]); ctx.beginPath(); ctx.moveTo(mx, 236); ctx.lineTo(mx, 300); ctx.stroke(); ctx.setLineDash([]);
  text(ctx, '14 NEEDED', mx, 322, font(26, 700, UI), 'rgba(240,240,236,0.85)', 'center', 2);
  ctx.restore();
}
// ---------------------------------------------------------------- photos: full-bleed, Ken Burns, METEOR WIPE cuts
function shot(ctx, sh, t) {
    const im = IMGS[sh.k]; if (!im) return;
  const p = prog(t, sh.t0 - 0.3, sh.t1 + 0.3); const z = sh.z[0] * (sh.z[1] / sh.z[0]) ** p;
  if (sh.fit) { ctx.drawImage(BLUR[sh.k], 0, 0, W, H); const sc = Math.min((W - 40) / im.width, 1100 / im.height) * (z / sh.z[0]) ** 0.5, w = im.width * sc, h = im.height * sc;
    ctx.drawImage(im, cx - w / 2, (sh.fy || 0.42) * H - h / 2, w, h); }
  else M.cover(ctx, im, 0, 0, W, H, { fx: sh.fx + (sh.pan || 0) * p, fy: sh.fy, zoom: z });
  if (sh.dark) { ctx.fillStyle = `rgba(14,14,16,${sh.dark})`; ctx.fillRect(0, 0, W, H); }
  if (sh.tint) { ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = 'rgb(255,200,120)'; ctx.fillRect(0, 0, W, H); ctx.restore(); }
}
function grade(ctx) {
  const g = ctx.createLinearGradient(0, H - 860, 0, H); g.addColorStop(0, 'rgba(14,14,16,0)'); g.addColorStop(0.5, 'rgba(14,14,16,0.72)'); g.addColorStop(1, 'rgba(14,14,16,0.96)');
  ctx.fillStyle = g; ctx.fillRect(0, H - 860, W, 860);
  const g4 = ctx.createLinearGradient(0, 800, 0, 1180); g4.addColorStop(0, 'rgba(14,14,16,0)'); g4.addColorStop(0.4, 'rgba(14,14,16,0.4)'); g4.addColorStop(0.8, 'rgba(14,14,16,0.4)'); g4.addColorStop(1, 'rgba(14,14,16,0)'); ctx.fillStyle = g4; ctx.fillRect(0, 800, W, 380);
  const g2 = ctx.createLinearGradient(0, 0, 0, 480); g2.addColorStop(0, 'rgba(14,14,16,0.85)'); g2.addColorStop(0.5, 'rgba(14,14,16,0.45)'); g2.addColorStop(1, 'rgba(14,14,16,0)');
  ctx.fillStyle = g2; ctx.fillRect(0, 0, W, 480);
}
function photos(ctx, t) {
  const i = SHOTS.findIndex((x) => t >= x.t0 && t < x.t1); if (i < 0) return false;
  const cur = SHOTS[i], prev = SHOTS[i - 1];
  const p = prev ? E.inOutCubic(prog(t, cur.t0, cur.t0 + 0.34)) : 1;
  ctx.fillStyle = C.bg; ctx.fillRect(0, 0, W, H);
  if (p < 1) { // BALLOT SHUTTER: the new photo arrives as 5 vertical slats dropping in, staggered left to right; the old photo stays under it
    shot(ctx, prev, t); const NSL = 5, sw = W / NSL;
    for (let j = 0; j < NSL; j++) { const q = E.outCubic(clamp((prog(t, cur.t0, cur.t0 + 0.34) * 1.6 - j * 0.15))); if (q <= 0) continue;
      ctx.save(); ctx.beginPath(); ctx.rect(j * sw, 0, sw + 1, H * q); ctx.clip(); shot(ctx, cur, t); ctx.restore();
      if (q < 1) { ctx.fillStyle = C.acc; ctx.fillRect(j * sw, H * q - 8, sw + 1, 8); } }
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
  const top = S.y || 880;
  const f = M.fitSize(ctx, S.big, 700, D, W - 2 * s.x - 40, S.size || 200);
  const kk = i === 0 ? 1 + 0.06 * M.wobble(t, 2, 4) : 1;
  ctx.save(); ctx.translate(cx, top + 60 + (1 - k) * 50); ctx.scale(kk, kk); ctx.globalAlpha = Math.min(1, k * 1.4); ctx.shadowColor = 'rgba(0,0,0,0.9)'; ctx.shadowBlur = 34;
  text(ctx, S.big, 0, 75 + (f - 200) * 0.3, font(f, 700, D), S.white ? C.white : C.accL, 'center', -2); ctx.restore();
  if (S.x && k > 0) { ctx.save(); ctx.strokeStyle = C.acc; ctx.lineWidth = 18; ctx.lineCap = 'round'; const L = 330 * k; ctx.shadowColor = 'rgba(0,0,0,0.7)'; ctx.shadowBlur = 12; ctx.beginPath(); ctx.moveTo(cx - L, top + 175 - 110 * k); ctx.lineTo(cx + L, top + 65 + 0 * k); ctx.stroke(); ctx.restore(); }
  if (!S.cap) return;
  const ca = i === 0 ? 1 : clamp((t - S.t - 0.12) / 0.22);
  ctx.save(); ctx.globalAlpha = ca; const f2 = M.fitSize(ctx, S.cap, 800, UI, W - 2 * s.x - 60, 46, 0.03);
  ctx.font = font(f2, 800, UI); const cw = ctx.measureText(S.cap).width + 3 * S.cap.length + 44; ctx.fillStyle = 'rgba(14,14,16,0.68)'; M.rrect(ctx, cx - cw / 2, top + 222 - f2 * 0.36 - 34, cw, 68, 12); ctx.fill(); ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 8; text(ctx, S.cap, cx, top + 222, font(f2, 800, UI), C.white, 'center', 3); ctx.restore();
}
// ---------------------------------------------------------------- end card
function endCard(ctx, t) {
  ctx.drawImage(BG, 0, 0);
  const p = E.outCubic(prog(t, EC - 0.05, EC + 0.35)); ctx.save(); M.zoomAbout(ctx, 1.15 - 0.15 * p, cx, H / 2); ctx.globalAlpha = p;
  text(ctx, 'SARA DUTERTE  ·  PHILIPPINES', cx, 330, font(38, 800, UI), C.accL, 'center', 3);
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
    text(ctx, 'follows world politics', 50, 56, font(42, 800, UI), C.accL, 'center');
    ctx.restore(); }
  text(ctx, 'Sources: AP · Al Jazeera · Inquirer', cx, 1545, font(25, 700, UI), 'rgba(180,190,208,0.9)', 'center');
  ctx.restore();
}
// ---------------------------------------------------------------- fixed subtitle bar (lower third), phrase chunks, never moves
const CHUNKS = (() => {
  const out = [];
  for (const L of TIMING.lines) {
    const sents = []; let cur = [];
    L.words.forEach((w) => { cur.push(w); if (w.br || (/[.!?]$/.test(w.w) && w.w.length > 2) || (/,$/.test(w.w) && cur.length >= 3)) { sents.push(cur); cur = []; } }); if (cur.length) sents.push(cur);
    for (const S of sents) { const n = Math.ceil(S.length / 6), per = Math.ceil(S.length / n);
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
  ctx.fillStyle = 'rgba(14,14,16,0.9)'; M.rrect(ctx, cx - 425, BAR_Y - h / 2, 850, h, 18); ctx.fill();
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
  ...[0,5,10,15,19].map((i) => [B(tTal0 + (tTal1 - tTal0) * (i / 20)), 'seat' + i, 'tick']), [B(tTal1), 'tally', 'pop'],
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
    const r = d.createRadialGradient(cx, 700, 40, cx, 700, 900); r.addColorStop(0, 'rgba(120,170,255,0.16)'); r.addColorStop(1, 'rgba(120,170,255,0)'); d.fillStyle = r; d.fillRect(0, 0, W, H);
    for (let i = 0; i < 220; i++) { d.fillStyle = `rgba(255,255,255,${0.1 + 0.5 * M.hash01(i, 77)})`; d.fillRect(M.hash01(i, 71) * W, M.hash01(i, 73) * H, 2.5, 2.5); } },
  draw(ctx, u, t) {
    if (t < EC) {
      if (!photos(ctx, t)) ctx.drawImage(BG, 0, 0);
      hud(ctx, t); card(ctx, t);
    } else endCard(ctx, t);
    subtitles(ctx, t);
  },
});
