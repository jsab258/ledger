// Builds: 8.11.2 8.11.1 TP-05 TP-06.2 TP-06.6 (the fixed step, the accumulator, the job queue, the tick log).
// Logic runs in whole steps of one length. A frame's elapsed time is banked and spent in whole steps, at
// most a set number a frame: beyond that the game slows, it never spirals. Heavy work is cut into pieces
// and spread over frames by the job queue, inside its allowance a frame. A job's result enters the world
// only at its due step, so the world never depends on how quickly a machine got through the pieces.
// Real time is read only by the stopwatch the shell hands in, and only for the tick log: no outcome reads it.
import { num } from './data.js';
import { STEP_SECONDS } from './time.js';

export const MAX_STEPS_A_FRAME = num('tech.max_steps_per_frame');
export const JOB_MS_A_FRAME = num('tech.job_queue_ms_per_frame');
export const LOGIC_P999_MS = num('tech.logic_p999_ms');
export const TOWN_STEP_MAX_MS = num('tech.town_step_max_ms');
export const FAST_STEPS_CAP = num('tech.fast_steps_per_logic_step_cap');

// Speed-up (the wait key): how many whole world steps one logic step runs when time is to run `times` as
// fast. More fixed steps, never a bigger one (8.11.2; TECH-PLAN 5), and never more than the cap, which is a
// count and not a stopwatch reading: the same keys give the same world on a slow machine and a fast one.
export function worldStepsFor(times) {
  if (!(times > 1)) return 1;
  return Math.max(1, Math.min(Math.round(times), FAST_STEPS_CAP));
}

// The accumulator. spend(frameSeconds) answers how many whole steps this frame owes; alpha is the
// leftover share of a step, by which the renderer places each figure between its last two step positions.
export function createBank() {
  let banked = 0;
  return {
    spend(frameSeconds) {
      banked += Math.max(0, frameSeconds);
      let steps = Math.floor(banked / STEP_SECONDS + 1e-9);
      if (steps > MAX_STEPS_A_FRAME) {
        steps = MAX_STEPS_A_FRAME;
        banked = 0; // the frame was too long: the game slows by the time left over
      } else banked = Math.max(0, banked - steps * STEP_SECONDS);
      return steps;
    },
    get alpha() {
      return Math.min(1, banked / STEP_SECONDS);
    },
    reset() {
      banked = 0;
    },
  };
}

// The job queue. add() takes a job: piece() does one small piece and answers true when the work is done;
// apply() writes the result into the world; dueInSteps says at which step from now it is applied.
// work() runs pieces until the frame's allowance is spent. due(tick) is called every logic step: a job
// whose step has come is applied, and finished first if its pieces were not (the time is logged all the same).
export function createJobQueue(stopwatch = () => 0) {
  const jobs = [];
  let seq = 0;
  const q = {
    lastMs: 0, // what the queue spent in the last frame or step
    worstMs: 0,
    add({ what, piece, apply, dueTick }) {
      if (typeof piece !== 'function' || typeof apply !== 'function' || !Number.isInteger(dueTick)) throw new Error('a job needs piece, apply and a due tick: ' + what);
      const job = { id: ++seq, what, piece, apply, dueTick, done: false };
      jobs.push(job);
      return job.id;
    },
    get waiting() {
      return jobs.length;
    },
    work() {
      const t0 = stopwatch();
      let spent = 0;
      for (const job of jobs) {
        while (!job.done && spent < JOB_MS_A_FRAME) {
          job.done = job.piece() === true;
          spent = stopwatch() - t0;
        }
        if (spent >= JOB_MS_A_FRAME) break;
      }
      q.lastMs += spent;
      return spent;
    },
    due(tick) {
      const t0 = stopwatch();
      let applied = 0;
      for (let i = 0; i < jobs.length; ) {
        const job = jobs[i];
        if (job.dueTick > tick) {
          i++;
          continue;
        }
        let guard = 0;
        while (!job.done && guard++ < 1e6) job.done = job.piece() === true;
        job.apply();
        jobs.splice(i, 1);
        applied++;
      }
      if (applied) q.lastMs += stopwatch() - t0;
      return applied;
    },
    // called at the end of each frame or stepped tick: closes the reading and starts the next
    close() {
      const ms = q.lastMs;
      if (ms > q.worstMs) q.worstMs = ms;
      q.lastMs = 0;
      return ms;
    },
  };
  return q;
}

// The tick log: every logic step's time, as the shell measured it. The monitors drain tickMs; the game
// keeps its own ring for perf(), so a reader never empties the other's record. Never saved.
export function createTickLog(keep) {
  const ring = new Float64Array(keep);
  let n = 0;
  const log = {
    tickMs: [],
    townMs: 0,
    ticks: 0,
    note(ms, townMs) {
      log.tickMs.push(ms);
      if (log.tickMs.length > keep) log.tickMs.splice(0, log.tickMs.length - keep);
      log.townMs = townMs;
      ring[n % keep] = ms;
      n++;
      log.ticks = n;
    },
    // median, 99th, 99.9th and worst over the last `over` ticks kept
    read(over = keep) {
      const k = Math.min(n, keep, over);
      const a = new Float64Array(k);
      for (let i = 0; i < k; i++) a[i] = ring[(n - 1 - i + keep * 2) % keep];
      a.sort();
      const at = (p) => (k ? a[Math.min(k - 1, Math.ceil(p * k) - 1)] : 0);
      return { ticks: k, medianMs: at(0.5), p99Ms: at(0.99), p999Ms: at(0.999), worstMs: k ? a[k - 1] : 0 };
    },
  };
  return log;
}
