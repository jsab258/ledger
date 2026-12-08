// A1 play driver: the fixed step and the reload hand-over, driven only through
// the door (launch, tick, save, restore, perf, control). It serves the built
// game, opens it with the harness's reads and monitor collector, and proves that
// one game hour is 7,200 steps on the stepped clock and that a save/restore gives
// back the same world (law 5). Run after `node build.mjs --out DIST`:
//   node test/drivers/a1-fixed-step.mjs DIST
import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';
import http from 'node:http';
import { join, extname } from 'node:path';
import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const repo = join(here, '..', '..');
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');

const dist = process.argv[2];
if (!dist) throw new Error('usage: node test/drivers/a1-fixed-step.mjs DIST');
const STEPS_PER_HOUR = 7200;

const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.json': 'application/json' };
function serve(dist) {
  const srv = http.createServer((q, r) => {
    try {
      const p = join(dist, decodeURIComponent(q.url.split('?')[0]).replace(/^\/+/, '') || 'index.html');
      r.writeHead(200, { 'content-type': TYPES[extname(p)] || 'text/plain' });
      r.end(readFileSync(p));
    } catch { r.writeHead(404); r.end(); }
  });
  return new Promise((ok) => srv.listen(0, '127.0.0.1', () => ok(srv)));
}

const { openDoor, installReads } = await import(join(repo, 'harness', 'door-record.mjs'));

const srv = await serve(dist);
const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const context = await browser.newContext({ viewport: { width: 1280, height: 720 } });
await installReads(context);
await context.addInitScript({ path: join(repo, 'harness', 'monitors', 'collect.js') });
const page = await context.newPage();
const errors = [];
page.on('pageerror', (e) => errors.push(String(e).slice(0, 300)));
await page.goto(`http://127.0.0.1:${srv.address().port}/index.html`);
await page.waitForFunction('window.LEDGER && window.LEDGER.door', null, { timeout: 120000 });
const door = openDoor(page, join('/tmp', 'a1-driver.jsonl'));
const paths = JSON.parse(readFileSync(join(repo, 'harness', 'monitor-paths.json'), 'utf8'));

const launched = await door.launch({ seed: 1990, clock: 'stepped' });
await page.evaluate((p) => { window.__mon = window.__ledgerMonitor.create(p); window.__mon.wrapStep(); }, paths);

const clock = () => page.evaluate(() => window.__ledgerClock.clock.tick);
const hour = async () => { const t = await door.tick({ steps: STEPS_PER_HOUR }); if (!t || t.ok !== true) throw new Error('tick failed'); };

const tick0 = await clock();
await hour();
const tick1 = await clock();
const hourIs7200 = tick1 - tick0 === STEPS_PER_HOUR;

// save, play an hour, restore, play the same hour: the world record must match
const fresh = () => page.evaluate((p) => { window.__mon = window.__ledgerMonitor.create(p); }, paths);
const rec = async () => {
  await fresh();
  const out = [];
  for (let i = 0; i < STEPS_PER_HOUR; i += 600) {
    await door.tick({ steps: 600 });
    const s = await page.evaluate(() => window.__mon.snapshot());
    const { tickMs, townMs, ...rest } = s; // timing is wall-clock, never compared
    out.push(rest);
  }
  return out;
};
await hour(); // two game hours in, then a hand-over save
await door.save({ name: 'a1-smoke' });
const a = JSON.stringify(await rec());
await door.restore({ name: 'a1-smoke' });
const b = JSON.stringify(await rec());
const same = a === b;

const perf = await door.perf();
const control = await door.control();

const pass = launched.ok === true && hourIs7200 && same && perf.logic.p999Ms < 4 && errors.length === 0 && control.movesFrank === true;
console.log(JSON.stringify({ driver: 'a1-fixed-step', pass, hourIs7200, reloadSame: same, perf: perf.logic, control, pageErrors: errors }, null, 1));
await browser.close();
srv.close();
process.exit(pass ? 0 : 1);
