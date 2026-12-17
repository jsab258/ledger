// B2f builder's probe (not an oracle): the owner list's order in the yard, driving then the brake held 1.5 s on the
// pad (it reverses at a stand), then the get-out by pad (Triangle) and by keys (E) while the cab may still roll.
//   node test/builder/b2f-getout.mjs DIST [seed]
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { openGame, REPO } from '../oracles/A1/lib.mjs';
const dist = process.argv[2], seed = Number(process.argv[3] || 1990);
const g = await openGame(dist, { seed, log: '/dev/null' });
const st = () => g.page.evaluate(() => { const G = window.LEDGER.G; const c = G.car; return { inCar: !!G.tom.inCar, v: +c.v.toFixed(2), x: +c.x.toFixed(2), z: +c.z.toFixed(2) }; });
const tick = (n) => g.door.tick({ steps: n });
const pad = (control, action, stick) => g.door.press(Object.assign({ device: 'pad', control, action }, stick ? { stick } : {}));
const key = (control, action) => g.door.press({ device: 'keyboard', control, action });
try {
  const mod = await import(pathToFileURL(join(REPO, 'test', 'drivers', 'lab-driving', 'cab.mjs')).href);
  const watched = {}; for (const c of Object.keys(g.door)) if (typeof g.door[c] === 'function' && c !== 'logFrame') watched[c] = (a) => g.door[c](a);
  await mod.start(Object.freeze(watched), { seed });
  for (const dev of ['pad', 'keys']) {
    await pad('PadRT', 'down'); await tick(90); await pad('PadStickL', 'down', { x: 0.4, y: 0 }); await tick(6);
    await pad('PadRT', 'up'); await pad('PadStickL', 'up');
    await pad('PadLT', 'down'); await tick(90); await pad('PadLT', 'up');
    const a = await st();
    if (dev === 'pad') { await pad('PadY', 'down'); await tick(4); await pad('PadY', 'up'); } else { await key('KeyE', 'tap'); }
    await tick(72);
    const b = await st();
    console.log(dev, 'before press', JSON.stringify(a), 'after 1.2 s', JSON.stringify(b));
    if (!b.inCar) { await key('KeyE', 'tap'); await tick(150); console.log(' back in?', JSON.stringify(await st())); }
  }
  console.log('errors', g.errors.length, g.errors.slice(0, 3));
} finally { await g.close(); }
