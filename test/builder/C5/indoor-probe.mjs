// C5 builder's probe (not an oracle): the look's read every few ticks from the use key at Mickey's door (the frozen
// S01 walk, as C5-O3 goes in), with the game camera's place, to see how the meter's target moves after the flip.
// Run: node test/builder/C5/indoor-probe.mjs DIST [SEED]
import { join } from 'node:path';
import { distOf, openGame, lookRead, WALK, LOGS } from '../../oracles/C5/c5lib.mjs';
const dist = distOf(process.argv), seed = Number(process.argv[3] || 1990);
const walk = (await import(WALK)).default;
const g = await openGame(dist, { seed, log: join(LOGS, `probe-${seed}.jsonl`) });
const rows = [];
try {
  await walk(g.door, { seed });
  await g.door.press({ device: 'keyboard', control: 'KeyE', action: 'tap' });
  for (let n = 0; n <= 330; n++) {
    if (n) await g.door.tick({ steps: 1 });
    if (n % 6 === 0 || n < 14) {
      const st = await lookRead(g.page);
      const c = await g.page.evaluate(() => { const p = window.LEDGER.camera.position; return [+p.x.toFixed(2), +p.y.toFixed(2), +p.z.toFixed(2)]; });
      rows.push([n, st.indoor ? 1 : 0, st.adaptation, st.target, st.meterLog2, c.join(',')]);
    }
  }
} finally { await g.close(); }
console.log(rows.map((r) => r.join(' ')).join('\n'));
