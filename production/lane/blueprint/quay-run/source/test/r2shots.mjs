// Screenshots of the test ground at chosen moments of a drive:  node test/r2shots.mjs D4:20,D6:12,D7:19,D1:8
import { chromium } from 'playwright';
import { serve } from './serve.mjs';
const { server, url } = await serve('dist');
const browser = await chromium.launch({ headless: true, args: ['--enable-unsafe-swiftshader'] });
const page = await browser.newPage({ viewport: { width: Number(process.env.W || 960), height: Number(process.env.H || 540) }, deviceScaleFactor: 1 });
const errs = []; page.on('pageerror', (e) => errs.push(String(e.stack || e).slice(0, 600))); page.on('console', (m) => { if (m.type() === 'error' && !/GPU stall|ERR_TUNNEL|fonts\.g/.test(m.text())) errs.push(m.text().slice(0, 300)); });
await page.goto(url); await page.waitForFunction(() => window.QR && window.QR.frames > 2, null, { timeout: 240000 });
for (const spec of (process.argv[2] || 'D4:20').split(',')) {
  const [id, t] = spec.split(':');
  // run the drive headless up to time t of its first run (or named run id~run), then let the page draw it
  await page.evaluate(([id, t]) => { const Q = window.QR; Q.S.dspeed = 0; Q.startDrives([id.split('~')[0]]); const S = Q.session, want = id.split('~')[1]; let guard = 0; while (!S.done && guard++ < 400000 && !((!want || S.runName === want) && S.s.t >= t)) S.advance(1); }, [id, Number(t)]);
  await page.evaluate(() => { window.QR.frames = 0; }); await page.waitForFunction(() => window.QR.frames > 3, null, { timeout: 120000 });
  await page.screenshot({ path: `shots/r2_${id.replace('~', '_')}_${t}.png` });
  console.log(spec, await page.evaluate(() => { const s = window.QR.session ? window.QR.session.s : {}; return JSON.stringify({ t: s.t, x: s.x, y: s.y, phase: s.phase, mode: window.QR.mode }); }));
  await page.keyboard.press('Escape'); await page.waitForTimeout(200);
}
console.log(errs.length ? errs.join('\n') : 'no errors');
await browser.close(); server.close();
