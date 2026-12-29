// scene.js - the plain stage: a floor with lines, soft light, the grey figure hung on the joints.
import * as THREE from 'three';
import { J, NJ } from './body.js';
import { makeSkin, handSticks } from './figure.js';

export function stick(s) {                                  // rounded cone between two points, as a small mesh
  const A = new THREE.Vector3(...s.a), B = new THREE.Vector3(...s.b), d = B.clone().sub(A), l = d.length() || 1e-4; d.normalize();
  const pts = [], n = 5; for (let i = 0; i <= n; i++) { const t = Math.PI / 2 * (1 - i / n); pts.push(new THREE.Vector2(Math.max(1e-4, s.ra * Math.cos(t)), -s.ra * Math.sin(t))); } for (let i = 0; i <= n; i++) { const t = Math.PI / 2 * i / n; pts.push(new THREE.Vector2(Math.max(1e-4, s.rb * Math.cos(t)), l + s.rb * Math.sin(t))); }
  const g = new THREE.LatheGeometry(pts, 12); g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d)); g.scale(s.fx, 1, s.fz); g.translate(A.x, A.y, A.z); g.computeVertexNormals(); return g;
}

export class Figure {
  constructor(body, build = {}, color = 0x9b9fa4, cell) {
    const S = makeSkin(body, build, cell), g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(S.pos, 3)); g.setAttribute('normal', new THREE.BufferAttribute(S.nor, 3)); g.setIndex(new THREE.BufferAttribute(S.idx, 1));
    g.setAttribute('skinIndex', new THREE.BufferAttribute(S.si, 4)); g.setAttribute('skinWeight', new THREE.BufferAttribute(S.sw, 4));
    const mat = new THREE.MeshStandardMaterial({ color, roughness: 0.86, metalness: 0 });
    this.root = new THREE.Group(); this.bones = []; const inv = [];
    for (let j = 0; j < NJ; j++) { const o = new THREE.Bone(); this.root.add(o); this.bones.push(o); const m = new THREE.Matrix4().compose(new THREE.Vector3(S.bind.P[3 * j], S.bind.P[3 * j + 1], S.bind.P[3 * j + 2]), new THREE.Quaternion(S.bind.Q[4 * j], S.bind.Q[4 * j + 1], S.bind.Q[4 * j + 2], S.bind.Q[4 * j + 3]), new THREE.Vector3(1, 1, 1)); inv.push(m.invert()); }
    const mesh = new THREE.SkinnedMesh(g, mat); mesh.frustumCulled = false; mesh.castShadow = mesh.receiveShadow = true; mesh.bindMode = 'detached'; mesh.bind(new THREE.Skeleton(this.bones, inv), new THREE.Matrix4()); this.root.add(mesh); this.mesh = mesh; this.mat = mat;
    for (const [s, jh] of [[1, J.handL], [-1, J.handR]]) for (const k of handSticks(body, s)) { const m = new THREE.Mesh(stick(k), mat); m.castShadow = true; m.receiveShadow = true; m.frustumCulled = false; this.bones[jh + k.j].add(m); }
  }
  set(P, Q, o = 0) { for (let j = 0; j < NJ; j++) { const b = this.bones[j]; b.position.set(P[3 * j + o * NJ * 3], P[3 * j + 1 + o * NJ * 3], P[3 * j + 2 + o * NJ * 3]); b.quaternion.set(Q[4 * j + o * NJ * 4], Q[4 * j + 1 + o * NJ * 4], Q[4 * j + 2 + o * NJ * 4], Q[4 * j + 3 + o * NJ * 4]); } }
}

export function stage(canvas, w, h, o = {}) {
  const r = new THREE.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: !!o.keep }); r.setSize(w, h, false); r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFSoftShadowMap;
  const sc = new THREE.Scene(); sc.background = new THREE.Color(0xd9dcdf); sc.fog = new THREE.Fog(0xd9dcdf, 9, 26);
  sc.add(new THREE.HemisphereLight(0xffffff, 0x9a968e, 1.55)); const sun = new THREE.DirectionalLight(0xfff6ea, 2.1); sun.position.set(2.2, 5, 1.8); sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024); const c = sun.shadow.camera; c.left = c.bottom = -2.2; c.right = c.top = 2.2; c.near = 0.5; c.far = 12; sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.02; sun.shadow.radius = 3; sc.add(sun, sun.target);
  const cv = document.createElement('canvas'); cv.width = cv.height = 512; const x = cv.getContext('2d'); x.fillStyle = '#c3c6c9'; x.fillRect(0, 0, 512, 512); x.strokeStyle = '#aeb2b6'; x.lineWidth = 3; for (let i = 0; i < 4; i++) { x.beginPath(); x.moveTo(i * 128 + 1, 0); x.lineTo(i * 128 + 1, 512); x.moveTo(0, i * 128 + 1); x.lineTo(512, i * 128 + 1); x.stroke(); } x.strokeStyle = '#94999e'; x.lineWidth = 6; x.strokeRect(0, 0, 512, 512);
  const tx = new THREE.CanvasTexture(cv); tx.wrapS = tx.wrapT = THREE.RepeatWrapping; tx.repeat.set(40, 40); tx.anisotropy = 8; tx.colorSpace = THREE.SRGBColorSpace;
  const fl = new THREE.Mesh(new THREE.PlaneGeometry(80, 80), new THREE.MeshStandardMaterial({ map: tx, roughness: 0.95 })); fl.rotation.x = -Math.PI / 2; fl.receiveShadow = true; sc.add(fl);
  const cam = new THREE.PerspectiveCamera(o.fov || 34, w / h, 0.05, 60);
  return { r, sc, sun, cam, floor: fl, look(ex, ey, ez, tx, ty, tz) { cam.position.set(ex, ey, ez); cam.lookAt(tx, ty, tz); }, light(x, z, y = 0) { sun.position.set(x + 2.2, y + 5, z + 1.8); sun.target.position.set(x, y, z); }, draw() { r.render(sc, cam); } };
}
export function box(sc, x0, x1, y0, y1, z0, z1, color = 0xb4b8bc) { const m = new THREE.Mesh(new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0), new THREE.MeshStandardMaterial({ color, roughness: 0.95 })); m.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); m.castShadow = m.receiveShadow = true; sc.add(m); return m; }
/** a door leaf with handles, turned by its angle; the wall round it is boxes */
export function doorLeaf(sc, d, color = 0x8f979d) {
  const lev = [], g = new THREE.Group(), t = 0.042, m = new THREE.MeshStandardMaterial({ color, roughness: 0.8 }), k = new THREE.MeshStandardMaterial({ color: 0x55595d, roughness: 0.5 }), leaf = new THREE.Mesh(new THREE.BoxGeometry(d.w - 0.008, d.h - 0.01, t), m); leaf.position.set(-d.hinge * d.w / 2, d.h / 2, 0); g.add(leaf);
  for (const s of [1, -1]) { const p = new THREE.Mesh(new THREE.BoxGeometry(d.w - 0.26, 0.62, 0.012), new THREE.MeshStandardMaterial({ color: 0x868e94, roughness: 0.85 })); p.position.set(-d.hinge * d.w / 2, 0.52, s * t / 2); g.add(p); const q = p.clone(); q.scale.y = 1.25; q.position.y = 1.48; g.add(q);
    const n = new THREE.Mesh(new THREE.CylinderGeometry(0.010, 0.010, 0.055, 10), k); n.rotation.x = Math.PI / 2; n.position.set(-d.hinge * (d.w - 0.060), 1.02, s * (t / 2 + 0.025)); const h = new THREE.Mesh(new THREE.CylinderGeometry(0.0095, 0.0095, 0.115, 10), k), v = new THREE.Group(); h.rotation.z = Math.PI / 2; h.position.x = d.hinge * 0.05; v.position.set(-d.hinge * (d.w - 0.060), 1.02, s * (t / 2 + 0.052)); v.add(h); lev.push(v); g.add(n, v); }
  g.traverse(o => { if (o.isMesh) o.castShadow = o.receiveShadow = true; }); const root = new THREE.Group(); root.add(g); root.position.set(d.x, d.y || 0, d.z); root.rotation.y = d.yaw || 0; g.position.x = d.hinge * d.w / 2; sc.add(root); return { root, set(a, press = 0) { g.rotation.y = d.hinge * a; for (const v of lev) v.rotation.z = -d.hinge * 0.5 * press; } };          // the handle goes down before the door moves
}
export { THREE };
