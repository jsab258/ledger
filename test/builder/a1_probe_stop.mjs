// A1 builder's probe (L5; 7.11; B-019): what stops the world when nobody presses a key.
// Attempt 1 read that about 17 game hours after a new game the world stopped and stayed stopped, with the wait
// key held or not, and did not read why. This starts a new game by keys (one Enter, Escape on the ferry shot),
// holds the wait key and ticks in batches until control() says input no longer moves Frank for three batches
// running (or the hours asked for have passed), then prints the pause's own reason, what the door says, which
// box is up and the words in it. Not a driver and not an oracle: it acts only through the door.
//   node test/builder/a1_probe_stop.mjs DIST LOGFILE [seed] [gameHours]
import { openGame } from '../oracles/A1/lib.mjs';
const [dist, log, seedArg, hoursArg] = process.argv.slice(2);
const seed = Number(seedArg || 1990),
  hours = Number(hoursArg || 30);
const g = await openGame(dist, { seed, log });
try {
  const state = () =>
    g.page.evaluate(() => {
      const L = window.LEDGER,
        G = L.G,
        shown = (id) => {
          const e = document.getElementById(id);
          return !!e && !e.classList.contains('hidden');
        },
        words = (id) => {
          const e = document.getElementById(id);
          return e && !e.classList.contains('hidden') ? (e.innerText || '').replace(/\s+/g, ' ').trim().slice(0, 400) : null;
        };
      return { gameMinute: Math.round(G.t * 100) / 100, phase: G.story.phase, paused: !!G.paused, pauseWhy: G.pauseWhy || null, control: L.door.control(), dialog: words('dialog'), talk: shown('talk'), panel: words('panel'), faults: L.game.faults.slice(0, 3) };
    });
  await g.door.press({ device: 'keyboard', control: 'Enter', action: 'tap' });
  await g.door.tick({ steps: 1 });
  await g.door.press({ device: 'keyboard', control: 'Escape', action: 'tap' });
  await g.door.tick({ steps: 1 });
  const start = await state();
  await g.door.press({ device: 'keyboard', control: 'KeyZ', action: 'down' });
  const BATCH = 120;
  let stoppedFor = 0,
    ticks = 0,
    last = start;
  const seen = [];
  while (stoppedFor < 3 && last.gameMinute - start.gameMinute < hours * 60 && ticks < 2000000) {
    await g.door.tick({ steps: BATCH });
    ticks += BATCH;
    const s = await state();
    const moved = s.gameMinute !== last.gameMinute;
    stoppedFor = !moved || !s.control.movesFrank ? stoppedFor + 1 : 0;
    if (!s.control.movesFrank && seen.length < 12 && (!seen.length || seen[seen.length - 1].pauseWhy !== s.pauseWhy || seen[seen.length - 1].dialog !== s.dialog)) seen.push({ atTick: ticks, ...s });
    last = s;
  }
  await g.door.press({ device: 'keyboard', control: 'KeyZ', action: 'up' });
  console.log(JSON.stringify({ dist: dist.split('/').pop(), seed, start, ticks, gameHoursPassed: Math.round(((last.gameMinute - start.gameMinute) / 60) * 100) / 100, stopped: stoppedFor >= 3, end: last, stopsSeen: seen, pageErrors: g.errors.slice(0, 5) }));
} finally {
  await g.close();
}
