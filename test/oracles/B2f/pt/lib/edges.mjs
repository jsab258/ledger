// The edges a player runs into, derived from the map data (data/map.json) and the drawn ground (the probe's scan), never
// hand-placed: so a later lab (another yard, another street) gets its own list from the same rules.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

export function loadData(src) {
  const MAP = JSON.parse(readFileSync(join(src, 'data', 'map.json'), 'utf8'));
  const LABS = JSON.parse(readFileSync(join(src, 'data', 'labs.json'), 'utf8'));
  return { MAP, LABS };
}
const bbOf = (pts) => [Math.min(...pts.map((p) => p[0])), Math.min(...pts.map((p) => p[1])), Math.max(...pts.map((p) => p[0])), Math.max(...pts.map((p) => p[1]))];
// The solids a body or the camera must never stand in: built plots (to their roof), and the posts, bollards and boxes.
export function solids(MAP) {
  const polys = MAP.plots.filter((p) => p.building && p.outline && p.outline.length >= 3).map((p) => ({ name: `the building ${p.name || p.id}`, pts: p.outline, bb: bbOf(p.outline), top: 3 * (p.storeys || 2) + 1.5 }));
  const circles = [];
  for (const l of MAP.lamp_columns || []) circles.push({ name: 'a lamp post', x: l.x, y: l.y, r: 0.12, top: l.height_m || 5 });
  for (const b of MAP.bollards || []) circles.push({ name: 'a bollard', x: b.x, y: b.y, r: 0.15, top: 0.8 });
  for (const b of MAP.phone_boxes || []) circles.push({ name: 'a phone box', x: b.x, y: b.y, r: 0.45, top: 2.5 });
  for (const b of MAP.street_furniture || []) circles.push({ name: 'a ' + String(b.kind || 'street thing').replace(/_/g, ' '), x: b.x, y: b.y, r: 0.25, top: 1.6 });
  return { polys, circles };
}
const nearestOnSeg = (px, py, a, b) => {
  const dx = b[0] - a[0], dy = b[1] - a[1], l2 = dx * dx + dy * dy || 1;
  const f = Math.max(0, Math.min(1, ((px - a[0]) * dx + (py - a[1]) * dy) / l2));
  return { x: a[0] + dx * f, y: a[1] + dy * f, nx: -dy / Math.sqrt(l2), ny: dx / Math.sqrt(l2) };
};
const nearestOnLine = (px, py, pts, closed) => {
  let best = null;
  for (let i = 0; i < pts.length - (closed ? 0 : 1); i++) {
    const q = nearestOnSeg(px, py, pts[i], pts[(i + 1) % pts.length]);
    const d = Math.hypot(q.x - px, q.y - py);
    if (!best || d < best.d) best = Object.assign(q, { d });
  }
  return best;
};
// Distinct targets: keep the nearest of each kind, at least `apart` metres from one already kept.
function pickNearest(list, from, n, apart = 25) {
  const out = [];
  for (const t of list.map((t) => Object.assign(t, { d: Math.hypot(t.x - from.x, t.y - from.y) })).sort((a, b) => a.d - b.d)) {
    if (out.length >= n) break;
    if (out.some((o) => Math.hypot(o.x - t.x, o.y - t.y) < apart)) continue;
    out.push(t);
  }
  return out;
}
// The Driving yard's edges: its own sides, the drawn slopes and rises (from the probe's scan), kerbs, buildings,
// the water's edge and the things standing about, the nearest of each to the yard's start.
export function driveTargets(MAP, yardDef, scan, { per = 2, reach = 220 } = {}) {
  const st = { x: yardDef.start.x, y: yardDef.start.y }, Y = yardDef.yard;
  const T = [];
  // the yard's own sides (its hardstanding ends there and the land begins)
  for (const [x, y, nx, ny, side] of [[(Y.x0 + Y.x1) / 2, Y.y1, 0, 1, 'north'], [(Y.x0 + Y.x1) / 2, Y.y0, 0, -1, 'south'], [Y.x0, (Y.y0 + Y.y1) / 2, -1, 0, 'west'], [Y.x1, (Y.y0 + Y.y1) / 2, 1, 0, 'east']])
    T.push({ kind: 'yard edge', name: `the yard's ${side} edge`, x, y, nx, ny, through: 12 });
  // slopes and rises of the drawn ground: steeper than 3 in 100, or standing 0.3 m off the yard's level
  const slopes = [], rises = [];
  for (const [x, y, z, sx, sy, mesh] of scan) {
    if (Math.hypot(x - st.x, y - st.y) > reach) continue;
    const g = Math.hypot(sx, sy);
    if (g > 0.03) slopes.push({ kind: 'slope', name: `a slope of ${(g * 100).toFixed(0)} in 100 (${mesh})`, x, y, nx: sx / g, ny: sy / g, through: 10, grade: g, z });
    if (z > (Y.level || 0) + 0.3) rises.push({ kind: 'rise', name: `ground ${z.toFixed(2)} m above the yard (${mesh})`, x, y, nx: 0, ny: 0, through: 8, z });
  }
  T.push(...pickNearest(slopes, st, per + 1, 30), ...pickNearest(rises, st, per, 30));
  // kerbs: the pavement edge of each drivable road with a kerb, nearest point
  const kerbs = [];
  for (const r of MAP.roads) {
    if (!r.drivable || !r.kerb_upstand_m) continue;
    const c = nearestOnLine(st.x, st.y, r.pts, false); if (!c) continue;
    const half = r.carriageway_m / 2, side = (st.x - c.x) * c.nx + (st.y - c.y) * c.ny >= 0 ? 1 : -1;
    kerbs.push({ kind: 'kerb', name: `the kerb of ${r.name || r.id}`, x: c.x + c.nx * side * half, y: c.y + c.ny * side * half, nx: -c.nx * side, ny: -c.ny * side, through: 4 });
  }
  T.push(...pickNearest(kerbs, st, per, 20));
  // buildings: the nearest point of each built plot's outline
  const walls = [];
  for (const p of MAP.plots) {
    if (!p.building || !p.outline) continue;
    const c = nearestOnLine(st.x, st.y, p.outline, true);
    walls.push({ kind: 'building', name: `the wall of ${p.name || p.id}`, x: c.x, y: c.y, nx: 0, ny: 0, through: 0 });
  }
  T.push(...pickNearest(walls, st, per, 30));
  // the water's edge: the nearest point of each quay edge
  const water = [];
  for (const q of MAP.quay_edges || []) { const c = nearestOnLine(st.x, st.y, q.pts, false); water.push({ kind: 'water edge', name: q.name || q.id, x: c.x, y: c.y, nx: 0, ny: 0, through: 0 }); }
  T.push(...pickNearest(water, st, 1, 30));
  // things standing about: lamp posts, bollards, phone boxes, street furniture
  const things = [];
  for (const [list, what] of [[MAP.lamp_columns, 'a lamp post'], [MAP.bollards, 'a bollard'], [MAP.phone_boxes, 'a phone box'], [MAP.street_furniture, 'street furniture']]) for (const t of list || []) things.push({ kind: 'thing', name: `${what} (${t.id})`, x: t.x, y: t.y, nx: 0, ny: 0, through: 0 });
  T.push(...pickNearest(things, st, per, 25));
  return T.filter((t) => Math.hypot(t.x - st.x, t.y - st.y) < reach);
}
// The walking drills' edges: built walls and their corners, doors, kerbs and slopes near a drill's start.
export function walkTargets(MAP, start, scan, { per = 2, reach = 60 } = {}) {
  const st = { x: start.x, y: start.y }, T = [];
  const walls = [], corners = [];
  for (const p of MAP.plots) {
    if (!p.building || !p.outline) continue;
    const c = nearestOnLine(st.x, st.y, p.outline, true);
    walls.push({ kind: 'wall', name: `the wall of ${p.name || p.id}`, x: c.x, y: c.y });
    for (const q of p.outline) corners.push({ kind: 'corner', name: `a corner of ${p.name || p.id}`, x: q[0], y: q[1] });
  }
  T.push(...pickNearest(walls, st, per, 8), ...pickNearest(corners, st, per, 8));
  T.push(...pickNearest((MAP.doors || []).map((d) => ({ kind: 'door', name: `the door ${d.id}`, x: d.x, y: d.y, id: d.id })), st, per, 6));
  const kerbs = [];
  for (const r of MAP.roads) { if (!r.kerb_upstand_m) continue; const c = nearestOnLine(st.x, st.y, r.pts, false); if (!c) continue; const half = r.carriageway_m / 2, side = (st.x - c.x) * c.nx + (st.y - c.y) * c.ny >= 0 ? 1 : -1; kerbs.push({ kind: 'kerb', name: `the kerb of ${r.name || r.id}`, x: c.x + c.nx * side * (half - 1.5), y: c.y + c.ny * side * (half - 1.5) }); }
  T.push(...pickNearest(kerbs, st, 1, 6));
  const slopes = [];
  for (const [x, y, z, sx, sy, mesh] of scan) { const g = Math.hypot(sx, sy); if (g > 0.04 && Math.hypot(x - st.x, y - st.y) < reach) slopes.push({ kind: 'slope', name: `a slope of ${(g * 100).toFixed(0)} in 100 (${mesh})`, x, y }); }
  T.push(...pickNearest(slopes, st, per, 10));
  return T.filter((t) => Math.hypot(t.x - st.x, t.y - st.y) < reach);
}

// A way round the buildings and the water: a grid of points every `cell` metres, joined where the straight line
// between them crosses no built plot or water (grown by `clear` metres), searched shortest first. Returns the points
// to drive through (the start left out), or null when no way is found inside the box.
const segHits = (ax, ay, bx, by, poly) => {
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [cx, cy] = poly[j], [dx, dy] = poly[i];
    const d = (bx - ax) * (dy - cy) - (by - ay) * (dx - cx); if (Math.abs(d) < 1e-9) continue;
    const t = ((cx - ax) * (dy - cy) - (cy - ay) * (dx - cx)) / d, u = ((cx - ax) * (by - ay) - (cy - ay) * (bx - ax)) / d;
    if (t >= 0 && t <= 1 && u >= 0 && u <= 1) return true;
  }
  return false;
};
const inPolyXY = (x, y, poly) => { let c = false; for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) { const [xi, yi] = poly[i], [xj, yj] = poly[j]; if ((yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) c = !c; } return c; };
export function blockers(MAP, clear = 2.5) {
  const grow = (pts) => { const cx = pts.reduce((a, p) => a + p[0], 0) / pts.length, cy = pts.reduce((a, p) => a + p[1], 0) / pts.length; return pts.map(([x, y]) => { const dx = x - cx, dy = y - cy, l = Math.hypot(dx, dy) || 1; return [x + (dx / l) * clear, y + (dy / l) * clear]; }); };
  const out = MAP.plots.filter((p) => p.building && p.outline).map((p) => grow(p.outline));
  for (const w of MAP.water || []) out.push(w.poly);
  return out.map((pts) => ({ pts, bb: [Math.min(...pts.map((p) => p[0])), Math.min(...pts.map((p) => p[1])), Math.max(...pts.map((p) => p[0])), Math.max(...pts.map((p) => p[1]))] }));
}
export function clearLine(B, a, b) {
  for (const p of B) {
    if (Math.max(a.x, b.x) < p.bb[0] || Math.min(a.x, b.x) > p.bb[2] || Math.max(a.y, b.y) < p.bb[1] || Math.min(a.y, b.y) > p.bb[3]) continue;
    if (segHits(a.x, a.y, b.x, b.y, p.pts) || inPolyXY(b.x, b.y, p.pts)) return false;
  }
  return true;
}
export function route(B, from, to, { cell = 8, margin = 60 } = {}) {
  if (clearLine(B, from, to)) return [to];
  const x0 = Math.min(from.x, to.x) - margin, y0 = Math.min(from.y, to.y) - margin, x1 = Math.max(from.x, to.x) + margin, y1 = Math.max(from.y, to.y) + margin;
  const nx = Math.ceil((x1 - x0) / cell) + 1, ny = Math.ceil((y1 - y0) / cell) + 1;
  const P = (i) => ({ x: x0 + (i % nx) * cell, y: y0 + Math.floor(i / nx) * cell });
  const free = (q) => !B.some((p) => q.x >= p.bb[0] && q.x <= p.bb[2] && q.y >= p.bb[1] && q.y <= p.bb[3] && inPolyXY(q.x, q.y, p.pts));
  const N = nx * ny, dist = new Float64Array(N).fill(Infinity), prev = new Int32Array(N).fill(-1), done = new Uint8Array(N);
  const okNode = new Uint8Array(N); for (let i = 0; i < N; i++) okNode[i] = free(P(i)) ? 1 : 0;
  const open = [];
  for (let i = 0; i < N; i++) if (okNode[i] && Math.hypot(P(i).x - from.x, P(i).y - from.y) < cell * 1.6 && clearLine(B, from, P(i))) { dist[i] = Math.hypot(P(i).x - from.x, P(i).y - from.y); open.push(i); }
  while (open.length) {
    open.sort((a, b) => dist[a] + Math.hypot(P(a).x - to.x, P(a).y - to.y) - (dist[b] + Math.hypot(P(b).x - to.x, P(b).y - to.y)));
    const i = open.shift(); if (done[i]) continue; done[i] = 1;
    const p = P(i);
    if (Math.hypot(p.x - to.x, p.y - to.y) < cell * 2 && clearLine(B, p, to)) {
      const path = [to]; for (let k = i; k >= 0; k = prev[k]) path.unshift(P(k));
      // drop points the cab can skip (a straight line already clear)
      const out = []; let at = from;
      for (let k = 0; k < path.length; k++) { const nxt = path[k + 1]; if (nxt && clearLine(B, at, nxt)) continue; out.push(path[k]); at = path[k]; }
      return out;
    }
    const ix = i % nx, iy = Math.floor(i / nx);
    for (let dx = -1; dx <= 1; dx++) for (let dy = -1; dy <= 1; dy++) {
      if (!dx && !dy) continue; const jx = ix + dx, jy = iy + dy; if (jx < 0 || jy < 0 || jx >= nx || jy >= ny) continue;
      const j = jy * nx + jx; if (!okNode[j] || done[j]) continue;
      const q = P(j), d = dist[i] + Math.hypot(q.x - p.x, q.y - p.y);
      if (d < dist[j] && clearLine(B, p, q)) { dist[j] = d; prev[j] = i; open.push(j); }
    }
  }
  return null;
}

// The surface under a foot, as the walking lab reads it (src/labs.js surfaceAt, without the wet rule): the nearest
// road's carriageway is tarmac (setts on a foot-only way); beside it, its side's kind (a pavement is flagstone, a quay
// setts). And the nearest point within reach whose surface is the one asked for.
export function surfaceAt(MAP, x, y, strict = false) {
  let best = null;
  for (const r of MAP.roads) {
    for (let s = 0; s < r.pts.length - 1; s++) {
      const q = nearestOnSeg(x, y, r.pts[s], r.pts[s + 1]), d = Math.hypot(q.x - x, q.y - y);
      if (!best || d < best.d) best = { d, r, a: r.pts[s], b: r.pts[s + 1] };
    }
  }
  if (!best) return 'surf_setts';
  const r = best.r, half = r.carriageway_m / 2;
  if (best.d <= half) return r.foot_only ? 'surf_setts' : 'surf_tarmac';
  const cross = (best.b[0] - best.a[0]) * (y - best.a[1]) - (best.b[1] - best.a[1]) * (x - best.a[0]);
  const side = cross >= 0 ? r.left : r.right, w = side && side.width_m ? side.width_m : 0;
  if (best.d <= half + w) return side && side.kind === 'quay' ? 'surf_setts' : side && side.kind === 'pavement' ? 'surf_flagstone' : 'surf_setts';
  return strict ? null : 'surf_setts';
}
export function nearestSurface(MAP, x, y, surface, reach = 30) {
  let best = null;
  for (let dx = -reach; dx <= reach; dx += 1) for (let dy = -reach; dy <= reach; dy += 1) {
    const d = Math.hypot(dx, dy); if (d > reach || (best && d >= best.d)) continue;
    if (surfaceAt(MAP, x + dx, y + dy, true) === surface) best = { x: x + dx, y: y + dy, d };
  }
  return best;
}
