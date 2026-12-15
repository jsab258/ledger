// Pictures of every panel at a desktop size, and of the page as a phone sees it.
import { chromium, devices } from 'playwright';
import { serve } from './serve.mjs';
const { server, url } = await serve('dist');
const browser = await chromium.launch({ headless: true, args: ['--enable-unsafe-swiftshader', '--autoplay-policy=no-user-gesture-required'] });
const errs = [];
const open = async (opts) => { const ctx = await browser.newContext(opts); const page = await ctx.newPage(); page.on('pageerror', (e) => errs.push(String(e.stack || e).slice(0, 500))); page.on('console', (m) => { if (m.type() === 'error' && !/ERR_TUNNEL/.test(m.text())) errs.push(m.text().slice(0, 300)); }); await page.goto(url); await page.waitForFunction(() => window.QR && window.QR.frames > 2, null, { timeout: 180000 }); return page; };
const frames = async (page, n = 3) => { await page.evaluate(() => { window.QR.frames = 0; }); await page.waitForFunction((k) => window.QR.frames > k, n, { timeout: 120000 }); };
{ const page = await open({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1 });
  await page.click('[data-sheet="controls"]'); await frames(page, 2); await page.screenshot({ path: 'shots/u1_controls.png' });
  await page.click('#sheet-controls [data-home]'); await page.click('[data-sheet="how"]'); await frames(page, 2); await page.screenshot({ path: 'shots/u2_how.png' });
  await page.evaluate(() => { document.querySelector('.rail').scrollTop = 99999; }); await frames(page, 2); await page.screenshot({ path: 'shots/u3_how_end.png' });
  await page.click('#sheet-how [data-home]'); await page.click('#b-drive'); await frames(page, 3); await page.keyboard.press('KeyT'); await page.keyboard.down('KeyW'); await frames(page, 14); await page.keyboard.up('KeyW'); await frames(page, 6); await page.screenshot({ path: 'shots/u4_tuning.png' });
  await page.click('#tune details:first-of-type summary'); await page.evaluate(() => { document.querySelector('#tune .scroll').scrollTop = 0; }); await frames(page, 2); await page.screenshot({ path: 'shots/u5_tuning_top.png' });
  await page.click('#b-savesettings'); await frames(page, 2); await page.screenshot({ path: 'shots/u6_export.png' });
  console.log('desktop: title font', await page.evaluate(() => getComputedStyle(document.querySelector('.brand h1')).fontFamily.slice(0, 40)));
  await page.context().close(); }
{ const page = await open({ ...devices['iPhone 13'] });
  await frames(page, 2); await page.screenshot({ path: 'shots/m1_menu.png' });
  console.log('phone: touch note shown', await page.evaluate(() => getComputedStyle(document.getElementById('touchnote')).display !== 'none'), '| lap button is the main one', await page.evaluate(() => document.getElementById('b-demo').classList.contains('go')), '| picture', await page.evaluate(() => window.QR.S.gfx));
  await page.tap('#b-demo'); await frames(page, 40); await page.screenshot({ path: 'shots/m2_demo.png' });
  console.log('phone: menu button visible in the demo', await page.evaluate(() => getComputedStyle(document.getElementById('b-menu')).display !== 'none'), '| horizontal fov', await page.evaluate(() => window.QR.cam.fov.toFixed(0)), '| speed', await page.evaluate(() => window.QR.car.speed.toFixed(1)));
  await page.tap('#b-menu'); await frames(page, 2); console.log('phone: menu button opens the menu', await page.evaluate(() => window.QR.mode === 'menu' && !document.getElementById('menu').hidden));
  await page.tap('[data-sheet="settings"]'); await frames(page, 2); await page.screenshot({ path: 'shots/m3_settings.png' });
  await page.context().close(); }
console.log(errs.length ? 'ERRORS\n' + errs.join('\n') : 'no errors');
await browser.close(); server.close();
