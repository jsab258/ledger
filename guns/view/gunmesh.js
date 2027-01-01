// gunmesh.js - the two guns as things. No real make: a worn six-shot with a side-swinging cylinder, and a double shotgun cut short.
// The origin is the middle of the grip; +z where the barrel points, +y up, +x to the left. The sight line runs at y = sightUp.
import * as THREE from 'three';
import { Heap } from '../../yard/view/heap.js';
import { N } from '../sim/num.js';

let MAT = null; const mats = () => MAT ||= { steel: new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.36, metalness: 0.62, envMapIntensity: 2.6 }), wood: new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.6 }), paint: new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.7, emissive: 0xffffff, emissiveIntensity: 0.42 }), brass: new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.35, metalness: 0.8 }), hole: new THREE.MeshBasicMaterial({ color: 0x050505 }) };
const group = f => { const h = new Heap(); f(h); const g = new THREE.Group(); for (const o of h.meshes(n => mats()[n])) { o.castShadow = true; g.add(o); } return g; };
const S = 0x3c3e42, S2 = 0x2b2c30, S3 = 0x55575b, W = 0x5a3a22;

export class GunMesh {
  constructor(kind) {
    this.kind = kind; this.root = new THREE.Group(); this.root.matrixAutoUpdate = false; const y = N[kind].sightUp;
    if (kind === 'revolver') {
      this.root.add(group(h => { // frame, barrel, guard, grip
        h.cyl('steel', [0, y - 0.017, 0.055], [0, y - 0.017, 0.168], 0.0098, 0.0090, { c: S, n: 14 }); h.box('steel', -0.0032, 0.0032, y - 0.010, y - 0.0045, 0.040, 0.166, { c: S2 }); h.cyl('steel', [0, y - 0.035, 0.060], [0, y - 0.035, 0.128], 0.0046, 0.0040, { c: S2, n: 8 });
        h.box('steel', -0.0085, 0.0085, y - 0.0085, y - 0.0035, -0.022, 0.058, { c: S }); h.box('steel', -0.0085, 0.0085, y - 0.055, y - 0.047, -0.010, 0.058, { c: S }); h.box('steel', -0.0095, 0.0095, y - 0.050, y - 0.004, 0.048, 0.060, { c: S }); h.box('steel', -0.0095, 0.0095, y - 0.058, y - 0.008, -0.026, -0.004, { c: S });
        for (const s of [-1, 1]) h.box('steel', s * 0.0022, s * 0.0060, y - 0.004, y + 0.0005, -0.021, -0.014, { c: S2 }); h.box('steel', -0.0016, 0.0016, y - 0.0065, y - 0.0005, 0.146, 0.163, { c: S2 });                          // rear notch, front blade
        for (const [a, b] of [[[0, y - 0.055, 0.057], [0, y - 0.070, 0.054]], [[0, y - 0.070, 0.054], [0, y - 0.0775, 0.046]], [[0, y - 0.0775, 0.046], [0, y - 0.0785, 0.024]], [[0, y - 0.0785, 0.024], [0, y - 0.058, 0.004]]]) h.cyl('steel', a, b, 0.0032, 0.0032, { c: S2, n: 7 }); h.cyl('steel', [0, y - 0.057, 0.026], [0, y - 0.072, 0.030], 0.0022, 0.0018, { c: S3, n: 6 });
        h.box('steel', -0.0105, 0.0105, y - 0.072, y - 0.022, -0.036, -0.014, { c: S });
      })); this.root.add(group(h => h.at(0, y - 0.060, -0.020, 0, h => { h.soft('wood', -0.0150, 0.0150, -0.080, 0.012, -0.019, 0.017, 0.010, { c: W }); }, 0.30)));
      this.dab = group(h => h.box('paint', -0.0030, 0.0030, y - 0.0058, y + 0.0004, 0.1445, 0.1466, { c: 0xe8e2cc })); this.root.add(this.dab);
      this.cyl = new THREE.Group(); this.drum = group(h => { h.cyl('steel', [0, 0, -0.020], [0, 0, 0.020], 0.0195, 0.0195, { c: S3, n: 18 }); for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2 + 0.52; h.box('steel', Math.sin(a) * 0.0195 - 0.0025, Math.sin(a) * 0.0195 + 0.0025, Math.cos(a) * 0.0195 - 0.0025, Math.cos(a) * 0.0195 + 0.0025, 0.000, 0.0206, { c: S2 }); } h.cyl('steel', [0, 0, 0.020], [0, 0, 0.055], 0.0030, 0.0030, { c: S2, n: 7 }); });
      this.cases = []; for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2, m = group(h => h.cyl('brass', [0, 0, -0.0222], [0, 0, -0.0195], 0.0056, 0.0056, { c: 0xb89448, n: 9 })); m.position.set(Math.sin(a) * 0.0118, Math.cos(a) * 0.0118, 0); this.drum.add(m); this.cases.push(m); const d = group(h => h.cyl('hole', [0, 0, -0.0206], [0, 0, -0.0198], 0.0052, 0.0052, { c: 0x050505, n: 9 })); d.position.copy(m.position); this.drum.add(d); }
      this.cyl.add(this.drum); this.crane = new THREE.Group(); this.crane.position.set(0.006, y - 0.055, 0.020); this.cyl.position.set(-0.006, 0.028, 0); this.crane.add(this.cyl); this.root.add(this.crane); this.ham = group(h => { h.box('steel', -0.003, 0.003, -0.004, 0.018, -0.005, 0.004, { c: S2 }); h.box('steel', -0.004, 0.004, 0.013, 0.018, -0.013, -0.003, { c: S3 }); }); this.ham.position.set(0, y - 0.022, -0.030); this.root.add(this.ham); this.turn = 0; this.muzzle = 0.170;
    } else {
      this.root.add(group(h => { h.box('steel', -0.021, 0.021, y - 0.060, y - 0.016, -0.030, 0.060, { c: S3 }); h.box('steel', -0.004, 0.004, y - 0.016, y - 0.008, -0.030, -0.006, { c: S2 }); for (const [a, b] of [[[0, y - 0.058, 0.061], [0, y - 0.076, 0.058]], [[0, y - 0.076, 0.058], [0, y - 0.084, 0.049]], [[0, y - 0.084, 0.049], [0, y - 0.085, 0.022]], [[0, y - 0.085, 0.022], [0, y - 0.060, 0.000]]]) h.cyl('steel', a, b, 0.0035, 0.0035, { c: S2, n: 7 }); for (const z of [0.018, 0.030]) h.cyl('steel', [0, y - 0.060, z], [0, y - 0.076, z + 0.004], 0.0022, 0.0018, { c: S3, n: 6 }); }));
      this.root.add(group(h => h.at(0, y - 0.058, -0.038, 0, h => h.soft('wood', -0.0175, 0.0175, -0.088, 0.034, -0.022, 0.026, 0.012, { c: 0x6a4326 }), 0.62)));
      this.crane = new THREE.Group(); this.crane.position.set(0, y - 0.050, 0.055); const by = 0.032, L = 0.365; this.crane.add(group(h => { for (const s of [-1, 1]) { h.cyl('steel', [s * 0.0118, by, 0], [s * 0.0118, by, L], 0.0122, 0.0112, { c: S2, n: 14 }); h.cyl('hole', [s * 0.0118, by, L], [s * 0.0118, by, L + 0.0004], 0.0092, 0.0092, { c: 0x050505, n: 12 }); } h.box('steel', -0.0035, 0.0035, by + 0.009, by + 0.0145, 0.002, L - 0.002, { c: S }); h.soft('wood', -0.021, 0.021, by - 0.036, by - 0.004, 0.035, 0.200, 0.012, { c: 0x6a4326 }); }));
      this.dab = group(h => h.box('paint', -0.0032, 0.0032, by + 0.0130, by + 0.0186, L - 0.010, L - 0.006, { c: 0xe8e2cc })); this.crane.add(this.dab); this.cases = [-1, 1].map(s => { const m = group(h => h.cyl('brass', [s * 0.0118, by, -0.004], [s * 0.0118, by, 0.012], 0.0105, 0.0105, { c: 0x8a2f24, n: 10 })); this.crane.add(m); return m; }); this.root.add(this.crane); this.ham = [-1, 1].map(s => { const o = group(h => h.box('steel', -0.003, 0.003, 0, 0.020, -0.006, 0.004, { c: S2 })); o.position.set(s * 0.010, y - 0.022, -0.026); this.root.add(o); return o; }); this.muzzle = 0.42;
    } this.m = new THREE.Matrix4(); this.x = new THREE.Vector3(); this.yv = new THREE.Vector3(); this.z = new THREE.Vector3(); this.open = 0; this.cock = 0; this.root.traverse(o => { o.frustumCulled = false; });
  }
  /** g: { x y z d u } from the body; G: the gun and what is in it; fired: seconds since the last shot; cocking: 0..1 */
  set(g, G, dt, fired = 9, cocking = 0) {
    this.z.set(...g.d); this.yv.set(...g.u); this.x.crossVectors(this.yv, this.z); this.m.makeBasis(this.x, this.yv, this.z).setPosition(g.x, g.y, g.z); this.root.matrix.copy(this.m); this.root.matrixWorldNeedsUpdate = true; const a = G?.act, op = a?.k === 'open' ? clamp(a.t / a.dur * 1.8) : a?.k === 'close' ? 1 - clamp(a.t / a.dur * 1.6) : G?.open || a?.k === 'round' ? 1 : 0; this.open = op;
    if (this.kind === 'revolver') { this.crane.rotation.z = op * -1.9; const n = G ? G.top : 0; let to = -n * Math.PI / 3, d = to - this.turn; while (d > 0.01) d -= Math.PI * 2; while (d < -Math.PI * 2 + 0.01) d += Math.PI * 2; if (Math.abs(d) > Math.PI) this.turn = to; else this.turn += d * Math.min(1, dt * 30); this.drum.rotation.z = this.turn + cocking * -0.9; this.ham.rotation.x = -(cocking * 0.75) - (fired < 0.02 ? 0 : 0); if (G) this.cases.forEach((c, i) => { c.visible = G.ch[i] !== 'empty'; }); }
    else { this.crane.rotation.x = op * 0.72; for (const [i, h] of this.ham.entries()) h.rotation.x = -(cocking * 0.7); if (G) this.cases.forEach((c, i) => { c.visible = G.ch[i] !== 'empty'; }); }
  }
}
const clamp = x => x < 0 ? 0 : x > 1 ? 1 : x;
