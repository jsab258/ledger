// The traffic lights at the crossroads of Back Street and Hill Road: four poles, each with two heads back to back.
// Which lamps are lit comes from src/signals.js, the same clock the traffic, the police and the tests read.
import * as THREE from 'three';
import { Geo, lit } from './core.js';
import { signals } from '../world.js';
import { signalState, signalGroup } from '../signals.js';

const POLE = 3.25, HEAD = 2.62, GAP = 0.3, R = 0.095;
const ON = { red: [3.2, 0.12, 0.08], amber: [3.2, 1.55, 0.08], green: [0.12, 3.0, 1.3] }, OFF = { red: [0.1, 0.012, 0.01], amber: [0.1, 0.06, 0.008], green: [0.008, 0.09, 0.05] };
export function buildSignals(X) {
  const body = new Geo(), lens = {}, mats = {}, points = [];
  for (const k of ['red', 'amber', 'green']) lens[k] = [new Geo(), new Geo()];
  const disc = (G, cx, cy, cz, nx, nz) => {
    // a flat round lens facing (nx, nz)
    const tx = nz, tz = -nx, c = G.vert(cx, cy, cz, nx, 0, nz, 0.5, 0.5), n = 12; let prev = -1, first = -1;
    for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2, v = G.vert(cx + tx * Math.cos(a) * R, cy + Math.sin(a) * R, cz + tz * Math.cos(a) * R, nx, 0, nz, 0, 0); if (prev >= 0) G.tri(c, prev, v); else first = v; prev = v; }
    G.tri(c, prev, first);
  };
  for (const s of signals) {
    const g = signalGroup(s.from), yaw = Math.atan2(s.dx, s.dz);
    body.cyl(s.x, s.y, s.z, 0.06, s.y + POLE, 0.05, 8, [0.42, 0.44, 0.45]);
    body.box(s.x, s.y + 0.09, s.z, 0.2, 0.18, 0.2, [0.3, 0.31, 0.32], yaw);
    body.box(s.x, s.y + HEAD, s.z, 0.32, 3 * GAP + 0.14, 0.34, [0.03, 0.03, 0.035], yaw);
    for (const f of [1, -1]) {
      const nx = -s.dx * f, nz = -s.dz * f;            // f = 1: the face toward the driver coming up to this pole
      [['red', 1], ['amber', 0], ['green', -1]].forEach(([k, row]) => {
        const cy = s.y + HEAD + row * GAP, cx = s.x + nx * 0.176, cz = s.z + nz * 0.176;
        disc(lens[k][g], cx, cy, cz, nx, nz);
        // a hood over each lamp, with cheeks: the lamp is seen by the drivers it faces and not from the side street
        body.box(cx + nx * 0.065, cy + R + 0.025, cz + nz * 0.065, 0.25, 0.018, 0.14, [0.03, 0.03, 0.035], yaw);
        for (const sd of [-1, 1]) body.box(cx + nx * 0.065 + nz * sd * 0.118, cy + 0.005, cz + nz * 0.065 - nx * sd * 0.118, 0.014, 2 * R + 0.03, 0.14, [0.03, 0.03, 0.035], yaw);
        points.push({ k, g, x: cx + nx * 0.02, y: cy, z: cz + nz * 0.02, nx, nz });
      });
    }
  }
  const group = new THREE.Group(); X.scene.add(group);
  const b = new THREE.Mesh(body.build(), lit(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.6, metalness: 0.2 }), { key: 'sigbody' })); b.castShadow = true; group.add(b);
  for (const k in lens) { mats[k] = [0, 1].map((g) => { const m = new THREE.MeshBasicMaterial({ color: 0x000000, side: THREE.DoubleSide }); group.add(new THREE.Mesh(lens[k][g].build(), m)); return m; }); }
  const lit2 = { red: [false, false], amber: [false, false], green: [false, false] };
  return {
    group, points, lit: lit2,
    // set the lamps for this moment of the simulation's clock
    update(time) {
      for (let g = 0; g < 2; g++) {
        const st = signalState(time, g);
        lit2.red[g] = st === 'red' || st === 'redamber'; lit2.amber[g] = st === 'amber' || st === 'redamber'; lit2.green[g] = st === 'green';
        for (const k in mats) { const c = (lit2[k][g] ? ON : OFF)[k]; mats[k][g].color.setRGB(c[0], c[1], c[2]); }
      }
    },
    ON,
  };
}
