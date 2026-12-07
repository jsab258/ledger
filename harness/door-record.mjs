// The door recorder (BUILD-METHOD 4.12): every driver, oracle and bot calls the game's door through this,
// so every door output lands in a JSON-lines log that harness/door_check.py checks against the contract.
//
//   import { openDoor } from '../harness/door-record.mjs';
//   const door = openDoor(page, 'build/artifacts/door-S01.jsonl');   // page: a Playwright page
//   await door.launch({ seed: 1990, clock: 'stepped' }); await door.press({ device: 'keyboard', control: 'KeyW', action: 'tap' });
//   const s = await door.screen();
//
// Only the contract's calls exist on the returned object; there is no way through it to LEDGER.G or any
// other read. Frozen with harness/.
import { appendFileSync, mkdirSync } from 'node:fs';
import { dirname } from 'node:path';

export const CALLS = ['launch', 'press', 'tick', 'save', 'restore', 'screen', 'mix', 'perf', 'places', 'road', 'control'];
const READS = new Set(['screen', 'mix', 'perf', 'places', 'road', 'control']);

export function openDoor(page, logPath, now = () => performance.now()) {
  mkdirSync(dirname(logPath), { recursive: true });
  const door = {};
  for (const call of CALLS) {
    door[call] = async (args = {}) => {
      if (READS.has(call) && Object.keys(args).length) throw new Error(`door ${call}() takes no arguments`);
      const t0 = now();
      const answer = await page.evaluate(([c, a]) => {
        const d = window.LEDGER && window.LEDGER.door;
        if (!d || typeof d[c] !== 'function') return { ok: false, error: `the page has no door call ${c}` };
        return Promise.resolve(d[c](a)).catch((e) => ({ ok: false, error: String(e && e.message || e) }));
      }, [call, args]);
      appendFileSync(logPath, JSON.stringify({ call, args, answer, ms: Math.round((now() - t0) * 1000) / 1000 }) + '\n');
      return answer;
    };
  }
  // The screen log: one frame's reads, written at four a second while a story or lab plays.
  door.logFrame = async (realMs) => {
    const r = await page.evaluate(() => {
      const d = window.LEDGER.door;
      return { screen: d.screen({}), places: d.places({}), road: d.road({}), control: d.control({}), mix: d.mix({}) };
    });
    appendFileSync(logPath, JSON.stringify({ log: 'screen', realMs, ...r }) + '\n');
    return r;
  };
  return Object.freeze(door);
}
