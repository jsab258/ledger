// Reading the box of numbers, and small helpers round three.js.
import * as THREE from './three.module.min.js';
const TYPES = { float32: Float32Array, float16: Uint16Array, uint16: Uint16Array, uint32: Uint32Array, uint8: Uint8Array, int16: Int16Array, int8: Int8Array };
export async function readBox(url, tick) {
  const r = await fetch(url); const buf = await grab(r, tick); const h = new DataView(buf).getUint32(4, true);
  const j = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 8, h))), base = 8 + h, box = { meta: j.meta, raw: {}, info: j.arrays };
  for (const [n, a] of Object.entries(j.arrays)) box.raw[n] = new TYPES[a.t](buf, base + a.o, a.n);
  // the plain numbers behind a squeezed array
  box.get = n => { const a = j.arrays[n], x = box.raw[n]; if (a.lo !== undefined) { const m = a.t === 'uint16' ? 65535 : 255, k = (a.hi - a.lo) / m, o = new Float32Array(a.n); for (let i = 0; i < a.n; i++) o[i] = a.lo + x[i] * k; return o; } if (a.k !== undefined) { const o = new Float32Array(a.n); for (let i = 0; i < a.n; i++) o[i] = x[i] * a.k; return o; } return x; };
  box.shape = n => j.arrays[n].s; return box;
}
export async function grab(r, tick) {
  if (!r.ok) throw new Error(r.url + ' ' + r.status); if (!r.body || !tick) return r.arrayBuffer();
  const rd = r.body.getReader(), parts = []; let n = 0; for (;;) { const { done, value } = await rd.read(); if (done) break; parts.push(value); n += value.length; tick(value.length); }
  const o = new Uint8Array(n); let k = 0; for (const p of parts) { o.set(p, k); k += p.length; } return o.buffer;
}
export async function image(url, tick) { const b = await grab(await fetch(url), tick); return createImageBitmap(new Blob([b]), { imageOrientation: 'flipY', premultiplyAlpha: 'none', colorSpaceConversion: 'none' }); }
export function dataTex(arr, w, h, format, type, filter = THREE.NearestFilter) { const t = new THREE.DataTexture(arr, w, h, format, type); t.minFilter = t.magFilter = filter; t.generateMipmaps = false; t.needsUpdate = true; return t; }
export const W = 256;                                   // every per-point table is 256 wide
export function table(arr, comps, n, type = THREE.FloatType) { const h = Math.ceil(n / W), o = new Float32Array(W * h * 4); for (let i = 0; i < n; i++) for (let c = 0; c < comps; c++) o[i * 4 + c] = arr[i * comps + c]; if (type === THREE.HalfFloatType) { const q = new Uint16Array(o.length); for (let i = 0; i < o.length; i++) q[i] = THREE.DataUtils.toHalfFloat(o[i]); return dataTex(q, W, h, THREE.RGBAFormat, type); } return dataTex(o, W, h, THREE.RGBAFormat, type); }
export function target(w, h, o = {}) { const t = new THREE.WebGLRenderTarget(w, h, { type: THREE.HalfFloatType, format: THREE.RGBAFormat, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter, depthBuffer: false, generateMipmaps: false, colorSpace: THREE.NoColorSpace, ...o }); return t; }
const FS_V = `precision highp float; in vec3 position; out vec2 q; void main(){ q=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.); }`;
export class Pass {                                       // one shader over a whole target
  constructor(frag, uniforms, opts = {}) { this.m = new THREE.RawShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader: FS_V, fragmentShader: frag, uniforms, depthTest: false, depthWrite: false, blending: THREE.NoBlending, ...opts }); const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), 3)); this.q = new THREE.Mesh(g, this.m); this.q.frustumCulled = false; this.s = new THREE.Scene(); this.s.add(this.q); this.c = new THREE.Camera(); }
  run(r, t) { r.setRenderTarget(t); r.render(this.s, this.c); }
}
