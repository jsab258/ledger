// C5-O1 By day the street with adaptation on is never above the same frame at the pin alone.
// Source: STAGE-1-PROMPT 5 C5 Finish "by day the street's mean luminance with adaptation on is never above the same
// frame at the pin alone"; 5.12.2 S line ("by day outdoors, the street's mean display luminance with adaptation on is
// never above the same frame at the pin alone") and step 2 (adaptation clamped outdoors 0.6 to 1.0, "so it never makes
// the street brighter than the pin").
// Expected, each seed, in play by day (look().state "day"), on the stepped clock:
//   - at every outdoor fixed stand of A4a's s01-places.json and every 40 ticks over a 600-tick walk at the game's own
//     camera (KeyW held for the second half): the picture's mean display luminance with adaptation on (L_on) is at
//     most the same frame's with adaptation off, the pin alone (L_pin), plus TOL;
//   - look().indoor false there, and look().adaptation inside 0.6 to 1.0 (the outdoor clamp).
// "The same frame": on the stepped clock the page draws a new frame only after a step, so each picture follows one
// step (1/60 s): a picture with adaptation on, one at the pin alone (look({adaptation:false})), then one with it on
// again; the lower of the two "on" pictures, which bracket the pin's in time, is compared, so the world's 1/60 s of
// movement or a transient in one picture cannot fail a street that is not lifted (mended at the opening: switched with
// no step between, the three pictures were one frame and a planted lift went unseen).
// TOL 0.008: about twice the largest spread of two pictures of one frame measured on the head (0.00422, README
// calibration; mended at the opening from 0.004, which sat inside that noise), so a darker-or-equal street passes
// and a street lifted by adaptation fails.
// Planted faults (calibration): the adaptation clamp raised to 1.5 outdoors (L_on above L_pin); no look() read.
import { distOf, SEEDS, guarded, report, openInPlay, standAt, OUTDOOR_STANDS, lookRead, lookSet, shot } from './c5lib.mjs';
const NAME = 'C5-O1 adaptation never brightens the day street';
const SOURCE = 'STAGE-1-PROMPT 5 C5 Finish (by day ... never above the same frame at the pin alone); 5.12.2 S line and step 2';
const TOL = 0.008;
await guarded(NAME, SOURCE, async () => {
  const dist = distOf(process.argv);
  const misses = [], measured = {};
  for (const seed of SEEDS) {
    const g = await openInPlay(dist, seed, 'o1');
    const reads = [];
    try {
      if ((await lookRead(g.page)) === null) { misses.push(`${seed}: the game has no look() read (window.LEDGER.look), so adaptation cannot be switched or read`); continue; }
      const pair = async (where) => {
        const st = await lookRead(g.page);
        if (!st || st.state !== 'day') { misses.push(`${seed} ${where}: look().state ${st && st.state}, not day`); return; }
        if (st.indoor) misses.push(`${seed} ${where}: look().indoor true on the street`);
        if (!(st.adaptation >= 0.6 && st.adaptation <= 1.0)) misses.push(`${seed} ${where}: adaptation ${st.adaptation} outside the outdoor clamp 0.6 to 1.0`);
        await g.door.tick({ steps: 1 });
        const on1 = await shot(g.page);
        await lookSet(g.page, { adaptation: false });
        await g.door.tick({ steps: 1 });
        const pin = await shot(g.page);
        await lookSet(g.page, { adaptation: true });
        await g.door.tick({ steps: 1 });
        const on2 = await shot(g.page);
        const on = Math.min(on1.mean, on2.mean);
        reads.push({ where, on, pin: pin.mean, adaptation: st.adaptation });
        if (on > pin.mean + TOL) misses.push(`${seed} ${where}: mean ${on1.mean} and ${on2.mean} with adaptation, ${pin.mean} at the pin alone`);
      };
      for (const s of OUTDOOR_STANDS) { await standAt(g, s); await pair(`stand ${s.id}`); }
      await g.page.evaluate(() => window.__ledgerReads.view(null));
      for (let i = 0; i < 15; i++) {
        if (i === 7) await g.door.press({ device: 'keyboard', control: 'KeyW', action: 'down' });
        await g.door.tick({ steps: 40 });
        await pair(`walk ${(i + 1) * 40}`);
      }
      await g.door.press({ device: 'keyboard', control: 'KeyW', action: 'up' });
      measured[seed] = { pairs: reads.length, worstLift: reads.length ? +Math.max(...reads.map((r) => r.on - r.pin)).toFixed(5) : null, reads: reads.slice(0, 8) };
    } finally { await g.close(); }
  }
  report(NAME, SOURCE, misses.length === 0, { misses: misses.slice(0, 40), measured });
});
