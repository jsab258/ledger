// Terrace fronts, their joinery and Mickeys shopfront, made as generators: one front of a late-Victorian British
// terrace drawn from its width, storeys, bay layout and a seed, every repeat merged by material for the town build.
// The methods are Saltline's (real window openings with depth, sills and lintels, sash frames with glazing bars,
// door cases, gutters and downpipes, a shopfront with fascia, pilasters, stall riser and a recessed door, all made
// in code); the code is LEDGER's own. Local frame for a front: x along the wall to the right seen from the street,
// y up from the pavement, z out of the wall toward the street.
import * as THREE from 'three';

export const FRONT_T = 0.26; // depth of the front wall, so a window reveal is a real 20 cm
export const WIN_DEPTH = 0.2;

// ---------- primitives in the local frame ----------
const B = (w, h, d, x, y, z) => new THREE.BoxGeometry(w, h, d).translate(x, y, z);
// box with uvs in metres, so the brick or stone tile stays the same size whatever the piece
function wallBox(w, h, d, x, y, z, tile = 1.8) {
  const g = new THREE.BoxGeometry(w, h, d),
    uv = g.attributes.uv,
    p = g.attributes.position,
    n = g.attributes.normal;
  for (let i = 0; i < uv.count; i++) {
    const nx = Math.abs(n.getX(i)), ny = Math.abs(n.getY(i));
    const u = nx > 0.5 ? p.getZ(i) + z : p.getX(i) + x;
    const v = ny > 0.5 ? p.getZ(i) + z : p.getY(i) + y;
    uv.setXY(i, u / tile, v / tile);
  }
  return g.translate(x, y, z);
}
// a flat panel facing the street (+z), or inward with face -1
function panel(w, h, x, y, z, face = 1) {
  const g = new THREE.PlaneGeometry(w, h);
  if (face < 0) g.rotateY(Math.PI);
  return g.translate(x, y, z);
}
// a panel turned about y (for the reveals): ry 90 faces +x, -90 faces -x
function vpanel(w, h, x, y, z, ry, rx = 0) {
  const g = new THREE.PlaneGeometry(w, h);
  if (rx) g.rotateX(rx);
  if (ry) g.rotateY(ry);
  return g.translate(x, y, z);
}
const cylY = (r0, r1, h, x, y, z, seg = 10) => new THREE.CylinderGeometry(r0, r1, h, seg).translate(x, y, z);
const cylX = (r, len, x, y, z, seg = 8) => new THREE.CylinderGeometry(r, r, len, seg).rotateZ(Math.PI / 2).translate(x, y, z);

// The seeded choices of one front, drawn from its own name so that two fronts of the same width still differ.
function rngFor(seed) {
  let h = 2166136261;
  for (const ch of String(seed)) {
    h ^= ch.charCodeAt(0);
    h = Math.imul(h, 16777619);
  }
  let s = h >>> 0;
  return () => {
    s ^= s << 13;
    s >>>= 0;
    s ^= s >>> 17;
    s ^= s << 5;
    s >>>= 0;
    return s / 4294967296;
  };
}
const pick = (r, list) => list[Math.min(list.length - 1, Math.floor(r() * list.length))];

// ---------- the wall with real openings ----------
// Holes are cut from the front wall by building it in pieces round them; each piece is a box, so every opening
// gets a real reveal from the pavement-side face to the back of the 26 cm wall.
export function wallPieces(w, H, holes, tile) {
  const out = [];
  const xs = [-w / 2, w / 2];
  for (const h of holes) xs.push(h.u0, h.u1);
  xs.sort((a, b) => a - b);
  const piece = (a, b, z0, z1) => {
    if (b - a < 0.005 || z1 - z0 < 0.005) return;
    out.push(wallBox(b - a, z1 - z0, FRONT_T, (a + b) / 2, (z0 + z1) / 2, -FRONT_T / 2, tile));
  };
  for (let i = 0; i < xs.length - 1; i++) {
    const a = xs[i], b = xs[i + 1];
    if (b - a < 0.005) continue;
    // every hole that crosses this vertical slice, as a gap in the wall's height, lowest first
    const gaps = holes
      .filter((h) => h.u0 < b - 0.005 && h.u1 > a + 0.005)
      .map((h) => [Math.max(0, h.z0), Math.min(H, h.z1)])
      .sort((p, q) => p[0] - q[0]);
    let z = 0;
    for (const [z0, z1] of gaps) {
      if (z0 > z) piece(a, b, z, z0);
      z = Math.max(z, z1);
    }
    if (z < H) piece(a, b, z, H);
  }
  return out;
}
// The painted linings of an opening: both jambs, the head, and a dark back behind the window or door.
function lining(out, hole, depth, back = true) {
  const w = hole.u1 - hole.u0, h = hole.z1 - hole.z0, uc = (hole.u0 + hole.u1) / 2, zc = (hole.z0 + hole.z1) / 2;
  out.trim.push(vpanel(depth, h - 0.01, hole.u0 + 0.005, zc, -depth / 2, Math.PI / 2));
  out.trim.push(vpanel(depth, h - 0.01, hole.u1 - 0.005, zc, -depth / 2, -Math.PI / 2));
  out.trim.push(vpanel(w, depth, uc, hole.z1 - 0.005, -depth / 2, 0, Math.PI / 2));
  if (back) out.dark.push(panel(w, h, uc, zc, -depth + 0.004, 1));
}

// ---------- a sash window ----------
// One window: stone sill and lintel with a keystone, a painted outer frame, two sliding sashes with glazing bars,
// and glass behind. The seed chooses the glazing pattern, the paint and what shows in the glass.
function sashWindow(out, win, seed, opts = {}) {
  const w = win.w, h = win.h, uc = win.u, z0 = win.z, z1 = win.z + h, zc = z0 + h / 2;
  const r = opts.r || rngFor(seed);
  const depth = WIN_DEPTH;
  lining(out, { u0: uc - w / 2, u1: uc + w / 2, z0, z1 }, depth, true);
  // sill: a stone slab projecting 12 cm, with a shadow line under it
  out.stone.push(B(w + 0.2, 0.1, 0.36, uc, z0 - 0.03, 0.04));
  out.stone.push(B(w + 0.12, 0.05, 0.24, uc, z0 - 0.09, 0.02));
  // lintel: a stone head, or a brick segmental arch on some houses
  if (r() < 0.55) {
    out.stone.push(B(w + 0.26, 0.17, 0.2, uc, z1 + 0.08, 0.02));
    if (w > 1.0) out.stone.push(B(0.18, 0.24, 0.23, uc, z1 + 0.1, 0.04)); // keystone
  } else {
    // a soldier course of bricks standing on end above the opening
    const n = Math.max(7, Math.round((w + 0.16) / 0.11));
    for (let i = 0; i < n; i++) {
      const x = uc - (w + 0.16) / 2 + (i + 0.5) * ((w + 0.16) / n);
      out.brick.push(B((w + 0.16) / n - 0.012, 0.2, FRONT_T * 0.55, x, z1 + 0.1, -FRONT_T * 0.22 + 0.04));
    }
  }
  // outer frame, set 4 cm into the reveal
  const fz = -depth + 0.1;
  const fw = 0.075;
  out.trim.push(B(fw, h - 0.02, 0.07, uc - w / 2 + fw / 2, zc, fz));
  out.trim.push(B(fw, h - 0.02, 0.07, uc + w / 2 - fw / 2, zc, fz));
  out.trim.push(B(w - 0.02, fw, 0.07, uc, z1 - fw / 2, fz));
  out.trim.push(B(w - 0.02, 0.11, 0.07, uc, z0 + 0.06, fz));
  // two sashes: lower nearer the street, upper behind it, meeting at mid height with a slight overlap
  const mid = z0 + h * 0.52;
  const innerW = w - 2 * fw - 0.02;
  const light = pick(r, [0, 0, 1, 1, 2, 3]); // what the glass shows (see matkit's atlas)
  const bars = r() < 0.28 ? 1 : 2; // panes across each sash
  const rows = r() < 0.2 ? 1 : 2;
  const sash = (top, bottom, zv) => {
    const sh = top - bottom, sy = (top + bottom) / 2;
    const t = 0.045;
    out.trim.push(B(innerW, t, 0.04, uc, top - t / 2, zv));
    out.trim.push(B(innerW, t, 0.04, uc, bottom + t / 2, zv));
    out.trim.push(B(t, sh - 0.01, 0.04, uc - innerW / 2 + t / 2, sy, zv));
    out.trim.push(B(t, sh - 0.01, 0.04, uc + innerW / 2 - t / 2, sy, zv));
    // glazing bars
    const gw = innerW - 2 * t, gh = sh - 2 * t;
    for (let i = 1; i < bars; i++) out.trim.push(B(0.02, gh, 0.03, uc - gw / 2 + (gw * i) / bars, sy, zv + 0.002));
    for (let j = 1; j < rows; j++) out.trim.push(B(gw, 0.02, 0.03, uc, bottom + t + (gh * j) / rows, zv + 0.002));
    out.glass.push(paneGeom(gw, gh, uc, sy, zv - 0.018, light));
  };
  sash(z1 - fw - 0.01, mid + 0.02, -depth + 0.075); // upper sash, behind
  sash(mid - 0.02, z0 + 0.11, -depth + 0.045); // lower sash, in front
  // a stained band of rain below the sill: drawn only where a sill throws water down the wall
  out.drip.push(panel(w + 0.1, 0.55, uc, z0 - 0.38, 0.002, 1));
}

// a glass pane with uvs into one quarter of matkit's four-pane atlas
function paneGeom(w, h, x, y, z, variant) {
  const g = new THREE.PlaneGeometry(w, h), uv = g.attributes.uv;
  for (let i = 0; i < uv.count; i++) uv.setX(i, (uv.getX(i) + variant) / 4);
  return g.translate(x, y, z);
}

// ---------- a door case ----------
// A recessed four-panel door under a painted case with a cornice on brackets, a fanlight and a stone step. The
// whitelist draws the leaf itself at the recess depth (maptown passes the depth on).
function doorCase(out, door, seed, r) {
  const { u, w, h } = door;
  const depth = 0.2;
  const z0 = 0, z1 = h;
  lining(out, { u0: u - w / 2, u1: u + w / 2, z0, z1 }, depth, true);
  // jambs and head
  const jw = 0.13;
  out.trim.push(B(jw, h + 0.16, 0.12, u - w / 2 - jw / 2, (h + 0.16) / 2, 0.05));
  out.trim.push(B(jw, h + 0.16, 0.12, u + w / 2 + jw / 2, (h + 0.16) / 2, 0.05));
  out.trim.push(B(w + 2 * jw, 0.14, 0.12, u, h + 0.09, 0.05));
  // cornice on two brackets
  out.trim.push(B(w + 0.62, 0.12, 0.3, u, h + 0.3, 0.1));
  out.trim.push(B(w + 0.5, 0.07, 0.18, u, h + 0.21, 0.06));
  out.trim.push(B(0.1, 0.16, 0.2, u - w / 2 - 0.16, h + 0.14, 0.08));
  out.trim.push(B(0.1, 0.16, 0.2, u + w / 2 + 0.16, h + 0.14, 0.08));
  // fanlight over the door
  if (door.fan) {
    out.dark.push(panel(w - 0.02, 0.26, u, h + 0.0, -depth + 0.01, 1));
    out.glass.push(paneGeom(w - 0.16, 0.2, u, h + 0.01, -depth + 0.03, r() < 0.5 ? 1 : 0));
    out.trim.push(B(0.03, 0.24, 0.03, u, h + 0.02, -depth + 0.045));
  }
  // threshold and a worn step
  out.stone.push(B(w + 0.34, 0.11, 0.42, u, 0.03, 0.12));
  out.stone.push(B(w + 0.5, 0.06, 0.3, u, -0.02, 0.26));
}

// ---------- a shopfront ----------
// Mickey's and its neighbours: a stall riser of panelled timber, slim pilasters each side, display glazing over a
// transom, a recessed door with a fanlight, and the fascia board (its painted name is placed by the town).
function shopFront(out, s, r) {
  const { u0, u1, riser, head, doorU, doorW, doorH } = s;
  const span = u1 - u0, uc = (u0 + u1) / 2;
  // stall riser, panelled
  out.shopTrim.push(B(span, riser, 0.14, uc, riser / 2, 0.05));
  out.shopTrim.push(B(span, 0.06, 0.2, uc, riser + 0.03, 0.07));
  const panels = Math.max(3, Math.round(span / 0.85));
  for (let i = 1; i < panels; i++) out.shopTrim.push(B(0.012, riser - 0.16, 0.02, u0 + (span * i) / panels, riser / 2, 0.125));
  for (let i = 0; i < panels; i++) out.shopTrim.push(B(span / panels - 0.12, riser - 0.3, 0.015, u0 + (span * (i + 0.5)) / panels, riser / 2, 0.122));
  // pilasters with a simple cap and base
  for (const px of [u0 + 0.11, u1 - 0.11]) {
    out.shopTrim.push(B(0.22, head - riser + 0.05, 0.16, px, (head + riser) / 2, 0.06));
    out.shopTrim.push(B(0.3, 0.1, 0.22, px, head - 0.02, 0.08));
    out.shopTrim.push(B(0.28, 0.12, 0.2, px, riser + 0.02, 0.07));
  }
  // the glazing bays: from the door to either pier, split by slim mullions
  const d0 = doorU - doorW / 2, d1 = doorU + doorW / 2;
  const transom = 2.06;
  const glassBay = (a, b) => {
    if (b - a < 0.25) return;
    const n = Math.max(1, Math.round((b - a) / 1.35));
    for (let i = 1; i < n; i++) out.shopTrim.push(B(0.055, head - riser, 0.1, a + ((b - a) * i) / n, (head + riser) / 2, 0.05));
    out.shopTrim.push(B(b - a, 0.06, 0.1, (a + b) / 2, riser + 0.03, 0.05));
    out.shopTrim.push(B(b - a, 0.075, 0.12, (a + b) / 2, transom, 0.06));
    out.shopTrim.push(B(b - a, 0.07, 0.1, (a + b) / 2, head - 0.04, 0.05));
    // display glass, in panes, with uvs that keep a painted interior as one picture across them
    for (let i = 0; i < n; i++) {
      const pa = a + ((b - a) * i) / n, pb = a + ((b - a) * (i + 1)) / n;
      out.display.push(shopPane(pa, pb, riser + 0.04, transom - 0.04, u0, u1, riser, head));
      out.display.push(shopPane(pa, pb, transom + 0.04, head - 0.08, u0, u1, riser, head));
    }
  };
  glassBay(u0 + 0.22, d0 - 0.06);
  glassBay(d1 + 0.06, u1 - 0.22);
  // recessed door
  const hole = { u0: d0, u1: d1, z0: 0, z1: doorH };
  lining(out, hole, 0.24, true);
  out.trim.push(B(0.07, doorH, 0.1, d0 + 0.035, doorH / 2, -0.02));
  out.trim.push(B(0.07, doorH, 0.1, d1 - 0.035, doorH / 2, -0.02));
  out.trim.push(B(doorW, 0.08, 0.1, doorU, doorH - 0.04, -0.02));
  if (doorH < head - 0.1) {
    out.dark.push(panel(doorW, head - doorH, doorU, (doorH + head) / 2, -0.23, 1));
    out.glass.push(paneGeom(doorW - 0.14, head - doorH - 0.14, doorU, (doorH + head) / 2, -0.21, 1));
    out.shopTrim.push(B(doorW, 0.06, 0.1, doorU, doorH + 0.01, -0.02));
  }
  out.stone.push(B(doorW + 0.3, 0.09, 0.42, doorU, 0.03, 0.16));
  // fascia board and its cornice
  out.shopTrim.push(B(span + 0.1, 0.62, 0.14, uc, head + 0.35, 0.07));
  out.shopTrim.push(B(span + 0.26, 0.1, 0.28, uc, head + 0.7, 0.11));
  out.shopTrim.push(B(span + 0.18, 0.06, 0.16, uc, head + 0.05, 0.08));
}
function shopPane(a, b, z0, z1, u0, u1, fr, fh) {
  const g = new THREE.PlaneGeometry(b - a, z1 - z0), uv = g.attributes.uv;
  for (let i = 0; i < uv.count; i++) {
    uv.setXY(i, (a - u0) / (u1 - u0) + (uv.getX(i) * (b - a)) / (u1 - u0), (z0 - fr) / (fh - fr) + (uv.getY(i) * (z1 - z0)) / (fh - fr));
  }
  return g.translate((a + b) / 2, (z0 + z1) / 2, 0.04);
}

// ---------- the front as a whole ----------
// spec: { w, H, storeys, ground, upper, kind, windows:[{u,z,w,h}], door:{u,w,h,fan}, shop:{...}, wall:true,
//         seed, tile }
export function frontParts(spec) {
  const out = { wall: [], brick: [], stone: [], trim: [], shopTrim: [], glass: [], display: [], dark: [], drip: [], iron: [] };
  const r = rngFor(spec.seed || 'front');
  const holes = [];
  for (const win of spec.windows || []) holes.push({ u0: win.u - win.w / 2 - 0.02, u1: win.u + win.w / 2 + 0.02, z0: win.z - 0.02, z1: win.z + win.h + 0.02 });
  if (spec.door) holes.push({ u0: spec.door.u - spec.door.w / 2 - 0.03, u1: spec.door.u + spec.door.w / 2 + 0.03, z0: 0, z1: spec.door.h + (spec.door.fan ? 0.32 : 0.03) });
  if (spec.shop) holes.push({ u0: spec.shop.u0, u1: spec.shop.u1, z0: 0, z1: spec.shop.head });
  if (spec.wall !== false) {
    out.wall = wallPieces(spec.w, spec.H, holes, spec.tile || 1.8);
  }
  for (const win of spec.windows || []) sashWindow(out, win, spec.seed + ':w' + win.u.toFixed(2) + win.z.toFixed(2), { r });
  if (spec.door) doorCase(out, spec.door, spec.seed + ':d', r);
  if (spec.shop) shopFront(out, spec.shop, r);
  // rainwater goods: a gutter on brackets and a pipe with a swan neck, down to a shoe above the pavement
  const w = spec.w, H = spec.H;
  const gutterZ = H - 0.12;
  out.iron.push(B(w, 0.09, 0.14, 0, gutterZ, 0.2));
  out.iron.push(B(w, 0.03, 0.18, 0, gutterZ + 0.06, 0.2));
  for (let x = -w / 2 + 0.6; x < w / 2 - 0.4; x += 1.9) out.iron.push(B(0.05, 0.1, 0.2, x, gutterZ + 0.02, 0.1));
  const px = -w / 2 + 0.22;
  out.iron.push(cylY(0.055, 0.055, H - 0.35, px, (H - 0.1) / 2 + 0.1, 0.16, 8));
  out.iron.push(cylY(0.06, 0.075, 0.16, px, H - 0.28, 0.145, 8)); // swan neck into the gutter
  out.iron.push(B(0.06, 0.22, 0.16, px, 0.24, 0.18)); // shoe
  for (let z = 0.9; z < H - 0.5; z += 1.7) out.iron.push(B(0.05, 0.05, 0.1, px, z, 0.11));
  return out;
}

// ---------- street pieces, in the map's own frame (x east, y north, height up, as maptown's helpers take them) ----------
const MB = (w, h, d, x, y, z0) => new THREE.BoxGeometry(w, h, d).translate(x, z0 + h / 2, -y);
const MC = (r0, r1, h, x, y, z0, seg = 12) => new THREE.CylinderGeometry(r0, r1, h, seg).translate(x, z0 + h / 2, -y);

// A cast-iron lamp column of the period: a stepped base, a tapered fluted shaft, a ladder rest, a collar and a
// four-sided lantern with a crown and ventilator, lit from within at night by the town's own lamp light.
export function lampPost(x, y, z, height, seed) {
  const r = rngFor('lamp' + x.toFixed(1) + y.toFixed(1));
  const metal = [], glass = [], paint = [];
  paint.push(MB(0.5, 0.16, 0.5, x, y, z));
  paint.push(MC(0.2, 0.15, 0.5, x, y, z + 0.16, 12));
  paint.push(MC(0.13, 0.09, height - 1.0, x, y, z + 0.66, 10));
  paint.push(MC(0.1, 0.1, 0.1, x, y, z + height - 0.42, 10));
  // ladder rest and a small access door at the foot
  paint.push(MB(0.3, 0.045, 0.045, x - 0.2, y, z + height - 0.75));
  paint.push(MB(0.16, 0.28, 0.03, x, y - 0.14, z + 0.72));
  // lantern: a tapered glass box with corner posts and a cap
  const lz = z + height - 0.32;
  glass.push(MB(0.4, 0.52, 0.4, x, y, lz));
  for (const [sx, sy] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) metal.push(MB(0.035, 0.58, 0.035, x + sx * 0.2, y + sy * 0.2, lz));
  metal.push(MB(0.5, 0.05, 0.5, x, y, lz + 0.52));
  metal.push(MC(0.0, 0.26, 0.2, x, y, lz + 0.57, 8));
  metal.push(MC(0.035, 0.02, 0.16, x, y, lz + 0.77, 8));
  return { metal, glass, paint };
}

// A K6 telephone box: red frame, three glazed panes a side, a shallow dome and the crown band. Its glazing bars
// are the detail that reads at street distance.
export function phoneBox(x, y, z, seed) {
  const paint = [], glass = [], metal = [];
  const W = 0.92, H = 2.35;
  // plinth and four corner posts
  paint.push(MB(W + 0.12, 0.12, W + 0.12, x, y, z));
  for (const [sx, sy] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) paint.push(MB(0.1, H, 0.1, x + sx * (W / 2 - 0.05), y + sy * (W / 2 - 0.05), z + 0.1));
  // glazed sides, three panes each, with a sill band and a top rail
  const paneZ = z + 0.48, paneH = 1.42;
  for (const side of [-1, 1]) {
    glass.push(MB(W - 0.22, paneH, 0.03, x, y + side * (W / 2 - 0.04), paneZ));
    glass.push(MB(0.03, paneH, W - 0.22, x + side * (W / 2 - 0.04), y, paneZ));
    for (const off of [-0.24, 0.0, 0.24]) {
      paint.push(MB(0.045, paneH, 0.05, x + off, y + side * (W / 2 - 0.03), paneZ));
      paint.push(MB(0.05, paneH, 0.045, x + side * (W / 2 - 0.03), y + off, paneZ));
    }
    paint.push(MB(W, 0.14, 0.09, x, y + side * (W / 2 - 0.02), z + 0.42));
    paint.push(MB(W, 0.12, 0.09, x, y + side * (W / 2 - 0.02), z + paneZ + paneH - 0.42));
  }
  // door on one face with a handle
  paint.push(MB(0.72, paneH + 0.3, 0.03, x, y - (W / 2 - 0.02), paneZ + 0.05));
  metal.push(MB(0.04, 0.16, 0.04, x + 0.28, y - (W / 2 - 0.05), z + 1.0));
  // head: a red band, a shallow dome and the crown
  paint.push(MB(W + 0.04, 0.28, W + 0.04, x, y, z + 1.98));
  paint.push(MC(0.0, 0.62, 0.24, x, y, z + 2.26, 8));
  paint.push(MC(0.02, 0.05, 0.1, x, y, z + 2.5, 8));
  // the word TELEPHONE is painted on the head band (a texture is laid on in maptown)
  return { paint, glass, metal };
}

// A cast-iron pillar box, for the street's furniture: a fluted drum, a domed cap, a posting slot and a door.
export function pillarBox(x, y, z) {
  const paint = [], metal = [];
  paint.push(MC(0.34, 0.34, 0.12, x, y, z, 16));
  paint.push(MC(0.3, 0.3, 1.15, x, y, z + 0.12, 16));
  paint.push(MC(0.33, 0.33, 0.06, x, y, z + 1.27, 16));
  paint.push(MC(0.3, 0.12, 0.18, x, y, z + 1.33, 16));
  metal.push(MB(0.28, 0.03, 0.05, x, y - 0.3, z + 0.95));
  metal.push(MB(0.3, 0.42, 0.04, x, y - 0.29, z + 0.22));
  return { paint, metal };
}

// A municipal bin: a ribbed drum with a lid and a hinged band, on a small plinth.
export function streetBin(x, y, z) {
  const paint = [], metal = [];
  paint.push(MC(0.27, 0.24, 0.78, x, y, z, 16));
  paint.push(MC(0.3, 0.3, 0.06, x, y, z + 0.78, 16));
  paint.push(MC(0.22, 0.26, 0.1, x, y, z + 0.84, 16));
  for (let i = 0; i < 3; i++) metal.push(MC(0.265 - i * 0.004, 0.265 - i * 0.004, 0.025, x, y, z + 0.18 + i * 0.2, 16));
  metal.push(MB(0.05, 0.1, 0.05, x + 0.24, y, z + 0.82));
  return { paint, metal };
}

// A cast-iron drain cover and its frame, set into the road by the kerb: ribs, a hinge, and a little silt.
export function drain(x, y, z, seed) {
  const r = rngFor('drain' + x.toFixed(1) + y.toFixed(1));
  const g = [], frame = [];
  frame.push(MB(0.62, 0.04, 0.44, x, y, z));
  g.push(MB(0.52, 0.045, 0.34, x, y, z + 0.005));
  for (let i = 0; i < 7; i++) g.push(MB(0.5, 0.055, 0.022, x, y, z + 0.01 + i * 0.042));
  g.push(MB(0.56, 0.03, 0.03, x, y, z + 0.02));
  return { grate: g, frame };
}

// A kerb of granite setts along a straight run: individual stones with worn tops and joints, so the edge of a
// pavement has depth and wear instead of one long extruded band.
export function kerbRun(x0, y0, x1, y1, z, tile = 0.5) {
  const out = [];
  const len = Math.hypot(x1 - x0, y1 - y0), n = Math.max(1, Math.round(len / tile));
  const dx = (x1 - x0) / n, dy = (y1 - y0) / n;
  const ang = Math.atan2(dy, dx);
  for (let i = 0; i < n; i++) {
    const mx = x0 + dx * (i + 0.5), my = y0 + dy * (i + 0.5);
    const g = new THREE.BoxGeometry(tile - 0.012, 0.2, 0.3);
    g.rotateY(-ang);
    g.translate(mx, z - 0.02, -my);
    out.push(g);
  }
  return out;
}
