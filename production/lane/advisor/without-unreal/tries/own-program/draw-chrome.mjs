// The same pictures from a real Chrome, for comparison. node draw-chrome.mjs --size 860x360 --count 2 --out FOLDER
import { createServer } from 'node:http';
import { readFileSync, mkdirSync, writeFileSync, existsSync } from 'node:fs';
import { createRequire } from 'node:module';
import { join, dirname, extname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { toView, writePng } from './png.mjs';
const require = createRequire(import.meta.url); const here = dirname(fileURLToPath(import.meta.url)); let chromium; try { ({ chromium } = require('playwright')); } catch { ({ chromium } = require('/opt/node22/lib/node_modules/playwright')); }
const arg = (k, d) => { const i = process.argv.indexOf('--' + k); return i < 0 ? d : process.argv[i + 1]; };
const [w, h] = arg('size', '860x360').split('x').map(Number), count = +arg('count', 2), out = arg('out', 'out-chrome'), shake = arg('shake', '1') !== '0';
const types = { '.mjs': 'text/javascript', '.js': 'text/javascript', '.html': 'text/html' };
const server = createServer((q, r) => { const u = q.url.split('?')[0]; if (u === '/') { r.setHeader('content-type', 'text/html'); return r.end('<!doctype html><script type="importmap">{"imports":{"three":"/node_modules/three/build/three.module.js"}}</script><canvas id=c></canvas>'); } const f = join(here, u); if (u.includes('..') || !existsSync(f)) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', types[extname(f)] ?? 'application/octet-stream'); r.end(readFileSync(f)); }).listen(0);
const port = server.address().port; const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }); const page = await b.newPage(); page.on('pageerror', (e) => console.log('page error', e.message)); page.on('console', (m) => { if (m.type() === 'error') console.log('console', m.text()); });
await page.goto(`http://localhost:${port}/`); mkdirSync(out, { recursive: true }); console.log('Chrome', b.version());
const said = await page.evaluate(async ({ w, h, shake }) => { const THREE = await import('three'); const { setup } = await import('/pictures.mjs'); const c = document.getElementById('c'); c.width = w; c.height = h; const renderer = new THREE.WebGLRenderer({ canvas: c, antialias: false, alpha: false }); window.S = setup(THREE, renderer, { w, h, shake }); const gl = renderer.getContext(), i = gl.getExtension('WEBGL_debug_renderer_info'); return { gl: gl.getParameter(i.UNMASKED_RENDERER_WEBGL), units: gl.getParameter(gl.MAX_TEXTURE_IMAGE_UNITS), r: THREE.REVISION }; }, { w, h, shake }); console.log(JSON.stringify(said));
for (let i = 0; i < count; i++) { const s = await page.evaluate(async (i) => { S.draw(i); const p = S.read(); const u = new Uint8Array(p.colour.buffer); let t = ''; for (let k = 0; k < u.length; k += 32768) t += String.fromCharCode.apply(null, u.subarray(k, k + 32768)); return btoa(t); }, i); const buf = Buffer.from(s, 'base64'); const k = String(i).padStart(3, '0'); writeFileSync(`${out}/picture_${k}.half`, buf); writePng(`${out}/picture_${k}.png`, toView(new Uint16Array(buf.buffer, buf.byteOffset, buf.length / 2), w, h), w, h); }
await b.close(); server.close();
