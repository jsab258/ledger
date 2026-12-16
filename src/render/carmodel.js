// Procedural cars. The body is a loft of cross-sections along the length: sill, lower side, a shoulder
// crease, glass leaning inward, roof. Wheel arches are cut out of the side; glass, bumpers, lamps and
// wheels are separate so they can be lit, broken or hung loose.
import { THREE, lit, tex } from './core.js';
import { clamp, clamp01, lerp, smoothstep, rng, vnoise } from '../qr/util.js';
// LEDGER: the study's car model, ported whole from production/lane/blueprint/quay-run/source/src/gfx/carmodel.js
// (B2 Reads "the cab's look starts from the study's own car"). The study's Geo builder and canvas helpers are
// carried here so the lofted body, glass, mirrors, wipers, lamps and wheels are the study's own.
const canvas = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; };
const canvasTex = (c, srgb = true, repeat = false) => tex(c, repeat, srgb);
class Geo {
  constructor() { this.p = []; this.n = []; this.u = []; this.c = []; this.i = []; this.x = []; }
  get count() { return this.p.length / 3; }
  vert(x, y, z, nx, ny, nz, u, v, r = 1, g = 1, b = 1) { this.p.push(x, y, z); this.n.push(nx, ny, nz); this.u.push(u, v); this.c.push(r, g, b); return this.p.length / 3 - 1; }
  tri(a, b, c) { this.i.push(a, b, c); }
  quad(a, b, c, d, col = [1, 1, 1], uv = [0, 0, 1, 1], extra) {
    const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2], vx = d[0] - a[0], vy = d[1] - a[1], vz = d[2] - a[2];
    let nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx; const l = Math.hypot(nx, ny, nz) || 1; nx /= l; ny /= l; nz /= l;
    const k = this.count, [u0, v0, u1, v1] = uv;
    this.vert(a[0], a[1], a[2], nx, ny, nz, u0, v0, col[0], col[1], col[2]); this.vert(b[0], b[1], b[2], nx, ny, nz, u1, v0, col[0], col[1], col[2]);
    this.vert(c[0], c[1], c[2], nx, ny, nz, u1, v1, col[0], col[1], col[2]); this.vert(d[0], d[1], d[2], nx, ny, nz, u0, v1, col[0], col[1], col[2]);
    this.i.push(k, k + 1, k + 2, k, k + 2, k + 3);
    if (extra) for (let q = 0; q < 4; q++) this.x.push(...extra);
    return k;
  }
  box(cx, cy, cz, sx, sy, sz, col = [1, 1, 1], yaw = 0, uvScale = 1, skip = '') {
    const hx = sx / 2, hy = sy / 2, hz = sz / 2, c = Math.cos(yaw), s = Math.sin(yaw);
    const P = (x, y, z) => [cx + x * c + z * s, cy + y, cz - x * s + z * c];
    const f = (a, b, c2, d, w, h) => this.quad(a, b, c2, d, col, [0, 0, w * uvScale, h * uvScale]);
    if (!skip.includes('+z')) f(P(-hx, -hy, hz), P(hx, -hy, hz), P(hx, hy, hz), P(-hx, hy, hz), sx, sy);
    if (!skip.includes('-z')) f(P(hx, -hy, -hz), P(-hx, -hy, -hz), P(-hx, hy, -hz), P(hx, hy, -hz), sx, sy);
    if (!skip.includes('+x')) f(P(hx, -hy, hz), P(hx, -hy, -hz), P(hx, hy, -hz), P(hx, hy, hz), sz, sy);
    if (!skip.includes('-x')) f(P(-hx, -hy, -hz), P(-hx, -hy, hz), P(-hx, hy, hz), P(-hx, hy, -hz), sz, sy);
    if (!skip.includes('+y')) f(P(-hx, hy, hz), P(hx, hy, hz), P(hx, hy, -hz), P(-hx, hy, -hz), sx, sz);
    if (!skip.includes('-y')) f(P(-hx, -hy, -hz), P(hx, -hy, -hz), P(hx, -hy, hz), P(-hx, -hy, hz), sx, sz);
  }
  cyl(cx, y0, cz, r0, y1, r1, n, col = [1, 1, 1], cap = true) {
    for (let k = 0; k < n; k++) {
      const a0 = k / n * Math.PI * 2, a1 = (k + 1) / n * Math.PI * 2, c0 = Math.cos(a0), s0 = Math.sin(a0), c1 = Math.cos(a1), s1 = Math.sin(a1);
      const b = this.count, sl = (r0 - r1) / (y1 - y0);
      for (const [cc, ss, r, y] of [[c0, s0, r0, y0], [c1, s1, r0, y0], [c1, s1, r1, y1], [c0, s0, r1, y1]]) { const l = Math.hypot(1, sl); this.vert(cx + cc * r, y, cz + ss * r, cc / l, sl / l, ss / l, k / n, (y - y0), col[0], col[1], col[2]); }
      this.i.push(b, b + 2, b + 1, b, b + 3, b + 2);
      if (cap && r1 > 0.001) { const t = this.count; this.vert(cx, y1, cz, 0, 1, 0, 0.5, 0.5, col[0], col[1], col[2]); this.vert(cx + c0 * r1, y1, cz + s0 * r1, 0, 1, 0, 0, 0, col[0], col[1], col[2]); this.vert(cx + c1 * r1, y1, cz + s1 * r1, 0, 1, 0, 1, 0, col[0], col[1], col[2]); this.i.push(t, t + 2, t + 1); }
    }
  }
  build(extraName, extraSize) {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(this.n, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(this.u, 2)); g.setAttribute('color', new THREE.Float32BufferAttribute(this.c, 3));
    if (extraName) g.setAttribute(extraName, new THREE.Float32BufferAttribute(this.x, extraSize));
    g.setIndex(this.i); g.computeBoundingSphere();
    return g;
  }
}

const TUMBLE = Math.tan(21 * Math.PI / 180), SILL = 0.2, D2R = Math.PI / 180;
export const STYLES = {
  hatch: { zR: -1.94, zF: 2.02, axle: 1.22, halfW: 0.82, arch: 0.345, belt: 0.9,
    top: [[-1.94, 0.52], [-1.905, 0.62], [-1.865, 0.85], [-1.8, 0.93], [-1.22, 1.365], [-0.3, 1.4], [0.36, 1.385], [0.96, 0.925], [1.4, 0.875], [1.8, 0.8], [1.94, 0.72], [1.99, 0.62], [2.02, 0.5]],
    side: [[-1.06, -0.07], [0.03, 0.9]], front: [0.4, 0.93], rear: [-1.74, -1.27], scuttle: [0.93, 1.03] },
  saloon: { zR: -2.1, zF: 2.14, axle: 1.27, halfW: 0.84, arch: 0.35, belt: 0.91,
    top: [[-2.1, 0.54], [-2.07, 0.66], [-2.03, 0.9], [-1.95, 0.955], [-1.32, 0.975], [-0.82, 1.37], [-0.2, 1.4], [0.42, 1.385], [1.02, 0.93], [1.5, 0.88], [1.9, 0.8], [2.05, 0.72], [2.11, 0.62], [2.14, 0.5]],
    side: [[-0.94, -0.07], [0.03, 0.96]], front: [0.46, 0.99], rear: [-1.27, -0.87], scuttle: [0.99, 1.09] },
  estate: { zR: -2.14, zF: 2.1, axle: 1.27, halfW: 0.83, arch: 0.35, belt: 0.91,
    top: [[-2.14, 0.54], [-2.11, 0.66], [-2.08, 0.92], [-2.03, 0.95], [-1.84, 1.36], [-0.3, 1.41], [0.4, 1.39], [1.0, 0.93], [1.46, 0.88], [1.86, 0.8], [2.01, 0.72], [2.07, 0.62], [2.1, 0.5]],
    side: [[-1.74, -1.02], [-0.94, -0.07], [0.03, 0.94]], front: [0.44, 0.97], rear: [-2.0, -1.88], scuttle: [0.97, 1.07] },
  van: { zR: -2.2, zF: 2.2, axle: 1.3, halfW: 0.9, arch: 0.36, belt: 1.02,
    top: [[-2.2, 0.56], [-2.18, 0.7], [-2.16, 1.6], [-2.08, 1.78], [-0.3, 1.8], [0.62, 1.76], [1.18, 1.1], [1.62, 1.02], [2.0, 0.92], [2.12, 0.8], [2.17, 0.66], [2.2, 0.5]],
    side: [[0.06, 1.1]], front: [0.68, 1.15], rear: [-9, -9], scuttle: [1.15, 1.25] },
};

function topAt(S, z) { const t = S.top; if (z <= t[0][0]) return t[0][1]; for (let i = 1; i < t.length; i++) if (z <= t[i][0]) { const a = t[i - 1], b = t[i]; return a[1] + (b[1] - a[1]) * (z - a[0]) / (b[0] - a[0]); } return t[t.length - 1][1]; }
function widthAt(S, z) { const fr = clamp01((z - (S.zF - 0.5)) / 0.5), rr = clamp01((S.zR + 0.46 - z) / 0.46); return S.halfW * (1 - 0.075 * fr * fr - 0.19 * Math.pow(fr, 6)) * (1 - 0.05 * rr * rr - 0.2 * Math.pow(rr, 6)); }
function ringAt(S, z) {
  const T = topAt(S, z), W = widthAt(S, z), yb = Math.min(S.belt, T - 0.03), g = smoothstep(0.07, 0.2, T - yb), Wl = W - 0.03, p = [];
  p[0] = [0, SILL]; p[1] = [Wl * 0.55, SILL]; p[2] = [Wl - 0.035, SILL]; p[3] = [Wl, SILL + 0.045]; p[4] = [W - 0.012, SILL + 0.12];
  for (let k = 1; k <= 6; k++) { const t = k / 7; p[4 + k] = [W - 0.012 * (1 - t) * (1 - t), lerp(SILL + 0.12, yb, t)]; }
  p[11] = [W, yb]; p[12] = [W - 0.02, yb + 0.014];
  const h = T - yb, ye = T - 0.06, xe = W - 0.02 - Math.max(0, ye - yb - 0.014) * TUMBLE;
  const deck = [[W - 0.035, yb + 0.014 + h * 0.35], [W - 0.06, yb + 0.014 + h * 0.7], [W - 0.09, T - 0.008], [W - 0.13, T], [(W - 0.13) * 0.66, T + 0.008], [(W - 0.13) * 0.33, T + 0.014], [0, T + 0.016]];
  const glass = [[lerp(W - 0.02, xe, 1 / 3), lerp(yb + 0.014, ye, 1 / 3)], [lerp(W - 0.02, xe, 2 / 3), lerp(yb + 0.014, ye, 2 / 3)], [xe, ye], [xe - 0.055, ye + 0.042], [(xe - 0.055) * 0.66, T - 0.002], [(xe - 0.055) * 0.33, T + 0.004], [0, T + 0.006]];
  for (let k = 0; k < 7; k++) p[13 + k] = [lerp(deck[k][0], glass[k][0], g), lerp(deck[k][1], glass[k][1], g)];
  return { p, T, W, yb, g };
}
const BANDS = [[0, 3], [3, 11], [11, 12], [12, 15], [15, 16], [16, 19]];
const inRange = (rs, z) => { for (const r of rs) if (z > r[0] && z < r[1]) return true; return false; };

// Build the shell. Returns geometries per material group plus the layout the lamps and bumpers need.
export function buildShell(S, opt = {}) {
  // opt.doors: the two front doors come out as their own pieces (skin and glass, per side), leaving the openings
  const door = opt.doors ? S.side[S.side.length - 1] : null;
  // stations: forced at every feature, filled in between
  const forced = new Set([S.zR, S.zF, -S.axle - S.arch - 0.04, -S.axle + S.arch + 0.04, S.axle - S.arch - 0.04, S.axle + S.arch + 0.04, -S.axle, S.axle]);
  for (const t of S.top) forced.add(t[0]); for (const r of S.side) { forced.add(r[0]); forced.add(r[1]); }
  for (const r of [S.front, S.rear, S.scuttle]) { forced.add(r[0]); forced.add(r[1]); }
  const fz = [...forced].filter((z) => z >= S.zR && z <= S.zF).sort((a, b) => a - b), zs = [];
  for (let i = 0; i < fz.length - 1; i++) { const n = Math.max(1, Math.ceil((fz[i + 1] - fz[i]) / 0.085)); for (let k = 0; k < n; k++) zs.push(fz[i] + (fz[i + 1] - fz[i]) * k / n); }
  zs.push(fz[fz.length - 1]);
  const ns = zs.length, rings = zs.map((z) => ringAt(S, z));
  // vertex grid for one side: [z, y, x]
  const V = rings.map((r, i) => r.p.map((q) => [zs[i], q[1], q[0]]));
  // wheel arches: snap nearby vertices onto the arch circle, then drop the cells inside it
  const arches = [[S.axle, 0.3, S.arch], [-S.axle, 0.3, S.arch - 0.01]];
  for (let i = 0; i < ns; i++) for (let j = 2; j <= 11; j++) for (const [az, ay, R] of arches) {
    const v = V[i][j], dz = v[0] - az, dy = v[1] - ay, d = Math.hypot(dz, dy);
    if (d > R - 0.05 && d < R + 0.046 && d > 1e-4) { v[0] = az + dz / d * R; v[1] = ay + dy / d * R; v[2] += 0.012; }
  }
  const inArch = (z, y) => { for (const [az, ay, R] of arches) if (Math.hypot(z - az, y - ay) < R - 0.012) return true; return false; };
  const G = { paint: new Geo(), dark: new Geo(), glassSide: new Geo(), glassFront: new Geo(), glassRear: new Geo() }, maps = {};
  if (door) for (const k of ['doorL', 'doorR', 'doorGlassL', 'doorGlassR']) G[k] = new Geo();
  const L = S.zF - S.zR;
  const emit = (grp, band, i, j, side) => {
    const key = grp + ':' + band + ':' + i + ':' + j + ':' + side, M = maps[grp] || (maps[grp] = new Map());
    let k = M.get(key); if (k !== undefined) return k;
    const v = V[i][j], x = v[2] * side, u = (v[0] - S.zR) / L, top = BANDS[band][0] >= 15;
    k = G[grp].vert(x, v[1], v[0], 0, 1, 0, u, top ? 0.5 + 0.5 * (0.5 + x / 1.9) : v[1] / 1.9 * 0.5 * 1.0, 1, 1, 1);
    M.set(key, k); return k;
  };
  for (let b = 0; b < BANDS.length; b++) for (let j = BANDS[b][0]; j < BANDS[b][1]; j++) for (let i = 0; i < ns - 1; i++) {
    const zm = (V[i][j][0] + V[i + 1][j][0] + V[i][j + 1][0] + V[i + 1][j + 1][0]) / 4, ym = (V[i][j][1] + V[i + 1][j][1] + V[i][j + 1][1] + V[i + 1][j + 1][1]) / 4;
    const gm = Math.min(rings[i].g, rings[i + 1].g);
    let grp = 'paint';
    if (j < 3) grp = 'dark';
    else if (j < 11) { if (j >= 2 && inArch(zm, ym)) continue; }
    else if (j >= 12 && j < 15) { if (gm > 0.98 && inRange(S.side, zm)) grp = 'glassSide'; }
    else if (j >= 16) { if (zm > S.front[0] && zm < S.front[1]) grp = 'glassFront'; else if (zm > S.rear[0] && zm < S.rear[1]) grp = 'glassRear'; else if (zm > S.scuttle[0] && zm < S.scuttle[1]) grp = 'dark'; }
    const inDoor = door && j >= 3 && j < 15 && zm > door[0] && zm < door[1] && (grp === 'paint' || grp === 'glassSide');
    for (const side of [1, -1]) {
      const gp = inDoor ? (grp === 'paint' ? 'door' : 'doorGlass') + (side > 0 ? 'L' : 'R') : grp;
      const a = emit(gp, b, i, j, side), c = emit(gp, b, i + 1, j, side), d = emit(gp, b, i + 1, j + 1, side), e = emit(gp, b, i, j + 1, side);
      if (side > 0) { G[gp].tri(a, d, c); G[gp].tri(a, e, d); } else { G[gp].tri(a, c, d); G[gp].tri(a, d, e); }
    }
  }
  // end caps (mostly hidden by the bumpers)
  for (const [i, dir] of [[0, -1], [ns - 1, 1]]) { const c = G.dark.vert(0, (SILL + rings[i].T) / 2, zs[i], 0, 0, dir, 0, 0, 1, 1, 1); for (const side of [1, -1]) for (let j = 0; j < 19; j++) { const a = G.dark.vert(V[i][j][2] * side, V[i][j][1], zs[i], 0, 0, dir, 0.01, 0.01, 1, 1, 1), b = G.dark.vert(V[i][j + 1][2] * side, V[i][j + 1][1], zs[i], 0, 0, dir, 0.01, 0.01, 1, 1, 1); if (side * dir > 0) G.dark.tri(c, a, b); else G.dark.tri(c, b, a); } }
  // wheel-arch liners: a dark tunnel behind each cut-out
  for (const [az, ay, R] of arches) for (const side of [1, -1]) {
    const n = 14, W0 = widthAt(S, az);
    for (let k = 0; k < n; k++) {
      const a0 = -0.3 + (Math.PI + 0.6) * k / n, a1 = -0.3 + (Math.PI + 0.6) * (k + 1) / n;
      const p0 = [az + Math.cos(a0) * R, ay + Math.sin(a0) * R], p1 = [az + Math.cos(a1) * R, ay + Math.sin(a1) * R];
      const A = [side * (W0 + 0.005), p0[1], p0[0]], B = [side * (W0 + 0.005), p1[1], p1[0]], C = [side * (W0 - 0.27), p1[1], p1[0]], D = [side * (W0 - 0.27), p0[1], p0[0]];
      if (side > 0) G.dark.quad(A, B, C, D, [1, 1, 1]); else G.dark.quad(B, A, D, C, [1, 1, 1]);
      const E = [side * (W0 - 0.27), ay - 0.1, az];
      const kk = G.dark.count; for (const q of [D, C, E]) G.dark.vert(q[0], q[1], q[2], side, 0, 0, 0, 0, 1, 1, 1); if (side > 0) G.dark.tri(kk, kk + 1, kk + 2); else G.dark.tri(kk, kk + 2, kk + 1);
    }
  }
  const out = {};
  for (const k in G) { const g = G[k].build(); g.computeVertexNormals(); out[k] = g; }
  return { geo: out, zs, rings, S, door };
}
export { widthAt };

// A bumper: a C-section swept round one end of the car.
export function buildBumper(S, front) {
  const g = new Geo(), pts = [], zEnd = front ? S.zF : S.zR, sgn = front ? 1 : -1, z0 = sgn * (S.axle + S.arch + 0.03);
  const n = 12; for (let i = 0; i <= n; i++) { const t = i / n, z = z0 + (zEnd - z0) * (1 - Math.pow(1 - t, 2.2)); pts.push([widthAt(S, z), z]); }
  const wE = widthAt(S, zEnd); for (let i = 1; i <= 4; i++) pts.push([wE * (1 - i / 4), zEnd]);
  const prof = [[0.0, 0.262], [0.05, 0.3], [0.056, 0.47], [0.012, 0.52], [-0.02, 0.525]];
  const nrm = (i) => { const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)]; let tx = b[0] - a[0], tz = b[1] - a[1]; const l = Math.hypot(tx, tz) || 1; return [-tz / l * sgn, tx / l * sgn]; };   // outward in (x,z)
  for (const side of [1, -1]) for (let i = 0; i < pts.length - 1; i++) {
    const n0 = nrm(i), n1 = nrm(i + 1);
    for (let k = 0; k < prof.length - 1; k++) {
      const P = (pt, nn, pr) => [side * (pt[0] + nn[0] * pr[0]), pr[1], pt[1] + nn[1] * pr[0]];
      const A = P(pts[i], n0, prof[k]), B = P(pts[i + 1], n1, prof[k]), C = P(pts[i + 1], n1, prof[k + 1]), D = P(pts[i], n0, prof[k + 1]);
      if (side * sgn > 0) g.quad(B, A, D, C, [1, 1, 1]); else g.quad(A, B, C, D, [1, 1, 1]);
    }
  }
  const geo = g.build(); geo.computeVertexNormals(); return geo;
}

// Paint texture: panel gaps, rubbing strip, handles, the black window surrounds, a coachline.
// Bottom half = side view (u along the length, v up), top half = plan view.
export function makeLivery(S, opt = {}) {
  const [c, g] = canvas(1024, 512), L = S.zF - S.zR;
  const sx = (z) => (z - S.zR) / L * 1024, sy = (y) => 512 - y / 1.9 * 256, tx = sx, ty = (x) => 256 - (0.5 + x / 1.9) * 256;
  g.fillStyle = '#fff'; g.fillRect(0, 0, 1024, 512);
  const line = (pts, w, col) => { g.strokeStyle = col; g.lineWidth = w; g.beginPath(); pts.forEach((p, i) => (i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]))); g.stroke(); };
  const GAP = 'rgba(20,20,22,0.85)';
  // ---- side view
  const b = S.belt, doors = S === STYLES.van ? [[0.08, 1.02]] : [[-0.98, -0.02], [0.02, S.front[1] - 0.04]];
  for (const d of doors) { line([[sx(d[0]), sy(0.26)], [sx(d[0]), sy(b)]], 2, GAP); line([[sx(d[1]), sy(0.26)], [sx(d[1]), sy(b)]], 2, GAP); line([[sx(d[0]), sy(0.26)], [sx(d[1]), sy(0.26)]], 2, GAP);
    g.fillStyle = '#18181a'; g.fillRect(sx(d[0] + 0.06), sy(0.8), sx(d[0] + 0.19) - sx(d[0] + 0.06), 5); }
  g.fillStyle = '#141416'; g.fillRect(sx(-S.axle + S.arch + 0.02), sy(0.6), sx(S.axle - S.arch - 0.02) - sx(-S.axle + S.arch + 0.02), sy(0.535) - sy(0.6));      // rubbing strip
  g.fillRect(sx(S.axle + S.arch + 0.02), sy(0.6), sx(S.zF - 0.1) - sx(S.axle + S.arch + 0.02), sy(0.535) - sy(0.6)); g.fillRect(sx(S.zR + 0.1), sy(0.6), sx(-S.axle - S.arch - 0.02) - sx(S.zR + 0.1), sy(0.535) - sy(0.6));
  if (opt.band) { g.fillStyle = opt.band; g.fillRect(sx(S.zR + 0.06), sy(b - 0.07), sx(S.zF - 0.14) - sx(S.zR + 0.06), sy(b - 0.33) - sy(b - 0.07)); g.fillStyle = opt.edge || '#9fc2ee'; g.fillRect(sx(S.zR + 0.06), sy(b - 0.07) - 2, sx(S.zF - 0.14) - sx(S.zR + 0.06), 2); g.fillRect(sx(S.zR + 0.06), sy(b - 0.33), sx(S.zF - 0.14) - sx(S.zR + 0.06), 2); }
  if (opt.stripe) { g.fillStyle = opt.stripe; g.fillRect(sx(S.zR + 0.12), sy(b - 0.045), sx(S.zF - 0.3) - sx(S.zR + 0.12), 2.5); g.fillRect(sx(S.zR + 0.12), sy(b - 0.075), sx(S.zF - 0.3) - sx(S.zR + 0.12), 1.5); }
  g.fillStyle = '#18181a'; g.fillRect(0, sy(0.275), 1024, sy(0.2) - sy(0.275));                                           // sill and valance in black
  g.fillStyle = '#c87a10'; g.fillRect(sx(S.axle + S.arch + 0.1), sy(0.72), 9, 5);                                         // side repeater
  // window surround above the belt
  g.fillStyle = '#161618'; for (const r of S.side) { g.fillRect(sx(r[0] - 0.035), sy(1.5), sx(r[1] + 0.035) - sx(r[0] - 0.035), sy(b + 0.012) - sy(1.5)); }
  if (S !== STYLES.van) line([[sx(S.rear[1] + 0.3), sy(b + 0.02)], [sx(S.rear[1] + 0.3), sy(1.34)]], 1.5, 'rgba(20,20,22,0.35)');
  // ---- plan view: bonnet, tailgate, sunroof, gutters
  const W = S.halfW;
  line([[tx(S.scuttle[1]), ty(-W + 0.12)], [tx(S.scuttle[1]), ty(W - 0.12)]], 2, GAP); line([[tx(S.scuttle[1]), ty(-W + 0.12)], [tx(S.zF - 0.12), ty(-W + 0.16)]], 2, GAP); line([[tx(S.scuttle[1]), ty(W - 0.12)], [tx(S.zF - 0.12), ty(W - 0.16)]], 2, GAP);
  line([[tx(S.zF - 0.12), ty(-W + 0.16)], [tx(S.zF - 0.12), ty(W - 0.16)]], 2, GAP);
  if (opt.sunroof) { g.fillStyle = '#0d0f12'; g.fillRect(tx(-0.42), ty(0.36), tx(0.2) - tx(-0.42), ty(-0.36) - ty(0.36)); g.strokeStyle = '#333'; g.lineWidth = 2; g.strokeRect(tx(-0.42), ty(0.36), tx(0.2) - tx(-0.42), ty(-0.36) - ty(0.36)); }
  for (const s of [-1, 1]) line([[tx(S.front[0] + 0.02), ty(s * (W - 0.24))], [tx(S.rear[1] > -5 ? S.rear[1] : -1.9), ty(s * (W - 0.24))]], 2.5, 'rgba(20,20,22,0.7)');
  g.fillStyle = '#161618'; g.fillRect(tx(S.front[0] - 0.02), 0, tx(S.front[1] + 0.03) - tx(S.front[0] - 0.02), 256);            // screen surround
  if (S.rear[0] > -5) g.fillRect(tx(S.rear[0] - 0.03), 0, tx(S.rear[1] + 0.03) - tx(S.rear[0] - 0.03), 256);
  // grille and lamp recess at the nose, tail panel at the back (painted into the plan view where the top surface turns down)
  g.fillStyle = '#0c0c0d'; g.fillRect(tx(S.zF - 0.075), ty(0.62), 1024 - tx(S.zF - 0.075), ty(-0.62) - ty(0.62));
  return canvasTex(c, true, false);
}

// One wheel: tyre and steel rim as a lathe, with a painted face.
export function buildWheel(R = 0.283, Wd = 0.165) {
  const g = new Geo(), seg = 20, h = Wd / 2, rr = 0.172;
  // profile from the outer face centre round the tread to the inner face: [radius, x (outboard +), u-type]
  const prof = [[0.0, h * 0.5], [0.06, h * 0.5], [0.075, h * 0.62], [rr - 0.02, h * 0.62], [rr, h * 0.92], [R - 0.045, h * 1.0], [R - 0.012, h * 0.82], [R, h * 0.5], [R, -h * 0.5], [R - 0.012, -h * 0.82], [R - 0.045, -h], [rr, -h * 0.9], [0.0, -h * 0.9]];
  for (let k = 0; k < seg; k++) {
    const a0 = k / seg * Math.PI * 2, a1 = (k + 1) / seg * Math.PI * 2;
    for (let i = 0; i < prof.length - 1; i++) {
      const p = prof[i], q = prof[i + 1];
      const P = (pr, a) => [pr[1], Math.cos(a) * pr[0], Math.sin(a) * pr[0]], uv = (pr, a) => [0.5 + Math.cos(a) * pr[0] / R * 0.5, 0.5 + Math.sin(a) * pr[0] / R * 0.5];
      const A = P(p, a0), B = P(p, a1), C = P(q, a1), D = P(q, a0), kk = g.count, face = i < 6 ? 1 : 0;
      for (const [v, pr, a] of [[A, p, a0], [B, p, a1], [C, q, a1], [D, q, a0]]) { const t = face ? uv(pr, a) : [0.02, 0.02]; g.vert(v[0], v[1], v[2], 0, 1, 0, t[0], t[1], 1, 1, 1); }
      g.tri(kk, kk + 2, kk + 1); g.tri(kk, kk + 3, kk + 2);
    }
  }
  const geo = g.build(); geo.computeVertexNormals(); return geo;
}
export function makeWheelTex() {
  const [c, g] = canvas(256, 256), cx = 128, R = 128;
  g.fillStyle = '#0a0a0b'; g.fillRect(0, 0, 256, 256);
  g.fillStyle = '#131314'; g.beginPath(); g.arc(cx, cx, R * 0.985, 0, 7); g.fill();                         // sidewall
  g.strokeStyle = '#1d1d1f'; g.lineWidth = 2; g.beginPath(); g.arc(cx, cx, R * 0.86, 0, 7); g.stroke();
  g.fillStyle = '#8f9499'; g.beginPath(); g.arc(cx, cx, R * 0.62, 0, 7); g.fill();                          // steel rim
  g.fillStyle = '#6c7176'; g.beginPath(); g.arc(cx, cx, R * 0.5, 0, 7); g.fill();
  g.fillStyle = '#0c0c0d'; for (let k = 0; k < 8; k++) { const a = k / 8 * Math.PI * 2; g.beginPath(); g.ellipse(cx + Math.cos(a) * R * 0.41, cx + Math.sin(a) * R * 0.41, R * 0.07, R * 0.045, a, 0, 7); g.fill(); }   // vent slots
  g.fillStyle = '#b9bdc2'; g.beginPath(); g.arc(cx, cx, R * 0.26, 0, 7); g.fill();                          // hub cap
  g.fillStyle = '#7d8287'; for (let k = 0; k < 4; k++) { const a = k / 4 * Math.PI * 2 + 0.4; g.beginPath(); g.arc(cx + Math.cos(a) * R * 0.17, cx + Math.sin(a) * R * 0.17, R * 0.03, 0, 7); g.fill(); }
  g.fillStyle = '#e8e8e8'; g.fillRect(cx - 3, cx - R * 0.6, 6, R * 0.12);                                   // valve / balance mark so rotation reads
  return canvasTex(c, true, false);
}

// Lamp lenses and number plates for traffic: flat quads lying on the nose and tail, coloured per vertex.
// Unlit, with their brightness following the daylight, so they read as glass by day and vanish at night
// (when a car's lamps are on, the glow sprites take over).
export function buildLampSet(S) {
  const g = new Geo(), van = S === STYLES.van, t = S.top, k = S.halfW / 0.82;
  const zOn = (y, front) => {
    if (front) { for (let i = t.length - 1; i > 0; i--) { const a = t[i - 1], b = t[i]; if (a[0] > 0.5 && (y - a[1]) * (y - b[1]) <= 0 && a[1] !== b[1]) return a[0] + (b[0] - a[0]) * (y - a[1]) / (b[1] - a[1]); } return S.zF; }
    for (let i = 1; i < t.length; i++) { const a = t[i - 1], b = t[i]; if (b[0] < -0.5 && (y - a[1]) * (y - b[1]) <= 0 && a[1] !== b[1]) return a[0] + (b[0] - a[0]) * (y - a[1]) / (b[1] - a[1]); } return S.zR; };
  /* lenses sit far enough out to clear the crown of the panel */ const lens = (x0, x1, y0, y1, front, col, out = front ? 0.02 : 0.012) => { const e = front ? out : -out, za = zOn(y0, front) + e, zb = zOn(y1, front) + e; g.quad([x0 * k, y0, za], [x1 * k, y0, za], [x1 * k, y1, zb], [x0 * k, y1, zb], col); };
  const hy = van ? [0.6, 0.76] : [0.555, 0.675], ty = van ? [0.72, 1.02] : [0.66, 0.83], py = van ? [0.6, 0.71] : [0.69, 0.8];
  for (const s of [-1, 1]) {
    lens(s * 0.26, s * 0.54, hy[0], hy[1], true, [0.62, 0.62, 0.58]); lens(s * 0.55, s * 0.63, hy[0], hy[1], true, [0.62, 0.3, 0.02]);
    lens(s * 0.36, s * 0.58, ty[0], ty[1], false, [0.4, 0.015, 0.012]); lens(s * 0.58, s * 0.655, ty[0], ty[1], false, [0.6, 0.28, 0.02]);
  }
  lens(-0.24, 0.24, py[0], py[1], false, [0.78, 0.62, 0.05]); lens(-0.2, 0.2, py[0] + 0.035, py[1] - 0.035, false, [0.12, 0.11, 0.06], 0.015);          // rear plate, a smudge for the letters
  { const z = S.zF + 0.062; g.quad([-0.24, 0.335, z], [0.24, 0.335, z], [0.24, 0.445, z], [-0.24, 0.445, z], [0.74, 0.74, 0.7]); g.quad([-0.2, 0.37, z + 0.002], [0.2, 0.37, z + 0.002], [0.2, 0.41, z + 0.002], [-0.2, 0.41, z + 0.002], [0.13, 0.13, 0.13]); }
  return g.build();
}

const PAINTS = [0xd8d4c8, 0x7a1a14, 0x1c2f52, 0x9aa3a8, 0x27402e, 0xb9a36a, 0x20222a, 0x5a2a3a];
// Shared resources for the cheaper traffic and parked cars (instanced, no interior).
export function buildTrafficCars(X, bodies) {
  const group = new THREE.Group(); X.scene.add(group);
  const names = ['hatch', 'saloon', 'estate', 'van'], sets = [];
  const mGlass = lit(new THREE.MeshStandardMaterial({ color: 0x0b0e11, roughness: 0.08, metalness: 0.2 }), { key: 'tglass' });
  const mDark = lit(new THREE.MeshStandardMaterial({ color: 0x050506, roughness: 0.8, side: THREE.DoubleSide }), { key: 'tdark' });
  const wheelTex = makeWheelTex(), wheelGeo = buildWheel();
  const mWheel = lit(new THREE.MeshStandardMaterial({ map: wheelTex, roughness: 0.7 }), { key: 'twheel' });
  const mLamps = new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.DoubleSide });
  const count = bodies.length;
  names.forEach((nm, si) => {
    const S = STYLES[nm], sh = buildShell(S), list = bodies.filter((b) => b.style === si);
    if (!list.length) { sets.push(null); return; }
    const mPaint = lit(new THREE.MeshStandardMaterial({ map: makeLivery(S, {}), roughness: 0.38, metalness: 0.25 }), { key: 'tpaint' });
    // merge the dark parts, bumpers and glass into two instanced meshes per style
    const dark = mergeGeos([sh.geo.dark, buildBumper(S, true), buildBumper(S, false)]), glass = mergeGeos([sh.geo.glassSide, sh.geo.glassFront, sh.geo.glassRear]);
    const mk = (g, m, cast) => { const im = new THREE.InstancedMesh(g, m, list.length); im.castShadow = cast; im.receiveShadow = false; im.frustumCulled = false; group.add(im); return im; };
    const paint = mk(sh.geo.paint, mPaint, true), d = mk(dark, mDark, false), gl = mk(glass, mGlass, false), lm = mk(buildLampSet(S), mLamps, false);
    const col = new THREE.Color(); list.forEach((b, i) => { col.setHex(PAINTS[b.colour % PAINTS.length]); paint.setColorAt(i, col); });
    paint.instanceColor.needsUpdate = true;
    sets.push({ S, list, paint, d, gl, lm });
  });
  const wheels = new THREE.InstancedMesh(wheelGeo, mWheel, count * 4); wheels.frustumCulled = false; wheels.castShadow = false; group.add(wheels);
  // blob shadow under every car: cheap grounding where no real shadow reaches
  const blobG = new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2);
  const mBlob = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -6, vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; vec4 p = instanceMatrix * vec4( position, 1.0 ); gl_Position = projectionMatrix * modelViewMatrix * p; }', fragmentShader: 'varying vec2 vUv; void main(){ vec2 d = abs( vUv - 0.5 ) * 2.0; float a = ( 1.0 - smoothstep( 0.55, 1.0, d.x ) ) * ( 1.0 - smoothstep( 0.7, 1.0, d.y ) ); gl_FragColor = vec4( 0.0, 0.0, 0.0, a * 0.62 ); }' });
  const blobs = new THREE.InstancedMesh(blobG, mBlob, count + 2); blobs.frustumCulled = false; blobs.renderOrder = 2; group.add(blobs);
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), p = new THREE.Vector3(), s = new THREE.Vector3(1, 1, 1), e = new THREE.Euler(), mw = new THREE.Matrix4(), qw = new THREE.Quaternion();
  return {
    group, sets, wheels, blobs, wheelGeo, wheelTex, mLamps,
    // place every body: yaw from the simulation, pitch from the road slope
    update(ground, slope, ai) {
      let wi = 0, bi = 0;
      for (const set of sets) {
        if (!set) continue;
        set.list.forEach((b, i) => {
          const y = ground(b.x, b.z), sl = slope(b.z), pitch = -Math.atan(sl * Math.cos(b.yaw)), roll = Math.atan(sl * Math.sin(b.yaw)) * 1.0;
          e.set(pitch, b.yaw, 0, 'YXZ'); q.setFromEuler(e); p.set(b.x, y, b.z); m4.compose(p, q, s);
          set.paint.setMatrixAt(i, m4); set.d.setMatrixAt(i, m4); set.gl.setMatrixAt(i, m4); set.lm.setMatrixAt(i, m4);
          const a = b.kind === 'ai' ? ai[b.idx] : null, S = set.S, tr = S.halfW - 0.1;
          for (let k = 0; k < 4; k++) { const fr = k < 2, left = (k & 1) === 0; e.set(a ? a.wheel : 0, (fr && a ? a.steer : 0) + (left ? 0 : Math.PI), 0, 'YXZ'); qw.setFromEuler(e); p.set(left ? tr : -tr, 0.283, fr ? S.axle : -S.axle); mw.compose(p, qw, s); mw.premultiply(m4); wheels.setMatrixAt(wi++, mw); }
          p.set(b.x, y + 0.02, b.z); e.set(pitch, b.yaw, 0, 'YXZ'); q.setFromEuler(e); s.set(S.halfW * 2 + 0.5, 1, (S.zF - S.zR) + 0.5); m4.compose(p, q, s); blobs.setMatrixAt(bi++, m4); s.set(1, 1, 1);
        });
        set.paint.instanceMatrix.needsUpdate = set.d.instanceMatrix.needsUpdate = set.gl.instanceMatrix.needsUpdate = set.lm.instanceMatrix.needsUpdate = true;
      }
      wheels.instanceMatrix.needsUpdate = true; this.blobCount = bi;
    },
    // the blob under a car that is not one of the instanced ones: k = 0 the player's car, 1 the police car
    setPlayerBlob(x, y, z, quat, k = 0) { p.set(x, y + 0.02, z); s.set(2.15, 1, 4.5); m4.compose(p, quat, s); blobs.setMatrixAt(this.blobCount + k, m4); s.set(1, 1, 1); blobs.instanceMatrix.needsUpdate = true; },
  };
}
export function mergeGeos(list) {
  const g = new Geo();
  for (const src of list) { const p = src.attributes.position, n = src.attributes.normal, u = src.attributes.uv, base = g.count; for (let i = 0; i < p.count; i++) g.vert(p.getX(i), p.getY(i), p.getZ(i), n.getX(i), n.getY(i), n.getZ(i), u.getX(i), u.getY(i), 1, 1, 1); const idx = src.index; for (let i = 0; i < idx.count; i++) g.i.push(base + idx.getX(i)); }
  return g.build();
}

// ---- the town police car -------------------------------------------------------------------
// The same hatch as the player's car in a made-up livery: white, one plain blue band along each side, the word
// POLICE, and a bar with two blue lamps on the roof. No real force, crest, motto or colour scheme is copied.
// shared: { wheelGeo, wheelTex } from the traffic cars.
export function buildPoliceCar(X, shared) {
  const S = STYLES.hatch, sh = buildShell(S), group = new THREE.Group(); X.scene.add(group);
  const add = (geo, mat, cast = false) => { const m = new THREE.Mesh(geo, mat); m.castShadow = cast; m.receiveShadow = false; group.add(m); return m; };
  add(sh.geo.paint, lit(new THREE.MeshStandardMaterial({ map: makeLivery(S, { band: '#1b3f8f' }), color: 0xf1f1ec, roughness: 0.4, metalness: 0.15 }), { key: 'polpaint' }), true);
  add(mergeGeos([sh.geo.dark, buildBumper(S, true), buildBumper(S, false)]), lit(new THREE.MeshStandardMaterial({ color: 0x060607, roughness: 0.8, side: THREE.DoubleSide }), { key: 'poldark' }));
  add(mergeGeos([sh.geo.glassSide, sh.geo.glassFront, sh.geo.glassRear]), lit(new THREE.MeshStandardMaterial({ color: 0x0b0e11, roughness: 0.08, metalness: 0.2 }), { key: 'polglass' }));
  add(buildLampSet(S), new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.DoubleSide }));
  // the word, on both sides and on the bonnet (drawn so that it reads the right way round from outside)
  { const [c, g] = canvas(256, 64); g.clearRect(0, 0, 256, 64); g.fillStyle = '#ffffff'; g.font = 'bold 50px Arial, Helvetica, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('POLICE', 128, 35, 244);
    const white = canvasTex(c, true, false);
    const [c2, g2] = canvas(256, 64); g2.clearRect(0, 0, 256, 64); g2.fillStyle = '#1b3f8f'; g2.font = 'bold 50px Arial, Helvetica, sans-serif'; g2.textAlign = 'center'; g2.textBaseline = 'middle'; g2.fillText('POLICE', 128, 35, 244);
    const blue = canvasTex(c2, true, false);
    const decal = (tex, a, b2, c3, d) => { const q = new Geo(); q.quad(a, b2, c3, d); add(q.build(), lit(new THREE.MeshStandardMaterial({ map: tex, transparent: true, depthWrite: false, roughness: 0.5, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }), { key: 'poldecal' })).renderOrder = 3; };
    const y0 = S.belt - 0.305, y1 = S.belt - 0.095, za = 0.86, zb = 0.06, x = S.halfW + 0.004;       // just proud of the door skin
    decal(white, [x, y0, za], [x, y0, zb], [x, y1, zb], [x, y1, za]);                    // left side: reads toward the back of the car
    decal(white, [-x, y0, zb], [-x, y0, za], [-x, y1, za], [-x, y1, zb]);               // right side
    const zf = 1.72, zr = 1.2, yf = topAt(S, zf) + 0.022, yr = topAt(S, zr) + 0.022;
    decal(blue, [-0.4, yf, zf], [0.4, yf, zf], [0.4, yr, zr], [-0.4, yr, zr]); }        // bonnet: read from in front
  // roof bar: a dark base with a blue lamp at each end
  const top = topAt(S, -0.25);
  { const g = new Geo(); g.box(0, top + 0.035, -0.25, 1.02, 0.05, 0.2, [0.05, 0.05, 0.055]); g.box(0, top + 0.1, -0.25, 0.3, 0.1, 0.17, [0.75, 0.75, 0.78]);
    add(g.build(), lit(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.5 }), { key: 'polbar' }), true); }
  const lamps = [1, -1].map((sx) => { const g = new Geo(); g.box(sx * 0.33, top + 0.105, -0.25, 0.32, 0.11, 0.17, [1, 1, 1]); return add(g.build(), new THREE.MeshBasicMaterial({ color: 0x0a1a55 })); });
  const wheels = []; const mWheel = lit(new THREE.MeshStandardMaterial({ map: shared.wheelTex, roughness: 0.7 }), { key: 'polwheel' });
  for (let i = 0; i < 4; i++) { const piv = new THREE.Group(), spin = new THREE.Mesh(shared.wheelGeo, mWheel); spin.castShadow = true; if (i & 1) spin.rotation.y = Math.PI; const sp = new THREE.Group(); sp.add(spin); piv.add(sp); group.add(piv); wheels.push({ piv, sp }); }
  return { group, wheels, lamps, S, barY: top + 0.105,
    // on: the lights are flashing; t: seconds. Returns which lamp is lit just now: 1 the left, -1 the right, 0 neither.
    flash(on, t) { let lit2 = 0; if (on) { const ph = (t * 1.9) % 1, sub = (ph * 4) % 1 < 0.62; lit2 = sub ? (ph < 0.5 ? 1 : -1) : 0; }
      lamps[0].material.color.setRGB(lit2 === 1 ? 0.25 : 0.01, lit2 === 1 ? 0.75 : 0.03, lit2 === 1 ? 4 : 0.2); lamps[1].material.color.setRGB(lit2 === -1 ? 0.25 : 0.01, lit2 === -1 ? 0.75 : 0.03, lit2 === -1 ? 4 : 0.2); return lit2; } };
}

// ---- the player's car: full detail, separate parts, interior, lamps, wipers --------------
export function buildPlayerCar(X) {
  const S = STYLES.hatch, sh = buildShell(S, { doors: true }), group = new THREE.Group();
  const livery = makeLivery(S, { stripe: '#a01818', sunroof: true });
  const mPaint = lit(new THREE.MeshPhysicalMaterial({ map: livery, color: 0xe9e6dc, roughness: 0.36, metalness: 0.1, clearcoat: 0.7, clearcoatRoughness: 0.14, vertexColors: true }), { key: 'ppaint' });
  const mDark = lit(new THREE.MeshStandardMaterial({ color: 0x08080a, roughness: 0.75, side: THREE.DoubleSide }), { key: 'pdark' });
  const mBump = lit(new THREE.MeshStandardMaterial({ color: 0x0e0e10, roughness: 0.6 }), { key: 'pbump' });
  const glassMat = () => lit(new THREE.MeshPhysicalMaterial({ color: 0x1a2428, roughness: 0.05, metalness: 0, transparent: true, opacity: 0.4, depthWrite: false, side: THREE.DoubleSide, envMapIntensity: 1.6 }), { key: 'pglass' });
  const add = (geo, mat, cast = true) => { const m = new THREE.Mesh(geo, mat); m.castShadow = cast; m.receiveShadow = true; group.add(m); return m; };
  const parts = {
    paint: add(sh.geo.paint, mPaint), dark: add(sh.geo.dark, mDark, false),
    glassSide: add(sh.geo.glassSide, glassMat(), false), glassFront: add(sh.geo.glassFront, glassMat(), false), glassRear: add(sh.geo.glassRear, glassMat(), false),
    bumperF: add(buildBumper(S, true), mBump), bumperR: add(buildBumper(S, false), mBump),
  };
  for (const k of ['glassSide', 'glassFront', 'glassRear']) parts[k].renderOrder = 6;
  // vertex colours on the paint are used for scuffs; start clean
  // ---- interior: tub, dash, seats, wheel on the right, a driver
  { const g = new Geo(), C = [0.03, 0.03, 0.035], SEAT = [0.07, 0.07, 0.09];
    g.box(0, 0.42, -0.35, 1.36, 0.4, 2.7, C); g.box(0, 0.86, 0.72, 1.36, 0.2, 0.42, [0.045, 0.045, 0.05]);                                // floor tub, dashboard
    for (const x of [-0.36, 0.36]) { g.box(x, 0.5, 0.02, 0.5, 0.14, 0.5, SEAT); g.box(x, 0.8, -0.25, 0.48, 0.6, 0.12, SEAT); g.box(x, 1.14, -0.27, 0.24, 0.16, 0.09, SEAT); }
    g.box(0, 0.52, -0.92, 1.26, 0.14, 0.48, SEAT); g.box(0, 0.78, -1.2, 1.26, 0.5, 0.12, SEAT); g.box(0, 0.9, -1.5, 1.3, 0.04, 0.5, [0.05, 0.05, 0.055]);  // rear bench, parcel shelf
    // inside faces of the body sides behind the front doors, so nobody looks through the car below the glass
    for (const sx of [-1, 1]) g.quad([sx * 0.755, 0.26, -1.05], [sx * 0.755, 0.26, 0.02], [sx * 0.755, S.belt - 0.03, 0.02], [sx * 0.755, S.belt - 0.03, -1.05], C);
    const mInt = lit(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.9, side: THREE.DoubleSide }), { key: 'pint' });
    const m = add(g.build(), mInt, false); parts.interior = m;
    // the driver: jacket, head, hair; arms to the wheel. A piece of its own: it is not there when the car is empty,
    // and it moves across the seats when someone gets in from the passenger side.
    const gd = new Geo(), J = [0.34, 0.23, 0.13];        // the same jacket as the figure on foot (walkerfig.js)
    gd.box(-0.36, 0.84, -0.14, 0.42, 0.5, 0.24, J); gd.cyl(-0.36, 1.09, -0.13, 0.085, 1.25, 0.1, 8, [0.62, 0.45, 0.36]); gd.cyl(-0.36, 1.24, -0.13, 0.105, 1.31, 0.07, 8, [0.12, 0.09, 0.07]);
    gd.box(-0.5, 0.9, 0.18, 0.08, 0.08, 0.44, J); gd.box(-0.22, 0.9, 0.18, 0.08, 0.08, 0.44, J);
    gd.box(-0.46, 0.6, 0.12, 0.15, 0.13, 0.46, [0.09, 0.11, 0.2]); gd.box(-0.26, 0.6, 0.12, 0.15, 0.13, 0.46, [0.09, 0.11, 0.2]);                    // thighs
    parts.driver = add(gd.build(), mInt, false); }
  // ---- the two front doors: skin, glass and an inner card, each hung on a hinge at its front edge
  const doors = [-1, 1].map((side) => {                 // [0] the driver's door (right-hand drive: the right, x < 0), [1] the passenger's
    const key = side > 0 ? 'L' : 'R', piv = new THREE.Group(), hz = sh.door[1], hx = side * (widthAt(S, hz) - 0.012);
    piv.position.set(hx, 0, hz);
    const mk = (geo, mat, cast) => { const m = new THREE.Mesh(geo, mat); m.position.set(-hx, 0, -hz); m.castShadow = cast; m.receiveShadow = true; piv.add(m); return m; };
    const skin = mk(sh.geo['door' + key], mPaint, true), glass = mk(sh.geo['doorGlass' + key], parts.glassSide.material, false); glass.renderOrder = 6;
    const gc = new Geo(), x = side * (S.halfW - 0.07), z0 = sh.door[0] + 0.03, z1 = hz - 0.03;
    gc.quad([x, 0.27, z0], [x, 0.27, z1], [x, S.belt - 0.03, z1], [x, S.belt - 0.03, z0], [1, 1, 1]);
    gc.box(side * (S.halfW - 0.1), 0.66, (z0 + z1) / 2 - 0.05, 0.06, 0.06, 0.4, [2.2, 2.2, 2.4]);                                              // arm rest
    const card = mk(gc.build(), mDark, false);
    group.add(piv); return { piv, skin, glass, card, side };
  });
  parts.doorR = doors[0].skin; parts.doorL = doors[1].skin;
  // k: 0 shut .. 1 wide open
  const setDoor = (i, k) => { doors[i].piv.rotation.y = -doors[i].side * k * 1.1; };
  const steerWheel = new THREE.Mesh(new THREE.TorusGeometry(0.185, 0.018, 6, 18), mDark); steerWheel.position.set(-0.36, 0.93, 0.44); steerWheel.rotation.x = -0.42; group.add(steerWheel);
  // ---- lamps: each is its own little mesh so it can be lit, flashed or broken
  const lampMat = (hex) => new THREE.MeshBasicMaterial({ color: hex, side: THREE.DoubleSide });
  const lamp = (x, y, z, w, h, rx, ry, col) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h, 3, 2), lampMat(col)); m.position.set(x, y, z); m.rotation.set(rx, ry, 0, 'YXZ'); group.add(m); return m; };
  const L = {
    headL: lamp(0.5, 0.612, 2.002, 0.3, 0.125, -0.42, 0, 0x202020), headR: lamp(-0.5, 0.612, 2.002, 0.3, 0.125, -0.42, 0, 0x202020),
    indFL: lamp(0.715, 0.612, 1.955, 0.1, 0.12, -0.3, 0.75, 0x402000), indFR: lamp(-0.715, 0.612, 1.955, 0.1, 0.12, -0.3, -0.75, 0x402000),
    tailL: lamp(0.6, 0.735, -1.89, 0.16, 0.16, 0.16, Math.PI, 0x300000), tailR: lamp(-0.6, 0.735, -1.89, 0.16, 0.16, 0.16, Math.PI, 0x300000),
    indRL: lamp(0.728, 0.735, -1.872, 0.085, 0.16, 0.16, Math.PI - 0.35, 0x402000), indRR: lamp(-0.728, 0.735, -1.872, 0.085, 0.16, 0.16, Math.PI + 0.35, 0x402000),
    revL: lamp(0.475, 0.735, -1.893, 0.08, 0.16, 0.16, Math.PI, 0x303030), fogR: lamp(-0.475, 0.735, -1.893, 0.08, 0.16, 0.16, Math.PI, 0x200000),
  };
  // grille slats, number plates, mirrors, handles are simple dark or textured quads
  { const g = new Geo(); for (let k = 0; k < 4; k++) g.box(0, 0.575 + k * 0.03, 1.995 - k * 0.012, 0.66, 0.012, 0.02, [0.3, 0.3, 0.32]);
    for (const s of [-1, 1]) { g.box(s * 0.875, 0.985, 0.74, 0.07, 0.12, 0.17, [0.05, 0.05, 0.055]); g.box(s * 0.84, 0.95, 0.76, 0.05, 0.03, 0.06, [0.05, 0.05, 0.055]); g.box(s * 0.7, 0.3, S.axle - 0.39, 0.2, 0.2, 0.012, [0.03, 0.03, 0.03]); g.box(s * 0.7, 0.3, -S.axle - 0.39, 0.2, 0.2, 0.012, [0.03, 0.03, 0.03]); }
    g.cyl(0.42, 0.22, -1.9, 0.028, 0.23, 0.028, 6, [0.4, 0.4, 0.42]);
    g.box(0.72, 1.18, 1.05, 0.008, 0.6, 0.008, [0.2, 0.2, 0.2]);
    add(g.build(), lit(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.5, metalness: 0.4 }), { key: 'ptrim' }), false); }
  const plateTex = (bg) => { const [pc, pg] = canvas(256, 64); pg.fillStyle = bg; pg.fillRect(0, 0, 256, 64); pg.fillStyle = '#111'; pg.font = 'bold 44px Arial, Helvetica, sans-serif'; pg.textAlign = 'center'; pg.textBaseline = 'middle'; pg.fillText('F417 MRD', 128, 34, 236); return canvasTex(pc, true, false); };
  const plateFMat = lit(new THREE.MeshStandardMaterial({ map: plateTex('#e9e9e2'), roughness: 0.5 }), { key: 'plate' });
  const plateRMat = lit(new THREE.MeshStandardMaterial({ map: plateTex('#e2c21a'), roughness: 0.5 }), { key: 'plate' });
  const plate = (z, ry, key) => { const g = new THREE.PlaneGeometry(0.5, 0.11); const m = new THREE.Mesh(g, z > 0 ? plateFMat : plateRMat); m.position.set(0, z > 0 ? 0.39 : 0.735, z); m.rotation.set(z > 0 ? 0 : 0.16, ry, 0, 'YXZ'); group.add(m); return m; };
  const plateF = plate(2.082, 0, 'plate0f'), plateR = plate(-1.893, Math.PI, 'plate0r');
  // ---- wipers: two on the screen, one on the tailgate. Each sweeps about the normal of its glass.
  const wipers = []; const rake = Math.atan2(1.385 - 0.925, 0.96 - 0.36), rakeR = Math.atan2(1.365 - 0.93, 1.8 - 1.22);
  const mkWiper = (px, py, pz, rx, ry, len, bl, a0, a1) => { const piv = new THREE.Group(); piv.position.set(px, py, pz); piv.rotation.set(rx, ry, 0, 'YXZ'); const arm = new THREE.Mesh(new THREE.BoxGeometry(0.018, len, 0.014).translate(0, len / 2, 0.012), mDark); const blade = new THREE.Mesh(new THREE.BoxGeometry(0.02, bl, 0.016).translate(0, len - bl * 0.3, 0.016), mDark); const sw = new THREE.Group(); sw.add(arm, blade); sw.rotation.z = a0; piv.add(sw); group.add(piv); const w = { sw, piv, len, r0: len - bl * 0.8, r1: len + bl * 0.2, a0, a1 }; wipers.push(w); return w; };
  mkWiper(-0.3, 0.945, 0.935, -(Math.PI / 2 - rake), 0, 0.46, 0.4, -82 * D2R, 15 * D2R); mkWiper(0.16, 0.945, 0.935, -(Math.PI / 2 - rake), 0, 0.44, 0.4, -82 * D2R, 15 * D2R);
  mkWiper(0, 1.0, -1.708, -(Math.PI / 2 - rakeR), Math.PI, 0.3, 0.3, -84 * D2R, 84 * D2R);
  // ---- rain on the glass: a film of fine droplets that each blade clears and the rain lays down again
  const rainMat = (ws, e1, e2) => new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2, defines: { NW: ws.length },
    uniforms: { uPiv: { value: ws.map((w) => w.piv.position.clone()) }, uGeo: { value: ws.map((w) => new THREE.Vector4(w.r0, w.r1, w.a0, w.a1)) }, uPh: { value: ws.map(() => 0) }, uSince: { value: ws.map(() => 0) }, uPer: { value: ws.map(() => 1) }, uE1: { value: new THREE.Vector3(...e1) }, uE2: { value: new THREE.Vector3(...e2) }, uWet: { value: 0 }, uRate: { value: 1 }, uTint: { value: new THREE.Color(0.5, 0.5, 0.5) } },
    vertexShader: 'varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 ); }',
    fragmentShader: `uniform vec3 uPiv[ NW ]; uniform vec4 uGeo[ NW ]; uniform float uPh[ NW ]; uniform float uSince[ NW ]; uniform float uPer[ NW ]; uniform vec3 uE1; uniform vec3 uE2; uniform float uWet; uniform float uRate; uniform vec3 uTint; varying vec3 vP;
      float h21( vec2 p ){ p = fract( p * vec2( 123.34, 456.21 ) ); p += dot( p, p + 45.32 ); return fract( p.x * p.y ); }
      float beads( vec2 g, float cell ){ vec2 c = floor( g / cell ), f = fract( g / cell ) - 0.5; float r = h21( c ), keep = step( 0.5, r ); vec2 o = ( vec2( h21( c + 7.1 ), h21( c + 3.7 ) ) - 0.5 ) * 0.55; return keep * ( 1.0 - smoothstep( 0.08 + 0.14 * r, 0.15 + 0.18 * r, length( f - o ) ) ); }
      void main(){
        float wet = 1.0;
        for ( int i = 0; i < NW; i ++ ) {
          vec3 d = vP - uPiv[ i ]; float x = - dot( d, uE1 ), y = dot( d, uE2 ), r = length( vec2( x, y ) ), a = atan( x, y );
          float inside = step( uGeo[ i ].x, r ) * step( r, uGeo[ i ].y ) * step( uGeo[ i ].z, a ) * step( a, uGeo[ i ].w );
          float u = clamp( ( a - uGeo[ i ].z ) / ( uGeo[ i ].w - uGeo[ i ].z ), 0.0, 1.0 ), pu = acos( 1.0 - 2.0 * u ) / 6.2831853;
          float e = min( fract( uPh[ i ] - pu ), fract( uPh[ i ] - ( 1.0 - pu ) ) );
          wet = min( wet, mix( 1.0, 1.0 - exp( - ( e * uPer[ i ] + uSince[ i ] ) * uRate ), inside ) );
        }
        vec2 g = vec2( dot( vP, uE1 ), dot( vP, uE2 ) );
        float n = 0.6 * beads( g, 0.017 ) + 0.4 * beads( g + 3.3, 0.0075 );
        float al = uWet * wet * ( 0.075 + 0.5 * n );
        gl_FragColor = vec4( uTint * ( 0.55 + 0.9 * n ), al );
      }`,
  });
  const rainGlass = [new THREE.Mesh(sh.geo.glassFront, rainMat([wipers[0], wipers[1]], [1, 0, 0], [0, Math.sin(rake), -Math.cos(rake)])), new THREE.Mesh(sh.geo.glassRear, rainMat([wipers[2]], [-1, 0, 0], [0, Math.sin(rakeR), Math.cos(rakeR)]))];
  for (const m of rainGlass) { m.renderOrder = 7; m.frustumCulled = false; group.add(m); }
  // the firm's roof sign (4.6.1): a yellow-lit box on the roof
  { const sc = document.createElement('canvas'); sc.width = 256; sc.height = 64; const sx2 = sc.getContext('2d');
    sx2.fillStyle = '#e8d24a'; sx2.fillRect(0, 0, 256, 64); sx2.fillStyle = '#14182a'; sx2.font = 'bold 34px Georgia, serif'; sx2.textAlign = 'center'; sx2.textBaseline = 'middle'; sx2.fillText("MICKEY'S", 128, 34, 240);
    const sm = new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(sc) });
    const box = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.17, 0.2), mDark); box.position.set(0, 1.49, -0.15); group.add(box);
    for (const s of [-1, 1]) { const p = new THREE.Mesh(new THREE.PlaneGeometry(0.58, 0.14), sm); p.position.set(0, 1.49, -0.15 + s * 0.102); if (s < 0) p.rotation.y = Math.PI; group.add(p); }
  }
  // ---- wheels
  const wheelGeo = buildWheel(), mWheel = lit(new THREE.MeshStandardMaterial({ map: makeWheelTex(), roughness: 0.65 }), { key: 'pwheel' });
  const wheels = []; for (let i = 0; i < 4; i++) { const piv = new THREE.Group(), spin = new THREE.Mesh(wheelGeo, mWheel); spin.castShadow = true; if (i & 1) spin.rotation.y = Math.PI; const sp = new THREE.Group(); sp.add(spin); piv.add(sp); group.add(piv); wheels.push({ piv, sp }); }

  // ---- damage: vertex displacement on every deformable part ------------------------------
  const deform = [parts.paint, parts.dark, parts.glassSide, parts.glassFront, parts.glassRear, parts.bumperF, parts.bumperR, parts.interior];
  for (const d of doors) deform.push(d.skin, d.glass, d.card);
  const painted = deform.filter((m) => m.material === mPaint);
  for (const m of deform) { m.userData.base = m.geometry.attributes.position.array.slice(); m.userData.disp = new Float32Array(m.userData.base.length); }
  const lampHome = {}; for (const k in L) lampHome[k] = L[k].position.clone();
  // What shows. How the car drives after a hit (steering pull, lost power, whether it goes at all) is decided by
  // the simulation (src/damage.js); this is only the picture of it.
  const dmg = { front: 0, rear: 0, left: 0, right: 0, total: 0, broken: {}, glass: { front: 0, rear: 0, side: 0 }, hangF: 0, hangR: 0, wob: 0, wobV: 0 };
  // One impact. lx, ly, lz: where it landed (car frame); dx, dz: which way the metal is pushed; d: how deep, in
  // metres (dentDepth of the closing speed); st: its stage (1 dented, 2 crumpled, 3 will not drive on).
  function impact(lx, ly, lz, dx, dz, d, st = 1) {
    if (!(d > 0)) return 0;
    const sig = 0.42 + Math.min(0.3, d * 4), s2 = sig * sig;
    for (const m of deform) {
      const base = m.userData.base, disp = m.userData.disp, pos = m.geometry.attributes.position, n = base.length / 3, col = m.material === mPaint ? m.geometry.attributes.color : null; let touched = false;
      for (let i = 0; i < n; i++) {
        const x = base[i * 3], y = base[i * 3 + 1], z = base[i * 3 + 2], ex = x - lx, ey = (y - ly) * 0.75, ez = z - lz, r2 = ex * ex + ey * ey + ez * ez;
        if (r2 > s2 * 5) continue;
        const w = Math.exp(-r2 / s2) * d * (0.65 + 0.7 * vnoise(x * 9 + 3, z * 9 + y * 7));
        const lim = Math.abs(z) > 1.35 ? 0.34 : 0.15;
        let ux = disp[i * 3] + dx * w, uy = disp[i * 3 + 1] - w * 0.12 + (y > 0.75 && Math.abs(z) > 1.2 ? w * 0.35 : 0), uz = disp[i * 3 + 2] + dz * w;   // bonnet and boot lids buckle upward a little
        const l = Math.hypot(ux, uy, uz); if (l > lim) { const k = lim / l; ux *= k; uy *= k; uz *= k; }
        disp[i * 3] = ux; disp[i * 3 + 1] = uy; disp[i * 3 + 2] = uz; pos.setXYZ(i, x + ux, y + uy, z + uz); touched = true;
        if (col) { const sc = clamp01(1 - l * 3.2 - w * 2.5); const c = Math.min(col.getX(i), 0.35 + 0.65 * sc); col.setXYZ(i, c, c, c * 1.02); }
      }
      if (touched) { pos.needsUpdate = true; if (col) col.needsUpdate = true; m.geometry.computeVertexNormals(); }
    }
    // lamps and plates ride the dent; a lamp close to a dent may break
    for (const k in L) { const h = lampHome[k], r2 = (h.x - lx) ** 2 + (h.y - ly) ** 2 * 0.5 + (h.z - lz) ** 2, w = Math.exp(-r2 / s2) * d; L[k].position.x += dx * w; L[k].position.z += dz * w; L[k].userData.hit = (L[k].userData.hit || 0) + w; if (L[k].userData.hit > 0.018 && !dmg.broken[k]) { dmg.broken[k] = true; dmg.justBroke = k; } }
    const zone = Math.abs(dz) > Math.abs(dx) ? (lz > 0 ? 'front' : 'rear') : (lx > 0 ? 'left' : 'right');
    dmg[zone] += d; dmg.total += d;
    // crumpled: the bumper at that end hangs from one side and the glass there cracks; a second crumple or worse takes the screen
    if (st >= 2) {
      if (zone === 'front') { if (!dmg.hangF) dmg.hangF = lx >= 0 ? 1 : -1; if ((st === 3 || dmg.front > 0.09) && !dmg.glass.front) { dmg.glass.front = 1; dmg.crack = 'front'; } }
      else if (zone === 'rear') { if (!dmg.hangR) dmg.hangR = lx >= 0 ? 1 : -1; if (!dmg.glass.rear) { dmg.glass.rear = 1; dmg.crack = 'rear'; } }
      else if (!dmg.glass.side) { dmg.glass.side = 1; dmg.crack = 'side'; }
    }
    dmg.wobV += d * 40;
    return d;
  }
  function repair() {
    for (const m of deform) { m.userData.disp.fill(0); m.geometry.attributes.position.array.set(m.userData.base); m.geometry.attributes.position.needsUpdate = true; m.geometry.computeVertexNormals(); }
    for (const m of painted) { const col = m.geometry.attributes.color; for (let i = 0; i < col.count; i++) col.setXYZ(i, 1, 1, 1); col.needsUpdate = true; }
    for (const k in L) { L[k].position.copy(lampHome[k]); L[k].userData.hit = 0; }
    Object.assign(dmg, { front: 0, rear: 0, left: 0, right: 0, total: 0, broken: {}, glass: { front: 0, rear: 0, side: 0 }, hangF: 0, hangR: 0, crack: null, justBroke: null });
    parts.bumperF.rotation.set(0, 0, 0); parts.bumperR.rotation.set(0, 0, 0); parts.bumperF.position.set(0, 0, 0); parts.bumperR.position.set(0, 0, 0);
    for (const k of ['glassSide', 'glassFront', 'glassRear']) { parts[k].material.opacity = 0.4; parts[k].material.roughness = 0.05; parts[k].material.color.setHex(0x1a2428); parts[k].visible = true; }
  }
  return { group, parts, L, wheels, wipers, rainGlass, steerWheel, dmg, impact, repair, S, mPaint, plateF, plateR, doors, setDoor };
}

// The game's one cab as the study's own car (B2 O5): built once, placed at G.car's place each frame.
export function buildStudyCab() {
  const car = buildPlayerCar({});
  return car;
}
