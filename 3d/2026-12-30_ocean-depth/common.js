import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
export { THREE, mergeGeometries };
export const C = (h) => new THREE.Color(h), V = (x, y, z) => new THREE.Vector3(x, y, z);
export const mulberry = (a) => () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
export const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), ss = (a, b, x) => { x = cl((x - a) / (b - a)); return x * x * (3 - 2 * x); }, mix = (a, b, k) => a + (b - a) * k;
const P = new Uint8Array(65536); { const r = mulberry(7); for (let i = 0; i < 65536; i++) P[i] = r() * 256; }
export const hsh = (x, y) => P[((x & 255) + ((y & 255) << 8))] / 255;
export const vn = (x, y) => { const i = Math.floor(x), j = Math.floor(y); let u = x - i, v = y - j; u = u * u * u * (u * (u * 6 - 15) + 10); v = v * v * v * (v * (v * 6 - 15) + 10); return mix(mix(hsh(i, j), hsh(i + 1, j), u), mix(hsh(i, j + 1), hsh(i + 1, j + 1), u), v); };
export const fbm = (x, y, o = 4) => { let a = .5, s = 0, n = 0; for (let i = 0; i < o; i++) { s += a * vn(x, y); n += a; a *= .5; const X = x * 1.62 - y * 1.18 + 7.3; y = x * 1.18 + y * 1.62 + 3.1; x = X; } return s / n; };
export const ridge = (x, y, o = 5) => { let a = .5, s = 0, n = 0, w = 1; for (let i = 0; i < o; i++) { let q = 1 - Math.abs(vn(x, y) * 2 - 1); q = q * q * w; w = cl(q * 1.8); s += a * q; n += a; a *= .5; const X = x * 1.62 - y * 1.18 + 7.3; y = x * 1.18 + y * 1.62 + 3.1; x = X; } return s / n; };
export const table = (T) => (s) => { for (let i = 1; i < T.length; i++) if (s <= T[i][0]) { const a = T[i - 1], b = T[i], k = (s - a[0]) / (b[0] - a[0]), p = T[Math.max(0, i - 2)], q = T[Math.min(T.length - 1, i + 1)]; return a.slice(1).map((_, j) => { j++; const m0 = i > 1 ? (b[j] - p[j]) / (b[0] - p[0]) * (b[0] - a[0]) : b[j] - a[j], m1 = i < T.length - 1 ? (q[j] - a[j]) / (q[0] - a[0]) * (b[0] - a[0]) : b[j] - a[j]; const k2 = k * k, k3 = k2 * k; return (2 * k3 - 3 * k2 + 1) * a[j] + (k3 - 2 * k2 + k) * m0 + (3 * k2 - 2 * k3) * b[j] + (k3 - k2) * m1; }); } return T[T.length - 1].slice(1); };
export const geo = (p, ix, uv) => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); if (uv) g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); if (ix) g.setIndex(ix); g.computeVertexNormals(); return g; };
// grid surface f(u,v)->[x,y,z]; wrapV closes the seam normals
export const surf = (f, n, m, wrap = false, flip = false) => { const p = [], uv = [], ix = []; for (let i = 0; i <= n; i++) for (let j = 0; j <= m; j++) { p.push(...f(i / n, j / m)); uv.push(i / n, j / m); } for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) { const a = i * (m + 1) + j, b = a + m + 1; if (flip) ix.push(a, a + 1, b, a + 1, b + 1, b); else ix.push(a, b, a + 1, a + 1, b, b + 1); } const g = geo(p, ix, uv); if (wrap) { const N = g.attributes.normal; for (let i = 0; i <= n; i++) { const a = i * (m + 1), b = a + m, x = N.getX(a) + N.getX(b), y = N.getY(a) + N.getY(b), z = N.getZ(a) + N.getZ(b), l = Math.hypot(x, y, z) || 1; N.setXYZ(a, x / l, y / l, z / l); N.setXYZ(b, x / l, y / l, z / l); } } return g; };
export const plain = (g) => { const o = new THREE.BufferGeometry(); const h = g.index ? g.toNonIndexed() : g; o.setAttribute('position', h.attributes.position); o.setAttribute('normal', h.attributes.normal); return o; };
export const merge = (l) => mergeGeometries(l.map(plain));
export const bar = (a, b, r, r2 = r, n = 8) => { const d = b.clone().sub(a), g = new THREE.CylinderGeometry(r2, r, d.length(), n, 1); g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), d.clone().normalize())); const c = a.clone().add(b).multiplyScalar(.5); g.translate(c.x, c.y, c.z); return g; };
export const tube = (pts, r, n = 40, m = 8, closed = false) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, closed), n, r, m, closed);
export const box = (x, y, z, w, h, d) => { const g = new THREE.BoxGeometry(w, h, d); g.translate(x, y, z); return g; };
export const at = (g, x, y, z, rx = 0, ry = 0, rz = 0, s = 1) => { const o = new THREE.Object3D(); o.position.set(x, y, z); o.rotation.set(rx, ry, rz); o.scale.setScalar(s); o.updateMatrix(); return g.clone().applyMatrix4(o.matrix); };
// ---- SDF + surface nets
export const smin = (a, b, k) => { const h = Math.max(k - Math.abs(a - b), 0) / k; return Math.min(a, b) - h * h * k * .25; };
export const cap = (p, a, b, r1, r2 = r1) => { const bx = b[0] - a[0], by = b[1] - a[1], bz = b[2] - a[2], x = p[0] - a[0], y = p[1] - a[1], z = p[2] - a[2], h = cl((x * bx + y * by + z * bz) / (bx * bx + by * by + bz * bz)); return Math.hypot(x - bx * h, y - by * h, z - bz * h) - mix(r1, r2, h); };
export const ell = (p, c, r) => { const x = (p[0] - c[0]) / r[0], y = (p[1] - c[1]) / r[1], z = (p[2] - c[2]) / r[2], k0 = Math.hypot(x, y, z), k1 = Math.hypot(x / r[0], y / r[1], z / r[2]); return k1 < 1e-6 ? -Math.min(...r) : k0 * (k0 - 1) / k1; };
export function nets(f, lo, hi, h, col) {
  const n = [0, 1, 2].map(i => Math.ceil((hi[i] - lo[i]) / h) + 1), [X, Y, Z] = n, D = new Float32Array(X * Y * Z), id = (i, j, k) => i + X * (j + Y * k), at = (i, j, k) => [lo[0] + i * h, lo[1] + j * h, lo[2] + k * h];
  for (let k = 0; k < Z; k++) for (let j = 0; j < Y; j++) for (let i = 0; i < X; i++) D[id(i, j, k)] = f(at(i, j, k));
  const vi = new Int32Array(X * Y * Z).fill(-1), p = [], ix = [];
  for (let k = 0; k < Z - 1; k++) for (let j = 0; j < Y - 1; j++) for (let i = 0; i < X - 1; i++) { let c = 0, x = 0, y = 0, z = 0, s = 0; const d = []; for (let q = 0; q < 8; q++) { d[q] = D[id(i + (q & 1), j + (q >> 1 & 1), k + (q >> 2))]; if (d[q] < 0) s++; } if (s === 0 || s === 8) continue; for (let q = 0; q < 8; q++) for (const b of [1, 2, 4]) if (!(q & b)) { const a = d[q], e = d[q | b]; if ((a < 0) !== (e < 0)) { const t = a / (a - e); x += (q & 1) + (b === 1 ? t : 0); y += (q >> 1 & 1) + (b === 2 ? t : 0); z += (q >> 2) + (b === 4 ? t : 0); c++; } } vi[id(i, j, k)] = p.length / 3; p.push(lo[0] + (i + x / c) * h, lo[1] + (j + y / c) * h, lo[2] + (k + z / c) * h); }
  const quad = (a, b, c, d, fl) => { if (a < 0 || b < 0 || c < 0 || d < 0) return; fl ? ix.push(a, c, b, a, d, c) : ix.push(a, b, c, a, c, d); };
  for (let k = 1; k < Z - 1; k++) for (let j = 1; j < Y - 1; j++) for (let i = 1; i < X - 1; i++) { const a = D[id(i, j, k)] < 0; if (a !== D[id(i + 1, j, k)] < 0) quad(vi[id(i, j - 1, k - 1)], vi[id(i, j, k - 1)], vi[id(i, j, k)], vi[id(i, j - 1, k)], !a); if (a !== D[id(i, j + 1, k)] < 0) quad(vi[id(i - 1, j, k - 1)], vi[id(i - 1, j, k)], vi[id(i, j, k)], vi[id(i, j, k - 1)], !a); if (a !== D[id(i, j, k + 1)] < 0) quad(vi[id(i - 1, j - 1, k)], vi[id(i, j - 1, k)], vi[id(i, j, k)], vi[id(i - 1, j, k)], !a); }
  const g = geo(p, ix), N = g.attributes.normal, e = h * .4, cc = []; for (let i = 0; i < p.length; i += 3) { const q = [p[i], p[i + 1], p[i + 2]]; const gx = f([q[0] + e, q[1], q[2]]) - f([q[0] - e, q[1], q[2]]), gy = f([q[0], q[1] + e, q[2]]) - f([q[0], q[1] - e, q[2]]), gz = f([q[0], q[1], q[2] + e]) - f([q[0], q[1], q[2] - e]), l = Math.hypot(gx, gy, gz) || 1; N.setXYZ(i / 3, gx / l, gy / l, gz / l); if (col) cc.push(...col(q)); } if (col) g.setAttribute('color', new THREE.Float32BufferAttribute(cc, 3)); return g;
}
export const tex = (w, h, f, srgb = true) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; };
export const NOISE = `
float h21(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float n2(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(h21(i), h21(i+vec2(1,0)), f.x), mix(h21(i+vec2(0,1)), h21(i+vec2(1,1)), f.x), f.y); }
float fb(vec2 p){ return n2(p)*.5+n2(p*2.13+3.7)*.27+n2(p*4.31+9.1)*.15+n2(p*8.7+1.3)*.08; }
float n3(vec3 p){ return (n2(p.xy+p.z*.7)+n2(p.yz*1.03+p.x*.6+11.)+n2(p.zx*.97+p.y*.5+23.))/3.; }
`;
