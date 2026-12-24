// What one sees beyond the Hook: the far things of the present game (world/far.js: hill, docks, ships, the bank opposite), turned a quarter with the map, so that the water lies beyond The Quay and the hill behind North Road.
// Each of the four pieces is moved out to the new edge of the town. The sun and the sky stay where the game has them (JOIN.md says what that means for the compass).
import * as THREE from 'three';
import { WATER } from './fit.js';
import { Far } from '../world/far.js';
import { K } from './ground.js';
const SEA = -2.3;   // the old water line in world/far.js
/** old x, z -> new X = -z + a, Z = x + b */
const MOVE = { 'far n': [236, 146], 'far s': [-27, 146], 'far w': [60, -58], 'far e': [60, 340] };
function turn(g, a, b, dy) { const P = g.attributes.position.array, N = g.attributes.normal.array, T = g.attributes.tint?.array, n = P.length / 3; for (let i = 0; i < n; i++) { const x = P[i * 3], z = P[i * 3 + 2]; P[i * 3] = -z + a; P[i * 3 + 1] += dy; P[i * 3 + 2] = x + b; if (T && T[i * 4 + 3] > 7) continue; /* drawn trees keep a number in the normal */ const nx = N[i * 3], nz = N[i * 3 + 2]; N[i * 3] = -nz; N[i * 3 + 2] = nx; } g.computeBoundingBox(); g.computeBoundingSphere(); return g; }
/** far = what buildFar() gave back. Water: the open sea and the basin, at the height the map gives it */
export function hookFar(far, L) {
  const meshes = far.meshes.filter(o => !/^water/.test(o.name)), dy = K.WATER - SEA; for (const o of meshes) { const m = MOVE[o.name]; if (m) turn(o.geometry, m[0], m[1], o.name === 'far s' ? dy : 0); }
  const water = far.meshes.find(o => o.name === 'water'), flat = (w, y) => { const s = new THREE.Shape(w.map(([x, z]) => new THREE.Vector2(x, -z))), g = new THREE.ShapeGeometry(s); g.rotateX(-Math.PI / 2); g.translate(0, y, 0); return g; };
  const add = (g, name) => { const o = new THREE.Mesh(g, water.material); o.name = name; o.matrixAutoUpdate = false; o.layers.mask = water.layers.mask; o.renderOrder = water.renderOrder; o.userData = { ...water.userData }; meshes.push(o); };
  add(flat([[-107.05, -1500], [-107.05, 1800], [-1500, 1800], [-1500, -1500]], K.WATER), 'water'); for (const w of WATER) if (!/sea|harbour/.test(w.id)) add(flat(w.P, K.WATER), 'water ' + w.id);
  // what stands at the water and is seen in it: plain boxes, only in the mirror, as buildFar() has them for the old quay
  const Q = new Far('shore in the water'); for (const s of L.STATICS) { if (s.kind !== 'box' || !/^(house_|wall_quay|wall_parapet)/.test(s.name) || !L.nearWater(s.x, s.z, /^house/.test(s.name) ? Math.max(s.hx, s.hz) + 14 : 4)) continue; const c = Math.abs(Math.cos(s.yaw || 0)), n = Math.abs(Math.sin(s.yaw || 0)), a = c * s.hx + n * s.hz, b = n * s.hx + c * s.hz, wall = /^wall/.test(s.name); Q.box(s.x - a, s.x + a, wall ? K.WATER - 1.7 : s.y0, s.y0 + s.h, s.z - b, s.z + b, wall ? [62, 56, 50] : s.mat === 'stone' ? [96, 86, 72] : s.mat === 'steel' ? [96, 98, 96] : [100, 66, 52], wall ? 5 : 2); }
  return { meshes, mirrored: [...far.mirrored.filter(o => /^far/.test(o.name)), { name: Q.name, geometry: Q.geometry() }], tris: far.tris };
}
