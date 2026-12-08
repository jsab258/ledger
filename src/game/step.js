// Builds: 8.11.2 8.11.1 TP-01 TP-05 TP-06.1 TP-06.2 TP-06.6 (the fixed step, the accumulator, the job queue, the tick log;
// TP-01 the trace of spikes; TP-06.1 the frame's budget rows beside the logic step's and the town step's).
// Logic runs in whole steps of one length. A frame's elapsed time is banked and spent in whole steps, at
// most a set number a frame: beyond that the game slows, it never spirals. Heavy work is cut into pieces
// and spread over frames by the job queue, inside its allowance a frame. A job's result enters the world
// only at its due step, so the world never depends on how quickly a machine got through the pieces.
// Real time is read only by the stopwatch the shell hands in, and only for the tick log: no outcome reads it.
import { num } from './data.js';
import { STEP_SECONDS } from './time.js';
// numbers from data/tune.json (A3: numbers only in data files, each with its src)
const N_AT_ARG_0_0P5 = num('code.step.at_arg_0_0p5');
const N_AT_ARG_0_0P99 = num('code.step.at_arg_0_0p99');
const N_AT_ARG_0_0P999 = num('code.step.at_arg_0_0p999');
const N_DUE = num('code.step.due');
const N_FLOOR_ARG_0 = num('code.step.floor_arg_0');
const N_ROUND = num('code.step.round');
const N_V = num('code.step.v');
const N_X = num('code.step.x');

export const MAX_STEPS_A_FRAME = num('tech.max_steps_per_frame');
export const JOB_MS_A_FRAME = num('tech.job_queue_ms_per_frame');
export const LOGIC_P999_MS = num('tech.logic_p999_ms');
export const TOWN_STEP_MAX_MS = num('tech.town_step_max_ms');
export const FAST_STEPS_CAP = num('tech.fast_steps_per_logic_step_cap');
export const FRAME_MEDIAN_MS = num('tech.frame_median_ms');
export const FRAME_WORST_MS = num('tech.frame_worst_ms');
export const FRAME_NEVER_OVER_MS = num('tech.frame_never_over_ms');
export const LOGIC_MEDIAN_MS = num('tech.logic_median_ms');
export const SPIKE_AT_MS = num('tech.spike_trace_at_ms');
export const SPIKE_KEEP = num('tech.spike_trace_keep_steps');

// The systems' passes, timed for the trace of spikes (TP-01; core.js hands each pass's time in). It keeps the
// slowest single pass of the logic step by name. The minute, hourly and daily passes are always timed. The
// every-step pass is timed only when a probe asks (B-035): then the times of one logic step are also added up
// by system and pass, since while waiting a logic step runs the every-step pass several times, and the answer
// names the one that took the most in all. take() gives the logic step's answer and starts the next afresh.
// Timings only: nothing of the world reads them.
export function createPassTimes() {
  let slowPass = '',
    slowMs = 0,
    everyStep = false;
  const sums = new Map(); // filled only while the probe's switch is on
  const r2 = (x) => Math.round(x * N_X) / N_ROUND;
  return {
    everyStep(on) {
      everyStep = !!on;
      sums.clear();
      return everyStep;
    },
    times: (name) => name === 'minute' || name === 'hourly' || name === 'daily' || (everyStep && name === 'step'),
    note(pass, ms) {
      if (ms > slowMs) {
        slowMs = ms;
        slowPass = pass;
      }
      if (everyStep) {
        const q = sums.get(pass);
        if (q) {
          q.ms += ms;
          q.calls++;
        } else sums.set(pass, { ms, calls: 1 });
      }
    },
    take() {
      let r = slowPass ? slowPass + ' ' + r2(slowMs) + ' ms' : '';
      if (everyStep && sums.size) {
        let top = '',
          most = null;
        for (const [k, q] of sums)
          if (most === null || q.ms > most.ms) {
            top = k;
            most = q;
          }
        r += (r ? '; ' : '') + 'most in all: ' + top + ' ' + r2(most.ms) + ' ms in ' + most.calls + (most.calls === 1 ? ' call' : ' calls');
      }
      sums.clear();
      slowPass = '';
      slowMs = 0;
      return r;
    },
  };
}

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
      let steps = Math.floor(banked / STEP_SECONDS + N_FLOOR_ARG_0);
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
        while (!job.done && guard++ < N_DUE) job.done = job.piece() === true;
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
//
// The trace of spikes (TP-01: the measured baseline's first item; 8.11.1 "the spikes, not the average, are the
// fault; their cause is untraced"). When the shell hands in what each part of a step took (parts: their names;
// laps: their times in that order), every step at or over the trace's line (a data row) is counted by the part
// that took the most of it, and the latest of them and the slowest of them are kept whole: the log's own tick, the
// game minute, the time, the town step's share, how many world steps it ran (more than one while he waits), the
// slowest of those, and the slowest minute, hourly or daily pass of one system in it (game/core.js). One
// part named again and again is heavy work for the job queue; every part named in its turn is the machine
// pausing on whatever ran. Read only by perf's readers; no outcome reads it.
export function createTickLog(keep, parts = null) {
  const ring = new Float64Array(keep);
  const townRing = new Float64Array(keep);
  let n = 0;
  const r2 = (v) => Math.round(v * N_V) / N_ROUND;
  const log = {
    tickMs: [],
    townMs: 0,
    ticks: 0,
    spikes: [], // the latest slow steps, oldest first
    slowest: [], // the slowest steps since the page opened, slowest first
    slow: { atMs: SPIKE_AT_MS, steps: 0, heaviest: {} }, // every slow step since the page opened, by its heaviest part
    // The page's work after a step, by kind (the sounds the step asked for; the next car's body made ready).
    // The shell times it apart from the step, so the trace still shows where that time went: it is in the
    // frame, not in the logic step. steps: how many steps had any; made: how many makings; slowSteps: how many
    // took the trace's line or more; worst: the slowest, with its tick, game minute and count.
    after: {},
    noteAfter(kind, ms, made, gameMinute) {
      const s = log.after[kind] || (log.after[kind] = { steps: 0, made: 0, totalMs: 0, slowSteps: 0, worstMs: 0, worstTick: 0, worstGameMinute: null, worstMade: 0 });
      s.steps++;
      s.made += made | 0;
      s.totalMs = r2(s.totalMs + ms);
      if (ms >= SPIKE_AT_MS) s.slowSteps++;
      if (ms > s.worstMs) {
        s.worstMs = r2(ms);
        s.worstTick = n;
        s.worstGameMinute = Number.isFinite(gameMinute) ? r2(gameMinute) : null;
        s.worstMade = made | 0;
      }
    },
    note(ms, townMs, laps, worldSteps, worstWorldMs, gameMinute, slowestPass) {
      log.tickMs.push(ms);
      if (log.tickMs.length > keep) log.tickMs.splice(0, log.tickMs.length - keep);
      log.townMs = townMs;
      ring[n % keep] = ms;
      townRing[n % keep] = townMs;
      n++;
      log.ticks = n;
      if (parts && laps && ms >= SPIKE_AT_MS) {
        const took = {};
        let top = parts[0],
          most = -1;
        for (let i = 0; i < parts.length; i++) {
          const v = laps[i];
          if (v > 0) took[parts[i]] = r2(v);
          if (v > most) {
            most = v;
            top = parts[i];
          }
        }
        log.slow.steps++;
        log.slow.heaviest[top] = (log.slow.heaviest[top] || 0) + 1;
        const kept = { tick: n, gameMinute: Number.isFinite(gameMinute) ? r2(gameMinute) : null, ms: r2(ms), townMs: r2(townMs), worldSteps: worldSteps | 0, worstWorldStepMs: r2(worstWorldMs || 0), heaviest: top, slowestPass: slowestPass || '', parts: took };
        log.spikes.push(kept);
        if (log.spikes.length > SPIKE_KEEP) log.spikes.shift();
        const worst = log.slowest;
        if (worst.length < SPIKE_KEEP || ms > worst[worst.length - 1].ms) {
          let at = worst.length;
          while (at > 0 && worst[at - 1].ms < kept.ms) at--;
          worst.splice(at, 0, kept);
          if (worst.length > SPIKE_KEEP) worst.pop();
        }
      }
    },
    // A launch starts the log afresh (B-038): its record then holds that launch's own steps and no step the page
    // ran on the machine's clock before the launch, whose count differs from one opening of the page to the next.
    fresh() {
      log.tickMs.length = 0;
      log.townMs = 0;
      n = 0;
      log.ticks = 0;
      log.spikes.length = 0;
      log.slowest.length = 0;
      log.slow.steps = 0;
      for (const k of Object.keys(log.slow.heaviest)) delete log.slow.heaviest[k];
      for (const k of Object.keys(log.after)) delete log.after[k];
    },
    // median, 99th, 99.9th and worst over the last `over` ticks kept, and the town step's worst over the same ticks
    read(over = keep) {
      const k = Math.min(n, keep, over);
      const a = new Float64Array(k);
      let townWorstMs = 0;
      for (let i = 0; i < k; i++) {
        const at = (n - 1 - i + keep * 2) % keep;
        a[i] = ring[at];
        if (townRing[at] > townWorstMs) townWorstMs = townRing[at];
      }
      a.sort();
      const at = (p) => (k ? a[Math.min(k - 1, Math.ceil(p * k) - 1)] : 0);
      return { ticks: k, medianMs: at(N_AT_ARG_0_0P5), p99Ms: at(N_AT_ARG_0_0P99), p999Ms: at(N_AT_ARG_0_0P999), worstMs: k ? a[k - 1] : 0, townWorstMs };
    },
  };
  return log;
}

// The budget rows (8.11.1: "each budget is a row the gate reads; a build fails at the budget itself"). TP-06.1
// is the frame's three rows (median, worst, never over), TP-06.2 the logic step's two, and the town step's one
// stands beside them; TP-06.6 is the rule that each is read against its own data row and none against another's.
// logic and frame are what a tick log's read() gives. A row with too few ticks behind it (under perf()'s least,
// 9.13.3) is not judged: inside is null, never true. The frame's rows mean his PC's frames (8.11.1: the cloud's
// software frames cannot judge feel), so a reader says which machine the readings are from.
export function budgetRows(logic, frame, leastTicks = num('tech.perf_window_ticks')) {
  const row = (key, budgetMs, from, readMs, under) => {
    const judged = !!from && from.ticks >= leastTicks && Number.isFinite(readMs);
    return { row: key, budgetMs, readMs: judged ? readMs : null, ticks: from ? from.ticks : 0, inside: judged ? (under ? readMs < budgetMs : readMs <= budgetMs) : null };
  };
  return [
    row('tech.frame_median_ms', FRAME_MEDIAN_MS, frame, frame && frame.medianMs, false),
    row('tech.frame_worst_ms', FRAME_WORST_MS, frame, frame && frame.p999Ms, false),
    row('tech.frame_never_over_ms', FRAME_NEVER_OVER_MS, frame, frame && frame.worstMs, false),
    row('tech.logic_median_ms', LOGIC_MEDIAN_MS, logic, logic && logic.medianMs, false),
    row('tech.logic_p999_ms', LOGIC_P999_MS, logic, logic && logic.p999Ms, true),
    row('tech.town_step_max_ms', TOWN_STEP_MAX_MS, logic, logic && logic.townWorstMs, false),
  ];
}
