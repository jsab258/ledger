// A1 builder's test (8.11.2 TP-05 L5): the fixed step's own pieces, under Node, with the harness's clock.
//   node test/builder/a1_fixed_step.mjs        exit 0 when every case holds
// Cases: the same real time banked at 30, 60 and 144 frames a second owes the same steps; a long frame owes
// at most five; a job's result enters the world at its due tick whatever the stopwatch says; a stream of
// chance put back from a save draws what it would have drawn; the tick log keeps its own ring when a reader
// drains tickMs.
import { install } from '../../harness/clock.mjs';
import { CLOCK_OPTIONS, STEP_SECONDS, chance, clock, clockState, restoreClock, minuteOfTick, tickOfMinute, TICKS_PER_GAME_MINUTE } from '../../src/game/time.js';
import { createBank, createJobQueue, createTickLog, MAX_STEPS_A_FRAME, worldStepsFor, FAST_STEPS_CAP } from '../../src/game/step.js';

const results = [];
const check = (what, ok, detail) => results.push({ what, ok: !!ok, detail });
install(globalThis, 1990, CLOCK_OPTIONS);

// 1. frame-rate independence of the step count
const stepsAt = (fps, seconds) => { const b = createBank(); let n = 0; for (let i = 0; i < Math.round(fps * seconds); i++) n += b.spend(1 / fps); return n; };
const counts = [30, 60, 144].map((f) => stepsAt(f, 10));
check('10 s at 30, 60 and 144 frames a second owe the same steps (within one)', Math.max(...counts) - Math.min(...counts) <= 1 && Math.abs(counts[1] - 600) <= 1, counts);
// 2. the cap
const b = createBank();
check('a one-second frame owes at most ' + MAX_STEPS_A_FRAME + ' steps, and the rest is dropped', b.spend(1) === MAX_STEPS_A_FRAME && b.spend(0) === 0, null);
// 3. 7,200 steps are 120 real seconds and one game hour
const c = clock(); const m0 = c.gameMinutes, r0 = c.realSeconds;
for (let i = 0; i < 7200; i++) c.step();
check('7,200 steps are 120 real seconds and 60 game minutes', Math.abs(c.realSeconds - r0 - 120) < 1e-6 && Math.abs(c.gameMinutes - m0 - 60) < 1e-6 && TICKS_PER_GAME_MINUTE === 120 && Math.abs(STEP_SECONDS - 1 / 60) < 1e-12, [c.realSeconds - r0, c.gameMinutes - m0]);
check('a game minute and its tick agree both ways', tickOfMinute(minuteOfTick(14040)) === 14040, null);
// 4. the job queue: the result lands at the due tick, with a slow and a fast stopwatch alike
const run = (msAPiece) => {
  let now = 0; const world = []; const q = createJobQueue(() => now);
  let left = 10;
  q.add({ what: 'ten pieces', piece: () => { now += msAPiece; return --left <= 0; }, apply: () => world.push('applied'), dueTick: 5 });
  const seen = [];
  for (let tick = 1; tick <= 8; tick++) { q.due(tick); q.work(); q.close(); seen.push(world.length); }
  return seen.join('');
};
check('a job is applied at its due tick however long its pieces take', run(0.1) === '00001111' && run(5) === '00001111', [run(0.1), run(5)]);
// 5. chance put back from a save
const s = chance('test'); for (let i = 0; i < 37; i++) s.next();
const saved = clockState(); const next = [s.next(), s.next(), chance('other').next()];
install(globalThis, 1990, CLOCK_OPTIONS); restoreClock(saved);
const again = [chance('test').next(), chance('test').next(), chance('other').next()];
check('a reload never rerolls: the streams draw what they would have drawn', JSON.stringify(next) === JSON.stringify(again) && clock().tick === saved.tick, [next, again]);
// 6. the tick log
const log = createTickLog(600); for (let i = 0; i < 700; i++) log.note(i % 100 === 0 ? 3 : 0.2, 0.1);
log.tickMs.length = 0; const r = log.read();
check('the tick log keeps its own ring when a reader drains tickMs', r.ticks === 600 && r.worstMs === 3 && r.medianMs === 0.2 && log.townMs === 0.1, r);
// 7. speed-up is more whole steps, never a bigger one, and never more than its cap
check('at walking pace one world step a logic step; sped up, whole steps up to the cap of ' + FAST_STEPS_CAP, worldStepsFor(1) === 1 && worldStepsFor(0) === 1 && worldStepsFor(NaN) === 1 && worldStepsFor(2) === Math.min(2, FAST_STEPS_CAP) && worldStepsFor(3.4) === Math.min(3, FAST_STEPS_CAP) && worldStepsFor(1e6) === FAST_STEPS_CAP && Number.isInteger(FAST_STEPS_CAP) && FAST_STEPS_CAP >= 1, [worldStepsFor(1), worldStepsFor(2), worldStepsFor(1e6)]);
{
  // the clock reads the same after one sped-up logic step as after that many steps at walking pace
  install(globalThis, 1990, CLOCK_OPTIONS);
  const n = worldStepsFor(12); for (let i = 0; i < n; i++) clock().step();
  const fast = [clock().tick, clock().gameMinutes];
  install(globalThis, 1990, CLOCK_OPTIONS);
  for (let logicStep = 0; logicStep < n; logicStep++) for (let i = worldStepsFor(1); i > 0; i--) clock().step();
  check('one sped-up logic step leaves the clock where that many steps at walking pace leave it', fast[0] === clock().tick && fast[1] === clock().gameMinutes && fast[0] === n, fast);
}

for (const x of results) console.log((x.ok ? 'PASS ' : 'FAIL ') + x.what + (x.ok ? '' : ' ' + JSON.stringify(x.detail)));
process.exit(results.every((x) => x.ok) ? 0 : 1);
