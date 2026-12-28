// second.js - a second skeleton, made to be awkward: other proportions, bones inside bones, every bone with its own axes (y along the bone, as Mixamo and Blender write them),
// centimetres, names of another house, resting with the arms out. It knows nothing of the walker; src/rig.js reads it.
import * as THREE from 'three';
import { makeBody, J, NJ, NAMES, PARENT } from './body.js'; import { bindPose, makeSkin, handSticks } from './figure.js'; import { stick } from './scene.js'; import { TABLE } from './rig.js';
export function second(o = {}) {
  const body = makeBody({ height: 1.93, legs: 1.09, arms: 1.10, shoulderWidth: 0.097, hipWidth: 0.044, ...(o.body || {}) }), pose = o.pose || bindPose(body), T = TABLE.mixamo, root = new THREE.Group(), cm = 0.01, bones = [], kid = NAMES.map((n, j) => { const c = [3, 7, 12, 17, 21].includes(PARENT.indexOf(j)) && j === 0 ? 1 : PARENT.indexOf(j); return j === J.pelvis ? J.spine : j === J.chest ? J.neck : c; });
  const wp = j => new THREE.Vector3(pose.P[3 * j], pose.P[3 * j + 1], pose.P[3 * j + 2]), wq = [], extra = (j, f) => wp(j).add(new THREE.Vector3(...f).applyQuaternion(new THREE.Quaternion(...pose.Q.slice(4 * j, 4 * j + 4))));
  for (let j = 0; j < NJ; j++) {                                    // y along the bone, z as near to the front as may be
    const k = kid[j], a = wp(j), b = k > 0 ? wp(k) : extra(j, j === J.toeL || j === J.toeR ? [0, 0, 0.07] : j === J.crown ? [0, 0.1, 0] : [0, -0.08, 0]), y = b.sub(a).normalize(), f = Math.abs(y.z) > 0.8 ? new THREE.Vector3(0, 1, 0) : new THREE.Vector3(0, 0, 1), x = new THREE.Vector3().crossVectors(y, f).normalize(), z = new THREE.Vector3().crossVectors(x, y); wq[j] = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z));
  }
  const arma = new THREE.Group(); arma.name = 'Armature'; arma.scale.setScalar(cm); root.add(arma);
  for (let j = 0; j < NJ; j++) {
    const b = new THREE.Bone(), p = PARENT[j]; b.name = 'mixamorig:' + (T[NAMES[j]] || { fingL: 'LeftHandMiddle1', fingR: 'RightHandMiddle1', crown: 'HeadTop_End' }[NAMES[j]]); bones.push(b);
    if (p < 0) { arma.add(b); b.position.copy(wp(j)).divideScalar(cm); b.quaternion.copy(wq[j]); } else { bones[p].add(b); const qi = wq[p].clone().invert(); b.position.copy(wp(j).sub(wp(p)).applyQuaternion(qi).divideScalar(cm)); b.quaternion.copy(qi.multiply(wq[j])); }
  }
  root.updateMatrixWorld(true);
  if (o.skin !== false) {
    const S = makeSkin(body, o.build || {}, o.cell), g = new THREE.BufferGeometry(), at = (n, a, k) => g.setAttribute(n, new THREE.BufferAttribute(a, k)); at('position', S.pos, 3); at('normal', S.nor, 3); at('skinIndex', S.si, 4); at('skinWeight', S.sw, 4); g.setIndex(new THREE.BufferAttribute(S.idx, 1));
    const m = new THREE.SkinnedMesh(g, new THREE.MeshStandardMaterial({ color: o.color || 0x8d99a6, roughness: 0.86 })); m.frustumCulled = false; m.castShadow = m.receiveShadow = true; m.bindMode = 'detached'; m.bind(new THREE.Skeleton(bones, bones.map(b => b.matrixWorld.clone().invert())), new THREE.Matrix4()); root.add(m); for (const [e, jh] of [[1, J.handL], [-1, J.handR]]) for (const k of handSticks(body, e)) { const j = jh + k.j, h = new THREE.Mesh(stick(k), m.material), M = bones[j].matrixWorld.clone().invert().multiply(new THREE.Matrix4().compose(wp(j), new THREE.Quaternion(...pose.Q.slice(4 * j, 4 * j + 4)), new THREE.Vector3(1, 1, 1))); h.matrixAutoUpdate = false; h.matrix.copy(M); h.castShadow = true; h.frustumCulled = false; bones[j].add(h); }
    root.userData.mesh = m; root.userData.body = body;
  }
  return root;
}
/** the same skeleton resting as a T */
export function tPose(body) { const { P, Q } = bindPose(body), A = (a, b, r) => { for (let j = a; j <= b; j++) { Q[4 * j] = 0; Q[4 * j + 1] = 0; Q[4 * j + 2] = Math.sin(r / 2); Q[4 * j + 3] = Math.cos(r / 2); } }; A(J.armL, J.fingL, Math.PI / 2); A(J.armR, J.fingR, -Math.PI / 2); for (let j = 1; j < NJ; j++) { const p = PARENT[j], q = new THREE.Quaternion(Q[4 * p], Q[4 * p + 1], Q[4 * p + 2], Q[4 * p + 3]), v = new THREE.Vector3(body.off[3 * j], body.off[3 * j + 1], body.off[3 * j + 2]).applyQuaternion(q); P[3 * j] = P[3 * p] + v.x; P[3 * j + 1] = P[3 * p + 1] + v.y; P[3 * j + 2] = P[3 * p + 2] + v.z; } return { P, Q }; }
