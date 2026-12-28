import { build } from './scene.js';
import * as THREE from 'three';
const Q = new URLSearchParams(location.search), sc = +(Q.get('s') || 1), W = 1080, H = 1920;
const FN = { display: 'Disp' }; for (const [n, f] of [['Disp', 'display.otf'], ['UI', 'ui.otf']]) { const ff = new FontFace(n, `url(fonts/${f})`); await ff.load(); document.fonts.add(ff); }
const T = await (await fetch('timing.json')).json(); // {dur, marks:{...}, subs:[...]}
const M = T.marks, w3 = build(Math.round(W * sc), Math.round(H * sc), FN);
const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), ss = (a, b, x) => { x = cl((x - a) / (b - a)); return x * x * x * (x * (6 * x - 15) + 10); }, mix = (a, b, k) => a + (b - a) * k, C = (h) => new THREE.Color(h);
const spring = (x) => x <= 0 ? 0 : 1 - Math.exp(-7 * x) * Math.cos(11 * x);
// ---- looks (linear light multipliers as colours)
const Lk = (o) => ({ fog: C(o.fog), sun: C(o.sun).multiplyScalar(o.sk), dir: new THREE.Vector3(...o.dir), amb: C(o.amb).multiplyScalar(o.ak), top: C(o.top), mid: C(o.mid), hor: C(o.hor), cc: C(o.cc), deep: C(o.deep), shal: C(o.shal), lift: C(o.lift || '#000').multiplyScalar(.25), gain: C(o.gain || '#fff'), dens: o.dens, night: o.night, cloud: o.cloud, sat: o.sat, exp: o.exp, bloom: o.bloom });
const LOOK = {
  dry: Lk({ fog: '#d08a52', sun: '#ffb070', sk: 1.35, dir: [-.75, .42, .35], amb: '#a3a0b4', ak: .62, top: '#5f6f86', mid: '#d79a68', hor: '#f0b070', cc: '#f3c79a', deep: '#17313a', shal: '#4d8a80', dens: .0014, night: .30, cloud: .35, sat: 1.10, exp: 1.22, bloom: .55 }),
  y1882: Lk({ fog: '#e0c096', sun: '#ffd79a', sk: 1.25, dir: [-.62, .40, .30], amb: '#a7b4bb', ak: .62, top: '#5f8fae', mid: '#b9c6bd', hor: '#f3d9a8', cc: '#fff0d6', deep: '#0c3f4c', shal: '#3fa39a', dens: .0011, night: 0, cloud: .55, sat: .92, exp: .92, bloom: .4, gain: '#fff3dc' }),
  y1977: Lk({ fog: '#a9c6cf', sun: '#fff0d2', sk: 1.35, dir: [.55, .75, .40], amb: '#9ab4c8', ak: .65, top: '#2f6fa6', mid: '#7fb0cc', hor: '#cfe0df', cc: '#ffffff', deep: '#083a52', shal: '#3aa3a0', dens: .0008, night: 0, cloud: .45, sat: 1.02, exp: .88, bloom: .35 }),
  y1995: Lk({ fog: '#d8a59a', sun: '#ffb48a', sk: 1.15, dir: [.70, .22, -.35], amb: '#8d92b4', ak: .62, top: '#4a5f96', mid: '#c592a0', hor: '#ffc08c', cc: '#ffd2bd', deep: '#0f3350', shal: '#4a93a0', dens: .0010, night: .12, cloud: .6, sat: 1.08, exp: .95, bloom: .5 }),
  hot: Lk({ fog: '#e8cfa6', sun: '#ffe2ae', sk: 1.5, dir: [-.55, .62, .45], amb: '#a9b4c0', ak: .62, top: '#4a86b4', mid: '#a9c4c8', hor: '#f3dcae', cc: '#fff4e0', deep: '#0b3d55', shal: '#43a39c', dens: .0012, night: 0, cloud: .3, sat: 1.04, exp: .92, bloom: .5 }),
  y2026: Lk({ fog: '#4a3a5c', sun: '#8f7bd0', sk: .32, dir: [.35, .5, .55], amb: '#4a5488', ak: .42, top: '#0b1230', mid: '#33305f', hor: '#b2566a', cc: '#7a4a70', deep: '#050f22', shal: '#17404f', dens: .0011, night: 1, cloud: .5, sat: 1.18, exp: 1.12, bloom: 1.0 }),
};
const lerpL = (a, b, k) => { const o = {}; for (const q in a) o[q] = typeof a[q] === 'number' ? mix(a[q], b[q], k) : a[q].clone().lerp(b[q], k); return o; };
// ---- keyed tracks
const E = M, D = T.dur; const TR = 1.15;
const seq = (t, ks) => { let v = ks[0][1]; for (let i = 1; i < ks.length; i++) { const [a, val, len] = ks[i]; const k = ss(a, a + (len ?? TR), t); v = Array.isArray(v) ? v.map((x, j) => mix(x, val[j], k)) : mix(v, val, k); } return v; };
const yr = (t) => seq(t, [[0, 2100], [E.back, 1882, E.y1882 - E.back + .2], [E.y1977 + .5, 1977, E.dusdu - E.y1977 + .3], [E.y1995 - .2, 1995, E.qalxdi - E.y1995 + .5], [E.y2026 + .3, 2026, E.asagi - E.y2026], [E.y2100 + 1.0, 2100, E.nine - E.y2100]]);
const lv = (t) => seq(t, [[0, -18], [E.back + .1, 3.8, E.y1882 - E.back + .9], [E.y1977 + .5, 0, E.dusdu - E.y1977 + .3], [E.y1995 - .2, 2.4, E.qalxdi - E.y1995 + .5], [E.y2026 + .3, -.1, E.asagi - E.y2026], [E.y2100 + 1.0, -9.1, E.nine - E.y2100], [E.nine + 1.1, -18.1, E.enable - E.nine]]);
export const state = (t) => {
  let look = LOOK.dry; for (const [a, n, len] of [[E.back + .6, 'y1882', 2.2], [E.y1977 + .6, 'y1977', 2.6], [E.y1995 - .2, 'y1995', 2.4], [E.y2026, 'y2026', 2.2], [E.why - .1, 'hot', 1.8], [E.y2100 + .8, 'dry', 3.4]]) { const k = ss(a, a + len, t); if (k > 0) look = k >= 1 ? LOOK[n] : lerpL(look, LOOK[n], k); }
  const level = lv(t), v = Math.abs(lv(t + .02) - lv(t - .02)) / .04;
  const c0 = [4.5, -7.3, 47, 1.2, 1.6, -6, 50];
  const cs = seq(t, [[0, c0], [0, [1.5, -7.0, 39, 1.0, .8, -6, 50], E.dib],
    [E.dib - .2, [-19, -6.6, 25, -6, -3.2, 0, 50], E.eger - E.dib + 1.2],            // round the stern: propeller + rudder in the open
    [E.eger + 1.0, [-9, 7.5, 58, .8, 3.5, -30, 50], E.back - E.eger - .9],           // crane up: the whole bay is dry
    [E.back + .1, [4, 11.5, 52, 1, 9.5, -40, 46], E.y1882 - E.back + .8],
    [E.y1882 + .9, [-1, 9.2, 46, 0, 6.0, -40, 47], E.y1977 - E.y1882 - .8],
    [E.y1977, [1.0, 6.0, 44, -.4, 5.0, -20, 46], 2.6], [E.y1977 + 2.6, [2.5, 3.6, 44, -.6, 4.6, -20, 46], E.cox - E.y1977 - 2.4],
    [E.cox, [-.5, 3.2, 41, -1.2, 5.2, -20, 45], E.y1995 - E.cox], [E.y1995, [-6, 7.0, 47, 0, 6.6, -30, 46], E.qalxdi - E.y1995 + .4],
    [E.y2026 - .1, [5.0, 4.4, 55, 1.3, 11.6, -40, 50], 3.0], [E.y2026 + 2.9, [2.0, 3.6, 52, 1.0, 12.2, -40, 50], E.why - E.y2026 - 2.8],
    [E.why, [-3, 9.5, 56, 0, 6.5, -30, 48], 2.6], [E.why + 2.6, [2, 7.0, 52, 0, 6.5, -30, 47], E.y2100 - E.why - 2.4],
    [E.y2100 + .6, [-8, -2.2, 53, .5, 1.5, -10, 50], E.nine - E.y2100 + .8], [E.nine + 1.4, [-3, -5.2, 51, .8, 2.6, -10, 50], E.ask - E.nine - .8], [E.ask, c0, D - E.ask - .05]]);
  const cam = { p: cs.slice(0, 3), l: cs.slice(3, 6), fov: cs[6] }; const fl = level + 1.7; if (level > -11) cam.p[1] = cam.p[1] < fl ? mix(cam.p[1], fl, ss(-11, -9.5, level)) : cam.p[1]; const bw = Math.sin(Math.PI * t / D); cam.p[1] += Math.sin(t * .9) * .05 * bw; cam.p[0] += Math.sin(t * .7) * .06 * bw;
  const shipX = seq(t, [[0, 0], [E.back + .7, -95, 2.0], [E.y1882 - .2, 78, .01], [E.y1977 + 1.6, 0, 3.4]]);
  const R0 = ss(E.eger + 1.2, E.eger + 1.7, t) * (1 - ss(E.back + .1, E.back + .5, t)), pop = (a) => Math.max(R0, spring(t - a)) * (1 - ss(E.sizce - .4, E.sizce + .1, t));
  const sx = t < E.y1977 + 1 ? mix(62, 1, 1 - Math.pow(1 - cl((t - E.y1882 + 1.5) / 3.2), 3)) - .9 * Math.max(0, t - E.y1882) : 0; const sOut = 85 * ss(E.y1977 + .4, E.y1977 + 3.2, t);
  return { t, look, level, shipX: Math.abs(shipX) > 76 ? -99 : shipX, shipRy: -.42, soviet: seq(t, [[0, 1], [E.back + .5, 0, 2.0], [E.y1977 + 2.3, 1, 4.6]]), modern: seq(t, [[0, 1], [E.back + .5, 0, 1.8], [E.y2026 + 1.7, 1, 2.6]]), sail: t > E.y1882 - 1.4 && t < E.y1977 + 3.1 ? 1 : 0, sailX: (t < E.y1977 + .4 ? sx : mix(62, 1, 1) - .9 * (t - E.y1882)) - sOut, rust: seq(t, [[0, 1], [E.back + .3, 0, 1.3], [E.y2100 + 1.0, 1, 4.5]]), chop: .85 + cl(v * .06, 0, .7), rush: cl(v * .10, 0, 1), wet: ss(E.y2100 + 1.2, E.nine + 1, t) * (1 - ss(E.nine + 2.5, D - .4, t)) * .75, gulls: seq(t, [[0, 0], [E.y1882 - .4, 1, .8], [E.y2026 - .3, 0, .8]]), dust: seq(t, [[0, 1], [E.back + .1, 0, .9], [E.nine + .5, 1, 2.5]]), ghost: ss(E.eger + .9, E.eger + 2.0, t) * (1 - ss(E.back - .1, E.back + .5, t)), vapour: ss(E.evap - .4, E.evap + .8, t) * (1 - ss(E.y2100 + .2, E.y2100 + 1.6, t)),
    rings: { 1882: pop(E.y1882 + 1.6), 1977: pop(E.dusdu + .2), 1995: pop(E.qalxdi - .1), 2026: pop(E.asagi) }, pole: spring(t - E.eger - .9) * (1 - ss(E.sizce - .5, E.sizce + .3, t)), cam };
};
// ---- 2D overlay
const cv = document.getElementById('c'); cv.width = W; cv.height = H; const c = cv.getContext('2d'); const YEL = '#ffc533';
const txt = (s, x, y, sz, f = 'Disp', col = '#fff', al = 'left') => { c.font = `${f === 'Disp' ? 700 : 600} ${sz}px ${f}`; c.textAlign = al; c.textBaseline = 'alphabetic'; c.fillStyle = col; c.fillText(s, x, y); return c.measureText(s).width; };
const shd = (a) => { c.shadowColor = `rgba(0,0,0,${a})`; c.shadowBlur = 26; c.shadowOffsetY = 4; };
const noS = () => { c.shadowColor = 'transparent'; c.shadowBlur = 0; c.shadowOffsetY = 0; };
const STEPS = [[E.y1882 - .2, 1882, 'Dəniz ən yüksək həddindədir'], [E.y1977, 1977, 'Su dörd metrə yaxın endi'], [E.y1995 - .1, 1995, 'Dəniz geri qayıtdı'], [E.y2026, 2026, 'Yeni mənfi rekord'], [E.why - .05, 'Bəs niyə?', ''], [E.y2100, 2100, 'Daha 9–18 metr aşağı']];
function overlay(t) {
  let g = c.createLinearGradient(0, 0, 0, 620); g.addColorStop(0, 'rgba(8,10,20,.58)'); g.addColorStop(.6, 'rgba(8,10,20,.24)'); g.addColorStop(1, 'rgba(8,10,20,0)'); c.fillStyle = g; c.fillRect(0, 0, W, 620); g = c.createLinearGradient(0, 1250, 0, H); g.addColorStop(0, 'rgba(8,10,20,0)'); g.addColorStop(1, 'rgba(8,10,20,.45)'); c.fillStyle = g; c.fillRect(0, 1250, W, H - 1250);
  const x0 = 72; c.save(); shd(.6); const Y = yr(t);
  let k = -1; STEPS.forEach((s, i) => { if (t >= s[0]) k = i; });
  if (t < E.back + .1) { if (t < E.eger + .9) { txt('Bu gəmi', x0, 290, 108); txt('dənizin dibindədir', x0, 406, 108, 'Disp', YEL); } else { const p = spring(t - E.eger - .9); c.save(); c.translate(x0, 330); c.scale(mix(.86, 1, p), mix(.86, 1, p)); txt('2100', -6, 0, 190); c.restore(); txt('Bakı sahili, proqnoz', x0, 412, 58, 'Disp', YEL); } }
  else if (k < 0) { txt(String(Math.round(Y)), x0 - 6, 392, 190); txt('Zaman geri gedir', x0, 470, 56, 'Disp', YEL); }
  else { const s = STEPS[k], p = spring(t - s[0]), a = cl((t - s[0]) * 6); const n = STEPS.length; txt(`${k + 1}/${n}`, x0, 226, 50, 'Disp', YEL); const bx = x0 + 104, bw = 74; for (let i = 0; i < n; i++) { const f = i < k ? 1 : i > k ? 0 : cl((t - s[0]) / ((STEPS[i + 1]?.[0] ?? D) - s[0])); c.save(); noS(); c.fillStyle = 'rgba(255,255,255,.34)'; c.beginPath(); c.roundRect(bx + i * (bw + 12), 206, bw, 9, 5); c.fill(); if (f > 0) { c.fillStyle = YEL; c.beginPath(); c.roundRect(bx + i * (bw + 12), 206, Math.max(9, bw * f), 9, 5); c.fill(); } c.restore(); }
    c.save(); c.translate(x0, 392); const z = mix(.9, 1, p); c.scale(z, z); txt(typeof s[1] === 'number' ? String(Math.round(Y)) : s[1], -6, 0, typeof s[1] === 'number' ? 190 : 150); c.restore(); if (s[2]) { c.globalAlpha = a; const lab = k === 1 && t < E.dusdu - 1.2 ? 'Su çəkilməyə başlayır' : k === 3 && t < E.asagi - 1 ? 'Dəniz yenidən çəkilir' : s[2]; if (k === 3 && t >= E.asagi - 1) { c.font = '700 56px Disp'; const w = c.measureText(s[2]).width; c.fillStyle = '#e8402a'; c.beginPath(); c.roundRect(x0 - 4, 418, w + 44, 78, 18); c.fill(); txt(s[2], x0 + 18, 476, 56); } else txt(lab, x0 + (1 - p) * -30, 470, 56, 'Disp', YEL); c.globalAlpha = 1; } }
  // level read-out, top right
  if (t > E.y1882 - .2) { c.globalAlpha = ss(E.y1882 - .2, E.y1882 + .1, t) * (1 - ss(E.why - .3, E.why, t) + ss(E.y2100, E.y2100 + .3, t)); if (c.globalAlpha > .01) { const s = '−' + Math.abs(-29 + lv(t)).toFixed(1).replace('.', ',') + ' m'; txt(s, W - 72, 372, 96, 'Disp', '#fff', 'right'); txt('okean səviyyəsindən', W - 72, 264, 32, 'UI', '#eef1f5', 'right'); } c.globalAlpha = 1; }
  c.restore();
  // why card
  const wy = ss(E.volqa - .1, E.volqa + .3, t) * (1 - ss(E.y2100 - .35, E.y2100, t)); if (wy > .01) { c.save(); c.globalAlpha = wy; const y = 470; c.fillStyle = 'rgba(9,11,20,.72)'; c.beginPath(); c.roundRect(x0 - 12, y, 960, 330, 34); c.fill(); const x = x0 + 30, bw = 640;
    txt('Volqanın gətirdiyi su, ildə', x, y + 66, 38, 'UI', '#dfe6ee'); const b1 = ss(E.volqa, E.volqa + .9, t), b2 = ss(E.amma - .1, E.amma + 1.0, t); const bar = (yy, f, col, lab, val, a) => { c.globalAlpha = wy * a; c.fillStyle = 'rgba(255,255,255,.14)'; c.beginPath(); c.roundRect(x, yy, bw, 62, 14); c.fill(); if (f > .03) { c.fillStyle = col; c.beginPath(); c.roundRect(x, yy, bw * f, 62, 14); c.fill(); } txt(lab, x + 22, yy + 43, 34, 'UI', '#0d1420'); txt(val, x + bw + 24, yy + 45, 44, 'Disp', '#fff'); }; bar(y + 98, b1 * .98, '#59b9ff', 'Adətən', '~250 km³', b1); bar(y + 178, b2 * .98 * 221 / 250, '#ff9a5c', 'Son illər', '210–232', b2);
    const b3 = ss(E.evap - .1, E.evap + .4, t); c.globalAlpha = wy * b3; txt('+ isti hava: buxarlanma artır', x, y + 294, 40, 'Disp', YEL); c.restore(); }
  const sb = T.subs.find(q => t >= q.t0 && t < q.t1); if (sb) { const ln = sb.text.split('|'), sz = 54, lh = 68, y0 = 1500 - (ln.length - 1) * lh / 2; c.font = `600 ${sz}px UI`; const mw = Math.max(...ln.map(l => c.measureText(l).width)); c.save(); c.fillStyle = 'rgba(9,11,20,.76)'; c.beginPath(); c.roundRect(W / 2 - mw / 2 - 38 - 20, y0 - 62, mw + 76, ln.length * lh + 34, 26); c.fill(); c.restore(); ln.forEach((l, i) => txt(l, W / 2 - 20, y0 + i * lh, sz, 'UI', '#fff', 'center')); }
  if (t > E.sizce + .4) { const p = spring(t - E.sizce - .4); c.save(); c.translate(W / 2 - 20, 1290); c.scale(p, p); c.font = '700 60px Disp'; const s = 'Şərhə yaz: hə, yoxsa yox?', w = c.measureText(s).width; c.fillStyle = YEL; shd(.4); c.beginPath(); c.roundRect(-w / 2 - 44, -62, w + 88, 118, 32); c.fill(); noS(); txt(s, 0, 20, 60, 'Disp', '#14100a', 'center'); c.restore(); }
  c.save(); c.globalAlpha = .8; shd(.5); txt('@bilirdinizmi_az', x0, 140, 32, 'UI', '#fff'); txt('Sxematik 3D təsvir', W - 72, 140, 28, 'UI', '#fff', 'right'); c.restore();
}
window.seek = (t, ov = true) => { const t0 = performance.now(); const st = state(t); const CC = Q.get('cam'); if (CC) { const v = CC.split(',').map(Number); st.cam = { p: v.slice(0, 3), l: v.slice(3, 6), fov: v[6] }; ov = false; } w3.render(st); w3.gl.readPixels(0, 0, 1, 1, w3.gl.RGBA, w3.gl.UNSIGNED_BYTE, new Uint8Array(4)); c.imageSmoothingQuality = 'high'; c.drawImage(w3.canvas, 0, 0, W, H); if (ov) overlay(t); return performance.now() - t0; };
window.shot = (t, q = .93, ov = true) => { const ms = window.seek(t, ov); return [cv.toDataURL('image/jpeg', q).slice(23), ms]; };
window.DUR = D; window.ready = true;
window.dbg = (t) => { const R = w3.R, o = {}; w3.render(state(t)); const rd = (rt, n) => { const b = new Uint16Array(4); try { R.readRenderTargetPixels(rt, rt.width >> 1, rt.height >> 1, 1, 1, b); o[n] = [...b].map(x => THREE.DataUtils.fromHalfFloat(x)); } catch (e) { o[n] = String(e); } }; for (const k in w3.rts) rd(w3.rts[k], k); o.err = w3.gl.getError(); o.info = R.info.render; return o; };
