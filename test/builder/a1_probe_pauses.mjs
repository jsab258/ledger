// A1 builder's probe (TP-01 the trace of spikes; 8.11.1 "the spikes, not the average, are the fault; their cause
// is untraced"; TP-06.2; B-019's audit): is a slow logic step the game's work or the browser's pause?
//   node test/builder/a1_probe_pauses.mjs DIST LOGFILE [seed] [ticks] [wait|walk]
// The window as a1_probe_spikes.mjs reaches it (launch; New game by one Enter; Escape on the ferry shot; single
// ticks until control() says input moves Frank), then `ticks` single steps with the monitors' reading after each,
// the wait key held if asked, while the browser's own trace runs (Chromium's tracing: its memory clearing, its
// compiling, and every mark's time on the clock beside the page thread's time on the processor). Every step
// leaves a mark in that trace as it starts and as it ends, a step at or over the trace's line (data row
// tech.spike_trace_at_ms) a third with its time, and afterwards each such step is laid over the browser's record:
//   memory clearing  the browser's own clearing of memory on the page's thread, inside the step's time
//   compiling        the browser making or remaking the page's code, inside the step's time
//   off the processor  the step's time on the clock less the page thread's time on the processor between the
//                      step's two marks (the machine gave the processor to something else: two cores, the
//                      picture drawn in software), by the trace's own two clocks
// What is left is the game's own work. A step counts as a pause when memory clearing and time off the processor
// together are half of it or more. The lines (1 ms to mark, 4 ms the budget) come from data/tune.json.
// The trace costs time of its own, so this reading names causes; it is not a budget reading.
// Not a driver and not an oracle: it acts only through the door and reads timings, never the world.
import fs from 'node:fs';
import path from 'node:path';
import url from 'node:url';
import { openGame, tickAndWatch, percentile } from '../oracles/A1/lib.mjs';

const HERE = path.resolve(path.dirname(url.fileURLToPath(import.meta.url)), '..', '..');
const rows = JSON.parse(fs.readFileSync(path.join(HERE, 'data', 'tune.json'), 'utf8')).numbers;
const row = (key) => rows.find((x) => x.key === key).value;
const MARK_AT = row('tech.spike_trace_at_ms'),
  LINE = row('tech.logic_p999_ms');
const [dist, log, seedArg, nArg, waitArg] = process.argv.slice(2);
const seed = Number(seedArg || 1990),
  n = Number(nArg || row('tech.tick_log_keep_ticks')),
  wait = waitArg === 'wait';
const r2 = (x) => Math.round(x * 100) / 100;

const g = await openGame(dist, { seed, log });
try {
  await g.door.press({ device: 'keyboard', control: 'Enter', action: 'tap' });
  await g.door.tick({ steps: 1 });
  await g.door.press({ device: 'keyboard', control: 'Escape', action: 'tap' });
  let c = await g.door.control();
  for (let i = 0; !c.movesFrank && i < 2400; i++) {
    await g.door.tick({ steps: 1 });
    c = await g.door.control();
  }
  // every step from here is timed once more, outside the game, and a slow one leaves a mark in the browser's trace
  await g.page.evaluate((at) => {
    const L = window.LEDGER,
      inner = L.step;
    let k = 0;
    L.step = function () {
      console.timeStamp('a1-begin'); // every step's start, on the trace's two clocks (the wall's and the processor's)
      const t0 = performance.now();
      const r = inner.apply(this, arguments);
      const ms = performance.now() - t0;
      console.timeStamp('a1-end');
      k++;
      if (ms >= at) console.timeStamp('a1-slow|' + k + '|' + ms.toFixed(2));
      return r;
    };
  }, MARK_AT);
  await g.page.evaluate(() => window.__mon.snapshot()); // the title's and the shot's tick times are drained
  const browser = g.page.context().browser();
  await browser.startTracing(g.page, { categories: ['devtools.timeline', 'v8', 'disabled-by-default-v8.gc'] });
  if (wait) await g.door.press({ device: 'keyboard', control: 'KeyZ', action: 'down' });
  const tick = [];
  await tickAndWatch(g.page, g.door, n, 1, (s) => {
    if (Array.isArray(s.tickMs)) tick.push(...s.tickMs);
  });
  if (wait) await g.door.press({ device: 'keyboard', control: 'KeyZ', action: 'up' });
  const raw = (await browser.stopTracing()).toString('utf8');
  if (process.env.A1_KEEP_TRACE) fs.writeFileSync(process.env.A1_KEEP_TRACE, raw); // the whole trace, for the builder to read by hand
  const trace = JSON.parse(raw);
  const events = Array.isArray(trace) ? trace : trace.traceEvents || [];
  const faults = await g.page.evaluate(() => window.LEDGER.game.faults.slice(0, 5));

  // the marks, and the page's own thread (the one that left them)
  const marks = events.filter((e) => e.name === 'TimeStamp' && e.args && e.args.data && String(e.args.data.message || '').startsWith('a1-slow|'));
  const main = marks.length ? { pid: marks[0].pid, tid: marks[0].tid } : null;
  const onMain = (e) => main && e.pid === main.pid && e.tid === main.tid && e.ph === 'X' && typeof e.dur === 'number';
  const kind = (e) => (/GC|Scaveng|MarkCompact|Sweep/i.test(e.name) ? 'gc' : /compile|optimi[sz]|deopt|parse|lazy/i.test(e.name) ? 'compile' : null);
  const kept = { gc: [], compile: [] };
  for (const e of events) if (onMain(e)) { const k = kind(e); if (k) kept[k].push(e); }
  for (const k of Object.keys(kept)) kept[k].sort((a, b) => a.ts - b.ts);
  // how much of [from, to] (microseconds) the events of one kind cover, counted once where they nest
  const covered = (list, from, to) => {
    let at = from,
      sum = 0;
    for (const e of list) {
      if (e.ts + e.dur <= at) continue;
      if (e.ts >= to) break;
      const a = Math.max(e.ts, at),
        b = Math.min(e.ts + e.dur, to);
      if (b > a) {
        sum += b - a;
        at = b;
      }
    }
    return sum / 1000;
  };
  const begins = events.filter((e) => e.name === 'TimeStamp' && main && e.pid === main.pid && e.tid === main.tid && e.args && e.args.data && e.args.data.message === 'a1-begin').sort((x, y) => x.ts - y.ts);
  let bi = 0;
  const steps = [...marks].sort((x, y) => x.ts - y.ts).map((m) => {
    const [, k, ms] = String(m.args.data.message).split('|');
    const took = Number(ms),
      to = m.ts;
    while (bi + 1 < begins.length && begins[bi + 1].ts <= to) bi++; // the step's own start mark: the last one before its end
    const begin = begins.length && begins[bi].ts <= to ? begins[bi] : null;
    const from = begin ? begin.ts : m.ts - took * 1000;
    // the step's own time less the processor's time between its two marks: the machine gave the processor away
    // for at least that long inside the step (the marks sit just outside it, so this never counts too much)
    const off = begin && typeof begin.tts === 'number' && typeof m.tts === 'number' ? Math.max(0, took - (m.tts - begin.tts) / 1000) : null;
    const gc = covered(kept.gc, from, to),
      compile = covered(kept.compile, from, to);
    const pause = gc + (off || 0);
    return { step: Number(k), ms: took, memoryClearingMs: r2(gc), compilingMs: r2(compile), offTheProcessorMs: off === null ? null : r2(off), pause: pause >= took / 2 };
  });
  const over = steps.filter((s) => s.ms >= LINE);
  const count = (list) => ({ steps: list.length, pauses: list.filter((s) => s.pause).length, mostlyMemoryClearing: list.filter((s) => s.memoryClearingMs >= s.ms / 2).length, mostlyOffTheProcessor: list.filter((s) => s.offTheProcessorMs !== null && s.offTheProcessorMs >= s.ms / 2).length, mostlyCompiling: list.filter((s) => s.compilingMs >= s.ms / 2).length, theGamesOwnWork: list.filter((s) => !s.pause && s.compilingMs < s.ms / 2).length });
  const gcTop = kept.gc.filter((e) => /^(MinorGC|MajorGC)$/.test(e.name));
  // where each clearing fell: inside a step (between a start mark and the next thing after the step), or between steps
  // (in the harness's own reading of the monitors, which makes most of the page's litter)
  const ends = events.filter((e) => e.name === 'TimeStamp' && main && e.pid === main.pid && e.tid === main.tid && e.args && e.args.data && e.args.data.message === 'a1-end').sort((x, y) => x.ts - y.ts);
  let insideSteps = 0,
    insideMs = 0;
  for (const e of gcTop) {
    let lo = 0,
      hi = begins.length - 1,
      at = -1;
    while (lo <= hi) {
      const mid = (lo + hi) >> 1;
      if (begins[mid].ts <= e.ts) {
        at = mid;
        lo = mid + 1;
      } else hi = mid - 1;
    }
    const end = at >= 0 ? ends[at] : null;
    if (end && end.ts >= e.ts) {
      insideSteps++;
      insideMs += e.dur / 1000;
    }
  }
  console.log(
    JSON.stringify({
      dist: dist.split('/').pop(),
      seed,
      wait,
      reachedPlay: !!c.movesFrank,
      lines: { markAtMs: MARK_AT, budgetMs: LINE },
      window: { ticksAsked: n, ticksLogged: tick.length, p50: percentile(tick, 0.5), p99: percentile(tick, 0.99), p999: percentile(tick, 0.999), worst: tick.length ? Math.max(...tick) : null, stepsAtTheBudgetOrMore: tick.filter((x) => x >= LINE).length },
      trace: { events: events.length, marks: marks.length, pageThreadFound: !!main, memoryClearings: gcTop.length, memoryClearingTotalMs: r2(gcTop.reduce((a, e) => a + e.dur / 1000, 0)), memoryClearingWorstMs: r2(gcTop.reduce((a, e) => Math.max(a, e.dur / 1000), 0)), clearingsInsideAStep: insideSteps, clearingsInsideAStepMs: r2(insideMs), clearingsBetweenSteps: gcTop.length - insideSteps, stepsMarked: begins.length, kinds: { gc: kept.gc.length, compile: kept.compile.length } },
      atTheMarkOrMore: count(steps),
      atTheBudgetOrMore: count(over),
      slowestSteps: [...steps].sort((a, b) => b.ms - a.ms).slice(0, 24),
      faults,
      pageErrors: g.errors.slice(0, 5),
    }),
  );
} finally {
  await g.close();
}
