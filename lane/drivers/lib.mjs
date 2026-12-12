// J10 play-test plumbing: opens the built game like the oracles do (harness reads and monitor collector before
// the game loads, the door through harness/door-record.mjs), and adds what a player-facing probe needs: console
// and page errors collected, JPEG frames into lane/frames/, and a plain read of the game's own state through
// window.LEDGER (read only, never written).
import { createRequire } from 'node:module';
import { readFileSync, mkdirSync, writeFileSync } from 'node:fs';
import http from 'node:http';
import { join, dirname, extname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const require = createRequire(import.meta.url);
const here = dirname(fileURLToPath(import.meta.url));
export const REPO = resolve(here, '..', '..');
export const HARNESS = join(REPO, 'harness');
export const FRAMES = join(REPO, 'lane', 'frames');
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.jpg': 'image/jpeg', '.png': 'image/png', '.txt': 'text/plain', '.json': 'application/json', '.wasm': 'application/wasm', '.glb': 'model/gltf-binary', '.ogg': 'audio/ogg', '.wav': 'audio/wav', '.mp3': 'audio/mpeg' };

function serve(dist) {
  const srv = http.createServer((q, r) => {
    try {
      const p = join(dist, decodeURIComponent(q.url.split('?')[0]).replace(/^\/+/, '') || 'index.html');
      if (!p.startsWith(dist)) throw new Error('outside');
      const body = readFileSync(p);
      r.writeHead(200, { 'content-type': TYPES[extname(p)] || 'application/octet-stream' });
      r.end(body);
    } catch { if (!r.headersSent) r.writeHead(404); r.end(); }
  });
  return new Promise((ok) => srv.listen(0, '127.0.0.1', () => ok({ url: `http://127.0.0.1:${srv.address().port}/index.html`, close: () => srv.close() })));
}

export async function open(dist, { seed = 1990, width = 1280, height = 720, launch = true, label = 'p' } = {}) {
  const { chromium } = require('playwright');
  const { openDoor, installReads } = await import(pathToFileURL(join(HARNESS, 'door-record.mjs')).href);
  const server = await serve(dist);
  const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  const context = await browser.newContext({ viewport: { width, height } });
  await installReads(context);
  await context.addInitScript({ path: join(HARNESS, 'monitors', 'collect.js') });
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push('pageerror: ' + String(e && e.message || e).slice(0, 300)));
  page.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') errors.push(m.type() + ': ' + m.text().slice(0, 300)); });
  await page.goto(server.url);
  await page.waitForFunction('window.LEDGER && window.LEDGER.door', null, { timeout: 120000 });
  const log = `/tmp/j10-${label}-${seed}.jsonl`;
  const door = openDoor(page, log);
  let launched = null;
  if (launch) launched = await door.launch({ seed, clock: 'stepped', width, height });
  const paths = JSON.parse(readFileSync(join(HARNESS, 'monitor-paths.json'), 'utf8'));
  await page.evaluate((p) => { window.__mon = window.__ledgerMonitor.create(p); window.__mon.wrapStep(); }, paths);
  const close = async () => { await browser.close(); server.close(); };
  return { page, door, launched, errors, close, browser, context, seed };
}

let frameNo = 0;
export async function shot(page, name) {
  mkdirSync(FRAMES, { recursive: true });
  const file = join(FRAMES, `${String(++frameNo).padStart(2, '0')}-${name}.jpg`);
  const buf = await page.screenshot({ type: 'jpeg', quality: 70 });
  writeFileSync(file, buf);
  return file;
}

export async function state(page) {
  return page.evaluate(() => {
    const L = window.LEDGER || {};
    const out = { faults: L.FAULTS, keys: Object.keys(L) };
    try { out.G = structuredClone(L.G); } catch (e) { out.G = 'unreadable: ' + e.message; }
    try { out.mon = window.__mon && window.__mon.snapshot(); } catch (e) { out.mon = 'unreadable: ' + e.message; }
    try { out.perf = L.door && L.door.perf ? null : null; } catch {}
    return out;
  });
}

export const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
