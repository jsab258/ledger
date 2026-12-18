// B2f builder's probe (not an oracle): the cab driven onto the yard's east bank and left there (E), then the
// on-foot picture 120 steps later read as the harness reads one (near-black share, mean luma; B-219).
//   node test/builder/b2f-footbank.mjs DIST [targetX targetY]
import { join } from 'node:path';
import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { openGame, REPO } from '../oracles/A1/lib.mjs';
const dist = process.argv[2], TX = Number(process.argv[3] || 86), TY = Number(process.argv[4] || 66);
const { THRESHOLDS } = await import(pathToFileURL(join(REPO, 'harness', 'keyframes.mjs')).href);
const g = await openGame(dist, { seed: 1990, log: '/dev/null' });
const key = (control, action) => g.door.press({ device: 'keyboard', control, action });
async function pixels(page) {
  const png = await page.screenshot({ type: 'png' });
  return page.evaluate(async ([b64, black]) => {
    const img = await createImageBitmap(await (await fetch('data:image/png;base64,' + b64)).blob());
    const c = new OffscreenCanvas(img.width, img.height), x = c.getContext('2d'); x.drawImage(img, 0, 0);
    const d = x.getImageData(0, 0, img.width, img.height).data; let dark = 0, sum = 0; const n = d.length / 4;
    for (let i = 0; i < d.length; i += 4) { sum += 0.2126 * d[i] + 0.7152 * d[i + 1] + 0.0722 * d[i + 2]; if (Math.max(d[i], d[i + 1], d[i + 2]) <= black) dark++; }
    return { nearBlack: +(dark / n).toFixed(3), lumaMean: +(sum / n).toFixed(1) };
  }, [png.toString('base64'), THRESHOLDS.black_level]);
}
try {
  const mod = await import(pathToFileURL(join(REPO, 'test', 'drivers', 'lab-driving', 'cab.mjs')).href);
  const watched = {}; for (const c of Object.keys(g.door)) if (typeof g.door[c] === 'function' && c !== 'logFrame') watched[c] = (a) => g.door[c](a);
  await mod.start(Object.freeze(watched), { seed: 1990 });
  await g.page.evaluate(readFileSync(join(REPO, 'test', 'oracles', 'B2f', 'pt', 'lib', 'probe.js'), 'utf8'));
  await g.door.tick({ steps: 2 }); await g.page.evaluate(() => window.__pt.install());
  const T = async (n) => { for (let k = 0; k < n; k += 5) { await g.door.tick({ steps: 5 }); await g.page.evaluate(() => { (window.__mine = window.__mine || []).push(...window.__pt.afterTick().filter((x) => x.drawn)); }); } };
  const held = new Set(); const hold = async (k, on) => { if (on && !held.has(k)) { held.add(k); await key(k, 'down'); } if (!on && held.has(k)) { held.delete(k); await key(k, 'up'); } };
  for (let i = 0; i < 120; i++) {
    const c = await g.page.evaluate(() => { const c = window.LEDGER.G.car; return { x: c.x, y: c.z, ang: c.ang, v: c.v }; });
    if (Math.hypot(TX - c.x, TY - c.y) < 2.5) break;
    const b = Math.atan2(TX - c.x, TY - c.y); let e = b - c.ang; e = Math.atan2(Math.sin(e), Math.cos(e));
    await hold('KeyD', e > 0.08); await hold('KeyA', e < -0.08); await hold('KeyW', Math.abs(c.v) < 5);
    await g.door.tick({ steps: 15 });
  }
  for (const k of [...held]) await hold(k, false);
  await hold('Space', true); await T(90);
  await key('KeyE', 'tap'); await T(30); await hold('Space', false);
  await T(150);
  console.log('drawn trips', JSON.stringify(await g.page.evaluate(() => (window.__mine || []).map((x) => x.kind + ' ' + (x.value || 0).toFixed(3)))));
  const s = await g.page.evaluate(() => { const t = window.LEDGER.G.tom; return { inCar: t.inCar, x: +t.x.toFixed(2), y: +t.z.toFixed(2), ty: t.y }; });
  console.log('frank', JSON.stringify(s), 'picture', JSON.stringify(await pixels(g.page)));
  await hold('KeyW', true); await g.door.tick({ steps: 60 }); await hold('KeyW', false); await g.door.tick({ steps: 60 });
  console.log('walked on', JSON.stringify(await pixels(g.page)));
} finally { await g.close(); }
