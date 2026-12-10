// A1's shared oracle plumbing (STAGE-1-PROMPT heading 4 "Opening"; BUILD-METHOD 4.4 and 4.12).
// Written by the verifier opening A1 (run hb-20261207-2043-verify). Read-only to the builder.
//
// Serves DIST (the folder the game's own build writes, holding index.html) on 127.0.0.1, opens it in
// Chromium with the harness's reads (harness/reads/reads.js) and the monitor collector
// (harness/monitors/collect.js) installed before the game loads, and hands back the door recorder
// (harness/door-record.mjs). The oracles speak to the game only through that door; the monitor channel
// (harness/monitor-paths.json) is the harness's own read of the records the simulation steps on.
import { createRequire } from 'node:module';
import { readFileSync, existsSync, statSync } from 'node:fs';
import http from 'node:http';
import { dirname, join, extname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
export const REPO = resolve(here, '..', '..', '..');
export const HARNESS = join(REPO, 'harness');
const require = createRequire(import.meta.url);

// Two seeds: A1 proves no story, so its oracles run from two seeds (STAGE-1-PROMPT heading 4, Routes:
// "none means two seeds"; COVERAGE-1.csv A1 rows: "its oracle runs from two seeds (M5)").
export const SEEDS = [1990, 20261207];

// 120 real seconds a game hour (his ruling of 24 Nov; STAGE-1-PROMPT A1 Finish) at the fixed 1/60 s
// logic step (blueprint 8.11.2): 7,200 logic steps a game hour.
export const STEPS_PER_HOUR = 7200;

const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.jpg': 'image/jpeg', '.png': 'image/png', '.txt': 'text/plain', '.json': 'application/json', '.wasm': 'application/wasm', '.glb': 'model/gltf-binary', '.ogg': 'audio/ogg', '.wav': 'audio/wav', '.mp3': 'audio/mpeg' };

export function distOf(argv) {
  const dist = argv[2];
  if (!dist) throw new Error('usage: node test/oracles/A1/<oracle>.mjs DIST (the built game folder)');
  const d = resolve(dist);
  if (!existsSync(join(d, 'index.html')) || !statSync(d).isDirectory()) throw new Error(`no built game at ${d} (index.html missing)`);
  return d;
}

export async function serve(dist) {
  const srv = http.createServer((q, r) => {
    try {
      const p = join(dist, decodeURIComponent(q.url.split('?')[0]).replace(/^\/+/, '') || 'index.html');
      if (!p.startsWith(dist)) throw new Error('outside');
      const body = readFileSync(p); // read before the head is sent, so a missing file answers 404 (amended 10 Dec 2026)
      r.writeHead(200, { 'content-type': TYPES[extname(p)] || 'application/octet-stream' });
      r.end(body);
    } catch { if (!r.headersSent) r.writeHead(404); r.end(); }
  });
  await new Promise((ok) => srv.listen(0, '127.0.0.1', ok));
  return { url: `http://127.0.0.1:${srv.address().port}/index.html`, close: () => srv.close() };
}

// One browser, one page, the reads and the collector installed, the door opened and launched.
// extra: further init scripts installed before the game loads (O9 to O11's frame recorder); launch: false opens
// the page and the door without calling launch (O11: what the page does on load by itself).
export async function openGame(dist, { seed, clock = 'stepped', log, width = 1280, height = 720, extra = [], launch = true }) {
  const { chromium } = require('playwright');
  const { openDoor, installReads } = await import(join(HARNESS, 'door-record.mjs'));
  const server = await serve(dist);
  const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  const context = await browser.newContext({ viewport: { width, height } });
  await installReads(context);
  await context.addInitScript({ path: join(HARNESS, 'monitors', 'collect.js') });
  for (const x of extra) await context.addInitScript({ path: x });
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(String(e).slice(0, 300)));
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text().slice(0, 300)); });
  const openedAt = Date.now();
  await page.goto(server.url);
  await page.waitForFunction('window.LEDGER && window.LEDGER.door', null, { timeout: 120000 });
  const door = openDoor(page, log);
  if (!launch) { const close = async () => { await browser.close(); server.close(); }; return { page, door, launched: null, errors, close, openedAt }; }
  const launched = await door.launch({ seed, clock, width, height });
  const paths = JSON.parse(readFileSync(join(HARNESS, 'monitor-paths.json'), 'utf8'));
  await page.evaluate((p) => { window.__mon = window.__ledgerMonitor.create(p); window.__mon.wrapStep(); }, paths);
  const close = async () => { await browser.close(); server.close(); };
  return { page, door, launched, errors, close };
}

// Ticks the door in batches, taking one monitor snapshot after each batch (or each step when every=1).
export async function tickAndWatch(page, door, steps, every, onSnap) {
  let done = 0;
  while (done < steps) {
    const k = Math.min(every, steps - done);
    const t = await door.tick({ steps: k });
    if (!t || t.ok !== true) throw new Error(`door.tick failed: ${JSON.stringify(t).slice(0, 300)}`);
    done += k;
    const s = await page.evaluate(() => window.__mon.snapshot());
    if (onSnap) await onSnap(s, done);
  }
}

// The world's record as the monitors read it, with the timing fields removed (they are wall-clock).
export function worldRecord(s) {
  const { tickMs, townMs, ...rest } = s;
  return rest;
}

export function percentile(list, p) {
  if (!list.length) return null;
  const a = [...list].sort((x, y) => x - y);
  return a[Math.min(a.length - 1, Math.ceil(p * a.length) - 1)];
}

// Each oracle prints one JSON line {oracle, pass, source, detail} and exits 0 on pass, 1 on fail.
export function report(oracle, source, pass, detail) {
  console.log(JSON.stringify({ oracle, pass: !!pass, source, detail }));
  process.exit(pass ? 0 : 1);
}

export async function guarded(oracle, source, fn) {
  try { await fn(); } catch (e) { report(oracle, source, false, 'error: ' + String(e && e.message || e).slice(0, 600)); }
}
