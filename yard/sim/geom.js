// geom.js - walls and ways: what stops a man, what stops a look, and how to get from here to there on foot.
import { WORLD, coalH } from './map.js';

export const wrap = a => { a = (a + Math.PI) % (2 * Math.PI); return a < 0 ? a + Math.PI : a - Math.PI; };
export const clamp = (x, a, b) => x < a ? a : x > b ? b : x;
export const mix = (a, b, t) => a + (b - a) * t;
export const hyp = Math.hypot;

/** the solid things of a night, doors included, with quick questions about them */
export class Place {
  constructor(map) {
    this.map = map; this.solids = map.solids; this.leaf = {};
    for (const d of Object.values(map.doors)) { const b = { kind: 'leaf', door: d, x0: 0, x1: 0, z0: 0, z1: 0, y0: 0, y1: d.y1, solidWall: true }; this.leaf[d.id] = b; this.setLeaf(d); }
    const w = map.window; this.pane = { kind: 'pane', x0: w.x0, x1: w.x1, z0: 2.4, z1: 2.65, y0: 0.95, y1: 1.95, see: false };                          // one can look through a window but not walk through it
    this.all = [...this.solids, ...Object.values(this.leaf), this.pane];
    // a coarse net over the world: which boxes are near a spot
    this.cs = 2; this.nx = Math.ceil((WORLD.x1 - WORLD.x0 + 4) / this.cs); this.nz = Math.ceil((WORLD.z1 - WORLD.z0 + 4) / this.cs); this.net = Array.from({ length: this.nx * this.nz }, () => []);
    for (const b of this.all) { const g = b.kind === 'leaf' ? 1.3 : 0; for (let i = this.ix(b.x0 - 0.7 - g); i <= this.ix(b.x1 + 0.7 + g); i++) for (let k = this.iz(b.z0 - 0.7 - g); k <= this.iz(b.z1 + 0.7 + g); k++) this.net[i + k * this.nx].push(b); }
    this.sight = this.all.filter(b => b.see !== false);
    this.grid = new Grid(this);
  }
  ix(x) { return clamp(Math.floor((x - WORLD.x0 + 2) / this.cs), 0, this.nx - 1); }
  iz(z) { return clamp(Math.floor((z - WORLD.z0 + 2) / this.cs), 0, this.nz - 1); }
  near(x, z) { return this.net[this.ix(x) + this.iz(z) * this.nx]; }
  /** a door leaf turns about its hinge: shut it fills the gap, open it lies flat along the wall. In between it counts as a short box */
  setLeaf(d) {
    const b = this.leaf[d.id], t = d.thick / 2, end = d.hinge ? d.w : 0, dir = d.hinge ? -1 : 1;
    if (d.a < 0.55) { if (d.axis === 'x') { b.x0 = d.x; b.x1 = d.x + d.w; b.z0 = d.z - t; b.z1 = d.z + t; } else { b.z0 = d.z; b.z1 = d.z + d.w; b.x0 = d.x - t; b.x1 = d.x + t; } if (d.a > 0.3) { if (d.axis === 'x') { if (d.hinge) b.x0 += d.w * d.a; else b.x1 -= d.w * d.a; } else if (d.hinge) b.z0 += d.w * d.a; else b.z1 -= d.w * d.a; } }
    else { const s = d.opens, L = d.w * 0.96, h = (d.axis === 'x' ? d.x : d.z) + end, lo = Math.min(h, h - dir * L), hi = Math.max(h, h - dir * L), c = (d.axis === 'x' ? d.z : d.x) + s * 0.19; if (d.axis === 'x') { b.x0 = lo; b.x1 = hi; b.z0 = c - t; b.z1 = c + t; } else { b.z0 = lo; b.z1 = hi; b.x0 = c - t; b.x1 = c + t; } }        // wide open it lies flat against the wall and is in nobody's way
    this.grid?.door(d);
  }
  /** height of the ground: the heap of coal; the tops of things are handled by whoever climbs them */
  ground(x, z) { const c = this.map.coal; return x > 0 && z > 0 && x < c.x1 && z < c.z1 ? coalH(c, x, z) : 0; }
  /** pushes a round man out of every box he touches. o = {x, z}; y..y+h is his height above the ground. Says whether something stopped him */
  push(o, r, y = 0, h = 1.6, skip = null) {
    let hit = null; for (let n = 0; n < 3; n++) { let any = false; for (const b of this.near(o.x, o.z)) { if (b === skip || b.y1 <= y + 0.12 || b.y0 >= y + h) continue; const nx = clamp(o.x, b.x0, b.x1), nz = clamp(o.z, b.z0, b.z1); let dx = o.x - nx, dz = o.z - nz, d = dx * dx + dz * dz; if (d >= r * r) continue;
      if (d < 1e-9) { const s = [o.x - b.x0, b.x1 - o.x, o.z - b.z0, b.z1 - o.z], k = s.indexOf(Math.min(...s)); if (k === 0) o.x = b.x0 - r; else if (k === 1) o.x = b.x1 + r; else if (k === 2) o.z = b.z0 - r; else o.z = b.z1 + r; } else { d = Math.sqrt(d); o.x = nx + dx / d * r; o.z = nz + dz / d * r; } hit = b; any = true; } if (!any) break; } return hit;
  }
  free(x, z, r, y = 0, h = 1.6) { for (const b of this.near(x, z)) { if (b.y1 <= y + 0.12 || b.y0 >= y + h) continue; const dx = x - clamp(x, b.x0, b.x1), dz = z - clamp(z, b.z0, b.z1); if (dx * dx + dz * dz < r * r) return false; } return true; }
  /** does anything stand between two points? a, b with heights. Gives the box, or null */
  blocked(ax, ay, az, bx, by, bz, skip = null) {
    const dx = bx - ax, dy = by - ay, dz = bz - az, ix = Math.abs(dx) < 1e-9 ? 1e9 : 1 / dx, iy = Math.abs(dy) < 1e-9 ? 1e9 : 1 / dy, iz = Math.abs(dz) < 1e-9 ? 1e9 : 1 / dz, lx = Math.min(ax, bx), hx = Math.max(ax, bx), lz = Math.min(az, bz), hz = Math.max(az, bz);
    for (const b of this.sight) {
      if (b === skip || b.x1 < lx || b.x0 > hx || b.z1 < lz || b.z0 > hz) continue;
      let t0 = 0, t1 = 1, p = (b.x0 - ax) * ix, q = (b.x1 - ax) * ix; if (p > q) { const s = p; p = q; q = s; } if (p > t0) t0 = p; if (q < t1) t1 = q; if (t0 > t1) continue;
      p = (b.z0 - az) * iz; q = (b.z1 - az) * iz; if (p > q) { const s = p; p = q; q = s; } if (p > t0) t0 = p; if (q < t1) t1 = q; if (t0 > t1) continue;
      p = (b.y0 - ay) * iy; q = (b.y1 - ay) * iy; if (p > q) { const s = p; p = q; q = s; } if (p > t0) t0 = p; if (q < t1) t1 = q; if (t0 > t1) continue;
      return b;
    }
    // the heap of coal is no box
    const c = this.map.coal; if (lx < c.x1 && lz < c.z1 && hx > 0 && hz > 0) for (let i = 1; i < 8; i++) { const t = i / 8, x = ax + dx * t, z = az + dz * t; if (x > 0 && z > 0 && x < c.x1 && z < c.z1 && ay + dy * t < coalH(c, x, z) - 0.1) return this.coalBox ||= { kind: 'coal' }; }
    return null;
  }
  /** how far a ray of light gets */
  ray(ox, oy, oz, dx, dy, dz, max) {
    let best = dy < -1e-4 ? Math.min(max, (oy - 0.01) / -dy) : max; const ix = 1 / (dx || 1e-9), iy = 1 / (dy || 1e-9), iz = 1 / (dz || 1e-9);
    for (const b of this.sight) { let p = (b.x0 - ox) * ix, q = (b.x1 - ox) * ix; if (p > q) { const s = p; p = q; q = s; } if (p > best || q < 0) continue; let t0 = p, t1 = q; p = (b.z0 - oz) * iz; q = (b.z1 - oz) * iz; if (p > q) { const s = p; p = q; q = s; } if (p > t0) t0 = p; if (q < t1) t1 = q; if (t0 > t1 || t0 > best || t1 < 0) continue; p = (b.y0 - oy) * iy; q = (b.y1 - oy) * iy; if (p > q) { const s = p; p = q; q = s; } if (p > t0) t0 = p; if (q < t1) t1 = q; if (t0 > t1 || t1 < 0) continue; if (t0 < best) best = Math.max(0.02, t0); }
    const c = this.map.coal; if (ox + dx * best < c.x1 && oz + dz * best < c.z1) for (let i = 1; i <= 12; i++) { const t = best * i / 12, x = ox + dx * t, z = oz + dz * t; if (x > 0 && z > 0 && x < c.x1 && z < c.z1 && oy + dy * t < coalH(c, x, z)) { best = t; break; } } return best;
  }
  /** how much a wall takes from a sound on its way: 1 open air, 0.62 behind one house wall, 0.42 behind two. A door or window that stands open lets it through */
  muffle(ax, az, bx, bz) { let n = 0; const y = 1.4, dx = bx - ax, dz = bz - az, ix = Math.abs(dx) < 1e-9 ? 1e9 : 1 / dx, iz = Math.abs(dz) < 1e-9 ? 1e9 : 1 / dz; for (const b of this.sight) { if (!b.solidWall || b.low || b.y0 > y || b.y1 < y) continue; let p = (b.x0 - ax) * ix, q = (b.x1 - ax) * ix; if (p > q) { const s = p; p = q; q = s; } let t0 = Math.max(0, p), t1 = Math.min(1, q); p = (b.z0 - az) * iz; q = (b.z1 - az) * iz; if (p > q) { const s = p; p = q; q = s; } t0 = Math.max(t0, p); t1 = Math.min(t1, q); if (t0 <= t1) n += b.kind === 'office' || b.kind === 'shed' ? 1 : 0.7; } return n < 0.5 ? 1 : n < 1.5 ? 0.62 : n < 2.5 ? 0.45 : 0.34; }
}

/** ways on foot, over a net of 0.4 metre squares */
class Grid {
  constructor(pl) {
    this.pl = pl; this.c = 0.4; this.x0 = WORLD.x0; this.z0 = WORLD.z0; this.w = Math.round((WORLD.x1 - WORLD.x0) / this.c); this.h = Math.round((WORLD.z1 - WORLD.z0) / this.c); const n = this.w * this.h;
    this.cost = new Float32Array(n); this.g = new Float32Array(n); this.from = new Int32Array(n); this.mark = new Int32Array(n); this.done = new Int32Array(n); this.run = 0; this.hk = new Float32Array(n * 3); this.hi = new Int32Array(n * 3); this.hn = 0; this.ex = new Float32Array(n); this.xm = new Int32Array(n); this.version = 0; this.build(); this.base = this.cost.slice(); this.stands = {}; for (const d of Object.values(pl.map.doors)) this.door(d);
  }
  /** an open door leaf stands in the way; a shut one does not count, whoever comes opens it */
  door(d) {
    const open = d.a >= 0.55; if (this.stands[d.id] === open || open === false && !this.stands[d.id]) return; this.stands[d.id] = open; this.version++; const b = this.pl.leaf[d.id], R = 2.2, cx = d.axis === 'x' ? d.x + d.w / 2 : d.x, cz = d.axis === 'x' ? d.z : d.z + d.w / 2, i0 = Math.floor((cx - R - this.x0) / this.c), i1 = Math.ceil((cx + R - this.x0) / this.c), k0 = Math.floor((cz - R - this.z0) / this.c), k1 = Math.ceil((cz + R - this.z0) / this.c);
    for (let k = Math.max(0, k0); k <= Math.min(this.h - 1, k1); k++) for (let i = Math.max(0, i0); i <= Math.min(this.w - 1, i1); i++) { const j = i + k * this.w, x = this.x0 + (i + 0.5) * this.c, z = this.z0 + (k + 0.5) * this.c, dx = x - clamp(x, b.x0, b.x1), dz = z - clamp(z, b.z0, b.z1); this.cost[j] = open && dx * dx + dz * dz < 0.09 ? 0 : this.base[j]; }
  }
  build() {                                                                 // doors count as open here: whoever comes opens them
    const r = 0.30, leafs = new Set(Object.values(this.pl.leaf)); for (let k = 0; k < this.h; k++) for (let i = 0; i < this.w; i++) { const x = this.x0 + (i + 0.5) * this.c, z = this.z0 + (k + 0.5) * this.c; let ok = true, near = 9; for (const b of this.pl.near(x, z)) { if (leafs.has(b) || b.y1 < 0.2 || b.y0 > 1.6) continue; const dx = x - clamp(x, b.x0, b.x1), dz = z - clamp(z, b.z0, b.z1), d = Math.sqrt(dx * dx + dz * dz); if (d < r) { ok = false; break; } if (d < near) near = d; } const s = this.pl.map.sheet, tin = x > s.x0 - 0.2 && x < s.x1 + 0.2 && z > s.z0 - 0.2 && z < s.z1 + 0.2; this.cost[i + k * this.w] = ok ? 1 + (near < 0.65 ? 0.6 : 0) + (tin ? 6 : 0) + (this.pl.ground(x, z) > 0.3 ? 2.5 : 0) : 0; }
  }
  cell(x, z) { return clamp(Math.floor((x - this.x0) / this.c), 0, this.w - 1) + clamp(Math.floor((z - this.z0) / this.c), 0, this.h - 1) * this.w; }
  at(i) { return [this.x0 + (i % this.w + 0.5) * this.c, this.z0 + (Math.floor(i / this.w) + 0.5) * this.c]; }
  /** is that square outside the yard */
  out(i) { const x = this.x0 + (i % this.w + 0.5) * this.c, z = this.z0 + (Math.floor(i / this.w) + 0.5) * this.c; return x < 0 || x > 40 || z < 0 || z > 30; }
  open(i, home = false) { if (this.cost[i] > 0 && !(home && this.out(i))) return i; const x = i % this.w, z = Math.floor(i / this.w); for (let r = 1; r < 7; r++) { let best = -1, bd = 1e9; for (let a = -r; a <= r; a++) for (let b = -r; b <= r; b++) { if (Math.max(Math.abs(a), Math.abs(b)) !== r) continue; const u = x + a, v = z + b; if (u < 0 || v < 0 || u >= this.w || v >= this.h) continue; const j = u + v * this.w; if (this.cost[j] > 0 && a * a + b * b < bd && !(home && this.out(j))) { bd = a * a + b * b; best = j; } } if (best >= 0) return best; } return -1; }
  // a small heap of cells, cheapest first
  put(f, i) { const K = this.hk, I = this.hi; let k = this.hn++; while (k > 0) { const p = (k - 1) >> 1; if (K[p] <= f) break; K[k] = K[p]; I[k] = I[p]; k = p; } K[k] = f; I[k] = i; }
  get() { const K = this.hk, I = this.hi, t = I[0], n = --this.hn; if (n > 0) { const f = K[n], i = I[n]; let k = 0; for (; ;) { let m = 2 * k + 1; if (m >= n) break; if (m + 1 < n && K[m + 1] < K[m]) m++; if (K[m] >= f) break; K[k] = K[m]; I[k] = I[m]; k = m; } K[k] = f; I[k] = i; } return t; }
  /** a way from a to b as a list of points, or null. extra(x, z) may make places dearer. home: never through the lane */
  path(ax, az, bx, bz, extra = null, home = false) {
    const s = this.open(this.cell(ax, az), home), e = this.open(this.cell(bx, bz), home); if (s < 0 || e < 0) return null; if (s === e) return [[bx, bz]]; const run = ++this.run, { cost, g, from, mark, done, w, h, ex: X, xm } = this; this.hn = 0; const ex = e % w, ez = (e / w) | 0, N8 = [-1, 1, -w, w, -w - 1, -w + 1, w - 1, w + 1]; g[s] = 0; mark[s] = run; from[s] = -1;
    const F = (x, z) => { const dx = x > ex ? x - ex : ex - x, dz = z > ez ? z - ez : ez - z; return dx > dz ? dx + 0.414 * dz : dz + 0.414 * dx; };
    this.put(F(s % w, (s / w) | 0), s); let found = false; while (this.hn > 0) { const i = this.get(); if (done[i] === run) continue; done[i] = run; if (i === e) { found = true; break; } const x = i % w, z = (i / w) | 0, gi = g[i];
      for (let q = 0; q < 8; q++) { const a = q < 4 ? (q === 0 ? -1 : q === 1 ? 1 : 0) : (q & 1 ? 1 : -1), b = q < 4 ? (q === 2 ? -1 : q === 3 ? 1 : 0) : (q < 6 ? -1 : 1), u = x + a, v = z + b; if (u < 0 || v < 0 || u >= w || v >= h) continue; const j = i + N8[q], c = cost[j]; if (!(c > 0) || done[j] === run || home && this.out(j)) continue; if (q > 3 && (!(cost[i + a] > 0) || !(cost[i + b * w] > 0))) continue; let y = c; if (extra) { if (xm[j] !== run) { xm[j] = run; X[j] = extra(this.x0 + (u + 0.5) * this.c, this.z0 + (v + 0.5) * this.c); } y += X[j]; } const n = gi + (q > 3 ? 1.414 : 1) * y; if (mark[j] !== run || n < g[j]) { mark[j] = run; g[j] = n; from[j] = i; if (this.hn < this.hk.length) this.put(n + F(u, v), j); } } }
    if (!found) return null; const cells = []; for (let i = e; i >= 0; i = from[i]) cells.push(i); cells.reverse(); const P = cells.map(i => this.at(i)); P[P.length - 1] = this.cost[this.cell(bx, bz)] > 0 ? [bx, bz] : P[P.length - 1];
    if (extra) return thin(P);                                                 // a careful way is not cut short: its bends have their reasons
    const o = []; let k = 0, px = ax, pz = az; while (k < P.length - 1) { let j = Math.min(P.length - 1, k + 40); while (j > k + 1 && !this.clear(px, pz, P[j][0], P[j][1])) j--; if (j === k) j = k + 1; o.push(P[j]); px = P[j][0]; pz = P[j][1]; k = j; } if (!o.length) o.push(P[P.length - 1]); return o;
  }
  /** metres on foot from every place to one: one flood, kept, because gaps, doors and hiding places do not move */
  flood(bx, bz) {
    const s = this.open(this.cell(bx, bz)); this.floods ||= new Map(); const old = this.floods.get(s); if (old) return old; const n = this.base.length, d = new Float32Array(n).fill(99); if (this.floods.size > 160) this.floods.clear(); this.floods.set(s, d); if (s < 0) return d; const { base, w } = this, k = new Int32Array(n).fill(1e9), Q = Array.from({ length: 8 }, () => []), ST = [[-1, 5], [1, 5], [-w, 5], [w, 5], [-w - 1, 7], [-w + 1, 7], [w - 1, 7], [w + 1, 7]]; k[s] = 0; Q[0].push(s); let left = 1;
    for (let D = 0; left > 0; D++) { const B = Q[D & 7]; for (let q = 0; q < B.length; q++) { const i = B[q]; left--; if (k[i] !== D) continue; d[i] = D * 0.0768; const x = i % w; for (let j = 0; j < 8; j++) { const o = ST[j][0], c = ST[j][1], u = i + o; if (u < 0 || u >= n || !(base[u] > 0) || Math.abs(u % w - x) > 1) continue; if (j > 3) { const a = j & 1 ? 1 : -1, v = j < 6 ? -w : w; if (!(base[i + a] > 0) || !(base[i + v] > 0)) continue; } if (D + c < k[u]) { k[u] = D + c; Q[(D + c) & 7].push(u); left++; } } } B.length = 0; } return d;
  }
  length(ax, az, bx, bz) { const s = this.open(this.cell(ax, az)); return s < 0 ? 99 : this.flood(bx, bz)[s]; }
  clear(ax, az, bx, bz) { const d = Math.hypot(bx - ax, bz - az), n = Math.ceil(d / 0.2); for (let i = 1; i <= n; i++) { const t = i / n; const c = this.cost[this.cell(ax + (bx - ax) * t, az + (bz - az) * t)]; if (!(c > 0) || c > 3) return false; } return true; }
}
function thin(P) { const o = []; for (let i = 0; i < P.length; i++) { if (i > 0 && i < P.length - 1) { const a = P[i - 1], b = P[i], c = P[i + 1]; if (Math.abs((b[0] - a[0]) * (c[1] - b[1]) - (b[1] - a[1]) * (c[0] - b[0])) < 1e-6) continue; } o.push(P[i]); } return o; }
