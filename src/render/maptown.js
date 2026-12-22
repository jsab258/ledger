// Builds: 4.1.1 4.1.5 4.2.1 4.3.1 5.3.1 D19 INV-22 INV-23 INV-24 (A4a, Quay Street from the map).
// The town drawn from data/map.json on its plots and road plan, in the map's own frame as the harness reads it:
// world x = map x (east), world y = map z (up), world z = minus map y (north is world -z). That is a quarter turn of
// the map, never its mirror image: every helper below takes map places and turns them, so lettering reads true and
// left stays left (the verifier's ruling of 9 Dec on B-070). Doors come only from harness/whitelist.json
// (each drawn once, marked userData.ledgerDoor with its whitelist id); rooms and their furniture from data/rooms.json;
// the kit's measures from data/tune.json (group kit, each row with its src). Colours and small trims are looks and
// stay here (presentation). Nothing here is simulation: it reads no clock and no chance.
import { worldFont } from './faces.js';
import { grimeBake, grimed } from './grime.js';
import { dressStreet } from './dress.js';
import { parkCars } from './parkedcars.js';
import { setDrawnGround, setDrawnWalls, drawnGroundAt } from '../qr/world.js';
import { markStanding } from './standing.js';
import { lookNum, lookHex, lookTones } from './look.js';
import { THREE, U, OLD, ROOM_LAMPS, brickTex, slateTex, groundTex, plainTex, signTex, textTex, canvas, tex, wallBox, bevelBoxG, bevelCylG, mergeGeometries } from './core.js';
// The plan and the rooms come as their texts and are read here, on the drawing's own side (the data spine offers
// presentation nothing of its own): the same two texts the spine bundles, so the page carries each once, and each
// is parsed when the town is built.
import MAP_TEXT from '../../data/map.json' with { type: 'text' };
import ROOMS_TEXT from '../../data/rooms.json' with { type: 'text' };
import LAB_TEXT from '../../data/labs.json' with { type: 'text' };
import { num } from '../game/data.js';
import { yardBarriers, boundsFence, roomBuilt } from '../game/mapwalk.js';
import TUNE from '../../data/tune.json' with { type: 'json' };
import WL from '../../harness/whitelist.json' with { type: 'json' };

const K = (k) => num('kit.' + k);
// 5.12.5 (the baker's brick): the height of a course with its joint (data/look.json)
const COURSE_MM = lookNum('look.brick_course_mm');
// 5.12.5 (rounded edges): the bevel, and the least size a piece must have every way to take it (data/look.json)
const RELIEF = lookNum('look.brick_relief');
const BEVEL_M = lookNum('look.bevel_m'),
  BEVEL_MIN_M = BEVEL_M * lookNum('look.bevel_min_side_bevels');
// C5b (B-156): the made ground's cell, and how far a span's strip reaches past its footway (data/look.json)
const MADE_CELL_M = lookNum('look.made_ground_cell_m'),
  SPAN_EDGE_M = lookNum('look.span_edge_m');
// C5b (B-157): a gable end's windows: how far a side wall must stand clear of any building, and where along the
// half depth toward the front the sash sits
const GABLE = lookNum('look.gable_window');
// C5b: a shop's name painted on its free gable end (data/look.json look.gable_name; gableNameTex below)
const GNAME = lookNum('look.gable_name');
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
const SHOPS = new Set(['cab_office', 'fishmonger', 'pawnbroker', 'empty_shop', 'launderette', 'grocer', 'ship_chandler', 'newsagent', 'ironmonger', 'tea_room', 'caff', 'coin_shop', 'second_hand_shop', 'chip_shop']);
const HOUSES = new Set(['home', 'boarding_house']);
const FASCIAS = [['#1d2a5c', '#f3e9c6'], ['#5a1f1a', '#e9c96a'], ['#27402f', '#efe6c8'], ['#e8e2d0', '#1f4a6b'], ['#2b6f7c', '#fff6da'], ['#3a3a38', '#e6dcc0'], ['#6f4f1c', '#f4ecd2']];
const DOORS = ['#27402f', '#5a1f1a', '#1d2a5c', '#3b2a1c', '#15181a', '#6b6b61'];
const FONTS = ['cab', 'slab', 'serif', 'round'];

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
  for (const g of list) grimeBake(g, !material.userData.ground);
  const g = list.length === 1 ? list[0] : mergeGeometries(list, false);
  const m = new THREE.Mesh(g, material);
  m.name = name || '';
  // C5b (LOOK-F01-SUN): every solid piece casts and takes the sun's shadow; see-through layers do neither
  m.castShadow = m.receiveShadow = !material.transparent;
  parent.add(m);
  return m;
}

// ---------- drawn textures ----------
function sashTex() {
  const c = canvas(128, 208), x = c.getContext('2d');
  x.fillStyle = '#e9e5d8'; // white frames (4.1.1, R6)
  x.fillRect(0, 0, 128, 208);
  for (let s = 0; s < 2; s++)
    for (let k = 0; k < 2; k++) {
      const px = 9 + k * 57, py = 9 + s * 98, pw = 53, ph = 92;
      const g = x.createLinearGradient(0, py, 0, py + ph);
      g.addColorStop(0, '#7d8d93');
      g.addColorStop(0.4, '#2c3840');
      g.addColorStop(1, '#161d22');
      x.fillStyle = g;
      x.fillRect(px, py, pw, ph);
      if (s === 1) {
        x.fillStyle = 'rgba(226,220,200,0.5)';
        x.fillRect(px, py + 16, pw, ph - 16);
      }
    }
  x.strokeStyle = 'rgba(40,36,30,0.55)';
  x.lineWidth = 2;
  x.strokeRect(1, 1, 126, 206);
  return tex(c, false);
}
function doorTex(kind, col) {
  const c = canvas(96, 208), x = c.getContext('2d');
  x.fillStyle = col;
  x.fillRect(0, 0, 96, 208);
  x.strokeStyle = 'rgba(0,0,0,0.45)';
  x.lineWidth = 2;
  if (kind === 'glazed') {
    x.clearRect(12, 14, 72, 116);
    x.fillStyle = 'rgba(150,172,178,0.3)';
    x.fillRect(12, 14, 72, 116);
    x.strokeRect(12, 14, 72, 116);
    x.strokeRect(12, 142, 72, 52);
    x.fillStyle = '#b9a66a';
    x.fillRect(78, 112, 6, 26);
  } else if (kind === 'planks') {
    for (let i = 12; i < 96; i += 12) {
      x.beginPath();
      x.moveTo(i, 0);
      x.lineTo(i, 208);
      x.stroke();
    }
    x.fillStyle = 'rgba(0,0,0,0.25)';
    x.fillRect(0, 30, 96, 12);
    x.fillRect(0, 160, 96, 12);
  } else {
    for (const [px, py, pw, ph] of [[12, 12, 30, 78], [54, 12, 30, 78], [12, 118, 30, 76], [54, 118, 30, 76]]) {
      x.fillStyle = 'rgba(0,0,0,0.18)';
      x.fillRect(px, py, pw, ph);
      x.strokeRect(px, py, pw, ph);
    }
    x.fillStyle = '#b9a66a';
    x.fillRect(30, 98, 36, 8);
    x.beginPath();
    x.arc(82, 110, 4, 0, 7);
    x.fill();
  }
  x.strokeRect(1, 1, 94, 206);
  return tex(c, false);
}
function shopWinTex(use, id) {
  const c = canvas(256, 128), x = c.getContext('2d');
  const g = x.createLinearGradient(0, 0, 0, 128);
  if (use === 'empty_shop') {
    // bare glass dressed with card, cardboard and a fallen blind, never painted over (4.1.1, R5)
    g.addColorStop(0, '#59605c');
    g.addColorStop(1, '#2b2d28');
    x.fillStyle = g;
    x.fillRect(0, 0, 256, 128);
    x.fillStyle = '#8a6f4a';
    x.fillRect(18, 40, 74, 88);
    x.fillStyle = '#74603f';
    x.fillRect(150, 58, 92, 70);
    x.fillStyle = '#cfc6a8';
    x.beginPath();
    x.moveTo(96, 0);
    x.lineTo(232, 0);
    x.lineTo(246, 44);
    x.lineTo(104, 20);
    x.fill();
    x.fillStyle = '#e9e4d2';
    x.fillRect(104, 62, 40, 26);
    x.fillStyle = '#222';
    x.font = worldFont('plain', 13);
    x.fillText('TO LET', 108, 80);
  } else {
    g.addColorStop(0, '#4a4a40');
    g.addColorStop(0.5, '#2b2822');
    g.addColorStop(1, '#17150f');
    x.fillStyle = g;
    x.fillRect(0, 0, 256, 128);
    const cols = ['#b8a070', '#7d8a8c', '#a55a40', '#d8d0b8', '#5f7a55', '#8a6a8a', '#c9b24a'];
    for (let row = 0; row < 3; row++) {
      x.fillStyle = 'rgba(210,190,150,0.25)';
      x.fillRect(6, 46 + row * 28, 244, 2);
      for (let i = 0; i < 11; i++) {
        const hh = 8 + hash(id, 'h' + row + i) * 16, ww = 10 + hash(id, 'w' + row + i) * 10;
        x.fillStyle = pickBy(cols, id, 'c' + row + i);
        x.globalAlpha = 0.75;
        x.fillRect(10 + i * 22, 46 + row * 28 - hh, ww, hh);
      }
      x.globalAlpha = 1;
    }
  }
  x.fillStyle = 'rgba(200,214,220,0.13)'; // the street in the glass
  x.beginPath();
  x.moveTo(0, 0);
  x.lineTo(120, 0);
  x.lineTo(40, 128);
  x.lineTo(0, 128);
  x.fill();
  x.beginPath();
  x.moveTo(170, 0);
  x.lineTo(205, 0);
  x.lineTo(140, 128);
  x.lineTo(112, 128);
  x.fill();
  return tex(c, false);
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
    x.fillStyle = '#2b2e2c';
    x.fillRect(0, 0, 256, 128);
    x.fillStyle = '#15171a';
    for (let i = 0; i < 9; i++) x.fillRect(16, 18 + i * 10, 96, 5);
    x.fillStyle = '#c9c4ac';
    for (const [dx, dy] of [[150, 40], [200, 40], [150, 92], [200, 92]]) {
      x.beginPath();
      x.arc(dx, dy, 15, 0, 7);
      x.fill();
    }
    x.fillStyle = '#7a2a24';
    x.fillRect(228, 14, 14, 8);
  } else {
    x.fillStyle = '#d6d0bc';
    x.fillRect(0, 0, 256, 128);
  }
  return tex(c, false);
}

// C5b (LOOK-F01-TEX): a name painted straight on brick. Only the letters are drawn, so the wall shows between them;
// the paint is thinner along each course's joint and flecked where it has gone, the flecks placed by the plot's own
// id, so they are the same every load. Numbers: data/look.json look.gable_name.
function gableNameTex(lines, fontKey, key, metres) {
  const w = 1024, h = Math.round(w * GNAME[1]), c = canvas(w, h), x = c.getContext('2d');
  x.textAlign = 'center';
  x.textBaseline = 'middle';
  x.fillStyle = `rgba(${Math.round(GNAME[6] * 255)},${Math.round(GNAME[7] * 255)},${Math.round(GNAME[8] * 255)},${GNAME[3]})`;
  const line = (t, px, cy) => {
    x.font = worldFont(fontKey, px);
    while (x.measureText(t).width > w * 0.94 && px > 10) x.font = worldFont(fontKey, (px -= 2));
    x.fillText(t, w / 2, cy);
  };
  if (lines.length > 1) {
    line(lines[0], h * 0.56, h * 0.34);
    line(lines[1], h * 0.27, h * 0.8);
  } else line(lines[0], h * 0.66, h * 0.52);
  x.globalCompositeOperation = 'destination-out';
  const course = ((COURSE_MM / 1000) * h) / metres;
  x.fillStyle = `rgba(0,0,0,${GNAME[5]})`;
  for (let y = course * 0.5; y < h; y += course) x.fillRect(0, Math.round(y) - 1, w, 2);
  for (let i = 0; i < GNAME[4]; i++) {
    const s = 2 + hash(key, 'gs' + i) * 9;
    x.fillStyle = `rgba(0,0,0,${0.35 + 0.65 * hash(key, 'ga' + i)})`;
    x.fillRect(hash(key, 'gx' + i) * w, hash(key, 'gy' + i) * h, s * (1 + 2 * hash(key, 'gw' + i)), s);
  }
  return tex(c, false);
}

export const mapTown = { root: null, doors: new Map(), places: new Map(), glassAt: null };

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
  const YARD = JSON.parse(LAB_TEXT).drive_yard.yard;
  const root = new THREE.Group();
  root.name = 'map town';
  if (offset) root.position.set(-offset.x, 0, -offset.z);
  scene.add(root);
  mapTown.root = root;
  // 5.12.5: every surface material carries its macro row and draws the grime its pieces are baked with
  const L = (o) => grimed(new THREE.MeshLambertMaterial(o));
  const ground = (t, row, normal) => {
    const m = grimed(new THREE.MeshLambertMaterial({ map: t, normalMap: normal || null, side: THREE.DoubleSide }), row);
    if (normal) m.normalScale.set(RELIEF[1], RELIEF[1]);
    m.userData.ground = true;
    return m;
  };
  // plain(): one plain colour. paint(): the same with the shared paint layer of its material row (5.12.5): 'paint' for
  // painted timber (shopfronts, doors, trims), 'paint_iron' for painted iron (railings, gutters, street furniture).
  // a walling tile with its relief (5.12.5: height, then a normal map), so joints sit back from the faces
  const relief = (t) => {
    const m = L({ map: t, normalMap: t.userData.normal || null });
    if (t.userData.normal) {
      t.userData.normal.repeat.copy(t.repeat);
      t.userData.normal.offset.copy(t.offset);
      m.normalScale.set(RELIEF[1], RELIEF[1]);
    }
    return m;
  };
  const paints = new Map();
  const coloured = (c, row) => paints.get(row + c) || (paints.set(row + c, grimed(new THREE.MeshLambertMaterial({ color: c }), row)), paints.get(row + c));
  const plain = (c) => coloured(c, 'default');
  const paint = (c, row = 'paint') => coloured(c, row);
  const texed = new Map();
  const texMat = (key, make, o = {}, row = 'default') => texed.get(key) || (texed.set(key, grimed(new THREE.MeshLambertMaterial(Object.assign({ map: make() }, o)), row)), texed.get(key));
  // the ground tiles come with the normal maps their makers already draw (joints and aggregate), unused here until now
  // C5b (LOOK-F01-TEX; 5.10: the Hook sheet governs palette): brick and flags are drawn from the tones of
  // data/look.json (look.colour.*), never from colours written here
  const STRAY = lookNum('look.colour.jitter');
  const bricks = (name, mortar) => ({ mortar: lookHex(mortar), bricks: lookTones(name), jitter: STRAY[0], dark: STRAY[2] });
  const GT = { asphalt: groundTex('asphalt'), flags: groundTex('flags', { joint: lookHex('look.colour.paving_joint_rgb'), flags: lookTones('paving'), jitter: STRAY[1] }), setts: groundTex('setts') };
  const M = {
    brick: {
      soot: relief(brickTex('soot', COURSE_MM, RELIEF[0], bricks('brick_soot', 'look.colour.mortar_soot_rgb'))),
      red: relief(brickTex('red', COURSE_MM, RELIEF[0], bricks('brick_red', 'look.colour.mortar_rgb'))),
      yellow: relief(brickTex('yellow', COURSE_MM, RELIEF[0], bricks('brick_buff', 'look.colour.mortar_rgb'))),
    },
    stone: relief(brickTex('stone', COURSE_MM, RELIEF[0])),
    slate: grimed(new THREE.MeshLambertMaterial({ map: slateTex(), side: THREE.DoubleSide }), 'slate'), // C5b: its own row, which carries wet
    asphalt: ground(GT.asphalt.map, 'asphalt', GT.asphalt.normalMap),
    flags: ground(GT.flags.map, 'paving', GT.flags.normalMap),
    setts: ground(GT.setts.map, 'setts', GT.setts.normalMap),
    planks: ground(plainTex('planks'), 'deck'),
    boards: L({ map: plainTex('boards') }),
    lino: ground(plainTex('lino')),
    concrete: ground(plainTex('concrete')),
    plaster: L({ color: '#cbbf9f', side: THREE.DoubleSide }),
    sash: L({ map: sashTex() }),
    glass: new THREE.MeshStandardMaterial({ color: '#a9bcc0', transparent: true, opacity: 0.2, roughness: 0.05, metalness: 0.6, depthWrite: false, side: THREE.DoubleSide }),
    // plate glass seen from the street: its outer face carries the street's reflection, its inner face a plain tint
    streetGlass: new THREE.MeshStandardMaterial({ color: '#dfe6e6', transparent: true, opacity: 0.5, roughness: 0.02, metalness: 1, envMapIntensity: 1.6, depthWrite: false }),
    glassInner: new THREE.MeshStandardMaterial({ color: '#a9bcc0', transparent: true, opacity: 0.12, roughness: 0.05, metalness: 0.6, depthWrite: false, side: THREE.BackSide }),
    water: new THREE.MeshStandardMaterial({ color: '#2b3a3b', roughness: 0.28, metalness: 0.3 }),
    iron: paint('#1b1d1e', 'paint_iron'),
    trim: plain('#b9b2a0'),
    wood: plain('#5a4630'),
    tube: new THREE.MeshBasicMaterial({ color: '#f1f0dc' }),
  };

  // C5b: each surface's kind, for the kinds view (effects.js drawKinds; test/oracles/C5b/README.md)
  for (const k in M.brick) M.brick[k].userData.kind = 'brick';
  M.asphalt.userData.kind = 'asphalt';
  M.flags.userData.kind = 'paving';
  M.setts.userData.kind = 'setts';
  M.water.userData.kind = 'water';
  // C5b (LOOK-F01-POST, the sea; the sun glare fault of F01's judging): the harbour mirrors the sky by the angle it
  // is seen at, the slate of the departing rain away from the sun and the bright side toward it, and the sun's own
  // highlight on it is held under a cap so the glare reads as glare and never as a blown white
  M.water.onBeforeCompile = (sh) => {
    for (const k of ['uWaterSky', 'uWaterSun', 'uSunFlat', 'uGlareCap', 'uWaterShare']) sh.uniforms[k] = U[k];
    sh.uniforms.uWetZ = { value: new THREE.Vector2(...lookNum('look.wet_grazing')) }; // seen flat, the water mirrors whole (as the wet ground does)
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', '#include <common>\nuniform vec3 uWaterSky; uniform vec3 uWaterSun; uniform vec2 uSunFlat; uniform float uGlareCap; uniform float uWaterShare; uniform vec2 uWetZ;')
      .replace(
        '#include <opaque_fragment>',
        `{ vec3 wV = normalize(vViewPosition); float wF = 0.02 + 0.98 * pow(1.0 - max(dot(normal, wV), 0.0), 5.0);
          vec3 wR = inverseTransformDirection(reflect(-wV, normal), viewMatrix);
          float wT = clamp(dot(normalize(wR.xz + vec2(1e-5)), uSunFlat) * 0.5 + 0.5, 0.0, 1.0);
          outgoingLight = (totalDiffuse + totalEmissiveRadiance) * (1.0 - wF) + mix(uWaterSky, uWaterSun, wT * wT * wT) * wF * mix(uWaterShare, 1.0, smoothstep(uWetZ.x, uWetZ.y, 1.0 - max(dot(normal, wV), 0.0))) + min(totalSpecular, vec3(uGlareCap)); }
        #include <opaque_fragment>`,
      );
  };
  M.water.customProgramCacheKey = () => 'harbour';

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
  const lay = { asphalt: [], flags: [], setts: [] };
  MAP.roads.forEach((r, order) => {
    const sts = stations(r);
    if (!sts.length) return;
    const half = r.carriageway_m / 2, up = order * 0.002;
    lay[r.foot_only ? 'setts' : 'asphalt'].push(...strip(sts, -half, half, up, 2));
    for (const [sideOf, sgn] of [[r.left, 1], [r.right, -1]]) {
      const cut = (x, y) => onCarriageway(x, y, r);
      if (!sideOf || !sideOf.width_m) {
        lay.setts.push(curtain(sts, sgn * half, up - SKIRT, up, cut)); // a way with no side: its own edge down to the land
        continue;
      }
      const kerb = sideOf.kind === 'pavement' ? r.kerb_upstand_m || 0 : 0;
      const kb = beveled(kerb) ? BEVEL_M : 0; // the kerb's top edge is cut back, and the pavement starts that much in
      const a = sgn > 0 ? half + kb : -half - sideOf.width_m, b = sgn > 0 ? half + sideOf.width_m : -half - kb;
      lay[sideOf.kind === 'pavement' ? 'flags' : 'setts'].push(...strip(sts, a, b, kerb + up, 2, cut));
      if (kerb) lay.flags.push(curtain(sts, sgn * half, up, kerb + up, cut, kb, sgn));
      lay[sideOf.kind === 'pavement' ? 'flags' : 'setts'].push(curtain(sts, sgn * (half + sideOf.width_m), up - SKIRT, kerb + up, cut)); // the side's outer edge down to the land
    }
    // the turn of a way at each inner point of its line
    if (!r.foot_only) r.pts.slice(1, -1).forEach(([x, y]) => inZone(x, y) && lay.asphalt.push(new THREE.CircleGeometry(half, 20).rotateX(-Math.PI / 2).translate(x, roadLevel(r, x, y, { seg: 0, f: 0 }) + up + 0.001, -y)));
  });
  for (const k of Object.keys(lay)) {
    const list = lay[k].filter(Boolean);
    for (const g of list) if (!g.index) g.setIndex([...Array(g.attributes.position.count).keys()]);
    list.forEach((g, i) => put(G, [g], M[k], k + ' ' + i));
  }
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
    const pos = [], uv = [], idx = [];
    for (let x = ZONE.x0 - 80; x < ZONE.x1 + 120; x += MADE_CELL_M)
      for (let y = -7.6; y < ZONE.y1 + 160; y += MADE_CELL_M) {
        const xb = Math.min(x + MADE_CELL_M, ZONE.x1 + 120), yb = Math.min(y + MADE_CELL_M, ZONE.y1 + 160);
        if (wetAt((x + xb) / 2, (y + yb) / 2)) continue;
        const a = pos.length;
        pos.push([x, y, -0.4], [xb, y, -0.4], [xb, yb, -0.4], [x, yb, -0.4]);
        uv.push([x / 2, y / 2], [xb / 2, y / 2], [xb / 2, yb / 2], [x / 2, yb / 2]);
        idx.push(a, a + 2, a + 1, a, a + 3, a + 2); // listed as shape() takes them: as they turn seen from below
      }
    put(G, [shape(pos, uv, idx)], M.setts, 'made ground');
  }
  for (const e of MAP.quay_edges) {
    const [[ax, ay], [bx, by]] = e.pts;
    if (ay !== by || Math.max(ax, bx) < ZONE.x0 || Math.min(ax, bx) > ZONE.x1 + 120) continue;
    const x0 = Math.max(Math.min(ax, bx), ZONE.x0 - 80), x1 = Math.min(Math.max(ax, bx), ZONE.x1 + 120);
    put(G, [tbox(x1 - x0, e.cope_m, K('quay.cope_deep_m'), (x0 + x1) / 2, ay + e.cope_m / 2, K('quay.cope_proud_m') - K('quay.cope_deep_m'), undefined, true)], M.stone, 'cope ' + e.id);
    put(G, [tbox(x1 - x0, 0.5, e.drop_to_water_m + 2, (x0 + x1) / 2, ay + 0.25, -e.drop_to_water_m - 2 - 0.25)], M.stone, 'quay wall ' + e.id);
  }
  const drop = MAP.quay_edges[0].drop_to_water_m;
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
  // open: a leaf left standing open into the yard behind it, on the post to its left (B4f, Finish 3)
  function doorLeaf(parent, d, z, look, wide, high, open = false) {
    const n = bearing(d.facing || 0);
    const key = look.kind + look.col;
    const leaf = new THREE.PlaneGeometry(wide, high);
    if (open) leaf.translate(wide / 2, 0, 0).rotateY(Math.PI / 2).translate(0.04 - wide / 2, 0, 0);
    const m = new THREE.Mesh(grimeBake(leaf), texMat('door' + key, () => doorTex(look.kind, look.col), { transparent: look.kind === 'glazed', side: THREE.DoubleSide }, 'paint'));
    m.rotation.y = Math.atan2(n[0], -n[1]);
    m.position.set(d.x + n[0] * 0.05, z + high / 2, -(d.y + n[1] * 0.05));
    m.name = 'door ' + d.id;
    m.userData.ledgerDoor = d.id;
    parent.add(m);
    mapTown.doors.set(d.id, m);
    return m;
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
    const kind = SHOPS.has(p.use) ? 'shop' : HOUSES.has(p.use) ? 'house' : 'plain';
    const st = p.storeys || 1;
    const gh = kind === 'shop' ? K('parade.ground_m') : K('terrace.storey_m'), uh = kind === 'shop' ? K('parade.upper_m') : K('terrace.storey_m');
    const H = gh + (st - 1) * uh;
    const Lv = (site ? site.level : levelOf(p, fd ? fd.y : cy, fd ? fd.x : cx)) + (kind === 'plain' && !fd ? 0 : kerbOf(p.street));
    const at = (u, v) => [cx + r[0] * u + n[0] * v, cy + r[1] * u + n[1] * v];
    const uOf = (q) => (q.x - cx) * r[0] + (q.y - cy) * r[1];
    const fq = (qw, qh, u, z, proud, face = 1) => {
      const [x, y] = at(u, face * (hd + proud));
      return quad(qw, qh, x, y, Lv + z, n[0] * face, n[1] * face);
    };
    const bx = (ar, an, h, u, v, z) => {
      const [x, y] = at(u, v);
      return box(along ? an : ar, along ? ar : an, h, x, y, Lv + z);
    };
    // a sill, a lintel or a step: a block standing `proud` of the wall and let three bevels into it, its edges cut
    // back so its top catches light (5.12.5, rounded edges); qw wide, qh high, centred at z as fq's panel is
    const block = (qw, qh, u, z, proud, face = 1) => {
      const dep = proud + BEVEL_MIN_M, [x, y] = at(u, face * (hd + proud - dep / 2));
      return bbox(along ? dep : qw, along ? qw : dep, qh, x, y, Lv + z - qh / 2);
    };
    const brick = M.brick[/grey brick/.test(p.note || '') ? 'soot' : pickBy(['red', 'soot', 'yellow', 'red'], (p.street || '') + n.join(), 'brick')];
    const inside = interiors.has(p.id);
    const fu = fd ? clamp(uOf(fd), -hw + doorW / 2 + 0.1, hw - doorW / 2 - 0.1) : null;
    const stone = [], sashes = [], trims = [];
    // the carcass (5.3.1 terrace carcass kit): solid, or walls round a room where the story goes in
    const shell = [];
    const pier = K('shopfront.pier_m'), riser = K('shopfront.riser_m'), head = K('shopfront.head_m'), wallT = 0.25;
    if (!inside) shell.push(tbox(x1 - x0, y1 - y0, H + Lv + 0.1, cx, cy, -0.1));
    else {
      shell.push(tbox(x1 - x0, y1 - y0, H - gh + 0.1, cx, cy, Lv + gh - 0.1), tbox(x1 - x0, y1 - y0, Lv + 0.1, cx, cy, -0.1));
      const wallPiece = (ar, an, h, u, v, z) => {
        const [x, y] = at(u, v);
        return tbox(along ? an : ar, along ? ar : an, h, x, y, Lv + z);
      };
      shell.push(wallPiece(w, wallT, gh, 0, -hd + wallT / 2, 0), wallPiece(wallT, d, gh, -hw + wallT / 2, 0, 0), wallPiece(wallT, d, gh, hw - wallT / 2, 0, 0));
      if (kind === 'shop') shell.push(wallPiece(pier, wallT, gh, -hw + pier / 2, hd - wallT / 2, 0), wallPiece(pier, wallT, gh, hw - pier / 2, hd - wallT / 2, 0), wallPiece(w, wallT, gh - head, 0, hd - wallT / 2, head));
      else {
        // a house or a hall with a room inside has no shop glass: its front is brick all across, with only its door
        // let into it (PC2-2: the rooms opened this round stood open to the street, the second judge's "no front wall")
        const fv = hd - wallT / 2;
        if (fu == null) shell.push(wallPiece(w, wallT, gh, 0, fv, 0));
        else {
          const l0 = -hw, l1 = fu - doorW / 2, r0 = fu + doorW / 2, r1 = hw;
          if (l1 - l0 > 0) shell.push(wallPiece(l1 - l0, wallT, gh, (l0 + l1) / 2, fv, 0));
          if (r1 - r0 > 0) shell.push(wallPiece(r1 - r0, wallT, gh, (r0 + r1) / 2, fv, 0));
          shell.push(wallPiece(doorW, wallT, gh - doorH, fu, fv, doorH));
        }
      }
    }
    put(g, shell, brick, 'carcass');
    // the roof: slate, ridge along the street, a stack on the party wall
    const rise = hd * Math.tan((K('roof.pitch_deg') * Math.PI) / 180), o = 0.25, top = Lv + H;
    const P3 = (u, v, z) => [...at(u, v), z];
    const rp = [P3(-hw, hd + o, top), P3(hw, hd + o, top), P3(hw, 0, top + rise), P3(-hw, 0, top + rise), P3(-hw, -hd - o, top), P3(hw, -hd - o, top)];
    const sl = Math.hypot(hd + o, rise) / 2;
    put(g, [shape(rp, [[0, 0], [w / 2, 0], [w / 2, sl], [0, sl], [0, 0], [w / 2, 0]], [0, 2, 1, 0, 3, 2, 4, 2, 3, 4, 5, 2])], M.slate, 'roof');
    put(g, [shape([rp[0], rp[3], rp[4], rp[1], rp[5], rp[2]], [[0, 0], [1.6, 1], [3.2, 0], [0, 0], [3.2, 0], [1.6, 1]], [0, 2, 1, 3, 5, 4])], L({ map: brick.map, side: THREE.DoubleSide }), 'gables');
    if (kind !== 'plain' || st > 1) {
      put(g, [(() => {
        const [x, y] = at(hw - 0.4, 0);
        return tbox(along ? 0.9 : 0.55, along ? 0.55 : 0.9, 1.5, x, y, top + rise - 0.4);
      })()], brick, 'stack');
      for (const k of [-0.2, 0.2]) trims.push(cyl(0.1, 0.13, 0.4, ...at(hw - 0.4, k), top + rise + 1.1));
      {
        const [sx, sy] = at(hw - 0.4 - 0.31, 0);
        stacks.push({ id: p.id, x: sx, y: sy, z: top + rise + 1.1 });
      }
    }
    // the front (5.3.1: shopfront kit, sash window; 4.1.1)
    const win = (u, z, face) => {
      sashes.push(fq(sash[0], sash[1], u, z + sash[1] / 2, 0.03, face));
      stone.push(block(sash[0] + 0.3, 0.16, u, z - 0.08, 0.045, face), block(sash[0] + 0.3, 0.2, u, z + sash[1] + 0.1, 0.045, face));
    };
    const slots = (count, avoid) => {
      const out = [];
      for (let i = 0; i < count; i++) {
        const u = -hw + (w * (i + 0.5)) / count;
        if (avoid == null || Math.abs(u - avoid) > sash[0] / 2 + doorW / 2 + 0.2) out.push(u);
      }
      return out;
    };
    const perFloor = Math.max(1, Math.round(w / 3));
    if (kind === 'shop') {
      const [fb, ff] = p.use === 'empty_shop' ? ['#6f6a5e', '#3a352c'] : pickBy(FASCIAS, p.id, 'fascia');
      const name = p.use === 'empty_shop' ? '' : p.name.replace(/^the /, '').toUpperCase();
      const sub = p.use === 'empty_shop' ? '' : p.use.replace(/_/g, ' ').toUpperCase();
      const bare = (t) => t.replace(/[^A-Z]/g, '');
      put(g, [fq(w - 0.1, 0.62, 0, head + 0.36, 0.09)], L({ map: signTex(name, bare(name).includes(bare(sub)) ? '' : sub, fb, ff, pickBy(FONTS, p.id, 'font'), 1024, 128) }), 'fascia');
      const fr = paint(fb);
      put(g, [bx(pier, 0.12, head + 0.7, -hw + pier / 2, hd + 0.06, 0), bx(pier, 0.12, head + 0.7, hw - pier / 2, hd + 0.06, 0), bx(w, 0.16, 0.08, 0, hd + 0.08, head + 0.68), bx(w - 2 * pier, 0.1, riser, 0, hd + 0.05, 0)], fr, 'shopfront frame');
      // the glass each side of the door
      const spans = [];
      const a0 = -hw + pier, a1 = hw - pier, dl = fu - doorW / 2 - 0.08, dr = fu + doorW / 2 + 0.08;
      if (dl - a0 > 0.4) spans.push([a0, dl]);
      if (a1 - dr > 0.4) spans.push([dr, a1]);
      const panes = [];
      for (const [a, b] of spans) {
        const q = fq(b - a, head - riser, (a + b) / 2, (head + riser) / 2, inside ? -wallT / 2 : 0.04);
        if (!inside) {
          const uv = q.attributes.uv;
          for (let i = 0; i < uv.count; i++) uv.setX(i, (a - a0) / (a1 - a0) + (uv.getX(i) * (b - a)) / (a1 - a0));
        }
        panes.push(q);
        trims.push(bx(0.07, 0.1, head - riser, a, hd + 0.02, riser), bx(0.07, 0.1, head - riser, b, hd + 0.02, riser));
      }
      const pane = put(g, panes, inside ? M.streetGlass : L({ map: shopWinTex(p.use, p.id) }), inside ? 'shop glass' : 'shop window');
      if (inside) {
        // the picture in the glass is taken by day: it fades as night comes on, so no day sky shows in it after dark
        if (pane) fadeGlassByNight(pane, M.streetGlass);
        put(g, panes, M.glassInner, 'shop glass, inner face');
        if (!mapTown.glassAt) mapTown.glassAt = [...at(0, hd + 0.6), Lv + 1.5]; // just outside the glass, at eye height
      }
      put(g, [fq(doorW + 0.16, head - doorH, fu, (head + doorH) / 2, inside ? -wallT / 2 : 0.04)], inside ? M.glass : plain('#20262a'), 'fanlight');
      if (inside) trims.push(bx(doorW + 0.16, wallT, 0.06, fu, hd - wallT / 2, doorH));
      else put(g, [fq(doorW + 0.1, doorH, fu, doorH / 2, 0.03)], plain('#1b2023'), 'shop behind the door');
      for (let f = 1; f < st; f++) for (const u of slots(perFloor)) win(u, gh + (f - 1) * uh + 0.85, 1);
    } else if (kind === 'house') {
      for (let f = 0; f < st; f++) for (const u of slots(perFloor, f === 0 ? fu : null)) win(u, f * uh + 0.9, 1);
      if (fu != null) stone.push(block(doorW + 0.3, 0.22, fu, doorH + 0.14, 0.045), block(doorW + 0.5, 0.16, fu, 0.02, 0.2));
      if (p.use === 'boarding_house') put(g, [fq(Math.min(w - 1, 4), 0.5, 0, uh + 0.3, 0.06)], L({ map: signTex(p.name.toUpperCase(), '', '#e8e2d0', '#2a2a28', 'serif', 512, 64) }), 'board');
    } else if (st > 1) for (const u of slots(perFloor)) win(u, uh + 0.9, 1);
    // the back: a window a floor, clear of the back door
    const back = ds.find((q) => q.kind === 'back');
    for (let f = 0; f < st; f++) win(back && f === 0 ? clamp(-uOf(back) + (uOf(back) > 0 ? 1.9 : -1.9), -hw + 0.8, hw - 0.8) * -1 : hw / 2, (f === 0 ? 0 : gh + (f - 1) * uh) + 1.0, -1);
    // C5b (5.3.1; B-157): a side wall with no building within look.gable_window's reach of it is a gable end, not a
    // party wall, and carries a sash a floor above the ground, set toward the front, with its sill and lintel
    if (!site && kind !== 'plain' && st > 1)
      for (const side of [-1, 1]) {
        const c0 = at(side * (hw + 0.05), -hd), c1 = at(side * (hw + GABLE[0]), hd);
        const strip = { x0: Math.min(c0[0], c1[0]), x1: Math.max(c0[0], c1[0]), y0: Math.min(c0[1], c1[1]), y1: Math.max(c0[1], c1[1]) };
        if (inReach.some((q) => q.building && q.id !== p.id && q.bb.x0 < strip.x1 && q.bb.x1 > strip.x0 && q.bb.y0 < strip.y1 && q.bb.y1 > strip.y0)) continue;
        for (let f = 1; f < st; f++) {
          const v = hd * GABLE[1], z = (kind === 'shop' ? gh + (f - 1) * uh + 0.85 : f * uh + 0.9), [sx, sy] = at(side * (hw + 0.03), v);
          sashes.push(quad(sash[0], sash[1], sx, sy, Lv + z + sash[1] / 2, r[0] * side, r[1] * side));
          for (const [qh, zz] of [[0.16, z - 0.08], [0.2, z + sash[1] + 0.1]]) {
            const dep = 0.045 + BEVEL_MIN_M, [qx, qy] = at(side * (hw + 0.045 - dep / 2), v);
            stone.push(bbox(along ? sash[0] + 0.3 : dep, along ? dep : sash[0] + 0.3, qh, qx, qy, Lv + zz - qh / 2));
          }
        }
        // C5b (LOOK-F01-GEN, LOOK-F01-TEX; F01 60c-fronts.js paints its corner shop's name on the gable end): a shop's
        // free gable end carries the plot's own name and use from data/map.json, worded as its fascia is, painted
        // on the brick of the floor above the shop, on the blank stretch between the gable's sash and the back corner
        if (kind === 'shop' && p.use !== 'empty_shop' && p.name && GNAME[0] > 0) {
          const v0 = -hd + GNAME[9], v1 = hd * GABLE[1] - sash[0] / 2 - GNAME[9], gw = Math.min(GNAME[0], v1 - v0), gm = gw * GNAME[1];
          if (gw > 1.2) {
            const [gx, gy] = at(side * (hw + 0.02), (v0 + v1) / 2);
            const name = p.name.replace(/^the /, '').toUpperCase(), sub = p.use.replace(/_/g, ' ').toUpperCase(), bare = (t) => t.replace(/[^A-Z]/g, '');
            const lines = bare(name).includes(bare(sub)) ? [name] : [name, sub];
            put(g, [quad(gw, gm, gx, gy, Lv + gh + GNAME[2] + gm / 2, r[0] * side, r[1] * side)], texMat('gable name ' + p.id, () => gableNameTex(lines, pickBy(FONTS, p.id, 'font'), p.id, gm), { transparent: true, depthWrite: false }), 'gable name');
          }
        }
      }
    // cast-iron rainwater goods: a gutter along each eaves and a pipe down by the party wall
    put(g, [bx(w, 0.11, 0.1, 0, hd + 0.3, H - 0.06), bx(w, 0.11, 0.1, 0, -hd - 0.3, H - 0.06), bx(0.08, 0.08, H - 0.1, -hw + 0.16, hd + 0.07, 0), bx(0.08, 0.3, 0.08, -hw + 0.16, hd + 0.18, H - 0.12), bx(0.08, 0.08, H - 0.1, hw - 0.16, -hd - 0.07, 0), bx(0.08, 0.3, 0.08, hw - 0.16, -hd - 0.18, H - 0.12)], M.iron, 'gutters and pipes');
    put(g, sashes, M.sash, 'windows');
    put(g, stone, M.trim, 'sills and lintels');
    put(g, trims, kind === 'shop' ? paint('#d8d2c0') : paint('#8a5a3c'), 'trim');
    // its doors, each at its whitelist place
    for (const q of ds) {
      const big = q.kind === 'loading' || q.kind === 'garage' || q.kind === 'workshop';
      const look = big || q.kind === 'back' || kind === 'plain' ? { kind: 'planks', col: pickBy(['#3b3327', '#2f3a33', '#4a2f24'], q.id, 'd') } : kind === 'shop' ? { kind: 'glazed', col: pickBy(FASCIAS, p.id, 'fascia')[0] } : { kind: 'panel', col: pickBy(DOORS, q.id, 'd') };
      doorLeaf(g, q, (q.lvl == null ? levelOf(p, q.y, q.x) : q.lvl) + (q.kind === 'front' ? kerbOf(p.street) : 0) + 0.02, look, big ? 2.4 : doorW, big ? 2.4 : doorH);
    }
    if (inside) interior(g, p, Lv, { n, r, at, hw, hd, gh, wallT, pier, riser, head });
    return g;
  }

  // ---------- a room the story goes into (4.3.1; INV-24), from data/rooms.json ----------
  const LOOKS = {
    counter: [1.05, 'boards'], bench: [0.45, '#6a2f27'], desk: [0.75, 'boards'], table: [0.72, 'boards'], cabinet: [1.32, '#6f7673'], cupboard: [0.9, 'boards'], furniture: [0.6, '#b3ab97'], chair: [0.46, '#3a3a36'],
    safe: [0.6, '#2b2f2e'], bed: [0.4, '#6f6a55'], shelf: [0.05, '#5a4630'], book: [0.05, '#7a2a24'], telephone: [0.12, '#d6d0bc'], ashtray: [0.04, '#9aa3a6'], spike: [0.2, '#b9b2a0'], radio: [0.24, 'radio'], lamp: [0.45, '#3f4a44'],
    tin: [0.12, '#4a5a48'], shed: [2.0, '#4a3b28'], bin: [0.75, '#7f8684'], stand: [1.7, '#3b2a1c'], mat: [0.02, '#5a4a36'],
    // PC2-2 (17 Dec): the pieces the entry halls and the snooker hall name in rooms.json that were drawn as nothing
    snooker: [0.86, '#1e4a2c'], case: [0.95, '#5b4630'], till: [0.28, '#2f302c'], wardrobe: [1.8, 'boards'], sofa: [0.42, '#5a3a2e'], cooker: [0.9, '#d8d2c0'],
  };
  const TOPS = new Set(['counter', 'desk', 'table', 'shelf', 'cabinet', 'furniture']);
  const FLATS = new Set(['noticeboard', 'board', 'photograph']);
  function furnish(g, room, Lv) {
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
        put(g, [tbox(sx, sy, 1.9, o.x, o.y, Lv, 1.2, true)], M.planks, 'shed');
        col('#2a2c2b').push(bbox(sx + 0.24, sy + 0.24, 0.07, o.x, o.y, Lv + 1.9));
        col('#3b3327').push(box(Math.min(0.8, sx - 0.3), 0.03, 1.7, o.x, o.y - sy / 2 - 0.01, Lv));
        continue;
      }
      if (o.kind === 'stair') {
        // PC2-2: a flight of plain treads going up inward from the room, a newel post at its foot
        const n = 8, run = Math.max(sx, sy), w2 = Math.min(sx, sy), alongX = sx >= sy;
        for (let k = 0; k < n; k++) {
          const off = -run / 2 + (run * (k + 0.5)) / n;
          col('boards').push(box(alongX ? run / n : w2, alongX ? w2 : run / n, 0.2 * (k + 1), o.x + (alongX ? off : 0), o.y + (alongX ? 0 : off), Lv));
        }
        col('#3b2a1c').push(box(0.09, 0.09, 1.05, o.x + (alongX ? -run / 2 : w2 / 2), o.y + (alongX ? w2 / 2 : -run / 2), Lv));
        continue;
      }
      if (o.kind === 'hook') {
        // PC2-2: a row of coat pegs on a board at shoulder height, a coat hanging from one
        const thin = Math.min(sx, sy) === sx, len = Math.max(0.6, Math.max(sx, sy));
        col('#4a3824').push(box(thin ? 0.03 : len, thin ? len : 0.03, 0.1, o.x, o.y, Lv + 1.62));
        col('#2c2a26').push(box(thin ? 0.16 : 0.42, thin ? 0.42 : 0.16, 0.95, o.x, o.y, Lv + 0.72));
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
    for (const [c, list] of by) put(g, list, c === 'boards' ? M.boards : c[0] === '#' ? plain(c) : texMat('face ' + c, () => faceTex(c)), 'things ' + c);
  }
  function interior(g, p, Lv, F) {
    const rooms = ROOMS.rooms.filter((q) => q.plot === p.id && roomBuilt(q.id)); // B-227: the walk locks the ways into any other room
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
    put(g, rails, plain('#4d3a26'), 'screen');
    put(g, panes, M.glass, 'screen glass');
    put(g, leaves, plain('#4a3824'), 'inner doors');
    for (const q of rooms) furnish(g, q, Lv);
    // PC2-2 (17 Dec): each room's own lamps (rooms.json light.lamps, metres from its outline's low corner), hung where
    // they are and remembered for the room's light: a pendant on its flex under a cream shade, a snooker lamp's long
    // green shade over its table; the tubes stay as they were
    const flexes = [], shades = [], greens = [], bulbs = [];
    for (const q of rooms) {
      const qb = bb(q), list = [];
      for (const l of (q.light && q.light.lamps) || []) {
        let lx = qb.x0 + l.x,
          ly = qb.y0 + l.y;
        const top = Lv + (q.height_m || ceil);
        // PC2-2 (18 Dec): a lamp whose place falls outside its room (some rooms' lamps are given in another frame:
        // Mickey's stair hall's bulb at 6.5 m in a hall 1.6 m deep) hangs over the room's middle, not nowhere
        if (lx < qb.x0 || lx > qb.x1 || ly < qb.y0 || ly > qb.y1) {
          lx = (qb.x0 + qb.x1) / 2;
          ly = (qb.y0 + qb.y1) / 2;
        }
        if (/pendant|bulb/.test(l.kind)) {
          flexes.push(box(0.015, 0.015, 0.55, lx, ly, top - 0.55));
          shades.push(cyl(0.07, 0.2, 0.16, lx, ly, top - 0.72, 14));
          bulbs.push(cyl(0.05, 0.05, 0.08, lx, ly, top - 0.8, 10));
          list.push({ x: lx, y: top - 0.85, z: -ly - OLD.z });
        } else if (/table lamp/.test(l.kind)) {
          flexes.push(box(0.015, 0.015, top - Lv - 1.75, lx - 0.4, ly, Lv + 1.75), box(0.015, 0.015, top - Lv - 1.75, lx + 0.4, ly, Lv + 1.75));
          greens.push(box(1.3, 0.42, 0.14, lx, ly, Lv + 1.62));
          bulbs.push(box(1.1, 0.3, 0.02, lx, ly, Lv + 1.6));
          list.push({ x: lx, y: Lv + 1.55, z: -ly - OLD.z });
        } else if (/tube/.test(l.kind)) list.push({ x: lx, y: top - 0.2, z: -ly - OLD.z });
      }
      if (list.length) ROOM_LAMPS.set(q.id, list);
    }
    put(g, flexes, plain('#1c1c1a'), 'lamp flex');
    put(g, shades, plain('#d9cfb0'), 'lamp shades');
    put(g, greens, plain('#24563a'), 'snooker lamp shades');
    put(g, bulbs, M.tube, 'lamp bulbs');
    // the tubes over the room (rooms.json light: fluorescent tubes)
    const fr = bb(front);
    put(g, [box(along ? 0.12 : 1.4, along ? 1.4 : 0.12, 0.05, fr.x0 + (fr.x1 - fr.x0) * 0.35, (fr.y0 + fr.y1) / 2, Lv + ceil - 0.08), box(along ? 0.12 : 1.4, along ? 1.4 : 0.12, 0.05, fr.x0 + (fr.x1 - fr.x0) * 0.75, (fr.y0 + fr.y1) / 2, Lv + ceil - 0.08)], M.tube, 'tubes');
  }

  // ---------- open plots: yards, the landing ----------
  const built = plots.filter((p) => p.building);
  const wallsDone = new Set();
  // B2f (O11, B-224): the yards' brick walls as drawn, each a line and half its thickness, handed to the walk at the
  // end (qr/world.js setDrawnWalls) so he is stopped where a wall is drawn; a vault place's fence is left out (the
  // vault, 1.1.8, is not built yet, and it is the designed way over)
  const WALL_T = 0.22, wallLines = [];
  // B4f (Finish 3): a yard's gate is what the map says of it (data/map.json doors, locked): a locked one is drawn shut and
  // stops him as the wall beside it does; one that is not stands open and is walked through. (Both were drawn shut and
  // walked through.)
  const GATE_T = 0.06;
  const shutGate = (q, a, b) => q.locked && wallLines.push([a[0], a[1], b[0], b[1], GATE_T / 2]);
  function yard(p) {
    const g = new THREE.Group();
    g.name = p.id;
    g.userData.ledgerPlace = p.id;
    root.add(g);
    mapTown.places.set(p.id, g);
    const b = p.bb, Lv = levelOf(p, (b.y0 + b.y1) / 2) + 0.02;
    const wallH = K('yard.wall_m'), gateW = K('yard.gate_m');
    if (!isRect(p, b)) {
      const s = new THREE.Shape(p.outline.map((q) => new THREE.Vector2(q[0], q[1])));
      const geo = new THREE.ShapeGeometry(s).rotateX(-Math.PI / 2).translate(0, Lv, 0);
      const uv = geo.attributes.uv;
      for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) / 2, uv.getY(i) / 2);
      put(g, [geo], M.setts, 'yard ground');
      // its walls on its own outline, a gap at each gate; an edge against a building is left, and of two yards
      // sharing a line the one with the longer edge walls it
      const walls = [], tops = [];
      const others = plots.filter((q) => q !== p && !q.building);
      const longBox = (len, h, thick) => {
        const geo2 = new THREE.BoxGeometry(len, h, thick), uv2 = geo2.attributes.uv, pp = geo2.attributes.position, nn = geo2.attributes.normal;
        for (let i = 0; i < uv2.count; i++) uv2.setXY(i, (Math.abs(nn.getX(i)) > 0.5 ? pp.getZ(i) : pp.getX(i)) / 2.4, (Math.abs(nn.getY(i)) > 0.5 ? pp.getZ(i) : pp.getY(i)) / 2.4);
        return geo2;
      };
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
        const gaps = (doorsOf.get(p.id) || []).map((q) => ({ t: (q.x - a[0]) * ux + (q.y - a[1]) * uy, off: Math.abs((q.x - a[0]) * uy - (q.y - a[1]) * ux) })).filter((q) => q.off < 0.2 && q.t > 0 && q.t < len).map((q) => [q.t - gateW / 2, q.t + gateW / 2]).sort((x, y) => x[0] - y[0]);
        let s0 = 0;
        for (const [g0, g1] of [...gaps, [len, len]]) {
          if (g0 - s0 > 0.05) {
            const mid = (s0 + g0) / 2, ang = Math.atan2(uy, ux);
            walls.push(longBox(g0 - s0, wallH + SKIRT, WALL_T).rotateY(ang).translate(a[0] + ux * mid, Lv + (wallH - SKIRT) / 2, -(a[1] + uy * mid)));
            wallLines.push([a[0] + ux * s0, a[1] + uy * s0, a[0] + ux * g0, a[1] + uy * g0, WALL_T / 2]);
            tops.push((beveled(g0 - s0, 0.07, 0.3) ? bevelBoxG(g0 - s0, 0.07, 0.3, BEVEL_M) : new THREE.BoxGeometry(g0 - s0, 0.07, 0.3)).rotateY(ang).translate(a[0] + ux * mid, Lv + wallH + 0.035, -(a[1] + uy * mid)));
          }
          s0 = g1;
        }
      });
      put(g, walls, M.brick.soot, 'yard walls');
      put(g, tops, M.trim, 'yard copings');
      for (const q of doorsOf.get(p.id) || []) {
        doorLeaf(g, q, Lv, { kind: 'planks', col: '#3b3327' }, gateW, wallH - 0.1, !q.locked);
        const n = bearing(q.facing || 0);
        shutGate(q, [q.x - (n[1] * gateW) / 2, q.y + (n[0] * gateW) / 2], [q.x + (n[1] * gateW) / 2, q.y - (n[0] * gateW) / 2]);
      }
      return;
    }
    put(g, [tbox(b.x1 - b.x0, b.y1 - b.y0, Lv + 0.1, (b.x0 + b.x1) / 2, (b.y0 + b.y1) / 2, -0.1, 2)], M.setts, 'yard ground');
    const ds = doorsOf.get(p.id) || [];
    const bricks = [], fences = [], copes = [];
    for (const [ax, ay, bx2, by2] of [[b.x0, b.y0, b.x1, b.y0], [b.x0, b.y1, b.x1, b.y1], [b.x0, b.y0, b.x0, b.y1], [b.x1, b.y0, b.x1, b.y1]]) {
      const vert = ax === bx2, key = [ax, ay, bx2, by2].join();
      if (wallsDone.has(key)) continue;
      wallsDone.add(key);
      if (built.some((q) => (vert ? (q.bb.x0 === ax || q.bb.x1 === ax) && q.bb.y0 < by2 && q.bb.y1 > ay : (q.bb.y0 === ay || q.bb.y1 === ay) && q.bb.x0 < bx2 && q.bb.x1 > ax))) continue;
      const vault = MAP.vault_places.find((v) => (vert ? Math.abs(v.x - ax) < 0.1 && v.y > ay && v.y < by2 : Math.abs(v.y - ay) < 0.1 && v.x > ax && v.x < bx2));
      const len = vert ? by2 - ay : bx2 - ax, gaps = ds.filter((q) => (vert ? Math.abs(q.x - ax) < 0.1 : Math.abs(q.y - ay) < 0.1)).map((q) => (vert ? q.y - ay : q.x - ax)).sort((a, c) => a - c);
      let s = 0;
      for (const c of [...gaps.map((m) => [m - gateW / 2, m + gateW / 2]), [len, len]]) {
        if (c[0] - s > 0.05) {
          const m = (s + c[0]) / 2, h = vault ? vault.height_m : wallH;
          (vault ? fences : bricks).push(tbox(vert ? (vault ? 0.06 : WALL_T) : c[0] - s, vert ? c[0] - s : vault ? 0.06 : WALL_T, h, vert ? ax : ax + m, vert ? ay + m : ay, Lv));
          if (!vault) wallLines.push(vert ? [ax, ay + s, ax, ay + c[0], WALL_T / 2] : [ax + s, ay, ax + c[0], ay, WALL_T / 2]);
          if (!vault) copes.push(bbox(vert ? 0.3 : c[0] - s, vert ? c[0] - s : 0.3, 0.07, vert ? ax : ax + m, vert ? ay + m : ay, Lv + h));
        }
        s = c[1];
      }
    }
    put(g, bricks, M.brick.soot, 'yard walls');
    put(g, copes, M.trim, 'yard copings');
    put(g, fences, M.planks, 'yard fence');
    for (const q of ds) {
      doorLeaf(g, q, Lv, { kind: 'planks', col: '#3b3327' }, gateW, K('yard.wall_m') - 0.1, !q.locked);
      const n = bearing(q.facing || 0);
      shutGate(q, [q.x - (n[1] * gateW) / 2, q.y + (n[0] * gateW) / 2], [q.x + (n[1] * gateW) / 2, q.y - (n[0] * gateW) / 2]);
    }
    for (const room of ROOMS.rooms.filter((q) => q.plot === p.id && Array.isArray(q.outline))) {
      if (room.height_m > 0) {
        const rb = bb(room);
        put(g, [tbox(rb.x1 - rb.x0, rb.y1 - rb.y0, room.height_m, (rb.x0 + rb.x1) / 2, (rb.y0 + rb.y1) / 2, Lv)], M.brick.soot, 'outhouse ' + room.id);
        put(g, [bbox(rb.x1 - rb.x0 + 0.2, rb.y1 - rb.y0 + 0.2, 0.08, (rb.x0 + rb.x1) / 2, (rb.y0 + rb.y1) / 2, Lv + room.height_m)], plain('#2f3336'), 'outhouse roof');
        if (Array.isArray(room.entry_door_world)) {
          const [ex, ey] = room.entry_door_world, cxr = (rb.x0 + rb.x1) / 2, cyr = (rb.y0 + rb.y1) / 2;
          const out = Math.abs(ex - cxr) / (rb.x1 - rb.x0) > Math.abs(ey - cyr) / (rb.y1 - rb.y0) ? [Math.sign(ex - cxr), 0] : [0, Math.sign(ey - cyr)];
          put(g, [quad(0.7, 1.85, ex + out[0] * 0.02, ey + out[1] * 0.02, Lv + 0.93, out[0], out[1])], texMat('doorplanks#3b3327', () => doorTex('planks', '#3b3327'), { side: THREE.DoubleSide }, 'paint'), 'outhouse door');
        }
      } else furnish(g, room, Lv);
    }
  }
  function landing(p) {
    const g = new THREE.Group();
    g.name = p.id;
    g.userData.ledgerPlace = p.id;
    root.add(g);
    mapTown.places.set(p.id, g);
    const b = p.bb, cx = (b.x0 + b.x1) / 2, cy = (b.y0 + b.y1) / 2;
    put(g, [tbox(b.x1 - b.x0, b.y1 - b.y0, 0.3, cx, cy, -0.3, 2)], M.planks, 'landing deck').userData.kind = 'deck';
    const iron = [], piles = [];
    for (let x = b.x0 + 1; x <= b.x1 - 1 + 0.01; x += 4) for (let y = b.y0 + 1; y <= b.y1 - 1 + 0.01; y += 4.5) piles.push(cyl(0.22, 0.26, drop + 2, x, y, -drop - 2.3, 8));
    put(g, piles, M.wood, 'piles');
    const rail = (ax, ay, bx2, by2) => {
      const len = Math.hypot(bx2 - ax, by2 - ay), k = Math.max(1, Math.round(len / 2));
      for (let i = 0; i <= k; i++) iron.push(bbox(0.07, 0.07, 1.1, ax + ((bx2 - ax) * i) / k, ay + ((by2 - ay) * i) / k, 0));
      for (const z of [0.55, 1.05]) iron.push(box(Math.abs(bx2 - ax) + 0.05, Math.abs(by2 - ay) + 0.05, 0.05, (ax + bx2) / 2, (ay + by2) / 2, z));
    };
    const gap = K('landing.gangway_m') / 2;
    rail(b.x0 + 0.1, b.y0 + 0.1, b.x0 + 0.1, b.y1 - 0.1);
    rail(b.x1 - 0.1, b.y0 + 0.1, b.x1 - 0.1, b.y1 - 0.1);
    rail(b.x0 + 0.1, b.y0 + 0.1, cx - gap, b.y0 + 0.1);
    rail(cx + gap, b.y0 + 0.1, b.x1 - 0.1, b.y0 + 0.1);
    put(g, iron, M.iron, 'landing rails');
    // the gangway down to the boat's berth at the seaward end
    put(g, [shape([[cx - gap, b.y0, 0], [cx + gap, b.y0, 0], [cx + gap, b.y0 - 6, -1.2], [cx - gap, b.y0 - 6, -1.2]], [[0, 0], [1, 0], [1, 3], [0, 3]], [0, 2, 1, 0, 3, 2])], M.planks, 'gangway').userData.kind = 'deck';
    for (const q of doorsOf.get(p.id) || []) {
      const n = bearing(q.facing || 0);
      // a pair of barred iron gates, hung on their posts and standing open onto the deck
      const bars = [];
      const part = (alongEdge, alongOut, h, e, o, z) => bars.push(n[0] ? box(alongOut, alongEdge, h, -n[0] * o, e, z) : box(alongEdge, alongOut, h, e, -n[1] * o, z));
      for (const side of [-1, 1]) {
        part(0.14, 0.14, 1.4, side * 1.55, 0, 0);
        for (const z of [0.2, 1.05]) part(0.04, 1.4, 0.05, side * 1.55, 0.75, z);
        for (let i = 0; i < 7; i++) part(0.03, 0.03, 0.9, side * 1.55, 0.15 + i * 0.2, 0.2);
      }
      const m = new THREE.Mesh(grimeBake(mergeGeometries(bars, false)), M.iron);
      m.position.set(q.x, 0.02, -q.y);
      m.name = 'door ' + q.id;
      m.userData.ledgerDoor = q.id;
      g.add(m);
      mapTown.doors.set(q.id, m);
    }
  }
  function shelter(p) {
    const g = new THREE.Group();
    g.name = p.id;
    g.userData.ledgerPlace = p.id;
    root.add(g);
    mapTown.places.set(p.id, g);
    const b = p.bb, cx = (b.x0 + b.x1) / 2, cy = (b.y0 + b.y1) / 2, w = b.x1 - b.x0, d = b.y1 - b.y0, h = K('shelter.height_m');
    const open = cy < 0 ? 1 : -1; // open toward the road it serves
    put(g, [bbox(w + 0.3, d + 0.3, 0.1, cx, cy, h)], paint('#2f3a33', 'paint_iron'), 'shelter roof');
    const posts = [], panels = [], panes = [];
    for (const [x, y] of [[b.x0, b.y0], [b.x1, b.y0], [b.x0, b.y1], [b.x1, b.y1]]) posts.push(bbox(0.1, 0.1, h, x, y, 0));
    const by = open > 0 ? b.y0 : b.y1;
    panels.push(box(w, 0.05, 0.9, cx, by, 0), box(0.05, d, 0.9, b.x0, cy, 0), box(0.05, d, 0.9, b.x1, cy, 0), box(w - 0.4, 0.4, 0.06, cx, by + open * 0.3, 0.45));
    panes.push(box(w, 0.02, h - 1.0, cx, by, 0.95), box(0.02, d, h - 1.0, b.x0, cy, 0.95), box(0.02, d, h - 1.0, b.x1, cy, 0.95));
    put(g, posts, M.iron, 'shelter posts');
    put(g, panels, paint('#2f3a33', 'paint_iron'), 'shelter panels');
    put(g, panes, M.glass, 'shelter glass');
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
      put(g, [new THREE.ExtrudeGeometry(s, { depth: h, bevelEnabled: false }).rotateX(-Math.PI / 2).translate(0, -0.1, 0)], L({ map: M.brick.soot.map, side: THREE.DoubleSide }), 'carcass');
      for (const q of doorsOf.get(p.id) || []) doorLeaf(g, q, levelOf(p, q.y, q.x) + 0.02, { kind: 'panel', col: pickBy(DOORS, q.id, 'd') }, doorW, doorH);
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
      // B2: the Driving yard's hardstanding (data/labs.json drive_yard.yard) lies level at the street's height; the
      // drawn land is eased down under it and back to its own height over blend_m so nothing pokes through it
      // PC2-2 (17 Dec): but never beside a plot or a way, which stay at their own levels: eased down there, the land
      // left the back yards' walls and paving standing over daylight east of the yard (a wall floating, a bicycle and a
      // grit bin seemingly on its top) and a 1.3 m step at their edge; there the land keeps its own height and rises
      // from the yard as a bank
      const yd = Math.max(YARD.x0 - x, x - YARD.x1, YARD.y0 - y, y - YARD.y1);
      const built = yd > 0 && (floors.some((f) => x > f.b.x0 - near && x < f.b.x1 + near && y > f.b.y0 - near && y < f.b.y1 + near) || MAP.roads.some((r) => distTo(r, x, y) < r.carriageway_m / 2 + Math.max((r.left && r.left.width_m) || 0, (r.right && r.right.width_m) || 0) + near));
      if (yd < YARD.blend_m && !built) {
        const t = clamp(yd / YARD.blend_m, 0, 1), e = t * t * (3 - 2 * t);
        z = YARD.under + (z - YARD.under) * e;
      }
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
        uv.push([x / 2, y / 2]);
      }
    for (let i = 0; i < xs.length - 1; i++)
      for (let j = 0; j < ys.length - 1; j++) {
        if (wetAt((xs[i] + xs[i + 1]) / 2, (ys[j] + ys[j + 1]) / 2)) continue; // C5b (B-156): no land over the map's water or a span
        const a = i * ys.length + j, c = a + ys.length;
        idx.push(a, a + 1, c, a + 1, c + 1, c);
      }
    put(G, [shape(pos, uv, idx)], M.setts, 'the land');
    // B2: the Driving yard's open hardstanding, level at the street's own height (data/labs.json drive_yard.yard).
    // B3f (B-233): poured concrete, as a yard's hardstanding is, not the roads' asphalt: at noon with the cab backed
    // to the south edge the picture was the snooker hall's shaded brick over near-black asphalt (mean 34 to 40 of 255).
    // Its tone is the Hook sheet's paving (data/look.json look.colour.paving_*: the flags are concrete too): the kit's
    // concrete tile, tinted from its own mean to the flags' mean (no new tile, so no seeded draw is taken)
    const yardGround = ground(M.concrete.map);
    yardGround.userData.kind = 'paving'; // C5b's kinds view: concrete at the flags' tone reads as paving, not asphalt
    {
      const img = M.concrete.map.image, px = img.getContext('2d').getImageData(0, 0, img.width, img.height).data;
      const tile = [0, 0, 0];
      for (let i = 0; i < px.length; i += 4) for (let c = 0; c < 3; c++) tile[c] += px[i + c] / 255;
      const n = px.length / 4, mean = new THREE.Color().setRGB(tile[0] / n, tile[1] / n, tile[2] / n, THREE.SRGBColorSpace);
      const tones = lookTones('paving').map((h) => new THREE.Color(h)), want = [0, 0, 0];
      for (const t of tones) { want[0] += t.r / tones.length; want[1] += t.g / tones.length; want[2] += t.b / tones.length; }
      yardGround.color.setRGB(want[0] / mean.r, want[1] / mean.g, want[2] / mean.b, THREE.LinearSRGBColorSpace);
    }
    put(G, [flat(YARD.x0, YARD.y0, YARD.x1, YARD.y1, YARD.level, 2)], yardGround, 'the driving yard');
    // PC2-2: its barrier walls where the land beyond climbs (labs.json drive_yard.yard.barrier), cast concrete with a cope
    const bh = YARD.barrier ? YARD.barrier.height_m : 0;
    put(G, yardBarriers(YARD).map((w) => tbox(w.x1 - w.x0, w.y1 - w.y0, bh, (w.x0 + w.x1) / 2, (w.y0 + w.y1) / 2, YARD.level, 1.2, false)), M.concrete, 'the yard barrier');
    put(G, yardBarriers(YARD).map((w) => box(w.x1 - w.x0 + 0.06, w.y1 - w.y0 + 0.06, 0.06, (w.x0 + w.x1) / 2, (w.y0 + w.y1) / 2, YARD.level + bh)), plain('#8f8c84'), 'the yard barrier cope');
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
    const m = put(root, [shape(pos, uv, idx)], L({ map: rankTex('TAXIS', Math.min(0.7, raised / (nv + 1))), transparent: true, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }), rk.id);
    m.userData.ledgerPlace = rk.id;
    mapTown.places.set(rk.id, m);
  }

  // ---------- the street's things, each where the map puts it ----------
  const things = new Map();
  const add = (col, geo) => (things.get(col) || things.set(col, []).get(col)).push(geo);
  const toward = (x, y, id) => {
    const r = road(id);
    if (!r) return [0, -1];
    const d0 = distTo(r, x, y), ex = distTo(r, x + 0.5, y) - d0, ey = distTo(r, x, y + 0.5) - d0;
    return Math.abs(ex) > Math.abs(ey) ? [-Math.sign(ex), 0] : [0, -Math.sign(ey)];
  };
  for (const c of MAP.lamp_columns) {
    if (!inZone(c.x, c.y)) continue;
    const z = surface(c.x, c.y), h = c.height_m, t = toward(c.x, c.y, c.road);
    add('#8f8d84', cyl(0.07, 0.11, h, c.x, c.y, z, 8));
    add('#8f8d84', bbox(t[0] ? 1.0 : 0.07, t[0] ? 0.07 : 1.0, 0.07, c.x + t[0] * 0.5, c.y + t[1] * 0.5, z + h));
    add('#3a3d3b', bbox(t[0] ? 0.62 : 0.2, t[0] ? 0.2 : 0.62, 0.16, c.x + t[0] * 0.95, c.y + t[1] * 0.95, z + h - 0.12));
    add('#d9b36a', box(t[0] ? 0.5 : 0.14, t[0] ? 0.14 : 0.5, 0.05, c.x + t[0] * 0.95, c.y + t[1] * 0.95, z + h - 0.17));
  }
  for (const q of MAP.bollards) {
    if (!inZone(q.x, q.y)) continue;
    const z = surface(q.x, q.y);
    add('#1b1d1e', cyl(0.15, 0.2, 0.5, q.x, q.y, z + 0.05, 10));
    add('#1b1d1e', cyl(0.24, 0.15, 0.14, q.x, q.y, z + 0.55, 10));
  }
  for (const q of MAP.quay_ladders) {
    if (!inZone(q.x, q.y)) continue;
    for (const s of [-0.22, 0.22]) add('#1b1d1e', box(0.05, 0.05, drop + 1.1, q.x + s, q.y - 0.08, -drop));
    for (let z = -drop + 0.3; z < 0.9; z += 0.3) add('#1b1d1e', box(0.44, 0.04, 0.04, q.x, q.y - 0.08, z));
  }
  for (const q of MAP.phone_boxes) {
    if (!inZone(q.x, q.y)) continue;
    const z = surface(q.x, q.y);
    for (const [sx, sy] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) add('#8d9391', bbox(0.07, 0.07, 2.1, q.x + sx * 0.42, q.y + sy * 0.42, z));
    add('#2a2d2c', bbox(0.98, 0.98, 0.16, q.x, q.y, z + 2.1));
    add('#8d9391', bbox(0.9, 0.9, 0.08, q.x, q.y, z));
    add('#33383a', bbox(0.3, 0.14, 0.5, q.x, q.y + 0.3, z + 1.0));
    put(root, [box(0.84, 0.84, 1.95, q.x, q.y, z + 0.1)], M.glass, 'kiosk glass ' + q.id);
  }
  for (const q of MAP.street_furniture) {
    if (!inZone(q.x, q.y)) continue;
    const z = surface(q.x, q.y);
    if (q.kind === 'pillar_box') {
      add('#8f1d18', cyl(0.24, 0.24, 1.35, q.x, q.y, z + 0.12, 14));
      add('#17191a', cyl(0.27, 0.27, 0.12, q.x, q.y, z, 14));
      add('#8f1d18', cyl(0.12, 0.28, 0.14, q.x, q.y, z + 1.47, 14));
    } else if (q.kind === 'dustbin') {
      add('#7f8684', cyl(0.24, 0.2, 0.7, q.x, q.y, z, 12));
      add('#6f7674', cyl(0.26, 0.26, 0.05, q.x, q.y, z + 0.7, 12));
    } else if (q.kind === 'bus_stop') {
      add('#8f8d84', cyl(0.04, 0.04, 2.6, q.x, q.y, z, 8));
      add('#d9d2b8', box(0.04, 0.4, 0.4, q.x, q.y, z + 2.2));
    } else if (q.kind === 'bench') {
      add('#3f3526', bbox(1.6, 0.4, 0.06, q.x, q.y, z + 0.42));
      add('#3f3526', bbox(1.6, 0.06, 0.4, q.x, q.y + 0.2, z + 0.5));
      for (const s of [-0.7, 0.7]) add('#1b1d1e', bbox(0.06, 0.4, 0.42, q.x + s, q.y, z));
    }
  }
  for (const [col, list] of things) put(root, list, paint(col, 'paint_iron'), 'street things ' + col);
  for (const q of MAP.name_plates) {
    if (!inZone(q.x, q.y)) continue;
    const t = toward(q.x, q.y, q.road);
    put(root, [quad(1.1, 0.24, q.x + t[0] * 0.03, q.y + t[1] * 0.03, surface(q.x, q.y) + 2.5, t[0], t[1])], L({ map: textTex([q.text], { bg: '#e9e6da', fg: '#17191a', w: 256, h: 56, font: 'serif' }) }), 'plate ' + q.id);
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
                uv.push([(p.x + p.nx * off) / 2, (p.y + p.ny * off) / 2]);
              }
            idx.push(n, n + 1, n + 2, n + 1, n + 3, n + 2);
          }
      }
    }
    if (pos.length) put(G, [shape(pos, uv, idx)], M.flags, 'flags to the fronts');
  }
  // C5b (LOOK-F01-GEN): the street's dressing (dress.js): the map's props grown into clusters, the working quay, the
  // landing's clutter and fittings with the ferry, boats, the paint on the roads, and what lies beyond the zone
  dressStreet({
    MAP, root, put, quad, tbox, L, M, surface, onCarriageway, toward, ZONE, drop, K, SHOPS, stacks,
    mat: (row, o) => grimed(new THREE.MeshLambertMaterial(Object.assign({ vertexColors: true, side: THREE.DoubleSide }, o)), row),
    levelOn: (id, x, y) => {
      const r = road(id);
      return r ? roadLevel(r, x, y, nearOn(r, x, y)) : 0;
    },
    built: new Set(plots.map((p) => p.id)),
  });
  // C5b (LOOK-F01-CARS): the parked cars of data/vehicles.json, each its own marked object (parkedcars.js)
  let carGlass = null;
  const carPaints = [];
  {
    const CF = lookNum('look.car_finish'), std = (r, m, row) => grimed(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: r, metalness: m, side: THREE.DoubleSide }), row);
    parkCars({
      MAP, root, put, ZONE,
      levelOn: (id, x, y) => {
        const r = road(id);
        return r ? roadLevel(r, x, y, nearOn(r, x, y)) : 0;
      },
      mats: {
        // the paint takes a class's livery sheet (shut lines, rubbing strips, surrounds); the car's colour is in its corners
        paintOn: (map) => {
          // the study's paint: a clear coat over the colour, with the street's picture in it once that is taken
          const m = grimed(new THREE.MeshPhysicalMaterial({ map, vertexColors: true, roughness: CF[0], metalness: CF[1], clearcoat: CF[8], clearcoatRoughness: CF[9], side: THREE.DoubleSide }), 'car_paint');
          carPaints.push(m);
          return m;
        },
        fadePaint: (mesh, m) => fadeGlassByNight(mesh, m),
        wheel: (map) => grimed(new THREE.MeshLambertMaterial({ map, side: THREE.DoubleSide }), 'car_trim'),
        bright: std(CF[2], CF[3], 'car_trim'),
        trim: grimed(new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide }), 'car_trim'),
        glass: (carGlass = new THREE.MeshStandardMaterial({ color: lookHex('look.colour.car_glass_rgb'), transparent: true, opacity: CF[4], roughness: CF[5], metalness: CF[6], envMapIntensity: CF[7], depthWrite: false, side: THREE.DoubleSide })),
        fadeGlass: (mesh) => fadeGlassByNight(mesh, carGlass),
        plate: (map) => grimed(new THREE.MeshLambertMaterial({ map }), 'car_trim'),
      },
    });
  }
  // real glass reflecting the street (4.3.1; his ruling of 4 Oct): one picture of the street all round, taken once
  // from just outside the office's window, is what its plate glass reflects
  if (renderer && mapTown.glassAt) {
    const target = new THREE.WebGLCubeRenderTarget(256), eye = new THREE.CubeCamera(0.2, 400, target);
    const [gx, gy, gz] = mapTown.glassAt;
    eye.position.set(gx, gz, -gy);
    M.streetGlass.visible = false;
    eye.update(renderer, scene);
    M.streetGlass.visible = true;
    // made ready for a smooth material here and now, not in the middle of a later frame
    const maker = new THREE.PMREMGenerator(renderer);
    M.streetGlass.envMap = maker.fromCubemap(target.texture).texture;
    M.streetGlass.needsUpdate = true;
    // the cars' glass and paint take the same picture of the street (the study's glass and clear coat had the sky in them)
    for (const m of carGlass ? [carGlass, ...carPaints] : []) {
      m.envMap = M.streetGlass.envMap;
      m.needsUpdate = true;
    }
    target.dispose();
  }
  // PC2 fix 1: the cab's wheels ride on this same drawn ground (qr/world.js): every upward face of every mesh marked as
  // ground, in the map's frame (root-local x, minus z, y)
  {
    root.updateMatrixWorld(true);
    const inv = new THREE.Matrix4().copy(root.matrixWorld).invert(), m = new THREE.Matrix4(), v = [new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()], faces = [];
    root.traverse((o) => {
      if (!o.isMesh || o.isSkinnedMesh || !o.geometry || !o.material || !(o.material.userData && o.material.userData.ground)) return;
      const p = o.geometry.attributes.position;
      if (!p) return;
      const idx = o.geometry.index ? o.geometry.index.array : null, n = idx ? idx.length : p.count;
      m.multiplyMatrices(inv, o.matrixWorld);
      for (let i = 0; i + 2 < n; i += 3) {
        for (let k = 0; k < 3; k++) v[k].fromBufferAttribute(p, idx ? idx[i + k] : i + k).applyMatrix4(m);
        const ux = v[1].x - v[0].x, uy = v[1].y - v[0].y, uz = v[1].z - v[0].z, wx = v[2].x - v[0].x, wy = v[2].y - v[0].y, wz = v[2].z - v[0].z;
        const nx = uy * wz - uz * wy, ny = uz * wx - ux * wz, nz = ux * wy - uy * wx, nl = Math.hypot(nx, ny, nz) || 1;
        if (Math.abs(ny / nl) < 0.3) continue; // a wall face, not ground
        faces.push([v[0].x, -v[0].z, v[0].y, v[1].x, -v[1].z, v[1].y, v[2].x, -v[2].z, v[2].y]);
      }
    });
    setDrawnGround(faces);
    setDrawnWalls(wallLines);
    // B4f (Finish 7): the fence round the yard's ground (labs.json drive_yard.bounds), panel by panel on the ground as it
    // lies, where the land would end in nothing; it stands only while a lab is played there (render/sync.js)
    const F = JSON.parse(LAB_TEXT).drive_yard.bounds.fence, panels = [], posts = [], fence = new THREE.Group();
    fence.name = 'bounds fence';
    for (const w of boundsFence()) {
      const alongX = w.x1 - w.x0 > w.y1 - w.y0, len = alongX ? w.x1 - w.x0 : w.y1 - w.y0, n = Math.max(1, Math.round(len / F.panel_m));
      for (let i = 0; i < n; i++) {
        const at = (t) => (alongX ? [w.x0 + len * t, (w.y0 + w.y1) / 2] : [(w.x0 + w.x1) / 2, w.y0 + len * t]);
        const p = at(i / n), q = at((i + 1) / n), c = at((i + 0.5) / n), hs = [p, q, c].map((o) => drawnGroundAt(o[0], o[1], Infinity)).filter((h) => h !== null);
        if (!hs.length) continue;
        const lo = Math.min(...hs) - F.sunk_m, hi = Math.max(...hs) + F.height_m, l = len / n;
        panels.push(tbox(alongX ? l : F.thick_m, alongX ? F.thick_m : l, hi - lo, c[0], c[1], lo, 1.2, false));
        posts.push(box(F.thick_m * 1.6, F.thick_m * 1.6, hi - lo + 0.1, p[0], p[1], lo));
      }
    }
    put(fence, panels, M.concrete, 'bounds fence panels');
    put(fence, posts, plain('#8f8c84'), 'bounds fence posts');
    fence.visible = false;
    root.add(fence);
    mapTown.boundsFence = fence;
    // B4f (Finish 3): and everything else drawn standing on the ground, for the walk
    const t0 = performance.now();
    mapTown.standing = { squares: markStanding(root), ms: 0 };
    mapTown.standing.ms = Math.round(performance.now() - t0);
  }
  return root;
}
