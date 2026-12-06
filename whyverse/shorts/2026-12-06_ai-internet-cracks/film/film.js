// "Two AI labs found cracks in the math protecting the internet" — Whyverse 19:00 Baku Short, Sun 6 Dec 2026 (trend, tech). Pure function of time.
// Facts: OpenAI + Anthropic joint statement, Sat 5 Dec 2026: researchers testing unreleased models separately found "weaknesses in some of the
// cryptography that protects the internet"; the weaknesses are in the underlying mathematics and have always existed; algorithms not named; NIST
// post-quantum standards unaffected; both move their own systems to post-quantum crypto in the first half of 2027 (anthropic.com joint statement;
// Newzino 5 Dec; US News America briefing 6 Dec). NSA warning 2 Dec; NSA + CISA + ONCD: "not immediate and widespread" (Newzino; trend scout/THN).
// Look: CIPHER CRACK — charcoal + ONE amber accent; CRACK-SPLIT cuts (photo A splits along a jagged amber crack, halves slide apart over B);
// big words DECODE from scrambled cipher glyphs; a code-drawn padlock badge cracks a little more with each beat, then a new lock snaps shut.
// (Yesterday: pool lanes blue/yellow lane whips; 4 Dec market terminal green/red zoom-punch.)
import * as M from './lib/motion.js';
const { W, H, E, prog, lerp, spring, SPRING, font, text, clamp, TAU } = M;

const TIMING = {"dur": 26.99, "lines": [{"id": "l1", "t0": 0.1, "t1": 4.186, "words": [{"w": "Two", "t": 0.13, "key": false, "br": false}, {"w": "AI", "t": 0.4, "key": true, "br": false}, {"w": "labs", "t": 0.61, "key": false, "br": false}, {"w": "found", "t": 0.939, "key": false, "br": false}, {"w": "cracks", "t": 1.329, "key": true, "br": true}, {"w": "in", "t": 1.778, "key": false, "br": false}, {"w": "the", "t": 1.988, "key": false, "br": false}, {"w": "math", "t": 2.258, "key": true, "br": false}, {"w": "protecting", "t": 2.588, "key": false, "br": false}, {"w": "the", "t": 3.277, "key": false, "br": false}, {"w": "internet.", "t": 3.547, "key": true, "br": false}]}, {"id": "l2", "t0": 4.75, "t1": 8.91, "words": [{"w": "OpenAI", "t": 4.78, "key": true, "br": false}, {"w": "and", "t": 5.287, "key": false, "br": false}, {"w": "Anthropic", "t": 5.592, "key": true, "br": false}, {"w": "say", "t": 6.303, "key": false, "br": false}, {"w": "unreleased", "t": 6.607, "key": true, "br": false}, {"w": "models", "t": 7.385, "key": false, "br": false}, {"w": "spotted", "t": 7.893, "key": false, "br": false}, {"w": "them.", "t": 8.468, "key": false, "br": false}]}, {"id": "l3", "t0": 9.5, "t1": 11.075, "words": [{"w": "Which", "t": 9.53, "key": false, "br": false}, {"w": "locks?", "t": 9.862, "key": true, "br": false}, {"w": "They", "t": 10.213, "key": false, "br": false}, {"w": "won't", "t": 10.494, "key": true, "br": false}, {"w": "say.", "t": 10.775, "key": false, "br": false}]}, {"id": "l4", "t0": 11.75, "t1": 14.756, "words": [{"w": "US", "t": 11.78, "key": false, "br": false}, {"w": "agencies", "t": 12.014, "key": false, "br": false}, {"w": "say", "t": 12.649, "key": false, "br": true}, {"w": "it's", "t": 12.949, "key": false, "br": false}, {"w": "no", "t": 13.25, "key": false, "br": false}, {"w": "immediate", "t": 13.484, "key": true, "br": false}, {"w": "threat.", "t": 14.185, "key": false, "br": false}]}, {"id": "l5", "t0": 15.25, "t1": 18.877, "words": [{"w": "Both", "t": 15.28, "key": false, "br": false}, {"w": "labs", "t": 15.646, "key": false, "br": false}, {"w": "switch", "t": 16.012, "key": false, "br": true}, {"w": "to", "t": 16.511, "key": false, "br": false}, {"w": "new", "t": 16.744, "key": true, "br": false}, {"w": "locks", "t": 17.044, "key": true, "br": false}, {"w": "by", "t": 17.476, "key": false, "br": false}, {"w": "mid-2027.", "t": 17.709, "key": true, "br": false}]}, {"id": "l6", "t0": 19.5, "t1": 21.155, "words": [{"w": "Those", "t": 19.53, "key": false, "br": false}, {"w": "cracks", "t": 19.832, "key": true, "br": false}, {"w": "were", "t": 20.18, "key": false, "br": false}, {"w": "always", "t": 20.435, "key": true, "br": false}, {"w": "there.", "t": 20.783, "key": false, "br": false}]}, {"id": "l7", "t0": 22.0, "t1": 23.986, "words": [{"w": "Like", "t": 22.03, "key": true, "br": false}, {"w": "and", "t": 22.31, "key": false, "br": false}, {"w": "follow", "t": 22.54, "key": true, "br": false}, {"w": "Whyverse", "t": 22.922, "key": true, "br": false}, {"w": "for", "t": 23.406, "key": false, "br": false}, {"w": "more.", "t": 23.636, "key": false, "br": false}]}]};
const PHOTOS = {"crack": {"src": "img/2026-12-06_W_crack.jpg", "credit": "Thomas Dumortier / Unsplash"}, "chalk": {"src": "img/2026-12-06_W_chalk.jpg", "credit": "Arno Senoner / Unsplash"}, "phone": {"src": "img/2026-12-06_W_phone.jpg", "credit": "Darya Ezerskaya / Unsplash"}, "altman": {"src": "img/2026-12-06_W_altman.jpg", "credit": "Village Global / CC BY 2.0"}, "amodei": {"src": "img/2026-12-06_W_amodei.jpg", "credit": "TechCrunch / CC BY 2.0"}, "servers": {"src": "img/2026-12-06_W_servers.jpg", "credit": "Matthieu Beaumont / Unsplash"}, "padlock": {"src": "img/2026-12-06_W_padlock.jpg", "credit": "Philipp Deus / Unsplash"}, "nsa": {"src": "img/2026-12-06_W_nsa.jpg", "credit": "NSA / public domain"}, "code": {"src": "img/2026-12-06_W_code.jpg", "credit": "Markus Spiske / Unsplash"}, "ibmq": {"src": "img/2026-12-06_W_ibmq.jpg", "credit": "Lars Ploughman / CC BY-SA 2.0"}, "rusty": {"src": "img/2026-12-06_W_rusty.jpg", "credit": "Ower Yonder / Unsplash"}};
const BEAT = {"offset": 0.00113, "period": 0.681834};
const SHOTS = [{"k": "crack", "t0": 0, "t1": 2.2, "z": [1.0, 1.14], "fx": 0.5, "fy": 0.5}, {"k": "chalk", "t0": 2.2, "t1": 3.45, "z": [1.0, 1.12], "fx": 0.5, "fy": 0.4}, {"k": "phone", "t0": 3.45, "t1": 4.72, "z": [1.0, 1.12], "fx": 0.45, "fy": 0.45}, {"k": "altman", "t0": 4.72, "t1": 5.55, "z": [1.0, 1.1], "fx": 0.5, "fy": 0.42}, {"k": "amodei", "t0": 5.55, "t1": 7.3, "z": [1.0, 1.1], "fx": 0.5, "fy": 0.12}, {"k": "servers", "t0": 7.3, "t1": 9.45, "z": [1.0, 1.14], "fx": 0.5, "fy": 0.5}, {"k": "padlock", "t0": 9.45, "t1": 11.7, "z": [1.0, 1.14], "fx": 0.5, "fy": 0.5}, {"k": "nsa", "t0": 11.7, "t1": 13.2, "z": [1.0, 1.12], "fx": 0.3, "fy": 0.5}, {"k": "code", "t0": 13.2, "t1": 15.2, "z": [1.0, 1.12], "fx": 0.5, "fy": 0.5}, {"k": "ibmq", "t0": 15.2, "t1": 16.95, "z": [1.0, 1.12], "fx": 0.5, "fy": 0.3}, {"k": null, "t0": 16.95, "t1": 19.45, "z": [1, 1], "fx": 0.5, "fy": 0.5}, {"k": "rusty", "t0": 19.45, "t1": 21.75, "z": [1.0, 1.14], "fx": 0.5, "fy": 0.45}];
const STATES_IN = [{"at": null, "big": "2 AI LABS", "size": 230, "cap": "FOUND CRACKS IN THE INTERNET'S MATH"}, {"at": 2.2, "big": "THE MATH", "white": true, "cap": "BEHIND INTERNET ENCRYPTION"}, {"at": 3.45, "big": "ENCRYPTION", "cap": "LOGINS · BANK TRANSFERS · UPDATES"}, {"at": 4.72, "big": "OPENAI", "white": true, "cap": "CEO SAM ALTMAN", "top": 880}, {"at": 5.55, "big": "ANTHROPIC", "white": true, "cap": "CEO DARIO AMODEI", "top": 880}, {"at": 7.3, "big": "UNRELEASED", "cap": "AI MODELS SPOTTED THE WEAKNESSES"}, {"at": 9.45, "big": "WHICH ONES?", "cap": "THE ALGORITHMS ARE NOT NAMED"}, {"at": 11.7, "big": "NSA · CISA", "white": true, "cap": "US CYBER AGENCIES · 2 DEC 2026"}, {"at": 13.2, "big": "NO IMMEDIATE THREAT", "cap": "NIST POST-QUANTUM STANDARDS UNAFFECTED"}, {"at": 15.2, "big": "POST-QUANTUM", "white": true, "cap": "NEW LOCKS FOR THEIR OWN SYSTEMS"}, {"at": 16.95, "big": "1ST HALF 2027", "cap": "OPENAI + ANTHROPIC MOVE EARLY"}, {"at": 19.45, "big": "ALWAYS THERE", "cap": "THE WEAKNESSES HAVE ALWAYS EXISTED"}];
const C = { bg: '#0D0E11', bg2: '#1A1712', ink: '#0D0E11', acc: '#FFB020', accL: '#FFC04D', grey: '#B9B2A4', white: '#FFFFFF' };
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
const LOCK_T = LT('l5').t0;            // the cracked badge leaves; the new lock snaps shut in the lock scene
const SNAP_T = (SHOTS.find((x) => !x.k) || { t0: LOCK_T }).t0 + 0.15;
let IMGS = {}, BG = null;

// ---------------------------------------------------------------- jagged crack polylines (seeded, one per cut)
function crackPts(seed, x0 = cx, amp = 150, n = 14) {
  const pts = [];
  for (let i = 0; i <= n; i++) { const y = (H * i) / n; pts.push([x0 + (M.hash01(i, seed) - 0.5) * amp * 2, y]); }
  return pts;
}
function crackPath(ctx, pts, side) { // side -1: left region, +1: right region
  ctx.beginPath(); ctx.moveTo(side < 0 ? 0 : W, 0); pts.forEach(([x, y]) => ctx.lineTo(x, y)); ctx.lineTo(side < 0 ? 0 : W, H); ctx.closePath();
}
function strokeCrack(ctx, pts, a = 1, w = 7, p = 1) {
  ctx.save(); ctx.globalAlpha = a; ctx.strokeStyle = C.acc; ctx.lineWidth = w; ctx.lineJoin = 'miter'; ctx.shadowColor = C.acc; ctx.shadowBlur = 18;
  ctx.beginPath(); const n = Math.max(1, Math.floor((pts.length - 1) * p)); ctx.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i <= n; i++) ctx.lineTo(pts[i][0], pts[i][1]);
  const f = (pts.length - 1) * p - n; if (n < pts.length - 1 && f > 0) ctx.lineTo(lerp(pts[n][0], pts[n + 1][0], f), lerp(pts[n][1], pts[n + 1][1], f));
  ctx.stroke(); ctx.restore();
}
// ---------------------------------------------------------------- photos: full-bleed, Ken Burns, crack-split cuts
function shot(ctx, sh, t, dim = 0) {
  if (!sh.k) { lockScene(ctx, t, sh); return; }
  const im = IMGS[sh.k]; if (!im) return;
  const p = prog(t, sh.t0 - 0.3, sh.t1 + 0.3); const z = sh.z[0] * (sh.z[1] / sh.z[0]) ** p;
  ctx.save();
  M.cover(ctx, im, 0, 0, W, H, { fx: sh.fx, fy: sh.fy, zoom: z });
  ctx.fillStyle = 'rgba(40,24,0,0.10)'; ctx.fillRect(0, 0, W, H);
  if (dim > 0) { ctx.fillStyle = `rgba(13,14,17,${dim})`; ctx.fillRect(0, 0, W, H); }
  ctx.restore();
}
function grade(ctx) {
  const g = ctx.createLinearGradient(0, H - 900, 0, H); g.addColorStop(0, 'rgba(13,14,17,0)'); g.addColorStop(0.55, 'rgba(13,14,17,0.74)'); g.addColorStop(1, 'rgba(13,14,17,0.96)');
  ctx.fillStyle = g; ctx.fillRect(0, H - 900, W, 900);
  const g2 = ctx.createLinearGradient(0, 0, 0, 440); g2.addColorStop(0, 'rgba(13,14,17,0.75)'); g2.addColorStop(1, 'rgba(13,14,17,0)');
  ctx.fillStyle = g2; ctx.fillRect(0, 0, W, 440);
  const g3 = ctx.createLinearGradient(0, 640, 0, H); g3.addColorStop(0, 'rgba(13,14,17,0)'); g3.addColorStop(0.22, 'rgba(13,14,17,0.55)'); g3.addColorStop(0.5, 'rgba(13,14,17,0.72)'); g3.addColorStop(1, 'rgba(13,14,17,0.8)');
  ctx.fillStyle = g3; ctx.fillRect(0, 640, W, H - 640);
}
function photos(ctx, t) {
  const i = SHOTS.findIndex((x) => t >= x.t0 && t < x.t1); if (i < 0) return false;
  const cur = SHOTS[i], prev = SHOTS[i - 1];
  const joined = prev && Math.abs(prev.t1 - cur.t0) < 0.01;
  const p = joined ? E.inOutCubic(prog(t, cur.t0, cur.t0 + 0.34)) : 1;
  ctx.fillStyle = C.bg; ctx.fillRect(0, 0, W, H);
  shot(ctx, cur, t);
  if (p < 1) {
    // crack split: A breaks along an amber crack, its halves slide apart over B
    const pts = crackPts(31 + i * 7, cx + (M.hash01(i, 5) - 0.5) * 200), off = W * 0.62 * p;
    for (const side of [-1, 1]) { ctx.save(); ctx.translate(side * off, 0); crackPath(ctx, pts, side); ctx.clip(); shot(ctx, prev, t, 0.2 * p); ctx.restore();
      ctx.save(); ctx.translate(side * off, 0); strokeCrack(ctx, pts, 1 - p * 0.5, 8); ctx.restore(); }
  }
  if (cur.k) grade(ctx);
  const ph = PHOTOS[cur.k];
  if (ph && ph.credit) text(ctx, 'Photo: ' + ph.credit, s.x + 14, 1545, font(22, 700, UI), 'rgba(235,228,215,0.85)', 'left');
  return true;
}
// the code-drawn "new lock" scene (no photo): a big amber padlock snaps shut over a ticking hex grid
function lockScene(ctx, t, sh) {
  ctx.drawImage(BG, 0, 0);
  ctx.save(); ctx.globalAlpha = 0.10; ctx.font = font(40, 800, UI); ctx.fillStyle = C.acc; ctx.textAlign = 'center';
  const fr = Math.floor(t * 8);
  for (let r = 0; r < 14; r++) for (let c = 0; c < 9; c++) ctx.fillText('0123456789ABCDEF'[Math.floor(M.hash01(r * 9 + c, (fr % 6) + 11) * 16)], 140 + c * 100, 120 + r * 110);
  ctx.restore();
  const k = sp(t, sh.t0 + 0.15, SPRING.bouncy);
  ctx.save(); ctx.translate(cx, 470); const sc = 2.0 * (0.85 + 0.15 * Math.min(1.05, k)) * (1 + 0.05 * Math.max(0, t - sh.t0)); ctx.scale(sc, sc); padlock(ctx, Math.min(1, k), 0, true); ctx.restore();
}
// padlock icon at (0,0), ~130 px; shut 0..1 drops the shackle; crack 0..1 grows a crack through the body
function padlock(ctx, shut = 1, crack = 0, fresh = false) {
  ctx.save();
  const dy = (1 - shut) * -40;
  ctx.strokeStyle = fresh ? C.acc : C.white; ctx.lineWidth = 16; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-38, -10 + dy); ctx.lineTo(-38, -52 + dy); ctx.arc(0, -52 + dy, 38, Math.PI, 0); ctx.lineTo(38, -10 + dy); ctx.stroke();
  ctx.fillStyle = fresh ? C.acc : C.white; M.rrect(ctx, -64, -16, 128, 104, 16); ctx.fill();
  ctx.fillStyle = C.ink; ctx.beginPath(); ctx.arc(0, 24, 13, 0, TAU); ctx.fill(); ctx.fillRect(-5, 26, 10, 30);
  if (crack > 0) { const pts = [[-14, -16], [10, 4], [-8, 24], [16, 46], [-2, 68], [12, 88]];
    ctx.strokeStyle = C.acc; ctx.lineWidth = 7; ctx.lineJoin = 'miter'; ctx.beginPath(); ctx.moveTo(...pts[0]);
    const n = (pts.length - 1) * crack; for (let i = 1; i <= Math.ceil(n); i++) { const f = Math.min(1, n - i + 1); ctx.lineTo(lerp(pts[i - 1][0], pts[i][0], f), lerp(pts[i - 1][1], pts[i][1], f)); }
    ctx.stroke(); }
  ctx.restore();
}
// persistent badge: the cracking padlock top-centre (until the new lock arrives)
function badge(ctx, t) {
  if (t >= LOCK_T - 0.05 || t >= EC) return;
  const steps = STATES.filter((x) => x.t > 0 && x.t < LOCK_T).map((x) => x.t);
  let n = 0; steps.forEach((x) => { if (t >= x) n++; });
  const grow = n === 0 ? 0 : E.outCubic(clamp((t - steps[n - 1]) / 0.3));
  const c = clamp(0.2 + 0.8 * (n - 1 + grow) / steps.length);
  const kick = n > 0 ? M.wobble(t - steps[n - 1], 3, 7) * 0.08 : 0;
  ctx.save(); ctx.translate(cx, 200); ctx.scale(0.7 * (1 + kick), 0.7 * (1 - kick)); ctx.shadowColor = 'rgba(0,0,0,0.8)'; ctx.shadowBlur = 20; padlock(ctx, 1, c); ctx.restore();
}
// ---------------------------------------------------------------- the card: big value (cipher-decode) + caption (one text element at a time)
const STATES = STATES_IN.map((x) => ({ ...x, t: x.at === null ? -1 : x.at }));
const state = (t) => { let i = 0; STATES.forEach((x, j) => { if (t >= x.t) i = j; }); return i; };
const GLY = '#%&0123456789ABCDEFXZ';
function decode(str, t, t0, dur = 0.42, seed = 1) {
  if (t0 < 0) return str; const c = clamp((t - t0) / dur); if (c >= 1) return str;
  const fr = Math.floor(t * 30); let o = '';
  for (let i = 0; i < str.length; i++) { const ch = str[i]; if (ch === ' ' || ch === '·' || i / str.length < c) o += ch; else o += GLY[Math.floor(M.hash01(i * 31 + fr, seed) * GLY.length)]; }
  return o;
}
function card(ctx, t) {
  if (t >= EC) return;
  const i = state(t), S = STATES[i];
  if (S.hide) return;
  const k = i === 0 ? 1 : E.outCubic(prog(t, S.t, S.t + 0.25));
  const top = S.top || 760;
  const f = M.fitSize(ctx, S.big, 700, D, W - 2 * s.x - 40, S.size || 200);
  ctx.save(); ctx.translate(cx, top + 120); const sc = 1.12 - 0.12 * k; ctx.scale(sc, sc); ctx.shadowColor = 'rgba(0,0,0,0.9)'; ctx.shadowBlur = 34;
  text(ctx, decode(S.big, t, S.t, 0.32, i + 3), 0, 75 + (f - 200) * 0.3, font(f, 700, D), S.white ? C.white : C.accL, 'center'); ctx.restore();
  const ca = i === 0 ? 1 : clamp((t - S.t - 0.12) / 0.22);
  ctx.save(); ctx.globalAlpha = ca; const f2 = M.fitSize(ctx, S.cap, 800, UI, W - 2 * s.x - 60, 48, 0.03);
  ctx.shadowColor = 'rgba(0,0,0,0.9)'; ctx.shadowBlur = 16; text(ctx, S.cap, cx, top + 292, font(f2, 800, UI), C.white, 'center', 3); ctx.restore();
  // amber underline grows as a small zig-zag crack
  const w = (W - 2 * s.x - 220) * (i === 0 ? 1 : E.outCubic(clamp((t - Math.max(0, S.t) - 0.1) / 0.35)));
  ctx.save(); ctx.strokeStyle = C.acc; ctx.lineWidth = 6; ctx.beginPath(); const y = top + 322;
  for (let j = 0; j <= 10; j++) { const x = cx - w / 2 + (w * j) / 10, yy = y + (j > 0 && j < 10 ? (j % 2 ? -5 : 5) : 0); j ? ctx.lineTo(x, yy) : ctx.moveTo(x, yy); }
  ctx.stroke(); ctx.restore();
}
// hook: an amber crack races down the hook photo on frame 0
function hookCrack(ctx, t) {
  const t1 = SHOTS[1].t0; if (t >= t1) return;
  const pts = crackPts(7, cx + 250, 110, 16);
  strokeCrack(ctx, pts, clamp((t1 - t) / 0.25), 7, 0.35 + 0.65 * E.outCubic(clamp(t / 0.8)));
}
// ---------------------------------------------------------------- end card
function endCard(ctx, t) {
  ctx.drawImage(BG, 0, 0);
  const p = E.outCubic(prog(t, EC - 0.05, EC + 0.35)); ctx.save(); M.zoomAbout(ctx, 1.15 - 0.15 * p, cx, H / 2); ctx.globalAlpha = p;
  ctx.save(); ctx.translate(cx, 215); ctx.scale(0.6, 0.6); padlock(ctx, 1, 0, true); ctx.restore();
  text(ctx, 'AI  ·  ENCRYPTION  ·  6 DEC 2026', cx, 365, font(40, 800, UI), C.acc, 'center', 3);
  ctx.font = font(150, 700, D); ctx.textAlign = 'center'; ctx.fillStyle = C.white; ctx.fillText(decode('WHYVERSE', t, EC, 0.45, 9), cx, 560);
  text(ctx, 'big questions, visual answers', cx, 640, font(40, 800, UI), C.grey, 'center');
  const btn = (lab, x, y, t0, bg, fg) => { const k = pop(t, t0); if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
    ctx.fillStyle = bg; M.rrect(ctx, -200, -70, 400, 140, 70); ctx.fill(); text(ctx, lab, 0, 26, font(70, 800, UI), fg, 'center'); ctx.restore(); };
  btn('LIKE', cx - 220, 820, T('Like'), C.white, C.ink);
  btn('FOLLOW', cx + 220, 820, T('follow'), C.acc, C.ink);
  const k = sp(t, T('more.') + 0.1);
  if (k > 0) { ctx.save(); ctx.globalAlpha = p * Math.min(1, k); ctx.translate(cx, 1030 + (1 - k) * 40);
    ctx.fillStyle = 'rgba(255,255,255,0.06)'; M.rrect(ctx, -470, -80, 940, 190, 20); ctx.fill(); ctx.strokeStyle = C.acc; ctx.lineWidth = 4; ctx.stroke();
    ctx.save(); ctx.translate(-390, 14); ctx.fillStyle = C.acc; ctx.fillRect(-40, -26, 80, 52); ctx.strokeStyle = C.bg; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(-40, -26); ctx.lineTo(0, 6); ctx.lineTo(40, -26); ctx.stroke(); ctx.restore();
    text(ctx, 'Send this to the friend who', 50, -4, font(44, 800, UI), C.white, 'center');
    text(ctx, "still uses 'password123'", 50, 56, font(44, 800, UI), C.accL, 'center');
    ctx.restore(); }
  text(ctx, 'Sources: OpenAI–Anthropic joint statement 5 Dec 2026 · NSA 2 Dec', cx, 1545, font(25, 700, UI), 'rgba(185,178,164,0.85)', 'center');
  ctx.restore();
}
// ---------------------------------------------------------------- fixed subtitle bar (lower third), phrase chunks, never moves
const CHUNKS = (() => {
  const out = [];
  for (const L of TIMING.lines) {
    const sents = []; let cur = [];
    L.words.forEach((w) => { cur.push(w); if (w.br || /[.!?:]$/.test(w.w) || (/,$/.test(w.w) && cur.length >= 3)) { sents.push(cur); cur = []; } }); if (cur.length) sents.push(cur);
    for (const S of sents) { const n = Math.ceil(S.length / 6), per = Math.ceil(S.length / n);
      for (let i = 0; i < S.length; i += per) out.push({ t0: Math.max(0, S[i].t - 0.08) * (out.length ? 1 : 0), words: S.slice(i, i + per) }); }
  }
  for (let i = out.length - 1; i > 0; i--) { const c = out[i], p = out[i - 1];
    const sameLine = TIMING.lines.some((l) => l.words.includes(c.words[0]) && l.words.includes(p.words[0]));
    if (c.words.length <= 2 && sameLine && p.words.length + c.words.length <= 6) { p.words = p.words.concat(c.words); out.splice(i, 1); } }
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
  ctx.fillStyle = 'rgba(10,10,12,0.9)'; M.rrect(ctx, s.x + 10, BAR_Y - h / 2, s.w - 20, h, 18); ctx.fill();
  lines.forEach(([a, b], li) => {
    const lw = widths.slice(a, b).reduce((p, q) => p + q, 0) + gap * (b - a - 1); let x = cx - lw / 2;
    const y = BAR_Y - h / 2 + 20 + lh * li + 52;
    for (let i = a; i < b; i++) { const w = c.words[i]; ctx.fillStyle = w.key ? C.accL : C.white; ctx.textAlign = 'left'; ctx.fillText(w.w, x, y); x += widths[i] + gap; }
  });
}
const CUT = (t) => [B(t), 'cut', 'whoosh', { len: 0.22, from: 1600, to: 600 }];
const TICK = (t) => [B(t), 'value', 'tick'];
const HITS = [
  [B(0.03), 'hook', 'thud'],
  ...SHOTS.slice(1).filter((x, i) => Math.abs(SHOTS[i].t1 - x.t0) < 0.01).map((x) => CUT(x.t0)),
  ...STATES.slice(1).filter((x) => !x.hide && !SHOTS.some((sh) => Math.abs(sh.t0 - x.t) < 0.15)).map((x) => TICK(x.t)),
  [B(SNAP_T), 'lock', 'click'],
  [B(EC - 0.05), 'end', 'whoosh', { len: 0.3, from: 600, to: 1500 }], [B(T('Like')), 'LIKE', 'click'], [B(T('follow')), 'FOLLOW', 'pop'], [B(T('more.') + 0.1), 'send', 'click'],
];
const images = {}; for (const k of Object.keys(PHOTOS)) images[k] = PHOTOS[k].src;
M.film({
  fonts: [font(40, 700, D), font(40, 800, UI)], samples: 5, images, hits: HITS,
  init(ctx, IMG) { IMGS = IMG;
    BG = document.createElement('canvas'); BG.width = W; BG.height = H; const d = BG.getContext('2d');
    const g = d.createLinearGradient(0, 0, 0, H); g.addColorStop(0, C.bg); g.addColorStop(1, C.bg2); d.fillStyle = g; d.fillRect(0, 0, W, H);
    const r = d.createRadialGradient(cx, 520, 40, cx, 520, 900); r.addColorStop(0, 'rgba(255,176,32,0.16)'); r.addColorStop(1, 'rgba(255,176,32,0)'); d.fillStyle = r; d.fillRect(0, 0, W, H); },
  draw(ctx, u, t) {
    if (t < EC) { if (!photos(ctx, t)) ctx.drawImage(BG, 0, 0); hookCrack(ctx, t); badge(ctx, t); card(ctx, t); }
    else endCard(ctx, t);
    subtitles(ctx, t);
  },
});
