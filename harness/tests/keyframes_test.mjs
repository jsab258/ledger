// Test of keyframe capture and its machine screens (harness/keyframes.mjs, harness/keyframe-rubric.json).
//   node harness/tests/keyframes_test.mjs DIST OUT_DIR [--seed N]
// DIST is a built game (node build.mjs --out DIST). Plays it as a player does through the door and takes a clean
// set of six keyframes (the title, New game, control back, a walk, a game hour on, the end): the set must keep the
// count and every machine screen must pass or stand unscreened. Then plants one fault per criterion on the same page
// (the picture blacked out, a name floating over nobody, a prompt pushed off the frame, an expectation the state does
// not meet), plus a frozen picture and a set too short, and each must be caught by its own screen and no other.
// Exit 0 when all hold, 1 otherwise. Built by verifier hb-20261208-1344-verify; frozen with harness/.
import { createRequire } from 'node:module';
import { readFileSync, existsSync, mkdirSync } from 'node:fs';
import http from 'node:http';
import { dirname, join, extname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { openDoor, installReads } from '../door-record.mjs';
import { openKeyframes, screenFrame, CRITERIA } from '../keyframes.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const dist = resolve(process.argv[2] || ''), out = resolve(process.argv[3] || '');
const seed = process.argv.includes('--seed') ? Number(process.argv[process.argv.indexOf('--seed') + 1]) : 1990;
if (!process.argv[3] || !existsSync(join(dist, 'index.html'))) { console.log('usage: node harness/tests/keyframes_test.mjs DIST OUT_DIR'); process.exit(2); }
mkdirSync(out, { recursive: true });
const require = createRequire(join(process.env.LEDGER_NODE_MODULES || '/home/claude/ready-start/node_modules', 'x.js'));
let chromium;
try { ({ chromium } = require('playwright')); } catch { ({ chromium } = createRequire(import.meta.url)('playwright')); }

const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.jpg': 'image/jpeg', '.png': 'image/png', '.txt': 'text/plain', '.json': 'application/json', '.wasm': 'application/wasm' };
const srv = http.createServer((q, r) => {
  try { const p = join(dist, decodeURIComponent(q.url.split('?')[0]).replace(/^\/+/, '') || 'index.html'); if (!p.startsWith(dist)) throw 0; r.writeHead(200, { 'content-type': TYPES[extname(p)] || 'application/octet-stream' }); r.end(readFileSync(p)); } catch { r.writeHead(404); r.end(); }
});
await new Promise((ok) => srv.listen(0, '127.0.0.1', ok));

const results = [];
const check = (name, ok, detail = '') => { results.push({ name, ok, detail }); console.log(`${ok ? 'PASS' : 'FAIL'} ${name}${detail ? ': ' + detail : ''}`); };
const fails = (f) => CRITERIA.filter((c) => f.machine[c].machine === 'fail');

const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
try {
  const context = await browser.newContext({ viewport: { width: 1280, height: 720 } });
  await installReads(context);
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(String(e).slice(0, 300)));
  await page.goto(`http://127.0.0.1:${srv.address().port}/index.html`);
  await page.waitForFunction('window.LEDGER && window.LEDGER.door', null, { timeout: 120000 });
  const door = openDoor(page, join(out, 'door-keyframes.jsonl'));
  const launched = await door.launch({ seed, clock: 'stepped', width: 1280, height: 720 });
  check('launch', launched && launched.ok === true, JSON.stringify(launched).slice(0, 120));
  const settle = (ms = 400) => page.waitForTimeout(ms); // let real frames be drawn between captures

  // ---- the clean set ----
  const kf = openKeyframes(page, door, { dir: out, set: `clean-${seed}`, seed });
  await settle();
  await kf.capture('start', { note: 'the title after launch' });
  await door.press({ device: 'keyboard', control: 'Enter', action: 'tap' });
  await door.tick({ steps: 120 }); await settle(); // past the shot's fade from black
  await kf.capture('checkpoint', { note: 'New game: the opening shot', expect: { control: { movesFrank: false } } });
  await door.press({ device: 'keyboard', control: 'Escape', action: 'tap' });
  let c = await door.control(), k = 0;
  while (!(c && c.movesFrank) && k < 2400) { await door.tick({ steps: 1 }); k++; c = await door.control(); }
  await door.tick({ steps: 30 }); await settle(); // on the stepped clock the picture is the last step drawn: step after the input
  await kf.capture('checkpoint', { note: 'control back after the shot', expect: { control: { movesFrank: true, cutScene: false, paused: false } } });
  await door.press({ device: 'keyboard', control: 'KeyW', action: 'down' });
  await door.tick({ steps: 120 });
  await door.press({ device: 'keyboard', control: 'KeyW', action: 'up' });
  await settle();
  await kf.capture('checkpoint', { note: 'two seconds walking forward', expect: { control: { movesFrank: true } } });
  await door.tick({ steps: 7200 }); await settle();
  await kf.capture('checkpoint', { note: 'a game hour on', expect: { control: { movesFrank: true } } });
  await settle();
  await kf.capture('end', { note: 'the end of the clean run' });
  const clean = kf.finish();
  check('clean set keeps the count', clean.ok && clean.frames.length === 6, clean.problems.join('; '));
  check('clean set: no machine screen fails', clean.machineFails.length === 0, JSON.stringify(clean.machineFails).slice(0, 600));
  check('clean set: every action expectation was screened', clean.frames.filter((f) => f.expect).every((f) => f.machine.action_matches_state.machine === 'pass'));
  check('clean set: pictures are full size', clean.frames.every((f) => f.pixels.w === 1280 && f.pixels.h === 720));

  // ---- planted faults, each caught by its own screen ----
  const pk = openKeyframes(page, door, { dir: out, set: `planted-${seed}`, seed });
  await settle();
  const base = await pk.capture('start', { note: 'before any plant' });
  check('planted set: the unplanted frame passes', fails(base).length === 0, fails(base).join(','));

  await page.addStyleTag({ content: 'canvas{filter:brightness(0)!important} body,html{background:#000!important} [data-door]{visibility:hidden!important}' });
  await settle();
  let f = await pk.capture('checkpoint', { note: 'plant: the picture blacked out' });
  check('plant black picture: scene_readable fails alone', fails(f).join(',') === 'scene_readable', fails(f).join(',') + ' ' + JSON.stringify(f.machine.scene_readable.why));
  await page.evaluate(() => { for (const s of document.querySelectorAll('style')) if (s.textContent.includes('brightness(0)')) s.remove(); });
  await settle();

  await page.evaluate(() => { const d = document.createElement('div'); d.id = '__plant_label'; d.setAttribute('data-door', 'label'); d.textContent = 'Nobody Here'; Object.assign(d.style, { position: 'fixed', left: '4px', top: '4px', font: '16px sans-serif', color: '#fff', background: '#000', zIndex: 99999 }); document.body.appendChild(d); });
  await settle();
  f = await pk.capture('checkpoint', { note: 'plant: a name floating over nobody' });
  check('plant floating name: people_grounded fails alone', fails(f).join(',') === 'people_grounded', fails(f).join(',') + ' ' + JSON.stringify(f.machine.people_grounded.why));
  await page.evaluate(() => document.getElementById('__plant_label').remove());

  await page.evaluate(() => { const d = document.createElement('div'); d.id = '__plant_prompt'; d.setAttribute('data-door', 'prompt'); d.innerHTML = '<span data-door="key">E</span> Open the door of the yard office'; Object.assign(d.style, { position: 'fixed', left: '1180px', top: '600px', font: '16px sans-serif', color: '#fff', background: '#000', whiteSpace: 'nowrap', zIndex: 99999 }); document.body.appendChild(d); });
  await settle();
  f = await pk.capture('checkpoint', { note: 'plant: a prompt running off the right edge' });
  check('plant clipped prompt: interface_legible fails alone', fails(f).join(',') === 'interface_legible', fails(f).join(',') + ' ' + JSON.stringify(f.machine.interface_legible.why).slice(0, 300));
  await page.evaluate(() => document.getElementById('__plant_prompt').remove());
  await settle();

  f = await pk.capture('checkpoint', { note: 'plant: the run says a talk is on screen', expect: { subtitles: ['Mickey'], control: { picksLine: true } } });
  check('plant false expectation: action_matches_state fails alone', fails(f).join(',') === 'action_matches_state', fails(f).join(',') + ' ' + JSON.stringify(f.machine.action_matches_state.why));

  // a frozen picture: the same drawn-frame count as the frame before
  const fr = screenFrame({ pixels: base.pixels, iface: { faults: [], labels: [] }, screen: base.reads.screen, control: base.reads.control, prevFrame: base.reads.screen.frame, expect: null });
  check('plant frozen picture: scene_readable fails alone', fr.scene_readable.machine === 'fail' && fr.people_grounded.machine === 'pass' && fr.interface_legible.machine === 'pass', JSON.stringify(fr.scene_readable.why));

  // the failure frame carries the diagnostic bundle
  f = await pk.capture('failure', { note: 'plant: an oracle failed here', error: new Error('planted oracle failure'), consoleErrors: errors, invariant: 'planted invariant' });
  check('failure frame carries the bundle', !!(f.bundle && f.bundle.seed === seed && f.bundle.clock && f.bundle.error && f.bundle.invariant && f.bundle.screenshot), JSON.stringify(f.bundle).slice(0, 200));
  const planted = pk.finish();
  check('planted set keeps the count (start, faults, failure for end)', planted.ok, planted.problems.join('; '));

  // a set too short, and the cap: a failure at eight gives way to the latest checkpoint
  const short = openKeyframes(page, door, { dir: out, set: `short-${seed}`, seed });
  await short.capture('start'); await settle(100); await short.capture('end');
  const sm = short.finish();
  check('a set of two is refused', !sm.ok && sm.problems.some((p) => /under 5/.test(p)), sm.problems.join('; '));
  const cap = openKeyframes(page, door, { dir: out, set: `cap-${seed}`, seed });
  await cap.capture('start');
  for (let i = 0; i < 8; i++) { await settle(60); await cap.capture('checkpoint', { note: `c${i}` }); }
  await settle(60); await cap.capture('failure', { note: 'late failure', error: 'x' });
  const cm = cap.finish();
  check('the cap holds at eight, a late failure kept', cm.frames.length === 8 && cm.frames.some((x) => x.kind === 'failure') && cm.ok, `${cm.frames.length} frames; ${cm.problems.join('; ')}`);
  check('no page error', errors.length === 0, errors.join(' | ').slice(0, 300));
} finally {
  await browser.close(); srv.close();
}
const bad = results.filter((r) => !r.ok);
console.log(`${results.length - bad.length} of ${results.length} held`);
process.exit(bad.length ? 1 : 0);
