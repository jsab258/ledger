// Screenshots of the round two screens on a desktop and on a phone, for looking at.
import { chromium, devices } from 'playwright';
import { serve } from './serve.mjs';
const { server, url } = await serve('dist');
const browser = await chromium.launch({ headless: true, args: ['--enable-unsafe-swiftshader'] });
const errs = [];
async function open(opts) { const ctx = await browser.newContext(opts); const page = await ctx.newPage(); page.on('pageerror', (e) => errs.push(String(e.stack || e).slice(0, 500))); await page.goto(url); await page.waitForFunction(() => window.QR && window.QR.frames > 2, null, { timeout: 240000 }); return page; }
const frames = async (page, n = 3) => { await page.evaluate(() => { window.QR.frames = 0; }); await page.waitForFunction((k) => window.QR.frames > k, n, { timeout: 180000 }); };
const which = process.argv[2] || 'desk,phone';
if (which.includes('desk')) {
  const page = await open({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1 });
  await page.screenshot({ path: 'shots/v_home.png' });
  await page.click('[data-sheet="drives"]'); await page.click('#sheet-drives [data-set="dspeed"] [data-v="2"]'); await page.click('#b-runall');
  await page.waitForFunction(() => !document.getElementById('results').hidden, null, { timeout: 600000 }); await frames(page, 2);
  await page.screenshot({ path: 'shots/v_results_all.png' });
  await page.evaluate(() => { document.getElementById('res-table').scrollTop = 520; }); await page.screenshot({ path: 'shots/v_results_all2.png' });
  await page.click('#res-close'); await page.click('#sheet-drives [data-home]'); await page.click('#b-tune'); await frames(page, 2);
  await page.screenshot({ path: 'shots/v_tune.png' });
  await page.keyboard.press('KeyT');
  // label by the 100 m line, seen from the chase camera
  await page.evaluate(() => { const Q = window.QR; Q.S.dspeed = 0; Q.startDrives(['D1']); const S = Q.session; let g = 0; while (!S.done && g++ < 100000 && S.s.y < 86) S.advance(1); }); await frames(page, 3);
  await page.screenshot({ path: 'shots/v_label100.png' });
  await page.keyboard.press('Escape');
  // the town with the new camera: demo lap for a few seconds
  await page.click('#sheet-drives [data-home]'); await page.click('#b-demo'); await page.evaluate(() => window.QR.run(900)); await frames(page, 3);
  await page.screenshot({ path: 'shots/v_town.png' });
  await page.close();
}
if (which.includes('phone')) {
  const page = await open({ ...devices['iPhone 13'] });
  await page.screenshot({ path: 'shots/p_home.png' });
  await page.tap('[data-sheet="drives"]'); await frames(page, 1); await page.screenshot({ path: 'shots/p_drives.png' });
  await page.tap('#b-D7'); await page.evaluate(() => { const S = window.QR.session; let g = 0; while (!S.done && g++ < 100000 && S.s.phase !== 'turn') S.advance(1); S.advance(40); }); await frames(page, 3);
  await page.screenshot({ path: 'shots/p_run.png' });
  await page.evaluate(() => { window.QR.S.dspeed = 2; }); await page.waitForFunction(() => !document.getElementById('results').hidden, null, { timeout: 300000 }); await frames(page, 2);
  await page.screenshot({ path: 'shots/p_results.png' });
  await page.tap('#res-close'); await page.tap('#sheet-drives [data-home]'); await page.tap('#b-tune'); await frames(page, 2); await page.screenshot({ path: 'shots/p_tune.png' });
  await page.close();
}
console.log(errs.length ? errs.join('\n') : 'no errors');
await browser.close(); server.close();
