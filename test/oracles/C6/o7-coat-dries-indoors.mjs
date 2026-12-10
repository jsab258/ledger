// C6-O7 Frank's coat carries its wetness indoors and dries at 0.1 a game minute.
// Source: 5.12.1 Dry under awnings, last item ("Indoors the patch is off for the room's own materials only (floors,
// walls, furniture). People, clothes and cars carry their wetness in and dry at a rate: first value, 0.1 of wetness a
// game minute indoors (chosen 7 Dec), so Frank's coat is not dry the moment he steps into a shop") and its S line
// ("Frank steps into a shop at coat wetness 1.0: his coat reads above 0.85 one game minute later and 0 after ten (first
// values)"). C6 Builds 5.12.1.
// Expected, each seed, on the stepped clock, game minutes read from the game's own clock (LEDGER.G.t): New game to play, the frozen S01 walk
// driver (test/drivers/S01/walk.mjs) to Mickey's door; there wet({weather: 'rain', coat: 1}) and wet().coat 1 (within
// 0.01); the use key; the first step his space is one of Mickey's rooms (by the monitor channel) starts the count. One game
// minute later (the first 10-step mark at or past it) wet().coat is above 0.85; ten game minutes after the start it is
// at most 0.01. The room's own materials take no wetness: every material wet() lists with outdoor false has wetness 0 in the
// read's materials list (its "wetness" field) at both readings.
// Planted faults (calibration): the coat dried at once indoors; the coat never dried.
import { pathToFileURL } from 'node:url';
import { distOf, SEEDS, guarded, report, openInPlay, wetRead, wetSet, OWED, WALK, STEPS_PER_GAME_MINUTE, routedDoor } from './c6lib.mjs';
const NAME = "C6-O7 Frank's coat dries 0.1 a game minute indoors";
const SOURCE = '5.12.1 Dry under awnings (people carry their wetness in, 0.1 a game minute indoors) and S line (above 0.85 one game minute later, 0 after ten)';
const MICKEYS = /^mickeys/;
const CAP = 40 * STEPS_PER_GAME_MINUTE; // the harness's patience for each reading, a quarter of the room's own clock
const minute = (g) => g.page.evaluate(() => window.LEDGER.G.t);
// tick 10 steps at a time until the game's own minute (LEDGER.G.t, as C5's routedDoor reads it) reaches t, then read
async function until(g, t) {
  for (let n = 0; n < CAP; n += 10) { if ((await minute(g)) >= t) return wetRead(g.page); await g.door.tick({ steps: 10 }); }
  return null;
}
await guarded(NAME, SOURCE, async () => {
  const dist = distOf(process.argv);
  const misses = [], measured = {};
  const walk = (await import(pathToFileURL(WALK).href)).default;
  for (const seed of SEEDS) {
    const g = await openInPlay(dist, seed, 'o7');
    try {
      if ((await wetRead(g.page)) === null) { misses.push(`${seed}: ${OWED}`); continue; }
      const routed = await routedDoor(g, seed); // LEDGER_ROUTE H or P at check 3 (C5's routedDoor); the game's own door without it
      await walk(routed.door, { seed });
      await wetSet(g.page, { weather: 'rain', coat: 1 });
      await g.door.tick({ steps: 1 });
      const at = await wetRead(g.page);
      if (!(Math.abs(at.coat - 1) <= 0.01)) misses.push(`${seed}: wet().coat ${at.coat} after wet({coat: 1})`);
      await g.door.press({ device: 'keyboard', control: 'KeyE', action: 'tap' });
      let n = 0, sp = null;
      for (; n < 240; n++) { await g.door.tick({ steps: 1 }); sp = await g.page.evaluate(() => { const s = window.__mon.snapshot(); return s.frank && s.frank.space; }); if (MICKEYS.test(sp || '')) break; }
      if (!MICKEYS.test(sp || '')) { misses.push(`${seed}: not in Mickey's within 240 steps of the use key (space ${sp})`); continue; }
      const t0 = await minute(g);
      const one = await until(g, t0 + 1);
      const ten = await until(g, t0 + 10);
      if (one === null || ten === null) { misses.push(`${seed}: the game clock did not reach ${t0 + 1} and ${t0 + 10} within ${CAP} steps each`); continue; }
      if (!(one.coat > 0.85)) misses.push(`${seed}: coat ${one.coat} one game minute indoors, not above 0.85`);
      if (!(ten.coat <= 0.01)) misses.push(`${seed}: coat ${ten.coat} ten game minutes indoors, not 0`);
      for (const [label, r] of [['one minute', one], ['ten minutes', ten]]) {
        const wetRoom = (r.materials || []).filter((m) => m.outdoor === false && !(m.wetness === 0));
        if (wetRoom.length) misses.push(`${seed} ${label}: ${wetRoom.length} indoor materials with wetness not 0 (${wetRoom.slice(0, 4).map((m) => `${m.name || m.uuid} ${m.wetness}`).join('; ')})`);
      }
      measured[seed] = { stepsToInside: n + 1, space: sp, minuteIn: t0, coat: { door: at.coat, oneMinute: one.coat, tenMinutes: ten.coat } };
    } finally { await g.close(); }
  }
  report(NAME, SOURCE, misses.length === 0, { misses: misses.slice(0, 40), measured });
});
