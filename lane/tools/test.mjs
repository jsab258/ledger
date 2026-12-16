// Logic smoke test: loads game.html in headless Chromium, drives the player controller directly.
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const gamePath = join(resolve(here, '..'), 'game', 'game.html');

const browser = await chromium.launch({
  headless: true,
  args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'],
});
const page = await browser.newPage({ viewport: { width: 640, height: 360 } });
const errors = [];
page.on('pageerror', (e) => errors.push(e.message));
page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
await page.goto('file://' + gamePath);
await page.waitForFunction(() => window.__game && window.__game.ready, null, { timeout: 90000 });

const result = await page.evaluate(() => {
  const g = window.__game;
  const p = g.player;
  const out = {};
  const run = (input, seconds) => {
    const n = Math.round(seconds * 60);
    for (let i = 0; i < n; i++) p.update(1 / 60, input);
  };
  const inside = () => g.level.colliders.some((c) => p.pos[0] + p.radius > c.min[0] + 0.01 && p.pos[0] - p.radius < c.max[0] - 0.01 &&
    p.pos[2] + p.radius > c.min[2] + 0.01 && p.pos[2] - p.radius < c.max[2] - 0.01 && p.pos[1] + 1.7 > c.min[1] + 0.02 && p.pos[1] + 0.4 < c.max[1] - 0.02);

  // 1. walk forward from spawn through the door, corridor and into the hall
  g.setPose([0, 0, 8.2], 0, 0);
  let start = [...p.pos];
  run({ forward: true }, 3.0); // 13.8 m at 4.6 m/s -> should hit hall
  out.afterForward = p.pos.map((v) => +v.toFixed(2));
  out.forwardInside = inside();

  // 2. keep walking into the central machine: should be blocked before z = -12.5
  run({ forward: true }, 4.0);
  out.afterLongForward = p.pos.map((v) => +v.toFixed(2));
  out.blockedByMachine = p.pos[2] > -12.6;
  out.insideAfterBlock = inside();

  // 3. strafe right into east wall/pillar area
  run({ right: true }, 4.0);
  out.afterRight = p.pos.map((v) => +v.toFixed(2));
  out.insideAfterRight = inside();

  // 4. jump test
  g.setPose([0, 0, 0.5], 0, 0);
  p.vel = [0, 0, 0];
  run({ jump: true }, 0.1);
  const yMid = p.pos[1];
  run({}, 1.2);
  out.jumpPeakY = +Math.max(yMid, p.pos[1]).toFixed(2);
  out.onGroundAfterJump = p.onGround;

  // 5. step up test: walk onto a low collider? test crate 1.0 high should block
  g.setPose([3.4, 0, -1.8], 0, 0); // facing -Z toward crate at z -4 (depth 1.4 -> from -3.3)
  run({ forward: true }, 1.5);
  out.crateBlockZ = +p.pos[2].toFixed(2);
  out.crateBlocked = p.pos[2] > -3.0;

  // 6. door frame collision: strafe along airlock wall
  g.setPose([0, 0, 5], 0, 0);
  run({ right: true }, 3.0);
  out.airlockRightX = +p.pos[0].toFixed(2);
  out.stoppedAtWall = p.pos[0] < 2.7;

  out.speedCheck = +Math.hypot(0, 0).toFixed(2);
  return out;
});
console.log(JSON.stringify(result, null, 1));
if (errors.length) console.log('errors:', errors.slice(0, 5));
await browser.close();
