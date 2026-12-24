// A way on foot round walls, posts and cars: A* on a small grid that only tests the squares it looks at, then pulled tight.
// free(x, z) says whether he can stand there, clear(ax, az, bx, bz) whether he can walk straight. Nothing of the game and no drawing in here.
const { abs, max, min, sqrt, round, SQRT2 } = Math;
const KEY = (i, j) => (i + 2048) * 4096 + j + 2048, WAYS = [[1, 0, 1], [-1, 0, 1], [0, 1, 1], [0, -1, 1], [1, 1, SQRT2], [1, -1, SQRT2], [-1, 1, SQRT2], [-1, -1, SQRT2]];

/** straight from a to b in steps of a hand's breadth */
export function clearLine(free, ax, az, bx, bz, step = .12) { const dx = bx - ax, dz = bz - az, l = sqrt(dx * dx + dz * dz), n = max(1, Math.ceil(l / step)); for (let i = 1; i <= n; i++) if (!free(ax + dx * i / n, az + dz * i / n)) return false; return true; }

/** [[x, z], ...] from a (not included) to b (included), or null if there is none. near: how close to b is good enough; most: squares looked at before he gives up */
export function findPath(free, ax, az, bx, bz, { cell = .25, near = .3, most = 1400 } = {}) {
  if (clearLine(free, ax, az, bx, bz)) return [[bx, bz]]; const open = [], seen = new Map(), h = (i, j) => { const u = abs(ax + i * cell - bx) / cell, v = abs(az + j * cell - bz) / cell; return max(u, v) + (SQRT2 - 1) * min(u, v); };
  const push = n => { let i = open.length; open.push(n); while (i > 0) { const p = (i - 1) >> 1; if (open[p].f <= n.f) break; open[i] = open[p]; i = p; } open[i] = n; }, pop = () => { const top = open[0], n = open.pop(); if (open.length) { let i = 0; for (;;) { let c = 2 * i + 1; if (c >= open.length) break; if (c + 1 < open.length && open[c + 1].f < open[c].f) c++; if (open[c].f >= n.f) break; open[i] = open[c]; i = c; } open[i] = n; } return top; };
  const first = { i: 0, j: 0, g: 0, f: h(0, 0), from: null, done: false }; seen.set(KEY(0, 0), first); push(first); let end = null, looked = 0;
  while (open.length && looked < most) {
    const n = pop(); if (n.done) continue; n.done = true; looked++; const x = ax + n.i * cell, z = az + n.j * cell, dx = bx - x, dz = bz - z, d = dx * dx + dz * dz; if (d < near * near || d < 1 && clearLine(free, x, z, bx, bz)) { end = n; break; }
    for (const [di, dj, c] of WAYS) { const i = n.i + di, j = n.j + dj, k = KEY(i, j); let m = seen.get(k); if (m === undefined) { m = free(ax + i * cell, az + j * cell) ? { i, j, g: 1e9, f: 0, from: null, done: false } : null; seen.set(k, m); } if (!m || m.done) continue; if (di && dj && (seen.get(KEY(n.i + di, n.j)) === null || seen.get(KEY(n.i, n.j + dj)) === null)) continue; const g = n.g + c; if (g < m.g) { m.g = g; m.f = g + h(i, j); m.from = n; push(m); } }
  }
  if (!end) return null; const P = []; for (let n = end; n && n.from; n = n.from) P.push([ax + n.i * cell, az + n.j * cell]); P.reverse(); { const l = P.at(-1), dx = l ? bx - l[0] : 0, dz = l ? bz - l[1] : 0; if (!l || clearLine(free, l[0], l[1], bx, bz)) P.push([bx, bz]); else if (dx * dx + dz * dz > near * near) return null; }
  const out = []; let x = ax, z = az, k = 0; while (k < P.length) { let j = P.length - 1; while (j > k && !clearLine(free, x, z, P[j][0], P[j][1])) j--; out.push(P[j]); [x, z] = P[j]; k = j + 1; } return out;
}
