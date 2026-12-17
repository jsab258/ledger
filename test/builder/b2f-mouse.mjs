// B2f builder's probe (not an oracle): the mouse in the cab at rest. The camera's bearing round the cab, relative to
// the cab's heading, before a 700 px mouse drag and 6, 30 and 120 steps after it.
//   node test/builder/b2f-mouse.mjs DIST [seed]
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { openGame, REPO } from '../oracles/A1/lib.mjs';
const dist = process.argv[2], seed = Number(process.argv[3] || 1990);
const g = await openGame(dist, { seed, log: '/dev/null' });
const rel = () => g.page.evaluate(() => {
  const L = window.LEDGER, cam = L.camera; cam.updateMatrixWorld(true); const e = cam.matrixWorld.elements;
  let cab = null; L.scene.traverse((o) => { if (!cab && o.name === 'cab' && o.children && o.children.some((c) => /^cab wheel/.test(c.name))) cab = o; });
  cab.updateMatrixWorld(true); const k = cab.matrixWorld.elements; const c = L.G.car;
  const bearing = Math.atan2(e[12] - k[12], -(e[14] - k[14]));
  let rel = bearing - c.ang; rel = Math.atan2(Math.sin(rel), Math.cos(rel));
  return { relDeg: +(rel * 180 / Math.PI).toFixed(1), dist: +Math.hypot(e[12] - k[12], e[14] - k[14]).toFixed(2), camUp: +e[13].toFixed(2), yaw: +(L.cam ? L.cam.yaw : NaN).toFixed(3) };
});
try {
  const mod = await import(pathToFileURL(join(REPO, 'test', 'drivers', 'lab-driving', 'cab.mjs')).href);
  const watched = {}; for (const c of Object.keys(g.door)) if (typeof g.door[c] === 'function' && c !== 'logFrame') watched[c] = (a) => g.door[c](a);
  await mod.start(Object.freeze(watched), { seed });
  await g.door.tick({ steps: 120 });
  const a = await rel();
  const m = g.page.mouse; await m.move(640, 400); await m.down({ button: 'left' });
  const ys = [];
  for (let i = 1; i <= 10; i++) { await m.move(640 + (700 * i) / 10, 400); ys.push(await g.page.evaluate(() => +window.LEDGER.cam.yaw.toFixed(3))); }
  console.log('yaw per move', JSON.stringify(ys), 'locked?', await g.page.evaluate(() => !!document.pointerLockElement));
  await m.up({ button: 'left' });
  const out = { before: a };
  for (const n of [6, 24, 90]) { await g.door.tick({ steps: n }); out['after' + n] = await rel(); }
  // the camera's bearing from the car in the drawn frame (x east, z = -north): offZ unknown, so use deltas of angle
  const b = (r) => Math.atan2(r.camX - r.monX, -(r.camZ) - r.monY);
  console.log(JSON.stringify(out));
  console.log('errors', g.errors.length, g.errors.slice(0, 3));
} finally { await g.close(); }
