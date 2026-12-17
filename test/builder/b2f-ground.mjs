// B2f builder's probe (not an oracle): the drawn ground round the Driving yard as the frozen playtester reads it
// (its own probe.js put into the page), printed as a grid of heights.
//   node test/builder/b2f-ground.mjs DIST x0 y0 x1 y1 step
import { join } from 'node:path';
import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { openGame, REPO } from '../oracles/A1/lib.mjs';
const [dist, x0, y0, x1, y1, st] = [process.argv[2], ...process.argv.slice(3, 8).map(Number)];
const g = await openGame(dist, { seed: 1990, log: '/dev/null' });
try {
  const mod = await import(pathToFileURL(join(REPO, 'test', 'drivers', 'lab-driving', 'cab.mjs')).href);
  const watched = {}; for (const c of Object.keys(g.door)) if (typeof g.door[c] === 'function' && c !== 'logFrame') watched[c] = (a) => g.door[c](a);
  await mod.start(Object.freeze(watched), { seed: 1990 });
  await g.door.tick({ steps: 5 });
  await g.page.evaluate(readFileSync(join(REPO, 'test', 'oracles', 'B2f', 'pt', 'lib', 'probe.js'), 'utf8'));
  const rows = await g.page.evaluate(([x0, y0, x1, y1, st]) => {
    window.__pt.install();
    const out = [];
    for (let y = y1; y >= y0; y -= st) { const r = []; for (let x = x0; x <= x1; x += st) { const q = window.__pt.groundAtMap(x, y, 50); r.push(q ? (q.water ? '  ~~ ' : q.z.toFixed(2).padStart(5)) : '   . '); } out.push(String(y).padStart(4) + ' ' + r.join('')); }
    return out;
  }, [x0, y0, x1, y1, st]);
  console.log('     ' + Array.from({ length: Math.floor((x1 - x0) / st) + 1 }, (_, i) => String(x0 + i * st).padStart(5)).join(''));
  console.log(rows.join('\n'));
} finally { await g.close(); }
