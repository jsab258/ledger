// Builds: LOOK-F01-GEN (C5b: the builder the street's dressing is made with).
// The method is F01's (production/lane/blueprint/look/F01-fable-quay-street/src/10-util-builder.js): every generator
// drops its parts into one bucket a material, and at the end each bucket is one mesh, so a dense street costs a
// handful of draws. All modelling is in the map's own frame (x east, y north, z up, metres) and is turned to the
// drawn world at the last step as maptown.js turns everything else: world x = map x, world y = map z, world z =
// minus map y (a quarter turn, never a mirror image, so winding and lettering stay true). Colour is carried in the
// vertices (linear). F01's own dirt rule is left out: the game's grime (grime.js, 5.12.5) owns the dirt film, the
// lighter tops and the foot band, so each thing made inside piece() carries the three numbers a baked piece does
// (its foot, its tint, whether it stands). aFar is the share by which a far piece sinks into the horizon's tone.
// Presentation only: it reads no clock, and chance comes only from the seeds its caller gives.
import { THREE } from './core.js';
import { lookNum } from './look.js';

const MIN_PIECE_M = lookNum('look.grime_min_piece_m');
export const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
export const lerp = (a, b, t) => a + (b - a) * t;
export const sstep = (a, b, x) => {
  const t = clamp((x - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};
export const TAU = Math.PI * 2;
const frac = (v) => v - Math.floor(v);
// a seeded source of chance: the same seed, the same thing
export function rng(seed) {
  let a = seed >>> 0 || 1;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
export const strSeed = (s) => {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
};
const h3 = (x, y, z) => {
  let n = Math.imul(x | 0, 374761393) ^ Math.imul(y | 0, 668265263) ^ Math.imul(z | 0, 1274126177);
  n = Math.imul(n ^ (n >>> 13), 1274126177);
  return ((n ^ (n >>> 16)) >>> 0) / 4294967296;
};
export function vnoise3(x, y, z) {
  const xi = Math.floor(x), yi = Math.floor(y), zi = Math.floor(z);
  let fx = x - xi, fy = y - yi, fz = z - zi;
  fx = fx * fx * (3 - 2 * fx);
  fy = fy * fy * (3 - 2 * fy);
  fz = fz * fz * (3 - 2 * fz);
  const c = (i, j, k) => h3(xi + i, yi + j, zi + k);
  const a = lerp(lerp(c(0, 0, 0), c(1, 0, 0), fx), lerp(c(0, 1, 0), c(1, 1, 0), fx), fy);
  const b = lerp(lerp(c(0, 0, 1), c(1, 0, 1), fx), lerp(c(0, 1, 1), c(1, 1, 1), fx), fy);
  return lerp(a, b, fz);
}
export const vnoise2 = (x, y) => vnoise3(x, y, 7.31);
export function fbm2(x, y, oct = 4) {
  let s = 0, a = 0.5, f = 1;
  for (let i = 0; i < oct; i++) {
    s += a * vnoise2(x * f + i * 17.1, y * f - i * 9.7);
    a *= 0.5;
    f *= 2.03;
  }
  return s / (1 - Math.pow(0.5, oct));
}
// an sRGB colour written '#rrggbb' as linear floats (vertex colours are linear)
const s2l = (c) => (c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4));
export function hex(h, k = 1) {
  const n = parseInt(h.slice(1), 16);
  return [s2l(((n >> 16) & 255) / 255) * k, s2l(((n >> 8) & 255) / 255) * k, s2l((n & 255) / 255) * k];
}
export const mulc = (c, k) => [c[0] * k, c[1] * k, c[2] * k];
export const mixc = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];
export const WHITE = [1, 1, 1];

class Bucket {
  constructor() {
    this.n = 0;
    this.cap = 4096;
    this.p = new Float32Array(this.cap * 3); // place (world)
    this.q = new Float32Array(this.cap * 3); // normal (world)
    this.c = new Float32Array(this.cap * 3); // colour
    this.g = new Float32Array(this.cap * 3); // the grime bake: foot, tint, stands
    this.u = new Float32Array(this.cap * 2);
    this.a = new Float32Array(this.cap); // the far share
    this.x = new Float32Array(this.cap); // aux: a ground vertex's gutter share (how readily water stands there)
    this.ni = 0;
    this.i = new Uint32Array(8192);
  }
  need(k) {
    if (this.n + k <= this.cap) return;
    while (this.n + k > this.cap) this.cap *= 2;
    for (const [f, s] of [['p', 3], ['q', 3], ['c', 3], ['g', 3], ['u', 2], ['a', 1], ['x', 1]]) {
      const o = this[f];
      this[f] = new Float32Array(this.cap * s);
      this[f].set(o);
    }
  }
  idx(a, b, c) {
    if (this.ni + 3 > this.i.length) {
      const o = this.i;
      this.i = new Uint32Array(o.length * 2);
      this.i.set(o);
    }
    this.i[this.ni++] = a;
    this.i[this.ni++] = b;
    this.i[this.ni++] = c;
  }
}

export class Dresser {
  constructor() {
    this.b = new Map();
    this.T = { x: 0, y: 0, z: 0, c: 1, s: 0, k: 1 };
    this.far = 0;
    this.open = false;
    // LOOK-1 (F01 10-util-builder.js): the dirt rule a generator may ask for, baked into the vertex colours: wide and
    // fine noise, tops lighter than sides, and with g0 set (the ground's height where the thing stands) a brown band
    // at its foot. dirt 0 leaves the colour as given (the things of dress.js, which piece() grounds). aux rides in
    // every vertex made while it is set (the ground's gutter share).
    this.dirt = 0;
    this.g0 = null;
    this.aux = 0;
    this.uo = 0; // a wall's uv offset along its run, so two units do not lay the same tile at the same place
    this.sfx = '';
  }
  // sfx: a mark added to every bucket's name while it is set, so a generator can keep some of its parts apart
  // (what hangs high over a pavement is its own mesh, with its own small bounds)
  bucket(m) {
    const key = this.sfx ? m + this.sfx : m;
    let k = this.b.get(key);
    if (!k) {
      k = new Bucket();
      this.b.set(key, k);
    }
    return k;
  }
  // run fn with a local frame placed at (x, y, z), turned by yaw about the up axis, scaled by k
  at(x, y, z, yaw, fn, k = 1) {
    const o = this.T, c = Math.cos(yaw), s = Math.sin(yaw);
    this.T = { x: o.x + (x * o.c - y * o.s) * o.k, y: o.y + (x * o.s + y * o.c) * o.k, z: o.z + z * o.k, c: o.c * c - o.s * s, s: o.s * c + o.c * s, k: o.k * k };
    fn();
    this.T = o;
  }
  // one thing: every vertex made inside shares the thing's foot (its lowest point) and one tint, as grimeBake gives
  // a piece (5.12.5), so the foot band and the lighter tops ground each thing by itself
  piece(fn) {
    if (this.open) return fn();
    const marks = new Map();
    for (const [k, bk] of this.b) marks.set(k, bk.n);
    this.open = true;
    fn();
    this.open = false;
    let lo = Infinity, hi = -Infinity, sx = 0, sz = 0;
    const spans = [];
    for (const [k, bk] of this.b) {
      const from = marks.get(k) || 0;
      if (bk.n <= from) continue;
      spans.push([bk, from]);
      sx = bk.p[from * 3];
      sz = bk.p[from * 3 + 2];
      for (let i = from; i < bk.n; i++) {
        const y = bk.p[i * 3 + 1];
        if (y < lo) lo = y;
        if (y > hi) hi = y;
      }
    }
    const tint = frac(Math.sin(sx * 12.9898 + sz * 78.233 + hi * 37.719) * 43758.5453) * 2 - 1, stands = hi - lo > MIN_PIECE_M ? 1 : 0;
    for (const [bk, from] of spans)
      for (let i = from; i < bk.n; i++) {
        bk.g[i * 3] = lo;
        bk.g[i * 3 + 1] = tint;
        bk.g[i * 3 + 2] = stands;
      }
  }
  // one vertex: local place, local normal, colour, uv; returns its index
  v(bk, x, y, z, nx, ny, nz, col, u, w) {
    const T = this.T;
    bk.need(1);
    const X = T.x + (x * T.c - y * T.s) * T.k, Y = T.y + (x * T.s + y * T.c) * T.k, Z = T.z + z * T.k;
    const NX = nx * T.c - ny * T.s, NY = nx * T.s + ny * T.c;
    let r = col[0], g = col[1], b = col[2];
    if (this.dirt > 0) {
      const d = this.dirt, n1 = vnoise3(X * 1.9, Y * 1.9, Z * 1.9), n2 = vnoise3(X * 9, Y * 9, Z * 9);
      const m = (1 - 0.2 * d + 0.2 * d * n1) * (1 - 0.08 * d + 0.08 * d * n2) * (1 - 0.2 * d + 0.2 * d * clamp(nz * 0.5 + 0.5, 0, 1));
      r *= m;
      g *= m;
      b *= m;
      if (this.g0 !== null) {
        const h = Z - this.g0;
        if (h < 0.22) {
          const k = Math.pow(1 - clamp(h / 0.22, 0, 1), 2) * 0.45 * d;
          r *= 1 - k * 0.8;
          g *= 1 - k * 0.92;
          b *= 1 - k;
        }
      }
    }
    const i = bk.n++, i3 = i * 3;
    bk.p[i3] = X;
    bk.p[i3 + 1] = Z;
    bk.p[i3 + 2] = -Y;
    bk.q[i3] = NX;
    bk.q[i3 + 1] = nz;
    bk.q[i3 + 2] = -NY;
    bk.c[i3] = r;
    bk.c[i3 + 1] = g;
    bk.c[i3 + 2] = b;
    // the grime bake: with g0 set the vertex stands on that ground (the shader's splash band and foot darkening);
    // outside piece() and with no ground named: no foot band, no tint
    bk.g[i3] = this.g0 !== null ? this.g0 : Z;
    bk.g[i3 + 1] = 0;
    bk.g[i3 + 2] = this.g0 !== null ? 1 : 0;
    bk.u[i * 2] = u;
    bk.u[i * 2 + 1] = w;
    bk.a[i] = this.far;
    bk.x[i] = this.aux;
    return i;
  }
  // a flat quad a, b, c, d (anticlockwise seen from its front). uv: 'w' wall, 'g' ground, or four pairs.
  quad(m, a, b, c, d, col = WHITE, uv = 'w') {
    const bk = this.bucket(m);
    let ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2];
    const vx = d[0] - a[0], vy = d[1] - a[1], vz = d[2] - a[2];
    if (Math.abs(ux) + Math.abs(uy) + Math.abs(uz) < 1e-9) {
      ux = c[0] - b[0];
      uy = c[1] - b[1];
      uz = c[2] - b[2];
    }
    let nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
    const l = Math.hypot(nx, ny, nz) || 1;
    nx /= l;
    ny /= l;
    nz /= l;
    const P = [a, b, c, d], I = [], T = this.T;
    for (let k = 0; k < 4; k++) {
      const p = P[k];
      let u, w;
      if (uv === 'w') {
        u = (Math.abs(nx) > Math.abs(ny) ? p[1] : p[0]) * T.k + this.uo;
        w = T.z + p[2] * T.k;
        if (Math.abs(nz) > 0.9) {
          u = p[0] * T.k;
          w = p[1] * T.k;
        }
      } else if (uv === 'g') {
        u = T.x + (p[0] * T.c - p[1] * T.s) * T.k;
        w = T.y + (p[0] * T.s + p[1] * T.c) * T.k;
      } else {
        u = uv[k][0];
        w = uv[k][1];
      }
      I.push(this.v(bk, p[0], p[1], p[2], nx, ny, nz, typeof col === 'function' ? col(p, k) : col, u, w));
    }
    bk.idx(I[0], I[1], I[2]);
    bk.idx(I[0], I[2], I[3]);
  }
  tri(m, a, b, c, col = WHITE, uv = null) {
    const bk = this.bucket(m);
    const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2], vx = c[0] - a[0], vy = c[1] - a[1], vz = c[2] - a[2];
    let nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
    const l = Math.hypot(nx, ny, nz) || 1;
    nx /= l;
    ny /= l;
    nz /= l;
    // uv: 'g' ground (the map's own metres), three pairs, or by default a wall's (along, up)
    const T = this.T, I = [a, b, c].map((p, k) => {
      let u = Math.abs(nx) > Math.abs(ny) ? p[1] : p[0], w = p[2];
      if (uv === 'g') {
        u = T.x + (p[0] * T.c - p[1] * T.s) * T.k;
        w = T.y + (p[0] * T.s + p[1] * T.c) * T.k;
      } else if (uv) {
        u = uv[k][0];
        w = uv[k][1];
      } else {
        u = u * T.k + this.uo;
        w = T.z + p[2] * T.k;
      }
      return this.v(bk, p[0], p[1], p[2], nx, ny, nz, col, u, w);
    });
    bk.idx(I[0], I[1], I[2]);
  }
  // a box from corner to corner. o.bevel cuts every edge back (a chamfer that catches light); o.skip names faces
  // left out: letters from 'x X y Y z Z' (the small letter the low side).
  box(m, x0, y0, z0, x1, y1, z1, col = WHITE, o = {}) {
    const bv = Math.min(o.bevel || 0, (x1 - x0) / 3, (y1 - y0) / 3, (z1 - z0) / 3), sk = o.skip || '', uv = o.uv || 'w';
    const Q = (a, b, c, d) => this.quad(m, a, b, c, d, col, uv);
    if (bv <= 0.0005) {
      if (!sk.includes('y')) Q([x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]);
      if (!sk.includes('Y')) Q([x1, y1, z0], [x0, y1, z0], [x0, y1, z1], [x1, y1, z1]);
      if (!sk.includes('x')) Q([x0, y1, z0], [x0, y0, z0], [x0, y0, z1], [x0, y1, z1]);
      if (!sk.includes('X')) Q([x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1]);
      if (!sk.includes('Z')) Q([x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]);
      if (!sk.includes('z')) Q([x0, y1, z0], [x1, y1, z0], [x1, y0, z0], [x0, y0, z0]);
      return;
    }
    const a = x0 + bv, b = x1 - bv, c = y0 + bv, d = y1 - bv, e = z0 + bv, f = z1 - bv;
    if (!sk.includes('y')) Q([a, y0, e], [b, y0, e], [b, y0, f], [a, y0, f]);
    if (!sk.includes('Y')) Q([b, y1, e], [a, y1, e], [a, y1, f], [b, y1, f]);
    if (!sk.includes('x')) Q([x0, d, e], [x0, c, e], [x0, c, f], [x0, d, f]);
    if (!sk.includes('X')) Q([x1, c, e], [x1, d, e], [x1, d, f], [x1, c, f]);
    if (!sk.includes('Z')) Q([a, c, z1], [b, c, z1], [b, d, z1], [a, d, z1]);
    if (!sk.includes('z')) Q([a, d, z0], [b, d, z0], [b, c, z0], [a, c, z0]);
    Q([a, c, z1], [a, y0, f], [b, y0, f], [b, c, z1]);
    Q([b, d, z1], [b, y1, f], [a, y1, f], [a, d, z1]);
    Q([a, d, z1], [x0, d, f], [x0, c, f], [a, c, z1]);
    Q([b, c, z1], [x1, c, f], [x1, d, f], [b, d, z1]);
    if (!sk.includes('z')) {
      Q([b, c, z0], [b, y0, e], [a, y0, e], [a, c, z0]);
      Q([a, d, z0], [a, y1, e], [b, y1, e], [b, d, z0]);
      Q([a, c, z0], [x0, c, e], [x0, d, e], [a, d, z0]);
      Q([b, d, z0], [x1, d, e], [x1, c, e], [b, c, z0]);
    }
    Q([x0, c, e], [a, y0, e], [a, y0, f], [x0, c, f]);
    Q([b, y0, e], [x1, c, e], [x1, c, f], [b, y0, f]);
    Q([x1, d, e], [b, y1, e], [b, y1, f], [x1, d, f]);
    Q([a, y1, e], [x0, d, e], [x0, d, f], [a, y1, f]);
    const T3 = (p, q, r) => this.tri(m, p, q, r, col);
    T3([a, c, z1], [x0, c, f], [a, y0, f]);
    T3([b, c, z1], [b, y0, f], [x1, c, f]);
    T3([b, d, z1], [x1, d, f], [b, y1, f]);
    T3([a, d, z1], [a, y1, f], [x0, d, f]);
    if (!sk.includes('z')) {
      T3([a, c, z0], [a, y0, e], [x0, c, e]);
      T3([b, c, z0], [x1, c, e], [b, y0, e]);
      T3([b, d, z0], [b, y1, e], [x1, d, e]);
      T3([a, d, z0], [x0, d, e], [a, y1, e]);
    }
  }
  // a box given by its centre and size
  cbox(m, cx, cy, z0, sx, sy, sz, col, o) {
    this.box(m, cx - sx / 2, cy - sy / 2, z0, cx + sx / 2, cy + sy / 2, z0 + sz, col, o);
  }
  // a turned shape about the up axis: the profile is a list of [radius, height]; smooth all round
  lathe(m, cx, cy, z0, prof, seg = 16, col = WHITE, o = {}) {
    const bk = this.bucket(m), rows = [];
    for (let j = 0; j < prof.length; j++) {
      const p = prof[j], a = prof[Math.max(0, j - 1)], b = prof[Math.min(prof.length - 1, j + 1)];
      let tr = b[0] - a[0], tz = b[1] - a[1];
      const tl = Math.hypot(tr, tz) || 1;
      tr /= tl;
      tz /= tl;
      const row = [];
      for (let i = 0; i <= seg; i++) {
        const t = (i / seg) * TAU, c = Math.cos(t), s = Math.sin(t);
        const cc = typeof col === 'function' ? col(p[0] * c, p[0] * s, p[1], j) : col;
        row.push(this.v(bk, cx + p[0] * c * (o.sx || 1), cy + p[0] * s, z0 + p[1], tz * c, tz * s, -tr, cc, i / seg, p[1]));
      }
      rows.push(row);
    }
    for (let j = 0; j < rows.length - 1; j++)
      for (let i = 0; i < seg; i++) {
        const a = rows[j][i], b = rows[j][i + 1], c = rows[j + 1][i + 1], d = rows[j + 1][i];
        bk.idx(a, b, c);
        bk.idx(a, c, d);
      }
  }
  // an upright round bar with flat ends
  cyl(m, cx, cy, z0, z1, r0, r1 = r0, seg = 12, col = WHITE) {
    this.lathe(m, cx, cy, z0, [[r0, 0], [r1, z1 - z0]], seg, col);
    const bk = this.bucket(m);
    for (const [z, r, up] of [[z1, r1, 1], [z0, r0, -1]]) {
      const cc = (rr) => (typeof col === 'function' ? col(rr, 0, z - z0, 0) : col);
      const c0 = this.v(bk, cx, cy, z, 0, 0, up, cc(0), 0, 0), ring = [];
      for (let i = 0; i <= seg; i++) {
        const t = (i / seg) * TAU;
        ring.push(this.v(bk, cx + r * Math.cos(t), cy + r * Math.sin(t), z, 0, 0, up, cc(r), Math.cos(t), Math.sin(t)));
      }
      for (let i = 0; i < seg; i++) up > 0 ? bk.idx(c0, ring[i], ring[i + 1]) : bk.idx(c0, ring[i + 1], ring[i]);
    }
  }
  // a round tube along a path of points (a rail, a pipe, a rope); smooth round, joined at the bends
  tube(m, pts, r, seg = 8, col = WHITE) {
    const bk = this.bucket(m), rows = [], n = pts.length;
    let px = null;
    for (let j = 0; j < n; j++) {
      const a = pts[Math.max(0, j - 1)], b = pts[Math.min(n - 1, j + 1)];
      let tx = b[0] - a[0], ty = b[1] - a[1], tz = b[2] - a[2];
      const tl = Math.hypot(tx, ty, tz) || 1;
      tx /= tl;
      ty /= tl;
      tz /= tl;
      let sx, sy, sz;
      if (!px) {
        const ax = Math.abs(tz) < 0.9 ? [0, 0, 1] : [1, 0, 0];
        sx = ty * ax[2] - tz * ax[1];
        sy = tz * ax[0] - tx * ax[2];
        sz = tx * ax[1] - ty * ax[0];
      } else {
        const d = px[0] * tx + px[1] * ty + px[2] * tz;
        sx = px[0] - tx * d;
        sy = px[1] - ty * d;
        sz = px[2] - tz * d;
      }
      const sl = Math.hypot(sx, sy, sz) || 1;
      sx /= sl;
      sy /= sl;
      sz /= sl;
      px = [sx, sy, sz];
      const bx = ty * sz - tz * sy, by = tz * sx - tx * sz, bz = tx * sy - ty * sx;
      const rr = typeof r === 'function' ? r(j / (n - 1)) : r, row = [];
      for (let i = 0; i <= seg; i++) {
        const t = (i / seg) * TAU, c = Math.cos(t), s = Math.sin(t), nx = sx * c + bx * s, ny = sy * c + by * s, nz = sz * c + bz * s;
        row.push(this.v(bk, pts[j][0] + nx * rr, pts[j][1] + ny * rr, pts[j][2] + nz * rr, nx, ny, nz, typeof col === 'function' ? col(j / (n - 1), i / seg) : col, i / seg, j * 0.2));
      }
      rows.push(row);
    }
    for (let j = 0; j < n - 1; j++)
      for (let i = 0; i < seg; i++) {
        const a = rows[j][i], b = rows[j][i + 1], c = rows[j + 1][i + 1], d = rows[j + 1][i];
        bk.idx(a, b, c);
        bk.idx(a, c, d);
      }
  }
  // a straight bar between two points with a square section (thin iron, timber rails), its ends kept upright
  bar(m, a, b, w, h, col = WHITE) {
    const dx = b[0] - a[0], dy = b[1] - a[1], dz = b[2] - a[2], len = Math.hypot(dx, dy);
    if (len < 1e-6) return this.box(m, a[0] - w / 2, a[1] - h / 2, Math.min(a[2], b[2]), a[0] + w / 2, a[1] + h / 2, Math.max(a[2], b[2]), col);
    this.at(a[0], a[1], a[2], Math.atan2(dy, dx), () => {
      const Q = (p, q, r, s) => this.quad(m, p, q, r, s, col, 'w');
      const P = (t, y, z) => [t * len, y, t * dz + z];
      Q(P(0, -w / 2, -h / 2), P(1, -w / 2, -h / 2), P(1, -w / 2, h / 2), P(0, -w / 2, h / 2));
      Q(P(1, w / 2, -h / 2), P(0, w / 2, -h / 2), P(0, w / 2, h / 2), P(1, w / 2, h / 2));
      Q(P(0, -w / 2, h / 2), P(1, -w / 2, h / 2), P(1, w / 2, h / 2), P(0, w / 2, h / 2));
      Q(P(0, w / 2, -h / 2), P(1, w / 2, -h / 2), P(1, -w / 2, -h / 2), P(0, -w / 2, -h / 2));
      Q(P(0, w / 2, -h / 2), P(0, -w / 2, -h / 2), P(0, -w / 2, h / 2), P(0, w / 2, h / 2));
      Q(P(1, -w / 2, -h / 2), P(1, w / 2, -h / 2), P(1, w / 2, h / 2), P(1, -w / 2, h / 2));
    });
  }
  // a 2D outline (a list of [a, b], anticlockwise) pushed along the local x axis from x0 to x1: a is local y, b up
  extrude(m, prof, x0, x1, col = WHITE, o = {}) {
    const n = prof.length;
    for (let i = 0; i < n; i++) {
      const p = prof[i], q = prof[(i + 1) % n];
      this.quad(m, [x1, p[0], p[1]], [x0, p[0], p[1]], [x0, q[0], q[1]], [x1, q[0], q[1]], col);
    }
    if (o.caps === false) return;
    for (let i = 1; i < n - 1; i++) {
      this.tri(m, [x0, prof[0][0], prof[0][1]], [x0, prof[i + 1][0], prof[i + 1][1]], [x0, prof[i][0], prof[i][1]], col);
      this.tri(m, [x1, prof[0][0], prof[0][1]], [x1, prof[i][0], prof[i][1]], [x1, prof[i + 1][0], prof[i + 1][1]], col);
    }
  }
  // a skin over rings of points (each ring a list of [x, y, z]), smooth all over: hulls, heaps of net
  loft(m, secs, col, o = {}) {
    const bk = this.bucket(m), ni = secs.length, nj = secs[0].length, id = [], closed = o.closed !== false;
    const at = (i, j) => secs[clamp(i, 0, ni - 1)][closed ? ((j % nj) + nj) % nj : clamp(j, 0, nj - 1)];
    for (let i = 0; i < ni; i++) {
      const row = [];
      for (let j = 0; j <= (closed ? nj : nj - 1); j++) {
        const p = at(i, j), a = at(i + 1, j), b = at(i - 1, j), c = at(i, j + 1), d = at(i, j - 1);
        const ux = a[0] - b[0], uy = a[1] - b[1], uz = a[2] - b[2], vx = c[0] - d[0], vy = c[1] - d[1], vz = c[2] - d[2];
        const nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
        const l = (Math.hypot(nx, ny, nz) || 1) * (o.flip ? -1 : 1);
        row.push(this.v(bk, p[0], p[1], p[2], nx / l, ny / l, nz / l, typeof col === 'function' ? col(p, i, j) : col, i / ni, j / nj));
      }
      id.push(row);
    }
    for (let i = 0; i < ni - 1; i++)
      for (let j = 0; j < id[0].length - 1; j++) {
        const a = id[i][j], b = id[i + 1][j], c = id[i + 1][j + 1], d = id[i][j + 1];
        if (o.flip) {
          bk.idx(a, c, b);
          bk.idx(a, d, c);
        } else {
          bk.idx(a, b, c);
          bk.idx(a, c, d);
        }
      }
  }
  // every bucket as one geometry, already carrying its grime bake (grimeBake leaves such a geometry as it is)
  geometries() {
    const out = new Map();
    for (const [name, bk] of this.b) {
      if (!bk.n) continue;
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.BufferAttribute(bk.p.slice(0, bk.n * 3), 3));
      g.setAttribute('normal', new THREE.BufferAttribute(bk.q.slice(0, bk.n * 3), 3));
      g.setAttribute('color', new THREE.BufferAttribute(bk.c.slice(0, bk.n * 3), 3));
      g.setAttribute('uv', new THREE.BufferAttribute(bk.u.slice(0, bk.n * 2), 2));
      g.setAttribute('aGrime', new THREE.BufferAttribute(bk.g.slice(0, bk.n * 3), 3));
      g.setAttribute('aFar', new THREE.BufferAttribute(bk.a.slice(0, bk.n), 1));
      g.setAttribute('aux', new THREE.BufferAttribute(bk.x.slice(0, bk.n), 1));
      g.setIndex(new THREE.BufferAttribute(bk.i.slice(0, bk.ni), 1));
      g.userData.grimeBaked = true;
      g.computeBoundingSphere();
      g.computeBoundingBox();
      out.set(name, g);
    }
    return out;
  }
  count() {
    let v = 0, t = 0;
    for (const bk of this.b.values()) {
      v += bk.n;
      t += bk.ni / 3;
    }
    return { verts: v, tris: t, buckets: this.b.size };
  }
}
