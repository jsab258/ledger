// The head of the other session (branch exp/human-1), worn as it is: its own skin, eyes and hair, our light, our shadow, his neck.
import * as THREE from './three.module.min.js'; import { Man } from './head/man.js'; import { Life } from './head/life.js';
const TAN = .86;                                                            // forty years on the quay: his skin takes a little of the light away
const M4 = THREE.Matrix4, V3 = THREE.Vector3, V4 = THREE.Vector4;
const DIRS = Array.from({ length: 24 }, (_, i) => { const y = 1 - (2 * i + 1) / 24, r = Math.sqrt(1 - y * y), t = i * 2.399963; return new V3(r * Math.cos(t), y, r * Math.sin(t)); });
const basis = d => [.282095, .488603 * d.y, .488603 * d.z, .488603 * d.x, 1.092548 * d.x * d.y, 1.092548 * d.y * d.z, .315392 * (3 * d.z * d.z - 1), 1.092548 * d.x * d.z, .546274 * (d.x * d.x - d.y * d.y)];
const FIT = (() => { const A = DIRS.map(basis), N = Array.from({ length: 9 }, (_, i) => [...Array.from({ length: 9 }, (_, j) => A.reduce((s, r) => s + r[i] * r[j], 0)), ...A.map(r => r[i])]); for (let i = 0; i < 9; i++) { let p = i; for (let j = i; j < 9; j++) if (Math.abs(N[j][i]) > Math.abs(N[p][i])) p = j;[N[i], N[p]] = [N[p], N[i]]; const k = N[i][i]; for (let c = 0; c < 33; c++) N[i][c] /= k; for (let j = 0; j < 9; j++) if (j !== i) { const f = N[j][i]; for (let c = 0; c < 33; c++) N[j][c] -= f * N[i][c]; } } return N.map(r => r.slice(9)); })();
const row = (B, k, m) => m.set(B[k * 12], B[k * 12 + 1], B[k * 12 + 2], B[k * 12 + 3], B[k * 12 + 4], B[k * 12 + 5], B[k * 12 + 6], B[k * 12 + 7], B[k * 12 + 8], B[k * 12 + 9], B[k * 12 + 10], B[k * 12 + 11], 0, 0, 0, 1);
export class Head {
  static async make(r, st, bones, o = {}) {
    const h = new Head(), auto = r.info.autoReset, m = h.m = new Man(r, { sheet: o.sheet ?? 1024, shadow: st.ns, samples: 0 }); h.r = r; h.st = st; r.info.autoReset = auto; m.L = {}; m.addp = { c: new THREE.Camera() }; m.now = {}; m.turnSky = () => h.sky(); m.U.uHI = { value: new M4() }; await m.load('./head/', o.tick);
    m.U.tSh.value = st.shadow.texture; m.U.uEnvK = m.U.uEnvK; const e = m.meta.eye.centres; h.A = new M4().makeTranslation(-(e[0][0] + e[1][0]) / 2, o.eyes[1] - (e[0][1] + e[1][1]) / 2 + (o.up ?? 0), o.eyes[2] - (e[0][2] + e[1][2]) / 2 + (o.fore ?? 0)); h.kh = bones.indexOf('c_head'); h.kb = bones.indexOf('c_spine3');
    h.Mb = new M4(); h.Mw = new M4(); h.In = new M4(); h.life = new Life(o.seed ?? 58); m.scene.matrixWorldAutoUpdate = m.dark.matrixWorldAutoUpdate = m.sheetScene.matrixWorldAutoUpdate = false; h.quiet = false; st.guests.push(h); return h;
  }
  // B: the bones as they stand in the world; mood: seconds of his own life (blinks, small looks)
  pose(B, t = 0, still = .5) {
    const m = this.m, L = this.life; if (t < L.t) this.life = new Life(58); this.life.step(Math.max(t - this.life.t, 0)); const l = this.life; m.w = { ...l.w }; m.open = l.wide; m.pose([0, 0, 0], l.gaze); m.breathe?.(l.breath);
    row(B, this.kb, this.Mb).multiply(this.A); row(B, this.kh, this.Mw); const turn = new M4().makeRotationFromEuler(new THREE.Euler(-l.head[1] * still, l.head[0] * still, -l.head[2] * still, 'YXZ')), j = m.meta.head; const pivot = new M4().makeTranslation(...j).multiply(turn).multiply(new M4().makeTranslation(-j[0], -j[1], -j[2])); this.Mw.multiply(this.A).multiply(pivot);
    this.In.copy(this.Mb).invert(); m.head.multiplyMatrices(this.In, this.Mw); m.U.uHI.value.copy(m.head).invert(); this.centre = new V3(0, .27, .03).applyMatrix4(this.Mw); this.dirtySheet = true;
  }
  sky() { const m = this.m, sh = this.st.L.sh, go = (M, out) => { const e = new V3(), v = DIRS.map(d => { e.copy(d).transformDirection(M); const y = basis(e), q = [0, 0, 0]; for (let i = 0; i < 9; i++) for (let j = 0; j < 3; j++) q[j] += sh[i * 3 + j] * y[i]; return q; }); for (let i = 0; i < 9; i++) { const q = [0, 0, 0]; for (let d = 0; d < 24; d++) for (let j = 0; j < 3; j++) q[j] += FIT[i][d] * v[d][j] * TAN; out[i].set(...q); } }; go(this.Mb, m.U.uLb.value); go(this.Mw, m.U.uLh.value); }
  prepare() {
    const m = this.m, U = m.U, S = this.st.U, I = this.In, key = S.uKeyC.value; m.L = { key: key.w > 0 ? { pos: [0, 0, 0] } : null, turn: 0, sky: 1 }; U.uEnv.value = S.uEnv.value; U.uEnvK.value.set(-Math.atan2(this.Mb.elements[8], this.Mb.elements[10]), S.uEnvK.value.y * TAN, 0, 0);
    if (key.w > 0) { U.uKeyP.value.copy(S.uKeyP.value).applyMatrix4(I); for (const k of ['uKeyD', 'uKeyX', 'uKeyY']) U[k].value.copy(S[k].value).transformDirection(I); U.uShM.value.multiplyMatrices(S.uShM.value, this.Mb); const K = S.uShK.value; U.uShK.value.set(K.x, K.y, K.z, m.hairReady ? 1 : 0); let f = TAN; if (key.w > 1.5) f = TAN * K.w / S.uKeyP.value.distanceToSquared(this.centre); U.uKeyC.value.set(key.x * f, key.y * f, key.z * f, key.w); } else U.uKeyC.value.set(0, 0, 0, 0);
    // from a step away the hairs lie softly over each other: thrown dice would make sand of them
    const far = S.uEye.value.distanceTo(this.centre) > 1.3; for (const h of m.hairs) if (h.far) h.material = far ? h.far : h.near;
    m.bend(); }
  cast() { this.r.render(this.m.dark, this.st.cam0); }                  // his shadow is thrown with the clothes'
  // light in the hair and under the skin, once for each still
  before(i) { const m = this.m, U = m.U, r = this.r, st = this.st; U.uSeed.value.copy(st.U.uSeed.value); U.uSeed.value.w = i; if (i === 0) m.hairLight?.(0); if (i % 4) return; r.setRenderTarget(m.sheets[0]); r.setClearColor(0, 0); r.clear(); r.render(m.sheetScene, st.cam0); const mm = m.meta.mm, sg = [.43, .62, 1.2, 2.35]; let src = m.sheets[0]; for (let k = 0; k < 4; k++) { const dst = m.sheets[k + 1], t = m.tmp[k > 1 ? 1 : 0], s = sg[k] / mm / 1024, b = m.blur.m.uniforms; b.tIn.value = src.texture; b.uD.value.set(s, 0); m.blur.run(r, t); b.tIn.value = t.texture; b.uD.value.set(0, s); m.blur.run(r, dst); src = dst; } }
  draw(cam) { const U = this.m.U, S = this.st.U; U.uVP.value.multiplyMatrices(S.uVP.value, this.Mb); U.uEye.value.copy(S.uEye.value).applyMatrix4(this.In); if (U.uPix) U.uPix.value = 2 * Math.tan(cam.fov * Math.PI / 360) / this.st.h; U.uRes.value.set(this.st.w, this.st.h); this.r.render(this.m.scene, this.st.cam0); }
}
