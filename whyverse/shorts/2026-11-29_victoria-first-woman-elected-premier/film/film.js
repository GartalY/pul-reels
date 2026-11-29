// "Jess Wilson, 36: Victoria's first woman ever elected premier" — Whyverse 19:00 Baku trend Short, Sun 29 Nov 2026. Pure function of time.
// Facts: Liberal–National Coalition won the Victorian state election on Sat 28 Nov 2026; Liberal leader Jess Wilson (36) becomes
// "Victoria's first popularly elected female premier" (ABC 28 Nov; SBS 28 Nov "first elected female premier"); ends 12 years of
// Labor government (ABC; SBS); Labor leader Ben Carroll lost his own seat of Niddrie (ABC 28 Nov; SBS). Earlier women premiers
// Joan Kirner (1990–92) and Jacinta Allan took office between elections and never won one as premier (ABC 29 Nov: Allan congratulated
// Wilson "on becoming the first woman to become premier at a Victorian state election").
// Look: ELECTION NIGHT TALLY — midnight indigo, full-width real photos fading into the night, ONE accent (hot magenta), white type,
// a live "WOMEN ELECTED PREMIER 0 → 1" tally in the HUD, a ballot dropping into a box, a 2014→2026 timeline, slam stamps.
import * as M from './lib/motion.js';
const { W, H, E, prog, lerp, spring, SPRING, font, text, hash01, clamp, TAU } = M;

const TIMING = {"dur": 24.8, "lines": [{"id": "l1", "t0": 0.1, "t1": 6.386, "words": [{"w": "Jess", "t": 0.13, "key": true}, {"w": "Wilson,", "t": 0.502, "key": true}, {"w": "36,", "t": 1.032, "key": true}, {"w": "is", "t": 1.765, "key": false}, {"w": "the", "t": 2.002, "key": false}, {"w": "first", "t": 2.306, "key": true}, {"w": "woman", "t": 2.745, "key": true}, {"w": "ever", "t": 3.184, "key": false}, {"w": "elected", "t": 3.556, "key": true}, {"w": "premier", "t": 4.13, "key": false}, {"w": "of", "t": 4.704, "key": false}, {"w": "Victoria,", "t": 4.941, "key": false}, {"w": "Australia.", "t": 5.606, "key": false}]}, {"id": "l2", "t0": 7.0, "t1": 9.634, "words": [{"w": "Her", "t": 7.03, "key": false}, {"w": "Coalition", "t": 7.268, "key": false}, {"w": "swept", "t": 7.822, "key": true}, {"w": "Saturday's", "t": 8.165, "key": false}, {"w": "state", "t": 8.719, "key": false}, {"w": "election,", "t": 9.062, "key": false}]}, {"id": "l3", "t0": 10.0, "t1": 12.113, "words": [{"w": "ending", "t": 10.03, "key": false}, {"w": "12", "t": 10.381, "key": true}, {"w": "years", "t": 10.732, "key": true}, {"w": "of", "t": 11.036, "key": false}, {"w": "Labor", "t": 11.2, "key": false}, {"w": "government.", "t": 11.505, "key": false}]}, {"id": "l4", "t0": 12.75, "t1": 15.301, "words": [{"w": "Labor's", "t": 12.78, "key": false}, {"w": "leader", "t": 13.234, "key": false}, {"w": "even", "t": 13.688, "key": false}, {"w": "lost", "t": 14.021, "key": true}, {"w": "his", "t": 14.353, "key": false}, {"w": "own", "t": 14.626, "key": true}, {"w": "seat.", "t": 14.898, "key": true}]}, {"id": "l5", "t0": 16.0, "t1": 20.326, "words": [{"w": "Two", "t": 16.03, "key": false}, {"w": "women", "t": 16.298, "key": false}, {"w": "led", "t": 16.686, "key": false}, {"w": "Victoria", "t": 16.955, "key": false}, {"w": "before.", "t": 17.521, "key": false}, {"w": "Neither", "t": 17.99, "key": true}, {"w": "won", "t": 18.497, "key": false}, {"w": "an", "t": 18.765, "key": false}, {"w": "election", "t": 18.974, "key": false}, {"w": "as", "t": 19.541, "key": false}, {"w": "premier.", "t": 19.749, "key": true}]}, {"id": "l6", "t0": 21.0, "t1": 22.962, "words": [{"w": "Like", "t": 21.03, "key": true}, {"w": "and", "t": 21.307, "key": false}, {"w": "follow", "t": 21.533, "key": true}, {"w": "Whyverse", "t": 21.91, "key": true}, {"w": "for", "t": 22.388, "key": false}, {"w": "more.", "t": 22.615, "key": false}]}]};
const PHOTOS = {"office": {"src": "img/office.jpg", "credit": "Alison Newman / CC BY-SA 4.0"}, "parl": {"src": "img/parl.jpg", "credit": "Dietmar Rabich / CC BY-SA 4.0"}, "melb": {"src": "img/melb.jpg", "credit": "William from Sydney / CC BY 2.0"}, "vote": {"src": "img/vote.jpg", "credit": "leo_puglisi6 / CC BY-SA 4.0"}, "vote2": {"src": "img/vote2.jpg", "credit": "leo_puglisi6 / CC BY-SA 4.0"}, "parl2": {"src": "img/parl2.jpg", "credit": "chee.hong / CC BY 2.0"}, "melb2": {"src": "img/melb2.jpg", "credit": "Dietmar Rabich / CC BY-SA 4.0"}, "carroll": {"src": "img/carroll.jpg", "credit": "Philip Mallis / CC BY-SA 4.0"}, "kirner2": {"src": "img/kirner2.jpg", "credit": "EmilysListAustralia / CC BY-SA 4.0"}, "allan2": {"src": "img/allan2.jpg", "credit": "Emily Kulich, Melbourne Press Club / CC BY-SA 4.0"}, "jw1": {"src": "img/jw1.jpg", "credit": "We Did Creative / CC BY 3.0"}, "jw2": {"src": "img/jw2.jpg", "credit": "Parliament of Victoria"}, "carroll4": {"src": "img/carroll4.jpg", "credit": "Philip Mallis / CC BY-SA 4.0"}};
const BEAT = {"offset": 0.00044, "period": 0.600045};
const C = { bg: '#0D0F26', bg2: '#1A1240', ink: '#0D0F26', acc: '#FF2E7E', accL: '#FF6FA6', grey: '#A7A9C9', white: '#FFFFFF', card: '#171A3D' };
const D = 'Display', UI = 'UI';
const s = M.FORMAT.safe, cx = W / 2;
const sp = (t, t0, cfg = SPRING.snappy) => (t < t0 ? 0 : spring(t - t0, cfg));
const pop = (t, t0) => Math.min(1.08, sp(t, t0, SPRING.bouncy));
const T = (w, n = 0) => { const m = TIMING.lines.flatMap((l) => l.words).filter((x) => x.w === w); return m[n] ? m[n].t : 0; };
const LT = (id) => TIMING.lines.find((l) => l.id === id);
const END = TIMING.dur;
const B = (t) => (t - BEAT.offset) / BEAT.period;
const BAR_Y = 1370;
const fade = (t, a, b, f = 0.15) => clamp(Math.min((t - a) / f + 1, (b - t) / f + 1));
const TALLY = T('elected') - 0.05;     // the 0 -> 1 tally
const EC = LT('l6').t0 - 0.25;          // end card

const SHOTS = [{"k": "jw1", "t0": 0, "t1": 2.2, "z": [1.06, 1.18], "fx": 0.5, "fy": 0.3, "label": "JESS WILSON", "sub": "Premier-elect of Victoria"}, {"k": "parl", "t0": 2.2, "t1": 3.9, "z": [1.0, 1.14], "fx": 0.5, "fy": 0.45}, {"k": "jw2", "t0": 3.9, "t1": 5.5, "z": [1.0, 1.06], "fx": 0.5, "fy": 0.3, "contain": true, "label": "JESS WILSON", "sub": "Liberal leader \u00b7 member for Kew"}, {"k": "melb", "t0": 5.5, "t1": 7.0, "z": [1.0, 1.14], "fx": 0.5, "fy": 0.5, "label": "MELBOURNE \u00b7 VICTORIA"}, {"k": "vote", "t0": 7.0, "t1": 8.5, "z": [1.0, 1.12], "fx": 0.5, "fy": 0.5, "label": "EARLY VOTING \u00b7 MORDIALLOC"}, {"k": "vote2", "t0": 8.5, "t1": 10.0, "z": [1.0, 1.12], "fx": 0.6, "fy": 0.5}, {"k": "parl2", "t0": 10.0, "t1": 11.1, "z": [1.0, 1.14], "fx": 0.45, "fy": 0.5, "label": "PARLIAMENT OF VICTORIA"}, {"k": "melb2", "t0": 11.1, "t1": 12.75, "z": [1.0, 1.12], "fx": 0.5, "fy": 0.5}, {"k": "carroll4", "t0": 12.75, "t1": 16.0, "z": [1.05, 1.15], "fx": 0.5, "fy": 0.2, "label": "BEN CARROLL", "sub": "Labor leader & premier"}, {"k": "office", "t0": 16.0, "t1": 21.0, "z": [1.0, 1.1], "fx": 0.5, "fy": 0.3}];
let IMGS = {}, BG = null;
const PH_ = 1200;

function bg(ctx) { ctx.drawImage(BG, 0, 0); }
function shot(ctx, sh, t, alpha = 1, dy = 0) {
  const im = IMGS[sh.k]; if (!im) return;
  const p = prog(t, sh.t0 - 0.3, sh.t1 + 0.4); const z = sh.z[0] * (sh.z[1] / sh.z[0]) ** p;
  ctx.save(); ctx.globalAlpha = alpha; ctx.translate(0, dy);
  ctx.beginPath(); ctx.rect(0, 0, W, PH_); ctx.clip();
  ctx.fillStyle = C.bg; ctx.fillRect(0, 0, W, PH_);
  if (sh.contain) { // low-res portrait: blurred cover behind, the photo itself framed at its own size
    ctx.filter = 'blur(28px) brightness(0.55)'; M.cover(ctx, im, -40, -40, W + 80, PH_ + 80, { fx: 0.5, fy: 0.4 }); ctx.filter = 'none';
    const ph = 760 * z / sh.z[0], pw = ph * im.width / im.height, px = cx - pw / 2, py = 330;
    ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 40; ctx.fillStyle = C.white; ctx.fillRect(px - 12, py - 12, pw + 24, ph + 24); ctx.restore();
    ctx.drawImage(im, px, py, pw, ph);
  } else M.cover(ctx, im, 0, 0, W, PH_, { fx: sh.fx, fy: sh.fy, zoom: z });
  const g = ctx.createLinearGradient(0, PH_ - 480, 0, PH_); g.addColorStop(0, 'rgba(13,15,38,0)'); g.addColorStop(1, 'rgba(13,15,38,1)');
  ctx.fillStyle = g; ctx.fillRect(0, PH_ - 480, W, 480);
  const g2 = ctx.createLinearGradient(0, 0, 0, 340); g2.addColorStop(0, 'rgba(13,15,38,0.85)'); g2.addColorStop(1, 'rgba(13,15,38,0)');
  ctx.fillStyle = g2; ctx.fillRect(0, 0, W, 340);
  ctx.restore();
}
function photos(ctx, t) {
  const i = SHOTS.findIndex((x) => t >= x.t0 && t < x.t1); if (i < 0) return;
  const cur = SHOTS[i], prev = SHOTS[i - 1];
  const p = i === 0 ? 1 : E.outCubic(prog(t, cur.t0, cur.t0 + 0.32));
  // vertical whip: A slides up and out as B slides up and in (different from yesterday's horizontal)
  if (prev && p < 1) shot(ctx, prev, t, 1, -PH_ * p);
  shot(ctx, cur, t, 1, PH_ * (1 - p));
  const cr = PHOTOS[cur.k] && PHOTOS[cur.k].credit;
  if (cr) text(ctx, 'Photo: ' + cr, s.x + 14, 1262, font(22, 700, UI), 'rgba(167,169,201,0.85)', 'left');
  if (cur.label) { const k = sp(t, cur.t0 + 0.15); if (k > 0) { ctx.save(); ctx.globalAlpha = Math.min(1, k);
    ctx.font = font(40, 800, UI); const w = ctx.measureText(cur.label).width + 48; const x = s.x + 14, y = 300;
    ctx.fillStyle = C.acc; ctx.fillRect(x, y, w * Math.min(1, k), 66);
    ctx.fillStyle = C.white; ctx.textAlign = 'left'; ctx.fillText(cur.label, x + 24, y + 47);
    if (cur.sub) { ctx.font = font(30, 700, UI); const w2 = ctx.measureText(cur.sub).width + 48; ctx.fillStyle = 'rgba(13,15,38,0.88)';
      ctx.fillRect(x, y + 66, w2 * Math.min(1, k), 50); ctx.fillStyle = C.white; ctx.fillText(cur.sub, x + 24, y + 102); }
    ctx.restore(); } }
}
// ---------------------------------------------------------------- helpers
function big(ctx, str, x, y, size, col, k, { fam = D, wt = 700, align = 'center', max = s.w - 40, stroke = 'rgba(13,15,38,0.9)' } = {}) {
  if (k <= 0) return;
  ctx.save(); ctx.font = font(size, wt, fam); const mw = ctx.measureText(str).width; if (mw > max) size *= max / mw;
  ctx.translate(x, y); ctx.scale(k, k); ctx.font = font(size, wt, fam); ctx.textAlign = align;
  if (stroke) { ctx.lineJoin = 'round'; ctx.lineWidth = size * 0.12; ctx.strokeStyle = stroke; ctx.strokeText(str, 0, 0); }
  ctx.fillStyle = col; ctx.fillText(str, 0, 0); ctx.restore();
}
function tag(ctx, label, x, y, size, k, { bg = C.acc, fg = C.white } = {}) {
  if (k <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.font = font(size, 800, UI);
  const w = ctx.measureText(label).width + size * 1.1, h = size * 1.7;
  ctx.fillStyle = bg; M.rrect(ctx, -w / 2, -h / 2, w, h, 8); ctx.fill();
  ctx.fillStyle = fg; ctx.textAlign = 'center'; ctx.fillText(label, 0, size * 0.36); ctx.restore();
}
function card(ctx, x, y, w, h, a = 1) {
  ctx.save(); ctx.globalAlpha *= a; ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 40; ctx.shadowOffsetY = 12;
  ctx.fillStyle = 'rgba(23,26,61,0.94)'; M.rrect(ctx, x, y, w, h, 22); ctx.fill(); ctx.restore();
  ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = 'rgba(255,46,126,0.5)'; ctx.lineWidth = 3; M.rrect(ctx, x, y, w, h, 22); ctx.stroke(); ctx.restore();
}
function stamp(ctx, label, x, y, size, t, t0, rot = -0.12) { // a rectangular stamp that slams (1.7 -> 1)
  if (t < t0) return; const f = prog(t, t0, t0 + 0.16); const sc = lerp(1.7, 1, E.outCubic(f)) + M.wobble(t - t0 - 0.16, 3, 9) * 0.03;
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(sc, sc); ctx.globalAlpha = Math.min(1, f * 1.5);
  ctx.font = font(size, 800, UI); const w = ctx.measureText(label).width + size * 1.2, h = size * 1.75;
  ctx.fillStyle = 'rgba(13,15,38,0.6)'; M.rrect(ctx, -w / 2, -h / 2, w, h, 10); ctx.fill();
  ctx.strokeStyle = C.acc; ctx.lineWidth = size * 0.12; M.rrect(ctx, -w / 2, -h / 2, w, h, 10); ctx.stroke();
  ctx.fillStyle = C.acc; ctx.textAlign = 'center'; ctx.fillText(label, 0, size * 0.36); ctx.restore();
}
function tick(ctx, x, y, r, col, f) { // a hand-drawn check mark that draws itself
  if (f <= 0) return; ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = r * 0.22; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  const P = [[-0.55, 0.05], [-0.15, 0.45], [0.6, -0.5]]; const L1 = 0.57, L2 = 1.24, tot = L1 + L2; let d = f * tot;
  ctx.beginPath(); ctx.moveTo(x + P[0][0] * r, y + P[0][1] * r);
  const a = Math.min(1, d / L1); ctx.lineTo(x + lerp(P[0][0], P[1][0], a) * r, y + lerp(P[0][1], P[1][1], a) * r);
  if (d > L1) { const b = Math.min(1, (d - L1) / L2); ctx.lineTo(x + lerp(P[1][0], P[2][0], b) * r, y + lerp(P[1][1], P[2][1], b) * r); }
  ctx.stroke(); ctx.restore();
}
// ---------------------------------------------------------------- HUD: topic tag + live tally
function hud(ctx, t) {
  const y = 165;
  tag(ctx, 'VICTORIA · AUSTRALIA', s.x + 190, y, 30, 1, { bg: 'rgba(13,15,38,0.85)' });
  const n = t < TALLY + 0.25 ? 0 : 1; const k = pop(t, TALLY + 0.25);
  ctx.save(); ctx.fillStyle = 'rgba(13,15,38,0.82)'; M.rrect(ctx, s.x + s.w - 360, y - 70, 360, 140, 14); ctx.fill();
  ctx.strokeStyle = n ? C.acc : 'rgba(167,169,201,0.4)'; ctx.lineWidth = 3; M.rrect(ctx, s.x + s.w - 360, y - 70, 360, 140, 14); ctx.stroke(); ctx.restore();
  ctx.save(); ctx.font = font(24, 800, UI); ctx.textAlign = 'left'; ctx.fillStyle = C.grey;
  ctx.fillText('WOMEN ELECTED', s.x + s.w - 335, y - 22); ctx.fillText('PREMIER', s.x + s.w - 335, y + 10); ctx.restore();
  const sc = n ? Math.max(0.6, k) : 1;
  ctx.save(); ctx.translate(s.x + s.w - 70, y + 30); ctx.scale(sc, sc); text(ctx, String(n), 0, 0, font(110, 700, D), n ? C.acc : C.white, 'center'); ctx.restore();
}
// ---------------------------------------------------------------- decoration (ONE element at a time, never over the subtitle bar)
function decor(ctx, t) {
  const l2 = LT('l2').t0, l3 = LT('l3').t0, l4 = LT('l4').t0, l5 = LT('l5').t0;
  const tFirst = T('first') - 0.1;
  if (t < tFirst) { // hook on frame 0
    big(ctx, '36', cx, 1010, 300, C.acc, 1);
    tag(ctx, 'FIRST WOMAN EVER ELECTED', cx, 1120, 46, 1, { bg: C.white, fg: C.ink });
    return; }
  if (t < l2 - 0.1) { ballot(ctx, t, fade(t, tFirst, l2 - 0.1)); return; }
  if (t < l3 - 0.1) { const a = fade(t, l2 - 0.1, l3 - 0.1); ctx.save(); ctx.globalAlpha = a;
    tag(ctx, 'STATE ELECTION · SAT 28 NOV', cx, 1010, 40, sp(t, l2), { bg: 'rgba(13,15,38,0.9)' });
    stamp(ctx, 'LANDSLIDE', cx, 1130, 64, t, T('swept') - 0.05); ctx.restore(); return; }
  if (t < l4 - 0.1) { timeline(ctx, t, fade(t, l3 - 0.1, l4 - 0.12)); return; }
  if (t < l5 - 0.1) { const a = fade(t, l4 - 0.1, l5 - 0.1); ctx.save(); ctx.globalAlpha = a;
    stamp(ctx, 'LOST HIS SEAT · NIDDRIE', cx, 1110, 48, t, T('lost') - 0.05, -0.06); ctx.restore(); return; }
  if (t < EC) { women(ctx, t, fade(t, l5 - 0.1, EC - 0.03)); return; }
}
function ballot(ctx, t, a) { // a ballot paper gets a tick and drops into the box
  ctx.save(); ctx.globalAlpha = a;
  const t0 = T('first') - 0.1, tE = TALLY;
  const bx = cx, by = 1080;
  // box
  const kb = sp(t, t0); ctx.save(); ctx.translate(bx, by + (1 - Math.min(1, kb)) * 120);
  ctx.fillStyle = '#E9E9F5'; M.rrect(ctx, -190, -40, 380, 160, 14); ctx.fill();
  ctx.fillStyle = C.acc; ctx.fillRect(-190, -40, 380, 22);
  ctx.fillStyle = C.ink; M.rrect(ctx, -110, -36, 220, 12, 6); ctx.fill();
  text(ctx, 'VOTE', 0, 80, font(54, 800, UI), C.ink, 'center', 6); ctx.restore();
  // paper
  const drop = E.inCubic(prog(t, tE + 0.15, tE + 0.5));
  if (drop < 1) { ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, by - 34); ctx.clip();
    const py = lerp(860, by + 80, drop); ctx.translate(bx, py); ctx.rotate(lerp(-0.08, 0, drop));
    const kp = pop(t, t0 + 0.1); ctx.scale(kp, kp);
    ctx.fillStyle = C.white; M.rrect(ctx, -110, -130, 220, 200, 8); ctx.fill();
    ctx.strokeStyle = 'rgba(13,15,38,0.25)'; ctx.lineWidth = 4; for (let i = 0; i < 3; i++) { ctx.strokeRect(-80, -100 + i * 56, 36, 36); ctx.beginPath(); ctx.moveTo(-30, -82 + i * 56); ctx.lineTo(80, -82 + i * 56); ctx.stroke(); }
    tick(ctx, -62, -82, 44, C.acc, prog(t, t0 + 0.3, tE));
    ctx.restore(); }
  if (t > tE + 0.5) tag(ctx, '1ST WOMAN ELECTED PREMIER', bx, 1225 - 40, 38, pop(t, tE + 0.5));
  ctx.restore();
}
function timeline(ctx, t, a) { // 2014 -> 2026: 12 ticks fill, counter, then ENDED
  ctx.save(); ctx.globalAlpha = a; card(ctx, s.x + 20, 860, s.w - 40, 330);
  const t0 = LT('l3').t0; const f = E.inOutCubic(prog(t, t0 + 0.05, T('years') + 0.6));
  const x0 = s.x + 90, x1 = s.x + s.w - 90, y = 1060;
  text(ctx, 'LABOR IN GOVERNMENT', cx, 930, font(36, 800, UI), C.grey, 'center', 4);
  ctx.strokeStyle = 'rgba(167,169,201,0.35)'; ctx.lineWidth = 10; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(x1, y); ctx.stroke();
  ctx.strokeStyle = C.acc; ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(lerp(x0, x1, f), y); ctx.stroke();
  for (let i = 0; i <= 12; i++) { const x = lerp(x0, x1, i / 12); const on = f >= i / 12 - 1e-3; ctx.fillStyle = on ? C.acc : 'rgba(167,169,201,0.5)';
    ctx.beginPath(); ctx.arc(x, y, i % 12 === 0 ? 14 : 8, 0, TAU); ctx.fill(); }
  text(ctx, '2014', x0, 1125, font(36, 800, UI), C.white, 'center'); text(ctx, '2026', x1, 1125, font(36, 800, UI), C.white, 'center');
  const n = Math.round(12 * f); big(ctx, n + (n === 1 ? ' YEAR' : ' YEARS'), cx, 1020, 84, C.white, 1, { fam: D, stroke: null });
  ctx.restore();
  stamp(ctx, 'ENDED', cx + 290, 870, 52, t, T('government.') - 0.05, 0.14);
}
function women(ctx, t, a) { // two earlier women premiers took over mid-term -> Wilson is the first ELECTED one
  ctx.save(); ctx.globalAlpha = a;
  const t0 = LT('l5').t0, tN = T('Neither') - 0.05;
  const items = [['kirner2', 'JOAN KIRNER', '1990–92'], ['allan2', 'JACINTA ALLAN', '2023–26']];
  items.forEach(([k, name, yrs], i) => { const kk = pop(t, t0 + i * 0.3); if (kk <= 0) return; const x = cx + (i ? 225 : -225), y = 960;
    ctx.save(); ctx.translate(x, y); ctx.scale(kk, kk); card(ctx, -200, -260, 400, 470);
    const im = IMGS[k]; if (im) { ctx.save(); M.rrect(ctx, -180, -240, 360, 330, 14); ctx.clip(); M.cover(ctx, im, -180, -240, 360, 330, { fx: 0.5, fy: k === 'kirner2' ? 0.3 : 0.25 }); ctx.restore(); }
    text(ctx, name, 0, 140, font(40, 800, UI), C.white, 'center'); text(ctx, 'PREMIER ' + yrs, 0, 188, font(32, 700, UI), C.grey, 'center');
    if (t > tN + i * 0.15) { const f = prog(t, tN + i * 0.15, tN + i * 0.35); // took over mid-term: photo dims, label flips
      ctx.fillStyle = `rgba(13,15,38,${0.45 * f})`; M.rrect(ctx, -180, -240, 360, 330, 14); ctx.fill();
      tag(ctx, 'TOOK OVER MID-TERM', 0, 40, 26, pop(t, tN + i * 0.15), { bg: C.acc }); }
    ctx.restore(); });
  ctx.restore();
}
// ---------------------------------------------------------------- end card
function endCard(ctx, t) {
  bg(ctx);
  for (let i = 0; i < 14; i++) { const f = t - EC; const y = 240 + hash01(i, 31) * 1400, v = 50 + hash01(i, 32) * 90; // drifting confetti ballots
    const x = ((f * v + hash01(i, 33) * W * 1.4) % (W + 200)) - 100; ctx.save(); ctx.translate(x, y + Math.sin(f * 2 + i) * 20); ctx.rotate(f * 0.8 + i);
    ctx.fillStyle = i % 3 ? 'rgba(255,255,255,0.12)' : 'rgba(255,46,126,0.4)'; ctx.fillRect(-16, -11, 32, 22); ctx.restore(); }
  const p = E.inOutCubic(prog(t, EC - 0.05, EC + 0.3)); ctx.save(); ctx.translate(0, (1 - p) * 300); ctx.globalAlpha = p;
  big(ctx, 'WHYVERSE', cx, 560, 150, C.white, 1, { stroke: null });
  text(ctx, 'big questions, visual answers', cx, 640, font(40, 700, UI), C.grey, 'center');
  const btn = (lab, x, y, t0, bg, fg) => { const k = pop(t, t0); if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
    ctx.fillStyle = bg; M.rrect(ctx, -200, -70, 400, 140, 70); ctx.fill(); text(ctx, lab, 0, 26, font(70, 800, UI), fg, 'center'); ctx.restore(); };
  btn('LIKE', cx - 220, 820, T('Like'), C.white, C.ink);
  btn('FOLLOW', cx + 220, 820, T('follow'), C.acc, C.white);
  const k = sp(t, T('more.') + 0.1);
  if (k > 0) { ctx.save(); ctx.globalAlpha = p * Math.min(1, k); ctx.translate(cx, 1030 + (1 - k) * 40);
    ctx.fillStyle = 'rgba(255,255,255,0.06)'; M.rrect(ctx, -470, -80, 940, 190, 20); ctx.fill(); ctx.strokeStyle = C.acc; ctx.lineWidth = 4; ctx.stroke();
    ctx.save(); ctx.translate(-380, 14); ctx.fillStyle = C.acc; ctx.fillRect(-40, -26, 80, 52); ctx.strokeStyle = C.bg; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(-40, -26); ctx.lineTo(0, 6); ctx.lineTo(40, -26); ctx.stroke(); ctx.restore();
    text(ctx, 'Send this to the friend', 50, -4, font(46, 800, UI), C.white, 'center');
    text(ctx, 'who lives in Melbourne', 50, 56, font(46, 800, UI), C.accL, 'center');
    ctx.restore(); }
  ctx.restore();
}
// ---------------------------------------------------------------- fixed subtitle bar (lower third), phrase chunks, never moves
const CHUNKS = (() => {
  const out = [];
  for (const L of TIMING.lines) {
    const sents = []; let cur = [];
    L.words.forEach((w) => { cur.push(w); if (/[.!?:]$/.test(w.w) || (/,$/.test(w.w) && cur.length >= 3)) { sents.push(cur); cur = []; } }); if (cur.length) sents.push(cur);
    for (const S of sents) { const n = Math.ceil(S.length / 6), per = Math.ceil(S.length / n);
      for (let i = 0; i < S.length; i += per) out.push({ t0: Math.max(0, S[i].t - 0.08) * (out.length ? 1 : 0), words: S.slice(i, i + per) }); }
  }
  for (let i = out.length - 1; i > 0; i--) { const c = out[i], p = out[i - 1]; // merge a lone trailing word into the chunk before it (same line)
    const sameLine = TIMING.lines.some((l) => l.words.includes(c.words[0]) && l.words.includes(p.words[0]));
    if (c.words.length === 1 && sameLine && p.words.length <= 5) { p.words = p.words.concat(c.words); out.splice(i, 1); } }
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
  ctx.fillStyle = 'rgba(8,9,24,0.9)'; M.rrect(ctx, s.x + 10, BAR_Y - h / 2, s.w - 20, h, 14); ctx.fill();
  ctx.fillStyle = C.acc; ctx.fillRect(s.x + 10, BAR_Y + h / 2 - 8, s.w - 20, 8);
  lines.forEach(([a, b], li) => {
    const lw = widths.slice(a, b).reduce((p, q) => p + q, 0) + gap * (b - a - 1); let x = cx - lw / 2;
    const y = BAR_Y - h / 2 + 20 + lh * li + 52;
    for (let i = a; i < b; i++) { const w = c.words[i]; ctx.fillStyle = w.key ? C.accL : C.white; ctx.textAlign = 'left'; ctx.fillText(w.w, x, y); x += widths[i] + gap; }
  });
}
const CUT = (t) => [B(t), 'cut', 'whoosh', { len: 0.22, from: 900, to: 2400 }];
const HITS = [
  [B(0.03), 'hook', 'thud'],
  ...SHOTS.slice(1).map((x) => CUT(x.t0)),
  [B(T('first') - 0.1), 'ballot', 'pop'], [B(TALLY + 0.25), 'tally 1', 'bell'], [B(TALLY + 0.5), 'drop', 'click'],
  [B(T('swept') - 0.05), 'landslide', 'thud'], [B(LT('l3').t0 + 0.05), 'timeline', 'tick'], [B(T('government.') - 0.05), 'ended', 'thud'],
  [B(T('lost') - 0.05), 'lost seat', 'thud'], [B(LT('l5').t0), 'card1', 'pop'], [B(LT('l5').t0 + 0.3), 'card2', 'pop'],
  [B(T('Neither') - 0.05), 'midterm1', 'tick'], [B(T('Neither') + 0.1), 'midterm2', 'tick'],
  [B(EC - 0.05), 'end', 'whoosh', { len: 0.3, from: 600, to: 1800 }], [B(T('Like')), 'LIKE', 'click'], [B(T('follow')), 'FOLLOW', 'pop'], [B(T('more.') + 0.1), 'send', 'click'],
];
const images = {}; for (const k of Object.keys(PHOTOS)) images[k] = PHOTOS[k].src;
M.film({
  fonts: [font(40, 700, D), font(40, 800, UI), font(40, 700, UI)], samples: 5, images, hits: HITS,
  init(ctx, IMG) { IMGS = IMG;
    BG = document.createElement('canvas'); BG.width = W; BG.height = H; const d = BG.getContext('2d');
    const g = d.createLinearGradient(0, 0, 0, H); g.addColorStop(0, C.bg); g.addColorStop(1, C.bg2); d.fillStyle = g; d.fillRect(0, 0, W, H);
    d.strokeStyle = 'rgba(167,169,201,0.06)'; d.lineWidth = 2; for (let y = 0; y < H; y += 60) { d.beginPath(); d.moveTo(0, y); d.lineTo(W, y); d.stroke(); } },
  draw(ctx, u, t) {
    if (t < EC) { bg(ctx); photos(ctx, t); decor(ctx, t); hud(ctx, t); }
    else endCard(ctx, t);
    subtitles(ctx, t);
  },
});
