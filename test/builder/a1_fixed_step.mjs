// A1 builder's test (8.11.2 TP-05 L5): the fixed step's own pieces, under Node, with the harness's clock.
//   node test/builder/a1_fixed_step.mjs        exit 0 when every case holds
// Cases: the same real time banked at 30, 60 and 144 frames a second owes the same steps; a long frame owes
// at most five; a job's result enters the world at its due tick whatever the stopwatch says; a stream of
// chance put back from a save draws what it would have drawn; the tick log keeps its own ring when a reader
// drains tickMs; TP-01's trace of spikes keeps a slow step with its parts; TP-06.1's and TP-06.6's budget rows
// judge each reading against its own data row.
import { install } from '../../harness/clock.mjs';
import { CLOCK_OPTIONS, STEP_SECONDS, START_GAME_MINUTE, chance, clock, clockState, restoreClock, tickOfMinute, TICKS_PER_GAME_MINUTE } from '../../src/game/time.js';
import { createBank, createJobQueue, createTickLog, createPassTimes, MAX_STEPS_A_FRAME, worldStepsFor, FAST_STEPS_CAP, budgetRows, SPIKE_AT_MS, SPIKE_KEEP, LOGIC_P999_MS, TOWN_STEP_MAX_MS, FRAME_MEDIAN_MS, FRAME_WORST_MS, FRAME_NEVER_OVER_MS } from '../../src/game/step.js';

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
// the minute a tick stands for is worked out here from the data's own figures (the game itself never asks it)
check('a game minute and its tick agree both ways', tickOfMinute(START_GAME_MINUTE + 14040 / TICKS_PER_GAME_MINUTE) === 14040 && tickOfMinute(START_GAME_MINUTE) === 0, null);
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

// 8. TP-01, the trace of spikes: a slow step is kept with what each part took and counted by its heaviest part;
// a quick step leaves no trace; the trace keeps only its latest steps; the readers' records are untouched
{
  const parts = ['first part', 'second part', 'third part'];
  const t = createTickLog(600, parts);
  const laps = new Float64Array(3);
  const step = (ms, a, b, c, town = 0, world = 1, worst = 0, minute = 0, pass = '') => { laps[0] = a; laps[1] = b; laps[2] = c; t.note(ms, town, laps, world, worst, minute, pass); };
  for (let i = 0; i < 50; i++) step(SPIKE_AT_MS / 4, SPIKE_AT_MS / 8, SPIKE_AT_MS / 16, SPIKE_AT_MS / 16);
  check('a quick step leaves no trace', t.spikes.length === 0 && t.slow.steps === 0 && t.ticks === 50, t.slow);
  step(SPIKE_AT_MS * 5, SPIKE_AT_MS, SPIKE_AT_MS * 3.5, SPIKE_AT_MS / 2, 0.75, 12, SPIKE_AT_MS * 3, 14040.5, 'shops.hourly 2.5 ms');
  const k = t.spikes[0];
  check('a slow step is kept with its parts, its heaviest part, the town share, the world steps and the game minute', t.spikes.length === 1 && k.heaviest === 'second part' && k.parts['second part'] === SPIKE_AT_MS * 3.5 && k.parts['first part'] === SPIKE_AT_MS && k.ms === SPIKE_AT_MS * 5 && k.townMs === 0.75 && k.worldSteps === 12 && k.worstWorldStepMs === SPIKE_AT_MS * 3 && k.gameMinute === 14040.5 && k.slowestPass === 'shops.hourly 2.5 ms' && k.tick === 51 && t.slow.heaviest['second part'] === 1, k);
  step(SPIKE_AT_MS, SPIKE_AT_MS, 0, 0);
  check('a step exactly at the line is kept, and a part that took nothing is left out', t.spikes.length === 2 && t.spikes[1].heaviest === 'first part' && !('second part' in t.spikes[1].parts), t.spikes[1]);
  for (let i = 0; i < SPIKE_KEEP + 10; i++) step(SPIKE_AT_MS * 2, 0, 0, SPIKE_AT_MS * 2);
  check('the trace keeps its latest ' + SPIKE_KEEP + ' slow steps and still counts every one', t.spikes.length === SPIKE_KEEP && t.slow.steps === SPIKE_KEEP + 12 && t.slow.heaviest['third part'] === SPIKE_KEEP + 10 && t.spikes[SPIKE_KEEP - 1].tick === t.ticks, [t.spikes.length, t.slow]);
  step(SPIKE_AT_MS * 7, SPIKE_AT_MS * 7, 0, 0);
  for (let i = 0; i < SPIKE_KEEP + 3; i++) step(SPIKE_AT_MS * 3, 0, SPIKE_AT_MS * 3, 0);
  check('the slowest steps are kept apart from the latest, slowest first, when the latest have turned over', t.slowest.length === SPIKE_KEEP && t.slowest[0].ms === SPIKE_AT_MS * 7 && t.slowest[1].ms === SPIKE_AT_MS * 5 && t.slowest[2].ms === SPIKE_AT_MS * 3 && !t.spikes.some((q) => q.ms === SPIKE_AT_MS * 7) && t.slowest.every((q, i) => i === 0 || t.slowest[i - 1].ms >= q.ms), t.slowest.slice(0, 3));
  const plain = createTickLog(600);
  plain.note(SPIKE_AT_MS * 9, 0);
  check('a log given no parts keeps no trace (the frame log)', plain.spikes.length === 0 && plain.slow.steps === 0 && plain.read().worstMs === SPIKE_AT_MS * 9, plain.slow);
  const r8 = t.read();
  check('the reading holds the town step\'s worst over the same ticks', r8.townWorstMs === 0.75 && r8.ticks === t.ticks, r8);
}
// 9. TP-06.1 and TP-06.6, the budget rows: each reading against its own data row; too few ticks is not judged
{
  const good = { ticks: 6000, medianMs: 0.2, p99Ms: 0.8, p999Ms: LOGIC_P999_MS - 0.1, worstMs: 7, townWorstMs: TOWN_STEP_MAX_MS };
  const frames = { ticks: 6000, medianMs: FRAME_MEDIAN_MS, p99Ms: 20, p999Ms: FRAME_WORST_MS, worstMs: FRAME_NEVER_OVER_MS };
  const by = (rows) => Object.fromEntries(rows.map((q) => [q.row, q]));
  const a = by(budgetRows(good, frames));
  check('six budget rows, the frame\'s three among them, each inside at its own line', Object.keys(a).length === 6 && ['tech.frame_median_ms', 'tech.frame_worst_ms', 'tech.frame_never_over_ms', 'tech.logic_median_ms', 'tech.logic_p999_ms', 'tech.town_step_max_ms'].every((key) => a[key] && a[key].inside === true), a);
  const bad = by(budgetRows({ ...good, p999Ms: LOGIC_P999_MS, townWorstMs: TOWN_STEP_MAX_MS + 0.1 }, { ...frames, medianMs: FRAME_MEDIAN_MS + 0.1, p999Ms: FRAME_WORST_MS + 0.1, worstMs: FRAME_NEVER_OVER_MS + 0.1 }));
  check('a build fails at the budget itself: the logic step at its line is outside (it must be under), the others just over theirs', bad['tech.logic_p999_ms'].inside === false && bad['tech.town_step_max_ms'].inside === false && bad['tech.frame_median_ms'].inside === false && bad['tech.frame_worst_ms'].inside === false && bad['tech.frame_never_over_ms'].inside === false && bad['tech.logic_median_ms'].inside === true, bad);
  const few = by(budgetRows({ ...good, ticks: 599 }, null));
  check('too few ticks, or no frames at all, is not judged: never passed', few['tech.logic_p999_ms'].inside === null && few['tech.frame_median_ms'].inside === null && few['tech.frame_median_ms'].readMs === null, few);
}
// 10. B-031: the sounds a step asks for are made by the page after the step. The tick log keeps the making's time
// apart from the step's; and src/audio.js holds a sound asked for inside a step and makes every one of them at the
// step's end, in the order asked, while a sound asked for outside a step is made at once (a stand-in for the
// browser's sound context counts what is really made).
{
  const t = createTickLog(600, ['only part']);
  const laps = new Float64Array(1);
  t.note(SPIKE_AT_MS / 2, 0, laps, 1, 0, 600, '');
  t.noteAfter('sounds', SPIKE_AT_MS * 3, 7, 600.5);
  t.noteAfter('sounds', SPIKE_AT_MS / 4, 1, 601);
  t.noteAfter('car bodies', SPIKE_AT_MS * 2, 1, 602);
  const s = t.after.sounds;
  check('the page\'s work after a step is kept apart from the step, by kind: counted, its slowest named, and never in the step\'s own time', s.steps === 2 && s.made === 8 && s.slowSteps === 1 && s.worstMs === SPIKE_AT_MS * 3 && s.worstTick === 1 && s.worstGameMinute === 600.5 && s.worstMade === 7 && t.after['car bodies'].made === 1 && t.after['car bodies'].worstMs === SPIKE_AT_MS * 2 && t.read().worstMs === SPIKE_AT_MS / 2 && t.slow.steps === 0, t.after);
  // the stand-in sound context: every part made is counted, and a started source is a sound really made
  const made = { osc: 0, started: 0, order: [] };
  const param = () => ({ value: 0, setValueAtTime() {}, exponentialRampToValueAtTime() {}, linearRampToValueAtTime() {}, setTargetAtTime() {}, cancelScheduledValues() {} });
  const node = (extra = {}) => ({ connect() {}, gain: param(), frequency: param(), detune: param(), Q: param(), ...extra });
  class Ctx {
    constructor() { this.sampleRate = 8; this.currentTime = 0; this.state = 'running'; this.destination = node(); }
    createGain() { return node(); }
    createBiquadFilter() { return node(); }
    createConvolver() { return node(); }
    createBuffer(ch, len) { return { getChannelData: () => new Float32Array(Math.ceil(len)) }; }
    createBufferSource() { return node({ start() { made.started++; }, stop() {} }); }
    createOscillator() { made.osc++; return node({ start() { made.started++; made.order.push(this.frequency.at); }, stop() {}, frequency: { ...param(), at: null, setValueAtTime(f) { this.at = f; } } }); }
  }
  globalThis.window = globalThis.window || globalThis;
  globalThis.window.AudioContext = Ctx;
  const audio = await import('../../src/audio.js');
  audio.initAudio();
  const base = { osc: made.osc, started: made.started };
  const mix0 = audio.MIX.length;
  audio.sfx('bell:5', 0.5);
  const atOnce = made.osc - base.osc;
  audio.holdSounds();
  audio.sfx('bell:12', 0.5);
  audio.sfx('door');
  const heldOsc = made.osc - base.osc - atOnce,
    asked = audio.MIX.length - mix0;
  const n = audio.makeHeldSounds();
  const afterOsc = made.osc - base.osc - atOnce;
  audio.sfx('bell:2', 0.5);
  const again = made.osc - base.osc - atOnce - afterOsc;
  check('outside a step a sound is made at once (five strokes, five tones)', atOnce === 5, atOnce);
  check('inside a step the asking is kept at once and nothing is made until the step ends', heldOsc === 0 && asked === 3 && audio.MIX[mix0 + 1].n === 'bell:12' && audio.MIX[mix0 + 2].n === 'door', [heldOsc, asked]);
  check('at the step\'s end every held sound is really made, none dropped (twelve strokes, the door\'s tone and its noise), and the hold is over', n === 14 && afterOsc === 13 && again === 2 && audio.makeHeldSounds() === 0, [n, afterOsc, again]);
}

// 11. B-035: the systems' passes timed for the trace. The minute, hourly and daily passes are always timed and the
// slowest is named; the every-step pass is timed only under the probe's switch, and then the logic step's answer
// also names the system and pass that took the most in all its world steps. Each answer starts the next afresh.
{
  const p = createPassTimes();
  const a = SPIKE_AT_MS;
  check('the every-step pass is not timed unless a probe asks; the minute, hourly and daily passes always are', !p.times('step') && p.times('minute') && p.times('hourly') && p.times('daily') && !p.times('hotspots'), null);
  p.note('one.minute', a);
  p.note('two.hourly', a * 3);
  const plain = p.take();
  check('with the switch off the answer is the slowest pass alone, as before, and the next step starts afresh', plain === 'two.hourly ' + a * 3 + ' ms' && p.take() === '', [plain]);
  check('the switch turns on and says so', p.everyStep(true) === true && p.times('step'), null);
  const n = FAST_STEPS_CAP; // as many world steps as one logic step runs while waiting (the data row's count)
  for (let i = 0; i < n; i++) p.note('one.step', a); // one system's pass at every world step, none the slowest alone
  p.note('two.step', a * 2);
  const all = p.take();
  check('with the switch on the answer also names the pass that took the most in all the logic step\'s world steps', n > 2 && all === 'two.step ' + a * 2 + ' ms; most in all: one.step ' + a * n + ' ms in ' + n + ' calls' && p.take() === '', [all]);
  p.note('one.step', a);
  check('the switch turns off again and what was added up is dropped', p.everyStep(false) === false && !p.times('step') && p.take() === 'one.step ' + a + ' ms' && p.take() === '', null);
}

// 12. B-038: a launch starts the tick log afresh, so its record holds that launch's own steps and none the page
// ran before it. The list the monitors drain stays the same list (they read it by its path each time).
{
  const t = createTickLog(600, ['only part']);
  const laps = new Float64Array(1);
  const list = t.tickMs;
  for (let i = 0; i < 5; i++) t.note(SPIKE_AT_MS * 2, SPIKE_AT_MS, laps, 1, 0, 600 + i, '');
  t.noteAfter('sounds', SPIKE_AT_MS, 1, 600);
  const before = [t.tickMs.length, t.ticks, t.slow.steps, t.spikes.length, t.slowest.length, t.read().ticks];
  t.fresh();
  const r = t.read();
  check('a launch starts the tick log afresh: no tick time, no count, no trace and no after-step work is left from before it', before.join() === '5,5,5,5,5,5' && t.tickMs === list && list.length === 0 && t.ticks === 0 && t.townMs === 0 && t.slow.steps === 0 && Object.keys(t.slow.heaviest).length === 0 && t.spikes.length === 0 && t.slowest.length === 0 && Object.keys(t.after).length === 0 && r.ticks === 0 && r.worstMs === 0 && r.townWorstMs === 0, [before, r]);
  t.note(SPIKE_AT_MS / 2, 0, laps, 1, 0, 700, '');
  check('and the first step after it is the log\'s first', t.ticks === 1 && t.tickMs.length === 1 && t.read().ticks === 1 && t.read().worstMs === SPIKE_AT_MS / 2, [t.ticks]);
}

// 13. B-042: a minding job's clock (1.6.5) counts one step of time a world step, at walking pace and while he
// waits alike (the speed-up is more whole steps, 8.11.2, so the waiting speed is never counted a second time).
// The system's own text is run here, src/game/jobsx.js as it stands, with the neighbours that reach the page's
// files stood in (core, state, events, money, out, way, foot); its rules, its jobs, its piece and the clock are
// the real ones. Every job with a minding step is stood through twice from 18:00: once at walking pace, once waiting.
{
  const { readFileSync, readdirSync } = await import('node:fs');
  const { RULES } = await import('../../src/rules.js');
  const { JOBS } = await import('../../src/game/tune/jobsx.js');
  const home = new URL('../../src/game/', import.meta.url);
  const real = ['../rules.js', './tune/jobsx.js', './pieces/jobs.js', '../util.js', './data.js']; // data.js: its numbers from data/tune.json (A3)
  const G = { t: 0, fast: 1, paused: false, tom: { space: null }, car: {}, story: { objective: '', flags: {} }, x: { crime: { goods: [], haggles: [] }, foot: {} } };
  const xs = {};
  const got = { system: null, earned: [], acts: [] };
  globalThis.__a1Neighbours = {
    './core.js': { register: (sys) => { got.system = sys; }, X: (id) => xs[id], write() {}, tell() {}, hourNow: () => (G.t / 60) % 24, dayNow: () => Math.floor(G.t / 1440), here: () => null, P_: () => null, emit() {}, on() {}, PLACES: new Proxy({}, { get: () => ({ x: 0, z: 0, name: 'the place' }) }), tomXZ: () => [0, 0] },
    '../state.js': { G },
    '../events.js': { act: (what) => got.acts.push(what) },
    '../money.js': { earn: (pence) => got.earned.push(pence) },
    './out.js': { choose() {}, scene() {}, say() {} },
    './way.js': { direct() {}, goalDone() {} },
    './foot.js': { startTail() {} },
  };
  const text = readFileSync(new URL('jobsx.js', home), 'utf8');
  const lines = text.split('\n').filter((l) => l.startsWith('import '));
  const stood = text.replace(/^import \{([^}]*)\} from '([^']*)';$/gm, (m, names, from) => (real.includes(from) ? 'import {' + names + "} from '" + new URL(from, home).href + "';" : 'const {' + names.replace(/ as /g, ': ') + "} = globalThis.__a1Neighbours['" + from + "'];"));
  let loaded = '';
  try { await import('data:text/javascript;base64,' + Buffer.from(stood).toString('base64')); } catch (e) { loaded = String(e && e.message); }
  const sys = got.system;
  check('the jobs system loads under Node with its neighbours stood in, every import line read', !loaded && !!sys && sys.id === 'jobsx' && lines.length === 12 && !/^import [^\n]*from '\.{1,2}\//m.test(stood), [loaded, lines.length]);
  const waitTimes = RULES.tom.waitingTimeRunsTimes;
  const day = 1440, six = 18 * 60;
  const stand = (id, fast) => {
    install(globalThis, 1990, CLOCK_OPTIONS);
    const from = Math.floor(START_GAME_MINUTE / day) * day + six + (START_GAME_MINUTE % day > six ? day : 0);
    clock().set(tickOfMinute(from));
    xs.jobsx = sys.fresh(); got.earned.length = 0; got.acts.length = 0;
    G.fast = 1; G.t = clock().gameMinutes;
    sys.hook.start(id);
    const job = sys.hook.job(id), spec = JOBS.find((j) => j.id === id);
    const want = spec.steps.find((st) => st.mind).mind.minutes;
    job.step = spec.steps.findIndex((st) => st.mind);
    G.fast = fast;
    let worldSteps = 0, logicSteps = 0, worstDrift = 0;
    const m0 = clock().gameMinutes;
    while (job.st === 'taken' && worldSteps < want * TICKS_PER_GAME_MINUTE * 3) {
      logicSteps++;
      for (let i = worldStepsFor(G.fast); i > 0 && job.st === 'taken'; i--) {
        clock().step(); G.t = clock().gameMinutes; worldSteps++;
        sys.step(STEP_SECONDS);
        worstDrift = Math.max(worstDrift, Math.abs(job.mindT - (clock().gameMinutes - m0)));
      }
    }
    return { id, fast, st: job.st, want, worldSteps, logicSteps, minutes: clock().gameMinutes - m0, mindT: job.mindT, worstDrift, earned: got.earned.slice(), acts: got.acts.slice() };
  };
  const ids = sys ? JOBS.filter((j) => j.steps.some((st) => st.mind)).map((j) => j.id) : [];
  const runs = ids.map((id) => [stand(id, 1), stand(id, waitTimes)]);
  const near = (a, b, by) => Math.abs(a - b) <= by;
  check('there are minding jobs to stand through, and the waiting speed is more than walking pace', ids.length >= 1 && waitTimes > 1 && worldStepsFor(waitTimes) > 1, [ids, waitTimes]);
  check('a minding job is done after its own minutes of the town\'s clock, at walking pace', runs.length > 0 && runs.every(([a]) => a.st === 'done' && near(a.worldSteps, a.want * TICKS_PER_GAME_MINUTE, 1) && near(a.minutes, a.want, 0.02) && a.worstDrift < 1e-6 && a.acts.includes('minded')), runs.map(([a]) => a));
  check('waited through, the same job takes the same world steps and the same minutes of the clock, in fewer logic steps: the waiting speed is not counted twice', runs.length > 0 && runs.every(([a, b]) => b.st === 'done' && b.worldSteps === a.worldSteps && b.minutes === a.minutes && b.mindT === a.mindT && b.worstDrift < 1e-6 && b.logicSteps < a.logicSteps && near(b.logicSteps, a.worldSteps / worldStepsFor(waitTimes), 1)), runs.map(([, b]) => b));
  check('and it pays the same either way (the minding family is paid by the minutes stood)', runs.length > 0 && runs.every(([a, b]) => JSON.stringify(a.earned) === JSON.stringify(b.earned)) && runs.some(([a]) => a.earned.length === 1 && a.earned[0] > 0), runs.map(([a, b]) => [a.id, a.earned, b.earned]));
  // and no system counts by the waiting speed: its only reader in the systems names the waiting state
  const walk = (dir) => readdirSync(dir, { withFileTypes: true }).flatMap((d) => (d.isDirectory() ? walk(new URL(d.name + '/', dir)) : d.name.endsWith('.js') ? [new URL(d.name, dir)] : []));
  const counted = walk(home).flatMap((u) => readFileSync(u, 'utf8').split('\n').map((l, i) => [u.pathname.split('/src/game/')[1] + ':' + (i + 1), l])).filter(([, l]) => /G\.fast/.test(l) && !/G\.fast\s*>\s*1\s*\?/.test(l));
  check('no system in src/game/ counts anything by the waiting speed', counted.length === 0, counted.map(([at]) => at));
}

for (const x of results) console.log((x.ok ? 'PASS ' : 'FAIL ') + x.what + (x.ok ? '' : ' ' + JSON.stringify(x.detail)));
process.exit(results.every((x) => x.ok) ? 0 : 1);
