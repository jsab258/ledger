// Builds: 4.1.1 4.1.5 4.2.1 4.3.1 5.3.1 D19 INV-22 INV-23 INV-24 (A4a, Quay Street from the map); 5.12.1 5.12.3
// 5.12.5 5.12.8 (LOOK-1: the whole look in one pass, as F01 draws the street).
// The town drawn from data/map.json on its plots and road plan, in the map's own frame as the harness reads it:
// world x = map x (east), world y = map z (up), world z = minus map y (north is world -z). That is a quarter turn of
// the map, never its mirror image: every helper below takes map places and turns them, so lettering reads true and
// left stays left (the verifier's ruling of 9 Dec on B-070). Doors come only from harness/whitelist.json
// (each drawn once, marked userData.ledgerDoor with its whitelist id); rooms and their furniture from data/rooms.json;
// the kit's measures from data/tune.json (group kit, each row with its src); the authored fronts, their names and
// colours from data/street-dress.json fronts; every tone and material row from data/look.json.
// LOOK-1: the fronts are F01's generators (fronts.js) on each plot, one builder a plot, so each plot keeps its own
// meshes (the harness counts a place as drawn by them); the materials are the patched standard ones (grime.js) on
// F01's baked tiles and one label sheet (bake.js); the ground carries the gutter share in its vertices, kerb stones
// laid one by one, a cope of single stones; the lamps' pools are baked into one map for the night.
// Nothing here is simulation: it reads no clock and no chance.
import { grimeBake, grimed, calibrate, SKY_GLSL } from './grime.js';
import { dressStreet, dustbin, bench } from './dress.js';
import { parkCars } from './parkedcars.js';
import { lookNum, lookHex, lookFinish } from './look.js';
import { bakeTextures, Sheet } from './bake.js';
import { makeFronts } from './fronts.js';
import { Dresser, rng, strSeed, hex, mulc, mixc, WHITE } from './dressbuilder.js';
import { worldFont } from './faces.js';
import { THREE, U, canvas, tex, wallBox, bevelBoxG, bevelCylG, mergeGeometries } from './core.js';
// The plan and the rooms come as their texts and are read here, on the drawing's own side (the data spine offers
// presentation nothing of its own): the same two texts the spine bundles, so the page carries each once, and each
// is parsed when the town is built.
import MAP_TEXT from '../../data/map.json' with { type: 'text' };
import ROOMS_TEXT from '../../data/rooms.json' with { type: 'text' };
import { num } from '../game/data.js';
import TUNE from '../../data/tune.json' with { type: 'json' };
import WL from '../../harness/whitelist.json' with { type: 'json' };
import DRESS from '../../data/street-dress.json' with { type: 'json' };

const K = (k) => num('kit.' + k);
// 5.12.5 (rounded edges): the bevel, and the least size a piece must have every way to take it (data/look.json)
const RELIEF = lookNum('look.brick_relief');
const BEVEL_M = lookNum('look.bevel_m'),
  BEVEL_MIN_M = BEVEL_M * lookNum('look.bevel_min_side_bevels');
// C5b (B-156): the made ground's cell, and how far a span's strip reaches past its footway (data/look.json)
const MADE_CELL_M = lookNum('look.made_ground_cell_m'),
  SPAN_EDGE_M = lookNum('look.span_edge_m');
// A text row of the kit (which streets are built, which rooms have an inside), read here on the drawing's own side
// from the same data/tune.json the game's reader holds: the drawing calls nothing under src/game that the game
// itself does not call.
const KT = (k) => {
  const row = TUNE.numbers.find((n) => n.key === 'kit.' + k);
  if (!row || typeof row.value !== 'string') throw new Error('data/tune.json holds no text called kit.' + k);
  return row.value;
};
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const hash = (s, salt = '') => {
  let h = 2166136261;
  for (const ch of s + salt) {
    h ^= ch.charCodeAt(0);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0) / 4294967296;
};
const pickBy = (list, s, salt) => list[Math.floor(hash(s, salt) * list.length) % list.length];
const SHOPS = new Set(['cab_office', 'fishmonger', 'pawnbroker', 'empty_shop', 'launderette', 'grocer', 'ship_chandler', 'newsagent', 'ironmonger', 'tea_room', 'caff', 'coin_shop', 'second_hand_shop', 'chip_shop', 'shop_shuttered']);
const HOUSES = new Set(['home', 'boarding_house']);
// the fascia paints a shop takes when the data authors none for it: ground and letters
const FASCIAS = [['#1d2a5c', '#f3e9c6'], ['#5a1f1a', '#e9c96a'], ['#27402f', '#efe6c8'], ['#e8e2d0', '#1f4a6b'], ['#2b6f7c', '#fff6da'], ['#3a3a38', '#e6dcc0'], ['#6f4f1c', '#f4ecd2']];
const WALLS = ['brick_red', 'brick_brown', 'brick_red', 'brick_buff'];
// the kit's measures the fronts are built from, by their own keys
const KIT = Object.fromEntries(['shopfront.pier_m', 'shopfront.riser_m', 'shopfront.head_m', 'door.width_m', 'door.height_m', 'window.width_m', 'window.height_m', 'roof.pitch_deg', 'yard.wall_m', 'yard.gate_m'].map((k) => [k, K(k)]));
const FRONTS = Object.fromEntries((DRESS.fronts || []).map((f) => [f.id, f]));
// ---------- geometry (map x, map y, height) ----------
const quad = (w, h, x, y, z, nx, ny) => {
  const g = new THREE.PlaneGeometry(w, h);
  g.rotateY(Math.atan2(nx, -ny)); // the face looks along (nx, ny) on the map; seen from there its left is on the left
  g.translate(x, z, -y);
  return g;
};
const box = (sx, sy, h, x, y, z0) => {
  const g = new THREE.BoxGeometry(sx, h, sy);
  g.translate(x, z0 + h / 2, -y);
  return g;
};
// 5.12.5 (rounded edges): a piece that stands free (a coping, a roof slab, a post, a bench, a bin, a lamp column)
// and is at least three bevels across every way has its edges cut back by the bevel so they catch light. A thinner
// piece (a rail, a pane, a mat) keeps its sharp edges, and so does a piece that meets its neighbours flush (a wall
// built of lengths, a building's shell): box() and a plain tbox() stay sharp.
const beveled = (...sides) => Math.min(...sides) >= BEVEL_MIN_M;
const bbox = (sx, sy, h, x, y, z0) => {
  if (!beveled(sx, sy, h)) return box(sx, sy, h, x, y, z0);
  const g = bevelBoxG(sx, h, sy, BEVEL_M);
  g.translate(x, z0 + h / 2, -y);
  return g;
};
// bevel: true for a piece that stands free (a cope, a shed); a building's shell meets its neighbours flush and takes none
const tbox = (sx, sy, h, x, y, z0, tile, bevel) => wallBox(sx, h, sy, x, z0 + h / 2, -y, tile, bevel && beveled(sx, sy, h) ? BEVEL_M : 0);
const cyl = (r0, r1, h, x, y, z0, seg = 10) => {
  const g = beveled(2 * r0, 2 * r1, h) ? bevelCylG(r0, r1, h, seg, BEVEL_M) : new THREE.CylinderGeometry(r0, r1, h, seg);
  g.translate(x, z0 + h / 2, -y);
  return g;
};
const flat = (x0, y0, x1, y1, z, tile = 2) => {
  const g = new THREE.PlaneGeometry(x1 - x0, y1 - y0);
  g.rotateX(-Math.PI / 2);
  g.translate((x0 + x1) / 2, z, -(y0 + y1) / 2);
  const uv = g.attributes.uv, p = g.attributes.position;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, p.getX(i) / tile, p.getZ(i) / tile);
  return g;
};
// a free mesh from points [x, y, z] (map frame), its uvs and triangles. The triangles are listed as they turn seen
// from below or behind on the map (as this file first wrote them), so each is taken the other way round here.
const shape = (pts, uvs, idx) => {
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pts.flatMap((p) => [p[0], p[2], -p[1]]), 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uvs.flat(), 2));
  const turned = [];
  for (let i = 0; i < idx.length; i += 3) turned.push(idx[i], idx[i + 2], idx[i + 1]);
  g.setIndex(turned);
  g.computeVertexNormals();
  return g;
};
function put(parent, geos, material, name) {
  const list = geos.filter(Boolean);
  if (!list.length) return null;
  // 5.12.5: every piece carries its grime bake before it is merged (ground surfaces take no foot band)
  for (const g of list) {
    grimeBake(g, !material.userData.ground);
    // a material that reads its colour from the vertices needs one in every piece (a builder's piece has its own)
    if (material.vertexColors && !g.attributes.color) g.setAttribute('color', new THREE.BufferAttribute(new Float32Array(g.attributes.position.count * 3).fill(1), 3));
  }
  let g = list[0];
  if (list.length > 1) {
    // pieces of different makes are merged by what they share
    // (ground pieces keep their gutter share through the merge: a piece that carries none takes none)
    if (material.userData.ground && list.some((q) => q.attributes.aux)) for (const q of list) if (!q.attributes.aux) q.setAttribute('aux', new THREE.BufferAttribute(new Float32Array(q.attributes.position.count), 1));
    const keep = ['position', 'normal', 'uv', 'color', 'aGrime', 'aux'].filter((k) => list.every((q) => q.attributes[k]));
    for (const q of list) for (const k of Object.keys(q.attributes)) if (!keep.includes(k)) q.deleteAttribute(k);
    const allIdx = list.every((q) => q.index), flat = allIdx ? list : list.map((q) => (q.index ? q.toNonIndexed() : q));
    g = mergeGeometries(flat, false);
  }
  const m = new THREE.Mesh(g, material);
  m.name = name || '';
  // LOOK-F01-SUN: every solid piece casts and takes the key's shadow; see-through layers and the ground cast none
  m.castShadow = !material.transparent && !material.userData.ground && material.userData.cast !== false;
  m.receiveShadow = !material.transparent && material.userData.receive !== false;
  if (material.userData.order) m.renderOrder = material.userData.order;
  parent.add(m);
  return m;
}
function rankTex(word, from) {
  // `from`: the share of the strip's width, from its kerb side, that lies on a pavement and takes no paint
  const H = 128, c = canvas(512, H), x = c.getContext('2d'), y0 = Math.round(from * H) + 6, h = H - 6 - y0;
  x.strokeStyle = 'rgba(214,190,70,0.85)';
  x.lineWidth = 6;
  x.setLineDash([26, 10]);
  x.strokeRect(6, y0, 500, h);
  x.setLineDash([]);
  x.fillStyle = 'rgba(214,190,70,0.8)';
  x.font = worldFont('plain', Math.round(h * 0.62));
  x.textAlign = 'center';
  x.textBaseline = 'middle';
  x.fillText(word, 256, y0 + h / 2 + 2);
  return tex(c, false);
}

function faceTex(kind) {
  const c = canvas(256, 128), x = c.getContext('2d');
  if (kind === 'board') {
    x.fillStyle = '#24312b';
    x.fillRect(0, 0, 256, 128);
    x.strokeStyle = 'rgba(232,230,214,0.75)';
    x.lineWidth = 2;
    for (let r = 0; r < 5; r++) {
      x.beginPath();
      for (let i = 0; i <= 22; i++) x.lineTo(14 + i * 10.4, 22 + r * 21 + Math.sin(i * 1.7 + r * 2.3) * 3 * ((i + r) % 3 ? 1 : 0.2));
      x.stroke();
    }
    x.strokeStyle = '#6b5236';
    x.lineWidth = 8;
    x.strokeRect(4, 4, 248, 120);
  } else if (kind === 'noticeboard') {
    x.fillStyle = '#a07f4f';
    x.fillRect(0, 0, 256, 128);
    const papers = [[14, 12, 70, 96, '#e9e4d2'], [92, 10, 54, 40, '#d9d3b8'], [92, 58, 60, 56, '#efe9d6'], [160, 14, 82, 50, '#e2ddc8'], [166, 72, 60, 44, '#cfd6c9']];
    for (const [px, py, pw, ph, col] of papers) {
      x.fillStyle = col;
      x.fillRect(px, py, pw, ph);
      x.fillStyle = 'rgba(40,40,40,0.5)';
      for (let l = 0; l < Math.floor(ph / 9) - 1; l++) x.fillRect(px + 5, py + 7 + l * 9, pw - 10 - ((l * 7) % 15), 2);
    }
  } else if (kind === 'radio') {
    // a base station set: a speaker's slats, a lit tuning scale, a row of three knobs and a switch
    x.fillStyle = '#2b2e2c';
    x.fillRect(0, 0, 256, 128);
    x.fillStyle = '#15171a';
    for (let i = 0; i < 9; i++) x.fillRect(16, 18 + i * 10, 96, 5);
    x.fillStyle = '#d9cf9a';
    x.fillRect(132, 22, 108, 26);
    x.fillStyle = '#3a2a1c';
    for (let i = 0; i < 12; i++) x.fillRect(138 + i * 8.6, 28, 1.5, i % 3 ? 8 : 14);
    x.fillStyle = '#a02a20';
    x.fillRect(196, 24, 2, 22);
    x.fillStyle = '#8f8a78';
    for (const dx of [146, 180, 214]) {
      x.beginPath();
      x.arc(dx, 88, 11, 0, 7);
      x.fill();
    }
    x.fillStyle = '#15171a';
    for (const dx of [146, 180, 214]) x.fillRect(dx - 1, 78, 2, 10);
    x.fillStyle = '#7a2a24';
    x.fillRect(228, 104, 14, 8);
  } else {
    x.fillStyle = '#d6d0bc';
    x.fillRect(0, 0, 256, 128);
  }
  return tex(c, false);
}

// lamps: every lantern's place (map frame) with its ground's height. sheltered: 5.12.1's sheltered boxes (map frame).
// shopLights: the glass of each shop lit by night. smokes: where each lit fire's smoke starts. mats: the materials by name.
export const mapTown = { root: null, doors: new Map(), places: new Map(), glassAt: null, lamps: [], sheltered: [], shopLights: [], smokes: [], smokeTone: null, mats: null, sheet: null, glassEnv: null };

// The town on its plots. `offset` is where the caller keeps this group so that it stands in the map's frame;
// `renderer`, when given, takes the one picture of the street that the office's plate glass reflects (4.3.1).
// glass that reflects the street's picture: the picture is taken by day, so its share fades as night comes on
function fadeGlassByNight(mesh, glass) {
  const full = glass.envMapIntensity;
  mesh.onBeforeRender = () => (glass.envMapIntensity = full * (1 - 0.92 * U.uNight.value));
}
export function buildMapTown(scene, offset, renderer) {
  const MAP = JSON.parse(MAP_TEXT);
  const ROOMS = JSON.parse(ROOMS_TEXT);
  const root = new THREE.Group();
  root.name = 'map town';
  if (offset) root.position.set(-offset.x, 0, -offset.z);
  scene.add(root);
  mapTown.root = root;
  // ---------- materials (grime.js): three's standard one, patched, on the baked tiles and the label sheet ----------
  const T = bakeTextures();
  U.tRand.value = T.noise;
  const sheet = (mapTown.sheet = new Sheet(Math.min(4096, renderer ? renderer.capabilities.maxTextureSize : 4096)));
  const FR = makeFronts(KIT, sheet, FRONTS, mapTown.smokes);
  const std = (row, o = {}, g = {}) => {
    const fin = lookFinish(row);
    return grimed(new THREE.MeshStandardMaterial(Object.assign({ vertexColors: true, roughness: fin[0], metalness: fin[1] }, o)), row, g);
  };
  const tx = (t, o = {}) => Object.assign({ map: t.map, normalMap: t.nrm }, o);
  const nscale = (m, k) => (m.normalScale.set(k, k), m);
  const kind = (m, k) => ((m.userData.kind = k), m);
  const DRY = lookNum('look.dry_albedo'), GLOW = lookNum('look.window_glow_rgb'), NIGHT = lookNum('look.night_windows');
  const MM = (mapTown.mats = {});
  for (const k of ['red', 'brown', 'buff', 'dark']) MM['brick_' + k] = kind(nscale(std('brick', tx(T['brick_' + k])), RELIEF[1]), 'brick');
  MM.render = kind(nscale(std('render', tx(T.render)), 0.6), 'render');
  MM.pebble = kind(std('pebble', tx(T.pebble)), 'render');
  MM.stone = std('stone', tx(T.concrete));
  MM.kerb = std('kerbstone', tx(T.concrete), { kind: 'kerbstone' });
  MM.concrete = std('concrete', tx(T.concrete));
  MM.slate = nscale(std('slate', tx(T.slate)), 0.9);
  MM.paint = nscale(std('paint', tx(T.fine), { kind: 'paint' }), 0.3);
  MM.iron = nscale(std('paint_iron', tx(T.fine), { kind: 'paint' }), 0.3);
  MM.matt = nscale(std('default', tx(T.fine)), 0.4);
  MM.metal = nscale(std('metal', tx(T.fine), { kind: 'metal' }), 0.4);
  MM.timber = std('timber', tx(T.planks));
  MM.wood = nscale(std('wood', tx(T.fine)), 0.5);
  MM.rubber = std('rubber');
  MM.fabric = std('fabric', tx(T.fine, { side: THREE.DoubleSide }));
  MM.rope = MM.fabric;
  MM.label = std('label', { map: sheet.tex });
  MM.labelc = std('label', { map: sheet.tex, alphaTest: 0.5, side: THREE.DoubleSide });
  MM.labelc.userData.cast = false;
  // windows: the room behind is drawn on the sheet; the lit kind carries the same picture as its own light by night
  MM.glass = std('glass', { map: sheet.tex }, { kind: 'glass' });
  MM.glass.userData.env = 1.5;
  MM.glasslit = std('glass', { map: sheet.tex, emissiveMap: sheet.tex, emissive: new THREE.Color(GLOW[0], GLOW[1], GLOW[2]), emissiveIntensity: 0 }, { kind: 'glass' });
  MM.glasslit.userData.env = 1.5;
  MM.glasslit.color.setScalar(NIGHT[2]); // by day a lit room's window is as dark as its neighbours'; its light is its own by night
  // plate glass you can see through: it gives back what it mirrors and a little of what falls on it
  MM.glasst = std('glass', { fog: false }, { glass: 0.16, kind: 'glass' });
  MM.glasst.userData.env = 1.5;
  MM.glasst.userData.cast = false;
  // a room behind glass, shut by night or open late; and the same lettered from the sheet
  MM.inside = std('room', tx(T.fine), { room: 'shut' });
  MM.insidel = std('room', { map: sheet.tex }, { room: 'shut' });
  MM.insideon = std('room', tx(T.fine), { room: 'open' });
  MM.insidelon = std('room', { map: sheet.tex }, { room: 'open' });
  for (const k of ['inside', 'insidel', 'insideon', 'insidelon']) {
    MM[k].userData.cast = false;
    MM[k].userData.env = 0;
  }
  // a lantern's bowl and anything else that is light itself: the colour is the light (effects.js sets the bowl's)
  MM.lamplens = new THREE.MeshBasicMaterial({ color: 0x8a7f62 });
  MM.glow = new THREE.MeshBasicMaterial({ vertexColors: true });
  MM.lamplens.userData.cast = MM.glow.userData.cast = false;
  MM.lamplens.userData.receive = MM.glow.userData.receive = false;
  // the ground kinds, their dry reflectance set to the data's (5.3.2)
  const ground = (row, t, o = {}, k) => std(row, tx(t, { side: THREE.DoubleSide }), Object.assign({ ground: true, kind: k || 'default' }, o));
  MM.asphalt = kind(nscale(calibrate(ground('asphalt', T.asphalt, {}, 'asphalt'), DRY[0]), 1.4), 'asphalt');
  MM.flags = kind(calibrate(ground('paving', T.flags, {}, 'paving'), DRY[1]), 'paving');
  MM.setts = kind(nscale(ground('setts', T.setts), 1.4), 'setts');
  MM.deck = kind(nscale(ground('deck', T.planks), 1.5), 'deck');
  // road paint lies in the same puddles as the road under it, worn through in chips
  MM.marking = kind(nscale(std('marking', { map: T.fine.map, normalMap: T.asphalt.nrm, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }, { ground: true, chip: 0.36, kind: 'paint' }), 0.8), 'asphalt');
  MM.marking.userData.order = 2;
  // the room the story enters (4.3.1): its own materials, lit by its own light when seen from the street
  const room = (o) => {
    const m = std('room', Object.assign({ vertexColors: false }, o), { room: 'open' });
    m.userData.cast = false;
    m.userData.env = 0;
    return m;
  };
  const paints = new Map();
  const roomPlain = (c) => paints.get(c) || (paints.set(c, room({ color: c })), paints.get(c));
  const texed = new Map();
  const roomTex = (key, make, o = {}) => texed.get(key) || (texed.set(key, room(Object.assign({ map: make() }, o))), texed.get(key));
  const M = {
    planks: MM.deck,
    boards: room({ map: T.planks.map }),
    lino: room({ color: '#6f6a55', map: T.fine.map, side: THREE.DoubleSide }),
    plaster: room({ color: '#cbbf9f', side: THREE.DoubleSide }),
    glass: MM.glasst,
    water: new THREE.MeshStandardMaterial({ color: '#0a1114', roughness: 0.12, metalness: 0 }),
    tube: new THREE.MeshBasicMaterial({ color: new THREE.Color(3.2, 3.4, 3.0) }),
  };
  M.water.userData.kind = 'water';
  // The harbour (5.12.3: the note's sea method without the swell, by way of F01 70-render.js GLSL_WATER_A): dark,
  // near-neutral and led by what it mirrors, with centimetre chop that dies with distance, wind patches and scum at
  // the wall; it mirrors the sky's picture, and the sun's own highlight on it is held under the glare's cap.
  M.water.onBeforeCompile = (sh) => {
    for (const k of ['uGlareCap', 'tRand', 'uRain', 'uTime', 'uSpecK', 'uSkyA', 'uSkyB', 'uSkyT', 'uSkyG', 'uSkyDir', 'uWaterShare']) sh.uniforms[k] = U[k];
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vWw;').replace('#include <project_vertex>', '#include <project_vertex>\nvWw = (modelMatrix * vec4(transformed, 1.0)).xyz;');
    sh.fragmentShader = sh.fragmentShader
      .replace(
        '#include <common>',
        `#include <common>
        uniform float uGlareCap; uniform sampler2D tRand; uniform float uRain; uniform float uTime; uniform float uSpecK; uniform float uWaterShare; varying vec3 vWw;
        ${SKY_GLSL}
        float wn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return texture2D(tRand, (i + f + 0.5) / 256.0).r; }
        float wn2(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return texture2D(tRand, (i + f + 0.5) / 256.0).g; }
        float wDist, wGust, wShore;
        float wH(vec2 p, float f1, float f2, float f3){ vec2 d = vec2(uTime * 0.11, uTime * 0.07); return wn(p * vec2(0.35, 0.6) + 3.0 + d) * 0.55 * f1 + wn2(p * vec2(1.1, 1.7) + 11.0 - d * 1.7) * 0.2 * f2 + wn(p * 4.3 + 5.0 + d * 2.3) * 0.06 * f3 + wn2(p * 13.0) * 0.022 * f3 * uRain * 1.6; }`,
      )
      .replace(
        '#include <color_fragment>',
        `#include <color_fragment>
        vec2 wx = vec2(vWw.x, -vWw.z); wDist = length(cameraPosition - vWw);
        wGust = smoothstep(0.3, 0.75, wn(wx * 0.021 + 5.0) * 0.6 + wn2(wx * 0.047) * 0.4);
        wShore = smoothstep(2.2, 0.0, abs(-7.45 - wx.y) + (wn(wx * 1.3) - 0.5) * 1.5) * smoothstep(0.3, 0.7, wn(wx * vec2(0.4, 1.4)));   // scum along the quay wall's foot
        diffuseColor.rgb = mix(vec3(0.0045, 0.013, 0.017), vec3(0.035, 0.04, 0.034), wShore * 0.8);`,
      )
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = mix(0.08, 0.3, smoothstep(12.0, 380.0, wDist)) * (0.75 + 0.5 * wGust) + 0.1 * uRain + wShore * 0.25;')
      .replace(
        '#include <normal_fragment_maps>',
        `#include <normal_fragment_maps>
        { float f1 = 1.0 - smoothstep(60.0, 220.0, wDist), f2 = 1.0 - smoothstep(18.0, 70.0, wDist), f3 = 1.0 - smoothstep(6.0, 26.0, wDist);
          vec2 wx2 = vec2(vWw.x, -vWw.z); float h0 = wH(wx2, f1, f2, f3);
          vec2 wG = vec2(wH(wx2 + vec2(0.05, 0.0), f1, f2, f3) - h0, wH(wx2 + vec2(0.0, 0.05), f1, f2, f3) - h0) / 0.05 * (0.11 + 0.14 * wGust + ${lookNum('look.harbour_rain_chop').toFixed(3)} * uRain);
          vec3 wN = normalize(vec3(-wG.x, 1.0, wG.y)); normal = normalize((viewMatrix * vec4(wN, 0.0)).xyz); }`,
      )
      // water gives back more of the sky the lower the eye looks along it; its chop, too small to draw far off,
      // turns faces toward the eye, so the far harbour stands nearer the sky's own tone (look.water_far_mirror)
      .replace('#include <lights_physical_fragment>', '#include <lights_physical_fragment>\n  { float wf = mix(0.06, ' + lookNum('look.water_far_mirror').toFixed(3) + ', pow(1.0 - clamp(dot(normal, normalize(vViewPosition)), 0.0, 1.0), 2.0)); material.specularColor = vec3(wf); material.specularColorBlended = vec3(wf); }')
      // it mirrors the sky (the smooth dome every surface reads: grime.js SKY_GLSL) by its share
      .replace('#include <lights_fragment_maps>', '#include <lights_fragment_maps>\n  iblIrradiance = vec3(0.0);\n  { vec3 wR = reflect(-geometryViewDir, geometryNormal); wR = inverseTransformDirection(normalize(mix(wR, geometryNormal, material.roughness * material.roughness)), viewMatrix); wR.y = abs(wR.y); radiance = qSky(wR, material.roughness) * uWaterShare; }')
      .replace('#include <lights_fragment_end>', '#include <lights_fragment_end>\n  reflectedLight.directSpecular = min(reflectedLight.directSpecular * uSpecK, vec3(uGlareCap));');
  };
  M.water.customProgramCacheKey = () => 'harbour1';
  mapTown.water = M.water;
  // A builder's buckets as meshes of the town's materials (a bucket marked '^' is a mesh of its own).
  // LOOK-1 (8.11.1, the draw calls): with `own` given, only the buckets it names stay the parent's own meshes (a
  // plot's walls, by which the harness counts the place as drawn); every other bucket goes into one pool a
  // material, drawn at the end as one mesh for the whole town (wider than any place, so it counts for none and no
  // camera test reads it as a solid). A front's sashes, dressings, roof, glass and lettering cost one draw call a
  // material for the town, not one a plot.
  const POOL = new Map();
  const meshes = (parent, B, name, own) => {
    const out = [];
    for (const [key, geo] of B.geometries()) {
      const base = key.split('^')[0], m = MM[base];
      if (!m) throw new Error('the map town has no material called ' + base);
      if (own && !own(key, base)) {
        // into the town's frame, where the parent stands turned or moved
        parent.updateMatrix();
        if (parent !== root) geo.applyMatrix4(parent.matrix);
        (POOL.get(base) || POOL.set(base, []).get(base)).push(geo);
        continue;
      }
      const mesh = put(parent, [geo], m, name + ' ' + key);
      if (mesh) out.push(mesh);
    }
    return out;
  };
  const WALLING = new Set(['brick_red', 'brick_brown', 'brick_buff', 'brick_dark', 'render', 'pebble']);
  const wallsOwn = (key, base) => key === base && WALLING.has(base);
  const noneOwn = () => false;
  // ---------- the lie of the land (INV-23: the road plan and its levels) ----------
  const road = (id) => MAP.roads.find((r) => r.id === id);
  const QS = road('quay_street');
  const qsX = QS.pts[0][0], qsY0 = QS.pts[1][1], qsLen = QS.built.length_m, qsFlat = K('quay_street.flat_m');
  const qsTop = QS.pts[QS.pts.length - 1][1], qsTopZ = QS.z[QS.z.length - 1];
  const hill = (y) => (y <= qsY0 + qsLen ? clamp((y - qsY0 - qsFlat) / (qsLen - qsFlat), 0, 1) * QS.built.climb_m : QS.built.climb_m + (qsTopZ - QS.built.climb_m) * clamp((y - qsY0 - qsLen) / Math.max(0.01, qsTop - qsY0 - qsLen), 0, 1));
  const reach = (x) => clamp(1 - (Math.abs(x - qsX) - K('hill.full_m')) / (K('hill.zero_m') - K('hill.full_m')), 0, 1);
  // C5b (B-128): the zone's east limit grows by a row of data/look.json, so the far end of the quay road is built
  const ZONE = { x0: K('zone.x0_m'), x1: K('zone.x1_m') + lookNum('look.zone_east_more_m'), y0: K('zone.y0_m'), y1: K('zone.y1_m') };
  const inZone = (x, y) => x >= ZONE.x0 && x <= ZONE.x1 && y >= ZONE.y0 && y <= ZONE.y1;
  const stacks = []; // where each built stack tops out, for the dressing's aerials (dress.js)
  function roadLevel(r, x, y, t) {
    if (r.id === QS.id) return hill(y);
    if (Array.isArray(r.z)) {
      if (r.z.every((v) => v === 0)) return 0;
      return r.z[t.seg] + (r.z[t.seg + 1] - r.z[t.seg]) * t.f;
    }
    return hill(y) * reach(x);
  }
  // stations along a road: a point a metre, each with its left-hand normal and its level
  function stations(r) {
    const out = [];
    for (let s = 0; s < r.pts.length - 1; s++) {
      const [ax, ay] = r.pts[s], [bx, by] = r.pts[s + 1];
      const len = Math.hypot(bx - ax, by - ay), n = Math.max(1, Math.ceil(len)), dx = (bx - ax) / len, dy = (by - ay) / len;
      const seg = [];
      for (let i = 0; i <= n; i++) {
        const f = i / n, x = ax + (bx - ax) * f, y = ay + (by - ay) * f;
        if (!inZone(x, y)) {
          if (seg.length > 1) out.push(seg.splice(0));
          seg.length = 0;
          continue;
        }
        seg.push({ x, y, z: roadLevel(r, x, y, { seg: s, f }), nx: -dy, ny: dx });
      }
      if (seg.length > 1) out.push(seg);
    }
    return out;
  }
  const drivable = MAP.roads.filter((r) => r.drivable);
  const nearOn = (r, x, y) => {
    const best = { d: Infinity, seg: 0, f: 0 };
    for (let s = 0; s < r.pts.length - 1; s++) {
      const [ax, ay] = r.pts[s], [bx, by] = r.pts[s + 1];
      const l2 = (bx - ax) ** 2 + (by - ay) ** 2, f = clamp(((x - ax) * (bx - ax) + (y - ay) * (by - ay)) / l2, 0, 1);
      const d = Math.hypot(x - ax - (bx - ax) * f, y - ay - (by - ay) * f);
      if (d < best.d) Object.assign(best, { d, seg: s, f });
    }
    return best;
  };
  const distTo = (r, x, y) => nearOn(r, x, y).d;
  const onCarriageway = (x, y, but) => drivable.some((r) => r !== but && distTo(r, x, y) < r.carriageway_m / 2 - 0.01);
  // the height of the made ground at a point: a carriageway, a pavement (its kerb up) or the quay's strip; off every
  // way, the land between them (set once the land is laid, further down)
  let landAt = () => 0;
  function surface(x, y) {
    let side = null;
    for (const r of MAP.roads) {
      const at = nearOn(r, x, y), d = at.d, half = r.carriageway_m / 2;
      const z = roadLevel(r, x, y, at);
      if (d <= half) return z;
      const w = Math.max(r.left && r.left.width_m ? r.left.width_m : 0, r.right && r.right.width_m ? r.right.width_m : 0);
      if (d <= half + w && side == null) side = z + ((r.left && r.left.kind === 'pavement') || (r.right && r.right.kind === 'pavement') ? r.kerb_upstand_m || 0 : 0);
    }
    return side == null ? landAt(x, y) : side;
  }
  // A way's surface, in pieces of a few metres: a long strip on a hill would have one box as tall as the hill,
  // and the camera's clip test (1.1.2, harness reads boxes()) would read it as a wall across the street (A4).
  function strip(sts, a, b, lift, tile, skip) {
    const out = [];
    let pos = [], uv = [], idx = [], run = 0;
    const flush = () => {
      if (pos.length) out.push(shape(pos, uv, idx));
      pos = []; uv = []; idx = []; run = 0;
    };
    for (const seg of sts)
      for (let i = 0; i < seg.length - 1; i++) {
        const s = seg[i], t = seg[i + 1], m = (a + b) / 2;
        if (skip && skip((s.x + t.x) / 2 + s.nx * m, (s.y + t.y) / 2 + s.ny * m)) continue;
        if (run >= 6) flush();
        run++;
        const n = pos.length;
        for (const [p, o] of [[s, a], [s, b], [t, a], [t, b]]) {
          pos.push([p.x + p.nx * o, p.y + p.ny * o, p.z + lift]);
          uv.push([(p.x + p.nx * o) / tile, (p.y + p.ny * o) / tile]);
        }
        idx.push(n, n + 1, n + 2, n + 1, n + 3, n + 2);
      }
    flush();
    return out;
  }
  // bevel: the top of the face is cut back by that much and sloped in toward `into` (+1 or -1 along the way's
  // normal), so a kerb's top edge catches light (5.12.5, rounded edges); the strip above then starts that much in.
  function curtain(sts, o, z0, z1, skip, bevel = 0, into = 1) {
    const pos = [], uv = [], idx = [];
    for (const seg of sts)
      for (let i = 0; i < seg.length - 1; i++) {
        const s = seg[i], t = seg[i + 1];
        if (skip && skip((s.x + t.x) / 2 + s.nx * o, (s.y + t.y) / 2 + s.ny * o)) continue;
        const faces = bevel ? [[o, z0, o, z1 - bevel], [o, z1 - bevel, o + into * bevel, z1]] : [[o, z0, o, z1]];
        for (const [oa, za, ob, zb] of faces) {
          const n = pos.length;
          for (const [p, q, z] of [[s, oa, za], [s, ob, zb], [t, oa, za], [t, ob, zb]]) {
            pos.push([p.x + p.nx * q, p.y + p.ny * q, p.z + z]);
            uv.push([(p.x + p.y) / 2, z]);
          }
          idx.push(n, n + 1, n + 2, n + 1, n + 3, n + 2);
        }
      }
    return pos.length ? shape(pos, uv, idx) : null;
  }
  const SKIRT = K('land.skirt_m'); // how far a way's edge and a garden wall run down into the land
  const G = new THREE.Group();
  G.name = 'ground';
  root.add(G);
  // LOOK-1 (F01 60a-ground.js): the made ground in one builder, so each ground kind is one mesh for the whole town
  // (wider than any place, so no place counts it as its own and no camera test reads it as a solid). Every vertex
  // carries its gutter share: how readily water stands there (the channels by the kerbs, a pavement's back).
  const GB = new Dresser();
  const GRANITE = ['#8a8985', '#7d7f84', '#948c85', '#84827c', '#9a9690'].map((c) => hex(c));
  const gr = rng(strSeed('the made ground'));
  const KERB_W = lookNum('look.kerb_stone')[0], KERB_L = lookNum('look.kerb_stone')[1], GUT = lookNum('look.gutter_share');
  // a strip of ground along a way's stations, in lanes across it: each lane edge is [offset, gutter share]
  const lanes = (m, sts, edges, lift, skip) => {
    const bk = GB.bucket(m);
    for (const seg of sts)
      for (let i = 0; i < seg.length - 1; i++) {
        const s = seg[i], t = seg[i + 1];
        for (let k = 0; k < edges.length - 1; k++) {
          const [oa, xa] = edges[k], [ob, xb] = edges[k + 1], mid = (oa + ob) / 2;
          if (skip && skip((s.x + t.x) / 2 + s.nx * mid, (s.y + t.y) / 2 + s.ny * mid)) continue;
          const V = (p, o, aux) => {
            GB.aux = aux;
            return GB.v(bk, p.x + p.nx * o, p.y + p.ny * o, p.z + lift, 0, 0, 1, WHITE, p.x + p.nx * o, p.y + p.ny * o);
          };
          const a = V(s, oa, xa), b = V(s, ob, xb), c = V(t, ob, xb), d = V(t, oa, xa);
          bk.idx(a, d, c);
          bk.idx(a, c, b);
        }
      }
    GB.aux = 0;
  };
  // kerb stones: three feet of granite each, laid one by one along a pavement's edge, each its own grey
  const kerbStones = (sts, sgn, half, up, kerb, skip) => {
    for (const seg of sts) {
      let run = 0;
      for (let i = 0; i < seg.length - 1; i++) {
        const s = seg[i], t = seg[i + 1], o = sgn * (half + KERB_W / 2);
        if (skip && skip((s.x + t.x) / 2 + s.nx * o, (s.y + t.y) / 2 + s.ny * o)) continue;
        const ax = s.x + s.nx * o, ay = s.y + s.ny * o, bx = t.x + t.nx * o, by = t.y + t.ny * o, len = Math.hypot(bx - ax, by - ay), n = Math.max(1, Math.round(len / KERB_L));
        for (let k = 0; k < n; k++) {
          const f0 = k / n, f1 = (k + 1) / n, g = mulc(GRANITE[Math.floor(gr() * GRANITE.length)], 0.78 + 0.28 * gr()), j = (gr() - 0.5) * 0.006;
          const p = [ax + (bx - ax) * f0, ay + (by - ay) * f0, s.z + (t.z - s.z) * f0 + up], q = [ax + (bx - ax) * f1, ay + (by - ay) * f1, s.z + (t.z - s.z) * f1 + up];
          GB.dirt = 0.6;
          if (Math.abs(q[2] - p[2]) < 0.002) GB.at(p[0], p[1], p[2], Math.atan2(q[1] - p[1], q[0] - p[0]), () => GB.box('kerb', 0.004, -KERB_W / 2, -0.12, len / n - 0.004, KERB_W / 2, kerb + j, g, { bevel: BEVEL_M, skip: 'z' }));
          else {
            const e = 0.004 / (len / n);
            GB.bar('kerb', [p[0] + (q[0] - p[0]) * e, p[1] + (q[1] - p[1]) * e, p[2] + kerb / 2 - 0.06 + j], [q[0] - (q[0] - p[0]) * e, q[1] - (q[1] - p[1]) * e, q[2] + kerb / 2 - 0.06 + j], KERB_W, kerb + 0.12, g);
          }
          GB.dirt = 0;
          run++;
        }
      }
    }
  };
  const lay = { asphalt: [], flags: [], setts: [] };
  const metres = (g) => {
    const uv = g.attributes.uv, p = g.attributes.position;
    for (let i = 0; i < uv.count; i++) uv.setXY(i, p.getX(i), -p.getZ(i));
    return g;
  };
  MAP.roads.forEach((r, order) => {
    const sts = stations(r);
    if (!sts.length) return;
    const half = r.carriageway_m / 2, up = order * 0.002;
    // the carriageway in lanes, so the channels by the kerbs hold water and the crown dries first
    if (r.foot_only) lanes('setts', sts, [[-half, GUT[2]], [0, GUT[3]], [half, GUT[2]]], up);
    else lanes('asphalt', sts, [[-half, GUT[0]], [-half + 0.45, GUT[1]], [-half * 0.45, 0], [half * 0.45, 0], [half - 0.45, GUT[1]], [half, GUT[0]]], up);
    for (const [sideOf, sgn] of [[r.left, 1], [r.right, -1]]) {
      const cut = (x, y) => onCarriageway(x, y, r);
      if (!sideOf || !sideOf.width_m) {
        lay.setts.push(curtain(sts, sgn * half, up - SKIRT, up, cut)); // a way with no side: its own edge down to the land
        continue;
      }
      const pave = sideOf.kind === 'pavement', kerb = pave ? r.kerb_upstand_m || 0 : 0, kw = kerb ? KERB_W : 0;
      const e0 = half + kw, e1 = half + sideOf.width_m;
      lanes(pave ? 'flags' : 'setts', sts, sgn > 0 ? [[e0, GUT[4]], [e1, GUT[5]]] : [[-e1, GUT[5]], [-e0, GUT[4]]], kerb + up, cut);
      if (kerb) kerbStones(sts, sgn, half, up, kerb, cut);
      lay[pave ? 'flags' : 'setts'].push(curtain(sts, sgn * (half + sideOf.width_m), up - SKIRT, kerb + up, cut)); // the side's outer edge down to the land
    }
    // the turn of a way at each inner point of its line
    if (!r.foot_only) r.pts.slice(1, -1).forEach(([x, y]) => inZone(x, y) && lay.asphalt.push(metres(new THREE.CircleGeometry(half, 20).rotateX(-Math.PI / 2).translate(x, roadLevel(r, x, y, { seg: 0, f: 0 }) + up + 0.001, -y))));
  });
  // (the ways' edges are drawn with the made ground of their kind, at the end: on their own the asphalt edges made
  // one mesh exactly 60 m across and 3 m high, which the camera test read as a solid standing over Quay Street)
  // the land under everything, the quay wall, its cope and the water (4.2.1)
  // C5b (4.2.1; B-156): the map's water and its bridge spans are never land. A point is wet when it lies in one of the
  // map's water outlines, or on a road's span between its ends and within the strip the waters leave it
  const inOutline = (poly, x, y) => {
    let c = false;
    for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
      const [xi, yi] = poly[i], [xj, yj] = poly[j];
      if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) c = !c;
    }
    return c;
  };
  const SPANS = MAP.roads.flatMap((r) => (r.spans || []).map((sp) => ({ x0: sp.from_x, x1: sp.to_x, y: r.pts[0][1], half: r.carriageway_m / 2 + Math.max(sp.left.width_m || 0, sp.right.width_m || 0) + SPAN_EDGE_M })));
  const wetAt = (x, y) => MAP.water.some((w) => inOutline(w.poly, x, y)) || SPANS.some((sp) => x > sp.x0 && x < sp.x1 && Math.abs(y - sp.y) < sp.half);
  // the made ground under everything, in cells, so none lies over the water
  {
    GB.aux = GUT[5];
    for (let x = ZONE.x0 - 80; x < ZONE.x1 + 120; x += MADE_CELL_M)
      for (let y = -7.6; y < ZONE.y1 + 160; y += MADE_CELL_M) {
        const xb = Math.min(x + MADE_CELL_M, ZONE.x1 + 120), yb = Math.min(y + MADE_CELL_M, ZONE.y1 + 160);
        if (wetAt((x + xb) / 2, (y + yb) / 2)) continue;
        GB.quad('setts', [x, y, -0.4], [xb, y, -0.4], [xb, yb, -0.4], [x, yb, -0.4], WHITE, 'g');
      }
    GB.aux = 0;
  }
  const drop = MAP.quay_edges[0].drop_to_water_m;
  for (const e of MAP.quay_edges) {
    const [[ax, ay], [bx, by]] = e.pts;
    if (ay !== by || Math.max(ax, bx) < ZONE.x0 || Math.min(ax, bx) > ZONE.x1 + 120) continue;
    const x0 = Math.max(Math.min(ax, bx), ZONE.x0 - 80), x1 = Math.min(Math.max(ax, bx), ZONE.x1 + 120);
    // the cope: single granite stones, each a touch out of line with the next
    const proud = K('quay.cope_proud_m'), deep = K('quay.cope_deep_m');
    for (let x = x0; x < x1; ) {
      const len = Math.min(x1 - x, x < ZONE.x1 ? 1.1 + gr() * 0.5 : 12), g = mulc(GRANITE[Math.floor(gr() * GRANITE.length)], 0.72 + 0.3 * gr());
      GB.dirt = 0.7;
      GB.box('kerb', x + 0.006, ay, proud - deep, x + len - 0.006, ay + e.cope_m, proud + (gr() - 0.5) * 0.008, g, { bevel: x < ZONE.x1 ? 0.03 : 0 });
      GB.dirt = 0;
      x += len;
    }
    // the wall: coursed blocks, darker and greener toward the water where the tide wets it
    const zs = [proud - deep, -1.0, -1.9, -2.6, -e.drop_to_water_m - 0.1, -e.drop_to_water_m - 3], cs = ['#6f6c66', '#5a5852', '#3d3f38', '#2a2f27', '#1c211c', '#101310'].map((c) => hex(c));
    GB.dirt = 0.9;
    for (let x = x0; x < x1; x += 12) for (let j = 0; j < zs.length - 1; j++) GB.quad('concrete', [x, ay, zs[j + 1]], [Math.min(x1, x + 12), ay, zs[j + 1]], [Math.min(x1, x + 12), ay, zs[j]], [x, ay, zs[j]], (p) => (p[2] === zs[j] ? cs[j] : cs[j + 1]));
    GB.dirt = 0;
  }
  put(G, [flat(ZONE.x0 - 600, -1600, ZONE.x1 + 900, -7.3, -drop, 6)], M.water, 'the harbour');
  // C5b (B-156): the map's other waters at the harbour's level (the Old Basin), and the water under each span
  MAP.water.slice(1).forEach((w) => {
    const xs = w.poly.map((q) => q[0]), ys = w.poly.map((q) => q[1]);
    put(G, [flat(Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys), -drop, 6)], M.water, 'water ' + w.id);
  });
  SPANS.forEach((sp, i) => put(G, [flat(sp.x0, Math.min(-7.3, sp.y - sp.half), sp.x1, sp.y + sp.half, -drop, 6)], M.water, 'water under span ' + i));
  // ---------- doors: only the whitelist's, each once ----------
  const mapDoor = new Map(MAP.doors.map((d) => [d.id, d]));
  const doorsOf = new Map();
  for (const d of WL.doors) {
    if (!doorsOf.has(d.building)) doorsOf.set(d.building, []);
    doorsOf.get(d.building).push(Object.assign({}, mapDoor.get(d.id) || {}, d));
  }
  const bearing = (deg) => [Math.round(Math.sin((deg * Math.PI) / 180)), Math.round(Math.cos((deg * Math.PI) / 180))];
  // A door the whitelist names is its own piece: a marked group at the door's place holding the leaf's meshes (the
  // leaf is built by its front's generator, or here as a ledged plank leaf), so each is drawn once and can be
  // found, and later swung, by its id.
  function doorAt(parent, d, x, y, z, L) {
    const m = new THREE.Group();
    m.position.set(x, z, -y);
    m.name = 'door ' + d.id;
    m.userData.ledgerDoor = d.id;
    parent.add(m);
    if (L)
      for (const [key, geo] of L.geometries()) {
        geo.translate(-x, -z, y);
        const mesh = put(m, [geo], MM[key.split('^')[0]], 'door leaf ' + d.id);
        if (mesh) mesh.castShadow = false;
      }
    mapTown.doors.set(d.id, m);
    return m;
  }
  // a plank leaf of its own (a back door, a gate, a store's or an outhouse's door), facing as the door faces
  function plankDoor(parent, d, z, wide, high, col) {
    const n = bearing(d.facing || 0), L = new Dresser(), yaw = Math.atan2(-n[0], n[1]) + Math.PI; // the leaf's face looks along n
    L.g0 = z;
    L.at(d.x + n[0] * 0.04, d.y + n[1] * 0.04, z, yaw, () => L.at(-wide / 2, 0, 0, 0, () => FR.gate(L, wide, high, col)));
    return doorAt(parent, d, d.x + n[0] * 0.05, d.y + n[1] * 0.05, z + high / 2, L);
  }
  // ---------- plots ----------
  const bb = (p) => {
    const xs = p.outline.map((q) => q[0]), ys = p.outline.map((q) => q[1]);
    return { x0: Math.min(...xs), x1: Math.max(...xs), y0: Math.min(...ys), y1: Math.max(...ys) };
  };
  const isRect = (p, b) => p.outline.length === 4 && p.outline.every((q) => (q[0] === b.x0 || q[0] === b.x1) && (q[1] === b.y0 || q[1] === b.y1));
  const streets = new Set(KT('streets').split(' '));
  const inReach = MAP.plots.map((p) => Object.assign({}, p, { bb: bb(p) })).filter((p) => p.bb.x1 >= ZONE.x0 && p.bb.x0 <= ZONE.x1 && p.bb.y1 >= ZONE.y0 && p.bb.y0 <= ZONE.y1);
  const first = inReach.filter((p) => streets.has(p.street) || p.on_quay_apron);
  const touches = (a, b) => a.x0 <= b.x1 + 0.01 && a.x1 >= b.x0 - 0.01 && a.y0 <= b.y1 + 0.01 && a.y1 >= b.y0 - 0.01;
  const plots = first.concat(inReach.filter((p) => !first.includes(p) && !p.building && first.some((q) => q.building && touches(p.bb, q.bb))));
  const kerbOf = (id) => (road(id) && road(id).kerb_upstand_m) || 0;
  function levelOf(p, y, x) {
    if (p.street === QS.id) return hill(y);
    if (!p.street) return hill(y) * reach((p.bb.x0 + p.bb.x1) / 2);
    const r = road(p.street);
    // a street with levels in map.json: its level at the nearest point of its line
    if (r && Array.isArray(r.z) && r.z.some((v) => v !== 0)) {
      const px = x == null ? (p.bb.x0 + p.bb.x1) / 2 : x;
      return roadLevel(r, px, y, nearOn(r, px, y));
    }
    return 0;
  }
  // a plot that is a rectangle turned off the map's square (Back Parade's): built square in its own frame, its front
  // to the frame's south, then turned as a whole to stand on its outline
  const turnedRect = (p) => {
    const o = p.outline;
    if (o.length !== 4) return false;
    return o.every((a, i) => {
      const b = o[(i + 1) % 4], c = o[(i + 2) % 4];
      return Math.abs((b[0] - a[0]) * (c[0] - b[0]) + (b[1] - a[1]) * (c[1] - b[1])) < 0.05;
    });
  };
  function siteOf(p) {
    const ds = doorsOf.get(p.id) || [], fd = ds.find((d) => d.kind === 'front') || ds[0], o = p.outline;
    const cx = (o[0][0] + o[1][0] + o[2][0] + o[3][0]) / 4, cy = (o[0][1] + o[1][1] + o[2][1] + o[3][1]) / 4;
    let front = 0, least = Infinity;
    o.forEach((a, i) => {
      const c = o[(i + 1) % 4], d = fd ? Math.hypot((a[0] + c[0]) / 2 - fd.x, (a[1] + c[1]) / 2 - fd.y) : i;
      if (d < least) {
        least = d;
        front = i;
      }
    });
    const a = o[front], c = o[(front + 1) % 4];
    const nx = (a[0] + c[0]) / 2 - cx, ny = (a[1] + c[1]) / 2 - cy, half = Math.hypot(nx, ny), w = Math.hypot(c[0] - a[0], c[1] - a[1]);
    const turn = Math.atan2(nx / half, -ny / half), cos = Math.cos(turn), sin = Math.sin(turn);
    const doors = ds.map((q) => Object.assign({}, q, { x: (q.x - cx) * cos + (q.y - cy) * sin, y: -(q.x - cx) * sin + (q.y - cy) * cos, facing: (q.facing == null ? 180 : q.facing + (turn * 180) / Math.PI), lvl: levelOf(p, q.y, q.x) }));
    return { bb: { x0: -w / 2, x1: w / 2, y0: -half, y1: half }, doors, level: levelOf(p, fd ? fd.y : cy, fd ? fd.x : cx), turn, cx, cy };
  }
  const interiors = new Set(KT('interiors').split(' '));
  const sash = [K('window.width_m'), K('window.height_m')];
  const doorW = K('door.width_m'), doorH = K('door.height_m');

  // A plot's front as data authors it, or one made from the plot's own name and use where the data has none: a shop
  // is lettered with its name and trade, its paints picked by its id, so the same shop is the same every load.
  function frontOf(p) {
    const F = Object.assign({}, FRONTS[p.id] || {});
    if (!F.wall) F.wall = /grey brick/.test(p.note || '') ? 'brick_buff' : pickBy(WALLS, p.id, 'wall');
    if (SHOPS.has(p.use) && !F.shop) {
      const empty = p.use === 'empty_shop', shut = p.use === 'shop_shuttered', [bg, fg] = empty || shut ? ['#6a6558', '#3a352c'] : pickBy(FASCIAS, p.id, 'fascia');
      const name = empty ? '' : (p.name || '').replace(/^the /, '').toUpperCase(), sub = empty ? '' : p.use.replace(/_/g, ' ').toUpperCase(), bare = (t) => t.replace(/[^A-Z]/g, '');
      F.shop = { name, sub: bare(name).includes(bare(sub)) ? '' : sub, bg, fg, room: empty ? 'empty' : shut ? 'shut' : 'pawn', tolet: empty };
    }
    FRONTS[p.id] = F;
    return F;
  }
  function building(p, site) {
    const g = new THREE.Group();
    g.name = p.id;
    g.userData.ledgerPlace = p.id;
    root.add(g);
    mapTown.places.set(p.id, g);
    if (site) {
      g.rotation.y = site.turn; // a turn of the map by t is a turn about the world's y by t
      g.position.set(site.cx, 0, -site.cy);
    }
    const { x0, x1, y0, y1 } = site ? site.bb : p.bb, cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
    const ds = site ? site.doors : doorsOf.get(p.id) || [];
    const fd = ds.find((d) => d.kind === 'front') || ds[0];
    let n = fd && fd.facing != null ? bearing(fd.facing) : null;
    if (!n) {
      const r = road(p.street);
      n = r && Math.abs(r.pts[0][1] - cy) > Math.abs(r.pts[0][0] - cx) ? [0, Math.sign(r.pts[0][1] - cy) || -1] : [Math.sign(((r && r.pts[0][0]) || 0) - cx) || 1, 0];
    }
    const along = Math.abs(n[0]) > 0.5, r = [-n[1], n[0]]; // r: to the right hand of someone facing the front
    const w = along ? y1 - y0 : x1 - x0, d = along ? x1 - x0 : y1 - y0, hw = w / 2, hd = d / 2;
    const F = frontOf(p), kind = SHOPS.has(p.use) ? 'shop' : HOUSES.has(p.use) ? 'house' : 'plain';
    const st = p.storeys || 1;
    const gh = kind === 'shop' ? K('parade.ground_m') : K('terrace.storey_m'), uh = kind === 'shop' ? K('parade.upper_m') : K('terrace.storey_m');
    const Lv = (site ? site.level : levelOf(p, fd ? fd.y : cy, fd ? fd.x : cx)) + (kind === 'plain' && !fd ? 0 : kerbOf(p.street));
    const at = (u, v) => [cx + r[0] * u + n[0] * v, cy + r[1] * u + n[1] * v];
    const uOf = (q) => (q.x - cx) * r[0] + (q.y - cy) * r[1];
    const inside = interiors.has(p.id);
    const pier = K('shopfront.pier_m'), riser = K('shopfront.riser_m'), head = K('shopfront.head_m'), wallT = 0.25;
    // the unit in its own frame: x along the front from its left corner as the street sees it, y into the building
    const O = at(-hw, hd), yaw = Math.atan2(r[1], r[0]);
    const du = fd ? clamp(uOf(fd) + hw, (kind === 'plain' ? 1.3 : pier + 0.55), w - (kind === 'plain' ? 1.3 : pier + 0.55)) : null;
    const B = new Dresser(), L = new Dresser();
    const groundAt = (u) => {
      if (site) return 0;
      const [gx, gy] = at(u - hw, hd + 0.4);
      return surface(gx, gy) - Lv;
    };
    let out = null;
    const spec = { id: p.id, use: p.use, w, d, st, kind, gh, uh, du, num: p.number || (/^\d+/.exec(p.name || '') || [null])[0], real: inside, ground: groundAt, back: ds.filter((q) => q.kind === 'back').map((q) => uOf(q) + hw), litShare: kind === 'shop' ? NIGHT[1] : NIGHT[0], simple: false };
    B.at(O[0], O[1], Lv, yaw, () => L.at(O[0], O[1], Lv, yaw, () => (out = FR.terrace(B, L, spec))));
    meshes(g, B, 'front', wallsOwn);
    // its doors, each at its whitelist place: the front door's leaf is the front's own; the others are plank leaves
    for (const q of ds) {
      const big = q.kind === 'loading' || q.kind === 'garage' || q.kind === 'workshop';
      const z = (q.lvl == null ? levelOf(p, q.y, q.x) : q.lvl) + (q.kind === 'front' ? kerbOf(p.street) : 0) + 0.02, nq = bearing(q.facing || 0);
      if (q === fd && du != null) doorAt(g, q, q.x + nq[0] * 0.05, q.y + nq[1] * 0.05, z + K('door.height_m') / 2, L);
      else plankDoor(g, q, z, big ? 2.4 : K('door.width_m'), big ? 2.4 : K('door.height_m'), pickBy(['#3b3327', '#2f3a33', '#4a2f24'], q.id, 'd'));
    }
    if (!site) {
      if (out.stack) stacks.push({ id: p.id, x: out.stack.x - r[0] * 0.31, y: out.stack.y - r[1] * 0.31, z: out.stack.z });
      // what a blind keeps dry (5.12.1), and the glass a lit shop throws its light through by night
      for (const c of out.cover) {
        const a = at(c.u0 - hw, hd - c.v0), b = at(c.u1 - hw, hd - c.v1);
        mapTown.sheltered.push({ id: 'blind_' + p.id, kind: 'blind', min: [Math.min(a[0], b[0]), Math.min(a[1], b[1]), Lv + c.z0 - 0.3], max: [Math.max(a[0], b[0]), Math.max(a[1], b[1]), Lv + c.z1] });
      }
      if (kind === 'shop' && (inside || (F.shop && F.shop.late))) for (const [a, b] of out.spans) mapTown.shopLights.push({ a: at(a - hw, hd), b: at(b - hw, hd), n, z: Lv });
      if (kind === 'shop' && !mapTown.glassAt && inside) mapTown.glassAt = [...at(0, hd + 0.6), Lv + 1.5]; // just outside the glass, at eye height
    }
    if (inside) interior(g, p, Lv, { n, r, at, hw, hd, gh, wallT, pier, riser, head });
    return g;
  }
  // ---------- a room the story goes into (4.3.1; INV-24), from data/rooms.json ----------
  const LOOKS = {
    counter: [1.05, 'boards'], bench: [0.45, '#6a2f27'], desk: [0.75, 'boards'], table: [0.72, 'boards'], cabinet: [1.32, '#6f7673'], cupboard: [0.9, 'boards'], furniture: [0.6, '#b3ab97'], chair: [0.46, '#3a3a36'],
    safe: [0.6, '#2b2f2e'], bed: [0.4, '#6f6a55'], shelf: [0.05, '#5a4630'], book: [0.05, '#7a2a24'], telephone: [0.12, '#d6d0bc'], ashtray: [0.04, '#9aa3a6'], spike: [0.2, '#b9b2a0'], radio: [0.24, 'radio'], lamp: [0.45, '#3f4a44'],
    tin: [0.12, '#4a5a48'], shed: [2.0, '#4a3b28'], bin: [0.75, '#7f8684'], stand: [1.7, '#3b2a1c'], mat: [0.02, '#5a4a36'],
  };
  const TOPS = new Set(['counter', 'desk', 'table', 'shelf', 'cabinet', 'furniture']);
  const FLATS = new Set(['noticeboard', 'board', 'photograph']);
  // out: the room lies in the open (a yard), so its things take the town's outdoor materials
  function furnish(g, room, Lv, out) {
    const PL = out ? plainOut : roomPlain, TXM = out ? (k, make) => plainOut('#d6d0bc') : roomTex;
    const by = new Map();
    const fdoor = mapDoor.get(room.frame_door);
    const along = Math.abs(bearing(fdoor ? fdoor.facing : 0)[0]) > 0.5; // w runs along the entry wall, d inward (rooms.json frame)
    const col = (c) => by.get(c) || by.set(c, []).get(c);
    const rect = (o) => (along ? [o.d, o.w] : [o.w, o.d]);
    for (const o of room.objects || []) {
      const [sx, sy] = rect(o);
      if (FLATS.has(o.kind)) {
        const thin = Math.min(sx, sy) === sx;
        col(o.kind === 'photograph' ? '#3b2a1c' : o.kind).push(box(thin ? 0.04 : sx, thin ? sy : 0.04, o.kind === 'photograph' ? 0.5 : 0.8, o.x, o.y, Lv + 1.25));
        continue;
      }
      if (o.kind === 'bay') {
        col('#c9c6b4').push(box(sx, 0.08, 0.012, o.x, o.y - sy / 2, Lv), box(sx, 0.08, 0.012, o.x, o.y + sy / 2, Lv), box(0.08, sy, 0.012, o.x - sx / 2, o.y, Lv), box(0.08, sy, 0.012, o.x + sx / 2, o.y, Lv));
        continue;
      }
      if (o.kind === 'shed') {
        put(g, [tbox(sx, sy, 1.9, o.x, o.y, Lv, 1, true)], MM.timber, 'shed');
        col('#2a2c2b').push(bbox(sx + 0.24, sy + 0.24, 0.07, o.x, o.y, Lv + 1.9));
        col('#3b3327').push(box(Math.min(0.8, sx - 0.3), 0.03, 1.7, o.x, o.y - sy / 2 - 0.01, Lv));
        continue;
      }
      const look = LOOKS[o.kind];
      if (!look) continue;
      const under = (room.objects || []).find((q) => q !== o && TOPS.has(q.kind) && LOOKS[q.kind] && Math.abs(o.x - q.x) <= rect(q)[0] / 2 + 0.01 && Math.abs(o.y - q.y) <= rect(q)[1] / 2 + 0.01 && rect(q)[0] * rect(q)[1] > sx * sy);
      const z = Lv + (o.kind === 'shelf' ? 1.3 : under ? (under.kind === 'shelf' ? 1.35 : LOOKS[under.kind][0]) : 0);
      const list = by.get(look[1]) || by.set(look[1], []).get(look[1]);
      if (o.kind === 'bin') list.push(cyl(0.26, 0.22, look[0], o.x, o.y, z, 12));
      else list.push(bbox(sx, sy, look[0], o.x, o.y, z));
      if (o.kind === 'chair' || o.kind === 'bench') list.push(bbox(o.kind === 'bench' && sx > sy ? sx : Math.min(sx, 0.08), o.kind === 'bench' && sx > sy ? 0.08 : sy, 0.5, o.x - (o.kind === 'bench' && sx > sy ? 0 : sx / 2 - 0.04), o.y - (o.kind === 'bench' && sx > sy ? sy / 2 - 0.04 : 0), z + look[0]));
      if (o.kind === 'counter') (by.get('#8f8672') || by.set('#8f8672', []).get('#8f8672')).push(box(sx + 0.06, sy + 0.06, 0.04, o.x, o.y, z + look[0]));
      if (/kettle/.test(o.id)) (by.get('#b7bcbc') || by.set('#b7bcbc', []).get('#b7bcbc')).push(cyl(0.08, 0.1, 0.2, o.x, o.y, z + 0.05, 10));
    }
    for (const [c, list] of by) put(g, list, c === 'boards' ? (out ? MM.timber : M.boards) : c[0] === '#' ? PL(c) : TXM('face ' + c, () => faceTex(c)), 'things ' + c);
  }
  function interior(g, p, Lv, F) {
    const rooms = ROOMS.rooms.filter((q) => q.plot === p.id && q.floor === 0 && Array.isArray(q.outline));
    if (!rooms.length) return;
    const { x0, x1, y0, y1 } = p.bb, t = F.wallT, along = Math.abs(F.n[0]) > 0.5;
    const ceil = Math.max(...rooms.map((q) => q.height_m || 0));
    put(g, [flat(x0 + t, y0 + t, x1 - t, y1 - t, Lv + 0.012, 1.2)], M.lino, 'floor');
    put(g, [flat(x0 + t, y0 + t, x1 - t, y1 - t, Lv + ceil, 2)], M.plaster, 'ceiling');
    // the linings of the outer walls, the front's round its glass
    const fq = (qw, qh, u, z, v) => {
      const [x, y] = F.at(u, v);
      return quad(qw, qh, x, y, Lv + z, -F.n[0], -F.n[1]);
    };
    const side = (s) => {
      const [x, y] = F.at(s * (F.hw - t - 0.005), 0);
      return quad(2 * F.hd - 2 * t, ceil, x, y, Lv + ceil / 2, -F.r[0] * s, -F.r[1] * s);
    };
    const back = (() => {
      const [x, y] = F.at(0, -F.hd + t + 0.005);
      return quad(2 * F.hw - 2 * t, ceil, x, y, Lv + ceil / 2, F.n[0], F.n[1]);
    })();
    put(g, [side(1), side(-1), back, fq(F.pier - t, ceil, -F.hw + (F.pier + t) / 2, ceil / 2, F.hd - t - 0.005), fq(F.pier - t, ceil, F.hw - (F.pier + t) / 2, ceil / 2, F.hd - t - 0.005), fq(2 * F.hw - 2 * F.pier, ceil - F.head, 0, (ceil + F.head) / 2, F.hd - t - 0.005)], M.plaster, 'linings');
    // partitions between its rooms, a doorway at each connection; glazed above the rail toward a back room
    const solid = [], rails = [], panes = [], leaves = [];
    const conns = rooms.flatMap((q) => (q.connections || []).map((c) => Object.assign({ from: q }, c)));
    const fid = ((doorsOf.get(p.id) || []).find((q) => q.kind === 'front') || {}).id;
    const front = rooms.find((q) => q.door === fid && (q.connections || []).length > 1) || rooms[0];
    const fb = bb(front), done = new Set();
    for (const q of rooms) {
      if (q === front) continue;
      const b = bb(q);
      for (let [ax, ay, bx2, by2] of [[b.x0, b.y0, b.x1, b.y0], [b.x0, b.y1, b.x1, b.y1], [b.x0, b.y0, b.x0, b.y1], [b.x1, b.y0, b.x1, b.y1]]) {
        const vert = ax === bx2, key = [ax, ay, bx2, by2].join();
        if (done.has(key) || (vert ? ax <= x0 + 0.01 || ax >= x1 - 0.01 : ay <= y0 + 0.01 || ay >= y1 - 0.01)) continue;
        done.add(key);
        // a partition stops at the inner face of the outer walls
        if (vert) {
          ay = Math.max(ay, y0 + t);
          by2 = Math.min(by2, y1 - t);
        } else {
          ax = Math.max(ax, x0 + t);
          bx2 = Math.min(bx2, x1 - t);
        }
        const onFront = vert ? Math.abs(ax - fb.x0) < 0.01 || Math.abs(ax - fb.x1) < 0.01 : Math.abs(ay - fb.y0) < 0.01 || Math.abs(ay - fb.y1) < 0.01;
        const glazed = onFront && q.room_kind === 'back_room';
        const into = vert ? Math.sign((b.x0 + b.x1) / 2 - ax) : Math.sign((b.y0 + b.y1) / 2 - ay);
        const len = vert ? by2 - ay : bx2 - ax, gaps = [], seen = new Set();
        for (const c of conns) {
          const on = vert ? Math.abs(c.x - ax) < 0.06 && c.y > ay && c.y < by2 : Math.abs(c.y - ay) < 0.06 && c.x > ax && c.x < bx2;
          if (!on || seen.has(c.door_id)) continue;
          seen.add(c.door_id);
          const s0 = (vert ? c.y - ay : c.x - ax) - doorW / 2;
          gaps.push([s0, s0 + doorW]);
          if (!c.locked && glazed) leaves.push(vert ? box(doorW, 0.045, doorH, ax + (into * doorW) / 2, ay + s0 + doorW, Lv) : box(0.045, doorW, doorH, ax + s0 + doorW, ay + (into * doorW) / 2, Lv));
          else leaves.push(vert ? box(0.045, doorW, doorH, ax, ay + s0 + doorW / 2, Lv) : box(doorW, 0.045, doorH, ax + s0 + doorW / 2, ay, Lv));
        }
        gaps.sort((a2, c) => a2[0] - c[0]);
        const piece = (a2, c, z0, z1, list, thick) => {
          if (c - a2 < 0.02) return;
          const mid = (a2 + c) / 2;
          list.push(box(vert ? thick : c - a2, vert ? c - a2 : thick, z1 - z0, vert ? ax : ax + mid, vert ? ay + mid : ay, Lv + z0));
        };
        let s0 = 0;
        for (const [a2, c] of [...gaps, [len, len]]) {
          if (glazed) {
            piece(s0, a2, 0, 1.0, rails, 0.1);
            piece(s0, a2, 1.0, doorH, panes, 0.02);
            const bars = Math.max(1, Math.round((a2 - s0) / 0.7));
            for (let k = 0; k <= bars && a2 - s0 > 0.1; k++) piece(s0 + ((a2 - s0) * k) / bars - 0.025, s0 + ((a2 - s0) * k) / bars + 0.025, 1.0, doorH, rails, 0.07);
          } else piece(s0, a2, 0, doorH, solid, 0.1);
          s0 = c;
        }
        piece(0, len, doorH, ceil, glazed ? rails : solid, 0.1);
      }
    }
    put(g, solid, M.plaster, 'partitions');
    put(g, rails, roomPlain('#4d3a26'), 'screen');
    put(g, panes, M.glass, 'screen glass');
    put(g, leaves, roomPlain('#4a3824'), 'inner doors');
    for (const q of rooms) furnish(g, q, Lv);
    // the tubes over the room (rooms.json light: fluorescent tubes)
    const fr = bb(front);
    put(g, [box(along ? 0.12 : 1.4, along ? 1.4 : 0.12, 0.05, fr.x0 + (fr.x1 - fr.x0) * 0.35, (fr.y0 + fr.y1) / 2, Lv + ceil - 0.08), box(along ? 0.12 : 1.4, along ? 1.4 : 0.12, 0.05, fr.x0 + (fr.x1 - fr.x0) * 0.75, (fr.y0 + fr.y1) / 2, Lv + ceil - 0.08)], M.tube, 'tubes');
  }

  // ---------- open plots: yards, the landing ----------
  const built = plots.filter((p) => p.building);
  const IRON_BLUE = hex('#1d2b33'), IRONC = hex('#16181a'), TAR = hex('#241e18');
  const plainOuts = new Map();
  const plainOut = (c) => plainOuts.get(c) || (plainOuts.set(c, std('default', { vertexColors: false, color: c })), plainOuts.get(c));
  // posts with finials and two rails between a and b (map points with z); F01 60a-ground.js rail()
  function rail(B, a, b, o = {}) {
    const len = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.round(len / (o.pitch || 2))), h = o.h || 1.1, col = o.col || IRON_BLUE;
    for (let i = 0; i <= n; i++) {
      const t = i / n, x = a[0] + (b[0] - a[0]) * t, y = a[1] + (b[1] - a[1]) * t, z = a[2] + (b[2] - a[2]) * t;
      if ((i === 0 && o.noFirst) || (i === n && o.noLast)) continue;
      B.g0 = z;
      B.cbox('paint', x, y, z, 0.06, 0.06, h, col, { bevel: 0.008 });
      B.cbox('paint', x, y, z, 0.16, 0.16, 0.012, col);
      B.lathe('paint', x, y, z + h, [[0.03, 0], [0.042, 0.02], [0.03, 0.05], [0, 0.06]], 8, col);
    }
    B.g0 = null;
    for (const k of [0.5, 0.97]) B.tube('paint', [[a[0], a[1], a[2] + h * k], [b[0], b[1], b[2] + h * k]], 0.021, 6, col);
  }
  function yard(p) {
    const g = new THREE.Group();
    g.name = p.id;
    g.userData.ledgerPlace = p.id;
    root.add(g);
    mapTown.places.set(p.id, g);
    const b = p.bb, Lv = levelOf(p, (b.y0 + b.y1) / 2) + 0.02;
    const wallH = K('yard.wall_m'), gateW = K('yard.gate_m'), ds = doorsOf.get(p.id) || [];
    // the yard's ground on its own outline: setts that hold water readily (its gutter share)
    {
      const geo = new THREE.ShapeGeometry(new THREE.Shape(p.outline.map((q) => new THREE.Vector2(q[0], q[1])))).rotateX(-Math.PI / 2).translate(0, Lv, 0);
      geo.setAttribute('aux', new THREE.BufferAttribute(new Float32Array(geo.attributes.position.count).fill(GUT[6]), 1));
      put(g, [geo], MM.setts, 'yard ground');
    }
    // its walls on its own outline, a gap at each gate; an edge against a building is left, and of two yards sharing
    // a line the one with the longer edge walls it. Each edge is its own mesh, in three metre lengths.
    const B = new Dresser();
    const others = plots.filter((q) => q !== p && !q.building);
    p.outline.forEach((a, i) => {
      const c = p.outline[(i + 1) % p.outline.length];
      const len = Math.hypot(c[0] - a[0], c[1] - a[1]), ux = (c[0] - a[0]) / len, uy = (c[1] - a[1]) / len;
      const mx = (a[0] + c[0]) / 2, my = (a[1] + c[1]) / 2;
      if (len < 0.05 || built.some((q) => mx >= q.bb.x0 - 0.01 && mx <= q.bb.x1 + 0.01 && my >= q.bb.y0 - 0.01 && my <= q.bb.y1 + 0.01)) return;
      const flatEdge = a[0] === c[0] || a[1] === c[1];
      const shared = flatEdge && others.some((q) => q.outline.some((e, j) => {
        const f = q.outline[(j + 1) % q.outline.length], l2 = Math.hypot(f[0] - e[0], f[1] - e[1]);
        const same = a[1] === c[1] ? e[1] === f[1] && e[1] === a[1] && Math.min(e[0], f[0]) < Math.max(a[0], c[0]) && Math.max(e[0], f[0]) > Math.min(a[0], c[0]) : e[0] === f[0] && e[0] === a[0] && Math.min(e[1], f[1]) < Math.max(a[1], c[1]) && Math.max(e[1], f[1]) > Math.min(a[1], c[1]);
        return same && (l2 > len + 0.001 || (Math.abs(l2 - len) <= 0.001 && q.id < p.id));
      }));
      if (shared) return;
      const vault = MAP.vault_places.find((v) => Math.abs((v.x - a[0]) * uy - (v.y - a[1]) * ux) < 0.15 && (v.x - a[0]) * ux + (v.y - a[1]) * uy > 0 && (v.x - a[0]) * ux + (v.y - a[1]) * uy < len);
      const gaps = ds.map((q) => ({ t: (q.x - a[0]) * ux + (q.y - a[1]) * uy, off: Math.abs((q.x - a[0]) * uy - (q.y - a[1]) * ux) })).filter((q) => q.off < 0.2 && q.t > 0 && q.t < len).map((q) => [q.t - gateW / 2, q.t + gateW / 2]).sort((x, y) => x[0] - y[0]);
      const ang = Math.atan2(uy, ux), h = vault ? vault.height_m : wallH;
      B.sfx = '^' + i;
      let s0 = 0;
      for (const [g0, g1] of [...gaps, [len, len]]) {
        for (let s = s0; s < g0 - 0.05; s += 3) {
          const e = Math.min(g0, s + 3);
          B.g0 = Lv;
          B.at(a[0] + ux * s, a[1] + uy * s, Lv, ang, () => FR.yardWall(B, e - s, h, { fence: !!vault, seed: strSeed(p.id) + i, pier0: s === s0 && s0 > 0, pier1: e === g0 && g0 < len }));
          B.g0 = null;
        }
        s0 = g1;
      }
      B.sfx = '';
    });
    meshes(g, B, 'yard walls', noneOwn);
    for (const q of ds) plankDoor(g, q, Lv, gateW, wallH - 0.15, '#2f3a33');
    for (const rm of ROOMS.rooms.filter((q) => q.plot === p.id && Array.isArray(q.outline))) {
      if (rm.height_m > 0) {
        // an outhouse: dark brick under a felted roof, a plank door
        const rb = bb(rm), O = new Dresser();
        O.dirt = 0.8;
        O.g0 = Lv;
        O.box('brick_dark', rb.x0, rb.y0, Lv - 0.2, rb.x1, rb.y1, Lv + rm.height_m, WHITE);
        O.g0 = null;
        O.box('matt', rb.x0 - 0.1, rb.y0 - 0.1, Lv + rm.height_m, rb.x1 + 0.1, rb.y1 + 0.1, Lv + rm.height_m + 0.08, hex('#2f3336'), { bevel: 0.02 });
        if (Array.isArray(rm.entry_door_world)) {
          const [ex, ey] = rm.entry_door_world, cxr = (rb.x0 + rb.x1) / 2, cyr = (rb.y0 + rb.y1) / 2;
          const o2 = Math.abs(ex - cxr) / (rb.x1 - rb.x0) > Math.abs(ey - cyr) / (rb.y1 - rb.y0) ? [Math.sign(ex - cxr), 0] : [0, Math.sign(ey - cyr)];
          O.dirt = 0.9;
          O.at(ex + o2[0] * 0.03, ey + o2[1] * 0.03, Lv, Math.atan2(-o2[0], o2[1]) + Math.PI, () => O.at(-0.35, 0, 0, 0, () => FR.gate(O, 0.7, 1.85, '#3b3327')));
        }
        meshes(g, O, 'outhouse ' + rm.id, noneOwn);
      } else furnish(g, rm, Lv, true);
    }
  }
  function landing(p) {
    const g = new THREE.Group();
    g.name = p.id;
    g.userData.ledgerPlace = p.id;
    root.add(g);
    mapTown.places.set(p.id, g);
    const b = p.bb, x0 = b.x0, x1 = b.x1, y0 = b.y0, y1 = b.y1, cx = (x0 + x1) / 2, gap = K('landing.gangway_m') / 2;
    const B = new Dresser(), wood = hex('#4a3f33'), dark = TAR;
    // the deck (F01 60a-ground.js buildLanding): boards running out to sea, the gutter share uneven so water stands
    // in patches; edge beams, a kerb timber round the open edges, piles and walings tarred and green at the tide line
    {
      const bk = B.bucket('deck'), nx = 11, ny = 10, rows = [];
      for (let j = 0; j <= ny; j++) {
        const row = [];
        for (let i = 0; i <= nx; i++) {
          const x = x0 + ((x1 - x0) * i) / nx, y = y0 + ((y1 - y0) * j) / ny;
          B.aux = GUT[7] * (0.3 + 0.7 * hash('deck' + i, 'j' + j));
          row.push(B.v(bk, x, y, 0, 0, 0, 1, WHITE, y, x));
        }
        rows.push(row);
      }
      for (let j = 0; j < ny; j++)
        for (let i = 0; i < nx; i++) {
          bk.idx(rows[j][i], rows[j][i + 1], rows[j + 1][i + 1]);
          bk.idx(rows[j][i], rows[j + 1][i + 1], rows[j + 1][i]);
        }
      B.aux = 0;
    }
    B.dirt = 1;
    B.box('timber', x0, y0, -0.3, x1, y0 + 0.2, 0.0, wood, { skip: 'Z' });
    B.box('timber', x0, y0, -0.3, x0 + 0.2, y1, 0.0, wood, { skip: 'Z' });
    B.box('timber', x1 - 0.2, y0, -0.3, x1, y1, 0.0, wood, { skip: 'Z' });
    B.quad('timber', [x0, y1, -0.3], [x1, y1, -0.3], [x1, y0, -0.3], [x0, y0, -0.3], dark);
    for (const [ax, ay, bx2, by2] of [[x0, y0, x0 + 0.16, y1], [x1 - 0.16, y0, x1, y1], [x0, y0, cx - gap, y0 + 0.16], [cx + gap, y0, x1, y0 + 0.16]]) B.box('timber', ax, ay, 0, bx2, by2, 0.11, mulc(wood, 1.15), { bevel: 0.015 });
    for (let x = x0 + 1; x <= x1 - 1 + 0.01; x += 4)
      for (let y = y0 + 1; y <= y1 - 1 + 0.01; y += 4.5) {
        B.cyl('timber', x, y, -drop - 2.5, -0.3, 0.2, 0.17, 10, (px, py, z) => (z < 2.9 ? hex('#1f2a1e') : z < 3.7 ? hex('#2b2a22') : dark));
        if (y + 4.5 <= y1) B.box('timber', x - 0.09, y, -1.0, x + 0.09, y + 4.5, -0.78, dark);
      }
    for (let y = y0 + 1; y <= y1 - 1 + 0.01; y += 4.5) B.box('timber', x0 + 1, y - 0.08, -0.62, x1 - 1, y + 0.08, -0.4, dark);
    // rails on three sides, the seaward side open at the gangway
    rail(B, [x0 + 0.1, y1 - 0.3, 0.11], [x0 + 0.1, y0 + 0.1, 0.11]);
    rail(B, [x1 - 0.1, y1 - 0.3, 0.11], [x1 - 0.1, y0 + 0.1, 0.11]);
    rail(B, [x0 + 0.1, y0 + 0.1, 0.11], [cx - gap - 0.08, y0 + 0.1, 0.11], { noFirst: true });
    rail(B, [cx + gap + 0.08, y0 + 0.1, 0.11], [x1 - 0.1, y0 + 0.1, 0.11], { noLast: true });
    // the gangway: six metres down to the lower stage, cleated boards and a hand rail each side (a mesh of its own)
    B.sfx = '^g';
    {
      const gz = -1.2, gy = y0 - 6, n = 12;
      for (let i = 0; i < n; i++) {
        const ya = y0 + ((gy - y0) * i) / n, yb = y0 + ((gy - y0) * (i + 1)) / n, za = (gz * i) / n, zb = (gz * (i + 1)) / n;
        B.dirt = 0;
        B.quad('deck', [cx - gap, yb, zb], [cx + gap, yb, zb], [cx + gap, ya, za], [cx - gap, ya, za], WHITE, [[yb, cx - gap], [yb, cx + gap], [ya, cx + gap], [ya, cx - gap]]);
        B.dirt = 1;
        B.box('timber', cx - gap + 0.1, ya - 0.03, za - 0.01, cx + gap - 0.1, ya + 0.03, za + 0.03, mulc(wood, 0.8));
      }
      B.quad('timber', [cx - gap, y0, -0.25], [cx + gap, y0, -0.25], [cx + gap, gy, gz - 0.25], [cx - gap, gy, gz - 0.25], dark);
      for (const s of [-1, 1]) {
        B.bar('timber', [cx + s * gap, y0, -0.12], [cx + s * gap, gy, gz - 0.12], 0.1, 0.26, wood);
        rail(B, [cx + s * (gap - 0.05), y0 - 0.1, 0.0], [cx + s * (gap - 0.05), gy + 0.1, gz], { pitch: 1.5, h: 1.05 });
      }
    }
    B.sfx = '';
    meshes(g, B, 'landing', (key, base) => base === 'deck');
    for (const q of doorsOf.get(p.id) || []) {
      // a pair of barred iron gates, hung on their posts and standing open onto the deck
      const L = new Dresser();
      for (const s of [-1, 1]) {
        const px = q.x + s * 1.55, py = q.y - 0.12;
        L.dirt = 0.8;
        L.g0 = 0;
        L.cbox('paint', px, py, 0, 0.14, 0.14, 1.5, IRONC, { bevel: 0.012 });
        L.lathe('paint', px, py, 1.5, [[0.07, 0], [0.085, 0.03], [0.05, 0.08], [0.06, 0.13], [0, 0.17]], 8, IRONC);
        L.g0 = null;
        L.at(px, py, 0.06, -Math.PI / 2 + s * 0.32, () => {
          const len = 1.42;
          L.bar('paint', [0, 0, 0.14], [len, 0, 0.14], 0.035, 0.05, IRONC);
          L.bar('paint', [0, 0, 1.2], [len, 0, 1.2], 0.035, 0.05, IRONC);
          L.bar('paint', [len, 0, 0.1], [len, 0, 1.26], 0.04, 0.04, IRONC);
          for (let i = 1; i < 9; i++) L.tube('paint', [[(len * i) / 9, 0, 0.14], [(len * i) / 9, 0, 1.2 + (i % 2 ? 0.1 : 0.16)]], 0.011, 5, IRONC);
          L.bar('paint', [0, 0, 0.14], [len, 0, 1.2], 0.02, 0.03, IRONC);
        });
      }
      doorAt(g, q, q.x, q.y, 0.02, L);
    }
  }
  // a roofed shelter: iron posts, panels to the waist, glass above, a flat roof, a bench; open toward the road it
  // serves (F01 60z-street.js shelterAt). Its box is one of 5.12.1's sheltered boxes.
  function shelterBox(B, id, kindOf, x0, y0, x1, y1, z, h, open) {
    const gr = hex('#243a30'), by = open > 0 ? y0 : y1, fy = open > 0 ? y1 : y0;
    B.dirt = 0.9;
    B.g0 = z;
    for (const [x, y] of [[x0, y0], [x1, y0], [x0, y1], [x1, y1], [(x0 + x1) / 2, by]]) B.cbox('paint', x, y, z, 0.09, 0.09, h, gr, { bevel: 0.01 });
    B.g0 = null;
    B.box('paint', x0 - 0.2, y0 - 0.25, z + h, x1 + 0.2, y1 + 0.25, z + h + 0.1, mulc(gr, 0.8), { bevel: 0.02 });
    B.box('metal', x0 - 0.22, fy - 0.03 + open * 0.28, z + h - 0.05, x1 + 0.22, fy + 0.03 + open * 0.28, z + h + 0.06, hex('#4a4d4c'));
    B.box('paint', x0, by - 0.025, z + 0.05, x1, by + 0.025, z + 0.95, gr);
    B.box('paint', x0 - 0.025, y0, z + 0.05, x0 + 0.025, y1, z + 0.95, gr);
    B.box('paint', x1 - 0.025, y0, z + 0.05, x1 + 0.025, y1, z + 0.95, gr);
    B.dirt = 0.1;
    const pane = (a, b2) => {
      B.quad('glasst', [a[0], a[1], z + 0.95], [b2[0], b2[1], z + 0.95], [b2[0], b2[1], z + h], [a[0], a[1], z + h]);
      B.quad('glasst', [b2[0], b2[1], z + 0.95], [a[0], a[1], z + 0.95], [a[0], a[1], z + h], [b2[0], b2[1], z + h]);
    };
    pane([x0, by], [x1, by]);
    pane([x0, y0], [x0, y1]);
    pane([x1, y0], [x1, y1]);
    B.dirt = 0.8;
    B.box('timber', x0 + 0.2, by + open * 0.1 - (open > 0 ? 0 : 0.4), z + 0.42, x1 - 0.2, by + open * 0.1 + (open > 0 ? 0.4 : 0), z + 0.47, hex('#5a4630'), { bevel: 0.01 });
    B.dirt = 1;
    mapTown.sheltered.push({ id, kind: kindOf, min: [x0 - 0.2, y0 - 0.25, z], max: [x1 + 0.2, y1 + 0.25, z + h] });
  }
  function shelter(p) {
    const g = new THREE.Group();
    g.name = p.id;
    g.userData.ledgerPlace = p.id;
    root.add(g);
    mapTown.places.set(p.id, g);
    const b = p.bb, cy = (b.y0 + b.y1) / 2, B = new Dresser(), row = MAP.shelters.find((s) => s.at === p.id);
    shelterBox(B, row ? row.id : p.id, 'shelter', b.x0, b.y0, b.x1, b.y1, 0, K('shelter.height_m'), cy < 0 ? 1 : -1);
    meshes(g, B, 'shelter');
  }
  for (const p of plots) {
    if (p.building && p.use === 'shelter') shelter(p);
    else if (p.building && isRect(p, p.bb)) building(p);
    else if (p.building && turnedRect(p)) building(p, siteOf(p));
    else if (p.building) {
      // a plot of some other shape: its carcass alone, walls on its own outline, at its street's level (no such
      // plot stands in the zone yet; the kit's front for it waits until one does)
      const g = new THREE.Group();
      g.name = p.id;
      root.add(g);
      const s = new THREE.Shape(p.outline.map((q) => new THREE.Vector2(q[0], q[1])));
      const first = (doorsOf.get(p.id) || [])[0], lv = levelOf(p, first ? first.y : (p.bb.y0 + p.bb.y1) / 2, first ? first.x : undefined);
      const h = lv + K('terrace.storey_m') * (p.storeys || 1) + 0.1;
      put(g, [new THREE.ExtrudeGeometry(s, { depth: h, bevelEnabled: false }).rotateX(-Math.PI / 2).translate(0, -0.1, 0)], MM.brick_dark, 'carcass');
      for (const q of doorsOf.get(p.id) || []) plankDoor(g, q, levelOf(p, q.y, q.x) + 0.02, K('door.width_m'), K('door.height_m'), '#3b3327');
    } else if (p.use === 'landing') landing(p);
    else yard(p);
  }

  // ---------- the land between (INV-23): one ground through every way's levels, kept under each plot's floor ----------
  {
    const pts = MAP.roads.flatMap((r) => stations(r).flat());
    const floors = plots.map((p) => {
      const ds = doorsOf.get(p.id) || [], fd = ds.find((d) => d.kind === 'front') || ds[0], my = (p.bb.y0 + p.bb.y1) / 2;
      return { b: p.bb, z: p.use === 'landing' ? 0 : p.building ? levelOf(p, fd ? fd.y : my, fd ? fd.x : (p.bb.x0 + p.bb.x1) / 2) : levelOf(p, my) };
    });
    const step = K('land.step_m'), near = step * 1.42 + 0.2;
    const groundAt = (x, y) => {
      let sw = 0, sz = 0;
      for (const q of pts) {
        const d2 = (q.x - x) ** 2 + (q.y - y) ** 2 + 1, wgt = 1 / (d2 * d2);
        sw += wgt;
        sz += wgt * q.z;
      }
      let z = (sw ? sz / sw : 0) - 0.09;
      // within a cell of a plot the land keeps under that plot's floor, so no slope shows through a yard or a room
      for (const f of floors) if (x > f.b.x0 - near && x < f.b.x1 + near && y > f.b.y0 - near && y < f.b.y1 + near) z = Math.min(z, f.z - 0.08);
      return z;
    };
    const run = (a, b, before, after) => {
      const out = before.map((d) => a - d);
      for (let v = a; v < b - 0.01; v += step) out.push(v);
      out.push(b);
      return out.concat(after.map((d) => b + d));
    };
    const xs = run(ZONE.x0, ZONE.x1, [80, 40, 20, 10], [10, 20, 40, 80, 120]), ys = run(MAP.quay_edges[0].pts[0][1] + 0.3, ZONE.y1, [], [10, 20, 40, 80, 160]);
    const pos = [], uv = [], idx = [];
    for (const x of xs)
      for (const y of ys) {
        pos.push([x, y, groundAt(x, y)]);
        uv.push([x, y]);
      }
    for (let i = 0; i < xs.length - 1; i++)
      for (let j = 0; j < ys.length - 1; j++) {
        if (wetAt((xs[i] + xs[i + 1]) / 2, (ys[j] + ys[j + 1]) / 2)) continue; // C5b (B-156): no land over the map's water or a span
        const a = i * ys.length + j, c = a + ys.length;
        idx.push(a, a + 1, c, a + 1, c + 1, c);
      }
    const landGeo = shape(pos, uv, idx);
    landGeo.setAttribute('aux', new THREE.BufferAttribute(new Float32Array(pos.length).fill(GUT[5]), 1));
    put(G, [landGeo], MM.setts, 'the land');
    landAt = (x, y) => groundAt(x, y) - 0.02; // a thing off the ways stands a touch into the land, never over it
  }

  // ---------- the ranks (4.2.1; canon: a rank outside) ----------
  for (const rk of MAP.cab_ranks) {
    const [[ax, ay], [bx2, by2]] = rk.pts;
    if (!inZone(ax, ay)) continue;
    const half = K('rank.width_m') / 2 + 0.03, len = Math.hypot(bx2 - ax, by2 - ay), dx = (bx2 - ax) / len, dy = (by2 - ay) / len;
    const nu = Math.max(2, Math.round(len)), nv = 10, pos = [], uv = [], idx = [];
    for (let i = 0; i <= nu; i++)
      for (let j = 0; j <= nv; j++) {
        const x = ax + dx * len * (i / nu) - dy * half * (2 * (j / nv) - 1), y = ay + dy * len * (i / nu) + dx * half * (2 * (j / nv) - 1);
        pos.push([x, y, surface(x, y) + 0.015]);
        uv.push([1 - i / nu, 1 - j / nv]); // read from the carriageway's side, left to right
      }
    for (let i = 0; i < nu; i++)
      for (let j = 0; j < nv; j++) {
        const a = i * (nv + 1) + j, c = a + nv + 1;
        idx.push(a, a + 1, c, a + 1, c + 1, c);
      }
    let raised = 0;
    const low = surface(ax - dy * half * -0.9 + dx * len * 0.5, ay + dx * half * -0.9 + dy * len * 0.5), lowB = surface(ax - dy * half * 0.9 + dx * len * 0.5, ay + dx * half * 0.9 + dy * len * 0.5);
    for (let j = 0; j <= nv; j++) if (surface(ax + dx * len * 0.5 - dy * half * (2 * (j / nv) - 1), ay + dy * len * 0.5 + dx * half * (2 * (j / nv) - 1)) > Math.min(low, lowB) + 0.05) raised++;
    // the public rank at the landing is lettered; the firm's own bay is plain (data/vehicles.json: its cars say CARS, never taxi)
    const rankMat = std('marking', { vertexColors: false, map: rankTex(rk.holder ? '' : 'TAXIS', Math.min(0.7, raised / (nv + 1))), transparent: true, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }, { ground: true, kind: 'paint' });
    const m = put(root, [shape(pos, uv, idx)], rankMat, rk.id);
    m.userData.kind = 'asphalt';
    m.userData.ledgerPlace = rk.id;
    mapTown.places.set(rk.id, m);
  }

  // ---------- the street's things, each where the map puts it (F01 60d-things.js, 60z-street.js) ----------
  const SB = new Dresser();
  const toward = (x, y, id) => {
    const r = road(id);
    if (!r) return [0, -1];
    const d0 = distTo(r, x, y), ex = distTo(r, x + 0.5, y) - d0, ey = distTo(r, x, y + 0.5) - d0;
    return Math.abs(ex) > Math.abs(ey) ? [-Math.sign(ex), 0] : [0, -Math.sign(ey)];
  };
  for (const c of MAP.lamp_columns) {
    if (!inZone(c.x, c.y)) continue;
    const z = surface(c.x, c.y), t = toward(c.x, c.y, c.road), lp = FR.lampColumn(SB, c.x, c.y, z, t[0], t[1], c.height_m);
    mapTown.lamps.push({ id: c.id, x: lp[0], y: lp[1], z: lp[2], ground: surface(lp[0], lp[1]) });
  }
  for (const q of MAP.bollards) {
    if (!inZone(q.x, q.y)) continue;
    if (q.kind === 'mooring_bollard') FR.mooringBollard(SB, q.x, q.y, surface(q.x, q.y) + 0.05, strSeed(q.id));
    else if (!onCarriageway(q.x, q.y)) FR.laneBollard(SB, q.x, q.y, surface(q.x, q.y)); // nothing stands in a carriageway
  }
  for (const q of MAP.quay_ladders) if (inZone(q.x, q.y)) FR.quayLadder(SB, q.x, q.y, drop);
  for (const q of MAP.phone_boxes) if (inZone(q.x, q.y)) FR.kiosk(SB, q.x, q.y, surface(q.x, q.y));
  for (const q of MAP.street_furniture) {
    if (!inZone(q.x, q.y)) continue;
    const z = surface(q.x, q.y);
    if (q.kind === 'pillar_box') FR.pillarBox(SB, q.x, q.y, z);
    else if (q.kind === 'dustbin') dustbin(SB, q.x, q.y, z, strSeed(q.id), false);
    else if (q.kind === 'bench') {
      const t = toward(q.x, q.y, 'quay_road');
      bench(SB, q.x, q.y, z, Math.atan2(t[0], -t[1]));
    }
    else if (q.kind === 'bus_stop') {
      FR.busStop(SB, q.x, q.y, z);
      // the stop's shelter (data/map.json shelters: a bus shelter at this stop), standing at the pavement's back, open to the road
      const row = MAP.shelters.find((s) => s.at === q.id), t = toward(q.x, q.y, 'quay_street');
      if (row && t[0]) {
        const BS = lookNum('look.bus_shelter'), cx2 = q.x - t[0] * BS[3], zl = Math.min(surface(cx2, q.y - BS[0] / 2), surface(cx2, q.y + BS[0] / 2)) - 0.03;
        SB.at(cx2, q.y + BS[4], zl, t[0] > 0 ? Math.PI / 2 : -Math.PI / 2, () => shelterBox(SB, null, null, -BS[0] / 2, -BS[1] / 2, BS[0] / 2, BS[1] / 2, 0, BS[2], -1));
        mapTown.sheltered.pop();
        mapTown.sheltered.push({ id: row.id, kind: 'bus_shelter', min: [cx2 - BS[1] / 2 - 0.25, q.y + BS[4] - BS[0] / 2 - 0.2, zl], max: [cx2 + BS[1] / 2 + 0.25, q.y + BS[4] + BS[0] / 2 + 0.2, zl + BS[2]] });
      }
    }
  }
  for (const q of MAP.name_plates) {
    if (!inZone(q.x, q.y)) continue;
    const t = toward(q.x, q.y, q.road);
    FR.namePlate(SB, q.text, q.x + t[0] * 0.03, q.y + t[1] * 0.03, surface(q.x, q.y) + 2.45, t[0], t[1]);
  }
  // C5b (LOOK-F01-GROUND; C5b-O4): where a built plot's front stands a little behind a pavement's back, the flags run
  // on to it (look.pavement_back_m), so no strip of setts is left between a pavement and a wall
  {
    const BACK = lookNum('look.pavement_back_m'), pos = [], uv = [], idx = [];
    for (const r of MAP.roads) {
      const half = r.carriageway_m / 2;
      for (const [sideOf, sgn] of [[r.left, 1], [r.right, -1]]) {
        if (!sideOf || sideOf.kind !== 'pavement' || !sideOf.width_m) continue;
        const o = half + sideOf.width_m, z = (r.kerb_upstand_m || 0) + 0.001;
        const reach = (s) => {
          for (let g = 0.125; g <= BACK + 0.001; g += 0.125) {
            const x = s.x + s.nx * sgn * (o + g + 0.02), y = s.y + s.ny * sgn * (o + g + 0.02);
            if (plots.some((q) => x >= q.bb.x0 && x <= q.bb.x1 && y >= q.bb.y0 && y <= q.bb.y1)) return g;
          }
          return 0;
        };
        for (const seg of stations(r))
          for (let i = 0; i < seg.length - 1; i++) {
            const s = seg[i], u = seg[i + 1], gs = reach(s), gu = reach(u);
            if (!gs || !gu) continue;
            const n = pos.length;
            for (const [p, g] of [[s, gs], [u, gu]])
              for (const off of sgn > 0 ? [o, o + g] : [-o - g, -o]) {
                pos.push([p.x + p.nx * off, p.y + p.ny * off, p.z + z]);
                uv.push([p.x + p.nx * off, p.y + p.ny * off]);
              }
            idx.push(n, n + 1, n + 2, n + 1, n + 3, n + 2);
          }
      }
    }
    if (pos.length) {
      const fg = shape(pos, uv, idx);
      fg.setAttribute('aux', new THREE.BufferAttribute(new Float32Array(pos.length).fill(GUT[5]), 1));
      put(G, [fg], MM.flags, 'flags to the fronts');
    }
  }
  // C5b (LOOK-F01-GEN): the street's dressing (dress.js): the map's props grown into clusters, the working quay, the
  // landing's clutter and fittings with the ferry, boats, the paint on the roads, and what lies beyond the zone
  dressStreet({
    MAP, root, put, quad, tbox, M, surface, onCarriageway, toward, ZONE, drop, K, SHOPS, stacks, sheet, mats: MM,
    far: () => std('default', { side: THREE.DoubleSide }),
    lettered: (o) => std('label', Object.assign({ vertexColors: false }, o)),
    levelOn: (id, x, y) => {
      const r = road(id);
      return r ? roadLevel(r, x, y, nearOn(r, x, y)) : 0;
    },
    built: new Set(plots.map((p) => p.id)),
  });
  meshes(root, SB, 'street things');
  {
    const made = GB.geometries(), kinds = new Set([...made.keys(), ...Object.keys(lay)]);
    for (const k of kinds) put(G, [made.get(k), ...(lay[k] || [])], MM[k], 'made ground ' + k);
  }
  // the pooled buckets of every front, yard wall, outhouse and the landing's fittings: one mesh a material
  {
    const pooled = new THREE.Group();
    pooled.name = 'fronts';
    root.add(pooled);
    for (const [base, list] of POOL) {
      const mesh = put(pooled, list, MM[base], 'fronts ' + base);
      // a room behind glass is too small a thing for the street's mirror
      if (mesh && MM[base].userData.room) mesh.userData.noMirror = true;
    }
    const dressing = root.getObjectByName('street dressing');
    if (dressing) dressing.userData.noMirror = true; // nor are the props: the mirror is read wide and dark
  }
  // C5b (LOOK-F01-CARS): the parked cars of data/vehicles.json, each its own marked object (parkedcars.js)
  let carGlass = null;
  const carPaints = [];
  {
    const CF = lookNum('look.car_finish');
    const trim = (o) => {
      const m = std('car_trim', Object.assign({ side: THREE.DoubleSide }, o));
      return m;
    };
    parkCars({
      MAP, root, put, ZONE,
      levelOn: (id, x, y) => {
        const r = road(id);
        return r ? roadLevel(r, x, y, nearOn(r, x, y)) : 0;
      },
      under: (id, min, max) => mapTown.sheltered.push({ id: 'under_' + id, kind: 'car', min, max }),
      mats: {
        // the paint takes a class's livery sheet (shut lines, rubbing strips, surrounds); the car's colour is in its corners
        paintOn: (map) => {
          // the study's paint: a clear coat over the colour, with the street's picture in it once that is taken
          const m = grimed(new THREE.MeshPhysicalMaterial({ map, vertexColors: true, roughness: CF[0], metalness: CF[1], clearcoat: CF[8], clearcoatRoughness: CF[9], side: THREE.DoubleSide }), 'car_paint', { kind: 'paint' });
          carPaints.push(m);
          return m;
        },
        fadePaint: (mesh, m) => fadeGlassByNight(mesh, m),
        wheel: (map) => trim({ map, vertexColors: false }),
        bright: trim({ roughness: CF[2], metalness: CF[3] }),
        trim: trim({}),
        glass: (carGlass = new THREE.MeshStandardMaterial({ color: lookHex('look.colour.car_glass_rgb'), transparent: true, opacity: CF[4], roughness: CF[5], metalness: CF[6], envMapIntensity: CF[7], depthWrite: false, side: THREE.DoubleSide })),
        fadeGlass: (mesh) => fadeGlassByNight(mesh, carGlass),
        plate: (map) => trim({ map, vertexColors: false }),
      },
    });
  }
  sheet.done();
  // Coal smoke from the pots with a fire under them (F01 70-render.js, its smoke): soft puffs that lean with the wind
  // and thin as they rise, all of them one drawing. Their places and sizes come from a seed in data, so the same on
  // every load; the puffs' own grain drifts with the picture's time. effects.js sets their tone by the light.
  if (mapTown.smokes.length) {
    const SM = lookNum('look.chimney_smoke'), PN = Math.round(SM[0]), n = mapTown.smokes.length * PN, g = new THREE.InstancedBufferGeometry(), aP = new Float32Array(n * 4), aA = new Float32Array(n * 2), q = rng(SM[5]);
    let k = 0;
    g.setAttribute('position', new THREE.Float32BufferAttribute([-0.5, -0.5, 0, 0.5, -0.5, 0, 0.5, 0.5, 0, -0.5, 0.5, 0], 3));
    g.setIndex([0, 1, 2, 0, 2, 3]);
    for (const [x, y, z] of mapTown.smokes)
      for (let i = 0; i < PN; i++) {
        const t = (i + q() * 0.7) / PN, w = t * SM[1], j = (q() - 0.5) * 0.9 * t;
        aP.set([x + 0.81 * w - 0.59 * j, z + t * 1.7 + t * t * SM[2] + (q() - 0.5) * 0.3 * t, -(y + 0.59 * w + 0.81 * j), 0.4 + t * SM[3]], k * 4);
        aA.set([SM[4] * Math.pow(1 - t, 0.9) * (0.6 + 0.4 * q()), q() * 40], k * 2);
        k++;
      }
    g.setAttribute('aP', new THREE.InstancedBufferAttribute(aP, 4));
    g.setAttribute('aA', new THREE.InstancedBufferAttribute(aA, 2));
    g.instanceCount = n;
    const smoke = new THREE.Mesh(
      g,
      new THREE.ShaderMaterial({
        uniforms: { uCol: { value: new THREE.Vector3(0.3, 0.31, 0.33) }, tRand: U.tRand, uTime: U.uTime },
        transparent: true,
        depthWrite: false,
        blending: THREE.CustomBlending,
        blendSrc: THREE.OneFactor,
        blendDst: THREE.OneMinusSrcAlphaFactor,
        vertexShader: 'attribute vec4 aP; attribute vec2 aA; varying vec2 vQ; varying vec2 vA; void main(){ vec4 mv = viewMatrix * modelMatrix * vec4(aP.xyz, 1.0); mv.xy += position.xy * aP.w; vQ = position.xy; vA = aA; gl_Position = projectionMatrix * mv; }',
        fragmentShader: 'uniform vec3 uCol; uniform sampler2D tRand; uniform float uTime; varying vec2 vQ; varying vec2 vA; void main(){ float d = length(vQ) * 2.0; vec2 p = vQ * 2.6 + vA.y + vec2(uTime * 0.05, -uTime * 0.11); vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); float n = texture2D(tRand, (i + f + 0.5) / 256.0).r; float a = smoothstep(1.0, 0.15, d + (n - 0.5) * 0.7) * vA.x; gl_FragColor = vec4(uCol * (0.8 + 0.4 * n) * a, a); }',
      }),
    );
    smoke.name = 'chimney smoke';
    smoke.frustumCulled = false;
    smoke.renderOrder = 15;
    smoke.userData.noMirror = true;
    root.add(smoke);
    mapTown.smokeTone = smoke.material.uniforms.uCol.value;
  }
  // ---------- the lamps' pools by night, baked into one map (5.4.2, 5.12.8; light-weather.json lamp) ----------
  // red: each sodium lantern's pool on the ground, the data's profile (inverse square with cosine and a soft edge from
  // the cone's inner to its outer angle), 1 under the lamp; green: what a lit shop front throws on its pavement, dying
  // away from the glass; blue: the ground's height there over 16. One texel is look.lamp_map[0] metres.
  {
    const LM = lookNum('look.lamp_map'), cell = LM[0], x0 = ZONE.x0 - 10, x1 = ZONE.x1 + 20, yA = -34, yB = ZONE.y1 + 10;
    const W = Math.ceil((x1 - x0) / cell), H = Math.ceil((yB - yA) / cell), data = new Uint8Array(W * H * 4), R = new Float32Array(W * H), Gc = new Float32Array(W * H), Z = new Float32Array(W * H);
    const lampH = LM[1], inner = Math.cos((LM[2] * Math.PI) / 180), outer = Math.cos((LM[3] * Math.PI) / 180), skirt = LM[4], reach = LM[5];
    // a texel at column i, row j stands at map x = x0 + (i + 0.5) cell, map y = yB - (j + 0.5) cell (world z = -y)
    const cellOf = (x, y) => [Math.floor((x - x0) / cell), Math.floor((yB - y) / cell)];
    for (const lp of mapTown.lamps) {
      const [ci, cj] = cellOf(lp.x, lp.y), k = Math.ceil(reach / cell);
      for (let j = Math.max(0, cj - k); j <= Math.min(H - 1, cj + k); j++)
        for (let i = Math.max(0, ci - k); i <= Math.min(W - 1, ci + k); i++) {
          const x = x0 + (i + 0.5) * cell, y = yB - (j + 0.5) * cell, r = Math.hypot(x - lp.x, y - lp.y);
          if (r > reach) continue;
          const dist = Math.hypot(r, lampH), cosT = lampH / dist, edge = clamp((cosT - outer) / (inner - outer), 0, 1), e = edge * edge * (3 - 2 * edge);
          const v = (cosT * cosT * cosT) * e + skirt * Math.exp(-r / (reach * 0.35)) * (1 - r / reach);
          const q = j * W + i;
          if (v > R[q]) Z[q] = lp.ground;
          R[q] = Math.max(R[q], v);
        }
    }
    for (const s of mapTown.shopLights) {
      const [ax, ay] = s.a, [bx, by] = s.b, len = Math.hypot(bx - ax, by - ay), ux = (bx - ax) / len, uy = (by - ay) / len, out = LM[6];
      const xs = [ax, bx, ax + s.n[0] * out, bx + s.n[0] * out], ys = [ay, by, ay + s.n[1] * out, by + s.n[1] * out];
      const [i0, j1] = cellOf(Math.min(...xs) - 1, Math.min(...ys) - 1), [i1, j0] = cellOf(Math.max(...xs) + 1, Math.max(...ys) + 1);
      for (let j = Math.max(0, j0); j <= Math.min(H - 1, j1); j++)
        for (let i = Math.max(0, i0); i <= Math.min(W - 1, i1); i++) {
          const x = x0 + (i + 0.5) * cell, y = yB - (j + 0.5) * cell, t = (x - ax) * ux + (y - ay) * uy, d = (x - ax) * s.n[0] + (y - ay) * s.n[1];
          if (d < -0.2 || d > out) continue;
          const side = clamp(Math.min(t + 0.6, len + 0.6 - t) / 1.0, 0, 1), v = side * Math.exp(-Math.max(d, 0) / (out * 0.33)) * (1 - Math.max(d, 0) / out);
          const q = j * W + i;
          if (v > Gc[q]) {
            Gc[q] = v;
            if (R[q] < 0.02) Z[q] = s.z;
          }
        }
    }
    for (let q = 0; q < W * H; q++) {
      data[q * 4] = Math.round(clamp(R[q], 0, 1) * 255);
      data[q * 4 + 1] = Math.round(clamp(Gc[q], 0, 1) * 255);
      data[q * 4 + 2] = Math.round(clamp(Z[q] / 16, 0, 1) * 255);
      data[q * 4 + 3] = 255;
    }
    const t = new THREE.DataTexture(data, W, H, THREE.RGBAFormat);
    t.magFilter = t.minFilter = THREE.LinearFilter;
    t.needsUpdate = true;
    U.uTownLamp.value = t;
    // world x runs with the columns; world z = -y runs with the rows from the north edge
    U.uTownLampBox.value.set(x0, -yB, 1 / (W * cell), 1 / (H * cell));
  }
  // real glass reflecting the street (4.3.1; his ruling of 4 Oct): one picture of the street all round, taken once
  // from just outside the office's window, is what the town's plate glass and the cars' glass and paint reflect
  if (renderer && mapTown.glassAt) {
    const target = new THREE.WebGLCubeRenderTarget(256), eye = new THREE.CubeCamera(0.2, 400, target);
    const [gx, gy, gz] = mapTown.glassAt;
    eye.position.set(gx, gz, -gy);
    MM.glasst.visible = false;
    eye.update(renderer, scene);
    MM.glasst.visible = true;
    // made ready for a smooth material here and now, not in the middle of a later frame
    const maker = new THREE.PMREMGenerator(renderer);
    const env = maker.fromCubemap(target.texture).texture;
    for (const m of [MM.glasst, ...(carGlass ? [carGlass, ...carPaints] : [])]) {
      m.envMap = env;
      m.userData.ownEnv = true;
      m.needsUpdate = true;
    }
    mapTown.glassEnv = { mat: MM.glasst, full: lookNum('look.plate_glass_mirror') };
    target.dispose();
  }
  return root;
}
