// Plain grey things.
import * as THREE from 'three';
const mat = v => new THREE.MeshLambertMaterial({ color: new THREE.Color(v, v, v) });
export function makeThing(t) {
  const g = new THREE.Group(), box = (w, h, d, x, y, z, v) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat(v)); m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; g.add(m); return m; };
  if (t.kind === 'box') box(...(t.size || [.4, .3, .3]), 0, 0, 0, t.tone ?? .62);
  if (t.kind === 'money') { box(.155, .004, .075, 0, 0, 0, .93); box(.05, .0045, .0755, 0, 0, 0, .8); }
  if (t.at) { g.position.set(...t.at); if (t.yaw) g.rotation.y = t.yaw; }
  return g;
}
