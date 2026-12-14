// Pedestrians: a coat, a head, two legs and sometimes an umbrella, drawn as a few instanced shapes.
import * as THREE from 'three';
import { Geo, lit } from './core.js';

const COATS = [0x2a2f3a, 0x4a2a22, 0x1f3a2c, 0x5a5346, 0x30303a, 0x6a3a2a];
export function buildPeople(X, peds) {
  const n = peds.length, group = new THREE.Group(); X.scene.add(group);
  const body = new Geo(); body.box(0, 1.12, 0, 0.44, 0.62, 0.26, [1, 1, 1]); body.box(0, 0.86, 0, 0.42, 0.2, 0.25, [0.9, 0.9, 0.9]);
  body.box(-0.26, 1.08, 0, 0.1, 0.56, 0.12, [0.95, 0.95, 0.95]); body.box(0.26, 1.08, 0, 0.1, 0.56, 0.12, [0.95, 0.95, 0.95]);
  const head = new Geo(); head.cyl(0, 1.46, 0, 0.1, 1.66, 0.105, 8, [0.62, 0.46, 0.37]); head.cyl(0, 1.62, -0.01, 0.112, 1.72, 0.08, 8, [0.14, 0.1, 0.08]);
  const leg = new Geo(); leg.box(0, -0.39, 0, 0.15, 0.78, 0.17, [0.07, 0.07, 0.09]);
  const umb = new Geo(); umb.cyl(0, 0, 0, 0.58, 0.2, 0.03, 10, [0.9, 0.9, 0.9]); umb.cyl(0, -0.75, 0, 0.012, 0.0, 0.012, 4, [0.2, 0.2, 0.2], false);
  const mat = () => lit(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.85 }), { key: 'ped' });
  const mk = (g, count) => { const m = new THREE.InstancedMesh(g.build(), mat(), count); m.castShadow = true; m.frustumCulled = false; group.add(m); return m; };
  const mBody = mk(body, n), mHead = mk(head, n), mLeg = mk(leg, n * 2), mUmb = mk(umb, n);
  const c = new THREE.Color(); peds.forEach((p, i) => { c.setHex(COATS[p.coat % COATS.length]); mBody.setColorAt(i, c); c.setHex([0x1a1a1e, 0x5a1414, 0x14305a, 0x2a2a2a][p.coat % 4]); mUmb.setColorAt(i, c); });
  mBody.instanceColor.needsUpdate = true; mUmb.instanceColor.needsUpdate = true;
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), v = new THREE.Vector3(), s = new THREE.Vector3(), l4 = new THREE.Matrix4(), zero = new THREE.Matrix4().makeScale(0, 0, 0);
  return {
    update(dt, raining) {
      peds.forEach((p, i) => {
        const sp = p.moving === 2 ? 2.4 : p.moving ? 1 : 0; p.phase += dt * sp * 6.2 * (p.speed / 1.3);
        const sw = Math.sin(p.phase) * 0.5 * Math.min(1, sp), bob = Math.abs(Math.cos(p.phase)) * 0.025 * Math.min(1, sp);
        e.set(0, p.yaw, 0); q.setFromEuler(e); v.set(p.x, p.y + bob, p.z); s.set(p.build, p.build, p.build); m4.compose(v, q, s);
        mBody.setMatrixAt(i, m4); mHead.setMatrixAt(i, m4);
        for (let k = 0; k < 2; k++) { e.set(k ? sw : -sw, 0, 0); q.setFromEuler(e); v.set(k ? 0.1 : -0.1, 0.78, 0); s.set(1, 1, 1); l4.compose(v, q, s); l4.premultiply(m4); mLeg.setMatrixAt(i * 2 + k, l4); }
        if (p.umbrella && raining) { e.set(0.1, 0, 0.06); q.setFromEuler(e); v.set(0.08, 1.98, 0.05); s.set(1, 1, 1); l4.compose(v, q, s); l4.premultiply(m4); mUmb.setMatrixAt(i, l4); } else mUmb.setMatrixAt(i, zero);
      });
      mBody.instanceMatrix.needsUpdate = mHead.instanceMatrix.needsUpdate = mLeg.instanceMatrix.needsUpdate = mUmb.instanceMatrix.needsUpdate = true;
    },
  };
}
