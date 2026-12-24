// The streets as a net of ways, made from any town's list of centre lines: [{ name, pts: [[x, z], ...], width, kind }].
// It knows where they meet, the way from here to there, and turns a way into a line a man would drive. Nothing in here is about one town.
import { clamp, hyp, along } from './small.js';
const { abs, min, max, sqrt } = Math;
const NARROW = 5.2; // narrower than this: one car wide, a lane or a tenfoot

export class Net {
  /** lines: the town's centre lines. ends: [{ x, z, name }] where the made town stops and the road goes on (a soft edge) */
  constructor(lines, { ends = [], titles = {} } = {}) {
    this.titles = titles; this.nodes = []; this.edges = []; const cuts = lines.map(l => l.pts.slice(1).map(() => []));
    const segs = []; lines.forEach((l, i) => { for (let k = 1; k < l.pts.length; k++) segs.push({ l: i, k: k - 1, a: l.pts[k - 1], b: l.pts[k], w: l.width }); });
    // where two lines cross or one ends on another
    for (let i = 0; i < segs.length; i++) for (let j = 0; j < segs.length; j++) {
      const p = segs[i], q = segs[j]; if (i === j || p.l === q.l) continue;
      for (const e of [q.a, q.b]) { const t = along(e[0], e[1], p.a[0], p.a[1], p.b[0], p.b[1]), x = p.a[0] + (p.b[0] - p.a[0]) * t, z = p.a[1] + (p.b[1] - p.a[1]) * t; if (hyp(x - e[0], z - e[1]) < 1.5) cuts[p.l][p.k].push(t); }
      const dx = p.b[0] - p.a[0], dz = p.b[1] - p.a[1], ex = q.b[0] - q.a[0], ez = q.b[1] - q.a[1], D = dx * ez - dz * ex; if (abs(D) < 1e-9) continue;
      const ox = q.a[0] - p.a[0], oz = q.a[1] - p.a[1], t = (ox * ez - oz * ex) / D, u = (ox * dz - oz * dx) / D; if (t > 0 && t < 1 && u > 0 && u < 1) cuts[p.l][p.k].push(t);
    }
    lines.forEach((l, i) => {
      let pts = [l.pts[0]], from = this.node(l.pts[0][0], l.pts[0][1]);
      const close = p => { const n = this.node(p[0], p[1]); pts.push(p); if (n !== from || pts.length > 2) this.edge(l, from, n, pts); from = n; pts = [p]; };
      for (let k = 1; k < l.pts.length; k++) {
        const a = l.pts[k - 1], b = l.pts[k], T = [...new Set(cuts[i][k - 1].map(t => +t.toFixed(5)))].sort((x, y) => x - y), len = hyp(b[0] - a[0], b[1] - a[1]);
        for (const t of T) if (t * len > .6 && (1 - t) * len > .6) close([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]);
        if (k === l.pts.length - 1 || T.some(t => (1 - t) * len <= .6)) close(b); else pts.push(b);
      }
    });
    for (const n of this.nodes) { n.dead = n.out.length === 1; const e = ends.find(e => hyp(e.x - n.x, e.z - n.z) < 14); n.end = e ? e.name || 'out of town' : null; }
    for (const e of this.edges) { const A = this.nodes[e.a], B = this.nodes[e.b]; e.dead = A.dead && !A.end || B.dead && !B.end; } // a way that leads nowhere
    this.x0 = min(...this.nodes.map(n => n.x)); this.x1 = max(...this.nodes.map(n => n.x)); this.z0 = min(...this.nodes.map(n => n.z)); this.z1 = max(...this.nodes.map(n => n.z));
  }
  node(x, z) { let n = this.nodes.find(n => hyp(n.x - x, n.z - z) < 1); if (!n) this.nodes.push(n = { i: this.nodes.length, x, z, out: [] }); return n; }
  edge(l, a, b, pts) {
    const cum = [0]; for (let i = 1; i < pts.length; i++) cum.push(cum[i - 1] + hyp(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
    const e = { i: this.edges.length, name: l.name, title: l.title || this.titles[l.name] || l.name.replace(/_/g, ' ').replace(/\b[a-z]/g, c => c.toUpperCase()), a: a.i, b: b.i, pts, cum, len: cum[cum.length - 1], w: l.width / 2, narrow: l.width < NARROW, yard: l.kind === 'yard' || /yard|lot\b/.test(l.name) };
    this.edges.push(e); a.out.push({ e: e.i, dir: 1 }); b.out.push({ e: e.i, dir: -1 }); return e;
  }
  /** the point s metres along way e: x, z and the way it runs (unit) */
  at(e, s, out = {}) { e = this.edges[e] ?? e; const c = e.cum; let i = 1; while (i < c.length - 1 && c[i] < s) i++; const a = e.pts[i - 1], b = e.pts[i], l = c[i] - c[i - 1] || 1, t = clamp((s - c[i - 1]) / l, 0, 1); out.x = a[0] + (b[0] - a[0]) * t; out.z = a[1] + (b[1] - a[1]) * t; out.hx = (b[0] - a[0]) / l; out.hz = (b[1] - a[1]) / l; return out; }
  /** the way nearest to (x, z): { e, s, d (metres from its middle), lat (left of it is +), hx, hz }. A wide street wins over a narrow one it touches */
  near(x, z, out = {}) {
    let best = 1e9; for (const e of this.edges) for (let i = 1; i < e.pts.length; i++) {
      const a = e.pts[i - 1], b = e.pts[i], t = along(x, z, a[0], a[1], b[0], b[1]), px = a[0] + (b[0] - a[0]) * t, pz = a[1] + (b[1] - a[1]) * t, d = hyp(x - px, z - pz), key = max(0, d - e.w) + d * .01 + (e.narrow ? .02 : 0);
      if (key < best) { best = key; const l = e.cum[i] - e.cum[i - 1] || 1; out.e = e.i; out.s = e.cum[i - 1] + t * l; out.d = d; out.hx = (b[0] - a[0]) / l; out.hz = (b[1] - a[1]) / l; out.lat = (x - px) * out.hz - (z - pz) * out.hx; }
    } out.off = out.d - this.edges[out.e].w; return out;
  }
  end(e, dir) { e = this.edges[e] ?? e; return this.nodes[dir > 0 ? e.b : e.a]; }
  /** ways on from the end of e, driven in direction dir: not back the way he came */
  exits(e, dir) { const n = this.end(e, dir), me = (this.edges[e] ?? e).i; return n.out.filter(o => o.e !== me); }

  /**
   * The quickest way from a place on one road to a place on another: [{ e, dir, s0, s1 }], or null.
   * from/to: { e, s, dir } ; from.dir +1 / -1 is the way he faces: turning round costs `turn` seconds. to.dir may be 0.
   * cost(edge) can make a way dearer (narrow, dead). shut { e, s }: at that place there is no getting through.
   */
  route(from, to, { turn = 9, speed = 11, cost = null, corner = 1.6, shut = null } = {}) {
    const E = this.edges, time = e => e.len / speed * (e.narrow ? 1.5 : 1) * (cost ? cost(e) : 1), past = (e, a, b) => !!shut && shut.e === e && (shut.s - a) * (shut.s - b) < 0, N = this.nodes.length;
    if (from.e === to.e && !past(from.e, from.s, to.s)) { const d = to.s - from.s, dir = d >= 0 ? 1 : -1; if (!from.dir || dir === from.dir || abs(d) < 1) return [{ e: from.e, dir: from.dir && abs(d) < 1 ? from.dir : dir, s0: from.s, s1: to.s }]; }
    const best = new Float64Array(N * 1).fill(1e9), prev = new Array(N).fill(null), done = new Uint8Array(N), e0 = E[from.e], per = time(e0) / (e0.len || 1);
    const start = (n, dir) => { const s = dir > 0 ? e0.len - from.s : from.s, c = s * per + (from.dir && dir !== from.dir ? turn + (e0.narrow && !e0.dead ? 45 : 0) : 0); /* in a lane one car wide nobody turns round: on to the next corner */ if (c < best[n]) { best[n] = c; prev[n] = { e: from.e, dir, from: -1 }; } }; if (!past(from.e, from.s, e0.len + 1)) start(e0.b, 1); if (!past(from.e, from.s, -1)) start(e0.a, -1);
    for (;;) { let n = -1; for (let i = 0; i < N; i++) if (!done[i] && best[i] < 1e9 && (n < 0 || best[i] < best[n])) n = i; if (n < 0) break; done[n] = 1; for (const o of this.nodes[n].out) { if (prev[n] && o.e === prev[n].e || shut && shut.e === o.e) continue; const m = this.end(o.e, o.dir).i, c = best[n] + time(E[o.e]) + corner; if (c < best[m]) { best[m] = c; prev[m] = { e: o.e, dir: o.dir, from: n }; } } }
    const e1 = E[to.e], p1 = time(e1) / (e1.len || 1), a = past(to.e, -1, to.s) ? 1e9 : best[e1.a] + to.s * p1 + (to.dir < 0 ? turn * .4 : 0), b = past(to.e, to.s, e1.len + 1) ? 1e9 : best[e1.b] + (e1.len - to.s) * p1 + (to.dir > 0 ? turn * .4 : 0); let n = a <= b ? e1.a : e1.b, dir = a <= b ? 1 : -1; const d0 = to.s - from.s, back = d0 >= 0 ? 1 : -1, round = from.e === to.e && from.dir && back !== from.dir && !past(from.e, from.s, to.s) ? turn + (e0.narrow && !e0.dead ? 45 : 0) + abs(d0) * per + (to.dir && to.dir !== back ? turn * .4 : 0) : 1e9; if (round < 1e9 && round <= min(a, b)) { const r = [{ e: to.e, dir: back, s0: from.s, s1: to.s }]; r.time = round; return r; } /* he is behind them on the same road: they turn round where they are */ if (min(a, b) >= 1e9) return null;
    const out = [{ e: to.e, dir, s0: dir > 0 ? 0 : e1.len, s1: to.s }]; let guard = 0; while (n >= 0 && prev[n] && guard++ < 200) { const p = prev[n], e = E[p.e]; out.push({ e: p.e, dir: p.dir, s0: p.from < 0 ? from.s : p.dir > 0 ? 0 : e.len, s1: p.dir > 0 ? e.len : 0 }); n = p.from; } out.reverse(); out.time = min(a, b);
    return out;
  }
  length(route) { let l = 0; for (const r of route) l += abs(r.s1 - r.s0); return l; }
}

/**
 * A line to drive: points a metre apart with their direction, bend and the room there is on either side.
 * x, z; hx, hz (direction); k (1/radius, right-hand bends are +); c = how far the line lies LEFT of the street's middle; w = half the carriageway
 */
export class Path {
  constructor(raw) { // raw: [{ x, z, c, w, e }], any spacing
    const X = [], Z = [], C = [], W = [], E = []; let ax = raw[0].x, az = raw[0].z, left = 0; const put = (x, z, a, b, t) => { X.push(x); Z.push(z); C.push(a.c + (b.c - a.c) * t); W.push(a.w + (b.w - a.w) * t); E.push(t < .5 ? a.e : b.e); };
    put(ax, az, raw[0], raw[0], 0); for (let i = 1; i < raw.length; i++) { const a = raw[i - 1], b = raw[i], l = hyp(b.x - a.x, b.z - a.z); if (l < 1e-6) continue; let d = 1 - left; while (d <= l) { const t = d / l; put(a.x + (b.x - a.x) * t, a.z + (b.z - a.z) * t, a, b, t); d += 1; } left = l - (d - 1); }
    if (X.length < 3) { const l = raw[raw.length - 1], dx = l.x - ax, dz = l.z - az, d = hyp(dx, dz) || 1; for (let i = X.length; i < 3; i++) put(ax + dx / d * i, az + dz / d * i, l, l, 0); }
    this.points(X, Z, C, W, E);
  }
  points(X, Z, C, W, E) {
    const n = this.n = X.length; this.x = X; this.z = Z; this.c = C; this.w = W; this.e = E; this.hx = new Array(n); this.hz = new Array(n); this.k = new Array(n).fill(0);
    for (let i = 0; i < n; i++) { const a = max(0, i - 1), b = min(n - 1, i + 1), l = hyp(X[b] - X[a], Z[b] - Z[a]) || 1; this.hx[i] = (X[b] - X[a]) / l; this.hz[i] = (Z[b] - Z[a]) / l; }
    for (let i = 0; i < n; i++) { const a = max(0, i - 2), b = min(n - 1, i + 2); this.k[i] = b > a ? (this.hx[b] * this.hz[a] - this.hz[b] * this.hx[a]) / (b - a) * -1 : 0; }
  }
  save() { return { x: this.x, z: this.z, c: this.c, w: this.w, e: this.e }; }
  static load(o) { const P = Object.create(Path.prototype); P.points(o.x.slice(), o.z.slice(), o.c.slice(), o.w.slice(), o.e.slice()); return P; } // the very same points, not laid out anew
  /** nearest point from index i on (looks a little back too); lat = how far left of the line (x, z) is */
  find(x, z, i = -1, out = {}) { let a = 0, b = this.n - 1; if (i >= 0) { a = max(0, i - 6); b = min(this.n - 1, i + 14); } let best = 1e18, k = a; for (let j = a; j <= b; j++) { const d = (this.x[j] - x) ** 2 + (this.z[j] - z) ** 2; if (d < best) { best = d; k = j; } } out.i = k; out.d = sqrt(best); out.lat = (x - this.x[k]) * this.hz[k] - (z - this.z[k]) * this.hx[k]; return out; }
}

/**
 * From a route to a line.  lane: how far left of the middle he keeps (metres; Britain drives on the left), cut: how generously he takes corners (metres before
 * and after the corner; small = keeps his lane round it, large = swings wide and clips it), on: metres to go on past the end along the same road.
 */
export function lineOf(net, route, { lane = 2.1, cut = 9, on = 0, tail = null } = {}) {
  const legs = []; for (const r of route) { if (abs(r.s1 - r.s0) < .5 && route.length > 1 && legs.length) continue; legs.push({ ...r }); }
  if (on && legs.length) { const l = legs[legs.length - 1], e = net.edges[l.e]; l.s1 = l.dir > 0 ? min(e.len, l.s1 + on) : max(0, l.s1 - on); }
  const parts = legs.map(l => {
    const e = net.edges[l.e], off = e.narrow ? 0 : clamp(lane, -(e.w - 1.1), e.w - 1.1), P = [], put = s => { const o = net.at(e, s), hx = o.hx * l.dir, hz = o.hz * l.dir; P.push({ x: o.x + hz * off, z: o.z - hx * off, hx, hz, c: off, w: e.w, e: e.i }); };
    const a = l.s0, b = l.s1, d = abs(b - a), n = max(1, Math.ceil(d / 3)); for (let i = 0; i <= n; i++) put(a + (b - a) * i / n); for (let i = 1; i < e.cum.length - 1; i++) { const s = e.cum[i]; if ((s - a) * (s - b) < 0) { /* a kink inside one way */ } } return P;
  });
  const raw = []; for (let i = 0; i < parts.length; i++) {
    let P = parts[i]; if (i) { // round the corner: from `cut` metres before it to `cut` metres after it, pulled towards where the two lines would meet
      const A = raw, B = P, end = A[A.length - 1], beg = B[0], cos = end.hx * beg.hx + end.hz * beg.hz, wA = end.w, wB = beg.w, c = min(cut, wA < 3 || wB < 3 ? max(cut, 7) : cut) * (cos > .9 ? .5 : 1);
      let da = 0, last = end; while (A.length > 1) { const p = A[A.length - 2], d = hyp(last.x - p.x, last.z - p.z); if (da + d > c) break; da += d; last = p; A.pop(); } let db = 0; B.reverse(); let first = B[B.length - 1]; while (B.length > 1) { const p = B[B.length - 2], d = hyp(first.x - p.x, first.z - p.z); if (db + d > c) break; db += d; first = p; B.pop(); } B.reverse();
      const p = A[A.length - 1], q = B[0], D = p.hx * q.hz - p.hz * q.hx; let mx = (p.x + q.x) / 2, mz = (p.z + q.z) / 2; if (abs(D) > .12) { const t = ((q.x - p.x) * q.hz - (q.z - p.z) * q.hx) / D; if (t > 0 && t < 60) { mx = p.x + p.hx * t; mz = p.z + p.hz * t; } }
      if (cos > -.5) for (let k = 1; k < 10; k++) { const t = k / 10, u = 1 - t, W = max(p.w, q.w) + 2.2; A.push({ x: u * u * p.x + 2 * u * t * mx + t * t * q.x, z: u * u * p.z + 2 * u * t * mz + t * t * q.z, hx: 0, hz: 0, c: p.c + (q.c - p.c) * t, w: W, e: t < .5 ? p.e : q.e }); } // a wide open crossing
      P = B;
    } raw.push(...P);
  }
  if (tail) for (const p of tail) raw.push({ x: p[0], z: p[1], c: 0, w: p[2] ?? 2.2, e: -1 });
  return new Path(raw);
}
