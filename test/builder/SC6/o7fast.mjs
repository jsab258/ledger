// O7's flow without pictures on a no-render page (logic only): coat wetness and drying, both seeds.
import { join, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { openGame, guarded, report, SEEDS, WALK } from '../../oracles/C6/c6lib.mjs';
import { wetRead, wetSet, STEPS_PER_GAME_MINUTE, routedDoor } from '../../oracles/C6/c6lib.mjs';
const here = dirname(fileURLToPath(import.meta.url));
const NAME = "C6-O7 (no render) Frank's coat dries 0.1 a game minute indoors";
const SOURCE = '5.12.1';
await guarded(NAME, SOURCE, async () => {
  const dist = process.argv[2];
  const misses = [], measured = {};
  const walk = (await import(pathToFileURL(WALK).href)).default;
  for (const seed of SEEDS) {
    const g0 = await openGame(dist, { seed, log: join('/tmp', `sc6-o7-${seed}.jsonl`), extra: [join(here, 'norender.js')] });
    const key = (control) => g0.door.press({ device: 'keyboard', control, action: 'tap' });
    await key('Enter'); await g0.door.tick({ steps: 1 }); await key('Escape');
    let n0 = 0, c = await g0.door.control();
    while (!(c && c.movesFrank) && n0 < 3000) { await g0.door.tick({ steps: 1 }); n0++; c = await g0.door.control(); }
    if (!(c && c.movesFrank)) { misses.push(`${seed}: no control`); await g0.close(); continue; }
    await g0.door.tick({ steps: 30 });
    const g = g0;
    try {
      const routed = await routedDoor(g, seed);
      await walk(routed.door, { seed });
      await wetSet(g.page, { weather: 'rain', coat: 1 });
      await g.door.tick({ steps: 1 });
      const at = await wetRead(g.page);
      if (!(Math.abs(at.coat - 1) <= 0.01)) misses.push(`${seed}: wet().coat ${at.coat} after wet({coat: 1})`);
      await g.door.press({ device: 'keyboard', control: 'KeyE', action: 'tap' });
      let n = 0, sp = null;
      for (; n < 240; n++) { await g.door.tick({ steps: 1 }); sp = await g.page.evaluate(() => { const s = window.__mon.snapshot(); return s.frank && s.frank.space; }); if (/^mickeys/.test(sp || '')) break; }
      if (!/^mickeys/.test(sp || '')) { misses.push(`${seed}: not in Mickey's within 240 steps (space ${sp})`); continue; }
      const minute = () => g.page.evaluate(() => window.LEDGER.G.t);
      const t0 = await minute();
      const until = async (t) => { for (let n = 0; n < 40 * STEPS_PER_GAME_MINUTE; n += 10) { if ((await minute()) >= t) return wetRead(g.page); await g.door.tick({ steps: 10 }); } return null; };
      const one = await until(t0 + 1), ten = await until(t0 + 10);
      if (!one || !ten) { misses.push(`${seed}: clock did not reach`); continue; }
      if (!(one.coat > 0.85)) misses.push(`${seed}: coat ${one.coat} one game minute indoors, not above 0.85`);
      if (!(ten.coat <= 0.01)) misses.push(`${seed}: coat ${ten.coat} ten game minutes indoors, not 0`);
      for (const [label, r] of [['one minute', one], ['ten minutes', ten]]) {
        const wetRoom = (r.materials || []).filter((m) => m.outdoor === false && !(m.wetness === 0));
        if (wetRoom.length) misses.push(`${seed} ${label}: ${wetRoom.length} indoor materials with wetness not 0`);
      }
      measured[seed] = { stepsToInside: n + 1, space: sp, minuteIn: t0, coat: { door: at.coat, oneMinute: one.coat, tenMinutes: ten.coat } };
    } finally { await g.close(); }
  }
  report(NAME, SOURCE, misses.length === 0, { misses: misses.slice(0, 40), measured });
});
