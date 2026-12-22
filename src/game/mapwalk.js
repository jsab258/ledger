// Builds: 1.1.1 1.1.3 1.6.8 5.8.1 5.8.2 8.10 G24 verb:walk verb:use (A4, slice 1: Frank on foot on map.json's town).
// The walk's ground on the map's own frame, as the simulation reads it: where a man may stand, how high he stands,
// which building holds a point, which door he is at and where its room is, and the road or pavement ahead (the door's
// road cue, 9.13.3's experience pass). Map frame: x east, y north, metres; the drawing keeps world x = map x, world
// y = map y, world z = minus map y. Nothing here is a drawing and nothing here is a rule of its own: it reads
// data/map.json, data/rooms.json and data/ui-text.json (the same texts the spine bundles, so each travels once) and
// the kit's numbers from data/tune.json. It takes no clock and no chance (A1: the determinism lint reads this file).
import MAP_TEXT from '../../data/map.json' with { type: 'text' };
import ROOMS_TEXT from '../../data/rooms.json' with { type: 'text' };
import UI_TEXT from '../../data/ui-text.json' with { type: 'text' };
import WL from '../../harness/whitelist.json' with { type: 'json' };
import LABS from '../../data/labs.json' with { type: 'json' };
import { num, text as tuneText } from './data.js';

const MAP = JSON.parse(MAP_TEXT);
const ROOMS = JSON.parse(ROOMS_TEXT).rooms;
const UI = JSON.parse(UI_TEXT);
// A6 (8.11.3's depth audit): the districts present in the town, with their state, for the save. The home of the
// list is data/map.json; nothing in play changes a district's state yet, so the data's stands as it is.
export const districtStates = () => Object.fromEntries(MAP.districts.map((d) => [d.id, d.state]));
const K = (k) => num('kit.' + k);

export const ZONE = { x0: K('zone.x0_m'), x1: K('zone.x1_m'), y0: K('zone.y0_m'), y1: K('zone.y1_m') };
const inZone = (x, y) => x >= ZONE.x0 && x <= ZONE.x1 && y >= ZONE.y0 && y <= ZONE.y1;
const DEG_PER_PI = num('code.mapwalk.deg_per_pi');
const R10 = num('code.mapwalk.round_10');
const R1000 = num('code.mapwalk.round_1000');
const EDGES_MAX = num('code.mapwalk.edges_at_most');
const BRANCHES_MAX = num('code.mapwalk.branches_at_most');
const DOORWAYS_MAX = num('code.mapwalk.doorways_at_most');
const EDGE_STEP = num('code.mapwalk.edge_step_segments');
const tenth = (v) => Math.round(v * R10) / R10;
const degree = (a) => Math.round((a * DEG_PER_PI) / Math.PI);

// ---------- the lie of the land, as the drawing lays it (INV-23) ----------
const QS = MAP.roads.find((r) => r.id === 'quay_street');
const qsY0 = QS.pts[0][1],
  qsLen = QS.built.length_m,
  qsFlat = K('quay_street.flat_m'),
  qsTop = QS.pts[QS.pts.length - 1][1],
  qsTopZ = QS.z[QS.z.length - 1];
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const hill = (y) =>
  y <= qsY0 + qsLen
    ? clamp((y - qsY0 - qsFlat) / (qsLen - qsFlat), 0, 1) * QS.built.climb_m
    : QS.built.climb_m + (qsTopZ - QS.built.climb_m) * clamp((y - qsY0 - qsLen) / Math.max(Number.EPSILON, qsTop - qsY0 - qsLen), 0, 1);
const reach = (x) => clamp(1 - (Math.abs(x - QS.pts[0][0]) - K('hill.full_m')) / (K('hill.zero_m') - K('hill.full_m')), 0, 1);
function roadLevel(r, x, y, seg, f) {
  if (r.id === QS.id) return hill(y);
  if (Array.isArray(r.z)) {
    if (r.z.every((v) => v === 0)) return 0;
    return r.z[seg] + (r.z[seg + 1] - r.z[seg]) * f;
  }
  return hill(y) * reach(x);
}
const nearOn = (r, x, y) => {
  let best = { d: Infinity, seg: 0, f: 0 };
  for (let s = 0; s < r.pts.length - 1; s++) {
    const [ax, ay] = r.pts[s], [bx, by] = r.pts[s + 1];
    const l2 = (bx - ax) ** 2 + (by - ay) ** 2 || 1;
    const f = clamp(((x - ax) * (bx - ax) + (y - ay) * (by - ay)) / l2, 0, 1);
    const d = Math.hypot(x - ax - (bx - ax) * f, y - ay - (by - ay) * f);
    if (d < best.d) best = { d, seg: s, f };
  }
  return best;
};
// A way's made surface: its carriageway, its pavements (a kerb up) or, off every way, the made ground at 0.
export function groundAt(x, y) {
  let side = null;
  for (const r of MAP.roads) {
    const at = nearOn(r, x, y), d = at.d, half = r.carriageway_m / 2;
    const z = roadLevel(r, x, y, at.seg, at.f);
    if (d <= half) return z;
    const w = Math.max(r.left && r.left.width_m ? r.left.width_m : 0, r.right && r.right.width_m ? r.right.width_m : 0);
    if (d <= half + w && side == null)
      side = z + ((r.left && r.left.kind === 'pavement') || (r.right && r.right.kind === 'pavement') ? r.kerb_upstand_m || 0 : 0);
  }
  return side == null ? 0 : side;
}

// ---------- plots, rooms and their walls ----------
const inPoly = (x, y, poly) => {
  let c = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i], [xj, yj] = poly[j];
    if ((yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) c = !c;
  }
  return c;
};
const segDist = (x, y, ax, ay, bx, by) => {
  const l2 = (bx - ax) ** 2 + (by - ay) ** 2 || 1;
  const f = clamp(((x - ax) * (bx - ax) + (y - ay) * (by - ay)) / l2, 0, 1);
  return Math.hypot(x - ax - (bx - ax) * f, y - ay - (by - ay) * f);
};
export const polyDist = (x, y, poly) => {
  let d = Infinity;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) d = Math.min(d, segDist(x, y, poly[j][0], poly[j][1], poly[i][0], poly[i][1]));
  return inPoly(x, y, poly) ? -d : d;
};
const bbox = (poly) => {
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  for (const [x, y] of poly) {
    x0 = Math.min(x0, x); x1 = Math.max(x1, x);
    y0 = Math.min(y0, y); y1 = Math.max(y1, y);
  }
  return { x0, y0, x1, y1 };
};
export const BUILDINGS = new Map(); // plot id -> { id, outline, bb, rooms: [room ids] }
for (const p of MAP.plots) {
  if (!p.building) continue;
  BUILDINGS.set(p.id, { id: p.id, name: p.name, outline: p.outline, bb: bbox(p.outline), rooms: [] });
}
export const ROOM = new Map(); // room id -> rooms.json record
for (const r of ROOMS) {
  ROOM.set(r.id, r);
  const b = BUILDINGS.get(r.plot);
  if (b && r.floor === 0) b.rooms.push(r.id);
}
// A uniform grid so a step tests only the buildings near it.
const CELL = K('land.cell_m');
const grid = new Map();
const gkey = (cx, cy) => cx + ',' + cy;
for (const b of BUILDINGS.values()) {
  for (let cx = Math.floor((b.bb.x0 - CELL) / CELL); cx <= Math.floor((b.bb.x1 + CELL) / CELL); cx++)
    for (let cy = Math.floor((b.bb.y0 - CELL) / CELL); cy <= Math.floor((b.bb.y1 + CELL) / CELL); cy++) {
      const k = gkey(cx, cy);
      if (!grid.has(k)) grid.set(k, []);
      grid.get(k).push(b);
    }
}
function nearBuildings(x, y) {
  const out = grid.get(gkey(Math.floor(x / CELL), Math.floor(y / CELL)));
  return out || EMPTY;
}
const EMPTY = [];

// ---------- the street's things that stop a man or the camera ----------
export const THINGS = [];
const thing = (x, y, r, tall, kind) => THINGS.push({ x, y, r, tall, kind });
for (const c of MAP.lamp_columns) thing(c.x, c.y, K('walk.lamp_m'), true, 'lamp');
for (const q of MAP.bollards) thing(q.x, q.y, K('walk.bollard_m'), false, 'bollard');
for (const q of MAP.phone_boxes) thing(q.x, q.y, K('walk.phone_box_m'), true, 'phone box');
for (const q of MAP.street_furniture) {
  if (q.kind === 'pillar_box') thing(q.x, q.y, K('walk.pillar_box_m'), true, 'pillar box');
  else if (q.kind === 'dustbin') thing(q.x, q.y, K('walk.dustbin_m'), false, 'dustbin');
  else if (q.kind === 'bus_stop') thing(q.x, q.y, K('walk.bus_stop_m'), true, 'bus stop');
  else if (q.kind === 'bench') thing(q.x, q.y, K('walk.bench_m'), false, 'bench');
}
const thingGrid = new Map();
for (const t of THINGS) {
  const k = gkey(Math.floor(t.x / CELL), Math.floor(t.y / CELL));
  if (!thingGrid.has(k)) thingGrid.set(k, []);
  thingGrid.get(k).push(t);
}
const nearThings = (x, y) => thingGrid.get(gkey(Math.floor(x / CELL), Math.floor(y / CELL))) || EMPTY;
// B4f (Finish 3): does one of them stop a body of this radius here? (what is walked round: src/player.js stepRound)
export const thingWithin = (x, y, rad) => nearThings(x, y).some((t) => Math.hypot(x - t.x, y - t.y) < t.r + rad);

// ---------- the sea ----------
const SEA = MAP.water.find((w) => w.id === 'sea');
const LANDING = MAP.plots.find((p) => p.use === 'landing');
const onLanding = (x, y) => !!LANDING && inPoly(x, y, LANDING.outline);

// ---------- doors and rooms ----------
const bearingOf = (deg) => [Math.round(Math.sin((deg * Math.PI) / DEG_PER_PI) * R1000) / R1000, Math.round(Math.cos((deg * Math.PI) / DEG_PER_PI) * R1000) / R1000];
const doorText = new Map();
for (const d of (UI.prompts && UI.prompts.door_records) || []) if (d.place) doorText.set(d.place, d.text);
export const DOORS = WL.doors.map((d) => {
  const n = bearingOf(0);
  const text = doorText.get((MAP.plots.find((p) => p.id === d.building) || {}).place) || null;
  return { id: d.id, x: d.x, y: d.y, building: d.building, kind: d.kind, text };
});
// The room a door opens into: the ground-floor room of its building that the door stands on, or the nearest.
const doorRoom = new Map();
for (const d of DOORS) {
  const b = BUILDINGS.get(d.building);
  if (!b || !b.rooms.length) continue;
  const plot = MAP.plots.find((p) => p.id === d.building);
  const md = MAP.doors.find((q) => q.id === d.id);
  let n = [0, 0];
  if (md && Number.isFinite(md.facing)) {
    const f = bearingOf(md.facing);
    n = [-f[0], -f[1]]; // the door faces out; the room lies the other way
  }
  let best = null, bestD = Infinity;
  for (const rid of b.rooms) {
    const r = ROOM.get(rid);
    if (!r || !r.outline) continue;
    const d2 = polyDist(d.x + n[0] * K('door.inside_m'), d.y + n[1] * K('door.inside_m'), r.outline);
    if (d2 < bestD) { bestD = d2; best = r; }
  }
  if (best) doorRoom.set(d.id, { room: best.id, nx: n[0], ny: n[1], plot: plot ? plot.id : null });
}
export const doorById = new Map(DOORS.map((d) => [d.id, d]));
// B-221 (B2f; INV-24 "Enterable rooms: 1 (S01 Mickey's office; break-in rooms S12)"; the verifier's ruling on
// B-220): a door opens onto its ground-floor room only where that room's plot has a built inside, as data/tune.json
// kit.interiors lists them (the one owner of that fact). Every other door into a ground-floor room is locked while the
// kit leaves its plot out: its leaf is drawn shut as every street door's is, its prompt names it locked
// (data/ui-text.json prompt_tpl.door_locked) and pressing says so (prompts.rules.locked_default); it never puts him in
// the room. A plot the kit row adds later opens by itself; doors with no room stay as they were.
const BUILT_INSIDE = new Set(tuneText('kit.interiors').split(' ').filter(Boolean));
const LOCKED_TPL = ((UI.prompts && UI.prompts.templates) || []).find((q) => q.id === 'prompt_tpl.door_locked');
export const LOCKED_SAID = UI.prompts.rules.locked_default;
const lockedDoor = new Map(); // door id -> its prompt
for (const [id, e] of doorRoom) {
  if (BUILT_INSIDE.has(e.plot)) continue;
  const p = MAP.plots.find((q) => q.id === e.plot), name = (p && p.name) || roomName(e.room);
  const said = LOCKED_TPL.text.replace('{name}', name);
  lockedDoor.set(id, said.charAt(0).toUpperCase() + said.slice(1));
}
export const doorLocked = (id) => lockedDoor.has(id);
export const lockedPrompt = (id) => lockedDoor.get(id) || null;
// B3f (B-227; its Finish: "Mickey's stair not leading into an unbuilt dark flat (locked like B2f's doors)"): the town
// draws the ground-floor rooms of the plots kit.interiors lists and no other room (render/maptown.js interior() asks
// here). An inner door or a stair into any other room leads into nothing drawn, so it is locked as B-221's street doors
// are: its prompt names it locked, pressing says so, and it never takes him through. A room drawn later opens by itself.
export const roomBuilt = (id) => {
  const r = ROOM.get(id);
  return !!r && BUILT_INSIDE.has(r.plot) && r.floor === 0 && Array.isArray(r.outline);
};
export function lockedWayPrompt(name) {
  const said = LOCKED_TPL.text.replace('{name}', name);
  return said.charAt(0).toUpperCase() + said.slice(1);
}
// the last locked way he tried (the room it would have led into), for the walking lab's tried_locked goal; never saved
let lockedTried = null;
export function triedLocked(id) {
  lockedTried = id;
}
export const lastTriedLocked = () => lockedTried;
export function doorRoomOf(id) {
  const e = doorRoom.get(id);
  return e ? { room: e.room, x: doorById.get(id).x + e.nx * K('door.inside_m'), y: doorById.get(id).y + e.ny * K('door.inside_m') } : null;
}
export const roomExists = (id) => ROOM.has(id);
// PC2-2: the way into a room from its frame door (rooms.json frame_door), as [x, y] on the map; the room's furniture
// is laid out in that frame (w along the entry wall, d inward), as the renderer draws it
export function roomInward(roomId) {
  const r = ROOM.get(roomId), e = r && doorRoom.get(r.frame_door);
  return e ? [e.nx, e.ny] : [0, 1];
}
const roomToDoor = new Map();
for (const [id, e] of doorRoom) if (!roomToDoor.has(e.room)) roomToDoor.set(e.room, id);
export function doorOfRoom(roomId) {
  const id = roomToDoor.get(roomId);
  return id ? doorById.get(id) : null;
}
export function roomCentre(id) {
  const r = ROOM.get(id);
  if (!r || !Array.isArray(r.outline)) return null;
  const b = bbox(r.outline);
  return { x: (b.x0 + b.x1) / 2, y: (b.y0 + b.y1) / 2, k: r.room_kind || 'office' };
}
export function roomOutline(id) {
  const r = ROOM.get(id);
  return r && Array.isArray(r.outline) ? r.outline : null;
}
export function roomName(id) {
  const r = ROOM.get(id);
  return r ? r.name : null;
}

// ---------- what is written on the street: the fascias and the name plates (the door's places cue) ----------
export const SIGNS = [];
for (const p of MAP.plots) {
  if (!p.building || !p.name) continue;
  const r = MAP.roads.find((q) => q.id === p.street);
  const b = bbox(p.outline);
  let best = { d: Infinity, x: (b.x0 + b.x1) / 2, y: (b.y0 + b.y1) / 2 };
  if (r) {
    for (let i = 0, j = p.outline.length - 1; i < p.outline.length; j = i++) {
      const mx = (p.outline[i][0] + p.outline[j][0]) / 2,
        my = (p.outline[i][1] + p.outline[j][1]) / 2;
      const d = nearOn(r, mx, my).d;
      if (d < best.d) best = { d, x: mx, y: my };
    }
  }
  SIGNS.push({ text: p.name.toUpperCase(), x: best.x, y: best.y });
}
export const PLATES = MAP.name_plates.map((q) => ({ text: q.text, x: q.x, y: q.y }));

// ---------- B2: the driving lab's solid world in the map's own frame ----------
// The Driving yard drives in map.json's frame (x east, y north): its solids are every plot's outline box, the map's
// water (the sea and the Old Basin), the map's edge, and the street's things (lamp columns, bollards, boxes, bins,
// benches, stops). Pure readers of the same map.json and tune rows the walk uses; the story's own driving keeps its
// own town in src/map.js.
export const LAB_SOLIDS = MAP.plots.map((p) => {
  const b = bbox(p.outline);
  return { cx: (b.x0 + b.x1) / 2, cz: (b.y0 + b.y1) / 2, hx: (b.x1 - b.x0) / 2, hz: (b.y1 - b.y0) / 2, x0: b.x0, x1: b.x1, z0: b.y0, z1: b.y1 };
});
// PC2-2: the Driving yard's barrier walls (labs.json drive_yard.yard.barrier), on the yard's own edge, inside it
export function yardBarriers(Y = LABS.drive_yard.yard) {
  const b = Y.barrier, out = [];
  if (!b) return out;
  for (const side of b.sides.split(' ')) {
    const t = b.thick_m;
    if (side === 'east') out.push({ x0: Y.x1 - t, x1: Y.x1, y0: Y.y0, y1: Y.y1 });
    else if (side === 'west') out.push({ x0: Y.x0, x1: Y.x0 + t, y0: Y.y0, y1: Y.y1 });
    else if (side === 'north') out.push({ x0: Y.x0, x1: Y.x1, y0: Y.y1 - t, y1: Y.y1 });
    else if (side === 'south') out.push({ x0: Y.x0, x1: Y.x1, y0: Y.y0, y1: Y.y0 + t });
  }
  return out;
}
// B4f (Finish 7): the fence round the Driving yard's ground (labs.json drive_yard.bounds), drawn where the land would end
// in nothing: each length as a box on the map, for the drawing, the cab and the walk alike
const BOUNDS = LABS.drive_yard.bounds;
export const QUAY_Y = MAP.quay_edges[0].pts[0][1]; // the sea quay's edge, where the ground ends at the water (render/standing.js)
export function boundsFence() {
  const f = BOUNDS.fence, t = f.thick_m / 2;
  return [f.west, f.north, f.east].map(([[ax, ay], [bx, by]]) => ({ x0: Math.min(ax, bx) - t, x1: Math.max(ax, bx) + t, y0: Math.min(ay, by) - t, y1: Math.max(ay, by) + t }));
}
for (const w of [...yardBarriers(), ...boundsFence()]) LAB_SOLIDS.push({ cx: (w.x0 + w.x1) / 2, cz: (w.y0 + w.y1) / 2, hx: (w.x1 - w.x0) / 2, hz: (w.y1 - w.y0) / 2, x0: w.x0, x1: w.x1, z0: w.y0, z1: w.y1 });
export const LAB_POSTS = THINGS.map((t) => ({ x: t.x, z: t.y }));
export function labBlocked(x, y, rad = K('walk.lamp_m')) {
  const fp = MAP.footprint;
  if (x < fp.x[0] || x > fp.x[1] || y > fp.y[1] || y < MAP.quay_edges[0].pts[0][1]) return true;
  for (const w of MAP.water) if (inPoly(x, y, w.poly) && !onLanding(x, y)) return true;
  for (const b of LAB_SOLIDS) if (x > b.x0 - rad && x < b.x1 + rad && y > b.z0 - rad && y < b.z1 + rad) return true;
  for (const t of THINGS) if (Math.hypot(x - t.x, y - t.y) < t.r + rad) return true;
  return false;
}
// ---------- the walk ----------
// wide (B4f, Finish 7): in the Driving yard the walk's ground is the cab's (labs.json drive_yard.bounds), so a man who gets
// out of the cab where it brought him is never outside his own ground, unable to take a step any way
const inBounds = (x, y, rad) => x > BOUNDS.x0 + rad && x < BOUNDS.x1 - rad && y > BOUNDS.y0 && y < BOUNDS.y1 - rad;
export function blocked(x, y, rad, wide = false) {
  if (wide ? !inBounds(x, y, rad) && !inZone(x, y) : !inZone(x, y)) return true;
  if (wide) {
    for (const w of MAP.water) if (inPoly(x, y, w.poly) && !onLanding(x, y)) return true;
  } else if (SEA && inPoly(x, y, SEA.poly) && !onLanding(x, y)) return true;
  for (const b of nearBuildings(x, y)) if (polyDist(x, y, b.outline) < rad) return true;
  for (const t of nearThings(x, y)) if (Math.hypot(x - t.x, y - t.y) < t.r + rad) return true;
  return false;
}
// A room's own walls: inside its outline, clear of the sides. Its things are not walked through (a box each).
export function blockedInRoom(id, x, y, rad) {
  const r = ROOM.get(id);
  if (!r || !r.outline) return true;
  if (polyDist(x, y, r.outline) > -rad) return true;
  for (const o of r.objects || []) {
    if (!o.w || !o.d) continue;
    if (Math.abs(x - o.x) < o.w / 2 + rad && Math.abs(y - o.y) < o.d / 2 + rad) return true;
  }
  return false;
}
function roomAt(x, y, rad = 0) {
  for (const r of ROOMS) {
    if (r.floor !== 0 || !Array.isArray(r.outline)) continue;
    if (polyDist(x, y, r.outline) <= -rad) return r.id;
  }
  return null;
}

// ---------- what a player sees ahead: the road cue (the door reports it, never a position) ----------
const wrap = (a) => {
  while (a > Math.PI) a -= 2 * Math.PI;
  while (a < -Math.PI) a += 2 * Math.PI;
  return a;
};
const bearingTo = (x, y, tx, ty) => Math.atan2(tx - x, ty - y);
export function roadAhead(x, y, yaw, screenOf) {
  const sense = K('road.sense_m');
  const drivable = MAP.roads.filter((r) => r.drivable);
  let nearest = null,
    nearestD = Infinity;
  for (const r of drivable) {
    const at = nearOn(r, x, y);
    if (at.d < nearestD) { nearestD = at.d; nearest = r; }
  }
  // the edges of the way under or nearest him, ahead: its centre line sampled and drawn to the screen
  const edges = [];
  if (nearest) {
    const here = nearOn(nearest, x, y);
    let last = null;
    for (let s = 1; s <= EDGES_MAX; s++) {
      const t = Math.min(1, here.f + s / Math.max(1, nearest.pts.length - 1) / EDGE_STEP);
      const seg = Math.min(nearest.pts.length - 2, here.seg + Math.floor((here.f + s / EDGE_STEP) % 1));
      const [ax, ay] = nearest.pts[here.seg], [bx, by] = nearest.pts[here.seg + 1];
      const f = Math.min(1, here.f + s / EDGE_STEP);
      const px = ax + (bx - ax) * f, py = ay + (by - ay) * f;
      const at = screenOf(px, groundAt(px, py), py);
      if (at && last) edges.push({ from: last, to: at });
      if (at) last = at;
      if (f >= 1) break;
    }
  }
  // the drivable ways near him besides the one he stands on, nearest first, as their bearing in his view
  const branches = [];
  for (const r of drivable) {
    if (r === nearest) continue;
    const at = nearOn(r, x, y);
    if (at.d > sense) continue;
    const [ax, ay] = r.pts[at.seg], [bx, by] = r.pts[at.seg + 1];
    const px = ax + (bx - ax) * at.f, py = ay + (by - ay) * at.f;
    branches.push({ d: at.d, screenAngleDeg: degree(wrap(bearingTo(x, y, px, py) - yaw)) });
  }
  branches.sort((a, b) => a.d - b.d);
  const doorways = [];
  for (const d of DOORS) {
    const dd = Math.hypot(d.x - x, d.y - y);
    if (dd > sense) continue;
    const at = screenOf(d.x, groundAt(d.x, d.y), d.y);
    if (at) doorways.push({ d: dd, at });
  }
  doorways.sort((a, b) => a.d - b.d);
  return {
    mode: 'foot',
    edges: edges.slice(0, EDGES_MAX),
    branches: branches.slice(0, BRANCHES_MAX).map((b) => ({ screenAngleDeg: b.screenAngleDeg })),
    obstacles: [],
    doorways: doorways.slice(0, DOORWAYS_MAX).map((q) => ({ at: q.at })),
  };
}

// the camera keeps clear of the same walls and posts (1.1.2: never inside a wall, body or car)
// PC2-2 (17 Dec): the yards' walls (every plot that is not a building or the landing is walled on its outline, a gap
// at each of its gates; render/maptown.js yard) keep the camera out too: it stood behind them, looking at a wall
const GATE_HALF = K('yard.gate_m') / 2;
const yardEdges = new Map();
for (const p of MAP.plots) {
  if (p.building || p.use === 'landing' || !Array.isArray(p.outline)) continue;
  const gates = MAP.doors.filter((d) => d.plot === p.id);
  p.outline.forEach((a, i) => {
    const c = p.outline[(i + 1) % p.outline.length], e = { a, c, gates };
    const x0 = Math.min(a[0], c[0]), x1 = Math.max(a[0], c[0]), y0 = Math.min(a[1], c[1]), y1 = Math.max(a[1], c[1]);
    for (let cx = Math.floor((x0 - CELL) / CELL); cx <= Math.floor((x1 + CELL) / CELL); cx++)
      for (let cy = Math.floor((y0 - CELL) / CELL); cy <= Math.floor((y1 + CELL) / CELL); cy++) {
        const k = gkey(cx, cy);
        if (!yardEdges.has(k)) yardEdges.set(k, []);
        yardEdges.get(k).push(e);
      }
  });
}
function nearYardWall(x, y, margin) {
  for (const { a, c, gates } of yardEdges.get(gkey(Math.floor(x / CELL), Math.floor(y / CELL))) || EMPTY) {
    const dx = c[0] - a[0], dy = c[1] - a[1], l2 = dx * dx + dy * dy;
    if (!l2) continue;
    const f = Math.max(0, Math.min(1, ((x - a[0]) * dx + (y - a[1]) * dy) / l2)), qx = a[0] + dx * f, qy = a[1] + dy * f;
    if (Math.hypot(x - qx, y - qy) >= margin) continue;
    if (gates.some((g) => Math.hypot(g.x - qx, g.y - qy) < GATE_HALF)) continue;
    return true;
  }
  return false;
}
export function cameraBlocked(x, y, margin) {
  for (const b of nearBuildings(x, y)) if (polyDist(x, y, b.outline) < margin) return true;
  if (nearYardWall(x, y, margin)) return true;
  for (const t of nearThings(x, y)) if (t.tall && Math.hypot(x - t.x, y - t.y) < t.r + margin) return true;
  return false;
}
