// C5b builder's probe (not an oracle): opens the built page as the oracles do and prints what it says for a few
// seconds, for a page that does not start.   node test/builder/c5b_page_errors.mjs DIST
import { createRequire } from 'node:module';
import { resolve, join, extname } from 'node:path';
import { readFileSync } from 'node:fs';
import { createServer } from 'node:http';
const require = createRequire(join(process.env.LEDGER_NODE_MODULES || '/home/claude/ready-start/node_modules', '..', 'package.json'));
const dist = resolve(process.argv[2]);
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.jpg': 'image/jpeg', '.txt': 'text/plain', '.woff2': 'font/woff2' };
const srv = createServer((q, r) => { try { const p = join(dist, decodeURIComponent(q.url.split('?')[0]).replace(/^\/+/, '') || 'index.html'); const b = readFileSync(p); r.writeHead(200, { 'content-type': TYPES[extname(p)] || 'application/octet-stream' }); r.end(b); } catch { r.writeHead(404); r.end(); } });
await new Promise((ok) => srv.listen(0, '127.0.0.1', ok));
const { chromium } = require('playwright');
const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const page = await (await browser.newContext({ viewport: { width: 1280, height: 720 } })).newPage();
page.on('pageerror', (e) => console.log('pageerror', String(e && e.stack || e).slice(0, 900)));
page.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') console.log(m.type(), m.text().slice(0, 900)); });
await page.goto(`http://127.0.0.1:${srv.address().port}/index.html`);
await page.waitForTimeout(+(process.argv[3] || 8000));
console.log('LEDGER', await page.evaluate(() => !!(window.LEDGER && window.LEDGER.door)), 'faults', JSON.stringify(await page.evaluate(() => (window.FAULTS || []).slice(0, 5))));
await browser.close(); srv.close();
