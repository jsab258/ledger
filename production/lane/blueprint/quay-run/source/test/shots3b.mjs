// Pictures of part B for checking by eye: the door and the figure, on foot, the police car, the traffic lights.
//   CHROMIUM_WEBGL_RENDERER=lavapipe node test/shots3b.mjs [scene,scene...]
import { chromium } from 'playwright';
import { serve } from './serve.mjs';
const want = (process.argv[2] || '').split(',').filter(Boolean);
const { server, url } = await serve('dist');
const browser = await chromium.launch({ headless: true, args: ['--enable-unsafe-swiftshader', '--autoplay-policy=no-user-gesture-required'] });
const page = await (await browser.newContext({ viewport: { width: 1100, height: 620 }, deviceScaleFactor: 1 })).newPage();
const errs = [];
page.on('console', (m) => { const t = m.text(); if ((m.type() === 'error' || m.type() === 'warning') && !/GPU stall|ReadPixels|ERR_TUNNEL|fonts\.g|net::ERR/.test(t)) errs.push(m.type() + ': ' + t.slice(0, 400)); });
page.on('pageerror', (e) => errs.push('PAGEERROR: ' + String(e.stack || e).slice(0, 900)));
await page.goto(url); await page.waitForFunction(() => window.QR && window.QR.frames > 2, null, { timeout: 240000 });
const shot = async (name, n = 4) => { await page.evaluate(() => { window.QR.frames = 0; }); await page.waitForFunction((k) => window.QR.frames > k, n, { timeout: 180000 }); await page.screenshot({ path: 'shots/b-' + name + '.png' }); console.log('shot', name); };
const ev = (fn, arg) => page.evaluate(fn, arg);
const on = (n) => !want.length || want.includes(n);
// day, dry, so shapes are easy to judge; frozen world, stepped by hand
await ev(() => { const Q = window.QR; Q.hold = true; Q.applySetting('tod', 0); Q.applySetting('wet', 0); Q.mode = 'drive'; Q.car.reset(-20, -1.65, Math.PI / 2, 0); Q.sim.proxy.sync(); Q.walker.seat(); Q.cam.reset(Q.car); Q.run(30, () => ({ steer: 0, throttle: 0, brake: 0, handbrake: 1, direct: true })); });
const idle = '(() => ({ steer: 0, throttle: 0, brake: 0, handbrake: 1, direct: true }))';
if (on('door')) {
  await ev(() => { const Q = window.QR; Q.handle(['enter']); Q.run(70, () => ({ steer: 0, throttle: 0, brake: 0, handbrake: 1, direct: true })); Q.orbit = { a: -2.2, d: 5.2, h: 1.7, t: 0.8, fov: 42 }; });
  await shot('door-out');
  await ev(() => { const Q = window.QR; Q.orbit = { a: -1.2, d: 4.6, h: 1.5, t: 0.8, fov: 42 }; }); await shot('door-out2');
  await ev(() => { const Q = window.QR; Q.run(120, () => ({ steer: 0, throttle: 0, brake: 0, handbrake: 1, direct: true })); Q.orbit = { a: -1.9, d: 5.5, h: 1.7, t: 0.8, fov: 42 }; }); await shot('stood');
  console.log(JSON.stringify(await ev(() => ({ state: window.QR.walker.state, last: window.QR.walker.last, door: window.QR.walker.door }))));
}
if (on('foot')) {
  await ev(() => { const Q = window.QR; if (Q.walker.state === 'drive') { Q.handle(['enter']); Q.run(220, () => null); } Q.orbit = null; Q.input.down.thr = true; Q.run(150, () => null); });
  await shot('walk');
  await ev(() => { const Q = window.QR; Q.input.down.run = true; Q.input.down.left = true; Q.run(60, () => null); Q.input.down.left = false; Q.run(90, () => null); });
  await shot('run');
  await ev(() => { const Q = window.QR; Q.input.down = {}; Q.orbit = { at: [Q.walker.x, Q.walker.y, Q.walker.z], a: Q.walker.heading + 0.9, d: 3.2, h: 1.5, t: 0.95, fov: 40 }; });
  await shot('figure');
  await ev(() => { const Q = window.QR; Q.orbit = null; Q.input.down = {}; Q.walker.placeBeside(1, 0.6); Q.run(5, () => null); Q.handle(['enter']); Q.run(110, () => null); Q.orbit = { a: 2.0, d: 5.2, h: 1.7, t: 0.8, fov: 42 }; });
  await shot('slide'); console.log(JSON.stringify(await ev(() => ({ state: window.QR.walker.state, phase: window.QR.walker.phase, how: window.QR.walker.how, seatX: window.QR.walker.seatX }))));
  await ev(() => { const Q = window.QR; Q.run(200, () => ({ steer: 0, throttle: 0, brake: 0, handbrake: 1, direct: true })); Q.orbit = null; });
}
if (on('police')) {
  await ev(() => { const Q = window.QR; Q.walker.seat(); Q.orbit = null; Q.car.reset(-40, -1.65, Math.PI / 2, 0); Q.sim.proxy.sync(); Q.cam.reset(Q.car); Q.police.cool = 0; Q.police.state = 'patrol'; const ok = Q.police.test(); Q.run(260, () => ({ steer: 0, throttle: 0, brake: 0, handbrake: 1, direct: true })); const b = Q.police.F.body; Q.orbit = { at: [b.x, 0.1, b.z], a: b.yaw + 0.75, d: 6, h: 1.9, t: 0.75, fov: 42 }; });
  await shot('police-front');
  await ev(() => { const Q = window.QR; const b = Q.police.F.body; Q.orbit = { at: [b.x, 0.1, b.z], a: b.yaw + 1.7, d: 5.5, h: 1.5, t: 0.75, fov: 42 }; }); await shot('police-side');
  await ev(() => { const Q = window.QR; const b = Q.police.F.body; Q.orbit = { at: [b.x, 0.1, b.z], a: b.yaw - 2.4, d: 6, h: 2.2, t: 0.75, fov: 42 }; }); await shot('police-rear');
  await ev(() => { const Q = window.QR; Q.orbit = null; Q.applySetting('tod', 2); Q.applySetting('wet', 1); }); await shot('police-night-chase', 8);
  console.log(JSON.stringify(await ev(() => ({ state: window.QR.police.state, sees: window.QR.police.sees, dist: window.QR.police.dist, heat: document.getElementById('heat').className, op: document.getElementById('heat').style.opacity }))));
  await ev(() => { const Q = window.QR; Q.applySetting('tod', 0); Q.applySetting('wet', 0); });
}
if (on('signals')) {
  await ev(() => { const Q = window.QR; Q.orbit = { at: [0, 0.1, -60], a: 0.12, d: 15, h: 3.2, t: 1.6, fov: 50 }; }); await shot('signals');
  await ev(() => { const Q = window.QR; Q.orbit = null; Q.walker.seat(); Q.car.reset(-1.65, -44, Math.PI, 0); Q.sim.proxy.sync(); Q.cam.reset(Q.car); Q.run(20, () => ({ steer: 0, throttle: 0, brake: 0, handbrake: 1, direct: true })); }); await shot('signals-drive');
  await ev(() => { const Q = window.QR; Q.applySetting('tod', 2); Q.applySetting('wet', 1); }); await shot('signals-night', 8);
}
console.log(errs.length ? errs.join('\n') : 'no errors'); await browser.close(); server.close();
