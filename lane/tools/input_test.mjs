// Real input path check: real mouse click to deploy, real key presses and mouse buttons.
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
const page = await browser.newPage({ viewport: { width: 480, height: 270 } });
const errors = [];
page.on('pageerror', (e) => errors.push(e.message));
page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
await page.goto('file://' + gamePath);
await page.waitForFunction(() => window.__game && window.__game.ready, null, { timeout: 90000 });
const out = {};
out.menu = await page.evaluate(() => window.__game.gameState);
// real click in the middle of the overlay
await page.mouse.click(240, 135);
await page.waitForTimeout(400);
out.afterClick = await page.evaluate(() => ({ st: window.__game.gameState, lock: document.pointerLockElement ? document.pointerLockElement.id : null, audio: window.__game.audio.ready }));
// hold W: player must walk forward (-Z)
const p0 = await page.evaluate(() => [...window.__game.player.pos]);
await page.keyboard.down('KeyW');
await page.waitForTimeout(900);
await page.keyboard.up('KeyW');
const p1 = await page.evaluate(() => [...window.__game.player.pos]);
out.walked = +(p0[2] - p1[2]).toFixed(2);
// fire with the left mouse button: ammo must drop
const a0 = await page.evaluate(() => window.__game.weapon.ammo);
await page.mouse.down();
await page.waitForTimeout(600);
await page.mouse.up();
const a1 = await page.evaluate(() => window.__game.weapon.ammo);
out.shotsFired = a0 - a1;
// reload with R
await page.keyboard.press('KeyR');
await page.waitForTimeout(250);
out.reloading = await page.evaluate(() => window.__game.weapon.reloading);
// torch toggle with F
const f0 = await page.evaluate(() => window.__game.state.flashlight);
await page.keyboard.press('KeyF');
out.torchToggled = await page.evaluate(() => window.__game.state.flashlight) !== f0;
// jump with Space
await page.keyboard.down('Space');
await page.waitForTimeout(120);
await page.keyboard.up('Space');
out.jumpY = await page.evaluate(() => +window.__game.player.pos[1].toFixed(2));
// escape releases pointer lock -> paused overlay
await page.evaluate(() => document.exitPointerLock());
await page.waitForTimeout(300);
out.paused = await page.evaluate(() => ({ st: window.__game.gameState, overlayHidden: document.getElementById('overlay').classList.contains('hidden'), menu: document.getElementById('menu').textContent.slice(0, 20) }));
// click again to resume
await page.mouse.click(240, 135);
await page.waitForTimeout(400);
out.resumed = await page.evaluate(() => window.__game.gameState);
console.log(JSON.stringify(out));
if (errors.length) console.log('errors:', errors.slice(0, 5));
await browser.close();
