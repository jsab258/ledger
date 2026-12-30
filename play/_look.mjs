// looks at the yard from given places: node play/_look.mjs OUT.jpg [w h] ; views below
import { serve } from './drive.mjs'; import { createRequire } from 'node:module'; import fs from 'node:fs'; const { chromium } = createRequire(import.meta.url)('playwright');
const [out, set = 'a', W = 960, H = 540] = process.argv.slice(2); const { s, port } = await serve(), b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] }), p = await b.newPage({ viewport: { width: +W, height: +H } }); p.on('pageerror', e => console.log('ERR', e.message)); p.on('console', m => { if (m.type() === 'error' || m.type() === 'warning') console.log(m.type(), m.text().slice(0, 1200)); });
const t0 = Date.now(); await p.goto(`http://127.0.0.1:${port}/index.html?drive${process.env.Q || ''}`); await p.waitForFunction(() => window.yard, null, { timeout: 90000 }); console.log('open after', Date.now() - t0, 'ms');
const SETS = { a: [[30, 9, 34, 14, 1, 12], [-3.6, 1.7, 23.5, 6, 1.0, 19], [12, 1.8, 28.5, 24, 1.2, 14], [26, 2.0, 12, 16, 1.2, 6]], b: [[19.4, 1.7, 7.6, 17, 0.9, 3.4], [34.5, 1.8, 2.0, 30, 1.0, 6.6], [24.8, 1.6, 29.3, 27, 1.0, 27.5], [33, 1.8, 19.5, 40, 1.1, 20.5]], c: [[7, 1.7, 6, 1.5, 0.8, 1.0], [23.5, 1.7, 3.4, 17, 1, 0.8], [21.5, 1.7, 33.8, 19, 1.4, 28], [31, 1.7, 21, 20, 1.4, 14]], d: [[38, 2.2, 24, 44, 1.5, 8], [6, 1.7, 12, 0, 2.2, 21], [27, 1.7, 23.5, 33, 0.8, 25.4], [20, 1.75, 12.5, 18.3, 1.5, 8]] };
const shots = []; for (const [i, v] of (SETS[set] || JSON.parse(set)).entries()) { await p.evaluate(v => { const Y = yard; Y.show.film = cam => { cam.position.set(v[0], v[1], v[2]); cam.lookAt(v[3], v[4], v[5]); if (v[6]) { cam.fov = v[6]; } else cam.fov = 52; cam.updateProjectionMatrix(); }; for (let k = 0; k < (v[7] ?? 40); k++) Y.step({ ...Y.NOHANDS }); for (let k = 0; k < 6; k++) Y.draw(); }, v); const f = `${out}.${i}.jpg`; await p.screenshot({ path: f, type: 'jpeg', quality: 88 }); shots.push(f); }
console.log(await p.evaluate(() => { const r = yard.show.stage.R.info; return JSON.stringify({ calls: r.render.calls, tris: r.render.triangles, geo: r.memory.geometries, tex: r.memory.textures }); })); await b.close(); s.close();
const { execFileSync } = await import('node:child_process'); execFileSync('python3', ['-c', `
from PIL import Image
import sys
f=sys.argv[2:]; im=[Image.open(x) for x in f]; w,h=im[0].size; c=2 if len(im)>1 else 1; r=(len(im)+c-1)//c
o=Image.new('RGB',(w*c,h*r))
for k,i in enumerate(im): o.paste(i,((k%c)*w,(k//c)*h))
o.save(sys.argv[1],quality=86)`, out, ...shots]); for (const f of shots) fs.unlinkSync(f);
