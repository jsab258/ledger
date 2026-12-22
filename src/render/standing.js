// Builds: 1.1.1 6.11.1 6.11.3 (B4f Finish 3: "he cannot walk through anything drawn as solid that stands 0.35 m or
// taller"). Everything the map town draws standing on its ground, read from the drawing itself once, when the town is
// built, and handed to the walk (qr/world.js markDrawnThing) as the small squares it stands on: the crates, bins,
// boxes, boards, parked cars, outhouses, kiosks and walls' ends no list of the map names. A thing drawn there later is
// solid the same day, with nothing to keep in step. What the walk already stops at (the map's buildings) is left to it.
// Presentation's own reading of its meshes: no clock, no chance; the walk asks src/qr/world.js, never this file.
import { THREE } from './core.js';
import { drawnGroundAt, clearDrawnThings, markDrawnThing, isDrawnThing, THING_M } from '../qr/world.js';
import { blocked } from '../game/mapwalk.js';
import LABS from '../../data/labs.json' with { type: 'json' };
import MAP from '../../data/map.json' with { type: 'json' };
import { num } from '../game/data.js';

const K = (k) => num('kit.' + k);
const R = LABS.settings.standing; // { from_m, to_m, whole_to_m, by_a_building_m }, each number with its src there
// drawn, but nothing a man walks into: the ground, the water, light and weather, a vault place's fence (the designed way
// over, 1.1.8), and what stands on a building's own face inside the walk's own margin
const KERB_M = 0.2; // a kerb's step and a little
const QUAY_Y = MAP.quay_edges[0].pts[0][1]; // the quay's edge, where the ground ends at the water
const NOT = /shadow|sky|light|glow|rain|beam|^yard fence|^the harbour|^the land|^made ground/i;
// a thing with a roof over it is solid to its roof; anything else only as high as a man (he walks under a sign)
const WHOLE = /^outhouse|^kiosk|^street things/i;

export function markStanding(root) {
  clearDrawnThings();
  root.updateMatrixWorld(true);
  const inv = new THREE.Matrix4().copy(root.matrixWorld).invert(),
    m = new THREE.Matrix4(),
    v = [new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()],
    level = new Map();
  let top = 0,
    marked = 0;
  // the drawn ground under a square, asked once
  const groundOf = (i, j) => {
    const k = i * 100003 + j;
    let g = level.get(k);
    if (g === undefined) level.set(k, (g = drawnGroundAt((i + 0.5) * THING_M, (j + 0.5) * THING_M, Infinity)));
    return g;
  };
  // a short upright of the face, from height z0 to z1 over (x, y) of the map
  const upright = (x, y, z0, z1) => {
    const g = groundOf(Math.floor(x / THING_M), Math.floor(y / THING_M));
    if (g === null || z0 > g + top) return;
    // the quay's own face ends level with the ground a man walks on, and the ferry landing's way ashore goes over it
    if (y < QUAY_Y + THING_M && z1 < KERB_M) return;
    if (z1 < g + R.from_m) {
      // low over the middle of its square: over a kerb's edge the ground is asked for at the very place
      if (z1 < g + R.from_m - KERB_M) return;
      const h = drawnGroundAt(x, y, z1);
      if (h === null || z1 < h + R.from_m) return;
    }
    if (isDrawnThing(x, y) || blocked(x, y, R.by_a_building_m, true)) return;
    if (markDrawnThing(x, y)) marked++;
  };
  // a face not worth walking: off the ground a man can reach, wholly over his head, or on a building he is stopped by
  const B = LABS.drive_yard.bounds, z0 = K('zone.y0_m');
  const passes = () => {
    const [p, q, r] = v, x0 = Math.min(p.x, q.x, r.x), x1 = Math.max(p.x, q.x, r.x), y0 = -Math.max(p.z, q.z, r.z), y1 = -Math.min(p.z, q.z, r.z);
    if (x1 < B.x0 || x0 > B.x1 || y1 < z0 || y0 > B.y1) return true;
    const cx = (p.x + q.x + r.x) / 3, cy = -(p.z + q.z + r.z) / 3, low = Math.min(p.y, q.y, r.y);
    let g = groundOf(Math.floor(cx / THING_M), Math.floor(cy / THING_M));
    for (const o of v) {
      const h = groundOf(Math.floor(o.x / THING_M), Math.floor(-o.z / THING_M));
      if (h !== null && (g === null || h > g)) g = h;
    }
    if (g === null || low > g + top) return true;
    return blocked(cx, cy, R.by_a_building_m, true) && v.every((o) => blocked(o.x, -o.z, R.by_a_building_m, true));
  };
  // one face: walked along its longest side, and across from there to the other two
  const face = () => {
    if (passes()) return;
    let a = 0;
    const d = [v[0].distanceTo(v[1]), v[1].distanceTo(v[2]), v[2].distanceTo(v[0])];
    if (d[1] > d[0] && d[1] >= d[2]) a = 1;
    else if (d[2] > d[0]) a = 2;
    const p = v[a], q = v[(a + 1) % 3], r = v[(a + 2) % 3], n = Math.max(1, Math.ceil(d[a] / (THING_M * 0.7)));
    const l2 = p.distanceToSquared(q) || 1, f = ((r.x - p.x) * (q.x - p.x) + (r.y - p.y) * (q.y - p.y) + (r.z - p.z) * (q.z - p.z)) / l2;
    for (let i = 0; i <= n; i++) {
      const t = i / n, ax = p.x + (q.x - p.x) * t, ay = p.y + (q.y - p.y) * t, az = p.z + (q.z - p.z) * t;
      // the point across, on the side from p to r (before r's foot) or from r to q (after it)
      const s = t <= f ? (f > 0 ? t / f : 1) : f < 1 ? (1 - t) / (1 - f) : 1, e = t <= f ? p : q;
      const bx = e.x + (r.x - e.x) * s, by = e.y + (r.y - e.y) * s, bz = e.z + (r.z - e.z) * s;
      const w = Math.max(1, Math.ceil(Math.hypot(bx - ax, bz - az) / (THING_M * 0.7)));
      for (let k = 0; k < w; k++) {
        const u0 = k / w, u1 = (k + 1) / w, y0 = ay + (by - ay) * u0, y1 = ay + (by - ay) * u1, um = (u0 + u1) / 2;
        upright(ax + (bx - ax) * um, -(az + (bz - az) * um), Math.min(y0, y1), Math.max(y0, y1));
      }
    }
  };
  root.traverse((o) => {
    if (!o.isMesh || o.isSkinnedMesh || o.isInstancedMesh || !o.geometry || !o.material || NOT.test(o.name || '')) return;
    const mats = Array.isArray(o.material) ? o.material : [o.material], ud = mats[0].userData || {};
    if (ud.ground || ud.kind === 'water' || mats.every((q) => q.transparent && q.opacity < 0.2)) return;
    const at = o.geometry.attributes.position;
    if (!at) return;
    top = WHOLE.test(o.name || '') ? R.whole_to_m : R.to_m;
    const idx = o.geometry.index ? o.geometry.index.array : null, n = idx ? idx.length : at.count;
    m.multiplyMatrices(inv, o.matrixWorld);
    for (let i = 0; i + 2 < n; i += 3) {
      for (let k = 0; k < 3; k++) v[k].fromBufferAttribute(at, idx ? idx[i + k] : i + k).applyMatrix4(m);
      face();
    }
  });
  return marked;
}
