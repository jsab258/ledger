// Level: "Sector 7 pump station". Rooms, structure, props, lights, colliders.
// Units are metres, Y is up. The player starts in the airlock looking toward -Z.
import { v3, makeRng } from './math.js';

const T = 0.3; // wall thickness

export function buildLevel() {
  const rng = makeRng(77);
  const buckets = new Map(); // matName -> MeshBuilder-like {v:[], i:[], n:0}
  const colliders = []; // {min:[x,y,z], max:[x,y,z], tag?}
  const lights = [];
  const shafts = [];
  const decals = [];

  // --- lightweight bucket helpers (same vertex layout as geometry.js) ---
  const bucket = (name) => {
    if (!buckets.has(name)) buckets.set(name, { v: [], i: [], n: 0 });
    return buckets.get(name);
  };
  const vert = (b, p, n, t, tw, u, v, ao = 1) => {
    b.v.push(p[0], p[1], p[2], n[0], n[1], n[2], t[0], t[1], t[2], tw, u, v, ao);
    return b.n++;
  };
  const quad = (b, a, c2, c, d, opts = {}) => {
    const s = opts.uvScale ?? 1;
    const off = opts.uv ?? [0, 0];
    let n = opts.normal ?? v3.norm(v3.cross(v3.sub(c2, a), v3.sub(d, a)));
    let t = v3.norm(v3.sub(c2, a));
    const bt = v3.cross(n, t);
    const tw = v3.dot(bt, v3.sub(d, a)) >= 0 ? 1 : -1;
    const uLen = v3.dist(a, c2) * s, vLen = v3.dist(a, d) * s;
    const ao = opts.ao ?? 1;
    const A = Array.isArray(ao) ? ao : [ao, ao, ao, ao];
    const base = b.n;
    vert(b, a, n, t, tw, off[0], off[1], A[0]);
    vert(b, c2, n, t, tw, off[0] + uLen, off[1], A[1]);
    vert(b, c, n, t, tw, off[0] + uLen, off[1] + vLen, A[2]);
    vert(b, d, n, t, tw, off[0], off[1] + vLen, A[3]);
    b.i.push(base, base + 1, base + 2, base, base + 2, base + 3);
  };
  // minimal mesh builder clone with the geometry API we need
  const makeMB = (b) => ({
    quad: (a, c2, c, d, o) => quad(b, a, c2, c, d, o),
    box(min, max, o = {}) {
      const [x0, y0, z0] = min, [x1, y1, z1] = max;
      const s = o.uvScale ?? 1, skip = o.skip || [];
      const aoTop = o.aoTop ?? 1, aoBot = o.aoBottom ?? (o.ao ?? 1);
      const off = o.uv ?? [0, 0];
      const seedOff = o.uvSeed ?? 0;
      const uv = [off[0] + seedOff * 0.37, off[1] + seedOff * 0.61];
      const q = (name, a, bb, c, d, ao) => {
        if (skip.includes(name)) return;
        quad(b, a, bb, c, d, { uvScale: s, ao, uv });
      };
      q('px', [x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [aoBot, aoBot, aoTop, aoTop]);
      q('nx', [x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0], [aoBot, aoBot, aoTop, aoTop]);
      q('pz', [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1], [aoBot, aoBot, aoTop, aoTop]);
      q('nz', [x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0], [aoBot, aoBot, aoTop, aoTop]);
      q('py', [x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0], aoTop);
      q('ny', [x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1], aoBot);
      return this;
    },
    cylinder(cx, cz, y0, y1, rB, rT, segs = 18, o = {}) {
      const s = o.uvScale ?? 1;
      const capTop = o.capTop ?? true, capBottom = o.capBottom ?? false;
      const aoBot = o.aoBottom ?? 1, aoTop = o.aoTop ?? 1;
      const slant = Math.atan2(rB - rT, y1 - y0);
      const base = b.n;
      const ringV = (y1 - y0) * s;
      const seed = o.uvSeed ?? 0;
      for (let i = 0; i <= segs; i++) {
        const ang = (i / segs) * Math.PI * 2;
        const c = Math.cos(ang), sn = Math.sin(ang);
        const n = v3.norm([c * Math.cos(slant), Math.sin(slant), sn * Math.cos(slant)]);
        const t = [-sn, 0, c];
        const u = (i / segs) * Math.PI * 2 * ((rB + rT) * 0.5) * s;
        vert(b, [cx + c * rB, y0, cz + sn * rB], n, t, 1, u + seed, 0.02 + seed, aoBot);
        vert(b, [cx + c * rT, y1, cz + sn * rT], n, t, 1, u + seed, ringV + 0.02 + seed, aoTop);
      }
      for (let i = 0; i < segs; i++) {
        const k = base + i * 2;
        b.i.push(k, k + 1, k + 3, k, k + 3, k + 2);
      }
      if (capTop && rT > 0) {
        const cb = b.n;
        vert(b, [cx, y1, cz], [0, 1, 0], [1, 0, 0], 1, cx * s, cz * s, aoTop);
        for (let i = 0; i <= segs; i++) {
          const ang = (i / segs) * Math.PI * 2;
          const px = cx + Math.cos(ang) * rT, pz = cz + Math.sin(ang) * rT;
          vert(b, [px, y1, pz], [0, 1, 0], [1, 0, 0], 1, px * s, pz * s, aoTop);
        }
        for (let i = 0; i < segs; i++) b.i.push(cb, cb + i + 2, cb + i + 1);
      }
      if (capBottom && rB > 0) {
        const cb = b.n;
        vert(b, [cx, y0, cz], [0, -1, 0], [1, 0, 0], 1, cx * s, cz * s, aoBot);
        for (let i = 0; i <= segs; i++) {
          const ang = (i / segs) * Math.PI * 2;
          const px = cx + Math.cos(ang) * rB, pz = cz + Math.sin(ang) * rB;
          vert(b, [px, y0, pz], [0, -1, 0], [1, 0, 0], 1, px * s, pz * s, aoBot);
        }
        for (let i = 0; i < segs; i++) b.i.push(cb, cb + i + 1, cb + i + 2);
      }
      return this;
    },
    sphere(cx, cy, cz, rx, ry, rz, segs = 14, rings = 8, o = {}) {
      const s = o.uvScale ?? 1, ao = o.ao ?? 1;
      const base = b.n;
      for (let r = 0; r <= rings; r++) {
        const phi = (r / rings) * Math.PI;
        const sp = Math.sin(phi), cp = Math.cos(phi);
        for (let i = 0; i <= segs; i++) {
          const th = (i / segs) * Math.PI * 2;
          const c = Math.cos(th), sn = Math.sin(th);
          const nx = sp * c, ny = cp, nz = sp * sn;
          const n = v3.norm([nx / rx, ny / ry, nz / rz]);
          vert(b, [cx + nx * rx, cy + ny * ry, cz + nz * rz], n, [-sn, 0, c], 1,
            (i / segs) * Math.PI * 2 * rx * s, (r / rings) * Math.PI * ry * s, ao);
        }
      }
      const row = segs + 1;
      for (let r = 0; r < rings; r++) for (let i = 0; i < segs; i++) {
        const a = base + r * row + i, bb = a + 1, c = a + row, d = c + 1;
        b.i.push(a, bb, c, bb, d, c);
      }
      return this;
    },
  });

  // --- material definitions (tile = metres per texture repeat) ---
  const MATS = {
    concrete_wall: { tile: 3.0 },
    concrete_floor: { tile: 4.0 },
    metal_panel: { tile: 2.0 },
    metal_panel_dark: { tile: 2.0 },
    metal_red: { tile: 2.0 },
    metal_plate: { tile: 1.6 },
    hazard: { tile: 0.6 },
    pipe: { tile: 1.0 },
    rust: { tile: 1.2 },
    grunge: { tile: 1.0 },
    sign_pump: { tile: 0.8 },
    sign_danger: { tile: 0.8 },
    sign_airlock: { tile: 0.8 },
    sign_extract: { tile: 0.8 },
    sign_control: { tile: 0.8 },
  };
  const uvS = (m) => 1 / (MATS[m]?.tile ?? 1);

  const addBox = (mat, min, max, opts = {}) => {
    const mb = makeMB(bucket(mat));
    mb.box(min, max, { uvScale: uvS(mat), ...opts });
    if (opts.collider) colliders.push({ min: [...min], max: [...max], tag: opts.tag });
    return mb;
  };
  const addCylinder = (mat, cx, cz, y0, y1, rB, rT, segs = 18, opts = {}) => {
    const mb = makeMB(bucket(mat));
    mb.cylinder(cx, cz, y0, y1, rB, rT, segs, { uvScale: uvS(mat), ...opts });
    return mb;
  };

  // Wall perpendicular to an axis with rectangular openings.
  // axis 'x': plane x=pos, spans z in [a0,a1]. axis 'z': plane z=pos, spans x in [a0,a1].
  const wall = (mat, axis, pos, a0, a1, y0, y1, openings = [], thickness = T, opts = {}) => {
    const h = thickness / 2;
    const seg = (s0, s1, b0, b1) => {
      if (s1 - s0 < 1e-4 || b1 - b0 < 1e-4) return;
      const min = axis === 'x' ? [pos - h, b0, s0] : [s0, b0, pos - h];
      const max = axis === 'x' ? [pos + h, b1, s1] : [s1, b1, pos + h];
      addBox(mat, min, max, { collider: opts.collider !== false, uvSeed: Math.round((s0 + b0) * 3), aoTop: opts.aoTop ?? 1, aoBottom: opts.aoBottom ?? 0.75 });
    };
    const ops = [...openings].sort((p, q) => p.a0 - q.a0);
    let cur = a0;
    for (const op of ops) {
      if (op.a0 > cur) seg(cur, op.a0, y0, y1);
      if (op.y0 > y0) seg(op.a0, op.a1, y0, op.y0);
      if (op.y1 < y1) seg(op.a0, op.a1, op.y1, y1);
      cur = op.a1;
    }
    if (cur < a1) seg(cur, a1, y0, y1);
  };

  // Horizontal slab (ceiling) with rectangular holes given as [x0,z0,x1,z1].
  const slab = (mat, x0, x1, z0, z1, y0, y1, holes = [], opts = {}) => {
    let zc = z0;
    const hs = [...holes].sort((p, q) => p[1] - q[1]);
    const emit = (ax0, ax1, az0, az1) => {
      if (ax1 - ax0 < 1e-4 || az1 - az0 < 1e-4) return;
      addBox(mat, [ax0, y0, az0], [ax1, y1, az1], { collider: opts.collider ?? false, uvSeed: Math.round((ax0 + az0) * 2) });
    };
    for (const h of hs) {
      if (h[1] > zc) emit(x0, x1, zc, h[1]);
      if (h[0] > x0) emit(x0, h[0], h[1], h[3]);
      if (h[2] < x1) emit(h[2], x1, h[1], h[3]);
      zc = h[3];
    }
    if (zc < z1) emit(x0, x1, zc, z1);
  };

  // Door frame trim around an opening.
  const doorFrame = (axis, pos, a0, a1, y1, thickness = T, mat = 'metal_panel_dark', col = true) => {
    const h = thickness / 2 + 0.04;
    const t = 0.12;
    if (axis === 'z') {
      // jambs
      addBox(mat, [a0 - t, 0, pos - h], [a0, y1 + t, pos + h], { collider: col });
      addBox(mat, [a1, 0, pos - h], [a1 + t, y1 + t, pos + h], { collider: col });
      addBox(mat, [a0 - t, y1, pos - h], [a1 + t, y1 + t, pos + h], { collider: false });
      // hazard kick plates on jambs
      addBox('hazard', [a0 - t - 0.005, 0, pos - h - 0.005], [a0, 0.35, pos + h + 0.005], { collider: false });
      addBox('hazard', [a1, 0, pos - h - 0.005], [a1 + t + 0.005, 0.35, pos + h + 0.005], { collider: false });
    } else {
      addBox(mat, [pos - h, 0, a0 - t], [pos + h, y1 + t, a0], { collider: col });
      addBox(mat, [pos - h, 0, a1], [pos + h, y1 + t, a1 + t], { collider: col });
      addBox(mat, [pos - h, y1, a0 - t], [pos + h, y1 + t, a1 + t], { collider: false });
      addBox('hazard', [pos - h - 0.005, 0, a0 - t - 0.005], [pos + h + 0.005, 0.35, a0], { collider: false });
      addBox('hazard', [pos - h - 0.005, 0, a1], [pos + h + 0.005, 0.35, a1 + t + 0.005], { collider: false });
    }
  };

  // =========================================================== ROOMS

  // ---------- Airlock / start room: x [-3,3], z [3.5,10], h 3.0
  const A = { x0: -3, x1: 3, z0: 3.5, z1: 10, h: 3.0 };
  addBox('concrete_floor', [A.x0 - 0.2, -0.3, A.z0 - 0.15], [A.x1 + 0.2, 0, A.z1 + 0.2], { collider: true, ao: 0.9 });
  slab('concrete_wall', A.x0 - 0.2, A.x1 + 0.2, A.z0 - 0.15, A.z1 + 0.2, A.h, A.h + 0.3);
  // walls: south wall (z=3.5) has door opening
  wall('concrete_wall', 'z', A.z0, A.x0, A.x1, 0, A.h, [{ a0: -1.1, a1: 1.1, y0: 0, y1: 2.5 }]);
  wall('concrete_wall', 'x', A.x0, A.z0, A.z1, 0, A.h);
  wall('concrete_wall', 'x', A.x1, A.z0, A.z1, 0, A.h);
  wall('concrete_wall', 'z', A.z1, A.x0, A.x1, 0, A.h);
  doorFrame('z', A.z0, -1.1, 1.1, 2.5);
  // wainscot metal panels on the three closed walls (outside the door wall)
  const aix0 = A.x0 + 0.15, aix1 = A.x1 - 0.15, aiz0 = A.z0 + 0.15, aiz1 = A.z1 - 0.15;
  addBox('metal_panel', [aix0, 0, aiz0], [aix0 + 0.04, 1.15, aiz1], { collider: false });
  addBox('metal_panel', [aix1 - 0.04, 0, aiz0], [aix1, 1.15, aiz1], { collider: false });
  addBox('metal_panel', [aix0, 0, aiz1 - 0.04], [aix1, 1.15, aiz1], { collider: false });
  // sign on the west wall
  addBox('sign_airlock', [aix0, 1.85, 5.75], [aix0 + 0.05, 2.65, 6.55], { collider: false });
  // ceiling light fixture
  addBox('metal_panel_dark', [-0.75, A.h - 0.12, 6.0], [0.75, A.h, 6.5], { collider: false });
  addBox('lamp_warm', [-0.65, A.h - 0.15, 6.08], [0.65, A.h - 0.12, 6.42], { collider: false });
  lights.push({ pos: [0, A.h - 0.45, 6.25], color: [1.0, 0.82, 0.62], intensity: 3.2, range: 10, type: 'point', flicker: 0 });
  // blast door at the far end (closed, you came through it)
  addBox('metal_panel_dark', [-1.6, 0, A.z1 - 0.14], [1.6, 2.7, A.z1 - 0.04], { collider: false });
  addBox('hazard', [-1.6, 0, A.z1 - 0.15], [1.6, 0.4, A.z1 - 0.13], { collider: false });
  addBox('metal_panel_dark', [-1.8, 2.7, A.z1 - 0.16], [1.8, 2.85, A.z1 - 0.02], { collider: false });
  addBox('emit_red', [-0.12, 2.15, A.z1 - 0.16], [0.12, 2.4, A.z1 - 0.14], { collider: false });
  // locker on the west wall
  addBox('metal_panel_dark', [aix0, 0, 7.9], [aix0 + 0.56, 2.1, 9.1], { collider: true });
  addBox('grunge_olive', [aix0 + 0.56, 0.05, 7.96], [aix0 + 0.59, 2.05, 8.48], { collider: false });
  addBox('grunge_olive', [aix0 + 0.56, 0.05, 8.54], [aix0 + 0.59, 2.05, 9.04], { collider: false });
  // pipes in airlock ceiling corner
  addCylinder('pipe', A.x1 - 0.35, 4.2, 2.72, 2.72, 0.09, 0.09, 12, { capTop: false });
  // (a horizontal run along the east wall)
  addPipeRun([A.x1 - 0.35, 2.72, A.z0 + 0.2], [A.x1 - 0.35, 2.72, A.z1 - 0.05], 0.09, 'pipe');

  // ---------- Corridor: x [-1.7,1.7], z [-1,3.5], h 3.0
  const C = { x0: -1.7, x1: 1.7, z0: -1, z1: 3.5, h: 3.0 };
  addBox('concrete_floor', [C.x0 - 0.15, -0.3, C.z0], [C.x1 + 0.15, 0, C.z1 + 0.15], { collider: true, ao: 0.9 });
  slab('concrete_wall', C.x0 - 0.15, C.x1 + 0.15, C.z0, C.z1 + 0.15, C.h, C.h + 0.3);
  // corridor side walls: metal panel
  wall('metal_panel', 'x', C.x0, C.z0, C.z1 + 0.15, 0, C.h, [], T, { collider: true });
  wall('metal_panel', 'x', C.x1, C.z0, C.z1 + 0.15, 0, C.h, [], T, { collider: true });
  // dark base skirting
  addBox('hazard', [C.x0 + 0.16, 0, C.z0], [C.x0 + 0.165, 0.22, C.z1], { collider: false });
  addBox('hazard', [C.x1 - 0.165, 0, C.z0], [C.x1 - 0.16, 0.22, C.z1], { collider: false });
  // ceiling ribs every 1.1 m
  for (let z = 3.0; z > -0.9; z -= 1.15) {
    addBox('metal_panel_dark', [C.x0 + 0.02, C.h - 0.22, z - 0.09], [C.x1 - 0.02, C.h, z + 0.09], { collider: false });
  }
  // pipes along the corridor ceiling
  addPipeRun([C.x0 + 0.3, 2.62, 3.4], [C.x0 + 0.3, 2.62, -0.95], 0.085, 'pipe');
  addPipeRun([C.x0 + 0.55, 2.48, 3.4], [C.x0 + 0.55, 2.48, -0.95], 0.055, 'rust');
  addPipeRun([C.x1 - 0.28, 2.7, 3.4], [C.x1 - 0.28, 2.7, -0.95], 0.07, 'pipe');
  // fluorescent fixture mid corridor
  addBox('metal_panel_dark', [-0.16, C.h - 0.1, 0.5], [0.16, C.h, 2.0], { collider: false });
  addBox('lamp_cool', [-0.11, C.h - 0.125, 0.58], [0.11, C.h - 0.1, 1.92], { collider: false });
  lights.push({ pos: [0, C.h - 0.32, 1.25], color: [0.72, 0.86, 1.0], intensity: 2.2, range: 8.5, type: 'point', flicker: 1 });
  // red emergency lamp above the hall portal
  addBox('metal_panel_dark', [-0.18, 2.79, C.z0 - 0.12], [0.18, 3.05, C.z0 - 0.0], { collider: false });
  addBox('emit_red', [-0.12, 2.83, C.z0 - 0.14], [0.12, 3.0, C.z0 - 0.12], { collider: false });
  lights.push({ pos: [0, 2.75, C.z0 + 0.3], color: [1.0, 0.1, 0.06], intensity: 1.1, range: 7, type: 'point', flicker: 2 });

  // ---------- Main hall: x [-12,12], z [-22,-1], h 7.0
  const H = { x0: -12, x1: 12, z0: -22, z1: -1, h: 7.0 };
  addBox('concrete_floor', [H.x0 - 0.2, -0.3, H.z0 - 0.2], [H.x1 + 0.2, 0, H.z1 + 0.15], { collider: true, ao: 0.9 });

  // ceiling with two skylight openings
  const sky1 = [-9.5, -14.5, -6.0, -10.5]; // x0,z0,x1,z1  (west)
  const sky2 = [6.0, -9.5, 9.5, -5.5];    // east
  slab('concrete_wall', H.x0 - 0.2, H.x1 + 0.2, H.z0 - 0.2, H.z1 + 0.15, H.h, H.h + 0.3, [sky1, sky2]);

  // perimeter walls with openings
  // south wall z=-1: corridor mouth
  wall('concrete_wall', 'z', H.z1, H.x0, H.x1, 0, H.h, [{ a0: -1.7, a1: 1.7, y0: 0, y1: 2.75 }]);
  doorFrame('z', H.z1, -1.7, 1.7, 2.75, T, 'metal_panel_dark');
  // north wall z=-22
  wall('concrete_wall', 'z', H.z0, H.x0, H.x1, 0, H.h);
  // west wall x=-12: big roller shutter (decor)
  wall('concrete_wall', 'x', H.x0, H.z0, H.z1, 0, H.h);
  // east wall x=12: doorway + window to control room
  wall('concrete_wall', 'x', H.x1, H.z0, H.z1, 0, H.h, [
    { a0: -12.3, a1: -11.1, y0: 0, y1: 2.35 },   // doorway (z range)
    { a0: -10.0, a1: -8.4, y0: 0.95, y1: 2.35 }, // window
  ]);
  doorFrame('x', H.x1, -12.3, -11.1, 2.35);
  // window frame
  addBox('metal_panel_dark', [H.x1 - 0.19, 0.9, -10.06], [H.x1 + 0.19, 2.4, -10.0], { collider: false });
  addBox('metal_panel_dark', [H.x1 - 0.19, 0.9, -8.4], [H.x1 + 0.19, 2.4, -8.34], { collider: false });
  addBox('metal_panel_dark', [H.x1 - 0.19, 0.9, -10.06], [H.x1 + 0.19, 0.95, -8.34], { collider: false });
  addBox('metal_panel_dark', [H.x1 - 0.19, 2.35, -10.06], [H.x1 + 0.19, 2.4, -8.34], { collider: false });
  addBox('glass', [H.x1 - 0.02, 0.95, -10.0], [H.x1 + 0.02, 2.35, -8.4], { collider: true, noCull: true });

  // lower metal wainscot around the hall walls (12 cm band)
  const wains = 1.25, wt = 0.05;
  const hix0 = H.x0 + 0.15, hix1 = H.x1 - 0.15, hiz0 = H.z0 + 0.15, hiz1 = H.z1 - 0.15;
  addBox('metal_panel', [hix0, 0, hiz0], [hix0 + wt, wains, hiz1], { collider: false });
  addBox('metal_panel', [hix1 - wt, 0, hiz0], [hix1, wains, hiz1], { collider: false });
  addBox('metal_panel', [hix0 + wt, 0, hiz0], [hix1 - wt, wains, hiz0 + wt], { collider: false });
  addBox('metal_panel', [hix0 + wt, 0, hiz1 - wt], [hix1 - wt, wains, hiz1], { collider: false });
  // wall signage (0.8 m square plates, 5 cm proud of the wall)
  addBox('sign_pump', [hix1 - 0.05, 2.85, -9.65], [hix1, 3.65, -8.85], { collider: false });
  addBox('sign_control', [hix1 - 0.05, 2.95, -13.1], [hix1, 3.75, -12.3], { collider: false });
  addBox('sign_danger', [hix0, 4.9, -14.0], [hix0 + 0.05, 5.7, -13.2], { collider: false });

  // pillar grid
  const pillarPos = [[-5.5, -6.5], [5.5, -6.5], [-5.5, -13], [5.5, -13], [-5.5, -18.5], [5.5, -18.5]];
  for (const [px, pz] of pillarPos) {
    addBox('concrete_wall', [px - 0.45, 0, pz - 0.45], [px + 0.45, H.h, pz + 0.45], { collider: true });
    addBox('hazard', [px - 0.47, 0, pz - 0.47], [px + 0.47, 0.55, pz + 0.47], { collider: false });
    addBox('metal_panel_dark', [px - 0.5, H.h - 0.9, pz - 0.5], [px + 0.5, H.h, pz + 0.5], { collider: false });
    addBox('metal_panel_dark', [px - 0.5, 0.55, pz - 0.5], [px + 0.5, 0.68, pz + 0.5], { collider: false });
  }

  // ceiling beams spanning X
  for (const bz of [-3.5, -8.25, -12.75, -17.25, -21.0]) {
    addBox('metal_panel_dark', [H.x0 + 0.1, H.h - 0.5, bz - 0.16], [H.x1 - 0.1, H.h, bz + 0.16], { collider: false, aoBottom: 0.7 });
  }
  // roof ribs near walls
  for (const bx of [-11.6, -8, -4, 0, 4, 8, 11.6]) {
    addBox('metal_panel_dark', [bx - 0.12, H.h - 0.35, H.z0 + 0.1], [bx + 0.12, H.h, H.z1 - 0.1], { collider: false, aoBottom: 0.75 });
  }

  // --- Skylights: recessed dark shaft box + moonlight shafts
  const addSkylight = (r, col, intensity) => {
    const [x0, z0, x1, z1] = r;
    // rim
    addBox('metal_panel_dark', [x0 - 0.12, H.h - 0.05, z0 - 0.12], [x1 + 0.12, H.h + 0.02, z0], { collider: false });
    addBox('metal_panel_dark', [x0 - 0.12, H.h - 0.05, z1], [x1 + 0.12, H.h + 0.02, z1 + 0.12], { collider: false });
    addBox('metal_panel_dark', [x0 - 0.12, H.h - 0.05, z0], [x0, H.h + 0.02, z1], { collider: false });
    addBox('metal_panel_dark', [x1, H.h - 0.05, z0], [x1 + 0.12, H.h + 0.02, z1], { collider: false });
    // dark blue sky plane above the opening
    addBox('sky_night', [x0 - 0.3, H.h + 1.3, z0 - 0.3], [x1 + 0.3, H.h + 1.36, z1 + 0.3], { collider: false });
    // vertical shaft walls up to the sky plane
    addBox('metal_panel_dark', [x0 - 0.05, H.h, z0 - 0.05], [x1 + 0.05, H.h + 1.3, z0], { collider: false });
    addBox('metal_panel_dark', [x0 - 0.05, H.h, z1], [x1 + 0.05, H.h + 1.3, z1 + 0.05], { collider: false });
    addBox('metal_panel_dark', [x0 - 0.05, H.h, z0], [x0, H.h + 1.3, z1], { collider: false });
    addBox('metal_panel_dark', [x1, H.h, z0], [x1 + 0.05, H.h + 1.3, z1], { collider: false });
    const cx = (x0 + x1) / 2, cz = (z0 + z1) / 2;
    lights.push({ pos: [cx, H.h + 1.0, cz], color: col, intensity, range: 16, type: 'spot', dir: [0.12, -1, 0.08], cone: [0.55, 0.8], flicker: 0 });
    shafts.push({ top: [cx, H.h + 0.15, cz], w0: x1 - x0, d0: z1 - z0, w1: (x1 - x0) * 1.7, d1: (z1 - z0) * 1.7, h: H.h, color: col, strength: 0.55 });
  };
  addSkylight(sky1, [0.45, 0.62, 1.0], 14.0);
  addSkylight(sky2, [0.45, 0.62, 1.0], 14.0);

  // --- High-bay hanging lamps
  const hangLamp = (x, z, color, intensity, flicker = 0, shade = 'metal_panel_dark') => {
    const y = 5.3;
    addBox('pipe', [x - 0.025, y + 0.55, z - 0.025], [x + 0.025, H.h, z + 0.025], { collider: false });
    const b = bucket(shade);
    makeMB(b).cylinder(x, z, y + 0.12, y + 0.6, 0.92, 0.22, 18, { uvScale: uvS(shade), capTop: true, capBottom: false });
    makeMB(bucket('metal_panel_dark')).cylinder(x, z, y + 0.56, y + 0.66, 0.24, 0.24, 12, { uvScale: uvS('metal_panel_dark'), capTop: true });
    makeMB(bucket('lamp_warm')).cylinder(x, z, y + 0.09, y + 0.13, 0.55, 0.55, 16, { uvScale: 1, capTop: false, capBottom: true });
    lights.push({ pos: [x, y, z], color, intensity, range: 15, type: 'spot', dir: [0, -1, 0], cone: [0.45, 0.72], flicker, swing: true });
  };
  hangLamp(-8.5, -4.6, [1.0, 0.74, 0.44], 26.0, 0);
  hangLamp(8.5, -4.6, [1.0, 0.74, 0.44], 26.0, 3);
  hangLamp(-7.5, -9.6, [1.0, 0.78, 0.5], 22.0, 0);
  hangLamp(8.0, -15.5, [1.0, 0.72, 0.42], 26.0, 0);
  hangLamp(-8.0, -19.5, [1.0, 0.74, 0.46], 24.0, 0);
  hangLamp(0.0, -21.0, [1.0, 0.8, 0.55], 18.0, 4);
  // overhead crane beam at z=-11.5 across the hall
  addBox('metal_panel_dark', [H.x0 + 0.1, 5.75, -11.75], [H.x1 - 0.1, 6.25, -11.45], { collider: false, aoBottom: 0.7 });
  addBox('metal_red', [-2.2, 5.3, -11.9], [-0.6, 5.75, -11.3], { collider: false });
  addBox('metal_red', [0.6, 5.3, -11.9], [2.2, 5.75, -11.3], { collider: false });
  addBox('emit_orange', [0.85, 5.42, -11.32], [1.15, 5.62, -11.3], { collider: false });
  addBox('pipe', [-0.1, 4.4, -11.62], [0.1, 5.3, -11.42], { collider: false });

  // --- Central pump / turbine machine at (0, -15.5)
  const mx = 0, mz = -15.5;
  addBox('concrete_wall', [mx - 3.0, 0, mz - 3.0], [mx + 3.0, 0.45, mz + 3.0], { collider: true });
  addBox('hazard', [mx - 3.02, 0.35, mz - 3.02], [mx + 3.02, 0.45, mz + 3.02], { collider: false });
  addCylinder('metal_panel_dark', mx, mz, 0.45, 1.3, 2.1, 2.1, 28, { uvScale: uvS('metal_panel_dark'), capTop: true });
  addCylinder('pipe', mx, mz, 1.3, 4.3, 1.55, 1.55, 28, { uvScale: uvS('pipe'), capTop: true });
  for (const ry of [1.55, 2.35, 3.15, 3.95]) {
    addCylinder('metal_panel_dark', mx, mz, ry, ry + 0.18, 1.68, 1.68, 28, { uvScale: uvS('metal_panel_dark'), capTop: true, capBottom: true });
  }
  addCylinder('emit_cyan', mx, mz, 2.62, 2.74, 1.6, 1.6, 28, { uvScale: 4, capTop: false });
  addCylinder('metal_panel_dark', mx, mz, 4.3, 4.85, 1.2, 0.75, 24, { uvScale: uvS('metal_panel_dark'), capTop: true });
  // pipes from machine to ceiling and walls
  addPipeRun([mx + 1.2, 4.85, mz], [mx + 1.2, H.h, mz], 0.22, 'pipe');
  addPipeRun([mx - 1.1, 4.7, mz + 0.2], [mx - 1.1, 4.7, mz + 6.5], 0.26, 'rust');
  addPipeRun([mx - 1.1, 4.7, mz + 6.5], [mx - 1.1, 1.0, mz + 6.5], 0.26, 'rust');
  addPipeRun([mx + 0.2, 4.85, mz - 1.0], [mx + 0.2, 6.6, mz - 1.0], 0.18, 'pipe');
  addPipeRun([mx + 0.2, 6.6, mz - 1.0], [mx + 0.2, 6.6, mz - 6.4], 0.18, 'pipe');
  lights.push({ pos: [mx, 2.7, mz + 2.4], color: [0.2, 0.75, 1.0], intensity: 4.5, range: 9, type: 'point', flicker: 0 });
  addBox('metal_panel_dark', [mx - 3.2, 0.45, mz + 3.1], [mx - 1.3, 1.9, mz + 3.5], { collider: true }); // control box on plinth
  addBox('emit_green', [mx - 2.9, 1.45, mz + 3.5], [mx - 2.5, 1.65, mz + 3.52], { collider: false });
  addBox('emit_orange', [mx - 2.3, 1.45, mz + 3.5], [mx - 2.0, 1.65, mz + 3.52], { collider: false });
  addBox('emit_red', [mx - 1.75, 1.45, mz + 3.5], [mx - 1.5, 1.65, mz + 3.52], { collider: false });

  // --- Painted floor hazard strips (thin, no collision)
  addBox('hazard', [11.84, 0, -12.42], [12.16, 0.008, -10.98], { collider: false, uvScale: 1.6 });
  addBox('hazard', [15.0, 0, -12.78], [17.4, 0.008, -12.46], { collider: false, uvScale: 1.6 });
  addBox('hazard', [-1.7, 0, -1.32], [1.7, 0.008, -0.92], { collider: false, uvScale: 1.6 });
  addBox('hazard', [H.x0 + 0.35, 0, -16.4], [H.x0 + 1.15, 0.008, -10.6], { collider: false, uvScale: 1.6, skip: ['ny'] });

  // --- Roller shutter on west wall
  addBox('metal_panel_dark', [H.x0 + 0.05, 0, -16.5], [H.x0 + 0.16, 4.4, -10.5], { collider: false });
  for (let y = 0.4; y < 4.4; y += 0.4) addBox('metal_panel_dark', [H.x0 + 0.16, y - 0.04, -16.45], [H.x0 + 0.2, y + 0.04, -10.55], { collider: false });
  addBox('hazard', [H.x0 + 0.16, 0, -16.5], [H.x0 + 0.21, 0.45, -10.5], { collider: false });
  addBox('metal_panel_dark', [H.x0 + 0.05, 4.4, -16.7], [H.x0 + 0.3, 4.75, -10.3], { collider: false });

  // --- Crates & barrels
  const crate = (x, z, w, h, d, mat = 'grunge_olive', rot = 0) => {
    addBox(mat, [x - w / 2, 0, z - d / 2], [x + w / 2, h, z + d / 2], { collider: true });
    // corner/belt trim
    addBox('metal_panel_dark', [x - w / 2 - 0.02, h - 0.1, z - d / 2 - 0.02], [x + w / 2 + 0.02, h + 0.012, z + d / 2 + 0.02], { collider: false });
    addBox('metal_panel_dark', [x - w / 2 - 0.02, 0, z - d / 2 - 0.02], [x + w / 2 + 0.02, 0.1, z + d / 2 + 0.02], { collider: false });
  };
  crate(-9.3, -8.2, 1.8, 1.4, 1.4, 'grunge_olive');
  crate(-9.0, -8.3, 1.2, 1.0, 1.1, 'grunge_tan');
  // (second crate stacked on first)
  addBox('grunge_tan', [-9.8, 1.4, -8.9], [-8.8, 2.3, -8.0], { collider: true });
  crate(-7.2, -4.2, 1.3, 1.1, 1.3, 'grunge_olive');
  crate(9.6, -6.6, 2.0, 1.5, 1.3, 'grunge_tan');
  crate(10.2, -8.3, 1.1, 1.0, 1.1, 'grunge_olive');
  crate(3.4, -4.0, 1.4, 1.1, 1.4, 'grunge_olive');
  crate(-2.8, -6.8, 1.2, 1.9, 1.2, 'metal_panel_dark');
  crate(-3.9, -9.5, 1.5, 1.2, 1.0, 'grunge_tan');
  crate(9.3, -18.7, 1.8, 1.5, 1.5, 'grunge_olive');
  crate(-9.8, -20.0, 2.2, 1.6, 1.4, 'grunge_tan');
  crate(-7.6, -20.3, 1.3, 1.0, 1.2, 'grunge_olive');
  crate(3.2, -20.4, 1.6, 1.2, 1.2, 'metal_panel_dark');
  crate(-11.0, -5.0, 1.2, 1.1, 1.2, 'grunge_olive'); // note: overlaps wall slightly, fine

  const barrel = (x, z, mat = 'rust', r = 0.32, h = 0.92) => {
    addCylinder(mat, x, z, 0, h, r, r, 18, { uvScale: uvS(mat), capTop: true });
    addCylinder(mat, x, z, h * 0.33, h * 0.33 + 0.045, r + 0.018, r + 0.018, 18, { uvScale: uvS(mat) });
    addCylinder(mat, x, z, h * 0.68, h * 0.68 + 0.045, r + 0.018, r + 0.018, 18, { uvScale: uvS(mat) });
    colliders.push({ min: [x - r, 0, z - r], max: [x + r, h, z + r], tag: 'barrel' });
  };
  barrel(-6.6, -6.0); barrel(-7.3, -5.6, 'metal_red'); barrel(-6.8, -5.2, 'rust');
  barrel(9.8, -12.2, 'metal_panel_dark'); barrel(10.4, -12.7, 'rust');
  barrel(-10.2, -16.0, 'metal_red'); barrel(-10.7, -16.6, 'rust');
  barrel(2.6, -17.6, 'rust'); barrel(3.2, -17.2, 'rust'); barrel(2.8, -16.6, 'metal_panel_dark');
  barrel(-2.7, -12.6, 'rust'); barrel(6.6, -20.6, 'metal_red');

  // --- Wall details: vents, signs, cable trays, wall lights
  // vent grilles on north wall
  for (const vx of [-6, 0, 6]) {
    addBox('metal_panel_dark', [vx - 0.8, 3.2, H.z0 + 0.16], [vx + 0.8, 4.1, H.z0 + 0.22], { collider: false });
    for (let k = 0; k < 6; k++) addBox('metal_panel_dark', [vx - 0.72, 3.28 + k * 0.13, H.z0 + 0.22], [vx + 0.72, 3.35 + k * 0.13, H.z0 + 0.245], { collider: false });
  }
  // red warning beacon lamps high on the north wall
  for (const bx of [-8, 8]) {
    addBox('metal_panel_dark', [bx - 0.22, 4.75, H.z0 + 0.16], [bx + 0.22, 5.25, H.z0 + 0.42], { collider: false });
    addBox('emit_red', [bx - 0.16, 4.82, H.z0 + 0.42], [bx + 0.16, 5.18, H.z0 + 0.46], { collider: false });
    lights.push({ pos: [bx, 4.9, H.z0 + 1.1], color: [1.0, 0.1, 0.06], intensity: 1.3, range: 9, type: 'point', flicker: 2 });
  }
  // wall-mounted pipe runs along the north wall and west wall
  addPipeRun([H.x0 + 0.4, 5.6, H.z0 + 0.3], [H.x1 - 0.4, 5.6, H.z0 + 0.3], 0.16, 'pipe');
  addPipeRun([H.x0 + 0.4, 5.15, H.z0 + 0.3], [H.x1 - 0.4, 5.15, H.z0 + 0.3], 0.1, 'rust');
  addPipeRun([H.x0 + 0.3, 2.6, H.z0 + 0.3], [H.x0 + 0.3, 2.6, H.z1 - 0.3], 0.14, 'pipe');
  addPipeRun([H.x0 + 0.3, 2.95, H.z0 + 0.3], [H.x0 + 0.3, 2.95, H.z1 - 0.3], 0.08, 'rust');
  addPipeRun([H.x1 - 0.3, 2.75, H.z0 + 0.3], [H.x1 - 0.3, 2.75, H.z1 - 0.3], 0.12, 'pipe');

  // ---------- Control room: x [12, 18.5], z [-14.5, -8.0], h 3.2
  const R = { x0: 12, x1: 18.5, z0: -14.5, z1: -8.0, h: 3.2 };
  addBox('concrete_floor', [R.x0 - 0.15, -0.3, R.z0 - 0.2], [R.x1 + 0.2, 0, R.z1 + 0.2], { collider: true, ao: 0.9 });
  slab('concrete_wall', R.x0 - 0.15, R.x1 + 0.2, R.z0 - 0.2, R.z1 + 0.2, R.h, R.h + 0.3);
  // west wall is the hall's east wall (already built). build remaining 3 walls:
  wall('concrete_wall', 'x', R.x1, R.z0, R.z1, 0, R.h);
  wall('concrete_wall', 'z', R.z0, R.x0, R.x1, 0, R.h);
  wall('concrete_wall', 'z', R.z1, R.x0, R.x1, 0, R.h);
  // interior wall lining on the inner faces (walls are +-0.15 around nominal lines)
  const rix0 = R.x0 + 0.15, rix1 = R.x1 - 0.15, riz0 = R.z0 + 0.15, riz1 = R.z1 - 0.15;
  addBox('metal_panel', [rix0, 0, riz0], [rix1, 1.1, riz0 + 0.04], { collider: false });
  addBox('metal_panel', [rix0, 0, riz1 - 0.04], [rix1, 1.1, riz1], { collider: false });
  addBox('metal_panel', [rix1 - 0.04, 0, riz0 + 0.04], [rix1, 1.1, riz1 - 0.04], { collider: false });
  addBox('sign_extract', [rix1 - 0.05, 2.15, -11.6], [rix1, 2.95, -10.8], { collider: false });
  // ceiling light
  addBox('metal_panel_dark', [14.2, R.h - 0.1, -11.8], [16.2, R.h, -11.0], { collider: false });
  addBox('lamp_cool', [14.3, R.h - 0.125, -11.72], [16.1, R.h - 0.1, -11.08], { collider: false });
  lights.push({ pos: [15.2, R.h - 0.35, -11.4], color: [0.78, 0.9, 1.0], intensity: 2.6, range: 9, type: 'point', flicker: 0 });

  // consoles along the east wall (x near R.x1) facing west
  const consoleAt = (z, w, screenMat, screenCol) => {
    const x = R.x1 - 0.05;
    addBox('metal_panel_dark', [x - 0.95, 0, z - w / 2], [x, 0.82, z + w / 2], { collider: true });
    addBox('metal_panel_dark', [x - 0.95, 0.82, z - w / 2], [x, 0.9, z + w / 2], { collider: false });
    // slanted screen
    addBox('metal_panel_dark', [x - 0.12, 0.9, z - w / 2 + 0.05], [x - 0.02, 1.75, z + w / 2 - 0.05], { collider: false });
    addBox(screenMat, [x - 0.135, 1.0, z - w / 2 + 0.14], [x - 0.12, 1.66, z + w / 2 - 0.14], { collider: false });
    // keyboard shelf
    addBox('grunge', [x - 1.15, 0.74, z - w / 2 + 0.1], [x - 0.95, 0.82, z + w / 2 - 0.1], { collider: false });
    lights.push({ pos: [x - 0.8, 1.35, z], color: screenCol, intensity: 1.8, range: 5, type: 'point', flicker: 0 });
  };
  consoleAt(-9.2, 1.8, 'screen_cyan', [0.2, 0.75, 1.0]);
  consoleAt(-11.4, 1.9, 'screen_cyan', [0.2, 0.85, 0.9]);
  consoleAt(-13.4, 1.5, 'screen_orange', [1.0, 0.5, 0.15]);
  // server rack on the north wall (z=R.z0)
  addBox('metal_panel_dark', [12.7, 0, R.z0 + 0.15], [13.7, 2.3, R.z0 + 0.95], { collider: true });
  for (let i = 0; i < 9; i++) {
    const lx = 12.82 + (i % 3) * 0.28;
    const ly = 0.4 + Math.floor(i / 3) * 0.62;
    addBox(i % 4 === 0 ? 'emit_red' : 'emit_green', [lx, ly, R.z0 + 0.95], [lx + 0.1, ly + 0.05, R.z0 + 0.97], { collider: false });
    addBox('grunge_dark', [12.78, ly + 0.12, R.z0 + 0.94], [13.62, ly + 0.34, R.z0 + 0.96], { collider: false });
  }
  // desk chair-ish
  addBox('metal_panel_dark', [15.0, 0.42, -11.7], [15.55, 0.5, -11.2], { collider: false });
  addBox('metal_panel_dark', [15.45, 0.5, -11.65], [15.55, 1.05, -11.25], { collider: false });
  addBox('pipe', [15.15, 0, -11.55], [15.23, 0.42, -11.47], { collider: false });
  addBox('pipe', [15.32, 0, -11.45], [15.4, 0.42, -11.37], { collider: false });
  // extraction lift on the north wall of the control room (z = R.z0), open doorway look
  const lx0 = 15.3, lx1 = 17.1, lh = 2.45;
  addBox('metal_panel_dark', [lx0 - 0.25, 0, R.z0 + 0.16], [lx1 + 0.25, lh + 0.25, R.z0 + 0.24], { collider: false });
  addBox('metal_plate', [lx0, 0, R.z0 + 0.24], [lx1, lh, R.z0 + 0.28], { collider: false });
  addBox('hazard', [lx0, 0, R.z0 + 0.28], [lx1, 0.3, R.z0 + 0.3], { collider: false });
  addBox('emit_green', [lx0 - 0.1, lh, R.z0 + 0.24], [lx1 + 0.1, lh + 0.15, R.z0 + 0.3], { collider: false });
  addBox('emit_green', [lx0 - 0.1, 0, R.z0 + 0.24], [lx0, lh, R.z0 + 0.3], { collider: false });
  addBox('emit_green', [lx1, 0, R.z0 + 0.24], [lx1 + 0.1, lh, R.z0 + 0.3], { collider: false });
  lights.push({ pos: [(lx0 + lx1) / 2, 1.6, R.z0 + 1.0], color: [0.25, 1.0, 0.45], intensity: 1.8, range: 5, type: 'point', flicker: 0 });
  // extra control-room ceiling pipe and vent
  addPipeRun([R.x0 + 0.2, R.h - 0.25, R.z0 + 0.4], [R.x1 - 0.2, R.h - 0.25, R.z0 + 0.4], 0.08, 'pipe');

  // =========================================================== helpers used above (hoisted function decls)

  function addPipeRun(a, b, r, mat) {
    // general cylinder between two arbitrary points
    const dir = v3.sub(b, a);
    const len = v3.len(dir);
    if (len < 1e-4) return;
    const d = v3.scale(dir, 1 / len);
    // basis perpendicular to d
    const up = Math.abs(d[1]) > 0.95 ? [1, 0, 0] : [0, 1, 0];
    const ux = v3.norm(v3.cross(up, d));
    const uy = v3.cross(d, ux);
    const segs = 14;
    const bkt = bucket(mat);
    const s = uvS(mat);
    const base = bkt.n;
    for (let i = 0; i <= segs; i++) {
      const ang = (i / segs) * Math.PI * 2;
      const c = Math.cos(ang), sn = Math.sin(ang);
      const n = v3.norm([ux[0] * c + uy[0] * sn, ux[1] * c + uy[1] * sn, ux[2] * c + uy[2] * sn]);
      const t = [-ux[0] * sn + uy[0] * c, -ux[1] * sn + uy[1] * c, -ux[2] * sn + uy[2] * c];
      const p0 = [a[0] + n[0] * r, a[1] + n[1] * r, a[2] + n[2] * r];
      const p1 = [b[0] + n[0] * r, b[1] + n[1] * r, b[2] + n[2] * r];
      const u = (i / segs) * Math.PI * 2 * r * s;
      vert(bkt, p0, n, t, 1, u, 0, 0.85);
      vert(bkt, p1, n, t, 1, u, len * s, 1);
    }
    for (let i = 0; i < segs; i++) {
      const k = base + i * 2;
      bkt.i.push(k, k + 1, k + 3, k, k + 3, k + 2);
    }
    // end caps
    for (const [p, nn] of [[a, v3.scale(d, -1)], [b, d]]) {
      const cb = bkt.n;
      vert(bkt, p, nn, ux, 1, 0, 0, 0.8);
      for (let i = 0; i <= segs; i++) {
        const ang = (i / segs) * Math.PI * 2;
        const c = Math.cos(ang), sn = Math.sin(ang);
        const off = [ux[0] * c + uy[0] * sn, ux[1] * c + uy[1] * sn, ux[2] * c + uy[2] * sn];
        vert(bkt, [p[0] + off[0] * r, p[1] + off[1] * r, p[2] + off[2] * r], nn, ux, 1, c * r * s, sn * r * s, 0.8);
      }
      const flip = v3.dot(v3.cross(ux, uy), nn) < 0;
      for (let i = 0; i < segs; i++) {
        if (flip) bkt.i.push(cb, cb + i + 1, cb + i + 2);
        else bkt.i.push(cb, cb + i + 2, cb + i + 1);
      }
    }
  }

  // =========================================================== finish
  const geometry = {};
  for (const [name, b] of buckets) {
    geometry[name] = { vertices: new Float32Array(b.v), indices: new Uint32Array(b.i) };
  }

  return {
    geometry,
    colliders,
    lights,
    shafts,
    playerSpawn: { pos: [0, 0, 8.2], yaw: 0, pitch: 0 }, // yaw 0 looks along -Z
    botSpawns: [
      [-8.5, -12.0], [8.5, -9.5], [-7.0, -17.5], [7.5, -17.0], [0, -9.0],
      [-8.2, -18.4], [9.5, -20.0], [-2.5, -18.5], [10.0, -12.5], [-10.4, -10.6],
      [3.5, -8.0], [-5.0, -4.0],
      [15.3, -9.3], [14.4, -13.1], // control room ambush pair
    ],
    extraction: { min: [15.3, 0, -14.5], max: [17.1, 2.4, -12.9], center: [16.2, 1.0, -13.7] },
    bounds: { min: [-13, -1, -23], max: [19.5, 9, 11] },
    rooms: { A, C, H, R },
  };
}
