// Builds: 4.1.1 4.1.5 4.2.1 4.3.1 5.3.1 D19 INV-22 INV-23 INV-24 (A4a, Quay Street from the map).
// The town drawn from data/map.json on its plots and road plan, in the map's own frame as the harness reads it:
// world x = map x (east), world y = map z (up), world z = minus map y (north is world -z). That is a quarter turn of
// the map, never its mirror image: every helper below takes map places and turns them, so lettering reads true and
// left stays left (the verifier's ruling of 9 Dec on B-070). Doors come only from harness/whitelist.json
// (each drawn once, marked userData.ledgerDoor with its whitelist id); rooms and their furniture from data/rooms.json;
// the kit's measures from data/tune.json (group kit, each row with its src). Colours and small trims are looks and
// stay here (presentation). Nothing here is simulation: it reads no clock and no chance.
import { THREE, U, lit, brickTex, slateTex, groundTex, plainTex, signTex, textTex, glowTex, canvas, tex, font, wallBox, xform, mergeGeometries } from './core.js';
import { bakeSet, facade } from './matkit.js';
import { frontParts, wallPieces, lampPost, phoneBox, pillarBox, streetBin, drain, kerbRun, FRONT_T } from './frontkit.js';
// The plan and the rooms come as their texts and are read here, on the drawing's own side (the data spine offers
// presentation nothing of its own): the same two texts the spine bundles, so the page carries each once, and each
// is parsed when the town is built.
import MAP_TEXT from '../../data/map.json' with { type: 'text' };
import ROOMS_TEXT from '../../data/rooms.json' with { type: 'text' };
import { num } from '../game/data.js';
import TUNE from '../../data/tune.json' with { type: 'json' };
import WL from '../../harness/whitelist.json' with { type: 'json' };

const K = (k) => num('kit.' + k);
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
const tbox = (sx, sy, h, x, y, z0, tile) => wallBox(sx, h, sy, x, z0 + h / 2, -y, tile);
const cyl = (r0, r1, h, x, y, z0, seg = 10) => {
  const g = new THREE.CylinderGeometry(r0, r1, h, seg);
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
  const g = list.length === 1 ? list[0] : mergeGeometries(list, false);
  const m = new THREE.Mesh(g, material);
  m.name = name || '';
  // the low sun's shadow map: walls and street furniture cast, every lit face receives; glass casts nothing
  m.castShadow = !(material.transparent || material.depthWrite === false);
  m.receiveShadow = true;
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
// A soft dark fall-off for the floor under a piece of furniture (a contact shadow, drawn into the room).
function contactTex() {
  const c = canvas(64, 64), x = c.getContext('2d');
  const g = x.createRadialGradient(32, 32, 3, 32, 32, 32);
  g.addColorStop(0, 'rgba(0,0,0,0.52)');
  g.addColorStop(0.62, 'rgba(0,0,0,0.26)');
  g.addColorStop(1, 'rgba(0,0,0,0)');
  x.fillStyle = g;
  x.fillRect(0, 0, 64, 64);
  return tex(c, false);
}
// A clock face, painted: for a cab office's wall.
function clockFaceTex() {
  const c = canvas(128, 128), x = c.getContext('2d');
  x.fillStyle = '#e7e1cf';
  x.beginPath();
  x.arc(64, 64, 60, 0, 7);
  x.fill();
  x.strokeStyle = '#2a2622';
  x.lineWidth = 5;
  x.beginPath();
  x.arc(64, 64, 58, 0, 7);
  x.stroke();
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    x.fillStyle = '#2a2622';
    x.fillRect(64 + Math.sin(a) * 48 - 1.5, 64 - Math.cos(a) * 48 - 1.5, 3, i % 3 ? 5 : 9);
  }
  x.strokeStyle = '#24211e';
  x.lineWidth = 4;
  x.beginPath();
  x.moveTo(64, 64);
  x.lineTo(64 + Math.sin(2.6) * 30, 64 - Math.cos(2.6) * 30);
  x.moveTo(64, 64);
  x.lineTo(64 + Math.sin(-0.9) * 44, 64 - Math.cos(-0.9) * 44);
  x.stroke();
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
    x.font = '700 13px Oswald, sans-serif';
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
  x.font = `700 ${Math.round(h * 0.62)}px Oswald, Impact, sans-serif`;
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

export const mapTown = { root: null, doors: new Map(), places: new Map(), glassAt: null };
// the ground-floor rooms' inner boxes in the scene's own frame, for the light that follows the camera into a room
export const roomBoxes = [];

// The town on its plots. `offset` is where the caller keeps this group so that it stands in the map's frame;
// `renderer`, when given, takes the one picture of the street that the office's plate glass reflects (4.3.1).
export function buildMapTown(scene, offset, renderer) {
  const MAP = JSON.parse(MAP_TEXT);
  const ROOMS = JSON.parse(ROOMS_TEXT);
  const root = new THREE.Group();
  root.name = 'map town';
  if (offset) root.position.set(-offset.x, 0, -offset.z);
  scene.add(root);
  mapTown.root = root;
  const L = (o) => new THREE.MeshLambertMaterial(o);
  // baked surfaces: every brick, slate, flag and road is drawn in code at load (matkit.js), then given the facade
  // patch that carries grime and rain; the ground keeps core.js's reflection and puddle pass
  const B = bakeSet(3);
  const FA = { apply: true, rough: true };
  const S = (o) => facade(lit(new THREE.MeshStandardMaterial(o)), FA);
  const bakeMat = (t, o = {}) => S(Object.assign({ map: t.map, normalMap: t.normalMap, roughnessMap: t.roughnessMap, metalness: 0.02, roughness: 1 }, o));
  // wet ground: a standard material carrying the texture's normal map, given core.js's reflection and puddle pass
  const ground = (t, puddle = 0.6, rough = 0.84) => {
    const o = typeof t === 'string' || t.isTexture ? { map: t } : { map: t.map, normalMap: t.normalMap || null, roughnessMap: t.roughnessMap || null };
    return lit(new THREE.MeshStandardMaterial(Object.assign({ side: THREE.DoubleSide, roughness: rough, metalness: 0.03 }, o)), { ground: true, puddle });
  };
  // the soft stain that runs down a wall from a sill or a gutter: a dark streak fading out at its foot
  const stainTexture = (() => {
    const c = canvas(64, 256), x = c.getContext('2d');
    const g = x.createLinearGradient(0, 0, 0, 256);
    g.addColorStop(0, 'rgba(12,11,10,0.55)');
    g.addColorStop(0.35, 'rgba(12,11,10,0.22)');
    g.addColorStop(1, 'rgba(12,11,10,0)');
    x.fillStyle = g;
    x.fillRect(0, 0, 64, 256);
    const horiz = x.createLinearGradient(0, 0, 64, 0);
    horiz.addColorStop(0, 'rgba(0,0,0,1)');
    horiz.addColorStop(0.2, 'rgba(0,0,0,0)');
    horiz.addColorStop(0.8, 'rgba(0,0,0,0)');
    horiz.addColorStop(1, 'rgba(0,0,0,1)');
    x.globalCompositeOperation = 'destination-out';
    x.fillStyle = horiz;
    x.fillRect(0, 0, 64, 256);
    return tex(c, false, false);
  })();
  const paints = new Map();
  const paint = (c) => paints.get(c) || (paints.set(c, L({ color: c })), paints.get(c));
  const texed = new Map();
  const texMat = (key, make, o = {}) => texed.get(key) || (texed.set(key, L(Object.assign({ map: make() }, o))), texed.get(key));
  const M = {
    brick: { soot: bakeMat(B.brick.soot), red: bakeMat(B.brick.red), yellow: bakeMat(B.brick.yellow) },
    render: bakeMat(B.render),
    stone: bakeMat(B.stone),
    slate: bakeMat(B.slate, { side: THREE.DoubleSide }),
    asphalt: ground(B.asphalt, 1.0, 0.55),
    flags: ground(B.flags, 0.5, 0.62),
    setts: ground(B.setts, 0.75, 0.52),
    kerb: bakeMat(B.stone, { side: THREE.DoubleSide }),
    planks: ground({ map: plainTex('planks') }, 0.7, 0.55),
    deck: ground({ map: plainTex('planks') }, 0.8, 0.48),
    boards: L({ map: plainTex('boards') }),
    lino: ground(plainTex('lino')),
    concrete: ground(plainTex('concrete')),
    plaster: L({ color: '#cbbf9f', side: THREE.DoubleSide }),
    plasterDim: L({ color: '#6b6250', side: THREE.DoubleSide }),
    linoDim: L({ map: plainTex('lino'), side: THREE.DoubleSide, color: '#5b5749' }),
    sash: L({ map: sashTex() }),
    glass: new THREE.MeshStandardMaterial({ color: '#a9bcc0', transparent: true, opacity: 0.2, roughness: 0.05, metalness: 0.6, depthWrite: false, side: THREE.DoubleSide }),
    // plate glass seen from the street: a faint tint over the room behind it, so the shop reads warm and dim, not a pale box
    streetGlass: new THREE.MeshLambertMaterial({ color: '#9a917e', transparent: true, opacity: 0.18, depthWrite: false, side: THREE.DoubleSide }),
    glassInner: new THREE.MeshLambertMaterial({ color: '#a9bcc0', transparent: true, opacity: 0.1, depthWrite: false, side: THREE.BackSide }),
    // the window glass of a sash: one atlas, four rooms behind it, chosen per window by the seed
    windowGlass: facade(
      lit(new THREE.MeshStandardMaterial({ map: B.glass, roughness: 0.14, metalness: 0.42, emissive: new THREE.Color(0.06, 0.05, 0.04) })),
    ),
    // painted joinery: cream sashes and door cases; the shop's own dark green; cast iron; terracotta pots
    trim: bakeMat(B.paint, { color: '#d7d1c0', roughness: 0.72, metalness: 0 }),
    shopTrim: bakeMat(B.paint, { color: '#2b3a32', roughness: 0.62, metalness: 0 }),
    shopTrimBlue: bakeMat(B.paint, { color: '#254055', roughness: 0.62, metalness: 0 }),
    iron: L({ color: '#1b1d1e' }),
    metal: bakeMat(B.paint, { color: '#24262a', roughness: 0.55, metalness: 0.35 }),
    terracotta: bakeMat(B.paint, { color: '#7a4a34', roughness: 0.9, metalness: 0 }),
    lampPaint: bakeMat(B.paint, { color: '#28312c', roughness: 0.55, metalness: 0.2 }),
    cabPaint: bakeMat(B.paint, { color: '#1f3328', roughness: 0.48, metalness: 0.18 }),
    // warm light on a wet pavement: a pool under a lamp and the spill from a lit shop window, drawn as additive
    // glows in code (Saltline 2.1's local lights, faked the flat way: no extra point lights in the town)
    spill: new THREE.MeshBasicMaterial({ map: glowTex(), color: '#ffd2a0', transparent: true, opacity: 0.30, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }),
    haze: new THREE.MeshBasicMaterial({ color: '#ffcf9a', transparent: true, opacity: 0.045, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }),
    lampGlass: (() => {
      const m = new THREE.MeshStandardMaterial({ color: '#d8d2c0', roughness: 0.2, metalness: 0.1, transparent: true, opacity: 0.65, emissive: new THREE.Color(0.55, 0.4, 0.2) });
      m.onBeforeCompile = (sh) => {
        sh.uniforms.uNight = U.uNight;
        sh.fragmentShader = sh.fragmentShader
          .replace('#include <common>', '#include <common>\nuniform float uNight;')
          .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n totalEmissiveRadiance *= 0.06 + 0.94 * uNight;');
      };
      return m;
    })(),
    phonePaint: bakeMat(B.paint, { color: '#8f1d18', roughness: 0.5, metalness: 0.1 }),
    phoneGlass: new THREE.MeshStandardMaterial({ color: '#b8c8cc', roughness: 0.12, metalness: 0.4, transparent: true, opacity: 0.35 }),
    binPaint: bakeMat(B.paint, { color: '#3e4a40', roughness: 0.6, metalness: 0.25 }),
    drain: bakeMat(B.paint, { color: '#23252a', roughness: 0.5, metalness: 0.55 }),
    drip: new THREE.MeshBasicMaterial({ map: stainTexture, transparent: true, depthWrite: false }),
    // the soft dark under a piece of furniture
    contact: new THREE.MeshBasicMaterial({ map: contactTex(), transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }),
    water: new THREE.MeshStandardMaterial({ color: '#2b3a3b', roughness: 0.28, metalness: 0.3 }),
    wood: paint('#5a4630'),
    tube: new THREE.MeshBasicMaterial({ color: '#f1f0dc' }),
  };

  // ---------- the lie of the land (INV-23: the road plan and its levels) ----------
  const road = (id) => MAP.roads.find((r) => r.id === id);
  const QS = road('quay_street');
  const qsX = QS.pts[0][0], qsY0 = QS.pts[1][1], qsLen = QS.built.length_m, qsFlat = K('quay_street.flat_m');
  const qsTop = QS.pts[QS.pts.length - 1][1], qsTopZ = QS.z[QS.z.length - 1];
  const hill = (y) => (y <= qsY0 + qsLen ? clamp((y - qsY0 - qsFlat) / (qsLen - qsFlat), 0, 1) * QS.built.climb_m : QS.built.climb_m + (qsTopZ - QS.built.climb_m) * clamp((y - qsY0 - qsLen) / Math.max(0.01, qsTop - qsY0 - qsLen), 0, 1));
  const reach = (x) => clamp(1 - (Math.abs(x - qsX) - K('hill.full_m')) / (K('hill.zero_m') - K('hill.full_m')), 0, 1);
  const ZONE = { x0: K('zone.x0_m'), x1: K('zone.x1_m'), y0: K('zone.y0_m'), y1: K('zone.y1_m') };
  const inZone = (x, y) => x >= ZONE.x0 && x <= ZONE.x1 && y >= ZONE.y0 && y <= ZONE.y1;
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
  function curtain(sts, o, z0, z1, skip) {
    const pos = [], uv = [], idx = [];
    for (const seg of sts)
      for (let i = 0; i < seg.length - 1; i++) {
        const s = seg[i], t = seg[i + 1];
        if (skip && skip((s.x + t.x) / 2 + s.nx * o, (s.y + t.y) / 2 + s.ny * o)) continue;
        const n = pos.length;
        for (const [p, z] of [[s, z0], [s, z1], [t, z0], [t, z1]]) {
          pos.push([p.x + p.nx * o, p.y + p.ny * o, p.z + z]);
          uv.push([(p.x + p.y) / 2, z]);
        }
        idx.push(n, n + 1, n + 2, n + 1, n + 3, n + 2);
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
      const a = sgn > 0 ? half : -half - sideOf.width_m, b = sgn > 0 ? half + sideOf.width_m : -half;
      const kerb = sideOf.kind === 'pavement' ? r.kerb_upstand_m || 0 : 0;
      lay[sideOf.kind === 'pavement' ? 'flags' : 'setts'].push(...strip(sts, a, b, kerb + up, 2, cut));
      if (kerb) lay.flags.push(curtain(sts, sgn * half, up, kerb + up, cut));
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
  put(G, [flat(ZONE.x0 - 80, -7.6, ZONE.x1 + 120, ZONE.y1 + 160, -0.4, 2)], M.setts, 'made ground');
  for (const e of MAP.quay_edges) {
    const [[ax, ay], [bx, by]] = e.pts;
    if (ay !== by || Math.max(ax, bx) < ZONE.x0 || Math.min(ax, bx) > ZONE.x1 + 120) continue;
    const x0 = Math.max(Math.min(ax, bx), ZONE.x0 - 80), x1 = Math.min(Math.max(ax, bx), ZONE.x1 + 120);
    put(G, [tbox(x1 - x0, e.cope_m, K('quay.cope_deep_m'), (x0 + x1) / 2, ay + e.cope_m / 2, K('quay.cope_proud_m') - K('quay.cope_deep_m'))], M.stone, 'cope ' + e.id);
    put(G, [tbox(x1 - x0, 0.5, e.drop_to_water_m + 2, (x0 + x1) / 2, ay + 0.25, -e.drop_to_water_m - 2 - 0.25)], M.stone, 'quay wall ' + e.id);
  }
  const drop = MAP.quay_edges[0].drop_to_water_m;
  put(G, [flat(ZONE.x0 - 600, -1600, ZONE.x1 + 900, -7.3, -drop, 6)], M.water, 'the harbour');

  // ---------- doors: only the whitelist's, each once ----------
  const mapDoor = new Map(MAP.doors.map((d) => [d.id, d]));
  const doorsOf = new Map();
  for (const d of WL.doors) {
    if (!doorsOf.has(d.building)) doorsOf.set(d.building, []);
    doorsOf.get(d.building).push(Object.assign({}, mapDoor.get(d.id) || {}, d));
  }
  const bearing = (deg) => [Math.round(Math.sin((deg * Math.PI) / 180)), Math.round(Math.cos((deg * Math.PI) / 180))];
  function doorLeaf(parent, d, z, look, wide, high, proud = 0.05) {
    const n = bearing(d.facing || 0);
    const key = look.kind + look.col;
    const m = new THREE.Mesh(new THREE.PlaneGeometry(wide, high), texMat('door' + key, () => doorTex(look.kind, look.col), { transparent: look.kind === 'glazed', side: THREE.DoubleSide }));
    m.rotation.y = Math.atan2(n[0], -n[1]);
    m.position.set(d.x + n[0] * proud, z + high / 2, -(d.y + n[1] * proud));
    m.name = 'door ' + d.id;
    m.userData.ledgerDoor = d.id;
    parent.add(m);
    mapTown.doors.set(d.id, m);
    return m;
  }

function ghostTex(main, sub) {
  const c = canvas(512, 256), x = c.getContext('2d');
  const R = (k) => hash('ghost' + main + k, 'wear');
  x.clearRect(0, 0, 512, 256);
  x.textAlign = 'center';
  x.textBaseline = 'middle';
  x.fillStyle = 'rgba(232,222,198,0.55)';
  let px = 88;
  x.font = font('slab', px);
  while (x.measureText(main).width > 440 && px > 30) { px -= 2; x.font = font('slab', px); }
  x.fillText(main, 256, 108);
  x.fillStyle = 'rgba(232,222,198,0.4)';
  x.font = font('serif', 40);
  x.fillText(sub, 256, 178);
  // wear: the paint has flaked off in flecks and runs
  x.globalCompositeOperation = 'destination-out';
  for (let i = 0; i < 900; i++) {
    x.fillStyle = 'rgba(0,0,0,' + (0.2 + R(i * 5 + 1) * 0.65) + ')';
    x.fillRect(R(i * 5 + 2) * 512, R(i * 5 + 3) * 256, 1 + R(i * 5 + 4) * 5, 1 + R(i * 5 + 5) * 4);
  }
  for (let i = 0; i < 26; i++) {
    x.fillStyle = 'rgba(0,0,0,' + (0.2 + R(i * 4 + 7001) * 0.4) + ')';
    x.fillRect(R(i * 4 + 7002) * 512, 0, 2 + R(i * 4 + 7003) * 6, 60 + R(i * 4 + 7004) * 190);
  }
  return tex(c, false, true);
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
    const brick = M.brick[/grey brick/.test(p.note || '') ? 'soot' : pickBy(['red', 'soot', 'yellow', 'red'], (p.street || '') + n.join(), 'brick')];
    const inside = interiors.has(p.id);
    const stone = [], sashes = [], trims = [];
    // the carcass (5.3.1 terrace carcass kit): solid, or walls round a room where the story goes in
    const shell = [];
    const pier = K('shopfront.pier_m'), riser = K('shopfront.riser_m'), head = K('shopfront.head_m'), wallT = 0.25;
    // the front wall is built 26 cm thick with real openings (frontkit.js), so the carcass stands behind it
    if (!inside) shell.push(tbox(along ? d - FRONT_T : w, along ? w : d - FRONT_T, H + Lv + 0.1, cx - n[0] * (FRONT_T / 2), cy - n[1] * (FRONT_T / 2), -0.1));
    else {
      shell.push(tbox(along ? d - FRONT_T : w, along ? w : d - FRONT_T, H - gh + 0.1, cx - n[0] * (FRONT_T / 2), cy - n[1] * (FRONT_T / 2), Lv + gh - 0.1), tbox(x1 - x0, y1 - y0, Lv + 0.1, cx, cy, -0.1));
      const wallPiece = (ar, an, h, u, v, z) => {
        const [x, y] = at(u, v);
        return tbox(along ? an : ar, along ? ar : an, h, x, y, Lv + z);
      };
      shell.push(wallPiece(w, wallT, gh, 0, -hd + wallT / 2, 0), wallPiece(wallT, d, gh, -hw + wallT / 2, 0, 0), wallPiece(wallT, d, gh, hw - wallT / 2, 0, 0));
      shell.push(wallPiece(pier, wallT, gh, -hw + pier / 2, hd - wallT / 2, 0), wallPiece(pier, wallT, gh, hw - pier / 2, hd - wallT / 2, 0), wallPiece(w, wallT, gh - head, 0, hd - wallT / 2, head));
    }
    put(g, shell, brick, 'carcass');
    // the roof: slate, ridge along the street, a stack on the party wall
    const rise = hd * Math.tan((K('roof.pitch_deg') * Math.PI) / 180), o = 0.25, top = Lv + H;
    const P3 = (u, v, z) => [...at(u, v), z];
    const rp = [P3(-hw, hd + o, top), P3(hw, hd + o, top), P3(hw, 0, top + rise), P3(-hw, 0, top + rise), P3(-hw, -hd - o, top), P3(hw, -hd - o, top)];
    const sl = Math.hypot(hd + o, rise) / 2;
    put(g, [shape(rp, [[0, 0], [w / 2, 0], [w / 2, sl], [0, sl], [0, 0], [w / 2, 0]], [0, 2, 1, 0, 3, 2, 4, 2, 3, 4, 5, 2])], M.slate, 'roof');
    put(g, [shape([rp[0], rp[3], rp[4], rp[1], rp[5], rp[2]], [[0, 0], [1.6, 1], [3.2, 0], [0, 0], [3.2, 0], [1.6, 1]], [0, 2, 1, 3, 5, 4])], L({ map: brick.map, side: THREE.DoubleSide }), 'gables');
    // The front's own frame: local x along the wall, y up, z out toward the street, standing on the front face.
    const Mf = new THREE.Matrix4()
      .makeBasis(new THREE.Vector3(r[0], 0, -r[1]), new THREE.Vector3(0, 1, 0), new THREE.Vector3(n[0], 0, -n[1]))
      .setPosition(cx + n[0] * hd, Lv, -(cy + n[1] * hd));
    const local = (geo) => geo.applyMatrix4(Mf);
    const pots = [], caps = [];
    if (kind !== 'plain' || st > 1) {
      put(g, [(() => {
        const [x, y] = at(hw - 0.4, 0);
        return tbox(along ? 0.9 : 0.55, along ? 0.55 : 0.9, 1.5, x, y, top + rise - 0.4);
      })()], brick, 'stack');
      // a corbelled cap and two terracotta chimney pots, one of them cracked and set askew by the seed
      const stackTop = top + rise + 1.1;
      caps.push(bx(0.72, 0.72, 0.12, hw - 0.4, 0, stackTop - Lv));
      for (const k of [-0.21, 0.2]) {
        const lean = hash(p.id, 'pot' + k) < 0.25 ? 0.06 : 0;
        pots.push(cyl(0.105, 0.125, 0.42, ...at(hw - 0.4 + lean, k), stackTop + 0.12));
        pots.push(cyl(0.135, 0.135, 0.05, ...at(hw - 0.4 + lean, k), stackTop + 0.54));
      }
    }
    // the front (5.3.1: shopfront kit, sash window; 4.1.1)
    const win = (u, z, face) => {
      sashes.push(fq(sash[0], sash[1], u, z + sash[1] / 2, 0.03, face));
      stone.push(fq(sash[0] + 0.3, 0.16, u, z - 0.08, 0.045, face), fq(sash[0] + 0.3, 0.2, u, z + sash[1] + 0.1, 0.045, face));
    };
    const fu = fd ? clamp(uOf(fd), -hw + doorW / 2 + 0.1, hw - doorW / 2 - 0.1) : null;
    const slots = (count, avoid) => {
      const out = [];
      for (let i = 0; i < count; i++) {
        const u = -hw + (w * (i + 0.5)) / count;
        if (avoid == null || Math.abs(u - avoid) > sash[0] / 2 + doorW / 2 + 0.2) out.push(u);
      }
      return out;
    };
    const perFloor = Math.max(1, Math.round(w / 3));
    // ---------- the front: real openings, sashes, door cases and the shopfront (frontkit.js) ----------
    const windows = [];
    if (kind === 'shop') {
      for (let f = 1; f < st; f++) for (const u of slots(perFloor)) windows.push({ u, z: gh + (f - 1) * uh + 0.78, w: sash[0], h: sash[1] });
    } else if (kind === 'house') {
      for (let f = 0; f < st; f++) for (const u of slots(perFloor, f === 0 ? fu : null)) windows.push({ u, z: f * uh + 0.9, w: sash[0], h: sash[1] });
    } else if (st > 1) for (const u of slots(perFloor)) windows.push({ u, z: uh + 0.9, w: sash[0], h: sash[1] });
    const frontDoor = kind !== 'shop' && fu != null ? { u: fu, w: doorW + 0.05, h: doorH + 0.04, fan: true } : null;
    const shop = kind === 'shop'
      ? { u0: -hw + pier, u1: hw - pier, riser, head, doorU: fu == null ? 0 : fu, doorW, doorH: 2.06 }
      : null;
    const parts = frontParts({ w, H, kind, windows, door: frontDoor, shop, wall: !inside, seed: p.id + ':' + (p.street || ''), tile: 1.8 });
    for (const key of ['wall', 'brick', 'stone', 'trim', 'shopTrim', 'glass', 'display', 'dark', 'drip', 'iron'])
      for (const geo of parts[key]) local(geo);
    put(g, parts.wall, brick, 'front wall');
    if (inside) {
      // the upper storey is cut and glazed like any other front; its carcass stands behind it
      const uh = windows.map((x) => ({ u0: x.u - x.w / 2 - 0.02, u1: x.u + x.w / 2 + 0.02, z0: x.z - 0.02 - gh, z1: x.z + x.h + 0.02 - gh }));
      const upper = wallPieces(w, H - gh, uh, 1.8).map((geo) => geo.translate(0, gh, 0));
      for (const geo of upper) local(geo);
      put(g, upper, brick, 'upper front wall');
    }
    put(g, parts.brick, brick, 'brick heads');
    put(g, parts.stone, M.stone, 'sills and lintels');
    put(g, parts.trim, M.trim, 'sash frames and door cases');
    put(g, parts.shopTrim, M.shopTrim, 'shopfront joinery');
    put(g, parts.iron, M.metal, 'gutters and downpipes');
    put(g, parts.glass, M.windowGlass, 'window glass');
    put(g, parts.dark, paint('#141311'), 'openings');
    put(g, parts.drip, M.drip, 'wall stains');
    // the shop's display: a painted interior seen through the panes, or for Mickey's the room itself behind glass
    if (kind === 'shop' && parts.display.length) {
      const panes = parts.display;
      if (inside) {
        const pane = put(g, panes, M.streetGlass, 'shop glass');
        const full = M.streetGlass.opacity;
        if (pane) pane.onBeforeRender = () => (M.streetGlass.opacity = full * (1 - 0.92 * U.uNight.value));
        put(g, panes, M.glassInner, 'shop glass, inner face');
        if (!mapTown.glassAt) mapTown.glassAt = [...at(0, hd + 0.6), Lv + 1.5];
      } else put(g, panes, L({ map: shopWinTex(p.use, p.id) }), 'shop window');
      // the painted fascia, its name set in the seed's own face and colour
      const [fb, ff] = p.use === 'empty_shop' ? ['#6f6a5e', '#3a352c'] : pickBy(FASCIAS, p.id, 'fascia');
      const name = p.use === 'empty_shop' ? '' : p.name.replace(/^the /, '').toUpperCase();
      const sub = p.use === 'empty_shop' ? '' : p.use.replace(/_/g, ' ').toUpperCase();
      const bare = (t) => t.replace(/[^A-Z]/g, '');
      put(g, [fq(w - 0.14, 0.56, 0, head + 0.35, 0.15)], L({ map: signTex(name, bare(name).includes(bare(sub)) ? '' : sub, fb, ff, pickBy(FONTS, p.id, 'font'), 1024, 128) }), 'fascia');
      // the window's warm light reaching the slabs and the taxi bay, soft and low
      const spill = new THREE.CircleGeometry(3.1, 24).rotateX(-Math.PI / 2).scale(1, 1, 1.4).translate(0, 0.018, 1.5);
      local(spill);
      put(g, [spill], M.spill, 'shop light spill');
    }
    if (p.use === 'boarding_house') put(g, [fq(Math.min(w - 1, 4), 0.5, 0, uh + 0.3, 0.16)], L({ map: signTex(p.name.toUpperCase(), '', '#e8e2d0', '#2a2a28', 'serif', 512, 64) }), 'board');
    // the back: a window a floor, clear of the back door (a plain sash on the back wall)
    const back = ds.find((q) => q.kind === 'back');
    for (let f = 0; f < st; f++) win(back && f === 0 ? clamp(-uOf(back) + (uOf(back) > 0 ? 1.9 : -1.9), -hw + 0.8, hw - 0.8) * -1 : hw / 2, (f === 0 ? 0 : gh + (f - 1) * uh) + 1.0, -1);
    // a faded painted advertisement on the gable end a row turns to the quay (a seeded, period ghost sign)
    if (!site && p.street === QS.id && Math.abs(y0 - 7.5) < 0.01) {
      const names = [["MURRAY'S TEA", "EST. 1889 · BLENDED FOR THE COAST"], ["QUAY SOAP", "PURE AND HARD · ONE PENNY"], ["BRIGHT'S POLISH", "FOR BOOTS AND BRASS"], ["HARBOUR FLOUR", "MILLED IN MERIDIAN"]];
      const [a, b2] = names[Math.floor(hash(p.id, 'ghost') * names.length) % names.length];
      put(g, [quad(4.7, 2.35, (x0 + x1) / 2, y0 - 0.015, Lv + 3.35, 0, -1)], L({ map: ghostTex(a, b2), transparent: true, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1 }), 'ghost sign');
    }
    // the ridge along the street and the eaves fascia, so the roof edge is more than the slate's cut
    put(g, [local(new THREE.CylinderGeometry(0.095, 0.095, w, 8).rotateZ(Math.PI / 2).translate(0, H + rise, -hd))], M.metal, 'ridge');
    put(g, [local(new THREE.BoxGeometry(w, 0.18, 0.06).translate(0, H - 0.09, 0.03))], M.trim, 'eaves fascia');
    put(g, pots, M.terracotta, 'chimney pots');
    put(g, caps, M.stone, 'chimney caps');
    put(g, sashes, M.sash, 'back windows');
    put(g, stone, M.trim, 'back sills');
    // its doors, each at its whitelist place
    for (const q of ds) {
      const big = q.kind === 'loading' || q.kind === 'garage' || q.kind === 'workshop';
      const look = big || q.kind === 'back' || kind === 'plain' ? { kind: 'planks', col: pickBy(['#3b3327', '#2f3a33', '#4a2f24'], q.id, 'd') } : kind === 'shop' ? { kind: 'glazed', col: pickBy(FASCIAS, p.id, 'fascia')[0] } : { kind: 'panel', col: pickBy(DOORS, q.id, 'd') };
      const proud = q.kind === 'front' && (kind === 'shop' || kind === 'house') ? (kind === 'shop' ? -0.2 : -0.16) : 0.05;
      doorLeaf(g, q, (q.lvl == null ? levelOf(p, q.y, q.x) : q.lvl) + (q.kind === 'front' ? kerbOf(p.street) : 0) + 0.02, look, big ? 2.4 : doorW, big ? 2.4 : doorH, proud);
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
  function furnish(g, room, Lv) {
    const by = new Map();
    const contacts = [];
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
        // a painted bay line, worn and broken: three strokes a side, one or two rubbed away by the seed
        const paint = '#3b3931', seg = (x, y, w, h) => col(paint).push(box(w, h, 0.01, x, y, Lv));
        const side = (x0, y0, x1, y1) => {
          for (let k = 0; k < 3; k++) {
            if (hash(o.id + o.kind, 'bay' + x0 + y0 + k) < 0.62) continue;
            const a = (k + 0.12) / 3, b2 = (k + 0.88) / 3;
            seg(x0 + (x1 - x0) * (a + b2) / 2, y0 + (y1 - y0) * (a + b2) / 2, Math.max(0.05, Math.abs(x1 - x0) * (b2 - a) + 0.06), Math.max(0.05, Math.abs(y1 - y0) * (b2 - a) + 0.06));
          }
        };
        side(o.x - sx / 2, o.y - sy / 2, o.x + sx / 2, o.y - sy / 2);
        side(o.x - sx / 2, o.y + sy / 2, o.x + sx / 2, o.y + sy / 2);
        side(o.x - sx / 2, o.y - sy / 2, o.x - sx / 2, o.y + sy / 2);
        side(o.x + sx / 2, o.y - sy / 2, o.x + sx / 2, o.y + sy / 2);
        continue;
      }
      if (o.kind === 'shed') {
        put(g, [tbox(sx, sy, 1.9, o.x, o.y, Lv, 1.2)], M.planks, 'shed');
        col('#2a2c2b').push(box(sx + 0.24, sy + 0.24, 0.07, o.x, o.y, Lv + 1.9));
        col('#3b3327').push(box(Math.min(0.8, sx - 0.3), 0.03, 1.7, o.x, o.y - sy / 2 - 0.01, Lv));
        continue;
      }
      const look = LOOKS[o.kind];
      if (!look) continue;
      if (o.kind === 'lamp') continue; // dressed by name below, on the counter
      const under = (room.objects || []).find((q) => q !== o && TOPS.has(q.kind) && LOOKS[q.kind] && Math.abs(o.x - q.x) <= rect(q)[0] / 2 + 0.01 && Math.abs(o.y - q.y) <= rect(q)[1] / 2 + 0.01 && rect(q)[0] * rect(q)[1] > sx * sy);
      const z = Lv + (o.kind === 'shelf' ? 1.3 : under ? (under.kind === 'shelf' ? 1.35 : LOOKS[under.kind][0]) : 0);
      const list = by.get(look[1]) || by.set(look[1], []).get(look[1]);
      if (o.kind === 'bin') list.push(cyl(0.26, 0.22, look[0], o.x, o.y, z, 12));
      else if (look[1] === 'boards') list.push(tbox(sx, sy, look[0], o.x, o.y, z, 1.15));
      else list.push(box(sx, sy, look[0], o.x, o.y, z));
      if (!under && sx * sy >= 0.12) contacts.push({ x: o.x, y: o.y, sx, sy });
      if (o.kind === 'chair' || o.kind === 'bench') list.push(box(o.kind === 'bench' && sx > sy ? sx : Math.min(sx, 0.08), o.kind === 'bench' && sx > sy ? 0.08 : sy, 0.5, o.x - (o.kind === 'bench' && sx > sy ? 0 : sx / 2 - 0.04), o.y - (o.kind === 'bench' && sx > sy ? sy / 2 - 0.04 : 0), z + look[0]));
      if (o.kind === 'counter') {
        // a worn counter: a pale top with a dark edge, a kick-board and panelled rails, not one smeared board
        const top = z + look[0];
        col('#8f8672').push(box(sx + 0.07, sy + 0.07, 0.04, o.x, o.y, top));
        col('#4a3a2a').push(box(sx + 0.03, sy + 0.03, 0.065, o.x, o.y, top - 0.065));
        col('#2b2118').push(box(sx + 0.02, sy + 0.02, 0.09, o.x, o.y, Lv));
        const longY = sy >= sx;
        const face = (sg) => {
          const fx = o.x + sg * (sx / 2 + 0.012);
          const fy = o.y + sg * (sy / 2 + 0.012);
          const zRail = Lv + 0.09 + (look[0] - 0.19) * 0.55;
          col('#3f2d1e').push(longY ? box(0.018, sy - 0.06, 0.045, fx, o.y, zRail) : box(sx - 0.06, 0.018, 0.045, o.x, fy, zRail));
          const n = Math.max(3, Math.round((longY ? sy : sx) / 0.85));
          for (let i = 1; i < n; i++) {
            const u = -((longY ? sy : sx) / 2) + ((longY ? sy : sx) * i) / n;
            col('#3f2d1e').push(longY ? box(0.018, 0.045, look[0] - 0.22, fx, o.y + u, Lv + 0.09) : box(0.045, 0.018, look[0] - 0.22, o.x + u, fy, Lv + 0.09));
          }
        };
        face(1);
        face(-1);
      }
      if (/kettle/.test(o.id)) (by.get('#b7bcbc') || by.set('#b7bcbc', []).get('#b7bcbc')).push(cyl(0.08, 0.1, 0.2, o.x, o.y, z + 0.05, 10));
    }
    for (const [c, list] of by) put(g, list, c === 'boards' ? M.boards : c[0] === '#' ? paint(c) : texMat('face ' + c, () => faceTex(c)), 'things ' + c);
    const under = contacts.map((q) =>
      new THREE.PlaneGeometry(q.sx + 0.34, q.sy + 0.34)
        .rotateX(-Math.PI / 2)
        .translate(q.x, Lv + 0.02, -q.y),
    );
    if (under.length) put(g, under, M.contact, 'contact shadows');
  }
  // Mickey's front room dressed as a 1990 cab office: skirting, clock, calendar, notices, coats, a bin, the
  // telephone and the dockets on the counter, and a standard lamp by the desk. Presentation only.
  function dressOffice(g, room, Lv, t) {
    const b = bb(room), midx = (b.x0 + b.x1) / 2, midy = (b.y0 + b.y1) / 2;
    const back = b.x1 - 0.06, s0 = b.y0 + t + 0.02, s1 = b.y1 - t - 0.02;
    const dark = paint('#3a2c1e');
    put(g, [
      box(b.x1 - b.x0 - 2 * t, 0.028, 0.12, midx, s0, Lv),
      box(b.x1 - b.x0 - 2 * t, 0.028, 0.12, midx, s1, Lv),
      box(0.028, b.y1 - b.y0 - 2 * t, 0.12, back, midy, Lv),
    ], dark, 'skirting');
    // the clock and a calendar on the back wall
    put(g, [quad(0.42, 0.42, 128.75, s1, Lv + 2.08, 0, -1)], texMat('office clock', clockFaceTex), 'clock');
    // the fire notice, a calendar and the no-smoking card, where the light catches them
    put(g, [quad(0.44, 0.56, 126.0, s1, Lv + 1.7, 0, -1)], texMat('fire notice', () => textTex(['FIRE', 'PRECAUTIONS', 'Keep the stair clear'], { w: 192, h: 256, bg: '#e8e2d0', fg: '#22201c', font: 'plain' })), 'notice');
    put(g, [quad(0.3, 0.4, 126.55, s1, Lv + 1.52, 0, -1)], paint('#e6e0ce'), 'calendar');
    put(g, [quad(0.3, 0.09, 126.55, s1, Lv + 1.68, 0, -1)], paint('#8a1a1a'), 'calendar head');
    put(g, [quad(0.4, 0.28, 125.75, s0, Lv + 1.28, 0, 1)], texMat('no smoking', () => textTex(['NO SMOKING', 'in the office'], { w: 192, h: 128, bg: '#e8e2d0', fg: '#8a1a1a', font: 'type' })), 'notice');
    // coat hooks and two coats by the front door
    const coats = [];
    for (const hx of [125.8, 126.25, 126.7]) coats.push(box(0.05, 0.05, 0.05, hx, s0 + 0.02, Lv + 1.84));
    put(g, coats, paint('#8a7a58'), 'coat hooks');
    put(g, [box(0.32, 0.13, 1.04, 125.95, s0 + 0.1, Lv + 0.72)], paint('#2f3a33'), 'coat');
    put(g, [box(0.28, 0.12, 0.9, 126.4, s0 + 0.09, Lv + 0.78)], paint('#4a3426'), 'coat');
    // a bin by the door
    put(g, [cyl(0.17, 0.15, 0.58, 126.05, 8.4, Lv, 12)], paint('#5a6158'), 'bin');
    // on the counter: the handset over the telephone, cigarettes on the ashtray, papers on the spike, pages in the fare book
    const cz = Lv + 1.17;
    put(g, [box(0.055, 0.24, 0.045, 127.675, 12.7, cz), box(0.075, 0.07, 0.04, 127.675, 12.58, cz), box(0.075, 0.07, 0.04, 127.675, 12.82, cz)], paint('#bdb6a6'), 'telephone handset');
    put(g, [box(0.012, 0.1, 0.012, 127.63, 11.72, Lv + 1.1), box(0.012, 0.09, 0.012, 127.71, 11.68, Lv + 1.1)], paint('#e2ddd0'), 'cigarettes');
    const pile = [];
    for (let i = 0; i < 3; i++) pile.push(new THREE.PlaneGeometry(0.14, 0.1).rotateX(-Math.PI / 2).rotateY(i * 0.5).translate(127.675, Lv + 1.26 + i * 0.004, -9.1));
    put(g, pile, paint('#e9e3d2'), 'dockets');
    put(g, [box(0.34, 0.24, 0.006, 127.675, 10.0, Lv + 1.1)], paint('#efe9da'), 'fare book pages');
    put(g, [cyl(0.045, 0.05, 0.05, 127.18, 9.55, Lv + 1.05, 12)], paint('#a88a3a'), 'counter bell');
    // a desk lamp at the counter's far end, its shade turned toward the dockets, with a warm bulb
    const lx = 127.675, ly = 12.9;
    put(g, [cyl(0.085, 0.095, 0.025, lx, ly, Lv + 1.09, 12)], paint('#3f4a44'), 'lamp base');
    put(g, [box(0.025, 0.025, 0.26, lx, ly, Lv + 1.115)], paint('#3f4a44'), 'lamp stem');
    put(g, [cyl(0.04, 0.125, 0.15, lx, ly - 0.09, Lv + 1.19, 12)], paint('#3f4a44'), 'lamp shade');
    put(g, [new THREE.SphereGeometry(0.035, 8, 6).translate(lx, Lv + 1.31, -(ly - 0.09))], new THREE.MeshBasicMaterial({ color: new THREE.Color(2.4, 1.7, 0.85) }), 'bulb');
  }
  function interior(g, p, Lv, F) {
    const inn = new THREE.Group();
    g.add(inn);
    const rooms = ROOMS.rooms.filter((q) => q.plot === p.id && q.floor === 0 && Array.isArray(q.outline));
    if (!rooms.length) return;
    // Mickey's office reads dim and warm: its own joinery and walls, one stop down from the street's daylight
    const dim = rooms.some((q) => q.id === 'mickeys_office');
    const wallM = dim ? M.plasterDim : M.plaster, floorM = dim ? M.linoDim : M.lino;
    const { x0, x1, y0, y1 } = p.bb, t = F.wallT, along = Math.abs(F.n[0]) > 0.5;
    const ceil = Math.max(...rooms.map((q) => q.height_m || 0));
    put(inn, [flat(x0 + t, y0 + t, x1 - t, y1 - t, Lv + 0.012, 1.2)], floorM, 'floor');
    put(inn, [flat(x0 + t, y0 + t, x1 - t, y1 - t, Lv + ceil, 2)], wallM, 'ceiling');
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
    put(inn, [side(1), side(-1), back, fq(F.pier - t, ceil, -F.hw + (F.pier + t) / 2, ceil / 2, F.hd - t - 0.005), fq(F.pier - t, ceil, F.hw - (F.pier + t) / 2, ceil / 2, F.hd - t - 0.005), fq(2 * F.hw - 2 * F.pier, ceil - F.head, 0, (ceil + F.head) / 2, F.hd - t - 0.005)], wallM, 'linings');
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
    for (const q of rooms) {
      const b2 = bb(q);
      roomBoxes.push({ id: q.id, x0: b2.x0 + root.position.x, x1: b2.x1 + root.position.x, z0: -b2.y1 + root.position.z, z1: -b2.y0 + root.position.z, y0: Lv, y1: Lv + (q.height_m || ceil) });
    }
    put(inn, solid, wallM, 'partitions');
    put(inn, rails, paint('#4d3a26'), 'screen');
    put(inn, panes, M.glass, 'screen glass');
    put(inn, leaves, paint('#4a3824'), 'inner doors');
    for (const q of rooms) furnish(inn, q, Lv);
    const dressed = rooms.find((q) => q.id === 'mickeys_office');
    if (dressed) {
      dressOffice(inn, dressed, Lv, t);
      // the office's own tubes and lamp, on: a warm ceiling light so the room reads lit from the street and from inside
      const lamp = new THREE.PointLight(0xffd9a6, 2.2, 10, 1.35);
      lamp.position.set(127.7, Lv + 2.55, -10.4);
      g.add(lamp);
    }
    // the tubes over the room (rooms.json light: fluorescent tubes)
    const fr = bb(front);
    put(inn, [box(along ? 0.12 : 1.4, along ? 1.4 : 0.12, 0.05, fr.x0 + (fr.x1 - fr.x0) * 0.35, (fr.y0 + fr.y1) / 2, Lv + ceil - 0.08), box(along ? 0.12 : 1.4, along ? 1.4 : 0.12, 0.05, fr.x0 + (fr.x1 - fr.x0) * 0.75, (fr.y0 + fr.y1) / 2, Lv + ceil - 0.08)], M.tube, 'tubes');
    // interiors share the street's ambient; the office is dimmed by its own materials
  }

  // ---------- open plots: yards, the landing ----------
  const built = plots.filter((p) => p.building);
  const wallsDone = new Set();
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
            walls.push(longBox(g0 - s0, wallH + SKIRT, 0.22).rotateY(ang).translate(a[0] + ux * mid, Lv + (wallH - SKIRT) / 2, -(a[1] + uy * mid)));
            tops.push(new THREE.BoxGeometry(g0 - s0, 0.07, 0.3).rotateY(ang).translate(a[0] + ux * mid, Lv + wallH + 0.035, -(a[1] + uy * mid)));
          }
          s0 = g1;
        }
      });
      put(g, walls, M.brick.soot, 'yard walls');
      put(g, tops, M.brick.soot, 'yard copings');
      for (const q of doorsOf.get(p.id) || []) doorLeaf(g, q, Lv, { kind: 'planks', col: '#3b3327' }, gateW, wallH - 0.1);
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
          (vault ? fences : bricks).push(tbox(vert ? (vault ? 0.06 : 0.22) : c[0] - s, vert ? c[0] - s : vault ? 0.06 : 0.22, h, vert ? ax : ax + m, vert ? ay + m : ay, Lv));
          if (!vault) copes.push(box(vert ? 0.3 : c[0] - s, vert ? c[0] - s : 0.3, 0.07, vert ? ax : ax + m, vert ? ay + m : ay, Lv + h));
        }
        s = c[1];
      }
    }
    put(g, bricks, M.brick.soot, 'yard walls');
    put(g, copes, M.brick.soot, 'yard copings');
    put(g, fences, M.planks, 'yard fence');
    for (const q of ds) doorLeaf(g, q, Lv, { kind: 'planks', col: '#3b3327' }, gateW, K('yard.wall_m') - 0.1);
    // the yard's own life: a drain and a puddle by the gate, a bin, crates, moss at the wall foot and a downpipe
    if (b.x1 - b.x0 > 4 && b.y1 - b.y0 > 3) {
      const gd = ds.find((q) => q.kind === 'yard_gate') || ds[0];
      const gx = gd ? gd.x : (b.x0 + b.x1) / 2, gy = gd ? gd.y : b.y0;
      const inY = gy < (b.y0 + b.y1) / 2 ? 1 : -1, dx = gx + (hash(p.id, 'drainx') - 0.5) * 1.6;
      const dg = drain(dx, gy + inY * 1.1, Lv + 0.004);
      put(g, dg.grate, M.drain, 'yard drain');
      put(g, dg.frame, M.metal, 'yard drain frame');
      // the bin and the crates stand in the open yard, clear of the outhouse walls (the last round hid them behind it)
      const bn = streetBin(b.x0 + 1.7, b.y0 + 2.6, Lv);
      put(g, bn.paint, M.binPaint, 'yard bin');
      put(g, bn.metal, M.metal, 'yard bin bands');
      const crates = [];
      for (let i = 0; i < 3; i++) crates.push(tbox(0.62, 0.5, 0.42, b.x0 + 2.6, b.y0 + 3.1 + i * 0.56, Lv + (i === 2 ? 0.42 : 0), 0.7));
      put(g, crates, M.planks, 'yard crates');
      // the cab bonnet the yard has been owed since J05: a stripped front end, dark cab green and chrome
      const cab = [], cabDark = [], chrome = [];
      const cxp = b.x0 + 8.4, cyp = b.y0 + 3.6, ry = (hash(p.id, 'cab') - 0.5) * 0.5;
      const cb = (w, h, d, u, z, v = 0) => {
        const gg = new THREE.BoxGeometry(w, h, d);
        gg.translate(u, h / 2, v);
        gg.rotateY(-ry);
        gg.translate(cxp, Lv + z, -cyp);
        return gg;
      };
      cab.push(cb(1.86, 0.52, 0.9, 0, 0.12, 0));                    // bonnet
      cab.push(cb(1.92, 0.16, 1.7, 0, 0.0, 0.3));                   // lower body
      cab.push(cb(1.7, 0.5, 0.16, 0, 0.0, -0.44));                  // front panel
      cabDark.push(cb(1.42, 0.3, 0.06, 0, 0.22, -0.5));             // grille
      chrome.push(cb(1.95, 0.09, 0.1, 0, 0.04, -0.56));             // bumper
      for (const sx of [-0.8, 0.8]) {
        const hl = new THREE.CylinderGeometry(0.15, 0.15, 0.08, 14).rotateX(Math.PI / 2);
        hl.translate(sx, 0.58, -0.52);
        hl.rotateY(-ry);
        hl.translate(cxp, Lv, -cyp);
        cabDark.push(hl);
        cab.push(cb(0.36, 0.48, 0.74, sx, 0.06, -0.28));            // wings
      }
      // the cab's cut screen pillars, snapped off above the scuttle
      for (const sx of [-0.72, 0.72]) cab.push(cb(0.07, 0.34, 0.07, sx, 0.66, 0.62));
      put(g, cab, M.cabPaint, 'cab bonnet');
      put(g, cabDark, paint('#1c1e1f'), 'cab grille and lamps');
      put(g, chrome, M.metal, 'cab bumper');
      const puddles = [];
      for (const [px, py, pr] of [[b.x0 + 2.1, b.y0 + 1.6, 1.15], [b.x1 - 2.8, b.y1 - 1.7, 0.8], [gx - 0.8, gy + inY * 2.4, 0.65]]) {
        puddles.push(new THREE.CircleGeometry(pr, 14).rotateX(-Math.PI / 2).scale(1.4, 1, 0.75).translate(px, Lv + 0.01, -py));
      }
      put(g, puddles, new THREE.MeshBasicMaterial({ color: '#0a0d0e', transparent: true, opacity: 0.25, depthWrite: false }), 'yard puddles');
      const moss = [];
      for (let x = b.x0 + 0.3; x < b.x1 - 0.3; x += 1.3) if (hash(p.id, 'mossx' + x.toFixed(1)) < 0.6) moss.push(box(0.7 + hash(p.id, 'moss' + x.toFixed(1)) * 0.7, 0.16, 0.035, x, b.y0 + 0.09, Lv + 0.005));
      put(g, moss, paint('#39402f'), 'moss at the wall');
      const dp = [], px2 = b.x0 + 0.13, py2 = b.y1 - 0.13;
      dp.push(cyl(0.055, 0.055, wallH - 0.12, px2, py2, Lv, 8));
      for (let z = Lv + 0.5; z < Lv + wallH - 0.3; z += 0.8) dp.push(box(0.09, 0.09, 0.05, px2, py2, z));
      put(g, dp, M.metal, 'yard downpipe');
    }
    for (const room of ROOMS.rooms.filter((q) => q.plot === p.id && Array.isArray(q.outline))) {
      if (room.height_m > 0) {
        const rb = bb(room);
        put(g, [tbox(rb.x1 - rb.x0, rb.y1 - rb.y0, room.height_m, (rb.x0 + rb.x1) / 2, (rb.y0 + rb.y1) / 2, Lv)], M.brick.soot, 'outhouse ' + room.id);
        put(g, [box(rb.x1 - rb.x0 + 0.2, rb.y1 - rb.y0 + 0.2, 0.08, (rb.x0 + rb.x1) / 2, (rb.y0 + rb.y1) / 2, Lv + room.height_m)], paint('#2f3336'), 'outhouse roof');
        if (Array.isArray(room.entry_door_world)) {
          const [ex, ey] = room.entry_door_world, cxr = (rb.x0 + rb.x1) / 2, cyr = (rb.y0 + rb.y1) / 2;
          const out = Math.abs(ex - cxr) / (rb.x1 - rb.x0) > Math.abs(ey - cyr) / (rb.y1 - rb.y0) ? [Math.sign(ex - cxr), 0] : [0, Math.sign(ey - cyr)];
          put(g, [quad(0.7, 1.85, ex + out[0] * 0.02, ey + out[1] * 0.02, Lv + 0.93, out[0], out[1])], texMat('doorplanks#3b3327', () => doorTex('planks', '#3b3327'), { side: THREE.DoubleSide }), 'outhouse door');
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
    put(g, [tbox(b.x1 - b.x0, b.y1 - b.y0, 0.3, cx, cy, -0.3, 2)], M.deck, 'landing deck');
    const iron = [], piles = [];
    for (let x = b.x0 + 1; x <= b.x1 - 1 + 0.01; x += 4) for (let y = b.y0 + 1; y <= b.y1 - 1 + 0.01; y += 4.5) piles.push(cyl(0.22, 0.26, drop + 2, x, y, -drop - 2.3, 8));
    put(g, piles, M.wood, 'piles');
    const rail = (ax, ay, bx2, by2) => {
      const len = Math.hypot(bx2 - ax, by2 - ay), k = Math.max(1, Math.round(len / 2));
      for (let i = 0; i <= k; i++) iron.push(box(0.07, 0.07, 1.1, ax + ((bx2 - ax) * i) / k, ay + ((by2 - ay) * i) / k, 0));
      for (const z of [0.55, 1.05]) iron.push(box(Math.abs(bx2 - ax) + 0.05, Math.abs(by2 - ay) + 0.05, 0.05, (ax + bx2) / 2, (ay + by2) / 2, z));
    };
    const gap = K('landing.gangway_m') / 2;
    rail(b.x0 + 0.1, b.y0 + 0.1, b.x0 + 0.1, b.y1 - 0.1);
    rail(b.x1 - 0.1, b.y0 + 0.1, b.x1 - 0.1, b.y1 - 0.1);
    rail(b.x0 + 0.1, b.y0 + 0.1, cx - gap, b.y0 + 0.1);
    rail(cx + gap, b.y0 + 0.1, b.x1 - 0.1, b.y0 + 0.1);
    put(g, iron, M.iron, 'landing rails');
    // the landing's use: rope coiled at the bollards, fish boxes and crates waiting for the cart, a bin by the gate
    const ropes = [];
    for (const [rx, ry] of [[b.x0 + 3.1, b.y0 + 1.9], [b.x1 - 3.4, b.y0 + 2.6]]) {
      ropes.push(xform(new THREE.TorusGeometry(0.34, 0.075, 6, 14), rx, 0.03, -ry, 0, Math.PI / 2));
      ropes.push(xform(new THREE.TorusGeometry(0.26, 0.065, 6, 14), rx + 0.08, 0.1, -(ry - 0.06), 0, Math.PI / 2));
    }
    put(g, ropes, paint('#8a7a58'), 'rope coils');
    const crates = [];
    for (let i = 0; i < 3; i++) crates.push(tbox(0.72, 0.62, 0.5, b.x1 - 2.6, b.y0 + 4.2 + i * 0.66, 0, 0.6));
    crates.push(tbox(0.62, 0.52, 0.44, b.x1 - 2.6, b.y0 + 4.5, 0.5, 0.6));
    put(g, crates, paint('#6d5a42'), 'crates');
    const fish = [];
    for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++) fish.push(box(0.44, 0.32, 0.2, b.x0 + 2.4 + i * 0.46, b.y0 + 0.95 + j * 0.34, 0.2 * (i + j)));
    put(g, fish, paint('#a8b0ac'), 'fish boxes');
    put(g, [cyl(0.2, 0.18, 0.5, b.x0 + 1.2, b.y0 + 0.6, 0, 10)], paint('#4a554c'), 'bin');
    // wet patches and the shadows under the landing's clutter
    const wet = [];
    for (const [wx, wy, wr] of [[b.x0 + 4.6, b.y0 + 3.4, 1.5], [cx + 1.2, cy - 0.5, 2.1], [b.x1 - 4.0, b.y0 + 6.6, 1.2], [b.x0 + 3.0, b.y1 - 4.2, 1.7], [cx - 2.4, b.y1 - 7.0, 1.1]]) {
      wet.push(new THREE.CircleGeometry(wr, 14).rotateX(-Math.PI / 2).scale(1.35, 1, 0.8).translate(wx, 0.012, -wy));
    }
    put(g, wet, new THREE.MeshBasicMaterial({ color: '#0a0d0e', transparent: true, opacity: 0.18, depthWrite: false }), 'wet patches');
    const under = [];
    for (const [ux, uy, uw, ud] of [[b.x0 + 2.4 + 0.9, b.y0 + 1.0, 2.2, 0.9], [b.x1 - 2.6, b.y0 + 4.5, 1.0, 1.6], [b.x0 + 1.2, b.y0 + 0.6, 0.6, 0.6]]) {
      under.push(new THREE.PlaneGeometry(uw, ud).rotateX(-Math.PI / 2).translate(ux, 0.016, -uy));
    }
    put(g, under, M.contact, 'contact shadows');
    // the gangway down to the boat's berth at the seaward end
    put(g, [shape([[cx - gap, b.y0, 0], [cx + gap, b.y0, 0], [cx + gap, b.y0 - 6, -1.2], [cx - gap, b.y0 - 6, -1.2]], [[0, 0], [1, 0], [1, 3], [0, 3]], [0, 2, 1, 0, 3, 2])], M.planks, 'gangway');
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
      const m = new THREE.Mesh(mergeGeometries(bars, false), M.iron);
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
    put(g, [box(w + 0.3, d + 0.3, 0.1, cx, cy, h)], paint('#2f3a33'), 'shelter roof');
    const posts = [], panels = [], panes = [];
    for (const [x, y] of [[b.x0, b.y0], [b.x1, b.y0], [b.x0, b.y1], [b.x1, b.y1]]) posts.push(box(0.1, 0.1, h, x, y, 0));
    const by = open > 0 ? b.y0 : b.y1;
    panels.push(box(w, 0.05, 0.9, cx, by, 0), box(0.05, d, 0.9, b.x0, cy, 0), box(0.05, d, 0.9, b.x1, cy, 0), box(w - 0.4, 0.4, 0.06, cx, by + open * 0.3, 0.45));
    panes.push(box(w, 0.02, h - 1.0, cx, by, 0.95), box(0.02, d, h - 1.0, b.x0, cy, 0.95), box(0.02, d, h - 1.0, b.x1, cy, 0.95));
    put(g, posts, M.iron, 'shelter posts');
    put(g, panels, paint('#2f3a33'), 'shelter panels');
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
        const a = i * ys.length + j, c = a + ys.length;
        idx.push(a, a + 1, c, a + 1, c + 1, c);
      }
    put(G, [shape(pos, uv, idx)], M.setts, 'the land');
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
    const z = surface(c.x, c.y), lp = lampPost(c.x, c.y, z, c.height_m, c.id);
    put(root, lp.paint, M.lampPaint, 'lamp column ' + c.id);
    put(root, lp.metal, M.metal, 'lamp metal ' + c.id);
    put(root, lp.glass, M.lampGlass, 'lamp lantern ' + c.id);
    // a sodium pool on the wet pavement and a faint cone of haze under the lantern, so each lamp reads as a light
    // with a place, not a red bulb: the critique's first fault, "give the scene a hierarchy of light"
    const pool = new THREE.CircleGeometry(3.3, 24).rotateX(-Math.PI / 2).scale(1, 1, 1.35).translate(c.x, z + 0.02, -c.y);
    put(root, [pool], M.spill, 'lamp pool ' + c.id);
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
    const z = surface(q.x, q.y), pb = phoneBox(q.x, q.y, z, q.id);
    put(root, pb.paint, M.phonePaint, 'phone box ' + q.id);
    put(root, pb.glass, M.phoneGlass, 'phone glazing ' + q.id);
    put(root, pb.metal, M.metal, 'phone fittings ' + q.id);
  }
  for (const q of MAP.street_furniture) {
    if (!inZone(q.x, q.y)) continue;
    const z = surface(q.x, q.y);
    if (q.kind === 'pillar_box') {
      const p = pillarBox(q.x, q.y, z);
      put(root, p.paint, M.phonePaint, 'pillar box ' + q.id);
      put(root, p.metal, M.metal, 'pillar box slot ' + q.id);
    } else if (q.kind === 'dustbin') {
      const b = streetBin(q.x, q.y, z);
      put(root, b.paint, M.binPaint, 'bin ' + q.id);
      put(root, b.metal, M.metal, 'bin bands ' + q.id);
    } else if (q.kind === 'bus_stop') {
      add('#8f8d84', cyl(0.04, 0.04, 2.6, q.x, q.y, z, 8));
      add('#d9d2b8', box(0.04, 0.4, 0.4, q.x, q.y, z + 2.2));
    } else if (q.kind === 'bench') {
      add('#3f3526', box(1.6, 0.4, 0.06, q.x, q.y, z + 0.42));
      add('#3f3526', box(1.6, 0.06, 0.4, q.x, q.y + 0.2, z + 0.5));
      for (const s of [-0.7, 0.7]) add('#1b1d1e', box(0.06, 0.4, 0.42, q.x + s, q.y, z));
    }
  }
  // kerb stones and gullies along Quay Street: granite setts with a top, and iron drains at the low edge
  {
    const qs = road('quay_street');
    if (qs) {
      for (const side of [-1, 1]) {
        const xk = qsX + side * (qs.carriageway_m / 2 + 0.15);
        const zp = surface(xk, 20) - 0.08;
        put(root, kerbRun(xk, 5.2, xk, 52.0, zp, 0.48), M.kerb, 'kerb stones ' + side);
        for (let y = 9.5; y < 48; y += 11.5) {
          const xd = qsX + side * (qs.carriageway_m / 2 - 0.45), zd = surface(xd, y) + 0.002;
          const d = drain(xd, y, zd);
          put(root, d.grate, M.drain, 'drain ' + side + ' ' + y.toFixed(0));
          put(root, d.frame, M.metal, 'drain frame ' + side + ' ' + y.toFixed(0));
        }
      }
    }
  }
  for (const [col, list] of things) put(root, list, paint(col), 'street things ' + col);
  for (const q of MAP.name_plates) {
    if (!inZone(q.x, q.y)) continue;
    const t = toward(q.x, q.y, q.road);
    put(root, [quad(1.1, 0.24, q.x + t[0] * 0.03, q.y + t[1] * 0.03, surface(q.x, q.y) + 2.5, t[0], t[1])], L({ map: textTex([q.text], { bg: '#e9e6da', fg: '#17191a', w: 256, h: 56, font: 'serif' }) }), 'plate ' + q.id);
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
    target.dispose();
  }
  return root;
}
