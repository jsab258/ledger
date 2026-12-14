// Part B with real key presses in real time: get out, walk, get back in, start a chase with Y. Software rendering is
// slow, so the times here are loose; the exact timings are measured headless in test/partb.mjs.
import { chromium } from 'playwright';
import { serve } from './serve.mjs';
const { server, url } = await serve('dist');
const browser = await chromium.launch({ headless: true, args: ['--enable-unsafe-swiftshader', '--autoplay-policy=no-user-gesture-required'] });
const page = await (await browser.newContext({ viewport: { width: 900, height: 520 }, deviceScaleFactor: 1 })).newPage();
const errs = [];
page.on('console', (m) => { const t = m.text(); if ((m.type() === 'error' || m.type() === 'warning') && !/GPU stall|ReadPixels|ERR_TUNNEL|fonts\.g|net::ERR/.test(t)) errs.push(m.type() + ': ' + t.slice(0, 400)); });
page.on('pageerror', (e) => errs.push('PAGEERROR: ' + String(e.stack || e).slice(0, 900)));
await page.goto(url); await page.waitForFunction(() => window.QR && window.QR.frames > 2, null, { timeout: 240000 });
const st = () => page.evaluate(() => { const Q = window.QR, W = Q.walker; return { mode: Q.mode, state: W.state, phase: W.phase, sit: +W.sit.toFixed(2), x: +W.x.toFixed(1), z: +W.z.toFixed(1), last: W.last && W.last.what, car: [+Q.car.pos[0].toFixed(1), +Q.car.pos[2].toFixed(1)], hud: document.getElementById('hud').style.display, toast: document.getElementById('toast').textContent, police: Q.police.state, heat: document.getElementById('heat').className }; });
const until = (fn, arg, ms = 60000) => page.waitForFunction(fn, arg, { timeout: ms });
await page.evaluate(() => { window.QR.applySetting('gfx', 0); });
await page.click('#b-drive'); await page.waitForTimeout(600);
console.log('start', JSON.stringify(await st()));
await page.keyboard.press('KeyF'); await until(() => window.QR.walker.state === 'foot');
console.log('out', JSON.stringify(await st()));
await page.keyboard.down('KeyW'); await until(() => { const Q = window.QR; return Math.hypot(Q.walker.x - Q.car.pos[0], Q.walker.z - Q.car.pos[2]) > 4; }); await page.keyboard.up('KeyW');
console.log('walked', JSON.stringify(await st()));
await page.keyboard.press('KeyF'); await page.waitForTimeout(400); console.log('too far', JSON.stringify(await st()));
// turn round and walk back
await page.keyboard.down('KeyA'); await until(() => { const Q = window.QR, W = Q.walker, a = Math.atan2(Q.car.pos[0] - W.x, Q.car.pos[2] - W.z); let d = a - W.heading; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI; return Math.abs(d) < 0.25; }); await page.keyboard.up('KeyA');
await page.keyboard.down('KeyW'); await page.keyboard.down('ShiftLeft'); await until(() => { const Q = window.QR; return Math.hypot(Q.walker.x - Q.car.pos[0], Q.walker.z - Q.car.pos[2]) < 2.2; }); await page.keyboard.up('KeyW'); await page.keyboard.up('ShiftLeft');
console.log('back', JSON.stringify(await st()));
await page.keyboard.press('Enter'); await until(() => window.QR.walker.state === 'drive');
console.log('in', JSON.stringify(await st()), JSON.stringify(await page.evaluate(() => window.QR.walker.last)));
await page.keyboard.press('KeyY'); await page.waitForTimeout(500);
console.log('chase', JSON.stringify(await st()));
await page.screenshot({ path: 'shots/b-keys-chase.png' });
// the menu button for the same thing, and the settings row
await page.keyboard.press('Escape'); await page.waitForTimeout(300);
const rows = await page.evaluate(() => ({ chaseBtn: !!document.getElementById('b-chase'), side: !!document.querySelector('[data-set="side"]') }));
console.log('menu', JSON.stringify(rows));
console.log(errs.length ? errs.join('\n') : 'no errors'); await browser.close(); server.close();
