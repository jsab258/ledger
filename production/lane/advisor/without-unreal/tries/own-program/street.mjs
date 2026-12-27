// A small harbour street of our own kind, the same file for the browser and for the program without a browser:
// brick walls, sash windows, iron railings, wires, wet road, lamps, people with 83 joints, a car;
// light from a prepared table in a 3D picture (as in our game), one sun with a moving shadow.
export function rng(seed) { let s = seed >>> 0; return () => { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

function picture(THREE, w, h, fn, repeat = true) {
  const d = new Uint8Array(w * h * 4);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const c = fn(x, y); const i = (y * w + x) * 4; d[i] = c[0]; d[i + 1] = c[1]; d[i + 2] = c[2]; d[i + 3] = 255; }
  const t = new THREE.DataTexture(d, w, h, THREE.RGBAFormat, THREE.UnsignedByteType);
  t.colorSpace = THREE.SRGBColorSpace; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.anisotropy = 8;
  if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping; t.needsUpdate = true; return t;
}

export function makeStreet(THREE, { people = 8, joints = 83, houses = 10, seed = 7, extra = 0 } = {}) {
  const R = rng(seed), scene = new THREE.Scene(); scene.background = new THREE.Color(0.30, 0.42, 0.62);
  const brick = picture(THREE, 256, 256, (x, y) => { const row = Math.floor(y / 16), off = (row & 1) * 16, mortar = (y % 16) < 2 || ((x + off) % 32) < 2, n = ((x * 7919 + y * 104729 + ((x + off) >> 5) * 31337 + row * 7717) % 97) / 97; return mortar ? [150, 143, 132] : [118 + n * 38, 62 + n * 22, 48 + n * 16]; });
  const stone = picture(THREE, 128, 128, (x, y) => { const e = x % 64 < 2 || y % 64 < 2, n = ((x * 7919 + y * 104729) % 101) / 101; return e ? [70, 68, 66] : [128 + n * 26, 126 + n * 24, 120 + n * 22]; });
  const tar = picture(THREE, 128, 128, (x, y) => { const n = ((x * 7919 ^ y * 104729) % 113) / 113; return [42 + n * 30, 42 + n * 30, 44 + n * 30]; });

  // the prepared light: 16 x 6 x 40 cells, sky from above and a warm lamp every ten metres
  const gx = 16, gy = 6, gz = 40, cells = new Float32Array(gx * gy * gz * 4);
  for (let z = 0; z < gz; z++) for (let y = 0; y < gy; y++) for (let x = 0; x < gx; x++) { const i = (z * gy * gx + y * gx + x) * 4, px = (x + 0.5) / gx * 24 - 12, py = (y + 0.5) / gy * 9, pz = (z + 0.5) / gz * 80 - 70; let l = 0; for (let k = 0; k < 7; k++) { const q = (px + 5) ** 2 + (py - 5) ** 2 + (pz + 65 - k * 10) ** 2; l += 5 / (4 + q); } const s = 0.22 + 0.10 * py / 9; cells[i] = s * 0.8 + l * 1.0; cells[i + 1] = s * 0.95 + l * 0.72; cells[i + 2] = s * 1.25 + l * 0.38; cells[i + 3] = 1; }
  const table = new THREE.Data3DTexture(cells, gx, gy, gz); table.format = THREE.RGBAFormat; table.type = THREE.FloatType; table.minFilter = table.magFilter = THREE.LinearFilter; table.wrapS = table.wrapT = table.wrapR = THREE.ClampToEdgeWrapping; table.needsUpdate = true;
  const lit = (m) => { // our own way of lighting, spliced into three.js's material as the game does it
    m.userData.table = table; const before = m.onBeforeCompile;
    m.onBeforeCompile = (s, r) => { if (before) before.call(m, s, r); s.uniforms.ledgerTable = { value: table };
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 ledgerPos;').replace('#include <project_vertex>', '#include <project_vertex>\nledgerPos = (modelMatrix * vec4(transformed, 1.0)).xyz;');
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform mediump sampler3D ledgerTable;\nvarying vec3 ledgerPos;').replace('#include <lights_fragment_begin>', '#include <lights_fragment_begin>\nirradiance += texture(ledgerTable, (ledgerPos + vec3(12.0, 0.0, 70.0)) / vec3(24.0, 9.0, 80.0)).rgb * 3.0;'); };
    m.customProgramCacheKey = () => 'ledger-lit'; return m; };

  const M = { brick: lit(new THREE.MeshStandardMaterial({ map: brick, roughness: 0.92 })), stone: lit(new THREE.MeshStandardMaterial({ map: stone, roughness: 0.8 })), tar: lit(new THREE.MeshStandardMaterial({ map: tar, roughness: 0.35, metalness: 0.05 })), wood: lit(new THREE.MeshStandardMaterial({ color: 0xd8d4c8, roughness: 0.6 })), glass: lit(new THREE.MeshStandardMaterial({ color: 0x10141a, roughness: 0.08, metalness: 0.6 })), iron: lit(new THREE.MeshStandardMaterial({ color: 0x0b0c0d, roughness: 0.5, metalness: 0.4 })), lamp: new THREE.MeshBasicMaterial({ color: new THREE.Color(9, 6.2, 3.0) }), paint: lit(new THREE.MeshStandardMaterial({ color: 0x6b1f1c, roughness: 0.25, metalness: 0.3 })) };
  const box = (w, h, d, m, x, y, z, scale) => { const g = new THREE.BoxGeometry(w, h, d); if (scale) { const uv = g.attributes.uv, n = g.attributes.normal; for (let i = 0; i < uv.count; i++) { const nx = Math.abs(n.getX(i)), ny = Math.abs(n.getY(i)); uv.setXY(i, uv.getX(i) * (nx > 0.5 ? d : w) / scale, uv.getY(i) * (ny > 0.5 ? d : h) / scale); } } const o = new THREE.Mesh(g, m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; scene.add(o); o.updateMatrixWorld(); return o; };
  const ground = [box(8, 0.2, 90, M.tar, 0, -0.1, -28, 2), box(3, 0.3, 90, M.stone, -5.5, -0.02, -28, 1.2), box(3, 0.3, 90, M.stone, 5.5, -0.02, -28, 1.2)]; ground.forEach((g) => (g.castShadow = false));
  for (const side of [-1, 1]) for (let i = 0; i < houses; i++) {
    const h = 6 + R() * 3, z = 4 - i * 7; box(5, h, 6.8, M.brick, side * 9.5, h / 2, z, 2.2); box(5.2, 0.18, 6.9, M.stone, side * 9.5, h, z, 1.2);
    for (let f = 0; f < 2; f++) for (let k = 0; k < 2; k++) { const y = 1.7 + f * 2.7, wz = z - 1.7 + k * 3.4; box(0.08, 1.5, 1.0, M.glass, side * 7.0, y, wz); box(0.1, 0.06, 1.06, M.wood, side * 6.97, y, wz); box(0.1, 1.56, 0.05, M.wood, side * 6.97, y, wz); box(0.16, 0.1, 1.2, M.stone, side * 6.96, y - 0.8, wz, 1.2); }
    box(0.09, 2.1, 0.95, i % 2 ? M.paint : M.wood, side * 6.98, 1.15, z + 0.05); }
  const rail = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.012, 0.012, 1.0, 6), M.iron, 360); const mat = new THREE.Matrix4(); for (let i = 0; i < 360; i++) rail.setMatrixAt(i, mat.makeTranslation(4.15, 0.62, 5 - i * 0.12)); rail.castShadow = true; scene.add(rail); box(0.03, 0.03, 43, M.iron, 4.15, 1.1, -16.5);
  for (let k = 0; k < 7; k++) { const z = 5 - k * 10; box(0.09, 5, 0.09, M.iron, -4.3, 2.5, z); box(0.35, 0.22, 0.35, M.lamp, -4.3, 5.05, z).castShadow = false; }
  for (let k = 0; k < 6; k++) { const pts = []; for (let i = 0; i <= 24; i++) { const u = i / 24; pts.push(new THREE.Vector3(-7 + 14 * u, 6.4 - 1.1 * Math.sin(Math.PI * u), -4 - k * 9 + u)); } const w = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 40, 0.011, 5), M.iron); scene.add(w); }
  const car = new THREE.Group(); const c1 = box(1.65, 0.62, 4.1, M.paint, 0, 0.62, 0), c2 = box(1.45, 0.55, 2.0, M.glass, 0, 1.18, -0.1); car.add(c1, c2); for (const [x, z] of [[-0.75, 1.3], [0.75, 1.3], [-0.75, -1.3], [0.75, -1.3]]) { const w = new THREE.Mesh(new THREE.CylinderGeometry(0.31, 0.31, 0.2, 24), M.iron); w.rotation.z = Math.PI / 2; w.position.set(x, 0.31, z); w.castShadow = true; car.add(w); } scene.add(car);
  for (let i = 0; i < extra; i++) box(0.3, 0.3, 0.3, i % 2 ? M.brick : M.stone, -3.5 + (i % 8), 0.3 + Math.floor(i / 8) % 12 * 0.32, -6 - Math.floor(i / 96) * 0.8, 1);

  // people: one skin over a chain of 83 joints each, as many joints as our own people have
  const walkers = [];
  for (let p = 0; p < people; p++) {
    const rings = 60, seg = 24, g = new THREE.CylinderGeometry(0.2, 0.16, 1.72, seg, rings, false); g.translate(0, 0.86, 0); const pos = g.attributes.position, si = new Uint16Array(pos.count * 4), sw = new Float32Array(pos.count * 4);
    for (let i = 0; i < pos.count; i++) { const f = Math.max(0, Math.min(joints - 1.001, pos.getY(i) / 1.72 * (joints - 1))), a = Math.floor(f), t = f - a, w = 1 - 0.35 * Math.cos(pos.getY(i) * 9) ; pos.setX(i, pos.getX(i) * (0.75 + 0.25 * w)); si[i * 4] = a; si[i * 4 + 1] = a + 1; sw[i * 4] = 1 - t; sw[i * 4 + 1] = t; }
    g.setAttribute('skinIndex', new THREE.BufferAttribute(si, 4)); g.setAttribute('skinWeight', new THREE.BufferAttribute(sw, 4)); g.computeVertexNormals();
    const bones = []; for (let j = 0; j < joints; j++) { const b = new THREE.Bone(); b.position.y = j ? 1.72 / (joints - 1) : 0; if (j) bones[j - 1].add(b); bones.push(b); }
    const m = lit(new THREE.MeshStandardMaterial({ color: new THREE.Color().setHSL(0.05 + 0.1 * R(), 0.15 + 0.2 * R(), 0.2 + 0.2 * R()), roughness: 0.85 })); const body = new THREE.SkinnedMesh(g, m); body.add(bones[0]); body.bind(new THREE.Skeleton(bones)); body.castShadow = body.receiveShadow = true; body.frustumCulled = false; body.position.set((p % 2 ? 1 : -1) * (5 + R()), 0.13, 2 - p * 2.2); scene.add(body); walkers.push({ body, bones, phase: R() * 6, dir: p % 3 ? 1 : -1, z0: body.position.z }); }
  const sun = new THREE.DirectionalLight(new THREE.Color(1.0, 0.86, 0.66), 4.2); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); Object.assign(sun.shadow.camera, { left: -30, right: 30, top: 30, bottom: -30, near: 1, far: 120 }); sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.03; scene.add(sun, sun.target);
  const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 400);

  function update(t) { // seconds since the start; everything depends on t alone, so every machine draws the same picture
    for (const w of walkers) { w.body.position.z = w.z0 + w.dir * 1.35 * t; for (let j = 1; j < joints; j++) w.bones[j].rotation.set(Math.sin(t * 6 + w.phase + j * 0.08) * 0.006, 0, Math.cos(t * 3 + w.phase + j * 0.05) * 0.004); }
    car.position.set(1.7, 0, -34 + 11 * t); const h = 0.55 + t * 0.002; sun.position.set(18 * Math.cos(h), 34 * Math.sin(h) + 6, 14); sun.target.position.set(0, 0, -14); sun.target.updateMatrixWorld();
    camera.position.set(-2.1 + 0.25 * Math.sin(t * 1.3), 1.62 + 0.02 * Math.sin(t * 9), 8 - 1.4 * t); camera.rotation.set(-0.02, -0.06 + 0.10 * Math.sin(t * 0.8), 0); camera.updateMatrixWorld(); scene.updateMatrixWorld(); }
  return { scene, camera, update, walkers, materials: M };
}
