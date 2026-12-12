// L04a's own quick look: opens the built page, stands at one of C5's stands and saves a PNG. Not an oracle.
import { openInPlay, standAt, PLACES } from '../../test/oracles/A4a/a4alib.mjs';
const dist = process.argv[2];
const which = Number(process.argv[3] || 1);
const out = process.argv[4] || '/tmp/l04a-shot.png';
const t0 = Date.now();
const g = await openInPlay(dist, 1990, 'l04a');
console.log('control after', Date.now() - t0, 'ms; errors:', g.errors.slice(0, 6));
try {
  await standAt(g, PLACES.stands[which]);
  for (let i = 0; i < 6; i++) {
    await g.door.tick({ steps: 2 });
    await g.page.waitForTimeout(250);
  }
  for (let i = 0; i < 8; i++) {
    await g.door.tick({ steps: 3 });
    await g.page.waitForTimeout(220);
    await g.page.screenshot({ path: out });
    const dark = await g.page.evaluate(async () => {
      const c = document.createElement('canvas'); c.width = 160; c.height = 90;
      return null;
    });
  }
  console.log('saved', out, 'after', Date.now() - t0, 'ms');
  console.log('errors:', g.errors.slice(0, 10));
} finally {
  await g.close();
}
