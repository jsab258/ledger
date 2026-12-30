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
  /** a door leaf turns about its hinge: shut it fills the gap, open it stands along the wall. In between it counts as a short box */
  setLeaf(d) {
    const b = this.leaf[d.id], t = d.thick / 2, end = d.hinge ? d.w : 0, dir = d.hinge ? -1 : 1;
    if (d.a < 0.55) { if (d.axis === 'x') { b.x0 = d.x; b.x1 = d.x + d.w; b.z0 = d.z - t; b.z1 = d.z + t; } else { b.z0 = d.z; b.z1 = d.z + d.w; b.x0 = d.x - t; b.x1 = d.x + t; } if (d.a > 0.3) { if (d.axis === 'x') { if (d.hinge) b.x0 += d.w * d.a; else b.x1 -= d.w * d.a; } else if (d.hinge) b.z0 += d.w * d.a; else b.z1 -= d.w * d.a; } }
    else { const s = d.opens, L = d.w * 0.92, h = (d.axis === 'x' ? d.x : d.z) + end; if (d.axis === 'x') { b.x0 = h - (dir > 0 ? 0 : 2 * t) - 0.02; b.x1 = b.x0 + 2 * t; b.z0 = s > 0 ? d.z : d.z - L; b.z1 = b.z0 + L; } else { b.z0 = h - (dir > 0 ? 2 * t : 0); b.z1 = b.z0 + 2 * t; b.x0 = s > 0 ? d.x : d.x - L; b.x1 = b.x0 + L; } }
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
  /** how much a wall takes from a sound on its way: 1 open air, 0.62 behind one house wall, 0.42 behind two. A door or window that stands open lets it through */
  muffle(ax, az, bx, bz) { let n = 0; const y = 1.4, dx = bx - ax, dz = bz - az, ix = Math.abs(dx) < 1e-9 ? 1e9 : 1 / dx, iz = Math.abs(dz) < 1e-9 ? 1e9 : 1 / dz; for (const b of this.sight) { if (!b.solidWall || b.low || b.y0 > y || b.y1 < y) continue; let p = (b.x0 - ax) * ix, q = (b.x1 - ax) * ix; if (p > q) { const s = p; p = q; q = s; } let t0 = Math.max(0, p), t1 = Math.min(1, q); p = (b.z0 - az) * iz; q = (b.z1 - az) * iz; if (p > q) { const s = p; p = q; q = s; } t0 = Math.max(t0, p); t1 = Math.min(t1, q); if (t0 <= t1) n += b.kind === 'office' || b.kind === 'shed' ? 1 : 0.7; } return n < 0.5 ? 1 : n < 1.5 ? 0.62 : n < 2.5 ? 0.45 : 0.34; }
}

/** ways on foot, over a net of 0.4 metre squares */
class Grid {
  constructor(pl) {
    this.pl = pl; this.c = 0.4; this.x0 = WORLD.x0; this.z0 = WORLD.z0; this.w = Math.round((WORLD.x1 - WORLD.x0) / this.c); this.h = Math.round((WORLD.z1 - WORLD.z0) / this.c); const n = this.w * this.h;
    this.cost = new Float32Array(n); this.g = new Float32Array(n); this.from = new Int32Array(n); this.mark = new Int32Array(n); this.done = new Int32Array(n); this.run = 0; this.heap = []; this.build();
  }
  build() {                                                                 // doors count as open here: whoever comes opens them
    const r = 0.30, leafs = new Set(Object.values(this.pl.leaf)); for (let k = 0; k < this.h; k++) for (let i = 0; i < this.w; i++) { const x = this.x0 + (i + 0.5) * this.c, z = this.z0 + (k + 0.5) * this.c; let ok = true, near = 9; for (const b of this.pl.near(x, z)) { if (leafs.has(b) || b.y1 < 0.2 || b.y0 > 1.6) continue; const dx = x - clamp(x, b.x0, b.x1), dz = z - clamp(z, b.z0, b.z1), d = Math.sqrt(dx * dx + dz * dz); if (d < r) { ok = false; break; } if (d < near) near = d; } const s = this.pl.map.sheet, tin = x > s.x0 - 0.2 && x < s.x1 + 0.2 && z > s.z0 - 0.2 && z < s.z1 + 0.2; this.cost[i + k * this.w] = ok ? 1 + (near < 0.65 ? 0.6 : 0) + (tin ? 6 : 0) + (this.pl.ground(x, z) > 0.3 ? 2.5 : 0) : 0; }
  }
  cell(x, z) { return clamp(Math.floor((x - this.x0) / this.c), 0, this.w - 1) + clamp(Math.floor((z - this.z0) / this.c), 0, this.h - 1) * this.w; }
  at(i) { return [this.x0 + (i % this.w + 0.5) * this.c, this.z0 + (Math.floor(i / this.w) + 0.5) * this.c]; }
  open(i) { if (this.cost[i] > 0) return i; const x = i % this.w, z = Math.floor(i / this.w); for (let r = 1; r < 7; r++) { let best = -1, bd = 1e9; for (let a = -r; a <= r; a++) for (let b = -r; b <= r; b++) { if (Math.max(Math.abs(a), Math.abs(b)) !== r) continue; const u = x + a, v = z + b; if (u < 0 || v < 0 || u >= this.w || v >= this.h) continue; const j = u + v * this.w; if (this.cost[j] > 0 && a * a + b * b < bd) { bd = a * a + b * b; best = j; } } if (best >= 0) return best; } return -1; }
  /** a way from a to b as a list of points, or null. extra(i, x, z) may make places dearer */
  path(ax, az, bx, bz, extra = null) {
    const s = this.open(this.cell(ax, az)), e = this.open(this.cell(bx, bz)); if (s < 0 || e < 0) return null; if (s === e) return [[bx, bz]]; const run = ++this.run, { cost, g, from, mark, done, w, h } = this, H = this.heap; H.length = 0; const ex = e % w, ez = Math.floor(e / w); g[s] = 0; mark[s] = run; from[s] = -1; const F = i => { const dx = Math.abs(i % w - ex), dz = Math.abs(Math.floor(i / w) - ez); return (dx > dz ? dx + 0.414 * dz : dz + 0.414 * dx); };
    const put = (f, i) => { H.push([f, i]); let k = H.length - 1; while (k > 0) { const p = (k - 1) >> 1; if (H[p][0] <= H[k][0]) break; [H[p], H[k]] = [H[k], H[p]]; k = p; } }, get = () => { const t = H[0], l = H.pop(); if (H.length) { H[0] = l; let k = 0; for (; ;) { const a = 2 * k + 1, b = a + 1; let m = k; if (a < H.length && H[a][0] < H[m][0]) m = a; if (b < H.length && H[b][0] < H[m][0]) m = b; if (m === k) break; [H[m], H[k]] = [H[k], H[m]]; k = m; } } return t; };
    put(F(s), s); let found = false; while (H.length) { const [, i] = get(); if (done[i] === run) continue; done[i] = run; if (i === e) { found = true; break; } const x = i % w, z = Math.floor(i / w); for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) { if (!a && !b) continue; const u = x + a, v = z + b; if (u < 0 || v < 0 || u >= w || v >= h) continue; const j = u + v * w, c = cost[j]; if (!(c > 0) || done[j] === run) continue; if (a && b && (!(cost[x + a + z * w] > 0) || !(cost[x + (z + b) * w] > 0))) continue; let q = c; if (extra) { const xx = this.x0 + (u + 0.5) * this.c, zz = this.z0 + (v + 0.5) * this.c; q += extra(xx, zz); } const n = g[i] + (a && b ? 1.414 : 1) * q; if (mark[j] !== run || n < g[j]) { mark[j] = run; g[j] = n; from[j] = i; put(n + F(j), j); } } }
    if (!found) return null; const cells = []; for (let i = e; i >= 0; i = from[i]) cells.push(i); cells.reverse(); const P = cells.map(i => this.at(i)); P[P.length - 1] = this.cost[this.cell(bx, bz)] > 0 ? [bx, bz] : P[P.length - 1];
    if (extra) return thin(P);                                                 // a careful way is not cut short: its bends have their reasons
    const o = []; let k = 0, px = ax, pz = az; while (k < P.length - 1) { let j = Math.min(P.length - 1, k + 40); while (j > k + 1 && !this.clear(px, pz, P[j][0], P[j][1])) j--; if (j === k) j = k + 1; o.push(P[j]); px = P[j][0]; pz = P[j][1]; k = j; } if (!o.length) o.push(P[P.length - 1]); return o;
  }
  clear(ax, az, bx, bz) { const d = Math.hypot(bx - ax, bz - az), n = Math.ceil(d / 0.2); for (let i = 1; i <= n; i++) { const t = i / n; const c = this.cost[this.cell(ax + (bx - ax) * t, az + (bz - az) * t)]; if (!(c > 0) || c > 3) return false; } return true; }
  length(ax, az, bx, bz) { const p = this.path(ax, az, bx, bz); if (!p) return 99; let l = 0, x = ax, z = az; for (const q of p) { l += Math.hypot(q[0] - x, q[1] - z); x = q[0]; z = q[1]; } return l; }
}
function thin(P) { const o = []; for (let i = 0; i < P.length; i++) { if (i > 0 && i < P.length - 1) { const a = P[i - 1], b = P[i], c = P[i + 1]; if (Math.abs((b[0] - a[0]) * (c[1] - b[1]) - (b[1] - a[1]) * (c[0] - b[0])) < 1e-6) continue; } o.push(P[i]); } return o; }
