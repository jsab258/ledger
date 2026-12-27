// The stage: one light set, one shadow, samples gathered into one picture.
import * as THREE from './three.module.min.js'; import { target, Pass, turnLight, dataTex } from './lib.js'; import * as G from './glsl.js';
const u = v => ({ value: v }); const V3 = THREE.Vector3;
export class Stage {
  constructor(r, { shadow = 2048 } = {}) {
    this.r = r; r.autoClear = false; r.outputColorSpace = THREE.LinearSRGBColorSpace; this.ns = shadow; this.shadow = target(shadow, shadow, { type: THREE.FloatType, format: THREE.RedFormat, depthBuffer: true }); this.parts = []; this.guests = [];
    const black = dataTex(new Float32Array([.02, .02, .02, 1]), 1, 1, THREE.RGBAFormat, THREE.FloatType);
    this.U = { uVP: u(new THREE.Matrix4()), uEye: u(new V3()), uLw: u(Array.from({ length: 9 }, () => new V3())), uKeyC: u(new THREE.Vector4()), uKeyP: u(new V3()), uKeyD: u(new V3(0, -1, 0)), uKeyX: u(new V3()), uKeyY: u(new V3()), uShM: u(new THREE.Matrix4()), uShK: u(new THREE.Vector4()), tSh: u(this.shadow.texture), uEnv: u(black), uEnvK: u(new THREE.Vector4(0, 1, 0, 0)), uSeed: u(new THREE.Vector4()) };
    this.final = new Pass(G.FINAL_F, { tIm: u(null), uTone: u(new THREE.Vector4(1, 1, 1, .012)), uWhite: u(new V3(1, 1, 1)), uSeed: this.U.uSeed }); this.scene = new THREE.Scene(); this.cast = new THREE.Scene(); this.cam0 = new THREE.Camera(); this.scene.matrixWorldAutoUpdate = this.cast.matrixWorldAutoUpdate = false; this.centre = new V3(0, .92, 0);
    this.copy = new Pass(G.HEAD + `in vec2 q; uniform sampler2D tIm; uniform float uW; out vec4 o; bool bad(vec3 c){return any(isnan(c))||any(isinf(c));} void main(){ ivec2 p=ivec2(gl_FragCoord.xy); vec3 c=texelFetch(tIm,p,0).rgb; if(bad(c)){ c=texelFetch(tIm,ivec2(max(p.x-1,0),p.y),0).rgb; if(bad(c)) c=vec3(0.); } c=clamp(c,vec3(0.),vec3(60.)); float w=1./(1.+uW*dot(c,vec3(.3,.6,.1))); o=vec4(c*w,w); }`, { tIm: u(null), uW: u(1) }, { blending: THREE.CustomBlending, blendEquation: THREE.AddEquation, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor });
  }
  add(part, frag, uniforms = {}) {
    const U = { ...this.U, ...part.u, ...uniforms }, m = new THREE.RawShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader: G.VERT, fragmentShader: frag, uniforms: U, side: THREE.DoubleSide, blending: THREE.NoBlending }), me = new THREE.Mesh(part.geo, m); me.frustumCulled = false; this.scene.add(me);
    const c = new THREE.RawShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader: G.VERT, fragmentShader: G.CAST_F, uniforms: { ...U, uVP: this.U.uShM, uCast: u(1) }, side: THREE.DoubleSide, blending: THREE.NoBlending }), mc = new THREE.Mesh(part.geo, c); mc.frustumCulled = false; this.cast.add(mc); this.parts.push(part); return m;
  }
  size(w, h, samples = 0) { if (this.w === w && this.h === h) return; this.w = w; this.h = h; this.one?.dispose(); this.sum?.dispose(); this.one = target(w, h, { depthBuffer: true, samples }); this.sum = target(w, h, { type: THREE.FloatType }); }
  // light: {sh: 27 numbers, key: {pos, dir, colour, width, kind}, exposure, contrast, saturation}
  light(L) {
    const fill = L.fill || 1; if (fill !== 1) L = { ...L, sh: Array.from(L.sh, x => x * fill) }; this.L = L; const U = this.U; U.uEnvK.value.y = fill; for (let i = 0; i < 9; i++) U.uLw.value[i].set(L.sh[i * 3], L.sh[i * 3 + 1], L.sh[i * 3 + 2]); const k = L.key; if (!k) { U.uKeyC.value.set(0, 0, 0, 0); return; }
    U.uKeyC.value.set(...k.colour, k.kind === 'lamp' ? 2 : 1); this.aim();
  }
  aim() {
    const k = this.L.key, U = this.U; if (!k) return; const c = this.centre, R = 1.18, p = new V3(...k.pos); const d = k.kind === 'lamp' ? c.clone().sub(p).normalize() : new V3(...k.pos).normalize().negate(); if (k.kind !== 'lamp') p.copy(c).addScaledVector(d, -4); const x = new V3().crossVectors(new V3(0, 1, 0), d).normalize(), y = new V3().crossVectors(d, x); const dist = p.distanceTo(c);
    U.uKeyP.value.copy(p); U.uKeyD.value.copy(d); U.uKeyX.value.copy(x); U.uKeyY.value.copy(y); const s = k.kind === 'lamp' ? dist / (R * 1.06) : 1 / R; const view = new THREE.Matrix4().set(x.x, x.y, x.z, -x.dot(p), y.x, y.y, y.z, -y.dot(p), d.x, d.y, d.z, -d.dot(p), 0, 0, 0, 1); const a = Math.max(dist - 1.6, .1), b = dist + 1.8; const P = new THREE.Matrix4(); if (k.kind === 'lamp') P.set(s, 0, 0, 0, 0, s, 0, 0, 0, 0, (b + a) / (b - a), -2 * a * b / (b - a), 0, 0, 1, 0); else P.set(s, 0, 0, 0, 0, s, 0, 0, 0, 0, 2 / (b - a), -(b + a) / (b - a), 0, 0, 0, 1);
    U.uShM.value.multiplyMatrices(P, view); U.uShK.value.set(1 / this.ns, k.width, 2 * R, k.kind === 'lamp' ? (k.at || dist) ** 2 : 1); if (k.kind === 'lamp') U.uShK.value.z = 2 * dist / s;
  }
  // the light as each part feels it, in the walker's own frame
  turn(heading) { const L = turnLight(this.L.sh, heading); for (const p of this.parts) for (let i = 0; i < 9; i++) p.u.uL.value[i].set(L[i * 3], L[i * 3 + 1], L[i * 3 + 2]); }
  shade() { for (const g of this.guests) g.prepare(); if (!this.L.key) return; const r = this.r; r.setRenderTarget(this.shadow); r.setClearColor(0xffffff, 1); const g = r.getContext(); r.clear(true, true); g.clearBufferfv(g.COLOR, 0, [1e6, 0, 0, 1]); r.render(this.cast, this.cam0); for (const g of this.guests) g.cast(); }
  begin() { this.n = 0; }
  // an open lens: the eye wanders over its disc, what lies at the distance in focus stays where it is. focus: [distance, width of the opening] in metres
  lens(cam, a, b) { const [f, wide] = this.focus, r = wide / 2 * Math.sqrt(a), x = r * Math.cos(6.2832 * b), y = r * Math.sin(6.2832 * b), c = cam.clone(false), P = c.projectionMatrix.copy(cam.projectionMatrix), e = cam.matrixWorld.elements; P.elements[8] -= P.elements[0] * x / f; P.elements[9] -= P.elements[5] * y / f; c.projectionMatrixInverse.copy(P).invert(); c.matrixWorld.copy(cam.matrixWorld); for (let k = 0; k < 3; k++) c.matrixWorld.elements[12 + k] += e[k] * x + e[4 + k] * y; c.matrixWorldInverse.copy(c.matrixWorld).invert(); c.position.setFromMatrixPosition(c.matrixWorld); return c; }
  sample(cam, jitter = true) {
    const r = this.r, U = this.U, i = this.n++; const h = (b, q) => { let f = 1, x = 0; q++; while (q > 0) { f /= b; x += f * (q % b); q = Math.floor(q / b); } return x; }; const tent = u => 1.2 * (u < .5 ? Math.sqrt(2 * u) - 1 : 1 - Math.sqrt(2 - 2 * u)), jx = jitter ? tent(h(2, i)) : 0, jy = jitter ? tent(h(3, i)) : 0;      /* a lens spreads every point over more than one dot: no stairs along dark cloth before a bright sky */ const eye = jitter && this.focus ? this.lens(cam, h(5, i), h(7, i)) : cam; const P = eye.projectionMatrix.clone(); P.elements[8] += 2 * jx / this.w; P.elements[9] += 2 * jy / this.h; U.uVP.value.multiplyMatrices(P, eye.matrixWorldInverse); U.uEye.value.setFromMatrixPosition(eye.matrixWorld); U.uSeed.value.set((i * .61803) % 1, (i * .7548) % 1, (i * .5698) % 1, (i * .3247 + .1) % 1);
    for (const g of this.guests) g.before(i); r.setRenderTarget(this.one); r.setClearColor(0x000000, 1); r.clear(true, true); this.back?.(cam); r.render(this.scene, this.cam0); for (const g of this.guests) g.draw(eye); if (jitter) { r.setRenderTarget(this.sum); if (i === 0) { r.setClearColor(0, 0); r.clear(true, false); } this.copy.m.uniforms.tIm.value = this.one.texture; this.copy.m.uniforms.uW.value = this.L.exposure; r.render(this.copy.s, this.copy.c); }
  }
  show(to = null, from = null) { const f = this.final.m.uniforms, L = this.L; f.tIm.value = from || (this.n ? this.sum.texture : this.one.texture); f.uTone.value.set(L.exposure * (this.ev || 1), L.contrast, L.saturation, L.grain ?? .012); f.uWhite.value.set(...(L.white || [1, 1, 1])); this.final.run(this.r, to); }
}
