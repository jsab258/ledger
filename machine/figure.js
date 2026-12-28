// The grey figure in three.js: one skin for all, stretched to each person's bones; fingers and eyes included.
import * as THREE from 'three';
import { NJ, NP, J, PARENT, fk } from './skel.js';
import { qmul, qrot, qfromto, qnorm, qaxis } from './math.js';
const b64 = (s, T) => { const b = atob(s), u = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return new T(u.buffer); };
export const NF = 16; // numbers per hand: 4 fingers x (knuckle, middle, spread), thumb x (across, bend0, bend1, bend2)
let GEO = null;
function geo(body) {
  if (GEO) return GEO;
  const mk = (M, mirror) => {
    const g = new THREE.BufferGeometry(), p = Float32Array.from(b64(M.pos, Int16Array), x => x / 20000), n = Float32Array.from(b64(M.nor, Int8Array), x => x / 127); let tri = b64(M.tri, Uint16Array);
    if (mirror) { for (let i = 0; i < p.length; i += 3) { p[i] = -p[i]; n[i] = -n[i]; } tri = Uint16Array.from(tri); for (let i = 0; i < tri.length; i += 3) { const a = tri[i]; tri[i] = tri[i + 1]; tri[i + 1] = a; } }
    g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.BufferAttribute(n, 3)); g.setIndex(new THREE.BufferAttribute(tri, 1));
    g.setAttribute('skinIndex', new THREE.BufferAttribute(b64(M.si, Uint8Array), 4)); g.setAttribute('skinWeight', new THREE.BufferAttribute(Float32Array.from(b64(M.sw, Uint8Array), x => x / 255), 4)); return g;
  };
  const B = mk(body.body, false), tone = b64(body.body.tone, Uint8Array); GEO = { body: B, tone, handL: mk(body.hand, false), handR: mk(body.hand, true) }; return GEO;
}
const M4 = THREE.Matrix4, V3 = THREE.Vector3, Q4 = THREE.Quaternion;
export class Figure {
  constructor(data, off, opt = {}) {
    this.d = data; this.off = off; const G = geo(data), k = opt.tone ?? 1, group = this.group = new THREE.Group();
    const tones = (opt.tones || [.66, .50, .40, .24]).map(x => x * k), g = G.body.clone(), c = new Float32Array(G.tone.length * 3);
    for (let i = 0; i < G.tone.length; i++) { const v = G.tone[i] / 80, k0 = Math.min(2, Math.floor(v)), t = tones[k0] + (tones[k0 + 1] - tones[k0]) * (v - k0); c[3 * i] = t; c[3 * i + 1] = t; c[3 * i + 2] = t * 1.01; } g.setAttribute('color', new THREE.BufferAttribute(c, 3));
    const mat = new THREE.MeshLambertMaterial({ vertexColors: true }), skin = new THREE.MeshLambertMaterial({ color: new THREE.Color(tones[0], tones[0], tones[0]) });
    const bones = n => Array.from({ length: n }, () => { const b = new THREE.Bone(); b.matrixAutoUpdate = false; b.matrixWorldAutoUpdate = false; return b; });
    const mesh = (geom, m, n) => { const bs = bones(n), s = new THREE.SkinnedMesh(geom, m); s.skeleton = new THREE.Skeleton(bs, bs.map(() => new M4())); s.bindMode = 'detached'; s.bindMatrix.identity(); s.bindMatrixInverse.identity(); s.frustumCulled = false; s.castShadow = true; s.receiveShadow = true; group.add(s); return s; };
    this.body = mesh(g, mat, 25); this.hands = [mesh(G.handL, skin, 16), mesh(G.handR, skin, 16)];
    // eyes
    const eg = new THREE.SphereGeometry(.0128, 14, 10), ec = new Float32Array(eg.attributes.position.count * 3); for (let i = 0; i < ec.length / 3; i++) { const z = eg.attributes.position.getZ(i) / .0128, v = z > .86 ? .04 : .93; ec[3 * i] = ec[3 * i + 1] = ec[3 * i + 2] = v; } eg.setAttribute('color', new THREE.BufferAttribute(ec, 3));
    this.eyes = [0, 1].map(() => { const m = new THREE.Mesh(eg, new THREE.MeshLambertMaterial({ vertexColors: true })); m.matrixAutoUpdate = false; group.add(m); return m; });
    // how each bone of this person differs from the mean
    const rest = data.rest, mo = data.off, vlen = o => Math.hypot(o[0], o[1], o[2]), my = j => [off[3 * j], off[3 * j + 1], off[3 * j + 2]];
    this.pre = []; const child = { [J.LowerBack]: J.Spine, [J.Spine]: J.Spine1, [J.Neck]: J.Neck1, [J.Neck1]: J.Head }; for (const L of ['Left', 'Right']) { child[J[L + 'UpLeg']] = J[L + 'Leg']; child[J[L + 'Leg']] = J[L + 'Foot']; child[J[L + 'Foot']] = J[L + 'ToeBase']; child[J[L + 'Arm']] = J[L + 'ForeArm']; child[J[L + 'ForeArm']] = J[L + 'Hand']; }
    let H0 = 0, H1 = 0; for (const j of [J.LeftLeg, J.LeftFoot, J.Spine, J.Spine1, J.Neck1, J.Head]) { H0 += vlen(mo[j]); H1 += vlen(my(j)); } const all = this.size = H1 / H0, girth = (opt.girth ?? 1) * Math.pow(all, .8);
    for (let j = 0; j < NJ; j++) {
      const m = new M4(), c = child[j], T = new M4().makeRotationZ(-(data.bindZ?.[j] || 0)).multiply(new M4().makeTranslation(-rest[j][0], -rest[j][1], -rest[j][2]));
      if (c !== undefined) { const a = mo[c], b = my(c), la = vlen(a), lb = vlen(b), u = a.map(x => x / la), s = lb / la, q = qfromto(a, b), R = new M4().makeRotationFromQuaternion(new Q4(...q)); const e = s - girth; const S = new M4().set(girth + e * u[0] * u[0], e * u[0] * u[1], e * u[0] * u[2], 0, e * u[1] * u[0], girth + e * u[1] * u[1], e * u[1] * u[2], 0, e * u[2] * u[0], e * u[2] * u[1], girth + e * u[2] * u[2], 0, 0, 0, 0, 1); m.multiplyMatrices(R, S).multiply(T); }
      else if (j === J.Hips) { const w = my(J.LeftUpLeg)[0] / mo[J.LeftUpLeg][0]; m.makeScale((.5 * w + .5 * all) * (opt.girth ?? 1), all, all * (opt.girth ?? 1)).multiply(T); }
      else if (j === J.Spine1) { const a = my(J.LeftArm), b = mo[J.LeftArm]; m.makeScale(a[0] / b[0], a[1] / b[1] * .5 + all * .5, girth).multiply(T); }
      else m.makeScale(all, all, all).multiply(T);
      this.pre.push(m);
    }
    this.P = new Float64Array(3 * NJ); this.Q = new Float64Array(4 * NJ); this.rest = rest; this.hs = all;
    this.relaxed = relaxedHand();
  }
  // pose: Float32Array, frame t; f: Float32Array fingers (32 per frame) or null; e: eyes (2 per frame: turn, down) or null
  set(pose, t, f, e) {
    const { P, Q } = this; fk(this.off, pose, t * NP, P, Q);
    const A = new M4(), q = new Q4(), p = new V3(), one = new V3(1, 1, 1), B = this.body.skeleton.bones;
    for (let j = 0; j < NJ; j++) { q.set(Q[4 * j], Q[4 * j + 1], Q[4 * j + 2], Q[4 * j + 3]); p.set(P[3 * j], P[3 * j + 1], P[3 * j + 2]); A.compose(p, q, one); B[j].matrixWorld.multiplyMatrices(A, this.pre[j]); }
    for (const [i, L, sg] of [[23, 'Left', 1], [24, 'Right', -1]]) {
      const j = J[L + 'ForeArm'], h = J[L + 'Hand'], a = t * NP + 3 + 4 * h, x = pose[a], w = pose[a + 3], roll = 2 * Math.atan2(x, w), r = Math.atan2(Math.sin(roll), Math.cos(roll)) * .85, tw = [Math.sin(r / 2), 0, 0, Math.cos(r / 2)], Qj = qmul([Q[4 * j], Q[4 * j + 1], Q[4 * j + 2], Q[4 * j + 3]], tw);
      q.set(...Qj); p.set(P[3 * j], P[3 * j + 1], P[3 * j + 2]); A.compose(p, q, one); B[i].matrixWorld.multiplyMatrices(A, this.pre[j]);
      // hand
      const hb = this.hands[sg > 0 ? 0 : 1].skeleton.bones, s = this.hs, H = new M4(); q.set(Q[4 * h], Q[4 * h + 1], Q[4 * h + 2], Q[4 * h + 3]); p.set(P[3 * h], P[3 * h + 1], P[3 * h + 2]); H.compose(p, q, new V3(s, s, s));
      const F = f ? f.subarray(t * 2 * NF + (sg > 0 ? 0 : NF), t * 2 * NF + (sg > 0 ? NF : 2 * NF)) : this.relaxed; handBones(this.d, F, sg, H, hb);
    }
    const hj = J.Head, H = new M4(); q.set(Q[4 * hj], Q[4 * hj + 1], Q[4 * hj + 2], Q[4 * hj + 3]); p.set(P[3 * hj], P[3 * hj + 1], P[3 * hj + 2]); H.compose(p, q, new V3(this.hs, this.hs, this.hs)); const hc = this.d.headCentre, hr = this.rest[hj], yaw = e ? e[2 * t] : 0, pit = e ? e[2 * t + 1] : 0;
    [1, -1].forEach((sg, i) => { const m = new M4().makeTranslation(sg * .031, hc[1] - hr[1] + .006, hc[2] - hr[2] + .0835), r = new M4().makeRotationFromEuler(new THREE.Euler(pit, yaw, 0, 'YXZ')); this.eyes[i].matrix.multiplyMatrices(H, m).multiply(r); this.eyes[i].matrixWorldNeedsUpdate = true; });
  }
}
export const relaxedHand = () => { const f = new Float32Array(NF); [[.42, .62, .02], [.5, .7, 0], [.56, .74, -.02], [.6, .74, -.06]].forEach((a, i) => f.set(a, 3 * i)); f.set([.35, .1, .2, .25], 12); return f; };
// the 15 finger bones and the palm of one hand. F: 16 numbers; sg +1 left, -1 right
export function handBones(d, F, sg, H, out) {
  const T = new M4(), R = new M4(), A = new M4();
  out[0].matrixWorld.copy(H);
  let b = 1;
  for (let i = 0; i < 5; i++) {
    const f = i < 4 ? d.fingers[i] : d.thumb, thumb = i === 4;
    const dir = thumb ? f.d : [1, 0, 0]; let k = f.k; const L = new M4().copy(H);
    let done = 0; // length along the finger already gone
    for (let s = 0; s < 3; s++) {
      const kn = s === 0 ? k : [k[0] + dir[0] * done, k[1] + dir[1] * done, k[2] + dir[2] * done];
      const j0 = [sg * kn[0], kn[1], kn[2]];
      let q;
      if (!thumb) { const fl = s === 0 ? F[3 * i] : s === 1 ? F[3 * i + 1] : F[3 * i + 1] * .62, sp = s === 0 ? F[3 * i + 2] : 0; q = qmul(qaxis([0, 1, 0], -sg * sp), qaxis([0, 0, 1], -sg * fl)); }
      else { const ax = F[12], b0 = F[13], b1 = F[14], b2 = F[15]; // across the palm: turn about the length of the hand; bends: about an axis square to thumb and nail
        const nail = [sg * .35, .55, .76], th = [sg * dir[0], dir[1], dir[2]]; let axis = [th[1] * nail[2] - th[2] * nail[1], th[2] * nail[0] - th[0] * nail[2], th[0] * nail[1] - th[1] * nail[0]];
        q = s === 0 ? qmul(qaxis([1, 0, 0], ax), qaxis(axis, -b0)) : qaxis(axis, -(s === 1 ? b1 : b2)); }
      // turn about j0 in the finger's own running frame
      T.makeTranslation(j0[0], j0[1], j0[2]); R.makeRotationFromQuaternion(new Q4(q[0], q[1], q[2], q[3])); A.makeTranslation(-j0[0], -j0[1], -j0[2]);
      L.multiply(T).multiply(R).multiply(A); out[b++].matrixWorld.copy(L); done += f.l[s];
    }
  }
}
