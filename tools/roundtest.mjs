// roundtest.mjs [person] : the round on the quay without pictures: does he get everywhere, how long, does he fall or get stuck
import { register } from 'module'; import { pathToFileURL } from 'url'; import path from 'path'; const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
register('data:text/javascript,' + encodeURIComponent(`export async function resolve(s, c, n) { return s === 'three' ? { url: ${JSON.stringify(pathToFileURL(root + '/ref/three.module.min.js').href)}, shortCircuit: true } : n(s, c); }`));
const { ground, avoid, Round, ROUTE } = await import('../page/world.js'), { Door } = await import('../src/door.js'), { Walker } = await import('../src/walker.js'), { makeBody, NJ } = await import('../src/body.js'), { PEOPLE } = await import('../src/people.js');
for (const k of process.argv[2] ? [process.argv[2]] : Object.keys(PEOPLE)) {
  const p = PEOPLE[k], w = new Walker(makeBody(p.body), p.sheet, { seed: p.seed, x: 0.4, z: -7, ground }), d = new Door({ x: 7.55, z: 10, yaw: Math.PI / 2, y: 0.12, hinge: 1 }), r = new Round(), inp = {}; let was = 0, t0 = 0, off = 0; const log = [];
  for (let i = 0; i < 60 * 200; i++) { inp.vx = inp.vz = 0; inp.face = null; inp.look = null; r.step(1 / 60, w, inp); d.step(1 / 60, w, inp); avoid(w, inp); w.step(1 / 60, inp); off = Math.max(off, Math.hypot(w.cx - w.bx, w.cz - w.bz)); if (!w.P.every(Number.isFinite)) { console.log('NaN at', i / 60); break; } if (r.way !== was) { log.push(`${was}:${(i / 60 - t0).toFixed(1)}${i / 60 - t0 > 13.9 ? '!' : ''}`); was = r.way; t0 = i / 60; if (was === 0) { log.push('round ' + (i / 60).toFixed(0) + ' s'); if (log.filter(x => x.startsWith('round')).length === 2) break; } } }
  console.log(k, 'furthest from his path', off.toFixed(2), log.join(' '));
}
