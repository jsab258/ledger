// Takes pictures of the page: node shot.js <out-dir> <stand:look> [<stand:look> ...] [--n=4] [--scale=0.5]
const { chromium } = require('playwright');
const path = require('path'), fs = require('fs');
(async () => {
  const args = process.argv.slice(2), outDir = args[0], jobs = args.slice(1).filter((a) => !a.startsWith('--'));
  const opt = Object.fromEntries(args.filter((a) => a.startsWith('--')).map((a) => a.slice(2).split('=')));
  fs.mkdirSync(outDir, { recursive: true });
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }).catch(() => chromium.launch());
  for (const job of jobs) {
    const [stand, look, extra] = job.split(':');
    const p = await b.newPage({ viewport: { width: 1600, height: 900 }, deviceScaleFactor: 1 });
    const errs = [];
    p.on('console', (m) => { const t = m.text(); if (m.type() === 'error' || m.type() === 'warning' || t.startsWith('[quay')) { if (!/GL Driver Message|GPU stall/.test(t)) console.log('  ' + m.type() + ': ' + t.slice(0, 700)); } });
    p.on('pageerror', (e) => { errs.push(e.message); console.log('  PAGE ERROR: ' + e.message.slice(0, 600)); });
    const t0 = Date.now();
    await p.goto('file://' + path.resolve(__dirname, '..', 'quay-street.html') + '#stand=' + stand + '&look=' + look + (opt.n ? '&n=' + opt.n : '') + (extra ? '&' + extra : ''));
    const ok = await p.waitForFunction('window.__ready === true || window.__error', null, { timeout: 280000 }).then(() => true).catch(() => false);
    const err = await p.evaluate('window.__error || null');
    const file = path.join(outDir, stand + '-' + look + '.jpg');
    await p.screenshot({ path: file, type: 'jpeg', quality: Number(opt.q || 90) });
    console.log(job, ok && !err ? 'ready' : 'NOT READY', 'in', ((Date.now() - t0) / 1000).toFixed(1) + ' s', err ? err.slice(0, 500) : '', fs.statSync(file).size, 'bytes');
    await p.close();
  }
  await b.close();
})();
