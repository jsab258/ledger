// Quick look at the page in a headless browser: loads it, reports errors, runs a snippet, saves a picture.
//   CHROMIUM_WEBGL_RENDERER=lavapipe node test/smoke3.mjs [name] ['js to evaluate'] [frames]
import { chromium } from 'playwright';
import { serve } from './serve.mjs';
const { server, url } = await serve('dist');
const browser = await chromium.launch({ headless: true, args: ['--enable-unsafe-swiftshader', '--autoplay-policy=no-user-gesture-required'] });
const page = await (await browser.newContext({ viewport: { width: 1100, height: 620 }, deviceScaleFactor: 1 })).newPage();
const errs = [];
page.on('console', (m) => { const t = m.text(); if ((m.type() === 'error' || m.type() === 'warning') && !/GPU stall|ReadPixels|ERR_TUNNEL|fonts\.g|net::ERR/.test(t)) errs.push(m.type() + ': ' + t.slice(0, 400)); });
page.on('pageerror', (e) => errs.push('PAGEERROR: ' + String(e.stack || e).slice(0, 900)));
await page.goto(url); await page.waitForFunction(() => window.QR && window.QR.frames > 2, null, { timeout: 240000 });
const name = process.argv[2] || 'smoke', code = process.argv[3], n = Number(process.argv[4] || 6);
if (code) { const r = await page.evaluate(code); if (r !== undefined) console.log(JSON.stringify(r)); }
await page.evaluate(() => { window.QR.frames = 0; }); await page.waitForFunction((k) => window.QR.frames > k, n, { timeout: 180000 });
await page.screenshot({ path: 'shots/' + name + '.png' });
console.log(errs.length ? errs.join('\n') : 'no errors'); await browser.close(); server.close();
