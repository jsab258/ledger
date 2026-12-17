// B2f builder's probe (not an oracle): the cab driven at a drawn ledge (raised setts past the yard's east bank), the
// drawn ground read round its box by the frozen probe's own ground, to see where the ledge wall (B-218) stops it.
//   node test/builder/b2f-ledge.mjs DIST [targetX targetY speed]
import { join } from 'node:path';
import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { openGame, REPO } from '../oracles/A1/lib.mjs';
const dist = process.argv[2], TX = Number(process.argv[3] || 98), TY = Number(process.argv[4] || 66), SPEED = Number(process.argv[5] || 6);
const g = await openGame(dist, { seed: 1990, log: '/dev/null' });
const key = (control, action) => g.door.press({ device: 'keyboard', control, action });
try {
  const mod = await import(pathToFileURL(join(REPO, 'test', 'drivers', 'lab-driving', 'cab.mjs')).href);
  const watched = {}; for (const c of Object.keys(g.door)) if (typeof g.door[c] === 'function' && c !== 'logFrame') watched[c] = (a) => g.door[c](a);
  await mod.start(Object.freeze(watched), { seed: 1990 });
  await g.page.evaluate(readFileSync(join(REPO, 'test', 'oracles', 'B2f', 'pt', 'lib', 'probe.js'), 'utf8'));
  await g.door.tick({ steps: 2 }); await g.page.evaluate(() => window.__pt.install());
  const held = new Set();
  const hold = async (k, on) => { if (on && !held.has(k)) { held.add(k); await key(k, 'down'); } if (!on && held.has(k)) { held.delete(k); await key(k, 'up'); } };
  for (let i = 0; i < 160; i++) {
    const c = await g.page.evaluate(() => {
      const c = window.LEDGER.G.car, PT = window.__pt, s = Math.sin(c.ang), co = Math.cos(c.ang);
      const at = (fw, rt) => { const q = PT.groundAtMap(c.x + fw * s + rt * co, c.z + fw * co - rt * s, 50); return q ? +q.z.toFixed(2) : null; };
      return { x: +c.x.toFixed(2), y: +c.z.toFixed(2), ang: +c.ang.toFixed(2), v: +c.v.toFixed(2), mid: at(0, 0), nose: [at(2.1, -0.8), at(2.1, 0), at(2.1, 0.8)], tail: at(-2.1, 0), hits: (window.LEDGER.G.car.hits || []).length };
    });
    if (i % 4 === 0) console.log(JSON.stringify(c));
    if (Math.hypot(TX - c.x, TY - c.y) < 2.5) break;
    const b = Math.atan2(TX - c.x, TY - c.y); let e = b - c.ang; e = Math.atan2(Math.sin(e), Math.cos(e));
    await hold('KeyD', e > 0.08); await hold('KeyA', e < -0.08); await hold('KeyW', Math.abs(c.v) < SPEED);
    await g.door.tick({ steps: 15 });
    const t = await g.page.evaluate(() => window.__pt.afterTick().filter((x) => x.drawn).map((x) => x.detail));
    if (t.length) console.log('DRAWN', JSON.stringify(t));
  }
} finally { await g.close(); }
