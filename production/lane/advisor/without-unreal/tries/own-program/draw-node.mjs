// Our renderer without a browser: three.js, unchanged, on the same ANGLE that Chrome uses (npm "gl" 10), inside plain Node.
// node draw-node.mjs --size 1720x720 --count 32 --out FOLDER [--shake 0] [--raw 1] [--backend d3d11|swiftshader] [--bias -1.585]
import * as THREE from 'three';
import { createCanvas } from 'gl';
import { mkdirSync, writeFileSync } from 'node:fs';
import { setup } from './pictures.mjs';
import { toView, writePng } from './png.mjs';
const arg = (k, d) => { const i = process.argv.indexOf('--' + k); return i < 0 ? d : process.argv[i + 1]; };
const [w, h] = arg('size', '860x360').split('x').map(Number), count = +arg('count', 4), out = arg('out', 'out-node'), raw = arg('raw', '0') === '1', shake = arg('shake', '1') !== '0', back = arg('backend', 'auto'), start = +arg('start', 0);
globalThis.self ??= globalThis; globalThis.cancelAnimationFrame ??= () => {}; globalThis.requestAnimationFrame ??= () => 0;
const canvas = createCanvas(w, h, { backend: back }); const gl = canvas.getContext('webgl2', { antialias: false, alpha: false, depth: true });
if (!gl) throw new Error('no WebGL 2 context'); canvas.style ??= {};
const renderer = new THREE.WebGLRenderer({ canvas, context: gl, antialias: false }); mkdirSync(out, { recursive: true });
const info = gl.getExtension('WEBGL_debug_renderer_info'); console.log('three.js r' + THREE.REVISION + ' in Node ' + process.version + ' on ' + (info ? gl.getParameter(info.UNMASKED_RENDERER_WEBGL) : '?'));
console.log('pictures at once a material may read: ' + gl.getParameter(gl.MAX_TEXTURE_IMAGE_UNITS) + ', table layers: ' + gl.getParameter(gl.MAX_3D_TEXTURE_SIZE));
const s = setup(THREE, renderer, { w, h, shake, people: +arg('people', 8), extra: +arg('extra', 0), bias: +arg('bias', 0) }); let last;
for (let i = 0; i < start + count; i++) { last = s.draw(i); if (i < start) continue; const p = s.read(); const k = String(i - start).padStart(3, '0');
  if (raw) { const head = Buffer.alloc(40); head.write('LEDGFRM1', 0, 'latin1'); head.writeUInt32LE(w, 8); head.writeUInt32LE(h, 12); [last.jx, last.jy, s.cam.near, s.cam.far, s.cam.fov * Math.PI / 180, 1000 / 60].forEach((v, q) => head.writeFloatLE(v, 16 + q * 4)); writeFileSync(`${out}/frame_${k}.bin`, Buffer.concat([head, Buffer.from(p.colour.buffer), Buffer.from(p.depth.buffer), Buffer.from(p.motion.buffer)])); }
  if (!raw || i === start + count - 1) { writeFileSync(`${out}/picture_${k}.half`, Buffer.from(p.colour.buffer)); writePng(`${out}/picture_${k}.png`, toView(p.colour, w, h), w, h); } }
console.log(`${count} pictures of ${w} x ${h}, ${last.calls} draw calls, ${last.triangles} triangles; GL error: ${gl.getError()}; programs: ${renderer.info.programs.length}`);
process.exit(0);
