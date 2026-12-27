// Reading the box of numbers, and small helpers round three.js.
import * as THREE from './three.module.min.js';
const TYPES = { float32: Float32Array, float16: Uint16Array, uint16: Uint16Array, uint32: Uint32Array, uint8: Uint8Array, int16: Int16Array, int8: Int8Array };
export async function readBox(url, tick) {
  const r = await fetch(url); const buf = await unz(await grab(r, tick)); const h = new DataView(buf).getUint32(4, true);
  const j = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 8, h))), base = 8 + h, box = { meta: j.meta, raw: {}, info: j.arrays };
  for (const [n, a] of Object.entries(j.arrays)) box.raw[n] = new TYPES[a.t](buf, base + a.o, a.n);
  // the plain numbers behind a squeezed array
  box.get = n => { const a = j.arrays[n], x = box.raw[n]; if (a.lo !== undefined) { const m = a.t === 'uint16' ? 65535 : 255, k = (a.hi - a.lo) / m, o = new Float32Array(a.n); for (let i = 0; i < a.n; i++) o[i] = a.lo + x[i] * k; return o; } if (a.k !== undefined) { const o = new Float32Array(a.n); for (let i = 0; i < a.n; i++) o[i] = x[i] * a.k; return o; } return x; };
  box.shape = n => j.arrays[n].s; return box;
}
// squeezed boxes: one deflate stream, every array's low bytes first, then its high ones
export async function unz(buf) {
  const d = new DataView(buf); if (d.getUint32(0, true) !== 0x5a4e414d) return buf; const h = d.getUint32(4, true), j = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 8, h))), base = 8 + h, z = new Uint8Array(await new Response(new Blob([new Uint8Array(buf, base)]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer()), out = new Uint8Array(base + z.length); out.set(new Uint8Array(buf, 0, base));
  for (const a of Object.values(j.arrays)) { const k = TYPES[a.t].BYTES_PER_ELEMENT, n = a.n; for (let b = 0; b < k; b++) for (let i = 0, s = a.o + b * n, o = base + a.o + b; i < n; i++, o += k) out[o] = z[s + i]; } return out.buffer;
}
// the same box written as text (build/web.py): that kind of file every server hands out
export async function unbox(url, tick) {
  const s = JSON.parse(new TextDecoder().decode(await grab(await fetch(url.replace(/\.bin$/, '.json')), tick))).box; if (Uint8Array.fromBase64) return Uint8Array.fromBase64(s).buffer;
  const b = atob(s), o = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) o[i] = b.charCodeAt(i); return o.buffer;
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
// a stack of tables or pictures in one texture
export function stack(arr, w, h, layers, format, type, filter = THREE.NearestFilter) { const t = new THREE.DataArrayTexture(arr, w, h, layers); t.format = format; t.type = type; t.minFilter = t.magFilter = filter; t.generateMipmaps = false; t.unpackAlignment = 1; if (type === THREE.ByteType) t.internalFormat = 'RGBA8_SNORM'; t.needsUpdate = true; return t; }
// nine numbers of light, turned about the upright axis: L'(d) = L(turned d)
const SHD = [[0, 1, 0], [0, -1, 0], [1, 0, 0], [-1, 0, 0], [0, 0, 1], [0, 0, -1], [.6, .5, .62], [-.55, .6, .58], [.5, -.6, .62], [.62, .55, -.56], [-.6, -.5, -.62], [.3, .8, -.52]].map(v => { const l = Math.hypot(...v); return v.map(x => x / l); });
export const sh9 = ([x, y, z]) => [.282095, .488603 * y, .488603 * z, .488603 * x, 1.092548 * x * y, 1.092548 * y * z, .315392 * (3 * z * z - 1), 1.092548 * x * z, .546274 * (x * x - y * y)];
const SHI = (() => { const Y = SHD.map(sh9), n = 9, A = Array.from({ length: n }, (_, i) => Array.from({ length: 2 * n }, (_, j) => j < n ? Y.reduce((s, r) => s + r[i] * r[j], 0) : +(j - n === i))); for (let i = 0; i < n; i++) { let p = i; for (let k = i; k < n; k++) if (Math.abs(A[k][i]) > Math.abs(A[p][i])) p = k; [A[i], A[p]] = [A[p], A[i]]; const d = A[i][i]; for (let j = 0; j < 2 * n; j++) A[i][j] /= d; for (let k = 0; k < n; k++) if (k !== i) { const f = A[k][i]; for (let j = 0; j < 2 * n; j++) A[k][j] -= f * A[i][j]; } } return A.map(r => SHD.map((_, q) => r.slice(n).reduce((s, x, j) => s + x * Y[q][j], 0))); })();
export function turnLight(L, h) { const c = Math.cos(h), s = Math.sin(h), v = SHD.map(([x, y, z]) => { const b = sh9([x * c + z * s, y, -x * s + z * c]); return [0, 1, 2].map(k => b.reduce((a, q, i) => a + q * L[i * 3 + k], 0)); }); const o = new Float32Array(27); for (let i = 0; i < 9; i++) for (let k = 0; k < 3; k++) { let a = 0; for (let j = 0; j < SHD.length; j++) a += SHI[i][j] * v[j][k]; o[i * 3 + k] = a; } return o; }
