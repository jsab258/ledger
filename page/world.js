// world.js - a bit of quay in October: road, kerbs, a wall with a door, steps up to a loading platform, water. Everything is boxes; ground(x, z) tells the walker how high it is.
import * as THREE from 'three';
import { Door } from '../src/door.js'; import { doorLeaf } from '../src/scene.js';

const C = { road: 0x3c4146, kerb: 0x9a9b96, pave: 0x7c7f7d, brick: 0x7b4a3c, brick2: 0x6b4438, stone: 0x8d8f8a, sea: 0x35505a, sky: 0xb9c4c8, wood: 0x6a5a48, iron: 0x23282c, red: 0xb3231f, lamp: 0xffd9a0, cream: 0xd9d2bd };
const T = { rise: 0.172, tread: 0.29, n: 7 }, TOP = T.rise * T.n;
/** heights he can stand on: x0, x1, z0, z1, height. The highest one under him counts. */
export const FLOORS = [
  [3.6, 7.4, -30, 60, 0.12], [-7.0, -3.6, -30, 60, 0.12],                                              // pavements
  [7.4, 15.0, 4.0, 16.0, 0.12],                                                                        // the yard behind the wall
  ...Array.from({ length: T.n - 1 }, (_, i) => [-2.4, 2.4, 24 + i * T.tread, 32.5, (i + 1) * T.rise]),   // steps up
  [-2.4, 2.4, 24 + (T.n - 1) * T.tread, 29.6, TOP],                                                      // the platform
  ...Array.from({ length: T.n - 1 }, (_, i) => [-2.4, 2.4, 24 + (T.n - 1) * T.tread, 29.6 + (i + 1) * T.tread, (T.n - 1 - i) * T.rise]),   // and down again
];
export function ground(x, z) { let h = 0; for (const f of FLOORS) if (x >= f[0] && x < f[1] && z >= f[2] && z < f[3] && f[4] > h) h = f[4]; if (z >= 24 + (T.n - 1) * T.tread && z < 32.5 && Math.abs(x) < 2.4) { h = z < 29.6 ? TOP : Math.max(0, T.n - 1 - Math.floor((z - 29.6) / T.tread)) * T.rise; } return h; }
/** what he cannot go through: x0, x1, z0, z1 */
export const WALLS = [
  [7.4, 7.7, -30, 9.52], [7.4, 7.7, 10.48, 13.4], [7.4, 7.7, 15.2, 60], [7.4, 15, 3.7, 4.0], [7.4, 15, 16, 16.3], [15, 15.3, 3.7, 16.3],   // wall, yard
  [-9.0, -7.0, -30, 60], [-40, 40, -31, -30], [-40, 40, 44, 45],                                         // the edge of the quay, the ends
  [2.4, 2.55, 24.2, 32.3], [-2.55, -2.4, 24.2, 32.3],                                                    // rails of the platform
  [4.6, 5.9, 17.4, 18.5], [-6.4, -5.5, 6.6, 7.5], [11.9, 13.4, 13.6, 15.0], [5.0, 5.3, 1.9, 2.2], [5.0, 5.3, 20.0, 20.3], [-5.3, -5.0, 14, 14.3],
];
/** the leaf of the door is a wall as well while it stands open: the door itself keeps this one */
export const LEAF = [1e3, 1e3, 1e3, 1e3]; WALLS.push(LEAF);
export function world(sc) {
  const mats = {}, mat = (c, r = 0.95, e) => mats[c + '/' + r] ||= new THREE.MeshStandardMaterial({ color: c, roughness: r, metalness: 0, emissive: e || 0 }), g = new THREE.BoxGeometry(1, 1, 1);
  const box = (x0, x1, y0, y1, z0, z1, m, cast = true) => { const b = new THREE.Mesh(g, m); b.scale.set(x1 - x0, y1 - y0, z1 - z0); b.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); b.castShadow = cast; b.receiveShadow = true; sc.add(b); return b; };
  const canvas = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; return t; }, rnd = (s => () => (s = (s * 16807) % 2147483647) / 2147483647)(77), hex = c => '#' + new THREE.Color(c).getHexString();
  const speck = (x, w, h, n, a) => { for (let i = 0; i < n; i++) { x.fillStyle = `rgba(${rnd() < 0.5 ? '0,0,0' : '255,255,255'},${a * rnd()})`; x.fillRect(rnd() * w, rnd() * h, 1 + rnd() * 3, 1 + rnd() * 2); } };
  const tiled = (t, sx, sy, r = 0.95) => { const u = t.clone(); u.needsUpdate = true; u.repeat.set(sx, sy); return new THREE.MeshStandardMaterial({ map: u, roughness: r }); };
  // road with worn setts, pavement slabs, bricks
  const setts = canvas(512, 512, (x, w, h) => { x.fillStyle = '#34383c'; x.fillRect(0, 0, w, h); for (let r = 0; r < 16; r++) for (let c = 0; c < 9; c++) { const k = 62 + rnd() * 26 | 0; x.fillStyle = `rgb(${k},${k + 4},${k + 8})`; x.fillRect((c + (r % 2) / 2) * 57 - 26, r * 32 + 2, 53, 28); } speck(x, w, h, 3000, 0.10); });
  const slabs = canvas(512, 512, (x, w, h) => { x.fillStyle = '#5d605f'; x.fillRect(0, 0, w, h); for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) { const k = 118 + rnd() * 22 | 0; x.fillStyle = `rgb(${k},${k + 2},${k})`; x.fillRect((c + (r % 2) / 2) * 171 - 84, r * 128 + 2, 168, 124); } speck(x, w, h, 5000, 0.08); });
  const bricks = canvas(512, 512, (x, w, h) => { x.fillStyle = '#8b8074'; x.fillRect(0, 0, w, h); for (let r = 0; r < 24; r++) for (let c = 0; c < 9; c++) { const k = rnd(); x.fillStyle = `rgb(${104 + k * 34 | 0},${58 + k * 22 | 0},${46 + k * 16 | 0})`; x.fillRect((c + (r % 2) / 2) * 57 - 28, r * 21.33 + 1.5, 54, 18.6); } speck(x, w, h, 4000, 0.10); });
  const road = new THREE.Mesh(new THREE.PlaneGeometry(7.2, 90), tiled(setts, 7.2 / 1.9, 90 / 1.9, 0.72)); road.rotation.x = -Math.PI / 2; road.position.set(0, 0, 15); road.receiveShadow = true; sc.add(road);
  for (const [a, b] of [[3.6, 7.4], [-7.0, -3.6]]) { const s = a > 0 ? 1 : -1, k = s > 0 ? a : b; const m = new THREE.Mesh(new THREE.PlaneGeometry(b - a, 90), tiled(slabs, (b - a) / 1.8, 90 / 1.8)); m.rotation.x = -Math.PI / 2; m.position.set((a + b) / 2, 0.12, 15); m.receiveShadow = true; sc.add(m); box(s > 0 ? k : k - 0.14, s > 0 ? k + 0.14 : k, -0.05, 0.121, -30, 60, mat(C.kerb), false); }
  const yard = new THREE.Mesh(new THREE.PlaneGeometry(7.6, 12), tiled(slabs, 7.6 / 1.8, 12 / 1.8)); yard.rotation.x = -Math.PI / 2; yard.position.set(11.2, 0.119, 10); yard.receiveShadow = true; sc.add(yard);
  // walls of brick: the front with its door, the yard behind it
  const wall = (x0, x1, y0, y1, z0, z1) => { const L = Math.max(x1 - x0, z1 - z0); const m = box(x0, x1, y0, y1, z0, z1, tiled(bricks, L / 1.95, (y1 - y0) / 1.8)); return m; };
  wall(7.4, 7.7, 0.1, 5.2, -30, 9.52); wall(7.4, 7.7, 0.1, 5.2, 10.48, 13.4); wall(7.4, 7.7, 0.1, 5.2, 15.2, 60); wall(7.4, 7.7, 2.19, 5.2, 9.52, 10.48); wall(7.4, 7.7, 3.0, 5.2, 13.4, 15.2); wall(7.7, 15, 0.1, 3.4, 3.7, 4.0); wall(7.7, 15, 0.1, 3.4, 16, 16.3); wall(15, 15.3, 0.1, 5.2, 3.7, 16.3);
  box(7.36, 7.74, 5.2, 5.34, -30, 60, mat(C.stone)); box(7.34, 7.4, 2.19, 2.34, 9.3, 10.7, mat(C.stone)); box(7.34, 7.4, 3.0, 3.18, 13.2, 15.4, mat(C.stone));
  for (const z of [-22, -17, -12, -7, -2, 3.2, 20, 25, 30, 35]) { box(7.37, 7.41, 1.5, 3.1, z - 0.5, z + 0.5, mat(0x20282d, 0.35), false); box(7.33, 7.42, 1.4, 1.5, z - 0.62, z + 0.62, mat(C.stone)); box(7.35, 7.42, 2.28, 2.32, z - 0.5, z + 0.5, mat(C.cream)); box(7.35, 7.42, 1.5, 3.1, z - 0.02, z + 0.02, mat(C.cream)); }
  const sign = canvas(1024, 128, (x, w, h) => { x.fillStyle = '#1e3a40'; x.fillRect(0, 0, w, h); x.fillStyle = '#e6dcc0'; x.font = '600 74px Georgia, serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('W. TILLEY & SON  SHIP STORES', w / 2, h / 2 + 4); }); const sg = new THREE.Mesh(new THREE.PlaneGeometry(7.2, 0.9), new THREE.MeshStandardMaterial({ map: sign, roughness: 0.8 })); sg.rotation.y = -Math.PI / 2; sg.position.set(7.38, 3.95, 9.6); sc.add(sg);
  // steps and platform
  for (let i = 0; i < T.n; i++) { const z0 = 24 + i * T.tread, z1 = i === T.n - 1 ? 29.6 : 24 + (i + 1) * T.tread; box(-2.4, 2.4, -0.02, (i + 1) * T.rise, z0, z1, mat(i % 2 ? 0x868882 : C.stone)); box(-2.4, 2.4, (i + 1) * T.rise - 0.03, (i + 1) * T.rise + 0.004, z0 - 0.003, z0 + 0.05, mat(0xb9b8a8), false); if (i < T.n - 1) { const a = 29.6 + i * T.tread; box(-2.4, 2.4, -0.02, (T.n - 1 - i) * T.rise, a, a + T.tread, mat(i % 2 ? 0x868882 : C.stone)); } }
  for (let i = 0; i < T.n; i++) { const y = (T.n - i) * T.rise, z = 29.6 + i * T.tread; box(-2.4, 2.4, y - 0.03, y + 0.004, z - 0.05, z + 0.003, mat(0xb9b8a8), false); }          // light edges on the way down too, so that one sees the treads from above
  for (const x of [-2.47, 2.47]) { for (const z of [24.2, 25.9, 27.75, 29.6, 31.6]) { const y = ground(0, z + 0.01); box(x - 0.025, x + 0.025, y, y + 0.98, z - 0.025, z + 0.025, mat(C.iron, 0.5)); } const bar = (z0, y0, z1, y1) => { const l = Math.hypot(z1 - z0, y1 - y0), b = new THREE.Mesh(g, mat(C.iron, 0.5)); b.scale.set(0.045, 0.045, l); b.position.set(x, (y0 + y1) / 2, (z0 + z1) / 2); b.rotation.x = -Math.atan2(y1 - y0, z1 - z0); b.castShadow = true; sc.add(b); }; for (const u of [0.5, 0.96]) { bar(24.2, 0.17 + u, 25.9, TOP + u); bar(25.9, TOP + u, 29.6, TOP + u); bar(29.6, TOP + u, 31.6, 0.05 + u); } }
  // water, quay edge, bollards, the other shore
  const sea = new THREE.Mesh(new THREE.PlaneGeometry(160, 200), new THREE.MeshStandardMaterial({ color: C.sea, roughness: 0.35, metalness: 0.1 })); sea.rotation.x = -Math.PI / 2; sea.position.set(-88.5, -1.6, 15); sc.add(sea); box(-8.5, -7.0, -2, 0.12, -30, 60, mat(C.stone)); box(-8.6, -8.1, 0.0, 0.2, -30, 60, mat(0x6f716d));
  for (let z = -24; z < 44; z += 8) { const b = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.21, 0.5, 16), mat(C.iron, 0.6)); b.position.set(-7.75, 0.37, z); b.castShadow = true; sc.add(b); const h = new THREE.Mesh(new THREE.CylinderGeometry(0.23, 0.2, 0.1, 16), mat(C.iron, 0.6)); h.position.set(-7.75, 0.65, z); h.castShadow = true; sc.add(h); }
  for (let i = 0; i < 26; i++) { const z = -70 + i * 7 + rnd() * 3, w = 4 + rnd() * 6, h = 3 + rnd() * 6; box(-66, -60, -1.6, h, z, z + w, mat([0x8b999d, 0x93a0a3, 0x84949a][i % 3]), false); }
  for (const z of [-12, 31]) { box(-61, -60, -1.6, 17, z, z + 1, mat(0x80909a), false); const j = box(-60.8, -60.2, 15.4, 16, z - 9, z + 5, mat(0x80909a), false); j.rotation.x = 0.12; }
  // things: phone box, crates, lamp posts
  const px = 5.25, pz = 17.95; box(px - 0.45, px + 0.45, 0.12, 0.3, pz - 0.45, pz + 0.45, mat(C.red, 0.5)); box(px - 0.47, px + 0.47, 2.2, 2.5, pz - 0.47, pz + 0.47, mat(C.red, 0.5)); box(px - 0.38, px + 0.38, 2.5, 2.62, pz - 0.38, pz + 0.38, mat(C.red, 0.5)); box(px - 0.36, px + 0.36, 2.26, 2.42, pz - 0.475, pz + 0.475, mat(0xe9e6da, 0.6, 0x3a372c)); for (const [a, b] of [[-1, -1], [-1, 1], [1, -1], [1, 1]]) box(px + a * 0.41 - 0.045, px + a * 0.41 + 0.045, 0.3, 2.2, pz + b * 0.41 - 0.045, pz + b * 0.41 + 0.045, mat(C.red, 0.5));
  for (let i = 1; i < 8; i++) { const y = 0.3 + i * 0.237; for (const s of [-1, 1]) { box(px - 0.4, px + 0.4, y - 0.012, y + 0.012, pz + s * 0.42 - 0.012, pz + s * 0.42 + 0.012, mat(C.red, 0.5), false); box(px + s * 0.42 - 0.012, px + s * 0.42 + 0.012, y - 0.012, y + 0.012, pz - 0.4, pz + 0.4, mat(C.red, 0.5), false); } } const glass = new THREE.MeshStandardMaterial({ color: 0xcfe0e0, transparent: true, opacity: 0.22, roughness: 0.1 }); const gl = box(px - 0.4, px + 0.4, 0.3, 2.2, pz - 0.4, pz + 0.4, glass, false); gl.receiveShadow = false;
  const crate = (x, y, z, s, r) => { const b = box(x - s / 2, x + s / 2, y, y + s, z - s / 2, z + s / 2, mat(C.wood)); b.rotation.y = r; for (const k of [0.08, 0.92]) { const e = box(x - s / 2 - 0.01, x + s / 2 + 0.01, y + s * k - 0.05, y + s * k + 0.05, z - s / 2 - 0.01, z + s / 2 + 0.01, mat(0x57493a)); e.rotation.y = r; } }; crate(-5.95, 0.12, 7.05, 0.8, 0.12); crate(12.3, 0.12, 14.3, 0.75, 0.05); crate(13.05, 0.12, 14.35, 0.65, -0.2); crate(12.5, 0.87, 14.3, 0.6, 0.3);
  for (const [x, z, s] of [[5.15, 2.05, -1], [5.15, 20.15, -1], [-5.15, 14.15, 1]]) { const c = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.085, 5.2, 12), mat(0x3c4a48, 0.6)); c.position.set(x, 2.72, z); c.castShadow = true; sc.add(c); box(Math.min(x, x + s * 1.1), Math.max(x, x + s * 1.1), 5.25, 5.33, z - 0.04, z + 0.04, mat(0x3c4a48, 0.6)); const l = box(x + s * 1.1 - 0.3, x + s * 1.1 + 0.3, 5.12, 5.25, z - 0.12, z + 0.12, new THREE.MeshStandardMaterial({ color: 0xffe2b0, emissive: 0xffb45a, emissiveIntensity: 1.6 }), false); l.receiveShadow = false; }
  // the door
  const d = new Door({ x: 7.55, z: 10, yaw: Math.PI / 2, y: 0.12, hinge: 1 }), leaf = doorLeaf(sc, d, 0x2f4d47); d.solid = LEAF; box(7.42, 7.68, 0.12, 2.19, 9.47, 9.53, mat(0x27403b)); box(7.42, 7.68, 0.12, 2.19, 10.47, 10.53, mat(0x27403b)); box(7.42, 7.68, 2.15, 2.2, 9.5, 10.5, mat(0x27403b));
  return { door: d, leaf };
}
/** the walls bend a wish: W = [vx, vz, pushx, pushz]. What of the wish leads into a wall is taken away in time to brake; who is nearly in it is pushed out */
export function mind(x, z, ux, uz, W, r = 0.34) {
  const u2 = ux * ux + uz * uz, px = x + ux * 0.12, pz = z + uz * 0.12, reach = r + 0.05 + 0.15 * u2; W[2] = W[3] = 0;
  for (const b of WALLS) {
    if (px < b[0] - reach || px > b[1] + reach || pz < b[2] - reach || pz > b[3] + reach) continue;
    const nx = Math.max(b[0], Math.min(b[1], px)), nz = Math.max(b[2], Math.min(b[3], pz)); let dx = px - nx, dz = pz - nz, d = Math.hypot(dx, dz); if (d > reach) continue;
    if (d < 1e-6) { const s = [x - b[0], b[1] - x, z - b[2], b[3] - z], k = s.indexOf(Math.min(...s)); dx = k === 0 ? -1 : k === 1 ? 1 : 0; dz = k === 2 ? -1 : k === 3 ? 1 : 0; d = -Math.max(0, s[k]); } else { dx /= d; dz /= d; }
    const into = -(W[0] * dx + W[1] * dz), g = Math.max(0, d - r), may = Math.min(g * 3.2, Math.sqrt(8 * g)); if (into > may) { W[0] += dx * (into - may); W[1] += dz * (into - may); }
    if (d < r) { const k = Math.min((r - d) * 5, 0.8); W[0] += dx * k; W[1] += dz * k; } if (d < r * 0.6) { W[2] += dx * (r * 0.6 - d); W[3] += dz * (r * 0.6 - d); }
  }
}
/** no footprint in a wall or beyond it: x, z is where the foot would go, hx, hz where the hips are; the answer lies in out */
export function hold(x, z, hx, hz, out, m = 0.11) {
  for (const b of WALLS) {
    const x0 = b[0] - m, x1 = b[1] + m, z0 = b[2] - m, z1 = b[3] + m; if (Math.min(x, hx) > x1 || Math.max(x, hx) < x0 || Math.min(z, hz) > z1 || Math.max(z, hz) < z0 || hx > x0 && hx < x1 && hz > z0 && hz < z1) continue;
    const dx = x - hx, dz = z - hz, ix = Math.abs(dx) < 1e-9 ? 1e9 : 1 / dx, iz = Math.abs(dz) < 1e-9 ? 1e9 : 1 / dz, ax = Math.min((x0 - hx) * ix, (x1 - hx) * ix), bx = Math.max((x0 - hx) * ix, (x1 - hx) * ix), az = Math.min((z0 - hz) * iz, (z1 - hz) * iz), bz = Math.max((z0 - hz) * iz, (z1 - hz) * iz), t = Math.max(ax, az);
    if (t > Math.min(bx, bz) || t > 1 || t < 0) continue; if (ax > az) x = dx > 0 ? x0 : x1; else z = dz > 0 ? z0 : z1;
  }
  out[0] = x; out[1] = z;
}
const _w = [0, 0, 0, 0];
/** the same for the hand on the pad: he turns along a wall instead of into it */
export function avoid(w, inp) { _w[0] = inp.vx; _w[1] = inp.vz; mind(w.bx, w.bz, w.ux, w.uz, _w); inp.vx = _w[0]; inp.vz = _w[1]; }
/** his round when nobody steers: [x, z, speed], or a while to stand */
export const ROUTE = [[0.4, 1, 1.3], [1.2, 5, 1.6], [3.5, 8.2, 1.4], [5.1, 9.8, 1.2], [9.0, 10, 1.1], [11.2, 9.4, 1.2], { stand: 3.2 }, [11.0, 13.2, 1.3], [8.6, 14.3, 1.3], [3.9, 14.4, 1.4], [1.7, 17.4, 1.6], [0.3, 21.5, 1.5], [0, 24, 1.2], [0, 27.4, 1.2], { stand: 2.6 }, [0, 29.5, 1.1], [0, 33.4, 1.2], [-1.2, 36, 1.5], [-4.3, 35.4, 1.6], [-4.45, 30, 2.8], [-4.3, 16, 5.5], [-3.0, 9, 5.5], [-1.0, 2, 4.5], [0.2, -3.5, 1.5], { stand: 2.4 }];
export class Round {
  constructor() { this.way = 0; this.wait = 0; }
  step(dt, w, inp) {
    const q = ROUTE[this.way], next = ROUTE[(this.way + 1) % ROUTE.length], on = () => { this.way = (this.way + 1) % ROUTE.length; this.wait = 0; };
    if (q.stand) { inp.vx = inp.vz = 0; this.wait += dt; if (this.wait > q.stand) on(); return; }
    const dx = q[0] - w.bx, dz = q[1] - w.bz, d = Math.hypot(dx, dz), v = q[2]; this.wait += dt; if (d < (next.stand ? 0.35 : 0.30 + 0.25 * v) || this.wait > 14) { on(); return this.step(dt, w, inp); }
    const k = next.stand ? Math.min(1, 0.35 + d / (0.7 * v)) : 1; inp.vx = dx / d * v * k; inp.vz = dz / d * v * k;
  }
}
