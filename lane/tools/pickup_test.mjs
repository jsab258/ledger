// Scripted pickup check: walk over the ammo box and the medkit and confirm effects.
import { createRequire } from 'node:module';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const gamePath = join(resolve(dirname(fileURLToPath(import.meta.url)), '..'), 'game', 'game.html');

const browser = await chromium.launch({ headless: true, args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--autoplay-policy=no-user-gesture-required'] });
const page = await browser.newPage({ viewport: { width: 640, height: 360 } });
const errors = [];
page.on('pageerror', (e) => errors.push(e.message));
await page.goto('file://' + gamePath);
await page.waitForFunction(() => window.__game && window.__game.ready, null, { timeout: 90000 });
const out = await page.evaluate(() => {
  const g = window.__game;
  const p = g.player, w = g.weapon, pk = g.pickups;
  const res = {};
  res.items = pk.items.length;
  // ammo pickup
  w.reserve = 150;
  g.setPose([7.9, 0, -4.6], 0, 0);
  for (let i = 0; i < 10; i++) pk.update(1 / 60, i / 60);
  res.reserveAfterAmmo = w.reserve;
  res.ammoTaken = pk.items[0].taken;
  res.ammoMsg = pk.message;
  // walking over it again does nothing
  w.reserve = 150;
  for (let i = 0; i < 10; i++) pk.update(1 / 60, 1);
  res.reserveAfterSecond = w.reserve;
  // medkit
  p.health = 50;
  g.setPose([-8.4, 0, -10.4], 0, 0);
  for (let i = 0; i < 10; i++) pk.update(1 / 60, 2 + i / 60);
  res.healthAfterMed = p.health;
  res.medTaken = pk.items[1].taken;
  res.medMsg = pk.message;
  // full health: medkit is not consumed
  p.health = 100;
  g.setPose([5.4, 0, -19.4], 0, 0);
  for (let i = 0; i < 10; i++) pk.update(1 / 60, 3 + i / 60);
  res.medAtFullHealthTaken = pk.items[3].taken;
  res.healthUnchanged = p.health;
  pk.reset();
  res.afterReset = pk.items.filter((i) => !i.taken).length;
  return res;
});
console.log(JSON.stringify(out));
if (errors.length) console.log('errors', errors.slice(0, 5));
await browser.close();
