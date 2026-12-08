// A1 builder's helper (TP-09 one build from the ready-made start; TP-01 the trace of spikes; TP-06.1, TP-06.2 and
// 8.11.1 the budget's readings; L5 and 9.13.1 the same record twice; B-035): the first run on a real build, as one
// command and one report. Three slices of attempt 2 had no ready-made start; the slice that has one should not
// spend its minutes typing commands. Given the ready-made start it checks it, builds the game outside the
// repository, runs every A1 oracle twice and compares the two records, runs the probes the hand-offs name, and
// writes everything into one folder: REPORT.txt (plain words, one line a stage) and REPORT.json (every reading).
//   node test/builder/a1_first_real_run.mjs READY_START OUT_DIR [--until HH:MM] [--only a,b] [--skip a,b]
//   node test/builder/a1_first_real_run.mjs --scratch PAGE_DIR --modules NODE_MODULES OUT_DIR [--ticks N] [...]
// READY_START: the folder tools/lane/build/ready_start.py checks (wasm/, art/, node_modules/). OUT_DIR: a folder
// outside the repository; the build goes to OUT_DIR/dist. --until HH:MM (Zurich time, today): no stage starts
// after it and a running stage is stopped at it, so the report is whole when the slice's clock says wrap up.
// The report is written again after every stage: a run cut short still leaves what it read, in one place.
// Stages, in this order (the short and the doubtful first, the week last of each round):
//   start, build, tests, oracles-1 (all but O3), window-SEED (the amended O2's window, each seed), title-restore,
//   week-1 (O3), oracles-2, week-2, wait-a, wait-b, wait-compare, speed-up, stop, door (every door log against
//   the door contract)
// --scratch: no check and no build; the stages run on a scratch page WITHOUT the town (test/builder/
// a1_scratch_page.mjs), to try this file's own plumbing. The report then says in its first line that nothing in
// it is a reading of the game. --ticks N shortens the window and waiting stages (for that trial only).
// Every line a reading is weighed against is read from data/tune.json by its key; this file holds no line of its
// own. It judges nothing for the verifier: "passed twice with the same record" here is the builder's own reading.
// Not a driver and not an oracle: it only starts the oracles and the builder's probes and reads what they print.
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import url from 'node:url';
import { SEEDS } from '../oracles/A1/lib.mjs';

const HERE = path.resolve(path.dirname(url.fileURLToPath(import.meta.url)), '..', '..');
const args = process.argv.slice(2);
const TAKES_WORD = ['--until', '--only', '--skip', '--scratch', '--modules', '--ticks'];
const argOf = (n) => (args.includes(n) ? args[args.indexOf(n) + 1] : null);
const plain = args.filter((a, i) => !a.startsWith('--') && !TAKES_WORD.includes(args[i - 1]));
const scratch = argOf('--scratch') ? path.resolve(argOf('--scratch')) : null;
const ready = scratch ? null : plain[0] && path.resolve(plain[0]);
const outArg = scratch ? plain[0] : plain[1];
if (!outArg || (!scratch && !ready) || (scratch && !argOf('--modules'))) {
  console.log('usage: node test/builder/a1_first_real_run.mjs READY_START OUT_DIR [--until HH:MM] [--only a,b] [--skip a,b]');
  console.log('   or: node test/builder/a1_first_real_run.mjs --scratch PAGE_DIR --modules NODE_MODULES OUT_DIR [--ticks N]');
  process.exit(2);
}
const out = path.resolve(outArg);
if (out === HERE || out.startsWith(HERE + path.sep)) {
  console.log('NOTHING RUN: the report and the build go outside the repository, not into ' + out);
  process.exit(2);
}
const modules = path.resolve(scratch ? argOf('--modules') : path.join(ready, 'node_modules'));
const dist = scratch || path.join(out, 'dist');
fs.mkdirSync(path.join(out, 'logs'), { recursive: true });

// the lines, each from its data row (src beside it there): never a number of this file's own
const rows = JSON.parse(fs.readFileSync(path.join(HERE, 'data', 'tune.json'), 'utf8')).numbers;
const row = (key) => {
  const r = rows.find((x) => x.key === key);
  if (!r || typeof r.value !== 'number') throw new Error('no data row ' + key);
  return r.value;
};
const LOGIC_LINE = row('tech.logic_p999_ms');
const TOWN_LINE = row('tech.town_step_max_ms');
const WINDOW_TICKS = Number(argOf('--ticks') || row('tech.tick_log_keep_ticks'));
const WAIT_SEED = SEEDS[0];

// Zurich's clock, for --until only (a tool's own clock; nothing of the game reads it)
const zurichNow = () => {
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Zurich', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false }).formatToParts(new Date()).map((x) => [x.type, x.value]));
  return { text: `${p.hour}:${p.minute}:${p.second}`, seconds: Number(p.hour) * 3600 + Number(p.minute) * 60 + Number(p.second) };
};
const until = argOf('--until');
const untilSeconds = until ? Number(until.split(':')[0]) * 3600 + Number(until.split(':')[1]) * 60 : null;
const secondsLeft = () => {
  if (untilSeconds === null) return null;
  const d = untilSeconds - zurichNow().seconds;
  return d < -12 * 3600 ? d + 24 * 3600 : d; // a time limit just past midnight, given before it
};

const env = (stage) => ({
  ...process.env,
  LEDGER_NODE_MODULES: modules,
  ...(ready ? { LEDGER_READY_START: ready } : {}),
  // the browser driver: on a real build the session's own comes first, as when the verifier runs the oracles
  // (the pinned packages hold none); for a scratch trial the folder given comes first
  NODE_PATH: (scratch ? [modules, process.env.NODE_PATH] : [process.env.NODE_PATH, modules]).filter(Boolean).join(path.delimiter),
  A1_LOG_DIR: path.join(out, 'door-logs', stage),
});
const report = { step: 'A1', what: scratch ? 'SCRATCH PAGE WITHOUT THE TOWN: nothing below is a reading of the game' : 'the real build from the ready-made start', started: zurichNow().text, readyStart: ready, dist, modules, lines: { 'tech.logic_p999_ms': LOGIC_LINE, 'tech.town_step_max_ms': TOWN_LINE, windowTicks: WINDOW_TICKS }, seeds: SEEDS, stages: [] };
const only = argOf('--only') ? argOf('--only').split(',') : null;
const skip = argOf('--skip') ? argOf('--skip').split(',') : [];

function write() {
  fs.writeFileSync(path.join(out, 'REPORT.json'), JSON.stringify(report, null, 1) + '\n');
  const word = (s) => (s.ran === false ? 'NOT RUN' : s.ok === true ? 'ok' : s.ok === false ? 'NOT OK' : 'read');
  const lines = [`A1 first run: ${report.what}`, `started ${report.started} Zurich time${until ? ', to stop by ' + until : ''}; lines from data/tune.json: logic step 99.9th under ${LOGIC_LINE} ms, town step at most ${TOWN_LINE} ms, over ${WINDOW_TICKS} ticks; seeds ${SEEDS.join(' and ')}`, ''];
  for (const s of report.stages) lines.push(`${word(s).padEnd(7)} ${s.id.padEnd(16)} ${String(s.seconds == null ? '' : s.seconds + ' s').padStart(7)}  ${s.reading}`);
  if (report.twice) lines.push('', `Every oracle twice with the same record (the builder's own reading; the verifier decides): ${report.twice}`);
  if (report.notRun && report.notRun.length) lines.push(`Not run: ${report.notRun.join(', ')}`);
  lines.push(`Everything read: ${path.join(out, 'REPORT.json')}; each stage's own output: ${path.join(out, 'logs')}`);
  fs.writeFileSync(path.join(out, 'REPORT.txt'), lines.join('\n') + '\n');
  return lines;
}

// a stage stopped at the time limit leaves the oracle or probe it had started, and that one's browser: each is
// asked to end (they close their browsers when asked), so nothing runs on past the slice's clock
function endStragglers() {
  const r = spawnSync('pgrep', ['-f', dist], { encoding: 'utf8' });
  for (const pid of (r.stdout || '').split('\n').map(Number).filter((p) => p && p !== process.pid)) {
    try { process.kill(pid, 'SIGTERM'); } catch { /* gone already */ }
  }
}
// one stage: one or more commands in turn, their output kept in OUT_DIR/logs, then a reading made of it
function stage(id, commands, read) {
  const s = { id, ran: true, ok: null, seconds: null, reading: '', commands: [] };
  report.stages.push(s);
  const left = secondsLeft();
  if ((only && !only.includes(id)) || skip.includes(id)) Object.assign(s, { ran: false, reading: 'left out by --only or --skip' });
  else if (left !== null && left <= 0) Object.assign(s, { ran: false, reading: 'the time limit ' + until + ' had come' });
  if (!s.ran) { write(); return s; }
  const t0 = Date.now();
  const outs = [];
  let stopped = false;
  for (const [n, c] of commands.entries()) {
    const l = secondsLeft();
    if (l !== null && l <= 0) { stopped = true; break; }
    const r = spawnSync(c[0], c.slice(1), { cwd: HERE, env: env(id), encoding: 'utf8', maxBuffer: 256 << 20, timeout: l === null ? undefined : l * 1000 });
    const text = (r.stdout || '') + (r.stderr ? '\n[stderr]\n' + r.stderr : '');
    fs.writeFileSync(path.join(out, 'logs', `${id}${commands.length > 1 ? '-' + (n + 1) : ''}.out`), text);
    if (r.error && r.error.code === 'ETIMEDOUT') {
      stopped = true;
      endStragglers();
    }
    outs.push({ exit: r.status, stdout: r.stdout || '', stopped: !!(r.error && r.error.code === 'ETIMEDOUT') });
    s.commands.push({ command: c.join(' '), exit: r.status });
  }
  s.seconds = Math.round((Date.now() - t0) / 1000);
  try { Object.assign(s, read(outs)); } catch (e) { Object.assign(s, { ok: false, reading: 'could not be read: ' + String((e && e.message) || e).slice(0, 200) }); }
  if (stopped) Object.assign(s, { ok: false, reading: 'stopped at the time limit ' + until + '. ' + s.reading });
  write();
  console.log(`${s.ok === true ? 'ok' : s.ok === false ? 'NOT OK' : 'read'} ${id} (${s.seconds} s): ${s.reading}`);
  return s;
}
const lastJson = (text) => {
  const lines = text.trim().split('\n');
  for (let i = lines.length - 1; i >= 0; i--) if (lines[i].startsWith('{')) return JSON.parse(lines[i]);
  throw new Error('no reading printed: ' + lines.slice(-2).join(' | ').slice(0, 200));
};
const exits = (outs) => outs.every((o) => o.exit === 0);
const r2 = (x) => (typeof x === 'number' ? Math.round(x * 100) / 100 : x);
const tail = (o) => o.stdout.trim().split('\n').pop().slice(0, 160);

// the oracles' own records: which passed, and their details with the stopwatch readings taken out (two runs of
// one build never read the same milliseconds; everything else must be the same)
const TIMING = /^(p50|p99|p999|perfP999|townWorst|worst|ms|seconds)$/;
const steady = (v) => (Array.isArray(v) ? v.map(steady) : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).filter(([k]) => !TIMING.test(k)).map(([k, x]) => [k, steady(x)])) : v);
const oracleRun = (file) => {
  const j = JSON.parse(fs.readFileSync(file, 'utf8'));
  return { pass: Object.fromEntries(j.results.map((r) => [r.id, !!r.pass])), steady: Object.fromEntries(j.results.map((r) => [r.id, JSON.stringify(steady(r.detail))])), timings: Object.fromEntries(j.results.filter((r) => r.id === 'O2' && Array.isArray(r.detail)).map((r) => [r.id, r.detail.map((d) => ({ seed: d.seed, p999: d.p999, perfP999: d.perfP999, townWorst: d.townWorst }))])) };
};
const oracles = (id, ids) => {
  const file = path.join(out, id + '.json');
  if (fs.existsSync(file)) fs.rmSync(file);
  return stage(id, [['node', 'test/oracles/A1/run.mjs', dist, ...(ready ? ['--ready-start', ready] : []), '--only', ids.join(','), '--out', file]], () => {
    const r = oracleRun(file);
    const failed = Object.keys(r.pass).filter((k) => !r.pass[k]);
    return { ok: failed.length === 0 && Object.keys(r.pass).length === ids.length, record: r, reading: `${Object.keys(r.pass).filter((k) => r.pass[k]).join(' ') || 'none'} pass${failed.length ? '; ' + failed.join(' ') + ' FAIL' : ''}${r.timings.O2 ? '; O2 read ' + r.timings.O2.map((d) => `${r2(d.p999)} ms (town worst ${r2(d.townWorst)} ms)`).join(' and ') : ''}` };
  });
};
// where two details differ, by name: 'O2 (0.ticksLogged: 6005 | 6000)' tells the builder what to look at
const firstDifferences = (x, y, at = '', found = []) => {
  if (found.length >= 3 || x === y) return found;
  if (x && y && typeof x === 'object' && typeof y === 'object') for (const k of new Set([...Object.keys(x), ...Object.keys(y)])) firstDifferences(x[k], y[k], at ? at + '.' + k : k, found);
  else found.push(`${at}: ${String(JSON.stringify(x)).slice(0, 40)} | ${String(JSON.stringify(y)).slice(0, 40)}`);
  return found;
};
const sameTwice = (a, b) => {
  if (!a.record || !b.record) return null;
  const ids = Object.keys(a.record.pass);
  const differ = ids
    .filter((k) => a.record.pass[k] !== b.record.pass[k] || a.record.steady[k] !== b.record.steady[k])
    .map((k) => `${k} (${a.record.steady[k] === b.record.steady[k] ? 'pass' : firstDifferences(JSON.parse(a.record.steady[k] || 'null'), JSON.parse(b.record.steady[k] || 'null')).slice(0, 3).join('; ')})`);
  return { ids, bothPass: ids.filter((k) => a.record.pass[k] && b.record.pass[k]), differ };
};

// the amended O2's window (the O2 ruling of hb-20261208-0244-verify), read by the builder's probe
const windowStage = (id, seed, wait) =>
  stage(id, [['node', 'test/builder/a1_probe_spikes.mjs', dist, path.join(out, 'door-logs', id + '.jsonl'), String(seed), String(WINDOW_TICKS), ...(wait ? ['wait'] : [])]], (outs) => {
    const j = lastJson(outs[0].stdout);
    fs.writeFileSync(path.join(out, id + '.reading.json'), JSON.stringify(j) + '\n');
    const slow = (j.slowAll || []).filter((q) => q[1] >= LOGIC_LINE);
    const wanted = {
      'play reached by keys': j.reachedPlay === true,
      'every tick logged': j.window.ticksLogged >= WINDOW_TICKS,
      [`99.9th under ${LOGIC_LINE} ms`]: typeof j.window.p999 === 'number' && j.window.p999 < LOGIC_LINE,
      [`perf() under ${LOGIC_LINE} ms`]: typeof j.window.perfP999 === 'number' && j.window.perfP999 < LOGIC_LINE,
      'not under-reported': j.window.underReported === false,
      'town step read on every tick': j.town.missing === 0 && j.town.read >= WINDOW_TICKS,
      'town step above 0 at least once': j.town.above0 >= 1,
      [`town step at most ${TOWN_LINE} ms`]: typeof j.town.worst === 'number' && j.town.worst <= TOWN_LINE,
      'no traffic step among the slow steps': !slow.some((q) => /traffic/i.test(String(q[2]))),
      'FAULTS empty': Array.isArray(j.faults) && j.faults.length === 0,
      'no page error': Array.isArray(j.pageErrors) && j.pageErrors.length === 0,
    };
    const missed = Object.keys(wanted).filter((k) => !wanted[k]);
    return {
      ok: missed.length === 0,
      wanted,
      numbers: { p50: j.window.p50, p99: j.window.p99, p999: j.window.p999, worst: j.window.worst, stepsAtTheLineOrMore: slow.length, perfP999: j.window.perfP999, townAbove0: j.town.above0, townWorst: j.town.worst, townHalfMsOrMore: j.town.halfMsOrMore, hoursRun: j.town.hoursRun, afterStep: j.trace && j.trace.afterStep, heaviest: j.trace && j.trace.heaviest },
      slowSteps: slow.slice(0, 24),
      reading: `seed ${seed}${wait ? ', the wait key held' : ''}: 99.9th ${r2(j.window.p999)} ms, worst ${r2(j.window.worst)} ms, ${slow.length} steps at ${LOGIC_LINE} ms or more; town above 0 on ${j.town.above0} ticks, worst ${r2(j.town.worst)} ms${missed.length ? '; MISSED: ' + missed.join('; ') : '; all wanted lines hold'}`,
    };
  });

// ---- the stages ----
if (ready) {
  stage('start', [['python3', 'tools/lane/build/ready_start.py', 'check', '--out', ready]], (o) => ({ ok: exits(o), reading: tail(o[0]) }));
  stage('build', [['node', 'build.mjs', '--out', dist, '--ready-start', ready]], (o) => ({ ok: exits(o) && fs.existsSync(path.join(dist, 'index.html')), reading: tail(o[0]) }));
} else {
  report.stages.push({ id: 'start', ran: false, ok: null, seconds: null, reading: 'no ready-made start: a scratch page was given (O1 cannot pass)' }, { id: 'build', ran: false, ok: null, seconds: null, reading: 'no build: the scratch page at ' + dist });
}
const built = fs.existsSync(path.join(dist, 'index.html'));
if (!built) {
  report.twice = 'no: nothing was built';
  console.log(write().join('\n'));
  process.exit(3);
}
stage('tests', [['node', 'test/builder/a1_fixed_step.mjs'], ['node', 'test/builder/a1_save_migration.mjs'], ['python3', 'harness/data_validator.py', '--data', 'data']], (o) => ({
  ok: exits(o),
  reading: `fixed step: ${o[0].stdout.split('\n').filter((l) => l.startsWith('PASS ')).length} pass, ${o[0].stdout.split('\n').filter((l) => l.startsWith('FAIL ')).length} fail; saves: ${tail(o[1])}; data: ${tail(o[2])}`,
}));
const FAST = ['O1', 'O5', 'O8', 'O4', 'O6', 'O2', 'O7'];
const o1 = oracles('oracles-1', FAST);
const windows = SEEDS.map((seed) => windowStage('window-' + seed, seed, false));
stage('title-restore', [['node', 'test/builder/a1_probe_scene_load.mjs', dist, path.join(out, 'door-logs', 'title-restore'), String(WAIT_SEED), 'at=1']], (o) => {
  const text = o[0].stdout;
  const j = JSON.parse(text.slice(text.indexOf('{')));
  return { ok: j.sameAsTwin === true && j.cleanAfterTheLoad === true, reading: `a load made while the ferry shot runs: the same record as its twin ${j.sameAsTwin}, the page clean after it ${j.cleanAfterTheLoad}${j.firstDifferenceAt == null ? '' : ', first difference at character ' + j.firstDifferenceAt}` };
});
const w1 = oracles('week-1', ['O3']);
const o2 = oracles('oracles-2', FAST);
const w2 = oracles('week-2', ['O3']);
const waits = ['wait-a', 'wait-b'].map((id) => windowStage(id, WAIT_SEED, true));
stage('wait-compare', [['node', 'test/builder/a1_probe_same_minutes.mjs', String(LOGIC_LINE), path.join(out, 'wait-a.reading.json'), path.join(out, 'wait-b.reading.json')]], (o) => {
  const j = lastJson(o[0].stdout);
  const both = j.slowAtTheSameGameMinuteInEveryReading || [];
  return { ok: null, both, inOneOnly: j.slowInOneReadingOnly, reading: `waiting, two readings of seed ${WAIT_SEED}: ${both.length} game minutes slow in both (work to mend: ${both.slice(0, 6).map((r) => `${r.gameMinute} ${r.steps[0][2]}`).join(', ') || 'none'}); ${j.slowInOneReadingOnly.steps} slow in one only (pauses by that sign)` };
});
// B-019 names the only differences waiting may leave: six counts of true seconds on Frank's side (how long he
// stood, the seconds booked on foot and waiting, a hint shown, when a thing happened in played seconds, his own
// car's count since a knock). Anything else that differs is the world's, and a fault.
const TRUE_SECONDS = [/^\.g\.tom\.still$/, /^\.g\.x\.feel\.hints\./, /^\.g\.x\.life\.happened\.\d+\.playedSeconds$/, /^\.g\.x\.life\.booked\.(foot|waiting)$/, /^\.save\.traffic\.crashCool$/];
stage('speed-up', [['node', 'test/builder/a1_probe_wait.mjs', dist, path.join(out, 'door-logs', 'speed-up'), String(WAIT_SEED)]], (o) => {
  const lines = o[0].stdout.split('\n');
  const d = lines.find((l) => l.startsWith('differences between'));
  const n = d ? Number(d.split(':').pop()) : NaN;
  const paths = lines.filter((l) => /^\s+\.\S+: /.test(l)).map((l) => l.trim().split(': ')[0]);
  const others = paths.filter((q) => !TRUE_SECONDS.some((k) => k.test(q)));
  return {
    ok: Number.isFinite(n) && paths.length === n && others.length === 0,
    differences: n,
    others,
    reading: `one stretch at walking pace and waited through (8.11.2: more fixed steps, never bigger ones): ${Number.isFinite(n) ? `${n} differences in the whole state, ${paths.length - others.length} of them counts of true seconds on Frank's side (B-019), ${paths.length === n ? others.length : 'not all listed, at least ' + others.length} of the world${others.length ? ': ' + others.slice(0, 4).join(', ') : ''}` : 'not read'}; ${(lines[0] || '').slice(0, 140)}`,
  };
});
stage('stop', [['node', 'test/builder/a1_probe_stop.mjs', dist, path.join(out, 'door-logs', 'stop.jsonl'), String(WAIT_SEED)]], (o) => {
  const j = lastJson(o[0].stdout);
  return { ok: null, reading: `the wait key held from a new game: ${j.gameHoursPassed} game hours passed, stopped ${j.stopped}${j.stopsSeen && j.stopsSeen[0] ? ', first stop: ' + String(j.stopsSeen[0].pauseWhy || j.stopsSeen[0].dialog || '').slice(0, 80) : ''}; page errors ${j.pageErrors.length}` };
});
// every door call of every stage above, against the door contract (check 5's "valid door outputs")
const doorLogs = (dir) => (fs.existsSync(dir) ? fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? doorLogs(path.join(dir, e.name)) : e.name.endsWith('.jsonl') ? [path.join(dir, e.name)] : [])) : []);
const logs = doorLogs(path.join(out, 'door-logs'));
stage('door', [['python3', 'harness/door_check.py', ...logs]], (o) => {
  const bad = o[0].stdout.split('\n').filter((l) => /\.jsonl line \d+:/.test(l));
  return { ok: logs.length > 0 && o[0].exit === 0, reading: `${logs.length} door logs against the door contract: ${o[0].exit === 0 ? 'every line passes' : bad.length + ' lines fail, the first: ' + bad.slice(0, 2).map((l) => l.trim().slice(0, 110)).join(' | ')}` };
});

// ---- the one answer ----
const pairs = [sameTwice(o1, o2), sameTwice(w1, w2)];
report.notRun = report.stages.filter((s) => s.ran === false).map((s) => s.id);
if (pairs.some((p) => p === null)) report.twice = 'not known: a round of the oracles was not run or not read';
else {
  const all = pairs.flatMap((p) => p.ids), both = pairs.flatMap((p) => p.bothPass), differ = pairs.flatMap((p) => p.differ);
  report.twice = `${both.length === all.length && differ.length === 0 ? 'yes' : 'no'}: ${both.join(' ') || 'none'} passed both times${all.length - both.length ? '; not both times: ' + all.filter((k) => !both.includes(k)).join(' ') : ''}${differ.length ? '; the two records differ in ' + differ.join(' ') : '; the two records are the same apart from the stopwatch readings'}`;
}
report.amendedO2 = windows.map((s) => ({ id: s.id, ok: s.ok, wanted: s.wanted || null }));
report.waiting = waits.map((s) => ({ id: s.id, p999: s.numbers ? s.numbers.p999 : null, insideTheLine: s.numbers ? s.numbers.p999 < LOGIC_LINE : null }));
report.ended = zurichNow().text;
console.log('\n' + write().join('\n'));
process.exit(report.twice.startsWith('yes') && windows.every((s) => s.ok === true) ? 0 : 1);
