// Every runtime monitor over the base build (the prototype the ready-made start builds), twice, for the base
// list (BUILD-METHOD 4.5, "Invariants from their step": what already fails on the base build is logged and fails
// nothing until the step that builds or removes it; anything else fails). Not a deciding run.
//   node harness/monitors/run_base.mjs DIST OUT.json [--ticks 6000] [--whitelist FILE]
// DIST: the built prototype (tools/lane/prototype/build.py with --assets). The page is driven by the hook in
// manual mode (LEDGER_MANUAL, LEDGER_NORENDER), one logic step of 0.05 s a tick (the prototype's own step).
import { createRequire } from 'node:module';
import { readFileSync, writeFileSync } from 'node:fs';
import http from 'node:http';
import { dirname, join, extname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createMonitors } from './monitors.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const H = join(here, '..');
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const [dist, outPath] = process.argv.slice(2);
const argOf = (n, d) => (process.argv.includes(n) ? process.argv[process.argv.indexOf(n) + 1] : d);
const TICKS = Number(argOf('--ticks', 6000));
const STEP = 0.05;
// the base build is in the prototype's own frame: its own whitelist (make_base_whitelist.mjs) unless one is named
const WL = JSON.parse(readFileSync(argOf('--whitelist', join(H, 'whitelist-base.json')), 'utf8'));
const SC = JSON.parse(readFileSync(join(H, 'scans.json'), 'utf8'));
const PATHS = JSON.parse(readFileSync(join(H, 'monitor-paths.json'), 'utf8'));
const COLLECT = readFileSync(join(here, 'collect.js'), 'utf8');
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.jpg': 'image/jpeg', '.txt': 'text/plain', '.json': 'application/json', '.wasm': 'application/wasm' };

const srv = http.createServer((q, r) => {
  try {
    const p = join(dist, decodeURIComponent(q.url.split('?')[0]).replace(/^\/+/, '') || 'index.html');
    r.writeHead(200, { 'content-type': TYPES[extname(p)] || 'application/octet-stream' });
    r.end(readFileSync(p));
  } catch { r.writeHead(404); r.end(); }
});
await new Promise((ok) => srv.listen(0, '127.0.0.1', ok));
const url = `http://127.0.0.1:${srv.address().port}/index.html`;

async function oneRun(n) {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  const pg = await b.newPage({ viewport: { width: 1280, height: 720 } });
  const errors = [];
  pg.on('pageerror', (e) => errors.push(String(e).slice(0, 200)));
  await pg.addInitScript({ content: COLLECT });
  await pg.goto(url);
  await pg.waitForFunction('window.LEDGER && window.LEDGER.G', null, { timeout: 120000 });
  await pg.evaluate('LEDGER.startNew()');
  await pg.waitForFunction("LEDGER.G.story.phase === 'play'", null, { timeout: 60000 });
  await pg.evaluate((paths) => { window.LEDGER_MANUAL = true; window.LEDGER_NORENDER = true; window.__mon = __ledgerMonitor.create(paths); window.__mon.wrapStep(); }, PATHS);
  const m = createMonitors(WL, SC, {});
  const t0 = Date.now();
  for (let i = 0; i < TICKS; i += 100) {
    const batch = await pg.evaluate(([k, step]) => {
      const out = [];
      for (let j = 0; j < k; j++) {
        const a = performance.now();
        LEDGER.step(step);
        const ms = performance.now() - a;
        const s = window.__mon.snapshot();
        if (!s.tickMs) s.tickMs = [ms]; // the base build keeps no tick log; the harness's own clock stands in
        const seen = new Set();
        s.words = (document.body.innerText || '').split('\n').map((x) => x.trim()).filter((x) => x && !seen.has(x) && seen.add(x)).slice(0, 40);
        out.push(s);
      }
      return out;
    }, [Math.min(100, TICKS - i), STEP]);
    for (const s of batch) m.observe({ ...s, dt: STEP });
  }
  const rep = m.report();
  const timing = await pg.evaluate(() => window.__mon.timing());
  const probe = await pg.evaluate(() => window.__mon.probe(() => LEDGER.step(0.05)));
  await b.close();
  return { run: n, seconds: Math.round((Date.now() - t0) / 1000), report: rep, pageErrors: errors.slice(0, 20), timing, probe };
}

// a breach's kind: its monitor and its words with the numbers and ids taken out, so two runs can be compared
const kind = (b) => b.monitor + ': ' + b.what.replace(/-?\d+(\.\d+)?/g, '#').replace(/\b[a-z]+(_[a-z0-9]+)+\b/g, '<id>').slice(0, 140);
const runs = [await oneRun(1), await oneRun(2)];
srv.close();
const kinds = runs.map((r) => {
  const k = {};
  for (const b of r.report.breaches) k[kind(b)] = (k[kind(b)] || 0) + 1;
  return k;
});
const all = [...new Set([...Object.keys(kinds[0]), ...Object.keys(kinds[1])])].sort();
const base = {
  file: 'harness/base-list.json',
  what: 'What already fails on the base build (BUILD-METHOD 4.5): each kind is logged and fails nothing until the step that builds or removes what it checks; any other failure fails the verification. Made by harness/monitors/run_base.mjs, two runs.',
  made: new Date().toISOString(),
  ticks_per_run: TICKS, step_seconds: STEP,
  runtime: all.map((k) => ({ kind: k, run1: kinds[0][k] || 0, run2: kinds[1][k] || 0 })),
  not_measured: [...new Set(runs.flatMap((r) => r.report.notMeasured))],
  examples: runs[0].report.breaches.filter((b, i, a) => a.findIndex((c) => kind(c) === kind(b)) === i).slice(0, 40),
  page_errors: [...new Set(runs.flatMap((r) => r.pageErrors))],
  timing: runs.map((r) => r.timing),
  second_copy_probe: runs.map((r) => r.probe),
  tick_p999_ms: runs.map((r) => r.report.tickP999 ?? null),
  seconds: runs.map((r) => r.seconds),
};
writeFileSync(outPath, JSON.stringify(base, null, 1) + '\n');
console.log(`base list: ${all.length} kinds; run 1 ${runs[0].report.breaches.length} breaches, run 2 ${runs[1].report.breaches.length}; not measured: ${base.not_measured.join('; ')}`);
