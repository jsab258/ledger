// Builds: 4.1.1 4.1.5 4.2.1 4.3.1 5.3.1 D19 INV-22 INV-23 INV-24 (A4a, Quay Street from the map).
// The town drawn from data/map.json on its plots and road plan, in the map's own frame as the harness reads it:
// world x = map x (east), world y = map z (up), world z = minus map y (north is world -z). That is a quarter turn of
// the map, never its mirror image: every helper below takes map places and turns them, so lettering reads true and
// left stays left (the verifier's ruling of 9 Dec on B-070). Doors come only from harness/whitelist.json
// (each drawn once, marked userData.ledgerDoor with its whitelist id); rooms and their furniture from data/rooms.json;
// the kit's measures from data/tune.json (group kit, each row with its src). Colours and small trims are looks and
// stay here (presentation). Nothing here is simulation: it reads no clock and no chance.
import { THREE, U, lit, brickTex, slateTex, groundTex, plainTex, signTex, textTex, canvas, tex, wallBox, xform, mergeGeometries, glowTex } from './core.js';
// The plan and the rooms come as their texts and are read here, on the drawing's own side (the data spine offers
// presentation nothing of its own): the same two texts the spine bundles, so the page carries each once, and each
// is parsed when the town is built.
import MAP_TEXT from '../../data/map.json' with { type: 'text' };
import ROOMS_TEXT from '../../data/rooms.json' with { type: 'text' };
import { num } from '../game/data.js';
import { buildCar } from './cars.js';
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
const darker = (hex, f) => {
  const c = new THREE.Color(hex);
  c.multiplyScalar(f);
  return '#' + c.getHexString();
};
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
// A piece's vertices carry a foot band: darker and a little warmer for the first 0.9 m above its own ground, so
// walls, sills and posts meet the pavement in shadow rather than floating. White elsewhere; the material reads it
// through vertexColors.
function footShade(g, y0) {
  const p = g.attributes.position, n = p.count, col = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    const h = y0 == null ? 9 : p.getY(i) - y0;
    const f = 0.52 + 0.48 * clamp(h / 0.9, 0, 1);
    // rising damp: the lowest quarter metre is cooler and greener, where the brick or stone stays wet
    const damp = y0 == null ? 0 : 1 - clamp(h / 0.4, 0, 1);
    col[i * 3] = f * (1 - 0.10 * damp);
    col[i * 3 + 1] = f * (0.965 - 0.02 * damp);
    col[i * 3 + 2] = f * (0.915 + 0.03 * damp);
  }
  g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  return g;
}
function put(parent, geos, material, name, foot) {
  const list = geos.filter(Boolean).map((g) => footShade(g, foot));
  if (!list.length) return null;
  const g = list.length === 1 ? list[0] : mergeGeometries(list, false);
  const m = new THREE.Mesh(g, material);
  m.name = name || '';
  parent.add(m);
  return m;
}

// ---------- drawn textures ----------
function sashTex(variant) {
  const lit = variant === 'lit', curt = variant === 'curtain';
  const c = canvas(256, 416), x = c.getContext('2d');
  x.fillStyle = '#ddd7c7'; // white frames (4.1.1, R6), with the shadow of a deep reveal inside
  x.fillRect(0, 0, 256, 416);
  // two sashes, each six panes (two columns by three rows) behind slim glazing bars
  for (let s = 0; s < 2; s++)
    for (let k = 0; k < 2; k++)
      for (let j = 0; j < 3; j++) {
        const px = 18 + k * 112, py = 18 + s * 196 + j * 58, pw = 100, ph = 48;
        const g = x.createLinearGradient(0, py, 0, py + ph);
        if (lit) {
          g.addColorStop(0, '#e8c078');
          g.addColorStop(0.4, '#a06a2a');
          g.addColorStop(1, '#4a2e12');
        } else {
          g.addColorStop(0, '#78888f');
          g.addColorStop(0.35, '#2a363e');
          g.addColorStop(1, '#141b20');
        }
        x.fillStyle = g;
        x.fillRect(px, py, pw, ph);
        // a pale sky reflection across the top pane of each sash and a little grime in the corners
        if (j === 0 && !lit && !curt) {
          x.fillStyle = 'rgba(200,214,220,0.22)';
          x.fillRect(px, py, pw, ph * 0.5);
        }
        if (curt) {
          // a close-drawn curtain behind the glass: pale folds, so each window differs from its neighbours
          x.fillStyle = 'rgba(190,180,158,0.82)';
          x.fillRect(px + 2, py + 2, pw - 4, ph - 4);
          x.fillStyle = 'rgba(118,106,88,0.35)';
          for (let q = 0; q < 4; q++) x.fillRect(px + 8 + q * 22, py + 2, 4, ph - 4);
          x.fillStyle = 'rgba(28,30,28,0.3)';
          x.fillRect(px + 2, py + ph - 5, pw - 4, 4);
        } else if (lit) {
          // a lampshade and the pale back of a room behind the lit glass
          x.fillStyle = 'rgba(64,40,16,0.45)';
          x.beginPath();
          x.arc(px + pw / 2, py + ph * 0.55, 12, 0, 7);
          x.fill();
          x.fillRect(px + pw / 2 - 3, py + ph * 0.62, 6, ph * 0.32);
          x.fillStyle = 'rgba(255,232,170,0.35)';
          x.fillRect(px + 4, py + 2, pw - 8, 8);
        }
        x.fillStyle = 'rgba(12,14,14,0.28)';
        x.fillRect(px, py + ph - 3, pw, 3);
      }
  // sash frame and glazing bars, with a bright outer edge and a dark inner line
  x.strokeStyle = 'rgba(70,62,52,0.45)';
  x.lineWidth = 3;
  for (const [px, py, w, h] of [[10, 10, 236, 192], [10, 202, 236, 204]]) {
    x.strokeRect(px, py, w, h);
    for (let i = 1; i < 2; i++) {
      x.beginPath();
      x.moveTo(px + (w * i) / 2, py);
      x.lineTo(px + (w * i) / 2, py + h);
      x.stroke();
    }
    for (let i = 1; i < 3; i++) {
      x.beginPath();
      x.moveTo(px, py + (h * i) / 3);
      x.lineTo(px + w, py + (h * i) / 3);
      x.stroke();
    }
  }
  x.strokeStyle = 'rgba(30,26,22,0.6)';
  x.lineWidth = 4;
  x.strokeRect(2, 2, 252, 412);
  x.strokeStyle = 'rgba(255,250,236,0.35)';
  x.lineWidth = 1;
  x.strokeRect(4, 4, 248, 408);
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
  // a rank painted on the road in 1990: worn buff letters and a thin worn line, no modern bay box or dashes
  const H = 128, c = canvas(512, H), x = c.getContext('2d'), y0 = Math.round(from * H) + 6, h = H - 6 - y0;
  x.strokeStyle = 'rgba(196,184,136,0.32)';
  x.lineWidth = 4;
  x.strokeRect(8, y0 + 2, 496, h - 4);
  x.fillStyle = 'rgba(205,194,150,0.55)';
  x.font = `400 ${Math.round(h * 0.7)}px "Alfa Slab One", Georgia, serif`;
  x.textAlign = 'center';
  x.textBaseline = 'middle';
  x.fillText(word.replace(/S$/, ''), 256, y0 + h / 2 + 2);
  // tyre wear and chipped paint, so the marking is part of the road and not a sticker
  x.globalCompositeOperation = 'destination-out';
  for (let i = 0; i < 260; i++) {
    x.fillStyle = `rgba(0,0,0,${0.25 + hash('rank', '' + i) * 0.6})`;
    x.fillRect(hash('rk', 'x' + i) * 512, y0 + hash('rk', 'y' + i) * h, 2 + hash('rk', 'w' + i) * 14, 1 + hash('rk', 'h' + i) * 3);
  }
  x.globalCompositeOperation = 'source-over';
  return tex(c, false);
}

function ghostTex(text, sub) {
  // a painted wall advertisement, faded by decades of weather: cream paint on nothing, so the brick shows through
  const w = 512, h = 192, c = canvas(w, h), x = c.getContext('2d');
  x.textAlign = 'center';
  x.textBaseline = 'middle';
  x.fillStyle = 'rgba(226,216,190,0.50)';
  x.font = '700 54px "Alfa Slab One", Georgia, serif';
  x.fillText(text, w / 2, 76);
  x.font = '600 30px Oswald, sans-serif';
  x.fillStyle = 'rgba(226,216,190,0.40)';
  x.fillText(sub, w / 2, 132);
  // paint loss: chips and long weather streaks, so it reads as part of the wall; kept light enough that the
  // words still read as words, faded rather than dissolved
  x.globalCompositeOperation = 'destination-out';
  for (let i = 0; i < 260; i++) {
    x.fillStyle = `rgba(0,0,0,${0.08 + hash('gh', '' + i) * 0.34})`;
    x.fillRect(hash('gx', '' + i) * w, hash('gy', '' + i) * h, 1 + hash('gw', '' + i) * 7, 1 + hash('ghh', '' + i) * 3);
  }
  for (let i = 0; i < 8; i++) {
    x.fillStyle = 'rgba(0,0,0,0.24)';
    x.fillRect(hash('gv', '' + i) * w, 0, 2 + hash('gvw', '' + i) * 8, h);
  }
  x.globalCompositeOperation = 'source-over';
  return tex(c, false);
}

function lineTex() {
  // the double yellows after years of tyres: buff paint, grit in it and bare tarmac where it has worn through
  const S = 128, c = canvas(S, S), x = c.getContext('2d');
  x.fillStyle = '#b3973f';
  x.fillRect(0, 0, S, S);
  for (let i = 0; i < 900; i++) {
    x.fillStyle = `rgba(40,36,28,${0.05 + hash('ln', '' + i) * 0.3})`;
    x.fillRect(hash('lx', '' + i) * S, hash('ly', '' + i) * S, 1 + hash('lw', '' + i) * 3, 1 + hash('lh', '' + i) * 2);
  }
  x.globalCompositeOperation = 'destination-out';
  for (let i = 0; i < 260; i++) {
    x.fillStyle = `rgba(0,0,0,${0.4 + hash('lo', '' + i) * 0.6})`;
    x.fillRect(hash('lax', '' + i) * S, hash('lay', '' + i) * S, 1 + hash('law', '' + i) * 7, 1 + hash('lah', '' + i) * 4);
  }
  x.globalCompositeOperation = 'source-over';
  return tex(c);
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
    // a 1990 desk radio: dark wood case, a cloth speaker panel, a lit tuning scale and two knobs
    x.fillStyle = '#241f1a';
    x.fillRect(0, 0, 256, 128);
    x.fillStyle = '#3a3028';
    x.fillRect(0, 0, 256, 10);
    x.fillRect(0, 118, 256, 10);
    x.fillStyle = '#4a3c2e';
    x.fillRect(6, 14, 120, 100);
    x.fillStyle = '#2a2119';
    x.fillRect(10, 18, 112, 92);
    // speaker cloth: fine woven grid behind a brass surround
    x.fillStyle = '#5a4a36';
    x.fillRect(14, 22, 104, 84);
    x.fillStyle = 'rgba(28,22,16,0.55)';
    for (let i = 0; i < 22; i++) x.fillRect(14, 24 + i * 4, 104, 1.5);
    for (let i = 0; i < 26; i++) x.fillRect(16 + i * 4, 22, 1.5, 84);
    x.strokeStyle = '#b8943a';
    x.lineWidth = 2;
    x.strokeRect(13, 21, 106, 86);
    // tuning scale, warm lamp behind it, with a red needle and a few period marks
    x.fillStyle = '#d9c88a';
    x.fillRect(136, 22, 104, 26);
    x.fillStyle = '#7a5a1a';
    for (let i = 0; i < 11; i++) x.fillRect(140 + i * 9.2, 24, 1.5, i % 5 === 0 ? 12 : 6);
    x.fillStyle = '#8a1a12';
    x.fillRect(184, 21, 2.5, 28);
    x.fillStyle = '#c9c4ac';
    x.font = '9px "Marcellus SC", serif';
    x.fillText('LIGHT', 140, 46);
    x.fillText('HOME', 204, 46);
    // two knobs and a switch
    for (const dx of [152, 190]) {
      x.fillStyle = '#1a1714';
      x.beginPath();
      x.arc(dx, 74, 13, 0, 7);
      x.fill();
      x.fillStyle = '#8a7a58';
      x.beginPath();
      x.arc(dx, 74, 8, 0, 7);
      x.fill();
      x.fillStyle = '#1a1714';
      x.fillRect(dx - 1, 66, 2, 8);
    }
    x.fillStyle = '#b8943a';
    x.fillRect(224, 56, 12, 6);
    x.fillRect(224, 82, 12, 6);
    x.fillStyle = '#d9d0b4';
    x.font = '600 12px Fraunces, serif';
    x.fillText('Regent', 142, 110);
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
  // wet ground: a standard material carrying the texture's normal map, given core.js's reflection and puddle pass
  const ground = (t, puddle = 0.6) => {
    // a lambert ground: the wet sheen comes from the scene's own planar reflection pass, not from a sun glint,
    // so the low sun cannot burn a white hole in the far road
    const o = typeof t === 'string' || t.isTexture ? { map: t } : { map: t.map, normalMap: t.normalMap || null };
    return lit(new THREE.MeshLambertMaterial(Object.assign({ side: THREE.DoubleSide }, o)), { ground: true, puddle, macro: 0.14 });
  };
  const paints = new Map();
  const paint = (c) => paints.get(c) || (paints.set(c, L({ color: c })), paints.get(c));
  const texed = new Map();
  const texMat = (key, make, o = {}) => texed.get(key) || (texed.set(key, L(Object.assign({ map: make() }, o))), texed.get(key));
  const brickMat = (kind) => {
    const t = brickTex(kind);
    return lit(new THREE.MeshLambertMaterial({ map: t, normalMap: t.normal || null, vertexColors: true }), { macro: 0.24 });
  };
  const stoneT = brickTex('stone');
  // the harbour's own surface: dark grey-green water with wind chop, a restrained sky sheen and sparse
  // whitecaps, so the low sun along the street cannot flatten the sea into one pale sheet. Fog is the
  // scene's own, so the water fades into the same air as everything else.
  const waterMat = new THREE.ShaderMaterial({
    fog: true,
    uniforms: THREE.UniformsUtils.merge([
      THREE.UniformsLib.fog,
      { uTime: { value: 0 }, tNoise: { value: null }, cSky: { value: new THREE.Color('#8b9294') }, uRain: { value: 0.3 } },
    ]),
    vertexShader:
      '#include <fog_pars_vertex>\nuniform vec3 uOld; varying vec3 vWp; void main(){ vec4 wp = modelMatrix * vec4(position, 1.0); vWp = wp.xyz - uOld; vec4 mvPosition = viewMatrix * wp; gl_Position = projectionMatrix * mvPosition;\n#include <fog_vertex>\n}',
    fragmentShader: `#include <fog_pars_fragment>
      uniform sampler2D tNoise; uniform vec3 cSky; uniform float uRain; uniform float uTime; uniform vec3 uOld;
      varying vec3 vWp;
      void main(){
        vec2 p = vWp.xz;
        float n1 = texture2D(tNoise, p * 0.016 + vec2(uTime * 0.004, uTime * 0.002)).r;
        float n2 = texture2D(tNoise, p * 0.061 - vec2(uTime * 0.007, uTime * 0.004)).g;
        float n3 = texture2D(tNoise, p * 0.22 + vec2(uTime * 0.011, -uTime * 0.006)).b;
        float chop = (n2 - 0.5) * 0.55 + (n3 - 0.5) * 0.25;
        vec3 V = normalize(cameraPosition - uOld - vWp);
        float fres = pow(1.0 - max(V.y, 0.0), 3.0);
        // a dark body; only the horizon catches the sky, and the chop breaks that reflection apart
        vec3 c = vec3(0.014, 0.024, 0.026);
        vec3 sky = cSky * (0.24 + 0.30 * chop);
        c = mix(c, sky, clamp(fres * 0.40 + chop * 0.08, 0.0, 0.36));
        c *= 0.90 + 0.20 * n1;
        // sparse whitecaps on the crests, stretched along the wind, never a broad glitter path
        float capN = texture2D(tNoise, p * vec2(0.013, 0.055) + vec2(uTime * 0.001, 0.0)).g * 0.7
                   + texture2D(tNoise, p * vec2(0.031, 0.105)).r * 0.3;
        float cap = smoothstep(0.74, 0.87, capN + chop * 0.15);
        c += vec3(0.10, 0.115, 0.115) * cap * (0.25 + 0.75 * fres) * (0.40 + 0.60 * uRain);
        // distance: the far water softens into the same air as the sky, so the horizon reads as a line
        float d = length(vWp - cameraPosition + uOld);
        c = mix(c, fogColor * 0.92, smoothstep(90.0, 900.0, d) * 0.55);
        c = min(c, vec3(0.55));
        gl_FragColor = vec4(c, 1.0);
        #include <fog_fragment>
      }`,
  });
  waterMat.uniforms.uTime = U.uTime;
  waterMat.uniforms.tNoise = U.tNoise;
  waterMat.uniforms.cSky = U.uHarbour;
  waterMat.uniforms.uRain = U.uRain;
  waterMat.uniforms.uOld = U.uOld;
  const M = {
    brick: { soot: brickMat('soot'), red: brickMat('red'), yellow: brickMat('yellow') },
    stone: lit(new THREE.MeshLambertMaterial({ map: stoneT, normalMap: stoneT.normal || null, vertexColors: true }), { macro: 0.18 }),
    kerb: lit(new THREE.MeshLambertMaterial({ map: stoneT, normalMap: stoneT.normal || null, color: '#8f8a80', vertexColors: true }), { macro: 0.12 }),
    grime: new THREE.MeshBasicMaterial({ color: '#15171a', transparent: true, opacity: 0.4, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }),
    slate: lit(new THREE.MeshLambertMaterial({ map: slateTex(), side: THREE.DoubleSide, vertexColors: true }), { macro: 0.16 }),
    asphalt: ground(groundTex('asphalt'), 1.0, 0.8),
    flags: ground(groundTex('flags'), 0.5, 0.9),
    setts: ground(groundTex('setts'), 0.75, 0.8),
    planks: ground({ map: plainTex('planks') }, 0.7, 0.78),
    deck: ground({ map: plainTex('planks') }, 0.7),
    boards: L({ map: plainTex('boards') }),
    lino: ground(plainTex('lino')),
    concrete: ground(plainTex('concrete')),
    plaster: L({ color: '#cbbf9f', side: THREE.DoubleSide }),
    plasterDim: L({ color: '#6b6250', side: THREE.DoubleSide }),
    linoDim: L({ map: plainTex('lino'), side: THREE.DoubleSide, color: '#5b5749' }),
    sash: L({ map: sashTex() }),
    sashLit: L({ map: sashTex('lit') }),
    sashCurtain: L({ map: sashTex('curtain') }),
    glass: new THREE.MeshStandardMaterial({ color: '#a9bcc0', transparent: true, opacity: 0.2, roughness: 0.05, metalness: 0.6, depthWrite: false, side: THREE.DoubleSide }),
    // plate glass seen from the street: a faint tint over the room behind it, so the shop reads warm and dim, not a pale box
    streetGlass: new THREE.MeshLambertMaterial({ color: '#9a917e', transparent: true, opacity: 0.18, depthWrite: false, side: THREE.DoubleSide }),
    glassInner: new THREE.MeshLambertMaterial({ color: '#a9bcc0', transparent: true, opacity: 0.1, depthWrite: false, side: THREE.BackSide }),
    // the soft dark under a piece of furniture
    contact: new THREE.MeshBasicMaterial({ map: contactTex(), transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }),
    // the warm pool a lit shop throws across the wet pavement, low enough not to read as a light box of its own
    spill: new THREE.MeshBasicMaterial({ map: glowTex(), color: new THREE.Color(0.82, 0.48, 0.19), transparent: true, opacity: 0.18, blending: THREE.AdditiveBlending, depthWrite: false }),
    // the harbour's surface (see waterMat above)
    water: waterMat,
    iron: paint('#1b1d1e'),
    trim: lit(new THREE.MeshLambertMaterial({ color: '#b7ae9a', vertexColors: true }), { macro: 0.2 }),
    wood: paint('#5a4630'),
    line: lit(new THREE.MeshLambertMaterial({ map: lineTex(), transparent: true, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }), { macro: 0.35 }),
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
  const lay = { asphalt: [], flags: [], setts: [], kerb: [], grime: [], line: [] };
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
      if (kerb) {
        // a granite kerb, a hand's width of stone at the pavement's edge with its own face, instead of a painted
        // strip of flags; its lip stands a few millimetres proud of the flags
        lay.kerb.push(...strip(sts, sgn > 0 ? half : -half - 0.34, sgn > 0 ? half + 0.34 : -half, kerb + up + 0.006, 1.2, cut));
        lay.kerb.push(curtain(sts, sgn * half, up, kerb + up, cut));
        // the gutter line: a band of trodden dirt and moss-wet grime along the kerb, darker than the asphalt
        lay.grime.push(...strip(sts, sgn > 0 ? half - 0.22 : -half, sgn > 0 ? half : -half + 0.22, up + 0.008, 2, cut));
        // a worn double yellow line inside the kerb, the period's parking rule, broken by the crossing cuts
        lay.line.push(...strip(sts, sgn > 0 ? half - 0.56 : -half + 0.46, sgn > 0 ? half - 0.46 : -half + 0.56, up + 0.004, 2, cut));
        lay.line.push(...strip(sts, sgn > 0 ? half - 0.82 : -half + 0.72, sgn > 0 ? half - 0.72 : -half + 0.82, up + 0.004, 2, cut));
      }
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
  // what the eye finds out on the water: a moored trawler, the breakwater and a far crane, each smaller and
  // paler than the last through the scene's own fog, so the sea has depth and a scale to read
  const silh = (hex) => new THREE.MeshBasicMaterial({ color: hex, fog: true });
  const silNear = silh('#1f2c32'), silMid = silh('#28363c'), silFar = silh('#36464b');
  put(G, [box(19, 5.2, 2.6, 260, -46, -drop)], silNear, 'trawler hull');
  put(G, [box(5.8, 3.8, 3.0, 265, -46, -drop + 2.6)], silNear, 'trawler wheelhouse');
  put(G, [cyl(0.15, 0.15, 10, 253, -46, -drop + 2.6, 6)], silNear, 'trawler mast');
  put(G, [box(700, 9, 3.0, 560, -92, -drop - 0.4)], silMid, 'breakwater');
  put(G, [box(11, 11, 4.6, 900, -92, -drop - 0.4)], silMid, 'breakwater head');
  put(G, [box(2.8, 2.8, 32, 470, -140, -drop)], silFar, 'far crane tower');
  put(G, [box(34, 1.8, 1.8, 485, -140, -drop + 30)], silFar, 'far crane jib');
  // the wall's own shadow and the wet dark at its foot, lying on the water: without it the harbour starts at a
  // bright hard seam where the reflection changes from stone to sky
  for (const e of MAP.quay_edges) {
    const [[ax, ay], [bx, by]] = e.pts;
    if (ay !== by || Math.max(ax, bx) < ZONE.x0 || Math.min(ax, bx) > ZONE.x1 + 120) continue;
    const x0 = Math.max(Math.min(ax, bx), ZONE.x0 - 600), x1 = Math.min(Math.max(ax, bx), ZONE.x1 + 900);
    put(G, [flat(x0, ay - 3.1, x1, ay, -1.53, 4)], new THREE.MeshBasicMaterial({ color: '#0c1113', transparent: true, opacity: 0.42, depthWrite: false }), 'water at the wall');
  }

  // ---------- doors: only the whitelist's, each once ----------
  const mapDoor = new Map(MAP.doors.map((d) => [d.id, d]));
  const doorsOf = new Map();
  for (const d of WL.doors) {
    if (!doorsOf.has(d.building)) doorsOf.set(d.building, []);
    doorsOf.get(d.building).push(Object.assign({}, mapDoor.get(d.id) || {}, d));
  }
  const bearing = (deg) => [Math.round(Math.sin((deg * Math.PI) / 180)), Math.round(Math.cos((deg * Math.PI) / 180))];
  function doorLeaf(parent, d, z, look, wide, high) {
    const n = bearing(d.facing || 0);
    const key = look.kind + look.col;
    const m = new THREE.Mesh(new THREE.PlaneGeometry(wide, high), texMat('door' + key, () => doorTex(look.kind, look.col), { transparent: look.kind === 'glazed', side: THREE.DoubleSide }));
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
    const brick = M.brick[/grey brick/.test(p.note || '') ? 'soot' : pickBy(['red', 'soot', 'yellow', 'red'], (p.street || '') + n.join(), 'brick')];
    const brickGable = lit(new THREE.MeshLambertMaterial({ map: brick.map, normalMap: brick.normalMap || null, side: THREE.DoubleSide, vertexColors: true }), { macro: 0.24 });
    const inside = interiors.has(p.id);
    const stone = [], sashes = [], sashesLit = [], sashesCurtain = [], trims = [], pots = [], recess = [];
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
      shell.push(wallPiece(pier, wallT, gh, -hw + pier / 2, hd - wallT / 2, 0), wallPiece(pier, wallT, gh, hw - pier / 2, hd - wallT / 2, 0), wallPiece(w, wallT, gh - head, 0, hd - wallT / 2, head));
    }
    put(g, shell, brick, 'carcass', Lv);
    // the roof: slate, ridge along the street, a stack on the party wall
    const rise = hd * Math.tan((K('roof.pitch_deg') * Math.PI) / 180), o = 0.25, top = Lv + H;
    const P3 = (u, v, z) => [...at(u, v), z];
    const rp = [P3(-hw, hd + o, top), P3(hw, hd + o, top), P3(hw, 0, top + rise), P3(-hw, 0, top + rise), P3(-hw, -hd - o, top), P3(hw, -hd - o, top)];
    const sl = Math.hypot(hd + o, rise) / 2;
    put(g, [shape(rp, [[0, 0], [w / 2, 0], [w / 2, sl], [0, sl], [0, 0], [w / 2, 0]], [0, 2, 1, 0, 3, 2, 4, 2, 3, 4, 5, 2])], M.slate, 'roof', Lv);
    put(g, [shape([rp[0], rp[3], rp[4], rp[1], rp[5], rp[2]], [[0, 0], [1.6, 1], [3.2, 0], [0, 0], [3.2, 0], [1.6, 1]], [0, 2, 1, 3, 5, 4])], brickGable, 'gables', Lv);
    // the ridge is a run of ridge tiles, and each eaves has a painted fascia and soffit under its gutter
    put(g, [
      bx(w + 0.1, 0.22, 0.11, 0, 0, H + rise - 0.04),
      bx(0.3, 0.26, 0.14, -hw, 0, H + rise - 0.02),
      bx(0.3, 0.26, 0.14, hw, 0, H + rise - 0.02),
    ], paint('#2d3035'), 'ridge', Lv);
    put(g, [
      bx(w + 0.04, 0.12, 0.2, 0, hd + o + 0.02, H - 0.21),
      bx(w + 0.04, 0.12, 0.2, 0, -(hd + o + 0.02), H - 0.21),
      bx(w, 0.22, 0.045, 0, hd + o - 0.1, H - 0.24),
      bx(w, 0.22, 0.045, 0, -(hd + o - 0.1), H - 0.24),
    ], M.trim, 'eaves fascia', Lv);
    if (kind !== 'plain' || st > 1) {
      const cu = hw - 0.4;
      put(g, [(() => {
        const [x, y] = at(cu, 0);
        return tbox(along ? 0.98 : 0.58, along ? 0.58 : 0.98, 1.62, x, y, top + rise - 0.52);
      })()], brick, 'stack', top + rise);
      // a corbelled course at the foot of the stack and a cement flaunching under the pots, so the stack
      // grows out of the roof and the pots sit in mortar instead of on a bare box
      {
        const [x, y] = at(cu, 0);
        put(g, [tbox(along ? 1.1 : 0.7, along ? 0.7 : 1.1, 0.1, x, y, top + rise - 0.58)], brick, 'stack corbel', top + rise);
        put(g, [tbox(along ? 1.04 : 0.66, along ? 0.66 : 1.04, 0.07, x, y, top + rise - 0.46)], paint('#3a332c'), 'stack corbel shadow');
      }
      put(g, [
        bx(1.0, 0.64, 0.07, cu, 0, H + rise + 1.06),
      ], paint('#4a443c'), 'stack cap', top + rise);
      pots.push(cyl(0.3, 0.24, 0.11, at(cu, 0)[0], at(cu, 0)[1], top + rise + 1.12, 10));
      for (const k of [-0.27, 0.27, 0]) {
        const [x, y] = at(cu, k);
        const ph = 0.34 + hash(p.id, 'pot' + k) * 0.24, pr = 0.085 + hash(p.id, 'potr' + k) * 0.03;
        pots.push(cyl(pr, pr * 1.22, ph, x, y, top + rise + 1.23, 10));
      }
      if (hash(p.id, 'aerial') < 0.4) {
        const [x, y] = at(cu, 0.15), a = [];
        a.push(box(0.026, 0.026, 2.7, x, y, top + rise + 1.2));
        for (let i = 0; i < 3; i++) a.push(box(0.72, 0.02, 0.02, x, y, top + rise + 2.1 + i * 0.22));
        put(g, a, M.iron, 'aerial', Lv);
      }
    }
    // the front (5.3.1: shopfront kit, sash window; 4.1.1)
    // A sash set in a stone surround that stands 12 cm proud of the wall: jamb, head, keystone and a projecting
    // sill, so the glass sits in a shadowed reveal instead of on a flat face.
    const win = (u, z, face) => {
      const ww = sash[0], hh = sash[1], f = face;
      // a dark reveal behind the sash, so the frame sits in a shadowed opening and not on the wall's face
      recess.push(bx(ww + 0.2, 0.02, hh + 0.2, u, f * (hd + 0.005), z - 0.04));
      // one window in six is lit and one in four curtained, chosen by place and not per seed, so a terrace is not
      // a row of identical panes; a lit room is the one warm thing in a grey street
      const r = hash('sash', p.id + ':' + f + ':' + u.toFixed(2));
      if (r < 0.155) sashesLit.push(fq(ww, hh, u, z + hh / 2, 0.02, f));
      else if (r < 0.4) sashesCurtain.push(fq(ww, hh, u, z + hh / 2, 0.02, f));
      else sashes.push(fq(ww, hh, u, z + hh / 2, 0.02, f));
      stone.push(
        bx(0.17, 0.19, hh + 0.26, u - (ww / 2 + 0.085), f * (hd + 0.095), z - 0.03),
        bx(0.17, 0.19, hh + 0.26, u + (ww / 2 + 0.085), f * (hd + 0.095), z - 0.03),
        bx(ww + 0.45, 0.19, 0.17, u, f * (hd + 0.095), z + hh + 0.055),
        bx(0.22, 0.23, 0.25, u, f * (hd + 0.105), z + hh + 0.04),
        bx(ww + 0.46, 0.3, 0.1, u, f * (hd + 0.15), z - 0.115),
        bx(ww + 0.56, 0.34, 0.035, u, f * (hd + 0.17), z - 0.152),
      );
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
    if (kind === 'shop') {
      const [fb, ff] = p.use === 'empty_shop' ? ['#6f6a5e', '#3a352c'] : pickBy(FASCIAS, p.id, 'fascia');
      const name = p.use === 'empty_shop' ? '' : p.name.replace(/^the /, '').toUpperCase();
      const sub = p.use === 'empty_shop' ? '' : p.use.replace(/_/g, ' ').toUpperCase();
      const bare = (t) => t.replace(/[^A-Z]/g, '');
      const fr = paint(fb);
      // The fascia is a boarded box that stands proud, the sign painted on its face, under a moulded cornice
      // with dentils; the pilasters have bases and caps, and the stall riser is panelled rather than a flat
      // sheet. All of it is what gives the shopfront depth in raking light.
      const frame = [
        bx(w + 0.02, 0.22, 0.76, 0, hd + 0.12, head + 0.02),
        bx(pier, 0.15, head + 0.72, -hw + pier / 2, hd + 0.075, 0),
        bx(pier, 0.15, head + 0.72, hw - pier / 2, hd + 0.075, 0),
        bx(pier + 0.08, 0.2, 0.2, -hw + pier / 2, hd + 0.1, 0),
        bx(pier + 0.08, 0.2, 0.2, hw - pier / 2, hd + 0.1, 0),
        bx(pier + 0.1, 0.22, 0.1, -hw + pier / 2, hd + 0.11, head + 0.56),
        bx(pier + 0.1, 0.22, 0.1, hw - pier / 2, hd + 0.11, head + 0.56),
        bx(w + 0.16, 0.3, 0.13, 0, hd + 0.14, head + 0.78),
        bx(w + 0.3, 0.38, 0.06, 0, hd + 0.17, head + 0.91),
        bx(w - 2 * pier, 0.12, riser, 0, hd + 0.06, 0),
        bx(w - 2 * pier, 0.13, 0.06, 0, hd + 0.1, riser - 0.05),
        bx(doorW + 0.34, 0.18, head - doorH, fu, hd + 0.09, doorH),
        bx(0.15, 0.18, doorH + 0.04, fu - doorW / 2 - 0.075, hd + 0.09, 0),
        bx(0.15, 0.18, doorH + 0.04, fu + doorW / 2 + 0.075, hd + 0.09, 0),
      ];
      // dentils under the cornice, and panel divisions in the stall riser
      for (let u = -hw + pier + 0.3; u < hw - pier; u += 0.58) frame.push(bx(0.1, 0.2, 0.13, u, hd + 0.16, head + 0.65));
      const panels = [];
      for (let u = -hw + pier + 1.1; u < hw - pier - 0.4; u += 1.1) panels.push(bx(0.055, 0.075, riser - 0.13, u, hd + 0.1, 0.03));
      put(g, frame, fr, 'shopfront frame');
      put(g, panels, paint(darker(fb, 0.72)), 'stall riser panels');
      put(g, [bx(doorW + 0.5, 0.38, 0.1, fu, hd + 0.22, 0.0), bx(doorW + 0.3, 0.26, 0.07, fu, hd + 0.15, -0.075)], M.stone, 'door step', Lv);
      put(g, [fq(w - 0.1, 0.62, 0, head + 0.36, 0.245)], L({ map: signTex(name, bare(name).includes(bare(sub)) ? '' : sub, fb, ff, pickBy(FONTS, p.id, 'font'), 1024, 128) }), 'fascia');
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
      const winTex = shopWinTex(p.use, p.id);
      // glazing bars divide the big window into lights, with a transom above the display, so the shop glass is
      // not one flat sheet; painted the same cream as the rest of the joinery
      const bars = [];
      for (const [a, b] of spans) {
        for (let u = a + 0.86; u < b - 0.25; u += 0.86) bars.push(bx(0.06, 0.05, head - riser, u, hd + 0.045, riser));
        bars.push(bx(0.06, b - a, 0.05, (a + b) / 2, hd + 0.045, riser + (head - riser) * 0.66));
        bars.push(bx(0.06, b - a, 0.04, (a + b) / 2, hd + 0.045, riser + 0.05));
      }
      put(g, bars, paint(fb), 'shop glazing bars', Lv);
      const fittings = [];
      for (const [z0, bw, bh] of [[1.12, 0.34, 0.09], [0.9, 0.28, 0.045]])
        fittings.push(bx(0.035, bw, bh, fu, hd + 0.075, z0));
      put(g, fittings, paint('#9a7c3c'), 'door push plate and letterbox', Lv);
      const pane = put(g, panes, inside ? M.streetGlass : L({ map: winTex, emissive: new THREE.Color('#53390f'), emissiveMap: winTex }), inside ? 'shop glass' : 'shop window');
      if (inside) {
        // the pale day veil on the glass fades as night comes on, so no day sky shows in it after dark
        const full = M.streetGlass.opacity;
        if (pane) pane.onBeforeRender = () => (M.streetGlass.opacity = full * (1 - 0.92 * U.uNight.value));
        put(g, panes, M.glassInner, 'shop glass, inner face');
        if (!mapTown.glassAt) mapTown.glassAt = [...at(0, hd + 0.6), Lv + 1.5]; // just outside the glass, at eye height
      }
      if (!inside && p.use !== 'empty_shop') {
        // the shop's own warm light reaching the wet flags in front of it, as a soft ellipse on the ground
        const pool = new THREE.PlaneGeometry(Math.min(w - 1.2, 5.0), 2.8).rotateX(-Math.PI / 2);
        const [px, py] = at(0, hd + 1.25);
        pool.translate(px, Lv + 0.03, -py);
        put(g, [pool], M.spill, 'shop light on the pavement');
      }
      put(g, [fq(doorW + 0.16, head - doorH, fu, (head + doorH) / 2, inside ? -wallT / 2 : 0.04)], inside ? M.glass : paint('#20262a'), 'fanlight');
      if (inside) trims.push(bx(doorW + 0.16, wallT, 0.06, fu, hd - wallT / 2, doorH));
      else put(g, [fq(doorW + 0.1, doorH, fu, doorH / 2, 0.03)], paint('#1b2023'), 'shop behind the door');
      for (let f = 1; f < st; f++) for (const u of slots(perFloor)) win(u, gh + (f - 1) * uh + 0.85, 1);
    } else if (kind === 'house') {
      for (let f = 0; f < st; f++) for (const u of slots(perFloor, f === 0 ? fu : null)) win(u, f * uh + 0.9, 1);
      if (fu != null) {
        // a door case: slim stone pilasters and a moulded head, a panelled reveal, and two worn steps
        stone.push(
          bx(0.18, 0.2, doorH + 0.42, fu - doorW / 2 - 0.09, hd + 0.1, 0),
          bx(0.18, 0.2, doorH + 0.42, fu + doorW / 2 + 0.09, hd + 0.1, 0),
          bx(doorW + 0.54, 0.2, 0.2, fu, hd + 0.1, doorH + 0.3),
          bx(doorW + 0.72, 0.28, 0.08, fu, hd + 0.13, doorH + 0.48),
          bx(doorW + 0.6, 0.38, 0.11, fu, hd + 0.2, 0.0),
          bx(doorW + 0.4, 0.28, 0.07, fu, hd + 0.14, -0.08),
        );
      }
      if (p.use === 'boarding_house') put(g, [fq(Math.min(w - 1, 4), 0.5, 0, uh + 0.3, 0.06)], L({ map: signTex(p.name.toUpperCase(), '', '#e8e2d0', '#2a2a28', 'serif', 512, 64) }), 'board');
    } else if (st > 1) for (const u of slots(perFloor)) win(u, uh + 0.9, 1);
    // the back: a window a floor, clear of the back door
    const back = ds.find((q) => q.kind === 'back');
    for (let f = 0; f < st; f++) win(back && f === 0 ? clamp(-uOf(back) + (uOf(back) > 0 ? 1.9 : -1.9), -hw + 0.8, hw - 0.8) * -1 : hw / 2, (f === 0 ? 0 : gh + (f - 1) * uh) + 1.0, -1);
    // cast-iron rainwater goods: a gutter along each eaves and a pipe down by the party wall
    // cast-iron rainwater goods: a gutter on brackets along each eaves, a hopper head and a pipe down each front
    // corner, clipped to the wall, ending in a shoe above a stone gully
    const gut = [];
    for (const s of [1, -1]) {
      gut.push(bx(w + 0.02, 0.13, 0.11, 0, s * (hd + 0.3), H - 0.05));
      for (let u = -hw + 0.9; u < hw; u += 1.6) gut.push(bx(0.05, 0.22, 0.09, u, s * (hd + 0.3), H - 0.19));
      for (const side of [1, -1]) {
        const u = side * (hw - 0.16);
        gut.push(bx(0.09, 0.09, H - 0.24, u, s * (hd + 0.07), 0));
        gut.push(bx(0.21, 0.2, 0.34, u, s * (hd + 0.13), H - 0.42));
        gut.push(bx(0.46, 0.11, 0.09, u, s * (hd + 0.08), H - 0.17));
        for (let z = 0.7; z < H - 0.5; z += 1.8) gut.push(bx(0.12, 0.12, 0.055, u, s * (hd + 0.075), z));
        gut.push(bx(0.15, 0.15, 0.24, u, s * (hd + 0.075), 0));
      }
    }
    put(g, gut, M.iron, 'gutters and pipes', Lv);
    // the flank the street sees at a corner: its own rainwater pipe, wall ties, an air brick and a faded painted sign
    {
      const s = r[1] < 0 ? 1 : -1, side = s * hw, flank = [];
      flank.push(bx(0.1, 0.1, H - 0.3, side + s * 0.05, hd - 0.32, 0));
      flank.push(bx(0.24, 0.24, 0.36, side + s * 0.09, hd - 0.34, H - 0.56));
      for (let z = 1.1; z < H - 0.7; z += 1.9) flank.push(bx(0.14, 0.14, 0.055, side + s * 0.06, hd - 0.32, z));
      flank.push(bx(0.06, 0.34, 0.2, side + s * 0.03, -hd + 0.9, 2.3));
      for (const [v, z] of [[-1.7, 4.7], [-1.7, 6.1], [-1.0, 5.4], [0.7, 5.0]]) flank.push(bx(0.05, 0.19, 0.19, side + s * 0.025, v, z));
      put(g, flank, M.iron, 'flank rainwater and iron', Lv);
      // a gable end this size never stays plain: a bricked-up window, its stone lintel and sill still in place;
      // iron tie plates on the upper courses; a flue scar and a weather stain under the coping
      {
        const wv = -hd * 0.15, ww2 = 1.15, wh2 = 1.5;
        if (hash(p.id, 'brickup') < 0.7) {
          const fill = L({ map: brick.map, color: new THREE.Color(0.80, 0.75, 0.70), side: THREE.DoubleSide });
          put(g, [bx(0.03, ww2, wh2, side + s * 0.035, wv, 2.15)], fill, 'bricked-up opening');
          put(g, [bx(0.1, ww2 + 0.24, 0.14, side + s * 0.06, wv, 2.15 + wh2)], M.stone, 'bricked-up lintel', Lv);
          put(g, [bx(0.12, ww2 + 0.2, 0.09, side + s * 0.07, wv, 2.12)], M.stone, 'bricked-up sill', Lv);
        }
        const ties = [];
        for (const [v, z] of [[-hd * 0.55, 4.3], [hd * 0.45, 4.1], [-hd * 0.2, 5.9]]) {
          ties.push(bx(0.035, 0.26, 0.07, side + s * 0.03, v, z));
          ties.push(bx(0.035, 0.07, 0.26, side + s * 0.03, v, z));
        }
        put(g, ties, M.iron, 'gable tie plates', Lv);
        // a flue scar: the ghost of a chimney breast, a soot-dark band down the wall
        put(g, [bx(0.02, 0.5, Math.min(H - 1.4, 3.0), side + s * 0.028, hd * 0.62, 1.5)], paint('#3a3330'), 'flue scar', Lv);
        // the weather stain under the coping: three translucent smears of decreasing strength, wider at the top
        for (const [wv2, z0, hh, op] of [[0.9, H - 0.15, 1.9, 0.16], [0.55, H - 0.15, 3.2, 0.10], [0.3, H - 0.15, 4.6, 0.06]])
          put(g, [bx(0.015, wv2, hh, side + s * 0.02, -hd * 0.15, z0 - hh / 2)], new THREE.MeshBasicMaterial({ color: '#20241f', transparent: true, opacity: op, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }), 'coping stain');
      }
      if ((kind === 'shop' || st > 1) && hash(p.id, 'ghost') < 0.45) {
        const [gx, gy] = at(side + s * 0.03, -0.2);
        const gw = Math.min(d * 0.55, 4.0), gh = gw * 0.375;
        const sign = kind === 'shop' ? ['SHIP STORES', 'CHANDLERS AND OUTFITTERS'] : ['W. HODGSON', 'HOUSE FURNISHER'];
        put(g, [quad(gw, gh, gx, gy, Lv + Math.min(H - gh - 0.4, 4.4), s * r[0], s * r[1])], L({ map: ghostTex(sign[0], sign[1]), transparent: true, opacity: 0.8, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }), 'ghost sign');
      }
    }
    put(g, recess, paint('#191c1f'), 'window reveals', Lv);
    put(g, sashes, M.sash, 'windows');
    put(g, sashesLit, M.sashLit, 'lit windows');
    put(g, sashesCurtain, M.sashCurtain, 'curtained windows');
    put(g, stone, M.trim, 'sills and lintels', Lv);
    put(g, pots, paint('#8a5340'), 'chimney pots', Lv);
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
    counter: [1.05, 'boards'], bench: [0.45, '#5c2a24'], desk: [0.75, 'boards'], table: [0.72, 'boards'], cabinet: [1.32, '#55614f'], cupboard: [0.9, 'boards'], furniture: [0.6, '#b3ab97'], chair: [0.46, '#3a3a36'],
    safe: [0.6, '#2b2f2e'], bed: [0.4, '#6f6a55'], shelf: [0.05, '#5a4630'], book: [0.05, '#7a2a24'], telephone: [0.12, '#d6d0bc'], ashtray: [0.04, '#9aa3a6'], spike: [0.2, '#b9b2a0'], radio: [0.24, '#26221d'], lamp: [0.45, '#3f4a44'],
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
        // a painted bay outline, worn: dull off-white, drawn in short strokes with gaps and a few missing,
        // so it is a working yard's marking and not a retail car park's crisp rectangle
        const dull = '#918c7d', line = [];
        const alongX = sx >= sy, len = alongX ? sx : sy, n = Math.max(3, Math.round(len / 0.95)), seg = (len / n) * 0.8;
        for (let i = 0; i < n; i++) {
          if (hash('bay', '' + o.x + ',' + o.y + ',' + i) < 0.14) continue;
          const t = -len / 2 + (i + 0.5) * (len / n);
          if (alongX) line.push(box(seg, 0.08, 0.012, o.x + t, o.y - sy / 2, Lv), box(seg, 0.08, 0.012, o.x + t, o.y + sy / 2, Lv));
          else line.push(box(0.08, seg, 0.012, o.x - sx / 2, o.y + t, Lv), box(0.08, seg, 0.012, o.x + sx / 2, o.y + t, Lv));
        }
        col(dull).push(...line);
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
      const radioFaces = [];
      if (o.kind === 'bin') list.push(cyl(0.26, 0.22, look[0], o.x, o.y, z, 12));
      else if (look[1] === 'boards') list.push(tbox(sx, sy, look[0], o.x, o.y, z, 1.15));
      else list.push(box(sx, sy, look[0], o.x, o.y, z));
      if (!under && sx * sy >= 0.12) contacts.push({ x: o.x, y: o.y, sx, sy });
      if (o.kind === 'chair') list.push(box(Math.min(sx, 0.08), sy, 0.5, o.x - (sx / 2 - 0.04), o.y, z + look[0]));
      if (o.kind === 'bench') {
        // a 1990 public vinyl bench: three seat cushions and three back cushions with seams, a chrome grab rail,
        // dark end frames and a worn vinyl sheen, not one red cube
        const longX = sx >= sy, lenB = longX ? sx : sy, dep = longX ? sy : sx;
        const seat = z + look[0], back = -1;
        const v = by.get('#5c2a24') || by.set('#5c2a24', []).get('#5c2a24');
        const dk = by.get('#2b2119') || by.set('#2b2119', []).get('#2b2119');
        const cn = by.get('#9aa0a0') || by.set('#9aa0a0', []).get('#9aa0a0');
        for (let i = 0; i < 3; i++) {
          const t = -lenB / 2 + (lenB * (i + 0.5)) / 3;
          v.push(longX ? box(lenB / 3 - 0.014, dep - 0.08, 0.1, o.x + t, o.y, seat + 0.01) : box(dep - 0.08, lenB / 3 - 0.014, 0.1, o.x, o.y + t, seat + 0.01));
          v.push(longX ? box(lenB / 3 - 0.014, 0.09, 0.36, o.x + t, o.y + back * (dep / 2 - 0.1), seat + 0.14) : box(0.09, lenB / 3 - 0.014, 0.36, o.x + back * (dep / 2 - 0.1), o.y + t, seat + 0.14));
        }
        cn.push(longX ? box(lenB - 0.08, 0.035, 0.035, o.x, o.y + back * (dep / 2 - 0.03), seat + 0.52) : box(0.035, 0.035, lenB - 0.08, o.x + back * (dep / 2 - 0.03), o.y, seat + 0.52));
        // the back panel the cushions lean on, so they read as upholstery and not as floating blocks
        v.push(longX ? box(lenB, 0.07, 0.62, o.x, o.y + back * (dep / 2 - 0.02), seat - 0.06) : box(0.07, lenB, 0.62, o.x + back * (dep / 2 - 0.02), o.y, seat - 0.06));
        for (const s of [-1, 1])
          dk.push(longX ? box(0.045, dep - 0.04, 0.42, o.x + s * (lenB / 2 - 0.03), o.y, seat - 0.34) : box(dep - 0.04, 0.045, 0.42, o.x, o.y + s * (lenB / 2 - 0.03), seat - 0.34));
        v.push(longX ? box(lenB - 0.06, 0.02, 0.02, o.x, o.y - back * (dep / 2 - 0.05), seat + 0.11) : box(0.02, 0.02, lenB - 0.06, o.x - back * (dep / 2 - 0.05), o.y, seat + 0.11));
      }
      if (o.kind === 'cabinet') {
        // a filing stack: four drawer faces with pulls and label slots on the side toward the room, not a wardrobe block
        const fx = o.x - sx / 2 - 0.006;
        const dv = by.get('#3a463c') || by.set('#3a463c', []).get('#3a463c');
        const hd = by.get('#a9ada6') || by.set('#a9ada6', []).get('#a9ada6');
        for (let i = 0; i < 4; i++) {
          const zz = z + 0.06 + i * 0.31;
          dv.push(box(0.012, sy - 0.08, 0.27, fx, o.y, zz));
          hd.push(box(0.03, 0.13, 0.024, fx - 0.014, o.y, zz + 0.13));
          hd.push(box(0.012, 0.1, 0.045, fx - 0.008, o.y + sy / 2 - 0.16, zz + 0.2));
        }
      }
      if (o.kind === 'radio') {
        // the case carries the drawn dial and speaker; a wire climbs from the back and a knob stands at each end
        const faceW = Math.min(sx, sy), faceH = look[0] * 0.95;
        radioFaces.push(quad(faceW, faceH, o.x - sx / 2 - 0.004, o.y, z + look[0] / 2, -1, 0));
        radioFaces.push(quad(faceW, faceH, o.x + sx / 2 + 0.004, o.y, z + look[0] / 2, 1, 0));
        const kn = by.get('#1a1714') || by.set('#1a1714', []).get('#1a1714');
        kn.push(box(0.03, 0.03, 0.03, o.x + sx / 2 + 0.012, o.y - sy / 2 + 0.05, z + 0.1));
        const ae = by.get('#8a8a80') || by.set('#8a8a80', []).get('#8a8a80');
        ae.push(box(0.006, 0.006, 0.5, o.x - sx / 2 + 0.05, o.y + sy / 2 - 0.03, z + look[0]));
      }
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
        // a till at one end, its keys and a paper roll, so the counter has a working end
        const [tx, ty] = longY ? [o.x, o.y - sy / 2 + 0.42] : [o.x - sx / 2 + 0.42, o.y];
        col('#3a3d3a').push(box(0.3, 0.26, 0.15, tx, ty, top + 0.05));
        col('#a9ada6').push(box(0.28, 0.24, 0.03, tx, ty, top + 0.21));
        for (let r = 0; r < 3; r++)
          for (let c2 = 0; c2 < 4; c2++)
            col('#d9d4c0').push(box(0.035, 0.03, 0.012, tx - 0.09 + c2 * 0.06, ty - 0.06 + r * 0.05, top + 0.215));
      }
      if (/kettle/.test(o.id)) (by.get('#b7bcbc') || by.set('#b7bcbc', []).get('#b7bcbc')).push(cyl(0.08, 0.1, 0.2, o.x, o.y, z + 0.05, 10));
      if (radioFaces.length) put(g, radioFaces, texMat('face radio', () => faceTex('radio')), 'radio face');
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
    // a dado rail, a picture rail and a moulded cornice, so the wall reads as a room's joinery and not a flat plane
    const ch = room.height_m || 2.9;
    put(g, [
      box(b.x1 - b.x0 - 2 * t, 0.03, 0.06, midx, s0, Lv + 0.98),
      box(b.x1 - b.x0 - 2 * t, 0.03, 0.06, midx, s1, Lv + 0.98),
      box(0.03, b.y1 - b.y0 - 2 * t, 0.06, back, midy, Lv + 0.98),
    ], paint('#4a3b2a'), 'dado rail');
    put(g, [
      box(b.x1 - b.x0 - 2 * t, 0.026, 0.05, midx, s0, Lv + 2.02),
      box(b.x1 - b.x0 - 2 * t, 0.026, 0.05, midx, s1, Lv + 2.02),
      box(0.026, b.y1 - b.y0 - 2 * t, 0.05, back, midy, Lv + 2.02),
    ], paint('#5a4a36'), 'picture rail');
    put(g, [
      box(b.x1 - b.x0 - 2 * t, 0.07, 0.09, midx, s0, Lv + ch - 0.09),
      box(b.x1 - b.x0 - 2 * t, 0.07, 0.09, midx, s1, Lv + ch - 0.09),
      box(0.07, b.y1 - b.y0 - 2 * t, 0.09, back, midy, Lv + ch - 0.09),
    ], paint('#5d5342'), 'cornice');
    // a pendant over the counter: cord, enamel shade and a warm bulb, the room's one bright thing
    put(g, [box(0.008, 0.008, 0.6, 128.8, 12.2, Lv + ch - 0.72)], paint('#221e1a'), 'pendant cord');
    put(g, [cyl(0.05, 0.24, 0.22, 128.8, 12.2, Lv + ch - 0.94, 14)], paint('#3f4a44'), 'pendant shade');
    put(g, [new THREE.SphereGeometry(0.05, 10, 8).translate(128.8, Lv + ch - 0.92, -12.2)], new THREE.MeshBasicMaterial({ color: new THREE.Color(2.6, 1.8, 0.9) }), 'pendant bulb');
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
  // what a used back yard holds: a bin and a pallet against a wall, weeds at the foot, and one security lamp
  function dressYard(g, p, b, Lv) {
    const w = Math.max(0.2, b.x1 - b.x0), d = Math.max(0.2, b.y1 - b.y0), ok = (t) => hash(p.id, t);
    const px = b.x0 + 0.55 + ok('bx') * Math.max(0.05, w - 1.1), py = b.y0 + 0.45;
    const props = [box(0.55, 0.5, 0.92, px, py, Lv), box(0.6, 0.55, 0.055, px, py, Lv + 0.92), box(0.5, 0.04, 0.1, px, py - 0.26, Lv + 0.88)];
    const qx = b.x0 + 0.6 + ok('px') * Math.max(0.05, w - 1.7), qy = b.y1 - 0.5;
    for (let i = 0; i < 4; i++) props.push(box(1.02, 0.09, 0.04, qx, qy - 0.36 + i * 0.21, Lv + 0.09));
    for (const s of [-0.42, 0.42]) props.push(box(0.08, 0.9, 0.06, qx + s, qy, Lv));
    put(g, props, paint('#45504a'), 'yard bin and pallet', Lv);
    const weeds = [];
    for (let i = 0; i < 9; i++) {
      const ex = i % 2 ? b.x0 + 0.28 : b.x1 - 0.28, ey = b.y0 + 0.5 + ok('wy' + i) * Math.max(0.1, d - 1);
      const e = i % 2 ? [ex, b.y0 + 0.35 + ok('wy' + i) * Math.max(0.1, d - 0.7)] : [b.x0 + 0.3 + ok('wx' + i) * Math.max(0.1, w - 0.6), ey];
      weeds.push(cyl(0.015, 0.075 + ok('wr' + i) * 0.05, 0.16 + ok('wh' + i) * 0.22, e[0], e[1], Lv, 5));
    }
    put(g, weeds, paint('#3b4726'), 'weeds', Lv);
    // a bulkhead lamp over the gate, its warm pool on the wet setts
    const lx = (b.x0 + b.x1) / 2, ly = b.y0 + 0.14;
    put(g, [box(0.28, 0.16, 0.2, lx, ly, Lv + 2.55)], paint('#2c302c'), 'security lamp');
    put(g, [box(0.2, 0.04, 0.12, lx, ly + 0.01, Lv + 2.5)], new THREE.MeshBasicMaterial({ color: new THREE.Color(1.5, 1.15, 0.6) }), 'security lamp lens');
    const pool = new THREE.PlaneGeometry(3.4, 3.4).rotateX(-Math.PI / 2).translate(lx, Lv + 0.025, -(ly + 0.8));
    put(g, [pool], M.spill, 'security lamp pool');
  }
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
      put(g, tops, M.kerb, 'yard copings');
      for (const q of doorsOf.get(p.id) || []) doorLeaf(g, q, Lv, { kind: 'planks', col: '#3b3327' }, gateW, wallH - 0.1);
      dressYard(g, p, b, Lv);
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
    put(g, copes, M.kerb, 'yard copings');
    put(g, fences, M.planks, 'yard fence');
    for (const q of ds) doorLeaf(g, q, Lv, { kind: 'planks', col: '#3b3327' }, gateW, K('yard.wall_m') - 0.1);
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
    dressYard(g, p, b, Lv);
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
    // two 1990 cabs wait at Mickey's rank: shapes in silhouette that also show through the office window
    if (rk.id === 'rank_mickeys') {
      const ranked = rk.cars || 1;
      for (let i = 0; i < Math.min(1, ranked); i++) {
        const t = 0.5, x = ax + dx * len * t, y = ay + dy * len * t;
        const cab = buildCar('saloon', i ? '#5b1d22' : '#1d2a5c', { cab: true });
        cab.g.position.set(x, surface(x, y) + 0.015, -y);
        cab.g.rotation.y = Math.atan2(-dx, dy); // cabs on the east side face down the street, towards the ferry
        const soft = new THREE.Mesh(new THREE.PlaneGeometry(4.9, 2.3).rotateX(-Math.PI / 2), M.contact);
        soft.position.y = 0.022;
        cab.g.add(soft);
        root.add(cab.g);
        mapTown.places.set(rk.id + '_cab' + i, cab.g);
      }
    }
  }
  {
    const hb = buildCar('hatch', '#31402f');
    hb.g.position.set(117.5, surface(117.5, 30.5) + 0.015, -30.5);
    hb.g.rotation.y = Math.PI;
    const soft = new THREE.Mesh(new THREE.PlaneGeometry(4.2, 2.1).rotateX(-Math.PI / 2), M.contact);
    soft.position.y = 0.022;
    hb.g.add(soft);
    root.add(hb.g);
  }

  // ---------- the street's things, each where the map puts it ----------
  const things = new Map();
  const add = (col, geo) => (things.get(col) || things.set(col, []).get(col)).push(geo);
  // every post, box, bin and bench gets a soft dark foot where it meets the pavement, so nothing floats on the
  // slabs; the same contact fall-off the rooms use under their furniture
  const contacts = [];
  const foot = (x, y, sx, sy, z) =>
    contacts.push(new THREE.PlaneGeometry(sx, sy).rotateX(-Math.PI / 2).translate(x, z + 0.014, -y));
  const toward = (x, y, id) => {
    const r = road(id);
    if (!r) return [0, -1];
    const d0 = distTo(r, x, y), ex = distTo(r, x + 0.5, y) - d0, ey = distTo(r, x, y + 0.5) - d0;
    return Math.abs(ex) > Math.abs(ey) ? [-Math.sign(ex), 0] : [0, -Math.sign(ey)];
  };
  for (const c of MAP.lamp_columns) {
    if (!inZone(c.x, c.y)) continue;
    const z = surface(c.x, c.y), h = c.height_m, t = toward(c.x, c.y, c.road);
    foot(c.x, c.y, 0.9, 0.9, z);
    // a cast-iron column, painted dark, standing on a flared plinth with a collar at the door: read as furniture
    add('#4a4b46', cyl(0.1, 0.16, 0.55, c.x, c.y, z, 10));
    add('#3f403c', cyl(0.145, 0.17, 0.09, c.x, c.y, z + 0.55, 10));
    add('#4a4b46', cyl(0.055, 0.095, h - 0.6, c.x, c.y, z + 0.6, 10));
    add('#3f403c', cyl(0.1, 0.1, 0.1, c.x, c.y, z + h - 0.14, 10));
    add('#4a4b46', box(t[0] ? 1.0 : 0.07, t[0] ? 0.07 : 1.0, 0.07, c.x + t[0] * 0.5, c.y + t[1] * 0.5, z + h));
    add('#3a3d3b', box(t[0] ? 0.62 : 0.2, t[0] ? 0.2 : 0.62, 0.16, c.x + t[0] * 0.95, c.y + t[1] * 0.95, z + h - 0.12));
    add('#d9b36a', box(t[0] ? 0.5 : 0.14, t[0] ? 0.14 : 0.5, 0.05, c.x + t[0] * 0.95, c.y + t[1] * 0.95, z + h - 0.17));
  }
  for (const q of MAP.bollards) {
    if (!inZone(q.x, q.y)) continue;
    const z = surface(q.x, q.y);
    foot(q.x, q.y, 0.62, 0.62, z);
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
    foot(q.x, q.y, 1.7, 1.7, z);
    for (const [sx, sy] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) add('#8f1d18', box(0.07, 0.07, 2.1, q.x + sx * 0.42, q.y + sy * 0.42, z));
    add('#7e1a16', box(0.98, 0.98, 0.16, q.x, q.y, z + 2.1));
    add('#6f1713', box(0.9, 0.9, 0.08, q.x, q.y, z));
    add('#33383a', box(0.3, 0.14, 0.5, q.x, q.y + 0.3, z + 1.0));
    // the box is lit inside: a small warm panel under the roof, so it reads at dusk as a red frame with a glow
    put(root, [box(0.34, 0.06, 0.16, q.x, q.y, z + 1.86)], new THREE.MeshBasicMaterial({ color: new THREE.Color(1.35, 1.05, 0.62) }), 'kiosk lamp ' + q.id);
    put(root, [box(0.84, 0.84, 1.95, q.x, q.y, z + 0.1)], M.glass, 'kiosk glass ' + q.id);
  }
  for (const q of MAP.street_furniture) {
    if (!inZone(q.x, q.y)) continue;
    const z = surface(q.x, q.y);
    if (q.kind === 'pillar_box') {
      foot(q.x, q.y, 0.85, 0.85, z);
      add('#8f1d18', cyl(0.24, 0.24, 1.35, q.x, q.y, z + 0.12, 14));
      add('#17191a', cyl(0.27, 0.27, 0.12, q.x, q.y, z, 14));
      add('#8f1d18', cyl(0.12, 0.28, 0.14, q.x, q.y, z + 1.47, 14));
    } else if (q.kind === 'dustbin') {
      foot(q.x, q.y, 0.75, 0.75, z);
      add('#7f8684', cyl(0.24, 0.2, 0.7, q.x, q.y, z, 12));
      add('#6f7674', cyl(0.26, 0.26, 0.05, q.x, q.y, z + 0.7, 12));
    } else if (q.kind === 'bus_stop') {
      add('#8f8d84', cyl(0.04, 0.04, 2.6, q.x, q.y, z, 8));
      add('#d9d2b8', box(0.04, 0.4, 0.4, q.x, q.y, z + 2.2));
    } else if (q.kind === 'bench') {
      foot(q.x, q.y, 2.1, 1.0, z);
      add('#3f3526', box(1.6, 0.4, 0.06, q.x, q.y, z + 0.42));
      add('#3f3526', box(1.6, 0.06, 0.4, q.x, q.y + 0.2, z + 0.5));
      for (const s of [-0.7, 0.7]) add('#1b1d1e', box(0.06, 0.4, 0.42, q.x + s, q.y, z));
    }
  }
  // gully gratings in the gutters along Quay Street: a cast-iron plate with worn slots, flush with the road
  for (const [gx, gy] of [[122.55, 9.0], [117.45, 18.0], [122.55, 27.0], [117.45, 36.0], [122.55, 45.0]]) {
    const gz = surface(gx, gy);
    add('#4b4e4c', box(0.46, 0.86, 0.018, gx, gy, gz + 0.006));
    for (let i = 0; i < 5; i++) add('#2a2c2b', box(0.4, 0.055, 0.012, gx, gy - 0.32 + i * 0.16, gz + 0.018));
  }
  for (const [col, list] of things) put(root, list, paint(col), 'street things ' + col);
  if (contacts.length) put(root, contacts, M.contact, 'street contact shadows');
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
