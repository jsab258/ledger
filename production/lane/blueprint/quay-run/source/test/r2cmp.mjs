// Compares the page's telemetry with the files made in Node, file by file and row by row.
import fs from 'fs';
import { chromium } from 'playwright';
import { serve } from './serve.mjs';
const { server, url } = await serve('dist');
const browser = await chromium.launch({ headless: true, args: ['--enable-unsafe-swiftshader'] });
const page = await browser.newPage({ viewport: { width: 640, height: 360 } });
page.on('pageerror', (e) => console.log('PAGEERROR', String(e.stack || e).slice(0, 500)));
await page.goto(url); await page.waitForFunction(() => window.QR && window.QR.frames > 2, null, { timeout: 240000 });
console.log(await page.evaluate(() => navigator.userAgent), '| node', process.version, process.versions.v8);
const ids = (process.argv[2] || 'D1,D2,D3,D4,D5,D6,D7,D8').split(',');
const files = await page.evaluate((ids) => { const Q = window.QR; Q.S.dspeed = 2; Q.startDrives(ids); const S = Q.session; while (S.advance(100000)) { /* run */ } const o = {}; for (const n of S.order) o[n] = S.runs[n].toCSV(); return o; }, ids);
let same = 0;
for (const n in files) {
  const a = files[n], b = fs.readFileSync('round3/telemetry/' + n + '.csv', 'utf8');
  if (a === b) { same++; continue; }
  const la = a.split('\n'), lb = b.split('\n'); let i = 0; while (i < la.length && la[i] === lb[i]) i++;
  const head = la[3].split(','), fa = (la[i] || '').split(','), fb = (lb[i] || '').split(','), cols = head.filter((h, j) => fa[j] !== fb[j]);
  let nd = 0; for (let k = i; k < Math.min(la.length, lb.length); k++) if (la[k] !== lb[k]) nd++;
  console.log(n, 'differs: rows', la.length, 'vs', lb.length, 'first at line', i, 'cols', cols.join(','), '| page', cols.map((c) => fa[head.indexOf(c)]).join(','), '| node', cols.map((c) => fb[head.indexOf(c)]).join(','), '| differing rows', nd);
}
console.log(same + ' of ' + Object.keys(files).length + ' files identical');
await browser.close(); server.close();
