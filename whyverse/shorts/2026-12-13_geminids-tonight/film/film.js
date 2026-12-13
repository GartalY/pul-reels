// "Geminids tonight: up to 60 shooting stars an hour — from an asteroid" — Whyverse 19:00 Baku Short, Sun 13 Dec 2026. Pure function of time.
// Facts (2+ sources each): peak night 13 -> 14 Dec 2026 (NASA Watch the Skies 8 Dec; The Weather Network); ~50/h under dark skies, close to one a minute at the peak
// (NASA), up to 60/h from dark rural sites near 2 a.m. (Space.com) -> "up to sixty"; parent body = asteroid 3200 Phaethon, more than 3 miles wide (NASA), ~6 km rocky
// asteroid (Weather Network); most showers come from comets (NASA, Weather Network); crescent Moon sets early evening (NASA ~9 p.m., Weather Network); best ~2-3 a.m. local.
// Look: METEOR WATCH — midnight blue + ONE warm amber accent; live meteor streaks fall from the radiant (upper left) over every photo; a persistent
// "METEORS SEEN" tally counts each one; METEOR WIPE cuts (a glowing streak crosses, the new photo behind its trail).
import * as M from './lib/motion.js';
const { W, H, E, prog, lerp, spring, SPRING, font, text, clamp, TAU } = M;

const TIMING = {"dur": 25.14, "lines": [{"id": "l1", "t0": 0.1, "t1": 4.147, "words": [{"w": "Up", "t": 0.13, "key": false, "br": false}, {"w": "to", "t": 0.323, "key": false, "br": false}, {"w": "sixty", "t": 0.516, "key": true, "br": true}, {"w": "shooting", "t": 0.792, "key": true, "br": false}, {"w": "stars", "t": 1.315, "key": true, "br": false}, {"w": "an", "t": 1.674, "key": false, "br": false}, {"w": "hour.", "t": 1.867, "key": false, "br": false}, {"w": "The", "t": 2.59, "key": false, "br": false}, {"w": "Geminids", "t": 2.826, "key": true, "br": false}, {"w": "peak", "t": 3.325, "key": false, "br": false}, {"w": "tonight.", "t": 3.614, "key": true, "br": false}]}, {"id": "l2", "t0": 4.75, "t1": 6.835, "words": [{"w": "Most", "t": 4.78, "key": false, "br": false}, {"w": "meteor", "t": 5.052, "key": false, "br": false}, {"w": "showers", "t": 5.423, "key": false, "br": false}, {"w": "come", "t": 5.844, "key": false, "br": false}, {"w": "from", "t": 6.116, "key": false, "br": false}, {"w": "comets.", "t": 6.389, "key": true, "br": false}]}, {"id": "l3", "t0": 7.5, "t1": 11.524, "words": [{"w": "These", "t": 7.53, "key": false, "br": false}, {"w": "come", "t": 7.826, "key": false, "br": false}, {"w": "from", "t": 8.077, "key": false, "br": false}, {"w": "an", "t": 8.328, "key": false, "br": false}, {"w": "asteroid:", "t": 8.487, "key": true, "br": false}, {"w": "Phaethon,", "t": 9.33, "key": true, "br": false}, {"w": "over", "t": 10.17, "key": false, "br": false}, {"w": "three", "t": 10.461, "key": true, "br": false}, {"w": "miles", "t": 10.805, "key": true, "br": false}, {"w": "wide.", "t": 11.149, "key": false, "br": false}]}, {"id": "l4", "t0": 12.25, "t1": 14.095, "words": [{"w": "Its", "t": 12.28, "key": false, "br": false}, {"w": "dust", "t": 12.518, "key": true, "br": false}, {"w": "burns", "t": 12.809, "key": true, "br": false}, {"w": "up", "t": 13.153, "key": false, "br": false}, {"w": "in", "t": 13.338, "key": false, "br": false}, {"w": "our", "t": 13.524, "key": false, "br": false}, {"w": "sky.", "t": 13.762, "key": false, "br": false}]}, {"id": "l5", "t0": 14.75, "t1": 17.841, "words": [{"w": "The", "t": 14.78, "key": false, "br": false}, {"w": "Moon", "t": 14.987, "key": true, "br": false}, {"w": "sets", "t": 15.239, "key": false, "br": false}, {"w": "early,", "t": 15.492, "key": true, "br": false}, {"w": "so", "t": 16.02, "key": false, "br": false}, {"w": "look", "t": 16.232, "key": false, "br": false}, {"w": "up", "t": 16.566, "key": false, "br": false}, {"w": "around", "t": 16.779, "key": false, "br": false}, {"w": "3", "t": 17.234, "key": true, "br": false}, {"w": "a.m.", "t": 17.538, "key": true, "br": false}]}, {"id": "l6", "t0": 18.75, "t1": 20.736, "words": [{"w": "Like", "t": 18.78, "key": true, "br": false}, {"w": "and", "t": 19.058, "key": false, "br": false}, {"w": "follow", "t": 19.285, "key": true, "br": false}, {"w": "Whyverse", "t": 19.664, "key": true, "br": false}, {"w": "for", "t": 20.145, "key": false, "br": false}, {"w": "more.", "t": 20.372, "key": false, "br": false}]}]};
const PHOTOS = {"third": {"src": "img/third.jpg", "name": "Geminid meteor shower, China", "credit": "Hao Yin / IAU OAE / CC BY 4.0"}, "kitt": {"src": "img/kitt.jpg", "name": "Geminids over Kitt Peak, Arizona", "credit": "KPNO/NOIRLab/NSF/AURA/R. Sparks / CC BY 4.0"}, "neowise": {"src": "img/neowise.jpg", "name": "A comet: NEOWISE, 2020", "credit": "Cristofer Maximilian / Unsplash"}, "trona": {"src": "img/trona.jpg", "name": "Geminids over the Trona Pinnacles, California", "credit": "Matthew Dillon / CC BY 4.0"}, "radar": {"src": "img/radar.jpg", "name": "3200 Phaethon by radar, 2017", "credit": "Arecibo Observatory/NASA/NSF"}, "winter": {"src": "img/winter.jpg", "name": "", "credit": "Alex Meta / Unsplash"}, "fireball": {"src": "img/fireball.jpg", "name": "A Geminid over Yunnan, China, 2022", "credit": "Jianfeng Dai / IAU OAE / CC BY 4.0"}, "moon": {"src": "img/moon.jpg", "name": "", "credit": "DL314 Lin / Unsplash"}, "watcher": {"src": "img/watcher.jpg", "name": "", "credit": "Klemen Vrankar / Unsplash"}, "car": {"src": "img/car.jpg", "name": "", "credit": "Jefferson Sees / Unsplash"}, "rock": {"name": "Phaethon (illustration)", "credit": ""}};
const BEAT = {"offset": 0.00077, "period": 0.714336};
const SHOTS = [{"k": "third", "t0": 0, "t1": 2.54, "z": [1.04, 1.16], "fx": 0.5, "fy": 0.3, "dark": 0.05, "fit": 0}, {"k": "kitt", "t0": 2.54, "t1": 4.5, "z": [1.0, 1.1], "fx": 0.55, "fy": 0.45, "dark": 0.05, "fit": 0}, {"k": "neowise", "t0": 4.5, "t1": 7.48, "z": [1.0, 1.1], "fx": 0.5, "fy": 0.4, "dark": 0.05, "fit": 0}, {"k": "trona", "t0": 7.48, "t1": 8.437, "z": [1.0, 1.1], "fx": 0.45, "fy": 0.4, "dark": 0.1, "fit": 0}, {"k": "radar", "t0": 8.437, "t1": 9.92, "z": [1.0, 1.08], "fx": 0.5, "fy": 0.3, "dark": 0.3, "fit": 1}, {"k": "rock", "t0": 9.92, "t1": 12.0, "z": [1, 1], "fx": 0.5, "fy": 0.5, "dark": 0, "fit": 0}, {"k": "winter", "t0": 12.0, "t1": 13.474, "z": [1.0, 1.12], "fx": 0.5, "fy": 0.4, "dark": 0.1, "fit": 0}, {"k": "fireball", "t0": 13.474, "t1": 14.5, "z": [1.0, 1.1], "fx": 0.5, "fy": 0.35, "dark": 0.05, "fit": 0}, {"k": "moon", "t0": 14.5, "t1": 16.182, "z": [1.0, 1.12], "fx": 0.5, "fy": 0.4, "dark": 0.05, "fit": 0}, {"k": "watcher", "t0": 16.182, "t1": 17.184, "z": [1.0, 1.08], "fx": 0.5, "fy": 0.45, "dark": 0.05, "fit": 0}, {"k": "car", "t0": 17.184, "t1": 18.5, "z": [1.0, 1.08], "fx": 0.5, "fy": 0.45, "dark": 0.1, "fit": 0}];
const STATES_IN = [{"at": null, "big": "60", "size": 330, "cap": "UP TO · SHOOTING STARS PER HOUR"}, {"at": 2.54, "big": "GEMINIDS", "size": 200, "cap": "PEAK TONIGHT · 13 → 14 DECEMBER"}, {"at": 4.5, "big": "COMETS", "white": true, "size": 200, "cap": "WHERE MOST METEOR SHOWERS COME FROM"}, {"at": 8.437, "big": "ASTEROID", "size": 200, "cap": "NOT A COMET"}, {"at": 9.28, "big": "3200 PHAETHON", "size": 150, "cap": "THE GEMINIDS' PARENT"}, {"at": 9.92, "big": "3+ MILES", "size": 200, "cap": "ABOUT 5 KILOMETRES WIDE", "y": 1000}, {"at": 12.0, "big": "DUST → LIGHT", "white": true, "size": 170, "cap": "EARTH CROSSES ITS DUST TRAIL"}, {"at": 14.5, "big": "DARK SKY", "white": true, "size": 190, "cap": "THE MOON SETS EARLY TONIGHT"}, {"at": 16.182, "big": "≈ 3 A.M.", "size": 220, "cap": "BEST TIME · YOUR LOCAL TIME"}];
const C = { bg: '#040A18', bg2: '#0C1B38', ink: '#040A18', acc: '#FFB03B', accL: '#FFC870', grey: '#B9C4DA', white: '#FFFFFF' };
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
const BURN = LT('l4').t0;
let IMGS = {}, BG = null; const BLUR = {};

// ---------------------------------------------------------------- live meteors (seeded schedule; denser during "burns up in our sky")
const RAD = { x: 170, y: 330 };  // radiant, upper left (Gemini)
const METEORS = (() => {
  const out = []; let t = 0.05, i = 0;
  while (t < EC - 0.3) {
    const dense = t > BURN - 0.2 && t < BURN + 1.9;
    const a = 0.25 + M.hash01(i, 7) * 1.0;             // direction away from the radiant (rad)
    const d0 = 120 + M.hash01(i, 11) * 520, len = 260 + M.hash01(i, 13) * 420;
    out.push({ t0: t, dur: 0.38 + M.hash01(i, 17) * 0.3, a, d0, len, w: 2.5 + M.hash01(i, 19) * 3.5 });
    t += dense ? 0.09 + M.hash01(i, 23) * 0.1 : 0.42 + M.hash01(i, 23) * 0.55; i++;
  }
  return out;
})();
function meteors(ctx, t) {
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.lineCap = 'round';
  for (const m of METEORS) {
    const p = (t - m.t0) / m.dur; if (p < 0 || p > 1.25) continue;
    const ca = Math.cos(m.a), sa = Math.sin(m.a), head = m.d0 + m.len * E.outCubic(Math.min(1, p)), tail = Math.max(m.d0, head - m.len * 0.75);
    const hx = RAD.x + ca * head, hy = RAD.y + sa * head, tx = RAD.x + ca * tail, ty = RAD.y + sa * tail;
    const fade = p > 1 ? 1 - (p - 1) / 0.25 : Math.min(1, p * 5);
    const g = ctx.createLinearGradient(tx, ty, hx, hy); g.addColorStop(0, 'rgba(255,200,112,0)'); g.addColorStop(0.7, `rgba(255,214,150,${0.55 * fade})`); g.addColorStop(1, `rgba(255,255,255,${fade})`);
    ctx.strokeStyle = g; ctx.lineWidth = m.w; ctx.beginPath(); ctx.moveTo(tx, ty); ctx.lineTo(hx, hy); ctx.stroke();
    const r = ctx.createRadialGradient(hx, hy, 0, hx, hy, m.w * 5); r.addColorStop(0, `rgba(255,255,255,${fade})`); r.addColorStop(1, 'rgba(255,190,90,0)');
    ctx.fillStyle = r; ctx.beginPath(); ctx.arc(hx, hy, m.w * 5, 0, TAU); ctx.fill();
  }
  ctx.restore();
}
// ---------------------------------------------------------------- persistent HUD: "METEORS SEEN" tally (every streak above counts)
function hud(ctx, t) {
  if (t >= EC) return;
  const n = METEORS.filter((m) => t >= m.t0 + m.dur * 0.5).length;
  const last = METEORS.filter((m) => t >= m.t0 + m.dur * 0.5).pop();
  const k = last ? 1 + 0.18 * Math.max(0, 1 - (t - last.t0 - last.dur * 0.5) / 0.18) : 1;
  ctx.save();
  text(ctx, 'GEMINIDS  ·  PEAK TONIGHT, 13 → 14 DEC', cx, 118, font(30, 800, UI), 'rgba(236,240,250,0.92)', 'center', 3);
  ctx.translate(cx, 214); ctx.fillStyle = 'rgba(4,10,24,0.62)'; M.rrect(ctx, -270, -46, 540, 92, 46); ctx.fill(); ctx.strokeStyle = 'rgba(255,176,59,0.7)'; ctx.lineWidth = 3; ctx.stroke();
  // little streak icon
  ctx.strokeStyle = C.acc; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-225, -20); ctx.lineTo(-185, 14); ctx.stroke();
  ctx.fillStyle = C.white; ctx.beginPath(); ctx.arc(-183, 16, 7, 0, TAU); ctx.fill();
  text(ctx, 'METEORS SEEN', -160, 12, font(32, 800, UI), C.grey, 'left', 2);
  ctx.save(); ctx.translate(200, 0); ctx.scale(k, k); text(ctx, '' + n, 0, 20, font(58, 700, D), C.accL, 'center'); ctx.restore();
  ctx.restore();
}
// ---------------------------------------------------------------- the asteroid graphic (code-drawn Phaethon: rock + dust trail + scale bar)
const ROCK = Array.from({ length: 22 }, (_, i) => 1 + (M.hash01(i, 41) - 0.5) * 0.28);
function asteroid(ctx, t, t0, t1) {
  ctx.drawImage(BG, 0, 0);
  for (let i = 0; i < 160; i++) { const x = M.hash01(i, 3) * W, y = M.hash01(i, 5) * H, tw = 0.5 + 0.5 * Math.sin(t * 3 + i); ctx.fillStyle = `rgba(255,255,255,${0.15 + 0.5 * M.hash01(i, 9) * tw})`; ctx.fillRect(x, y, 2.5, 2.5); }
  const p = prog(t, t0, t1), x = lerp(W * 0.68, W * 0.48, p), y = lerp(H * 0.30, H * 0.36, p), R = 150 * (1 + 0.12 * p);
  // dust trail (behind, toward upper right)
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 140; i++) { const q = M.hash01(i, 51), dd = R + q * 760, sp2 = (M.hash01(i, 53) - 0.5) * (40 + q * 220), drift = (t * 60 * (0.3 + M.hash01(i, 55))) % 80;
    const px = x + dd * 0.82 + drift, py = y - dd * 0.57 + sp2; ctx.fillStyle = `rgba(255,190,100,${0.5 * (1 - q)})`; ctx.beginPath(); ctx.arc(px, py, 2 + 4 * (1 - q), 0, TAU); ctx.fill(); }
  ctx.restore();
  ctx.save(); ctx.translate(x, y); ctx.rotate(t * 0.35);
  const g = ctx.createRadialGradient(-R * 0.4, -R * 0.4, R * 0.1, 0, 0, R * 1.15); g.addColorStop(0, '#8B7E74'); g.addColorStop(0.6, '#4A4240'); g.addColorStop(1, '#1A1716');
  ctx.fillStyle = g; ctx.beginPath(); ROCK.forEach((r, i) => { const a = (i / ROCK.length) * TAU; ctx[i ? 'lineTo' : 'moveTo'](Math.cos(a) * R * r, Math.sin(a) * R * r); }); ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgba(0,0,0,0.28)'; [[-40, 30, 30], [50, -20, 22], [10, 70, 18], [-60, -60, 16]].forEach(([a, b, r]) => { ctx.beginPath(); ctx.arc(a * R / 150, b * R / 150, r * R / 150, 0, TAU); ctx.fill(); });
  ctx.restore();
  // scale bar under the rock
  const k = E.outCubic(prog(t, T('over') - 0.1, T('over') + 0.5)); if (k > 0) {
    const bw = 2 * R * 1.05 * k, by = y + R + 70; ctx.strokeStyle = C.acc; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(x - R * 1.05, by); ctx.lineTo(x - R * 1.05 + bw, by); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x - R * 1.05, by - 18); ctx.lineTo(x - R * 1.05, by + 18); ctx.stroke(); if (k > 0.98) { ctx.beginPath(); ctx.moveTo(x + R * 1.05, by - 18); ctx.lineTo(x + R * 1.05, by + 18); ctx.stroke(); }
  }
}
// ---------------------------------------------------------------- photos: full-bleed, Ken Burns, METEOR WIPE cuts
function shot(ctx, sh, t) {
  if (sh.k === 'rock') { asteroid(ctx, t, sh.t0, sh.t1); return; }
  const im = IMGS[sh.k]; if (!im) return;
  const p = prog(t, sh.t0 - 0.3, sh.t1 + 0.3); const z = sh.z[0] * (sh.z[1] / sh.z[0]) ** p;
  if (sh.fit) { ctx.drawImage(BLUR[sh.k], 0, 0, W, H); const sc = Math.min((W - 40) / im.width, 1100 / im.height) * (z / sh.z[0]) ** 0.5, w = im.width * sc, h = im.height * sc;
    ctx.drawImage(im, cx - w / 2, (sh.fy || 0.42) * H - h / 2, w, h); }
  else M.cover(ctx, im, 0, 0, W, H, { fx: sh.fx + (sh.pan || 0) * p, fy: sh.fy, zoom: z });
  if (sh.dark) { ctx.fillStyle = `rgba(4,10,24,${sh.dark})`; ctx.fillRect(0, 0, W, H); }
}
function grade(ctx) {
  const g = ctx.createLinearGradient(0, H - 860, 0, H); g.addColorStop(0, 'rgba(4,10,24,0)'); g.addColorStop(0.5, 'rgba(4,10,24,0.72)'); g.addColorStop(1, 'rgba(4,10,24,0.96)');
  ctx.fillStyle = g; ctx.fillRect(0, H - 860, W, 860);
  const g4 = ctx.createLinearGradient(0, 800, 0, 1180); g4.addColorStop(0, 'rgba(4,10,24,0)'); g4.addColorStop(0.4, 'rgba(4,10,24,0.4)'); g4.addColorStop(0.8, 'rgba(4,10,24,0.4)'); g4.addColorStop(1, 'rgba(4,10,24,0)'); ctx.fillStyle = g4; ctx.fillRect(0, 800, W, 380);
  const g2 = ctx.createLinearGradient(0, 0, 0, 480); g2.addColorStop(0, 'rgba(4,10,24,0.85)'); g2.addColorStop(0.5, 'rgba(4,10,24,0.45)'); g2.addColorStop(1, 'rgba(4,10,24,0)');
  ctx.fillStyle = g2; ctx.fillRect(0, 0, W, 480);
}
function photos(ctx, t) {
  const i = SHOTS.findIndex((x) => t >= x.t0 && t < x.t1); if (i < 0) return false;
  const cur = SHOTS[i], prev = SHOTS[i - 1];
  const p = prev ? E.inOutCubic(prog(t, cur.t0, cur.t0 + 0.34)) : 1;
  ctx.fillStyle = C.bg; ctx.fillRect(0, 0, W, H);
  if (p < 1) { // METEOR WIPE: a glowing streak travels from upper right to lower left; behind its trail the new photo
    const sk = 700, x = lerp(W + sk + 60, -80, p);
    shot(ctx, prev, t);
    ctx.save(); ctx.beginPath(); ctx.moveTo(W, 0); ctx.lineTo(x - sk, 0); ctx.lineTo(x - sk * 2, H); ctx.lineTo(W, H); ctx.closePath();
    // the region to the right of the streak line = already passed = new photo
    ctx.restore();
    ctx.save(); ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(W + 10, 0); ctx.lineTo(W + 10, H); ctx.lineTo(x - sk, H); ctx.closePath(); ctx.clip(); shot(ctx, cur, t); ctx.restore();
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    const g = ctx.createLinearGradient(x, 0, x - sk, H); g.addColorStop(0, 'rgba(255,200,112,0.0)'); g.addColorStop(0.5, 'rgba(255,200,112,0.9)'); g.addColorStop(1, 'rgba(255,255,255,1)');
    ctx.strokeStyle = g; ctx.lineWidth = 16; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x - sk, H); ctx.stroke();
    ctx.lineWidth = 50; ctx.strokeStyle = 'rgba(255,176,59,0.18)'; ctx.stroke();
    ctx.restore();
  } else shot(ctx, cur, t);
  meteors(ctx, t);
  grade(ctx);
  const ph = PHOTOS[cur.k];
  if (ph && ph.name) text(ctx, ph.name, s.x + 14, 1515, font(34, 800, UI), C.accL, 'left', 2);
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
  text(ctx, S.big, 0, 75 + (f - 200) * 0.3, font(f, 700, D), S.white ? C.white : C.accL, 'center'); ctx.restore();
  if (!S.cap) return;
  const ca = i === 0 ? 1 : clamp((t - S.t - 0.12) / 0.22);
  ctx.save(); ctx.globalAlpha = ca; const f2 = M.fitSize(ctx, S.cap, 800, UI, W - 2 * s.x - 60, 46, 0.03);
  ctx.font = font(f2, 800, UI); const cw = ctx.measureText(S.cap).width + 3 * S.cap.length + 44; ctx.fillStyle = 'rgba(4,10,24,0.68)'; M.rrect(ctx, cx - cw / 2, top + 222 - f2 * 0.36 - 34, cw, 68, 12); ctx.fill(); ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 8; text(ctx, S.cap, cx, top + 222, font(f2, 800, UI), C.white, 'center', 3); ctx.restore();
}
// ---------------------------------------------------------------- end card
function endCard(ctx, t) {
  ctx.drawImage(BG, 0, 0); meteors(ctx, t - 0.0);
  const p = E.outCubic(prog(t, EC - 0.05, EC + 0.35)); ctx.save(); M.zoomAbout(ctx, 1.15 - 0.15 * p, cx, H / 2); ctx.globalAlpha = p;
  text(ctx, 'GEMINIDS  ·  LOOK UP TONIGHT', cx, 330, font(38, 800, UI), C.accL, 'center', 3);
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
    text(ctx, "would stay up till 3 a.m. with you", 50, 56, font(42, 800, UI), C.accL, 'center');
    ctx.restore(); }
  text(ctx, 'Sources: NASA · The Weather Network · Space.com', cx, 1545, font(25, 700, UI), 'rgba(180,190,208,0.9)', 'center');
  ctx.restore();
}
// ---------------------------------------------------------------- fixed subtitle bar (lower third), phrase chunks, never moves
const CHUNKS = (() => {
  const out = [];
  for (const L of TIMING.lines) {
    const sents = []; let cur = [];
    L.words.forEach((w) => { cur.push(w); if (w.br || (/[.!?:]$/.test(w.w) && w.w.length > 2) || (/,$/.test(w.w) && cur.length >= 3)) { sents.push(cur); cur = []; } }); if (cur.length) sents.push(cur);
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
  ctx.fillStyle = 'rgba(4,10,24,0.9)'; M.rrect(ctx, cx - 425, BAR_Y - h / 2, 850, h, 18); ctx.fill();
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
  ...METEORS.filter((m, i) => i % 3 === 0 && m.t0 > 0.5 && !(m.t0 > BURN - 0.2 && m.t0 < BURN + 1.9)).map((m) => [B(m.t0 + 0.05), 'meteor', 'tick']),
  [B(BURN), 'burst', 'pop'],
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
    const r = d.createRadialGradient(cx, 700, 40, cx, 700, 900); r.addColorStop(0, 'rgba(255,176,59,0.10)'); r.addColorStop(1, 'rgba(255,176,59,0)'); d.fillStyle = r; d.fillRect(0, 0, W, H);
    for (let i = 0; i < 220; i++) { d.fillStyle = `rgba(255,255,255,${0.1 + 0.5 * M.hash01(i, 77)})`; d.fillRect(M.hash01(i, 71) * W, M.hash01(i, 73) * H, 2.5, 2.5); } },
  draw(ctx, u, t) {
    if (t < EC) {
      if (!photos(ctx, t)) ctx.drawImage(BG, 0, 0);
      hud(ctx, t); card(ctx, t);
    } else endCard(ctx, t);
    subtitles(ctx, t);
  },
});
