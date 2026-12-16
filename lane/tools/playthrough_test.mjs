// End-to-end play-through with an aim-bot: deploy, fight all drones, reach the lift, win.
import { createRequire } from 'node:module';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const gamePath = join(resolve(dirname(fileURLToPath(import.meta.url)), '..'), 'game', 'game.html');

const browser = await chromium.launch({
  headless: true,
  args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--autoplay-policy=no-user-gesture-required'],
});
const page = await browser.newPage({ viewport: { width: 400, height: 225 } });
const errors = [];
page.on('pageerror', (e) => errors.push(e.message));
page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
await page.goto('file://' + gamePath);
await page.waitForFunction(() => window.__game && window.__game.ready, null, { timeout: 90000 });
// real click on the overlay to deploy
await page.evaluate(() => document.getElementById('overlay').dispatchEvent(new MouseEvent('mousedown', { bubbles: true })));
await page.waitForTimeout(300);
// small internal render size so software WebGL can advance enough frames quickly
await page.evaluate(() => window.__game.renderer.resize(192, 108));

const started = Date.now();
await page.evaluate(() => {
  const g = window.__game;
  const route = [[0, 0], [0, -3], [6, -9.5], [9.2, -10.6], [11.0, -11.7], [13.0, -11.7], [15.2, -12.6], [16.2, -13.7]];
  let wp = 2; // straight to the control room doorway, then the lift
  const colliders = g.level.colliders;
  const blocked = (x, z) => {
    const r = 0.36, y0 = g.player.pos[1] + 0.4, y1 = g.player.pos[1] + 1.7;
    return colliders.some((c) => x + r > c.min[0] && x - r < c.max[0] && z + r > c.min[2] && z - r < c.max[2] && y1 > c.min[1] && y0 < c.max[1]);
  };
  window.__botStats = { ticks: 0, log: [], lastKills: 0, stale: 0, target: null };
  const step = () => {
    if (g.gameState !== 'playing') { window.__botDone = true; return; }
    const p = g.player, w = g.weapon, en = g.enemies;
    window.__botStats.ticks++;
    const alive = en.list.filter((e) => e.alive);
    g.state.keys.delete('MouseLeft');
    if (alive.length > 0) {
      // aim at the nearest drone, walk toward the hall centre if still in the corridor
      alive.sort((a, b) => Math.hypot(a.pos[0] - p.pos[0], a.pos[2] - p.pos[2]) - Math.hypot(b.pos[0] - p.pos[0], b.pos[2] - p.pos[2]));
      const t = alive[0];
      const eye = p.eye;
      const dx = t.pos[0] - eye[0], dy = t.pos[1] - eye[1], dz = t.pos[2] - eye[2];
      p.yaw = Math.atan2(-dx, -dz);
      p.pitch = Math.atan2(dy, Math.hypot(dx, dz)) + 0.012 * w.heat; // compensate recoil climb
      g.state.keys.add('MouseLeft');
      if (w.ammo === 0 && w.reserve > 0) g.state.reloadQueued = true;
      // wander a little to make drones chase and keep line of sight
      if (p.pos[2] > -3) { p.pos[2] -= 0.04; }
      // if a target stays alive too long (occluded), walk toward it
      const bs = window.__botStats;
      if (en.kills !== bs.lastKills) { bs.lastKills = en.kills; bs.stale = 0; } else bs.stale++;
      if (bs.stale > 30) {
        const ddx = t.pos[0] - p.pos[0], ddz = t.pos[2] - p.pos[2];
        const dd = Math.hypot(ddx, ddz) || 1;
        const sx = (ddx / dd) * 0.07, sz = (ddz / dd) * 0.07;
        if (!blocked(p.pos[0] + sx, p.pos[2] + sz)) { p.pos[0] += sx; p.pos[2] += sz; }
        else if (!blocked(p.pos[0] + sx, p.pos[2])) p.pos[0] += sx;
        else if (!blocked(p.pos[0], p.pos[2] + sz)) p.pos[2] += sz;
        else { p.pos[0] -= sz; p.pos[2] += sx; }
      }
    } else {
      g.state.keys.delete('MouseLeft');
      // go to the extraction lift via the control-room doorway
      const tx = route[wp][0], tz = route[wp][1];
      const dx = tx - p.pos[0], dz = tz - p.pos[2];
      const d = Math.hypot(dx, dz);
      if (d < 0.35) { if (wp < route.length - 1) wp++; }
      else {
        const sx = (dx / d) * 0.09, sz = (dz / d) * 0.09;
        if (!blocked(p.pos[0] + sx, p.pos[2] + sz)) { p.pos[0] += sx; p.pos[2] += sz; }
        else if (!blocked(p.pos[0] + sx, p.pos[2])) p.pos[0] += sx;
        else if (!blocked(p.pos[0], p.pos[2] + sz)) p.pos[2] += sz;
      }
      p.yaw = Math.atan2(-dx, -dz);
      p.pitch = 0;
    }
    requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
});

let ok = false;
const t0 = Date.now();
const timer = setInterval(async () => {
  try {
    const p = await page.evaluate(() => ({ st: window.__game.gameState, k: window.__game.enemies.kills, hp: Math.round(window.__game.player.health), pos: window.__game.player.pos.map((v) => +v.toFixed(1)), ticks: window.__botStats.ticks }));
    console.log(`  t=${((Date.now() - t0) / 1000).toFixed(0)}s`, JSON.stringify(p));
  } catch (e) {}
}, 8000);
try {
  await page.waitForFunction(() => window.__game.gameState === 'victory', null, { timeout: 170000 });
  ok = true;
} catch (e) { /* timed out */ }
clearInterval(timer);
const result = await page.evaluate(() => {
  const g = window.__game;
  return {
    gameState: g.gameState,
    kills: g.enemies.kills, total: g.enemies.total,
    health: Math.round(g.player.health), dead: g.player.dead,
    shots: g.weapon.shotsFired, hits: g.weapon.hits,
    runTime: +g.state.runTime.toFixed(1),
    pos: g.player.pos.map((v) => +v.toFixed(1)),
    overlay: document.getElementById('menu').textContent.replace(/\s+/g, ' ').slice(0, 120),
    audioReady: g.audio.ready,
  };
});
console.log(JSON.stringify({ ok, seconds: ((Date.now() - started) / 1000).toFixed(1), ...result }));
if (errors.length) console.log('errors:', errors.slice(0, 5));
await browser.close();
process.exit(ok ? 0 : 1);
