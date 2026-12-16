// End-to-end play-through with an aim-bot: deploy via a real click, then drive the simulation
// synchronously through window.__game.simulate(dt) (no rendering) until victory or death.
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

const started = Date.now();
// real click on the overlay to deploy (starts audio and pointer lock)
await page.evaluate(() => document.getElementById('overlay').dispatchEvent(new MouseEvent('mousedown', { bubbles: true })));
// vary the real-time wait so the idle frames before the bot starts differ between runs
await page.waitForTimeout(200 + Math.floor(Math.random() * 600));

const result = await page.evaluate(() => {
  const g = window.__game;
  const p = g.player, w = g.weapon, en = g.enemies;
  const DT = 1 / 30;
  // route: airlock -> corridor -> hall -> around the barrel -> doorway -> control room -> lift
  const route = [[0, 0], [0, -3], [6, -9.5], [9.2, -10.6], [11.0, -11.7], [13.0, -11.7], [15.2, -12.6], [16.2, -13.7]];
  let wp = 1;
  const colliders = g.level.colliders;
  const blocked = (x, z) => {
    const r = 0.36, y0 = p.pos[1] + 0.4, y1 = p.pos[1] + 1.7;
    return colliders.some((c) => x + r > c.min[0] && x - r < c.max[0] && z + r > c.min[2] && z - r < c.max[2] && y1 > c.min[1] && y0 < c.max[1]);
  };
  const moveTo = (tx, tz, stepLen = 0.12) => {
    const dx = tx - p.pos[0], dz = tz - p.pos[2];
    const d = Math.hypot(dx, dz);
    if (d < 1e-4) return true;
    const sx = (dx / d) * stepLen, sz = (dz / d) * stepLen;
    if (!blocked(p.pos[0] + sx, p.pos[2] + sz)) { p.pos[0] += sx; p.pos[2] += sz; }
    else if (!blocked(p.pos[0] + sx, p.pos[2])) p.pos[0] += sx;
    else if (!blocked(p.pos[0], p.pos[2] + sz)) p.pos[2] += sz;
    else {
      const px = -sz, pz = sx;
      if (!blocked(p.pos[0] + px, p.pos[2] + pz)) { p.pos[0] += px; p.pos[2] += pz; }
      else if (!blocked(p.pos[0] - px, p.pos[2] - pz)) { p.pos[0] -= px; p.pos[2] -= pz; }
    }
    return d < 0.3;
  };
  const walkRoute = () => {
    if (p.pos[2] > 3.4 && p.pos[0] < 3) wp = 1;
    else if (p.pos[2] > -5 && p.pos[0] < 9 && wp < 2) wp = 2;
    const tx = route[wp][0], tz = route[wp][1];
    if (moveTo(tx, tz, 0.12) && wp < route.length - 1) wp++;
    p.yaw = Math.atan2(-(tx - p.pos[0]), -(tz - p.pos[2]));
    p.pitch = 0;
  };
  let ticks = 0, lastKills = 0, lastHits = 0, stale = 0;
  const trace = [];
  while ((g.gameState === 'playing' || g.gameState === 'victory-pending') && ticks < 12000) {
    ticks++;
    const alive = en.list.filter((e) => e.alive);
    g.state.keys.delete('MouseLeft');
    if (en.kills !== lastKills || w.hits !== lastHits) { lastKills = en.kills; lastHits = w.hits; stale = 0; } else if (alive.length > 0) stale++;
    if (ticks % 150 === 0) trace.push({ t: +(ticks * DT).toFixed(1), st: g.gameState, kills: en.kills, hp: Math.round(p.health), pos: p.pos.map((v) => +v.toFixed(1)) });
    if (g.gameState !== 'playing') { g.simulate(DT); continue; }
    const inCorridor = p.pos[2] > -2.5 && p.pos[0] < 3;
    alive.sort((a, b) => Math.hypot(a.pos[0] - p.pos[0], a.pos[2] - p.pos[2]) - Math.hypot(b.pos[0] - p.pos[0], b.pos[2] - p.pos[2]));
    const t = alive[0];
    if (alive.length > 0) {
      // always aim at and fire at the nearest drone
      const eye = p.eye;
      const dx = t.pos[0] - eye[0], dy = t.pos[1] - eye[1], dz = t.pos[2] - eye[2];
      p.yaw = Math.atan2(-dx, -dz);
      p.pitch = Math.atan2(dy, Math.hypot(dx, dz)) + 0.012 * w.heat; // compensate recoil climb
      g.state.keys.add('MouseLeft');
      if (w.ammo === 0 && w.reserve > 0) g.state.reloadQueued = true;
      const med = g.pickups.items.find((it) => it.type === 'medkit' && !it.taken);
      const ammoBox = g.pickups.items.find((it) => it.type === 'ammo' && !it.taken);
      const ammoLow = w.ammo + w.reserve < 40;
      if (inCorridor) {
        // advance out of the airlock / corridor along its centre line while fighting
        if (p.pos[2] > 3.6) { if (!blocked(p.pos[0], p.pos[2] - 0.06)) p.pos[2] -= 0.06; }
        else {
          const sx = Math.max(-0.05, Math.min(0.05, -p.pos[0]));
          if (!blocked(p.pos[0] + sx, p.pos[2])) p.pos[0] += sx;
          if (!blocked(p.pos[0], p.pos[2] - 0.06)) p.pos[2] -= 0.06;
        }
      } else if (ammoLow && ammoBox) {
        // low on rounds: resupply (control room box via the doorway route, hall box directly)
        if (ammoBox.pos[0] > 12.3 && p.pos[0] < 12.6) walkRoute();
        else moveTo(ammoBox.pos[0], ammoBox.pos[2], 0.12);
      } else if (p.health < 45 && med && Math.hypot(med.pos[0] - p.pos[0], med.pos[2] - p.pos[2]) < 14) {
        // hurt: fall back to the nearest medkit while still shooting
        moveTo(med.pos[0], med.pos[2], 0.12);
      } else if (stale <= 45) {
        // keep moving: strafe sideways in alternating spells to dodge incoming fire
        const ddx = t.pos[0] - p.pos[0], ddz = t.pos[2] - p.pos[2];
        const dd = Math.hypot(ddx, ddz) || 1;
        const side = (Math.floor(ticks / 14) % 2) ? 1 : -1;
        const px = (-ddz / dd) * side * 0.055, pz = (ddx / dd) * side * 0.055;
        if (!blocked(p.pos[0] + px, p.pos[2] + pz)) { p.pos[0] += px; p.pos[2] += pz; }
      } else if (stale > 45) {
        // target stays unhit (occluded): move. In the control room take the doorway route; otherwise walk at it,
        // strafing sideways in alternating spells whenever the direct approach makes no progress.
        if (t.pos[0] > 12.3 && p.pos[0] < 12.6) { walkRoute(); }
        else {
          const bx = p.pos[0], bz = p.pos[2];
          moveTo(t.pos[0], t.pos[2], 0.12);
          const moved = Math.hypot(p.pos[0] - bx, p.pos[2] - bz);
          if (moved < 0.04) {
            const ddx = t.pos[0] - p.pos[0], ddz = t.pos[2] - p.pos[2];
            const dd = Math.hypot(ddx, ddz) || 1;
            const side = (Math.floor(ticks / 24) % 2) ? 1 : -1;
            const px = (-ddz / dd) * side * 0.12, pz = (ddx / dd) * side * 0.12;
            if (!blocked(p.pos[0] + px, p.pos[2] + pz)) { p.pos[0] += px; p.pos[2] += pz; }
            else if (!blocked(p.pos[0] - px, p.pos[2] - pz)) { p.pos[0] -= px; p.pos[2] -= pz; }
          }
        }
      }
    } else {
      // all clear: walk the route to the extraction lift
      walkRoute();
    }
    g.simulate(DT);
  }
  return {
    gameState: g.gameState, ticks, simSeconds: +(ticks * DT).toFixed(1),
    kills: en.kills, total: en.total,
    health: Math.round(p.health), dead: p.dead,
    shots: w.shotsFired, hits: w.hits,
    pos: p.pos.map((v) => +v.toFixed(1)),
    overlay: document.getElementById('menu').textContent.replace(/\s+/g, ' ').slice(0, 140),
    audioReady: g.audio.ready, breached: g.state.breached,
    trace,
  };
});
const ok = result.gameState === 'victory';
console.log(JSON.stringify({ ok, seconds: ((Date.now() - started) / 1000).toFixed(1), ...result }));
if (errors.length) console.log('errors:', errors.slice(0, 5));
await browser.close();
process.exit(ok ? 0 : 1);
