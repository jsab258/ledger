// Screenshot harness. Usage:
//   node lane/tools/shot.mjs '[{"name":"hall","pos":[0,0,-3],"yaw":0,"pitch":0,"frames":4}]'
// or pass a path to a JSON file with the same array. Poses are player feet position + yaw/pitch in radians.
// Optional fields: "eval" (JS string evaluated in page before capture), "width", "height", "quality".
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
import { readFileSync, existsSync, mkdirSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, '..');
const gamePath = join(root, 'game', 'game.html');
const framesDir = join(root, 'frames');
if (!existsSync(framesDir)) mkdirSync(framesDir, { recursive: true });

let arg = process.argv[2] || '[]';
let shots;
if (existsSync(arg)) shots = JSON.parse(readFileSync(arg, 'utf8'));
else shots = JSON.parse(arg);

const width = shots[0]?.width || 1280;
const height = shots[0]?.height || 720;
const only = process.argv[3];

const browser = await chromium.launch({
  headless: true,
  args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--enable-webgl', '--disable-web-security'],
});
const page = await browser.newPage({ viewport: { width, height } });
const errors = [];
page.on('console', (msg) => {
  if (msg.type() === 'error' || msg.type() === 'warning') errors.push(`[${msg.type()}] ${msg.text()}`);
});
page.on('pageerror', (err) => errors.push(`[pageerror] ${err.message}\n${err.stack || ''}`));

const t0 = Date.now();
await page.goto('file://' + gamePath);
try {
  await page.waitForFunction(() => window.__game && window.__game.ready, null, { timeout: 90000 });
} catch (e) {
  console.error('Game did not become ready:', e.message);
  console.error(errors.join('\n'));
  await browser.close();
  process.exit(1);
}
console.log(`ready in ${((Date.now() - t0) / 1000).toFixed(1)}s`);
await page.evaluate(() => {
  const ov = document.getElementById('overlay');
  if (ov) ov.classList.add('hidden');
});

const raf = (n) => page.evaluate((count) => new Promise((res) => {
  let k = 0;
  const tick = () => { if (++k >= count) res(); else requestAnimationFrame(tick); };
  requestAnimationFrame(tick);
}), n);

for (const s of shots) {
  if (only && s.name !== only) continue;
  await page.evaluate((sh) => {
    const g = window.__game;
    if (sh.pos || sh.yaw !== undefined || sh.pitch !== undefined) {
      g.setPose(sh.pos, sh.yaw, sh.pitch);
    }
    if (sh.pre) { try { new Function('g', sh.pre)(g); } catch (e) { console.error('pre error', e.message); } }
  }, s);
  if (s.eval) {
    try { await page.evaluate(s.eval); } catch (e) { errors.push('[eval] ' + e.message); }
  }
  await raf(s.frames || 4);
  if (s.after) {
    try { await page.evaluate(s.after); } catch (e) { errors.push('[after] ' + e.message); }
  }
  const file = join(framesDir, s.name + '.jpg');
  await page.screenshot({ path: file, type: 'jpeg', quality: s.quality || 82 });
  console.log('wrote', file);
}
if (errors.length) console.log('console:\n' + errors.slice(0, 20).join('\n'));
await browser.close();
