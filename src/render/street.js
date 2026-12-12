// Builds: L04c (the street's furniture and clutter: what stands on Quay Street and the quay).
// The method is Saltline's, from the scene note of 12 Dec: every kind of thing has one generator with parameters
// and a seed; each item comes from an authored place in data (the map's own props, lamps, bollards, phone boxes,
// street furniture and quay edges; the vehicles home's parked places and cars), never a scatter; each piece is real
// geometry with 12 mm bevels where it stands free, merged per material once, and baked with C5's per-vertex grime
// (src/render/grime.js) so every part takes its foot, its tint and the paint layer. Positions are in the map's frame
// as maptown.js reads it (x east, y north, z up; world x = map x, world y = map z, world z = minus map y), and every
// helper here turns them once. The lamp columns keep the map's places and heights, so the light the rules read stays
// where it was; their visible lanterns are drawn here instead of in maptown's old plain block. Lettering is only in
// the five period faces (faces.js); colours are the looks (data/look.json), never game state. Presentation only.
import { THREE, canvas, tex, textTex, signTex, bevelBoxG, bevelCylG, mergeGeometries } from './core.js';
import { grimeBake, grimed } from './grime.js';
import { lookNum } from './look.js';
import { buildCar } from './cars.js';
import VEHICLES from '../../data/vehicles.json' with { type: 'json' };

const BEV = lookNum('look.bevel_m');
const SEED = lookNum('look.street_seed');
const RAIL_H = lookNum('look.street_rail_m');
const BOLLARD_H = lookNum('look.street_bollard_m');
const LITTER = lookNum('look.street_litter_pieces');
const FENDER_EVERY = lookNum('look.street_fender_every_m');
const DRAIN_EVERY = lookNum('look.street_drain_every_m');
const YELLOW_W = lookNum('look.street_double_yellow_m');
const YELLOW_WORN = lookNum('look.street_yellow_worn');
const ROPE_SAG = lookNum('look.street_rope_sag_m');
const KERB_GAP = lookNum('look.street_car_kerb_gap_m');

const hash = (s, salt = '') => {
  let h = 2166136261;
  for (const ch of String(s) + salt + SEED) {
    h ^= ch.charCodeAt(0);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0) / 4294967296;
};
const pick = (list, s, salt) => list[Math.floor(hash(s, salt) * list.length) % list.length];
const jitter = (s, salt, a) => (hash(s, salt) * 2 - 1) * a;

// ---------- one builder: buckets per material, each piece baked and merged once ----------
class Street {
  constructor() {
    this.buckets = new Map();
    this.mats = new Map();
  }
  // a material of a look row (data/look.json's macro and paint) at one colour
  mat(row, colour) {
    const key = row + '|' + colour;
    if (!this.mats.has(key)) this.mats.set(key, grimed(new THREE.MeshLambertMaterial({ color: colour }), row));
    return this.mats.get(key);
  }
  // a material with a drawn map (a sign face, a worn line)
  texMat(key, make, o = {}, row = 'default') {
    const k = 't|' + key;
    if (!this.mats.has(k)) this.mats.set(k, grimed(new THREE.MeshLambertMaterial(Object.assign({ map: make() }, o)), row));
    return this.mats.get(k);
  }
  add(mat, geo, standing = true) {
    grimeBake(geo, standing);
    if (!this.buckets.has(mat)) this.buckets.set(mat, []);
    this.buckets.get(mat).push(geo);
    return geo;
  }
  // a bevelled box whose centre is (x, y, zc) on the map; the bevel applies only where the piece is three bevels
  // across every way, as maptown's own bbox does
  box(mat, w, h, d, x, y, zc, yaw = 0, bev = true) {
    const m = Math.min(w, h, d), b = bev && m >= 3 * BEV ? Math.min(BEV, m / 4) : 0;
    const g = b ? bevelBoxG(w, h, d, b) : new THREE.BoxGeometry(w, h, d);
    if (yaw) g.rotateY(yaw);
    g.translate(x, zc, -y);
    return this.add(mat, g);
  }
  boxOn(mat, w, h, d, x, y, z0, yaw = 0, bev = true) {
    return this.box(mat, w, h, d, x, y, z0 + h / 2, yaw, bev);
  }
  // an upright cylinder or cone from z0
  cyl(mat, rTop, rBottom, h, x, y, z0, seg = 12) {
    const b = Math.min(BEV, rTop * 0.45, rBottom * 0.45, h / 4);
    const g = b > 0.002 ? bevelCylG(rTop, rBottom, h, seg, b) : new THREE.CylinderGeometry(rTop, rBottom, h, seg);
    g.translate(x, z0 + h / 2, -y);
    return this.add(mat, g);
  }
  // a turned profile from the ground up: [[radius, height], ...], first and last at radius 0 for a closed piece
  lathe(mat, prof, seg, x, y, z0, yaw = 0) {
    const g = new THREE.LatheGeometry(prof.map(([r, h]) => new THREE.Vector2(Math.max(r, 0), h)), seg);
    if (yaw) g.rotateY(yaw);
    g.translate(x, z0, -y);
    return this.add(mat, g);
  }
  torus(mat, R, r, x, y, zc, rx = 0, ry = 0, rz = 0, arc = Math.PI * 2) {
    const g = new THREE.TorusGeometry(R, r, 8, 18, arc);
    if (rx) g.rotateX(rx);
    if (rz) g.rotateZ(rz);
    if (ry) g.rotateY(ry);
    g.translate(x, zc, -y);
    return this.add(mat, g);
  }
  // a round rod from a map point to a map point (ropes, frames, chains)
  rod(mat, a, b, r, seg = 6) {
    const va = new THREE.Vector3(a[0], a[2], -a[1]), vb = new THREE.Vector3(b[0], b[2], -b[1]);
    const dir = vb.clone().sub(va), len = dir.length();
    if (len < 1e-4) return null;
    const g = new THREE.CylinderGeometry(r, r, len, seg, 1);
    g.translate(0, len / 2, 0);
    g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize()));
    g.translate(va.x, va.y, va.z);
    return this.add(mat, g);
  }
  // a flat piece lying on the ground (no foot band), a few millimetres up
  flat(mat, w, d, x, y, z, yaw = 0, lift = 0.004) {
    const g = new THREE.PlaneGeometry(w, d).rotateX(-Math.PI / 2);
    if (yaw) g.rotateY(yaw);
    g.translate(x, z + lift, -y);
    return this.add(mat, g, false);
  }
  // a vertical face carrying a drawn texture, its front toward yaw (0 is east) and both sides shown
  face(mat, w, h, x, y, zc, yaw = 0) {
    const g = new THREE.PlaneGeometry(w, h);
    g.rotateY(yaw);
    g.translate(x, zc, -y);
    return this.add(mat, g, true);
  }
  flush(parent) {
    for (const [mat, list] of this.buckets) {
      const g = list.length === 1 ? list[0] : mergeGeometries(list, false);
      if (!g) continue;
      const m = new THREE.Mesh(g, mat);
      m.matrixAutoUpdate = false;
      parent.add(m);
    }
    this.buckets.clear();
  }
}

// ---------- worn double yellow ----------
function yellowTex() {
  const c = canvas(256, 32), x = c.getContext('2d');
  x.clearRect(0, 0, 256, 32);
  x.fillStyle = '#c8b23a';
  for (let i = 0; i < 26; i++) {
    const px = (i * 199) % 256, py = 2 + ((i * 7) % 26), pw = 18 + ((i * 37) % 50), ph = 18 + ((i * 13) % 10);
    x.globalAlpha = 0.55 + 0.45 * hash('y' + i, 'a');
    x.fillRect(px, py, pw, Math.min(ph, 32 - py));
  }
  x.globalAlpha = 1;
  // worn away in patches, so the base paint and the stones show through
  x.globalCompositeOperation = 'destination-out';
  for (let i = 0; i < 90; i++) {
    const px = (i * 173) % 256, py = (i * 29) % 32, r = 2 + ((i * 11) % 9) * (1 - YELLOW_WORN);
    x.beginPath();
    x.arc(px, py, r, 0, 7);
    x.fill();
  }
  for (let i = 0; i < 5; i++) x.fillRect((i * 61 + 20) % 256, 0, 4 + ((i * 7) % 10), 32);
  x.globalCompositeOperation = 'source-over';
  return tex(c, false);
}

// ---------- little drawn signs (period faces only) ----------
function netTex() {
  const c = canvas(64, 64), x = c.getContext('2d');
  x.clearRect(0, 0, 64, 64);
  x.strokeStyle = 'rgba(44,46,40,0.9)';
  x.lineWidth = 1.45;
  for (let i = -64; i <= 128; i += 12) {
    x.beginPath();
    x.moveTo(i, 0);
    x.lineTo(i + 64, 64);
    x.stroke();
    x.beginPath();
    x.moveTo(i, 64);
    x.lineTo(i + 64, 0);
    x.stroke();
  }
  return tex(c, true);
}

function paperTex() {
  const c = canvas(64, 96), x = c.getContext('2d');
  x.fillStyle = '#cfc9b6';
  x.fillRect(0, 0, 64, 96);
  x.fillStyle = 'rgba(60,58,52,0.55)';
  for (let i = 0; i < 24; i++) x.fillRect(6, 8 + i * 3.4, 52 - ((i * 13) % 26), 1.2);
  x.fillStyle = 'rgba(80,74,64,0.5)';
  x.fillRect(0, 0, 64, 4);
  return tex(c, false);
}

// a damp patch of road round a gully or a cover: a broken ring of dark, with a wet crown (the critique, point 1)
function stainTex() {
  const c = canvas(64, 64), x = c.getContext('2d');
  x.clearRect(0, 0, 64, 64);
  for (let i = 0; i < 22; i++) {
    const a = (i / 22) * Math.PI * 2, r = 12 + 16 * hash('stain' + i, 'r');
    x.fillStyle = 'rgba(14,16,17,' + (0.12 + 0.2 * hash('stain' + i, 'a')).toFixed(3) + ')';
    x.beginPath();
    x.ellipse(32 + Math.cos(a) * r * 0.55, 32 + Math.sin(a) * r * 0.4, 5 + (i % 4) * 3, 3 + (i % 3) * 2, a, 0, 7);
    x.fill();
  }
  return tex(c, false);
}

// ---------- generators, one a kind ----------
function lampColumn(S, ctx, c) {
  const { surface, toward } = ctx;
  const z = surface(c.x, c.y), t = toward(c.x, c.y, c.road), h = c.height_m || 5;
  const yaw = Math.atan2(t[0], -t[1]); // a box's long side along the kerb, its face toward the road
  const iron = S.mat('paint_iron', '#6f6d66'), dark = S.mat('paint_iron', '#33383a'), stone = S.mat('street_stone', '#8a877c');
  // plinth, base plate, four bolts and the inspection door (Saltline's light mast recipe, at a street lamp's size)
  S.boxOn(stone, 0.52, 0.34, 0.52, c.x, c.y, z);
  S.boxOn(stone, 0.44, 0.05, 0.44, c.x, c.y, z + 0.34);
  S.boxOn(iron, 0.3, 0.06, 0.3, c.x, c.y, z + 0.39);
  for (const [u, v] of [[-0.11, -0.11], [0.11, -0.11], [-0.11, 0.11], [0.11, 0.11]]) {
    const bx = c.x + u, by = c.y + v;
    S.boxOn(dark, 0.035, 0.03, 0.035, bx, by, z + 0.45);
  }
  const doorYaw = yaw;
  S.boxOn(dark, 0.17, 0.5, 0.018, c.x + t[0] * 0.108, c.y + t[1] * 0.108, z + 0.82, doorYaw, false);
  // the column: 8 sides tapering, a joint collar, a cable box and a small bracket
  const prof = [[0, 0], [0.125, 0], [0.125, 0.06], [0.105, 0.1], [0.09, h * 0.55], [0.1, h * 0.55], [0.1, h * 0.58], [0.078, h * 0.61], [0.078, h - 0.28], [0.085, h - 0.24], [0.06, h - 0.2], [0, h - 0.2]];
  S.lathe(iron, prof, 8, c.x, c.y, z + 0.45);
  S.boxOn(dark, 0.14, 0.17, 0.13, c.x + t[0] * 0.14, c.y + t[1] * 0.14, z + 1.05, doorYaw);
  // the arm out over the road, braced, and the lantern hung under it
  const armAt = z + h;
  S.rod(iron, [c.x, c.y, armAt - 0.24], [c.x + t[0] * 0.92, c.y + t[1] * 0.92, armAt - 0.05], 0.045, 8);
  S.rod(iron, [c.x, c.y, armAt - 0.95], [c.x + t[0] * 0.52, c.y + t[1] * 0.52, armAt - 0.16], 0.028, 6);
  S.box(S.mat('paint_iron', '#6f6d66'), 0.6, 0.055, 0.3, c.x + t[0] * 0.95, c.y + t[1] * 0.95, armAt - 0.02, yaw);
  S.box(S.mat('paint_iron', '#33383a'), 0.56, 0.12, 0.27, c.x + t[0] * 0.95, c.y + t[1] * 0.95, armAt - 0.11, yaw);
  // the lantern's glass, faint by day; the light itself is the rules' own field
  const lens = S.mat('lamp_lens', '#cfc7a8');
  S.boxOn(lens, 0.48, 0.035, 0.22, c.x + t[0] * 0.95, c.y + t[1] * 0.95, armAt - 0.2, yaw, false);
  S.box(S.mat('paint_iron', '#33383a'), 0.5, 0.05, 0.24, c.x + t[0] * 0.95, c.y + t[1] * 0.95, armAt - 0.235, yaw);
}

function bollard(S, ctx, b) {
  const z = ctx.surface(b.x, b.y);
  if (b.kind === 'mooring_bollard') {
    const iron = S.mat('paint_iron', '#2a2c2b');
    // Saltline's mooring bollard: a 20-sided plate, six bolts, a waisted neck and a flared head
    S.lathe(iron, [[0, 0], [0.24, 0], [0.27, 0.03], [0.27, 0.07], [0.22, 0.09], [0, 0.09]], 20, b.x, b.y, z);
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      S.cyl(S.mat('paint_iron', '#44423c'), 0.016, 0.018, 0.03, b.x + Math.cos(a) * 0.225, b.y + Math.sin(a) * 0.225, z + 0.085, 6);
    }
    S.lathe(iron, [[0, 0], [0.2, 0], [0.19, 0.08], [0.15, 0.12], [0.14, 0.22], [0.16, 0.3], [0.17, 0.42], [0.22, 0.5], [0.24, 0.55], [0.18, 0.58], [0, 0.58]], 16, b.x, b.y, z + 0.08);
    return;
  }
  // a lane or pavement bollard: 0.16 m white post with a black band, a domed top and a bolted base
  const white = S.mat('paint_iron', '#c4c0b0'), black = S.mat('paint_iron', '#1b1d1e');
  S.lathe(white, [[0, 0], [0.21, 0], [0.21, 0.05], [0.16, 0.08], [0.155, BOLLARD_H - 0.16], [0.16, BOLLARD_H - 0.12], [0.15, BOLLARD_H - 0.08], [0.1, BOLLARD_H - 0.02], [0, BOLLARD_H - 0.01]], 12, b.x, b.y, z);
  S.cyl(black, 0.163, 0.163, 0.09, b.x, b.y, z + BOLLARD_H - 0.42, 12);
  S.cyl(black, 0.168, 0.168, 0.035, b.x, b.y, z + 0.06, 12);
}

function quayLadder(S, ctx, q) {
  const drop = q.drop, z = -drop;
  const iron = S.mat('paint_iron', '#3a3d3b');
  for (const s of [-0.24, 0.24]) S.boxOn(iron, 0.055, 0.055, drop + 1.05, q.x + s, q.y - 0.09, z);
  for (let r = z + 0.3; r < 0.85; r += 0.3) S.box(iron, 0.54, 0.045, 0.045, q.x, q.y - 0.09, r);
  for (const s of [-0.34, 0.34]) S.boxOn(iron, 0.05, 0.05, 0.9, q.x + s, q.y - 0.09, 0.05);
}

function fenders(S, ctx, x0, x1, y) {
  const iron = S.mat('paint_iron', '#3a3d3b'), rubber = S.mat('default', '#1a1b1c'), timber = S.mat('street_timber', '#4a3c2a');
  for (let x = Math.ceil(x0 / FENDER_EVERY) * FENDER_EVERY; x <= x1; x += FENDER_EVERY) {
    if (!ctx.inZone(x, y)) continue;
    const r = hash('fender' + x, 'r');
    // a tyre fender and, beside it, a timber fender post strapped to the wall (Saltline 1.5)
    S.torus(rubber, 0.3, 0.075, x, y - 0.14, -0.75 - r * 0.2, 0, 0, 0);
    S.rod(iron, [x - 0.14, y - 0.14, -0.05], [x - 0.14, y - 0.14, -1.15], 0.02, 5);
    S.rod(iron, [x + 0.14, y - 0.14, -0.05], [x + 0.14, y - 0.14, -1.15], 0.02, 5);
    S.box(iron, 0.12, 0.05, 0.12, x, y - 0.06, -0.03);
    S.boxOn(timber, 0.16, 1.3, 0.16, x - 0.42, y - 0.1, -1.3);
    for (const h of [-0.3, -0.95]) S.box(iron, 0.19, 0.045, 0.19, x - 0.42, y - 0.1, h, 0, false);
    // a cast-iron mooring ring set into the coping face, every other fender (the critique, point 8)
    if (Math.round(x / FENDER_EVERY) % 2 === 0) {
      S.torus(iron, 0.13, 0.022, x + 0.55, y - 0.06, -0.16, 0, 0, 0);
      S.box(iron, 0.1, 0.1, 0.03, x + 0.55, y - 0.04, -0.05, 0, false);
    }
  }
}

// a cast-iron railing on a stone footing: square posts with ball finials, three rails and a bar every 14 cm, so it
// reads as ironwork at a distance instead of a hairline (the critique of slice 1, point 8)
function guardRail(S, ctx, x0, x1, y) {
  const z = ctx.surface((x0 + x1) / 2, y), iron = S.mat('paint_iron', '#2f3a33'), stone = S.mat('street_stone', '#8f8c82');
  const n = Math.max(1, Math.round((x1 - x0) / 1.8));
  for (let i = 0; i <= n; i++) {
    const x = x0 + ((x1 - x0) * i) / n;
    S.boxOn(stone, 0.24, 0.1, 0.24, x, y, z);
    S.boxOn(iron, 0.085, RAIL_H + 0.16, 0.085, x, y, z + 0.1);
    S.lathe(iron, [[0, 0], [0.05, 0], [0.055, 0.035], [0.04, 0.08], [0, 0.09]], 8, x, y, z + RAIL_H + 0.26);
  }
  const len = x1 - x0;
  for (const h of [0.16, 0.52, RAIL_H]) S.box(iron, len + 0.06, 0.05, 0.045, (x0 + x1) / 2, y, z + h);
  const bars = Math.max(2, Math.round(len / 0.14));
  for (let i = 1; i < bars; i++) S.box(iron, 0.018, RAIL_H - 0.3, 0.018, x0 + (len * i) / bars, y, z + 0.16 + (RAIL_H - 0.3) / 2, 0, false);
}

function phoneBox(S, ctx, q) {
  const z = ctx.surface(q.x, q.y), t = ctx.toward(q.x, q.y, q.road || 'quay_street');
  const yaw = Math.atan2(t[1], t[0]);
  const red = S.mat('paint_iron', '#8f1d18'), dark = S.mat('paint_iron', '#17191a'), pale = S.mat('default', '#d8d2bc');
  const W = 0.95, H = 2.5;
  S.boxOn(S.mat('street_stone', '#5d5b55'), W + 0.16, 0.12, W + 0.16, q.x, q.y, z);
  // four corner posts and the low panels
  for (const [u, v] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
    const c = Math.cos(yaw), s = Math.sin(yaw), du = (u * (W - 0.07)) / 2, dv = (v * (W - 0.07)) / 2;
    S.boxOn(red, 0.075, H, 0.075, q.x + du * c - dv * s, q.y + du * s + dv * c, z + 0.1);
  }
  for (let side = 0; side < 4; side++) {
    const a = yaw + (side * Math.PI) / 2, c = Math.cos(a), s = Math.sin(a);
    const fx = q.x + c * (W / 2), fy = q.y + s * (W / 2);
    // a box turned by a has its width (x) across the outward normal and its depth (z) along the tangent
    S.box(pale, 0.03, 0.06, W - 0.02, fx, fy, z + 0.14, a, false); // sill
    S.box(red, 0.035, 0.72, W - 0.02, fx, fy, z + 0.52, a, false); // the lower panel
    S.box(red, 0.035, 0.24, W - 0.02, fx, fy, z + H - 0.28, a, false); // the frieze
    S.box(red, 0.05, 0.07, W - 0.02, fx, fy, z + H + 0.02, a, false); // cornice
    // 3 by 3 panes with glazing bars, as the K6 has
    for (let k = 1; k < 3; k++) S.box(red, 0.045, 0.035, W - 0.02, fx, fy, z + 0.88 + k * 0.44, a, false);
    for (let k = -1; k <= 1; k++) S.box(red, 0.045, 1.32, 0.035, fx - s * k * (W / 3), fy + c * k * (W / 3), z + 1.32, a, false);
    S.box(S.mat('street_glass', '#3a4448'), 0.02, 1.3, W - 0.12, fx - c * 0.012, fy - s * 0.012, z + 1.32, a, false);
  }
  // the domed cap and the TELEPHONE glazing on all four sides
  S.lathe(red, [[0, 0], [W * 0.68, 0], [W * 0.68, 0.06], [W * 0.6, 0.11], [W * 0.5, 0.15], [0, 0.16]], 12, q.x, q.y, z + H + 0.06);
  S.lathe(dark, [[0, 0], [0.06, 0], [0.06, 0.03], [0, 0.03]], 8, q.x, q.y, z + H + 0.2);
  const tel = S.texMat('phone', () => textTex(['TELEPHONE'], { w: 512, h: 64, bg: '#141414', fg: '#e8e4d4', font: 'plain' }), { side: THREE.DoubleSide }, 'paint_iron');
  for (let side = 0; side < 4; side++) {
    const a = yaw + (side * Math.PI) / 2, c = Math.cos(a), s = Math.sin(a);
    S.face(tel, W - 0.24, 0.11, q.x + c * (W / 2 + 0.03), q.y + s * (W / 2 + 0.03), z + H - 0.14, a + Math.PI / 2);
  }
  // the door: a glazed leaf with a handle and a kick plate, on the side toward the road
  S.box(dark, 0.05, 0.24, 0.03, q.x + t[0] * (W / 2 + 0.04) - t[1] * 0.18, q.y + t[1] * (W / 2 + 0.04) + t[0] * 0.18, z + 1.05, yaw, false);
}

function pillarBox(S, ctx, q) {
  const z = ctx.surface(q.x, q.y), t = ctx.toward(q.x, q.y, q.road || 'quay_street');
  const red = S.mat('paint_iron', '#8f1d18'), dark = S.mat('paint_iron', '#17191a'), pale = S.mat('paint_iron', '#b8b29c');
  S.cyl(dark, 0.31, 0.33, 0.12, q.x, q.y, z, 16);
  S.lathe(red, [[0, 0], [0.27, 0], [0.27, 0.09], [0.245, 0.16], [0.245, 1.24], [0.26, 1.28], [0.22, 1.36], [0.14, 1.42], [0, 1.43]], 16, q.x, q.y, z + 0.12);
  S.cyl(pale, 0.105, 0.105, 0.02, q.x + t[0] * 0.245, q.y + t[1] * 0.245, z + 0.98, 12);
  // the posting slot, its plate and a black band, all facing the road
  const yaw = Math.atan2(t[0], -t[1]);
  S.box(dark, 0.24, 0.045, 0.03, q.x + t[0] * 0.252, q.y + t[1] * 0.252, z + 0.95, yaw, false);
  S.box(red, 0.3, 0.02, 0.03, q.x + t[0] * 0.25, q.y + t[1] * 0.25, z + 0.3, yaw, false);
  S.boxOn(red, 0.34, 0.74, 0.02, q.x + t[0] * 0.248, q.y + t[1] * 0.248, z + 0.2, yaw, false);
  S.cyl(dark, 0.12, 0.12, 0.03, q.x, q.y, z + 1.46, 12);
}

function busStop(S, ctx, q) {
  const z = ctx.surface(q.x, q.y), t = ctx.toward(q.x, q.y, q.road || 'quay_street');
  const iron = S.mat('paint_iron', '#6f6d66');
  S.boxOn(S.mat('street_stone', '#8a877c'), 0.3, 0.07, 0.3, q.x, q.y, z);
  S.cyl(iron, 0.04, 0.045, 2.6, q.x, q.y, z + 0.07, 8);
  const yaw = Math.atan2(t[0], -t[1]);
  const flag = S.texMat('bus', () => signTex('BUS STOP', '', '#e9e4d0', '#1d2a5c', 'plain', 512, 128), { side: THREE.DoubleSide }, 'paint_iron');
  S.box(iron, 0.42, 0.44, 0.025, q.x + t[0] * 0.03, q.y + t[1] * 0.03, z + 2.32, yaw, false);
  S.face(flag, 0.4, 0.42, q.x + t[0] * 0.045, q.y + t[1] * 0.045, z + 2.32, yaw);
  const tt = S.texMat('timetable', () => textTex(['TIMES'], { w: 128, h: 192, bg: '#e9e4d0', fg: '#20242a', font: 'type' }), { side: THREE.DoubleSide }, 'paint_iron');
  S.face(tt, 0.3, 0.42, q.x + t[0] * 0.045, q.y + t[1] * 0.045, z + 1.72, yaw);
}

function dustbin(S, ctx, q) {
  const z = ctx.surface(q.x, q.y), h = hash(q.id || q.x + ':' + q.y, 'b'), iron = S.mat('street_plastic', pick(['#5f6a68', '#6f7674', '#4d5452'], q.id, 'd'));
  const lidMat = S.mat('paint_iron', '#2a2c2b');
  S.lathe(iron, [[0, 0], [0.24, 0], [0.25, 0.04], [0.25, 0.16], [0.255, 0.18], [0.25, 0.2], [0.25, 0.62], [0.27, 0.64], [0.27, 0.7], [0.2, 0.74], [0.16, 0.8], [0.16, 0.82], [0.08, 0.84], [0, 0.84]], 14, q.x, q.y, z);
  S.cyl(S.mat('paint_iron', '#44423c'), 0.03, 0.03, 0.11, q.x, q.y, z + 0.84, 6);
  if (hash(q.id || q.x + ':' + q.y, 'lid') > 0.45) {
    // a lid set down askew, leaning on the rim and the ground (the critique, point 7)
    const g = new THREE.CylinderGeometry(0.24, 0.26, 0.045, 14);
    g.rotateX(1.18);
    g.rotateY(h * 6);
    g.translate(q.x + 0.33, z + 0.24, -q.y - 0.05);
    S.add(lidMat, g);
    S.box(lidMat, 0.06, 0.035, 0.06, q.x + 0.33, z + 0.48, -q.y - 0.05, 0, false);
  } else {
    S.lathe(lidMat, [[0, 0], [0.2, 0], [0.26, 0.02], [0.27, 0.06], [0.24, 0.08], [0, 0.08]], 14, q.x, q.y, z + 0.83);
    S.box(S.mat('paint_iron', '#2a2c2b'), 0.34, 0.04, 0.05, q.x, q.y, z + 0.86, h * 6);
  }
}

function gritBin(S, ctx, q) {
  const z = ctx.surface(q.x, q.y), t = ctx.toward(q.x, q.y, q.road || 'quay_street'), yaw = Math.atan2(t[0], -t[1]);
  const g = S.mat('street_plastic', pick(['#a89a3a', '#8f8436', '#7f8684'], q.id, 'g'));
  const w = 1.05, d = 0.62, h = 0.62;
  S.boxOn(g, w, h, d, q.x, q.y, z, yaw);
  S.box(g, w + 0.06, 0.09, d + 0.06, q.x, q.y, z + h + 0.02, yaw);
  S.box(S.mat('paint_iron', '#2a2c2b'), 0.3, 0.03, 0.04, q.x - t[1] * 0.1, q.y + t[0] * 0.1, z + h + 0.08, yaw);
  const plate = S.texMat('grit', () => textTex(['GRIT'], { w: 256, h: 96, bg: '#a89a3a', fg: '#22241e', font: 'plain' }), { side: THREE.DoubleSide }, 'paint_iron');
  S.face(plate, w * 0.55, 0.18, q.x + t[0] * (d / 2 + 0.005), q.y + t[1] * (d / 2 + 0.005), z + 0.38, yaw);
}

function bench(S, ctx, q) {
  const z = ctx.surface(q.x, q.y), t = ctx.toward(q.x, q.y, q.road || 'quay_street'), yaw = Math.atan2(t[0], -t[1]);
  const iron = S.mat('paint_iron', '#2f3a33'), wood = S.mat('street_timber', pick(['#6b563c', '#7a6446', '#5a4732'], q.id, 'w'));
  const c = Math.cos(yaw), s = Math.sin(yaw);
  for (const u of [-0.72, 0.72]) {
    S.boxOn(iron, 0.07, 0.09, 0.44, q.x + c * u, q.y + s * u, z);
    S.box(iron, 0.07, 0.42, 0.06, q.x + c * u - t[0] * 0.18, q.y + s * u - t[1] * 0.18, z + 0.65);
  }
  for (const h of [0.47, 0.55]) S.box(wood, 1.62, 0.035, 0.16, q.x - t[0] * 0.06, q.y - t[1] * 0.06, z + h, yaw, false);
  S.box(wood, 1.62, 0.14, 0.035, q.x - t[0] * 0.2, q.y - t[1] * 0.2, z + 0.9, yaw, false);
}

function cone(S, x, y, z, id) {
  const red = S.mat('street_plastic', '#8f3a2c'), pale = S.mat('street_plastic', '#cfc9b8'), dark = S.mat('street_plastic', '#3a3a36');
  S.boxOn(dark, 0.36, 0.035, 0.36, x, y, z, hash(id, 'y') * 0.6, false);
  S.lathe(red, [[0, 0], [0.13, 0.02], [0.115, 0.1], [0.09, 0.2], [0.055, 0.32], [0.045, 0.4], [0.03, 0.55], [0.028, 0.62], [0.02, 0.68], [0, 0.69]], 12, x, y, z + 0.035);
  S.cyl(pale, 0.075, 0.09, 0.1, x, y, z + 0.17, 12);
  S.cyl(pale, 0.042, 0.05, 0.08, x, y, z + 0.36, 12);
}

// ---------- the map's own loose props (its authored places, one generator a kind) ----------
function timberCrate(S, x, y, z, id, yaw) {
  const wood = S.mat('street_timber', pick(['#7a6446', '#8a7450', '#6b563c'], id, 'w'));
  const w = 0.52, d = 0.36, h = 0.3;
  for (const [u, v] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
    const c = Math.cos(yaw), s = Math.sin(yaw), du = (u * (w - 0.05)) / 2, dv = (v * (d - 0.05)) / 2;
    S.boxOn(wood, 0.05, h, 0.05, x + du * c - dv * s, y + du * s + dv * c, z);
  }
  S.boxOn(wood, w, 0.035, d, x, y, z);
  for (const zz of [0.06, 0.16, 0.25]) {
    const o = zz === 0.25 ? 0.02 : 0;
    S.box(wood, w + o, 0.055, 0.02, x + Math.cos(yaw + Math.PI / 2) * (d / 2), y + Math.sin(yaw + Math.PI / 2) * (d / 2), z + zz, yaw, false);
    S.box(wood, w + o, 0.055, 0.02, x - Math.cos(yaw + Math.PI / 2) * (d / 2), y - Math.sin(yaw + Math.PI / 2) * (d / 2), z + zz, yaw, false);
  }
  S.box(wood, 0.02, 0.055, d, x + Math.cos(yaw) * (w / 2), y + Math.sin(yaw) * (w / 2), z + 0.16, yaw, false);
  S.box(wood, 0.02, 0.055, d, x - Math.cos(yaw) * (w / 2), y - Math.sin(yaw) * (w / 2), z + 0.16, yaw, false);
  S.box(wood, w - 0.06, h - 0.08, d - 0.06, x, y, z + h / 2 - 0.02, yaw, false);
}

function milkCrate(S, x, y, z, id, yaw) {
  const c = S.mat('street_plastic', pick(['#4d6a74', '#7a3a34', '#a8a696', '#40544a', '#8a7a3a'], id, 'm'));
  const dark = S.mat('street_plastic', '#232a28');
  const w = 0.4, d = 0.3, h = 0.28;
  const ch = Math.cos(yaw), sh = Math.sin(yaw);
  S.boxOn(c, w, 0.03, d, x, y, z, yaw, false);
  for (const zz of [0.06, 0.14, 0.22]) {
    S.box(c, w, 0.045, 0.02, x + Math.cos(yaw + Math.PI / 2) * (d / 2), y + Math.sin(yaw + Math.PI / 2) * (d / 2), z + zz, yaw, false);
    S.box(c, w, 0.045, 0.02, x - Math.cos(yaw + Math.PI / 2) * (d / 2), y - Math.sin(yaw + Math.PI / 2) * (d / 2), z + zz, yaw, false);
    S.box(c, 0.02, 0.045, d, x + ch * (w / 2), y + sh * (w / 2), z + zz, yaw, false);
    S.box(c, 0.02, 0.045, d, x - ch * (w / 2), y - sh * (w / 2), z + zz, yaw, false);
  }
  // hand holes cut through the two ends, and a rim round the top
  for (const s of [-1, 1]) S.box(dark, 0.012, 0.05, 0.16, x + ch * s * (w / 2), y + sh * s * (w / 2), z + 0.17, yaw, false);
  S.box(c, w, 0.03, 0.03, x + Math.cos(yaw + Math.PI / 2) * (d / 2 - 0.02), y + Math.sin(yaw + Math.PI / 2) * (d / 2 - 0.02), z + h - 0.015, yaw, false);
  S.box(c, w, 0.03, 0.03, x - Math.cos(yaw + Math.PI / 2) * (d / 2 - 0.02), y - Math.sin(yaw + Math.PI / 2) * (d / 2 - 0.02), z + h - 0.015, yaw, false);
  for (const s of [-1, 1]) S.box(c, 0.03, 0.03, d - 0.02, x + ch * s * (w / 2 - 0.015), y + sh * s * (w / 2 - 0.015), z + h - 0.015, yaw, false);
}

function fishBox(S, x, y, z, id, yaw) {
  const pale = S.mat('street_plastic', pick(['#6f807c', '#7d867d', '#5f7276', '#8a8f82'], id, 'f'));
  const w = 0.62, d = 0.42, h = 0.24;
  S.boxOn(pale, w, h, d, x, y, z, yaw);
  S.box(S.mat('street_plastic', pick(['#63736f', '#747c74'], id, 'l')), w + 0.03, 0.035, d + 0.03, x, y, z + h + 0.01, yaw);
  // the moulded rim, two hand recesses and the lid's raised centre, so the box is not a plain block
  S.box(pale, w + 0.02, 0.03, d + 0.02, x, y, z + h - 0.02, yaw, false);
  for (const s of [-0.18, 0.18]) S.box(S.mat('street_plastic', '#4f5f5c'), 0.06, 0.032, 0.014, x + Math.cos(yaw) * s, y + Math.sin(yaw) * s, z + h - 0.05, yaw, false);
  S.box(pale, w - 0.16, 0.022, d - 0.12, x, y, z + h + 0.035, yaw, false);
  // a stencilled berth mark on the long side of some boxes, worn (Saltline 3: labels at distress 0.5 on crates)
  if (hash(id, 'st') > 0.38) {
    const mark = S.texMat('fishmark', () => textTex(['QL 7'], { w: 128, h: 64, fg: '#23282a', font: 'type' }), { transparent: true, alphaTest: 0.18, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }, 'paint_iron');
    S.face(mark, 0.22, 0.1, x + Math.cos(yaw + Math.PI / 2) * (d / 2 + 0.004), y + Math.sin(yaw + Math.PI / 2) * (d / 2 + 0.004), z + 0.14, yaw + Math.PI / 2);
  }
}

function tub(S, x, y, z, id) {
  const c = S.mat('street_plastic', pick(['#3f5a62', '#5d6462', '#6a4a3a', '#4a5a48'], id, 't'));
  S.lathe(c, [[0, 0], [0.25, 0], [0.26, 0.04], [0.29, 0.16], [0.32, 0.28], [0.34, 0.31], [0.33, 0.33], [0, 0.33]], 14, x, y, z);
  const rope = S.mat('street_net', '#8a7a5a');
  S.rod(rope, [x - 0.3, y, z + 0.29], [x - 0.34, y, z + 0.18], 0.015, 5);
  S.rod(rope, [x + 0.3, y, z + 0.29], [x + 0.34, y, z + 0.18], 0.015, 5);
}

function litterAt(S, ctx, q) {
  const n = Math.round(LITTER[0] + hash(q.id, 'n') * (LITTER[1] - LITTER[0]));
  const z = ctx.surface(q.x, q.y), paper = S.mat('default', '#c9c3ae'), news = S.texMat('news', paperTex, { side: THREE.DoubleSide }, 'default');
  const can = S.mat('paint_iron', '#8a8f90');
  for (let i = 0; i < n; i++) {
    const a = hash(q.id, 'a' + i) * Math.PI * 2, r = 0.1 + hash(q.id, 'r' + i) * 0.55;
    const x = q.x + Math.cos(a) * r, y = q.y + Math.sin(a) * r, kind = hash(q.id, 'k' + i);
    if (kind < 0.45) S.flat(news, 0.4 + hash(q.id, 'w' + i) * 0.12, 0.55, x, y, z, a + jitter(q.id, 'y' + i, 0.6), 0.004);
    else if (kind < 0.75) S.flat(paper, 0.18, 0.24, x, y, z, a, 0.004);
    else S.cyl(can, 0.033, 0.033, 0.12, x, y, z + 0.001, 8);
  }
}

function roundelTex() {
  const c = canvas(128, 128), x = c.getContext('2d');
  x.clearRect(0, 0, 128, 128);
  x.fillStyle = '#e9e6da';
  x.beginPath();
  x.arc(64, 64, 60, 0, 7);
  x.fill();
  x.strokeStyle = '#8f1d18';
  x.lineWidth = 15;
  x.beginPath();
  x.arc(64, 64, 52, 0, 7);
  x.stroke();
  x.fillStyle = '#1d2a5c';
  x.beginPath();
  x.arc(64, 64, 36, 0, 7);
  x.fill();
  x.strokeStyle = '#8f1d18';
  x.lineWidth = 13;
  x.beginPath();
  x.moveTo(28, 100);
  x.lineTo(100, 28);
  x.stroke();
  return tex(c, false);
}

function signAt(S, ctx, q) {
  const z = ctx.surface(q.x, q.y), iron = S.mat('paint_iron', '#6f6d66');
  const t = ctx.toward(q.x, q.y, q.road), yaw = Math.atan2(t[0], -t[1]);
  const lean = jitter(q.id, 'lean', 0.012), top = z + 2.35;
  S.boxOn(S.mat('street_stone', '#8a877c'), 0.26, 0.08, 0.26, q.x, q.y, z);
  S.rod(iron, [q.x, q.y, z], [q.x + lean * 20, q.y, top], 0.035, 8);
  const face = S.texMat('roundel', roundelTex, { transparent: true, alphaTest: 0.4, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }, 'default');
  S.face(face, 0.5, 0.5, q.x + t[0] * 0.04, q.y + t[1] * 0.04, z + 2.12, yaw);
}

function bicycleAt(S, ctx, q, zAt) {
  const z = zAt == null ? ctx.surface(q.x, q.y) : zAt, yaw = q.yaw == null ? hash(q.id, 'yaw') * Math.PI * 2 : q.yaw;
  const iron = S.mat('paint_iron', pick(['#2a2c2b', '#3f4a44', '#5a3a2a'], q.id, 'c')), tyre = S.mat('default', '#171818'), chrome = S.mat('paint_iron', '#8a8f90'), guard = S.mat('paint_iron', '#2f3a33');
  const c = Math.cos(yaw), s = Math.sin(yaw);
  const L = (u, v) => [q.x + u * c - v * s, q.y + u * s + v * c];
  const at = (u, v, w) => {
    const p = L(u, v);
    return [p[0], p[1], z + w];
  };
  const wheel = (u) => {
    S.torus(tyre, 0.335, 0.028, q.x + u * c, q.y + u * s, z + 0.36, 0, yaw + Math.PI, 0);
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      S.rod(chrome, [q.x + u * c, q.y + u * s, z + 0.36], [q.x + u * c + Math.cos(a) * 0.31 * c, q.y + u * s + Math.cos(a) * 0.31 * s, z + 0.36 + Math.sin(a) * 0.31], 0.007, 4);
    }
    // a mudguard over the wheel, the way a 1990 upright bicycle has one on each
    S.torus(guard, 0.365, 0.018, q.x + u * c, q.y + u * s, z + 0.36, 0, yaw + Math.PI, Math.PI * 0.1, Math.PI * 0.8);
  };
  wheel(-0.55);
  wheel(0.55);
  const rear = at(-0.55, 0, 0.36), crank = at(0, 0, 0.32), seat = at(-0.13, 0, 0.88), head = at(0.42, 0, 0.88), front = at(0.55, 0, 0.36), bar = at(0.45, 0, 1.0);
  for (const [a, b] of [[rear, crank], [crank, seat], [seat, head], [head, front], [rear, seat], [head, crank]]) S.rod(iron, a, b, 0.018, 6);
  S.rod(chrome, bar, head, 0.014, 6);
  S.box(iron, 0.22, 0.055, 0.11, ...(L(-0.13, 0).concat([z + 0.92])), yaw, false);
  S.rod(chrome, at(0.45, -0.17, 1.0), at(0.45, 0.17, 1.0), 0.014, 6);
  S.cyl(chrome, 0.09, 0.09, 0.02, ...(L(0, 0).concat([z + 0.32])), 12);
  // a chain guard along the bottom frame and a prop stand down to the ground, so the bicycle stands on something
  S.box(guard, 0.36, 0.06, 0.02, ...(L(-0.3, 0.05).concat([z + 0.47])), yaw, false);
  S.rod(chrome, at(-0.42, 0.08, 0.36), at(-0.5, 0.22, 0.0), 0.012, 5);
}

function barrelAt(S, x, y, z, id) {
  const steel = S.mat('paint_iron', pick(['#3f5a6a', '#4a5a48', '#5a4a3a'], id, 'b')), hoop = S.mat('paint_iron', '#2a2c2b');
  const h = 0.88, r = 0.29;
  S.lathe(steel, [[0, 0], [r * 0.88, 0], [r * 0.95, 0.06], [r, 0.16], [r, 0.3], [r * 0.97, 0.42], [r, 0.55], [r, 0.0 + h - 0.14], [r * 0.94, h - 0.05], [r * 0.9, h], [0, h]], 20, x, y, z);
  for (const hh of [0.16, 0.44, 0.72]) S.cyl(hoop, r + 0.008, r + 0.008, 0.028, x, y, z + hh, 20);
  S.cyl(hoop, 0.045, 0.045, 0.025, x + 0.12, y, z + h - 0.02, 8);
  S.cyl(hoop, 0.03, 0.03, 0.02, x - 0.14, y, z + h - 0.02, 8);
}

function skipAt(S, ctx, x, y, yaw) {
  const z = ctx.surface(x, y), steel = S.mat('paint_iron', '#3f5a6a'), dark = S.mat('default', '#1c1e1d');
  const L = 3.5, W = 1.55, H = 1.05;
  S.boxOn(steel, L, H, W, x, y, z, yaw);
  // the top rim, the side ribs and the lifting lugs
  const c = Math.cos(yaw), s = Math.sin(yaw);
  for (const u of [-0.5, 0.5]) S.box(steel, L + 0.08, 0.09, 0.06, x + u * L * c, y + u * L * s, z + H + 0.02, yaw, false);
  for (const v of [-0.5, 0.5]) S.box(steel, 0.06, 0.09, W + 0.08, x - v * W * s, y + v * W * c, z + H + 0.02, yaw, false);
  for (let i = -4; i <= 4; i++) {
    const u = (i / 9) * L;
    S.box(steel, 0.06, H * 0.9, 0.05, x + u * c + (W / 2) * s, y + u * s - (W / 2) * c, z + H / 2, yaw, false);
    S.box(steel, 0.06, H * 0.9, 0.05, x + u * c - (W / 2) * s, y + u * s + (W / 2) * c, z + H / 2, yaw, false);
  }
  for (const u of [-0.42, 0.42]) for (const v of [-0.5, 0.5]) S.box(steel, 0.12, 0.2, 0.05, x + u * L * c - v * W * s, y + u * L * s + v * W * c, z + H + 0.03, yaw, false);
  S.boxOn(dark, L - 0.12, 0.08, W - 0.12, x, y, z + H - 0.1, yaw, false); // the load inside, in shadow
  S.box(steel, 0.5, 0.35, 0.35, x + 0.8 * c, y + 0.8 * s, z + H - 0.02, yaw); // a lump of rubble above the rim
}

function palletStack(S, x, y, z, id, yaw, n) {
  const wood = S.mat('street_timber', pick(['#8a7450', '#7a6446', '#6b563c'], id, 'p'));
  for (let i = 0; i < n; i++) {
    const zz = z + i * 0.145, rot = yaw + jitter(id, 'y' + i, 0.035) + (hash(id, 'q' + i) > 0.7 ? Math.PI / 2 : 0);
    const x2 = x + jitter(id, 'x' + i, 0.03), y2 = y + jitter(id, 'z' + i, 0.02), c = Math.cos(rot), s = Math.sin(rot);
    for (let k = -2; k <= 2; k++) S.box(wood, 0.1, 0.022, 1.2, x2 + k * 0.22 * c, y2 + k * 0.22 * s, zz + 0.13, rot, false);
    for (let k = -1; k <= 1; k++) S.box(wood, 1.2, 0.022, 0.1, x2 - k * 0.35 * s, y2 + k * 0.35 * c, zz + 0.022, rot, false);
    for (const u of [-0.5, 0, 0.5]) for (const v of [-0.35, 0.35]) S.box(wood, 0.145, 0.1, 0.145, x2 + u * c - v * s, y2 + u * s + v * c, zz + 0.07, rot, false);
  }
}

function tyreStack(S, x, y, z, id, n) {
  const rubber = S.mat('default', '#1a1b1c');
  for (let i = 0; i < n; i++) S.torus(rubber, 0.33, 0.09, x + jitter(id, 'x' + i, 0.03), y + jitter(id, 'y' + i, 0.03), z + 0.09 + i * 0.18, Math.PI / 2, 0, 0);
}

function barrierAt(S, ctx, x, y, yaw) {
  const z = ctx.surface(x, y), concrete = S.mat('street_stone', '#8f8c82');
  S.boxOn(concrete, 1.9, 0.18, 0.62, x, y, z, yaw);
  S.boxOn(concrete, 1.9, 0.62, 0.34, x, y, z + 0.18, yaw);
  S.box(concrete, 1.94, 0.06, 0.24, x, y, z + 0.82, yaw);
  for (const s of [-0.75, 0, 0.75]) S.box(concrete, 0.09, 0.06, 0.4, x + Math.cos(yaw) * s, y + Math.sin(yaw) * s, z + 0.83, yaw, false);
}

function cardboardBox(S, x, y, z, id, yaw) {
  const card = S.mat('street_timber', pick(['#9a7a4c', '#a88654', '#8a6f46'], id, 'c'));
  const w = 0.38 + hash(id, 'w') * 0.22, d = 0.32 + hash(id, 'd') * 0.16, h = 0.3 + hash(id, 'h') * 0.2;
  S.boxOn(card, w, h, d, x, y, z, yaw);
  S.box(S.mat('default', '#b8a47a'), w + 0.005, 0.02, 0.06, x, y, z + h, yaw, false);
  if (hash(id, 'open') > 0.6) S.box(card, w, 0.02, d * 0.6, x + Math.cos(yaw) * w * 0.3, y + Math.sin(yaw) * w * 0.3, z + h + 0.14, yaw + 0.5, false);
}

function landingClutter(S, ctx, list) {
  const z = 0.02; // the landing deck's top
  for (const it of list) {
    const id = 'landing:' + it.kind + ':' + it.x + ':' + it.y;
    if (it.kind === 'fish_boxes') {
      const n = 3 + Math.floor(hash(id, 'n') * 4);
      for (let i = 0; i < n; i++) fishBox(S, it.x + jitter(id, 'x' + i, 0.03), it.y + jitter(id, 'y' + i, 0.03), z + i * 0.25, id + i, it.yaw + jitter(id, 'r' + i, 0.05));
    } else if (it.kind === 'pots') for (let i = 0; i < 3; i++) lobsterPot(S, it.x + jitter(id, 'x' + i, 0.22), it.y + jitter(id, 'y' + i, 0.18), z + (i === 2 ? 0.18 : 0), id + i, it.yaw + i * 0.4);
    else if (it.kind === 'ropes') ropeCoil(S, it.x, it.y, z, id);
    else if (it.kind === 'net') netMound(S, it.x, it.y, z, id, it.yaw);
    else if (it.kind === 'pallets') palletStack(S, it.x, it.y, z, id, it.yaw, 4);
    else if (it.kind === 'crates') for (let i = 0; i < 2; i++) timberCrate(S, it.x, it.y + i * 0.02, z + i * 0.31, id + i, it.yaw);
    else if (it.kind === 'bicycle') bicycleAt(S, ctx, { x: it.x, y: it.y, id, yaw: it.yaw }, 0.02);
    else if (it.kind === 'tubs') for (let i = 0; i < 2; i++) tub(S, it.x + i * 0.7, it.y, z, id + i);
    else if (it.kind === 'tyres') tyreStack(S, it.x, it.y, z, id, 3 + Math.floor(hash(id, 'n') * 2));
    else if (it.kind === 'boxes') for (let i = 0; i < 2; i++) cardboardBox(S, it.x + i * 0.1, it.y + i * 0.12, z + i * 0.02, id + i, (it.yaw || 0) + i * 0.3);
  }
}

function lobsterPot(S, x, y, z, id, yaw) {
  const wood = S.mat('street_timber', pick(['#6b563c', '#7a6446'], id, 'l')), net = S.mat('street_net', '#3a3a30');
  const c = Math.cos(yaw), s = Math.sin(yaw);
  for (const u of [-0.24, 0.24]) for (const v of [-0.18, 0.18]) S.boxOn(wood, 0.045, 0.34, 0.045, x + u * c - v * s, y + u * s + v * c, z);
  for (const h of [0.02, 0.32]) for (const v of [-0.18, 0.18]) S.box(wood, 0.55, 0.035, 0.035, x - v * s, y + v * c, z + h, yaw, false);
  for (const h of [0.02, 0.32]) for (const u of [-0.24, 0.24]) S.box(wood, 0.035, 0.035, 0.42, x + u * c, y + u * s, z + h, yaw, false);
  S.boxOn(net, 0.5, 0.28, 0.36, x, y, z + 0.03, yaw, false);
  S.rod(S.mat('street_net', '#8a7a5a'), [x, y, z + 0.34], [x + 0.12 * c, y + 0.12 * s, z + 0.48], 0.012, 5);
}

function ropeCoil(S, x, y, z, id) {
  const rope = S.mat('street_net', pick(['#8a7a5a', '#6a5a42', '#7f7a64'], id, 'r'));
  for (let i = 0; i < 3; i++) S.torus(rope, 0.32 - i * 0.035, 0.03, x, y, z + 0.04 + i * 0.06, Math.PI / 2, hash(id, 'a' + i) * 3, 0);
  S.rod(rope, [x, y, z + 0.2], [x + 0.5, y + 0.3, z + 0.02], 0.02, 5);
}

function netMound(S, x, y, z, id, yaw) {
  const net = S.texMat('netting', netTex, { transparent: true, alphaTest: 0.3, side: THREE.DoubleSide }, 'street_net');
  const W = 3.2, D = 2.3;
  const g = new THREE.PlaneGeometry(W, D, 14, 10).rotateX(-Math.PI / 2);
  const p = g.attributes.position;
  // the net is draped over a catch, so its crown is high and its hem drops to the deck all round
  for (let i = 0; i < p.count; i++) {
    const u = p.getX(i) / (W / 2), v = p.getZ(i) / (D / 2), edge = Math.max(Math.abs(u), Math.abs(v));
    const crown = Math.max(0, 1 - edge * edge);
    p.setY(i, 0.045 + 0.34 * crown + 0.035 * Math.sin(u * 6 + hash(id, 's') * 6) * Math.cos(v * 5) + 0.02 * hash(id, 'n' + i));
  }
  g.computeVertexNormals();
  g.rotateY(yaw);
  g.translate(x, z, -y);
  S.add(net, g, false);
  // the rope hem and the floats that hold the net up
  const rope = S.mat('street_net', '#7a6a4c'), c = Math.cos(yaw), s = Math.sin(yaw);
  const H = (u, v, w) => [x + u * c - v * s, y + u * s + v * c, z + w];
  for (const [a, b] of [[H(-W / 2, -D / 2, 0.05), H(W / 2, -D / 2, 0.05)], [H(W / 2, -D / 2, 0.05), H(W / 2, D / 2, 0.05)], [H(W / 2, D / 2, 0.05), H(-W / 2, D / 2, 0.05)], [H(-W / 2, D / 2, 0.05), H(-W / 2, -D / 2, 0.05)]]) S.rod(rope, a, b, 0.016, 5);
  const float = S.mat('street_plastic', '#b4883a');
  for (let i = 0; i < 5; i++) S.lathe(float, [[0, 0], [0.055, 0], [0.075, 0.045], [0.055, 0.1], [0, 0.11]], 8, x + jitter(id, 'x' + i, 1.3), y + jitter(id, 'y' + i, 0.9), z + 0.02, 0);
}

// ---------- the main build ----------
export function buildStreet(root, ctx) {
  const { MAP, surface, inZone, toward } = ctx;
  const S = new Street();
  // the lamp's glass is an unlit material, outside the grime buckets
  S.mats.set('lamp_lens|#cfc7a8', new THREE.MeshBasicMaterial({ color: '#cfc7a8' }));
  const group = new THREE.Group();
  group.name = 'street furniture';
  root.add(group);
  const drop = MAP.quay_edges[0].drop_to_water_m;
  // the carriageway is kept clear: a prop that a person would not leave in the road is not put there (the
  // critique, point 7). Distance from a map point to each driven road's centre line, its own width.
  const segDist = (px, py, ax, ay, bx, by) => {
    const dx = bx - ax, dy = by - ay, l2 = dx * dx + dy * dy;
    const t = l2 ? Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / l2)) : 0;
    return Math.hypot(px - (ax + dx * t), py - (ay + dy * t));
  };
  const onRoad = (x, y, m = 0) => {
    for (const r of MAP.roads) {
      if (r.id !== 'quay_street' && r.id !== 'quay_road') continue;
      const half = ((r.built && r.built.carriageway_m) || r.width || 6) / 2;
      for (let i = 0; i < r.pts.length - 1; i++) if (segDist(x, y, r.pts[i][0], r.pts[i][1], r.pts[i + 1][0], r.pts[i + 1][1]) < half + m) return true;
    }
    return false;
  };

  // 1. lamps: the map's own places and heights; lanterns, plinths and arms in real geometry
  for (const c of MAP.lamp_columns) if (inZone(c.x, c.y)) lampColumn(S, ctx, c);

  // 2. bollards, rings and the ladders at the quay
  for (const b of MAP.bollards) if (inZone(b.x, b.y)) bollard(S, ctx, b);
  for (const q of MAP.quay_ladders) if (inZone(q.x, q.y)) quayLadder(S, ctx, Object.assign({ drop }, q));
  for (let e = 0; e < MAP.quay_edges.length; e++) {
    const [[ax, ay], [bx, by]] = MAP.quay_edges[e].pts;
    if (ay === by && by < 0) fenders(S, ctx, Math.max(-20, Math.min(ax, bx)), Math.min(188, Math.max(ax, bx)), by);
  }
  // ropes between the sea-edge mooring bollards that stand in the zone, sagging as they hang
  const moor = MAP.bollards.filter((b) => b.kind === 'mooring_bollard' && b.edge === 'edge_sea_west' && inZone(b.x, b.y)).sort((a, b) => a.x - b.x);
  for (let i = 0; i < moor.length - 1; i++) {
    const a = moor[i], b = moor[i + 1];
    if (b.x - a.x > 20) continue;
    const z = surface(a.x, a.y) + 0.6;
    const rope = S.mat('street_net', '#8a7a5a');
    const mid = [(a.x + b.x) / 2, (a.y + b.y) / 2, z - ROPE_SAG];
    S.rod(rope, [a.x, a.y, z], [mid[0], mid[1], mid[2]], 0.02, 5);
    S.rod(rope, [mid[0], mid[1], mid[2]], [b.x, b.y, surface(b.x, b.y) + 0.6], 0.02, 5);
  }
  // a guard rail at the quay edge near the landing, and the iron railings of the ginnel mouth
  guardRail(S, ctx, 29, 41, -7.5);
  guardRail(S, ctx, 132, 144, -7.5);
  // coils at a few bollards, as a working quay leaves them
  for (const b of moor.filter((q, i) => i % 3 === 0 && q.x > 88 && q.x < 150)) ropeCoil(S, b.x + 0.45, b.y - 0.35, surface(b.x, b.y), b.id);

  // 3. the phone boxes, pillar boxes, the bus stop, the bins and benches the map names
  for (const q of MAP.phone_boxes) if (inZone(q.x, q.y)) phoneBox(S, ctx, q);
  for (const q of MAP.street_furniture) {
    if (!inZone(q.x, q.y)) continue;
    if (q.kind === 'pillar_box') pillarBox(S, ctx, q);
    else if (q.kind === 'bus_stop') busStop(S, ctx, q);
    else if (q.kind === 'bench') bench(S, ctx, q);
    else if (q.kind === 'dustbin') dustbin(S, ctx, q);
    else if (q.kind === 'grit_bin') gritBin(S, ctx, q);
    else if (q.kind === 'fish_boxes') {
      for (let i = 0; i < 4; i++) fishBox(S, q.x, q.y + 0.02 * i, surface(q.x, q.y) + i * 0.25, q.id + i, 0.05 * i);
    }
  }

  // 4. the map's own loose props along Quay Street and the quay: every kind one generator, each at its written place
  for (const q of MAP.props.items) {
    if (!inZone(q.x, q.y) || !(q.road === 'quay_street' || q.road === 'quay_road')) continue;
    if (onRoad(q.x, q.y, -0.25)) continue; // a place written inside the carriageway is not dressed
    const z = surface(q.x, q.y), yaw = jitter(q.id, 'yaw', 0.5), kind = q.kind;
    if (kind === 'dustbin') dustbin(S, ctx, q);
    else if (kind === 'grit_bin') gritBin(S, ctx, q);
    else if (kind === 'bench') bench(S, ctx, q);
    else if (kind === 'sign') signAt(S, ctx, q);
    else if (kind === 'bicycle') bicycleAt(S, ctx, Object.assign({}, q));
    else if (kind === 'litter') litterAt(S, ctx, q);
    else if (kind === 'crates') {
      const n = 1 + Math.floor(hash(q.id, 'n') * 3);
      for (let i = 0; i < n; i++) {
        if (hash(q.id, 'm' + i) > 0.55) milkCrate(S, q.x + jitter(q.id, 'x' + i, 0.12), q.y + jitter(q.id, 'z' + i, 0.12), z + i * 0.29, q.id + i, yaw + jitter(q.id, 'r' + i, 0.3));
        else timberCrate(S, q.x + jitter(q.id, 'x' + i, 0.12), q.y + jitter(q.id, 'z' + i, 0.12), z + i * 0.31, q.id + i, yaw + jitter(q.id, 'r' + i, 0.3));
      }
    } else if (kind === 'fish_boxes') {
      const n = 2 + Math.floor(hash(q.id, 'n') * 4);
      for (let i = 0; i < n; i++) fishBox(S, q.x + jitter(q.id, 'x' + i, 0.04), q.y + jitter(q.id, 'z' + i, 0.04), z + i * 0.25, q.id + i, yaw + jitter(q.id, 'r' + i, 0.08));
    } else if (kind === 'tub') tub(S, q.x, q.y, z, q.id);
    // Saltline's cluster rule, one cluster of 2 to 5 small things every 8 to 12 m: a written place often brings a
    // companion or two beside it, seeded, set back toward the wall or the rail from the kerb, never into the road
    if (hash(q.id, 'cl') > 0.4 && kind !== 'litter' && kind !== 'bicycle') {
      const n = 1 + (hash(q.id, 'cn') > 0.55 ? 1 : 0);
      const t = toward(q.x, q.y, q.road);
      for (let i = 0; i < n; i++) {
        const away = 0.28 + hash(q.id, 'co' + i) * 0.52;
        const along = jitter(q.id, 'ca' + i, 0.4);
        const x = q.x - t[0] * away + t[1] * along;
        const y = q.y - t[1] * away - t[0] * along;
        if (!inZone(x, y) || onRoad(x, y)) continue;
        const cz = surface(x, y), ck = hash(q.id, 'ck' + i), cid = q.id + 'c' + i;
        if (ck < 0.25) tub(S, x, y, cz, cid);
        else if (ck < 0.45) fishBox(S, x, y, cz, cid, hash(cid, 'r') * 0.4);
        else if (ck < 0.62) timberCrate(S, x, y, cz, cid, hash(cid, 'r') * 0.8);
        else if (ck < 0.74) tyreStack(S, x, y, cz, cid, 2);
        else if (ck < 0.84) cardboardBox(S, x, y, cz, cid, hash(cid, 'r') * 0.8);
        else if (ck < 0.94) palletStack(S, x, y, cz, cid, hash(cid, 'r') * 0.3, 2);
        else milkCrate(S, x, y, cz, cid, hash(cid, 'r') * 0.8);
        if (kind === 'dustbin' || kind === 'bench') litterAt(S, ctx, { x, y, id: cid + 'lit' });
      }
    }
  }

  // 5. the quay landing's deck: the ferry's working clutter in four tight clusters at the edges, the middle
  //    left clear to walk and load (the critique, point 7: things grouped where they are used, no scatter)
  landingClutter(S, ctx, [
    // north rail, by the gangway: fish landed and stacked, a pot mending and a coil
    { kind: 'fish_boxes', x: 5.7, y: -9.1, yaw: 0.05 },
    { kind: 'fish_boxes', x: 8.9, y: -8.9, yaw: -0.04 },
    { kind: 'pots', x: 6.9, y: -10.3, yaw: 0.4 },
    { kind: 'ropes', x: 11.2, y: -9.3 },
    { kind: 'bicycle', x: 24.4, y: -9.3, yaw: Math.PI / 2 },
    // west rail: a net drying over pallets, tubs and a coil beneath it
    { kind: 'pallets', x: 5.6, y: -13.4, yaw: 0.08 },
    { kind: 'net', x: 5.9, y: -15.0, yaw: 0.12 },
    { kind: 'tubs', x: 5.3, y: -17.4 },
    { kind: 'ropes', x: 8.6, y: -17.7 },
    { kind: 'pots', x: 5.4, y: -19.2, yaw: 1.2 },
    // east rail: boxes and crates stacked out of the way, tyres and a net beside them
    { kind: 'fish_boxes', x: 24.8, y: -12.2, yaw: -0.06 },
    { kind: 'fish_boxes', x: 24.7, y: -16.3, yaw: 0.1 },
    { kind: 'crates', x: 23.7, y: -14.2, yaw: 0.2 },
    { kind: 'tyres', x: 24.8, y: -18.6 },
    { kind: 'net', x: 24.0, y: -20.9, yaw: -0.2 },
    // the south end, against the yard side: pallets, tubs, boxes, tyres and the last of the fish
    { kind: 'pallets', x: 7.0, y: -26.9, yaw: 0.05 },
    { kind: 'pallets', x: 10.3, y: -27.0, yaw: 0.5 },
    { kind: 'tubs', x: 13.4, y: -27.1 },
    { kind: 'boxes', x: 15.7, y: -27.0, yaw: -0.3 },
    { kind: 'tyres', x: 18.2, y: -27.1 },
    { kind: 'fish_boxes', x: 21.2, y: -27.0, yaw: 0.1 },
    { kind: 'crates', x: 23.7, y: -26.8, yaw: -0.1 },
    // mid-deck, one working spot where a net is mended beside a pot, and room round it to pass
    { kind: 'net', x: 13.8, y: -22.8, yaw: 0.6 },
    { kind: 'pots', x: 15.6, y: -23.7, yaw: 2.0 },
    { kind: 'ropes', x: 12.3, y: -24.3 },
  ]);

  // 6. works: a builder's skip on the east pavement by the builder's store, cones round it, pallets beside
  skipAt(S, ctx, 123.0, 46.4, 0.06);
  palletStack(S, 124.35, 44.6, surface(124.35, 44.6), 'works pallets', 0.2, 3);
  for (let i = 0; i < 3; i++) cone(S, 123.6 + i * 0.45, 48.2 - i * 0.3, surface(123.6 + i * 0.45, 48.2 - i * 0.3), 'works cone ' + i);
  barrelAt(S, 124.55, 47.5, surface(124.55, 47.5), 'works drum'); // a drum of water for the mixer, lid firm
  cardboardBox(S, 122.2, 45.2, surface(122.2, 45.2), 'works box', 0.3);

  // the quay apron's working clusters, set against the coping by the mooring bollards where a boat ties up
  const apron = (qx, qy) => {
    const qz = surface(qx, qy);
    for (let i = 0; i < 4; i++) fishBox(S, qx, qy + 0.01 * i, qz + i * 0.25, 'apron fish ' + qx + ':' + i, 0.03 * i);
    ropeCoil(S, qx + 0.85, qy + 0.2, qz, 'apron rope ' + qx);
    if (hash('apron' + qx, 'p') > 0.5) lobsterPot(S, qx + 1.35, qy + 0.3, qz, 'apron pot ' + qx, 0.6);
  };
  apron(91.9, -6.45);
  apron(108.1, -6.4);
  apron(136.9, -6.45);
  netMound(S, 100.6, -6.35, surface(100.6, -6.35), 'apron net west', 0.05);
  netMound(S, 145.4, -6.35, surface(145.4, -6.35), 'apron net east', -0.04);
  tub(S, 111.5, -6.5, surface(111.5, -6.5), 'apron tub');
  palletStack(S, 153.1, -6.35, surface(153.1, -6.35), 'apron pallets', 0.15, 2);

  // 7. the small dressing that makes a frame lived in, at written shop doors
  // milk crates stacked against the grocer's stallriser, not set out in a row
  for (let i = 0; i < 3; i++) milkCrate(S, 124.66 - i * 0.02, 43.38 + i * 0.015, surface(124.66, 43.38) + i * 0.29, 'grocer milk ' + i, 0.18 + i * 0.12);
  for (let i = 0; i < 2; i++) milkCrate(S, 124.28, 43.72 + i * 0.02, surface(124.28, 43.72) + i * 0.29, 'grocer milk b' + i, 0.5 + i * 0.1);
  const boardTex = S.texMat('teas', () => signTex('TEAS', 'HOME MADE', '#24312b', '#e8e4d4', 'round', 256, 256), { side: THREE.DoubleSide }, 'paint');
  const fishTex = S.texMat('fishboard', () => signTex('FISH', 'FRESH TODAY', '#1d2a5c', '#e8e4d4', 'slab', 256, 256), { side: THREE.DoubleSide }, 'paint');
  const aBoard = (tex, bx, by, ba) => {
    const z = surface(bx, by);
    S.boxOn(S.mat('street_timber', '#6b563c'), 0.6, 0.05, 0.5, bx, by, z, ba);
    for (const s of [-1, 1]) S.face(tex, 0.55, 0.8, bx + Math.cos(ba + Math.PI / 2) * s * 0.17, by + Math.sin(ba + Math.PI / 2) * s * 0.17, z + 0.5, ba + (s > 0 ? Math.PI / 2 : -Math.PI / 2));
    for (const u of [-0.28, 0.28]) S.boxOn(S.mat('street_timber', '#6b563c'), 0.05, 0.85, 0.05, bx + Math.cos(ba) * u - Math.sin(ba) * 0.22, by + Math.sin(ba) * u + Math.cos(ba) * 0.22, z + 0.05, ba);
  };
  aBoard(boardTex, 114.45, 43.1, -0.5);
  aBoard(boardTex, 52.5, 7.4, 2.4);
  aBoard(fishTex, 124.45, 14.5, 2.6);
  aBoard(boardTex, 115.9, 31.9, 1.7);
  // a few boxes left outside Mickey's door, and a bicycle against the front
  for (let i = 0; i < 3; i++) cardboardBox(S, 124.55 + i * 0.05, 9.0 + i * 0.45, surface(124.55, 9.0), 'mickey box ' + i, 0.2 + i * 0.5);
  bicycleAt(S, ctx, { x: 124.72, y: 11.6, id: 'mickey bike', yaw: Math.PI / 2 });
  tyreStack(S, 108.4, -6.35, surface(108.4, -6.35), 'quay tyres', 4);
  barrierAt(S, ctx, 122.6, 48.3, 0.12);
  // a public bench and a guard rail by the ginnel's mouth on the quay
  bench(S, ctx, { id: 'ginnel bench', x: 84.4, y: 6.1, road: 'quay_road' });
  // newspaper against the wall by Mickey's, and leaves in the gutters
  const news = S.texMat('news', paperTex, { side: THREE.DoubleSide }, 'default');
  for (const [nx, ny, na] of [[125.05, 8.6, 0.6], [114.95, 31.0, -0.4], [124.95, 25.0, 1.2]]) S.flat(news, 0.42, 0.56, nx, ny, surface(nx, ny), na, 0.006);
  const leaf = S.mat('street_timber', '#8a6a34');
  for (const [lx, ly, ln] of [[120.85, 0, 26], [119.15, 0, 18], [115.15, 0, 14], [124.85, 0, 12], [121.7, 4.6, 20], [121.7, -4.6, 16]]) {
    const vertical = lx === 120.85 || lx === 119.15 || lx === 115.15 || lx === 124.85;
    for (let i = 0; i < ln; i++) {
      const t = hash('leaf' + lx + ':' + ly, i), u = hash('leaf' + lx, 'u' + i);
      let x, y;
      if (vertical) {
        x = lx + jitter('leaf' + lx, 'x' + i, 0.35);
        y = 1 + u * 55;
      } else {
        x = 84 + u * 110;
        y = ly + jitter('leaf' + ly, 'y' + i, 0.45);
      }
      if (!inZone(x, y)) continue;
      S.flat(leaf, 0.05 + t * 0.04, 0.035 + t * 0.03, x, y, surface(x, y), t * 6, 0.003);
    }
  }

  // 8. drains, manholes and the worn double yellow: the road's own furniture
  const stain = S.texMat('stain', stainTex, { transparent: true, depthWrite: false, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }, 'default');
  const drainAt = (x, y) => {
    if (!inZone(x, y)) return;
    const z = surface(x, y), iron = S.mat('paint_iron', '#2a2c2b');
    S.boxOn(iron, 0.46, 0.02, 0.26, x, y, z - 0.005, 0, false);
    for (let i = -3; i <= 3; i++) S.box(S.mat('default', '#0e0f0e'), 0.035, 0.01, 0.2, x + i * 0.055, y, z + 0.006, 0, false);
    // the damp patch that gathers at the gully mouth and spreads into the crown of the camber
    S.flat(stain, 1.1 + hash('ds' + x, 'w') * 0.5, 0.7, x, y - Math.sign(y) * 0.5, z, hash('ds' + x, 'r') * 3, 0.005);
  };
  for (let x = 88; x <= 158; x += DRAIN_EVERY) for (const y of [-4.32, 4.32]) drainAt(x, y);
  for (let y = 6; y <= 50; y += DRAIN_EVERY) for (const x of [116.95, 123.05]) drainAt(x, y);
  for (const [x, y] of [[110, 0], [133, 0], [119.2, 21]]) {
    const z = surface(x, y), iron = S.mat('paint_iron', '#2f3332');
    S.cyl(iron, 0.31, 0.31, 0.015, x, y, z - 0.002, 20);
    S.torus(iron, 0.22, 0.012, x, y, z + 0.006, Math.PI / 2, 0, 0);
    S.torus(iron, 0.12, 0.01, x, y, z + 0.006, Math.PI / 2, 0, 0);
    S.flat(stain, 1.6, 1.2, x, y, z, hash('mh' + x, 'r') * 3, 0.004);
  }
  // oil and rain stains where a vehicle stands: under the works skip and the parked cars' line
  for (const [sx, sy, sw, sd] of [[123.0, 46.4, 2.6, 1.4], [123.7, 48.6, 1.2, 0.8], [121.6, 30.1, 1.4, 0.9], [118.3, 12.6, 1.3, 0.9], [121.9, 44.2, 1.1, 0.8]]) {
    if (inZone(sx, sy)) S.flat(stain, sw, sd, sx, sy, surface(sx, sy), hash('oil' + sx, 'r') * 3, 0.004);
  }
  const yel = S.texMat('yellow', yellowTex, { transparent: true, alphaTest: 0.3, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2, depthWrite: false }, 'default');
  const yellowRun = (verts, a, b) => {
    for (const off of [a, b]) {
      const pos = [], uv = [], idx = [];
      let n = 0;
      for (let v = 0; v < verts.length - 1; v++) {
        const p = verts[v], q = verts[v + 1];
        const dx = q[0] - p[0], dy = q[1] - p[1], len = Math.hypot(dx, dy), nx = -dy / len, ny = dx / len;
        if (len < 0.05) continue;
        const x0 = p[0] + nx * (off - YELLOW_W / 2), y0 = p[1] + ny * (off - YELLOW_W / 2);
        const x1 = p[0] + nx * (off + YELLOW_W / 2), y1 = p[1] + ny * (off + YELLOW_W / 2);
        pos.push([x0, y0, surface(x0, y0) + 0.007], [x1, y1, surface(x1, y1) + 0.007]);
        uv.push([0, 0], [1, 0]);
        if (n > 0) idx.push(n * 2 - 2, n * 2 - 1, n * 2, n * 2 - 1, n * 2 + 1, n * 2);
        n++;
      }
      if (idx.length) {
        const g = new THREE.BufferGeometry();
        g.setAttribute('position', new THREE.Float32BufferAttribute(pos.flatMap((p) => [p[0], p[2], -p[1]]), 3));
        g.setAttribute('uv', new THREE.Float32BufferAttribute(uv.flat(), 2));
        g.setIndex(idx);
        g.computeVertexNormals();
        S.add(yel, g, false);
      }
    }
  };
  // Quay Street's kerbs (west and east), and the Quay's north kerb, all worn
  yellowRun([[117.02, 4.5], [117.02, 16.2], [117.02, 26], [117.02, 50]], -0.07, -0.19);
  yellowRun([[122.98, 15.0], [122.98, 26], [122.98, 50]], 0.12, 0.24);
  yellowRun([[86, 4.32], [100, 4.32], [120, 4.32], [140, 4.32], [156, 4.32]], -0.075, -0.19);
  yellowRun([[86, -4.32], [120, -4.32], [156, -4.32]], 0.075, 0.19);

  // 9. parked cars by the vehicles home's own places: shapes and colours from its models, no badges
  const roadAt = (r, s) => {
    let d = 0;
    for (let i = 0; i < r.pts.length - 1; i++) {
      const [ax, ay] = r.pts[i], [bx, by] = r.pts[i + 1], len = Math.hypot(bx - ax, by - ay);
      if (s <= d + len || i === r.pts.length - 2) {
        const f = Math.min(1, Math.max(0, (s - d) / len));
        return { x: ax + (bx - ax) * f, y: ay + (by - ay) * f, dx: (bx - ax) / len, dy: (by - ay) / len };
      }
      d += len;
    }
    return null;
  };
  const colourOf = (id) => (VEHICLES.colours.find((c) => c.id === id) || { hex: '#7d8c9a' }).hex;
  const KIND = { saloon: 'saloon', hatch: 'hatch', small: 'hatch', estate: 'hatch', van: 'van' };
  const parked = new Set(VEHICLES.parked_places.map((p) => p.id));
  for (const car of VEHICLES.parked_cars) {
    const place = VEHICLES.parked_places.find((p) => p.id === car.place);
    if (!place || !parked.has(place.id) || !(place.road === 'quay_street' || place.road === 'quay_road')) continue;
    const road = MAP.roads.find((r) => r.id === place.road);
    if (!road) continue;
    const s = (place.s_from + place.s_to) / 2, at = roadAt(road, s);
    if (!at || !inZone(at.x, at.y)) continue;
    const signed = place.side === 'left' ? 1 : -1, nx = -at.dy * signed, ny = at.dx * signed;
    const width = (VEHICLES.models.find((m) => m.id === car.model) || {}).width_m || 1.7;
    const off = road.carriageway_m / 2 - KERB_GAP - width / 2;
    const x = at.x + nx * off, y = at.y + ny * off;
    const nose = place.heading === 'against_road' ? -1 : 1;
    const dirx = at.dx * nose, diry = at.dy * nose;
    const made = buildCar(KIND[(VEHICLES.models.find((m) => m.id === car.model) || {}).class] || 'hatch', colourOf(car.colour), {});
    made.g.position.set(x, surface(x, y), -y);
    made.g.rotation.y = Math.atan2(dirx, -diry);
    made.g.name = 'parked car ' + car.id;
    group.add(made.g);
  }

  S.flush(group);
  return group;
}
