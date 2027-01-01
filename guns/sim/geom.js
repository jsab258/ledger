// geom.js - the solid things of the yard and quick questions about them: what stops a man, a look, a bullet; and ways on foot.
// A solid is a box { x0 x1 y0 y1 z0 z1 }, straight with the world or inside a turned frame g (the cars stand askew).
import { clamp, hyp } from './util.js';

export const frame = (x, z, yaw) => ({ x, z, yaw, s: Math.sin(yaw), c: Math.cos(yaw) });
export const toWorld = (g, lx, lz) => g ? [g.x + lx * g.c + lz * g.s, g.z - lx * g.s + lz * g.c] : [lx, lz];
export const toLocal = (g, x, z) => { if (!g) return [x, z]; const dx = x - g.x, dz = z - g.z; return [dx * g.c - dz * g.s, dx * g.s + dz * g.c]; };

export class Place {
  constructor(map) {
    this.map = map; const W = this.W = map.world; this.all = map.solids; this.cs = 2; this.nx = Math.ceil((W.x1 - W.x0) / this.cs) + 2; this.nz = Math.ceil((W.z1 - W.z0) / this.cs) + 2;
    for (const b of this.all) this.bounds(b);
    this.net = Array.from({ length: this.nx * this.nz }, () => []); for (const b of this.all) if (b.walk !== false) { const e = b.box; for (let i = this.ix(e[0] - 0.8); i <= this.ix(e[1] + 0.8); i++) for (let k = this.iz(e[2] - 0.8); k <= this.iz(e[3] + 0.8); k++) this.net[i + k * this.nx].push(b); }
    this.sight = this.all.filter(b => b.see !== false); this.stop = this.all.filter(b => b.shot !== false); this.door = this.all.find(b => b.kind === 'quaydoor'); this.gate(true); if (this.door) this.door.gone = true; this.grid = new Grid(this); if (this.door) this.door.gone = false;
  }
  /** the two leaves of the gate, open or shut */
  gate(open) { this.open = open; for (const b of this.all) if (b.kind === 'gateleaf') b.gone = !open; else if (b.kind === 'shutgate') b.gone = open; }
  /** things that stand here only for this try, a motor in the street: walked round and shot at like the rest, but unknown to the ways on foot */
  dyn(L = []) {
    const o = this.base ||= { sight: this.sight, stop: this.stop }; for (const b of this.dynL || []) for (const n of this.net) { const i = n.indexOf(b); if (i >= 0) n.splice(i, 1); } this.dynL = L;
    for (const b of L) { this.bounds(b); const e = b.box; for (let i = this.ix(e[0] - 0.8); i <= this.ix(e[1] + 0.8); i++) for (let k = this.iz(e[2] - 0.8); k <= this.iz(e[3] + 0.8); k++) this.net[i + k * this.nx].push(b); } this.sight = L.length ? [...o.sight, ...L.filter(b => b.see !== false)] : o.sight; this.stop = L.length ? [...o.stop, ...L] : o.stop;
  }
  /** what the eye behind Frank's shoulder may not go through: walls, and the inside of a car */
  get solid() { return this.solidL?.of === this.sight ? this.solidL : Object.assign(this.solidL = [...this.sight, ...this.all.filter(b => b.kind === 'hull' || b.kind === 'phonebox')], { of: this.sight }); }
  bounds(b) { if (!b.g) { b.box = [b.x0, b.x1, b.z0, b.z1]; return; } const P = [[b.x0, b.z0], [b.x1, b.z0], [b.x0, b.z1], [b.x1, b.z1]].map(([x, z]) => toWorld(b.g, x, z)); b.box = [Math.min(...P.map(p => p[0])), Math.max(...P.map(p => p[0])), Math.min(...P.map(p => p[1])), Math.max(...P.map(p => p[1]))]; }
  ix(x) { return clamp(Math.floor((x - this.W.x0) / this.cs) + 1, 0, this.nx - 1); }
  iz(z) { return clamp(Math.floor((z - this.W.z0) / this.cs) + 1, 0, this.nz - 1); }
  near(x, z) { return this.net[this.ix(x) + this.iz(z) * this.nx]; }
  /** pushes a round man out of every box he touches; o = {x, z}. Says what stopped him */
  push(o, r, y = 0, h = 1.6) {
    let hit = null; for (let n = 0; n < 3; n++) { let any = false; for (const b of this.near(o.x, o.z)) {
      if (b.leaf && b.gone) continue; if (b.y1 <= y + 0.12 || b.y0 >= y + h) continue; const [lx, lz] = toLocal(b.g, o.x, o.z), nx = clamp(lx, b.x0, b.x1), nz = clamp(lz, b.z0, b.z1); let dx = lx - nx, dz = lz - nz, d = dx * dx + dz * dz; if (d >= r * r) continue; let px, pz;
      if (d < 1e-9) { const s = [lx - b.x0, b.x1 - lx, lz - b.z0, b.z1 - lz], k = s.indexOf(Math.min(...s)); px = k === 0 ? b.x0 - r : k === 1 ? b.x1 + r : lx; pz = k === 2 ? b.z0 - r : k === 3 ? b.z1 + r : lz; } else { d = Math.sqrt(d); px = nx + dx / d * r; pz = nz + dz / d * r; }
      const [wx, wz] = toWorld(b.g, px, pz); o.x = wx; o.z = wz; hit = b; any = true; } if (!any) break; } return hit;
  }
  free(x, z, r, y = 0, h = 1.6) { for (const b of this.near(x, z)) { if (b.leaf && b.gone) continue; if (b.y1 <= y + 0.12 || b.y0 >= y + h) continue; const [lx, lz] = toLocal(b.g, x, z), dx = lx - clamp(lx, b.x0, b.x1), dz = lz - clamp(lz, b.z0, b.z1); if (dx * dx + dz * dz < r * r) return false; } return true; }
  /** where a straight line goes into and out of a box: [t0, t1, face] in parts of (dx dy dz), or null. face: 0 1 x, 2 3 y, 4 5 z */
  slab(b, ox, oy, oz, dx, dy, dz, max) {
    if (b.g) { const [a, c] = toLocal(b.g, ox, oz), u = dx * b.g.c - dz * b.g.s, w = dx * b.g.s + dz * b.g.c; ox = a; oz = c; dx = u; dz = w; }
    let t0 = -1e9, t1 = max, f = -1; const ax = (o, d, lo, hi, k) => { if (Math.abs(d) < 1e-9) return o >= lo && o <= hi; let p = (lo - o) / d, q = (hi - o) / d, e = k; if (p > q) { const s = p; p = q; q = s; e = k + 1; } if (p > t0) { t0 = p; f = e; } if (q < t1) t1 = q; return t0 <= t1; };
    if (!ax(ox, dx, b.x0, b.x1, 0) || !ax(oz, dz, b.z0, b.z1, 4) || !ax(oy, dy, b.y0, b.y1, 2) || t1 < 0) return null; return [t0, t1, f];
  }
  normal(b, f) { const n = [[-1, 0, 0], [1, 0, 0], [0, -1, 0], [0, 1, 0], [0, 0, -1], [0, 0, 1]][f] || [0, 1, 0]; if (!b.g) return n; return [n[0] * b.g.c + n[2] * b.g.s, n[1], -n[0] * b.g.s + n[2] * b.g.c]; }
  /** does anything stand between two points? Gives the box, or null. list: what counts (this.sight for a look, this.stop for a shot) */
  blocked(ax, ay, az, bx, by, bz, list = this.sight, skip = null) {
    const dx = bx - ax, dy = by - ay, dz = bz - az, lx = Math.min(ax, bx), hx = Math.max(ax, bx), lz = Math.min(az, bz), hz = Math.max(az, bz);
    for (const b of list) { const e = b.box; if (b === skip || b.leaf && b.gone || e[1] < lx || e[0] > hx || e[3] < lz || e[2] > hz) continue; const h = this.slab(b, ax, ay, az, dx, dy, dz, 1); if (h && h[1] >= 0 && h[0] <= 1) return b; } return null;
  }
  /** everything a straight line goes through, nearest first: [{ b, t0, t1, f }] */
  through(ox, oy, oz, dx, dy, dz, max, list = this.stop) { const o = []; for (const b of list) { const h = this.slab(b, ox, oy, oz, dx, dy, dz, max); if (h && h[1] > 1e-4 && h[0] < max) o.push({ b, t0: Math.max(0, h[0]), t1: h[1], f: h[0] < 0 ? -1 : h[2] }); } return o.sort((p, q) => p.t0 - q.t0); }
  /** how far a ray gets before it meets something */
  ray(ox, oy, oz, dx, dy, dz, max, list = this.sight) { let best = dy < -1e-4 ? Math.min(max, oy / -dy) : max; for (const b of list) { if (b.leaf && b.gone) continue; const h = this.slab(b, ox, oy, oz, dx, dy, dz, best); if (h && h[0] < best && h[1] > 0) best = Math.max(0.01, h[0]); } return best; }
  length(ax, az, bx, bz) { return this.grid.length(ax, az, bx, bz); }
}

/** ways on foot over a net of 0.4 metre squares */
class Grid {
  constructor(pl) { const W = pl.W; this.pl = pl; this.c = 0.4; this.x0 = W.x0; this.z0 = W.z0; this.w = Math.round((W.x1 - W.x0) / this.c); this.h = Math.round((W.z1 - W.z0) / this.c); const n = this.w * this.h; this.cost = new Float32Array(n); this.g = new Float32Array(n); this.from = new Int32Array(n); this.mark = new Int32Array(n); this.done = new Int32Array(n); this.run = 0; this.hk = new Float32Array(n * 4); this.hi = new Int32Array(n * 4); this.hn = 0;
    for (let k = 0; k < this.h; k++) for (let i = 0; i < this.w; i++) { const [x, z] = this.at(i + k * this.w), open = pl.free(x, z, 0.29), wide = open && pl.free(x, z, 0.62); this.cost[i + k * this.w] = !open || pl.map.wet?.(x, z) ? 0 : wide ? 1 : 1.55; } }
  cell(x, z) { return clamp(Math.floor((x - this.x0) / this.c), 0, this.w - 1) + clamp(Math.floor((z - this.z0) / this.c), 0, this.h - 1) * this.w; }
  at(i) { return [this.x0 + (i % this.w + 0.5) * this.c, this.z0 + (Math.floor(i / this.w) + 0.5) * this.c]; }
  open(i) { if (this.cost[i] > 0) return i; const x = i % this.w, z = Math.floor(i / this.w); for (let r = 1; r < 9; r++) { let best = -1, bd = 1e9; for (let a = -r; a <= r; a++) for (let b = -r; b <= r; b++) { if (Math.max(Math.abs(a), Math.abs(b)) !== r) continue; const u = x + a, v = z + b; if (u < 0 || v < 0 || u >= this.w || v >= this.h) continue; const j = u + v * this.w; if (this.cost[j] > 0 && a * a + b * b < bd) { bd = a * a + b * b; best = j; } } if (best >= 0) return best; } return -1; }
  put(f, i) { const K = this.hk, I = this.hi; let k = this.hn++; while (k > 0) { const p = (k - 1) >> 1; if (K[p] <= f) break; K[k] = K[p]; I[k] = I[p]; k = p; } K[k] = f; I[k] = i; }
  get() { const K = this.hk, I = this.hi, t = I[0], n = --this.hn; if (n > 0) { const f = K[n], i = I[n]; let k = 0; for (; ;) { let m = 2 * k + 1; if (m >= n) break; if (m + 1 < n && K[m + 1] < K[m]) m++; if (K[m] >= f) break; K[k] = K[m]; I[k] = I[m]; k = m; } K[k] = f; I[k] = i; } return t; }
  /** a way from a to b as points, or null. extra(x, z) makes places dearer: where a gun looks */
  path(ax, az, bx, bz, extra = null) {
    const s = this.open(this.cell(ax, az)), e = this.open(this.cell(bx, bz)); if (s < 0 || e < 0) return null; if (s === e) return [[bx, bz]]; const run = ++this.run, { cost, g, from, mark, done, w, h } = this, ex = e % w, ez = (e / w) | 0, N8 = [[-1, 0], [1, 0], [0, -1], [0, 1], [-1, -1], [1, -1], [-1, 1], [1, 1]]; this.hn = 0; g[s] = 0; mark[s] = run; from[s] = -1;
    const F = (x, z) => { const dx = Math.abs(x - ex), dz = Math.abs(z - ez); return Math.max(dx, dz) + 0.414 * Math.min(dx, dz); }; this.put(F(s % w, (s / w) | 0), s); let found = false, X = extra ? new Map() : null;
    while (this.hn > 0) { const i = this.get(); if (done[i] === run) continue; done[i] = run; if (i === e) { found = true; break; } const x = i % w, z = (i / w) | 0; for (let q = 0; q < 8; q++) { const [a, b] = N8[q], u = x + a, v = z + b; if (u < 0 || v < 0 || u >= w || v >= h) continue; const j = u + v * w, c = cost[j]; if (!(c > 0) || done[j] === run) continue; if (q > 3 && (!(cost[i + a] > 0) || !(cost[i + b * w] > 0))) continue; let y = c; if (X) { let t = X.get(j); if (t === undefined) { const P = this.at(j); t = extra(P[0], P[1]); X.set(j, t); } y += t; } const n = g[i] + (q > 3 ? 1.414 : 1) * y; if (mark[j] !== run || n < g[j]) { mark[j] = run; g[j] = n; from[j] = i; if (this.hn < this.hk.length) this.put(n + F(u, v), j); } } }
    if (!found) return null; const P = []; for (let i = e; i >= 0; i = from[i]) P.push(this.at(i)); P.reverse(); if (cost[this.cell(bx, bz)] > 0) P[P.length - 1] = [bx, bz];
    const o = []; let k = 0, px = ax, pz = az; const far = extra ? 6 : 40; while (k < P.length - 1) { let j = Math.min(P.length - 1, k + far); while (j > k + 1 && !this.clear(px, pz, P[j][0], P[j][1])) j--; if (j === k) j = k + 1; o.push(P[j]); px = P[j][0]; pz = P[j][1]; k = j; } if (!o.length) o.push(P[P.length - 1]); return o;
  }
  clear(ax, az, bx, bz) { const n = Math.ceil(hyp(bx - ax, bz - az) / 0.2); for (let i = 1; i <= n; i++) { const t = i / n; if (!(this.cost[this.cell(ax + (bx - ax) * t, az + (bz - az) * t)] > 0)) return false; } return true; }
  /** metres on foot from every square to one place: one flood, kept, because nothing solid moves */
  flood(bx, bz) { const s = this.open(this.cell(bx, bz)); this.floods ||= new Map(); const old = this.floods.get(s); if (old) return old; const n = this.cost.length, d = new Float32Array(n).fill(99), w = this.w; if (this.floods.size > 220) this.floods.clear(); this.floods.set(s, d); if (s < 0) return d; const k = new Int32Array(n).fill(1e9), Q = Array.from({ length: 8 }, () => []), ST = [[-1, 5], [1, 5], [-w, 5], [w, 5], [-w - 1, 7], [-w + 1, 7], [w - 1, 7], [w + 1, 7]]; k[s] = 0; Q[0].push(s); let left = 1;
    for (let D = 0; left > 0; D++) { const B = Q[D & 7]; for (let q = 0; q < B.length; q++) { const i = B[q]; left--; if (k[i] !== D) continue; d[i] = D * 0.0768; const x = i % w; for (let j = 0; j < 8; j++) { const [o, c] = ST[j], u = i + o; if (u < 0 || u >= n || !(this.cost[u] > 0) || Math.abs(u % w - x) > 1) continue; if (D + c < k[u]) { k[u] = D + c; Q[(D + c) & 7].push(u); left++; } } } B.length = 0; } return d; }
  length(ax, az, bx, bz) { const s = this.open(this.cell(ax, az)); return s < 0 ? 99 : this.flood(bx, bz)[s]; }
}
