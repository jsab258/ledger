// Load the built page in headless Chrome and run scripted scenes, saving a screenshot of each.
import { chromium } from 'playwright';
import { serve } from './serve.mjs';
import fs from 'fs';
const file = process.argv[2];
const scenes = (await import(fs.realpathSync(file))).default;
const W = Number(process.env.W || 960), H = Number(process.env.H || 540);
const { server, url } = await serve('dist');
const browser = await chromium.launch({ headless: true, args: ['--enable-unsafe-swiftshader', '--autoplay-policy=no-user-gesture-required'] });
const page = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1 });
const errs = [];
page.on('console', (m) => { const t = m.text(); if ((m.type() === 'error' || m.type() === 'warning') && !/GPU stall|ReadPixels/.test(t)) errs.push(m.type() + ': ' + t.slice(0, 600)); });
page.on('pageerror', (e) => errs.push('PAGEERROR: ' + String(e.stack || e).slice(0, 1200)));
const t0 = Date.now();
await page.goto(url + (process.env.HASH || ''));
try { await page.waitForFunction(() => window.QR && window.QR.frames > 2, null, { timeout: 180000 }); } catch (e) { errs.push('timeout waiting for first frames'); }
console.log('loaded in', Date.now() - t0, 'ms');
for (const sc of scenes) {
  try {
    const res = await page.evaluate(sc.run);
    await page.evaluate(() => { window.QR.frames = 0; });
    await page.waitForFunction((n) => window.QR.frames > n, sc.frames || 3, { timeout: 180000 });
    if (sc.after) { const r2 = await page.evaluate(sc.after); if (r2 !== undefined) console.log(sc.name, 'after:', typeof r2 === 'string' ? r2 : JSON.stringify(r2)); }
    await page.screenshot({ path: `shots/${sc.name}.png` });
    console.log(sc.name, res === undefined ? '' : (typeof res === 'string' ? res : JSON.stringify(res)));
  } catch (e) { console.log(sc.name, 'FAILED', String(e).slice(0, 500)); }
}
if (errs.length) console.log('--- console (' + errs.length + ')\n' + [...new Set(errs)].slice(0, 14).join('\n'));
await browser.close(); server.close();
