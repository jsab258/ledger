// Scripted combat check: kill a drone by aimed fire, let drones attack, reload.
import { createRequire } from 'node:module';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
const gamePath = join(resolve(dirname(fileURLToPath(import.meta.url)), '..'), 'game', 'game.html');

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const browser = await chromium.launch({ headless: true, args: ['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'] });
const page = await browser.newPage({ viewport: { width: 640, height: 360 } });
const errors = [];
page.on('pageerror', (e) => errors.push(e.message));
await page.goto('file://' + gamePath);
await page.waitForFunction(() => window.__game && window.__game.ready, null, { timeout: 90000 });
const res = await page.evaluate(() => {
  const g = window.__game;
  const p = g.player, w = g.weapon, en = g.enemies, fx = g.effects;
  // stop the raf loop interference: use manual simulation
  const out = {};
  // 1. aim at nearest drone and fire
  g.setPose([0, 0, -3], 0, 0);
  const target = en.list.find((e) => e.id === 4); // spawn [0,-9]
  target.pos = [0, 1.55, -8]; target.state = 'idle';
  // aim at target: direction from eye to target center
  const eye = p.eye;
  const dx = target.pos[0] - eye[0], dy = target.pos[1] - eye[1], dz = target.pos[2] - eye[2];
  p.yaw = Math.atan2(-dx, -dz);
  p.pitch = Math.atan2(dy, Math.hypot(dx, dz));
  out.aim = { yaw: p.yaw, pitch: p.pitch, dist: Math.hypot(dx, dy, dz) };
  const hp0 = target.hp;
  for (let i = 0; i < 90; i++) {
    w.update(1 / 60, { fire: true, ads: false, reload: false }, p.camera, en.list);
    fx.update(1 / 60);
    p.update(1 / 60, {});
    p.yaw = Math.atan2(-(target.pos[0] - p.eye[0]), -(target.pos[2] - p.eye[2])); // keep aim
    p.pitch = Math.atan2(target.pos[1] - p.eye[1], Math.hypot(target.pos[0] - p.eye[0], target.pos[2] - p.eye[2]));
  }
  out.targetHpAfter = target.hp;
  out.targetAlive = target.alive;
  out.kills = en.kills;
  out.ammoLeft = w.ammo;
  // 2. let drones shoot the player
  g.setPose([0, 0, -6], 0, 0);
  p.health = 100; p.dead = false;
  for (let i = 0; i < 60 * 8; i++) { en.update(1 / 60, i / 60); fx.update(1 / 60); }
  out.healthAfter8s = p.health;
  out.shotsActive = en.shots.length;
  out.states = en.list.filter((e) => e.alive).map((e) => e.state + (e.charge > 0 ? '*' : ''));
  out.particles = fx.particles.length;
  out.decals = fx.decals.length;
  // 3. reload
  w.ammo = 5; w.reloadT = 0; w.reloading = false; w.startReload();
  for (let i = 0; i < 60 * 2.5; i++) w.update(1 / 60, {}, p.camera, en.list);
  out.ammoAfterReload = w.ammo;
  return out;
});
console.log(JSON.stringify(res, null, 1));
if (errors.length) console.log('errors', errors.slice(0, 5));
await browser.close();
