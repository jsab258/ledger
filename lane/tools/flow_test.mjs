// Scripted flow check: menu -> deploy -> victory -> restart -> death.
import { createRequire } from 'node:module';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
const gamePath = join(resolve(dirname(fileURLToPath(import.meta.url)), '..'), 'game', 'game.html');

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const browser = await chromium.launch({ headless: true, args: ['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--autoplay-policy=no-user-gesture-required'] });
const page = await browser.newPage({ viewport: { width: 640, height: 360 } });
const errors = [];
page.on('pageerror', (e) => errors.push(e.message + '\n' + (e.stack||'').split('\n').slice(0,3).join('\n')));
page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
await page.goto('file://' + gamePath);
await page.waitForFunction(() => window.__game && window.__game.ready, null, { timeout: 90000 });
const out = {};
out.initial = await page.evaluate(() => ({ st: window.__game.gameState, menu: document.getElementById('menu').textContent.slice(0, 40), overlayHidden: document.getElementById('overlay').classList.contains('hidden') }));
// click deploy
await page.evaluate(() => document.getElementById('overlay').dispatchEvent(new MouseEvent('mousedown', { bubbles: true })));
await page.waitForTimeout(400);
out.afterClick = await page.evaluate(() => ({ st: window.__game.gameState, audioStarted: window.__game.audio.started, audioReady: window.__game.audio.ready, ctxState: window.__game.audio.ctx && window.__game.audio.ctx.state, lock: document.pointerLockElement ? document.pointerLockElement.id : null }));
// force active, simulate win: kill all drones and move to extraction
await page.evaluate(() => {
  const g = window.__game;
  for (const e of g.enemies.list) if (e.alive) g.enemies.damage(e, 999, e.pos, [0,0,1]);
  g.setPose([16.2, 0, -13.7], 0, 0);
});
await page.waitForFunction(() => window.__game.gameState === 'victory', null, { timeout: 25000 }).catch(() => {});
out.victory = await page.evaluate(() => ({ st: window.__game.gameState, overlayHidden: document.getElementById('overlay').classList.contains('hidden'), text: document.getElementById('menu').textContent.replace(/\s+/g,' ').slice(0, 160) }));
await page.evaluate(() => { document.getElementById('overlay').dispatchEvent(new MouseEvent('mousedown', { bubbles: true })); });
await page.waitForTimeout(200);
out.afterRestart = await page.evaluate(() => ({ st: window.__game.gameState, hp: window.__game.player.health, alive: window.__game.enemies.aliveCount(), ammo: window.__game.weapon.ammo, pos: window.__game.player.pos.map(v=>+v.toFixed(1)) }));
// death flow
await page.evaluate(() => { const g = window.__game; g.player.hurt(200); });
await page.waitForFunction(() => window.__game.gameState === 'dead', null, { timeout: 25000 }).catch(() => {});
out.dead = await page.evaluate(() => ({ st: window.__game.gameState, text: document.getElementById('menu').textContent.replace(/\s+/g,' ').slice(0, 80) }));
console.log(JSON.stringify(out, null, 1));
if (errors.length) console.log('ERRORS:', errors.slice(0, 6).join('\n---\n'));
await browser.close();
