// C5 builder's probe (5.12.2 Switches, 5.12.7; not an oracle): the motion blur switch on the low and medium presets.
// It reaches play as the oracles do, opens the Settings page by keys, sets Graphics quality (by the arrow keys where
// the page answers them, else by the row's own change event: a builder's look only, a player sets it on the page),
// turns Motion blur on by keys, goes back to play and writes three pictures a preset: a street stand at rest, the
// same turned 25 degrees, and the player's own camera. It prints the pass's state, the count of faults on screen and
// any console error. Pictures go to OUT, a folder outside the repository; nothing is committed.
//   node test/builder/c5_presets_probe.mjs DIST OUT
import { join, resolve } from 'node:path';
import { mkdirSync } from 'node:fs';
import { openInPlay, standAt, PLACES, shot, REPO } from '../oracles/C5/c5lib.mjs';
if (!process.argv[2] || !process.argv[3]) {
  console.log('usage: node test/builder/c5_presets_probe.mjs DIST OUT   (OUT outside the repository)');
  process.exit(2);
}
const dist = resolve(process.argv[2]), out = resolve(process.argv[3]);
if (out === REPO || out.startsWith(REPO + '/')) {
  console.log('OUT must be outside the repository');
  process.exit(2);
}
mkdirSync(out, { recursive: true });
const g = await openInPlay(dist, 1990, 'c5-presets');
const errs = [];
g.page.on('console', (m) => { if (m.type() === 'error' || /shader|WebGL|GLSL/i.test(m.text())) errs.push(m.text().slice(0, 300)); });
g.page.on('pageerror', (e) => errs.push('pageerror ' + String(e).slice(0, 300)));
const press = async (k) => { await g.door.press({ device: 'keyboard', control: k, action: 'down' }); await g.door.press({ device: 'keyboard', control: k, action: 'up' }); };
const focused = () => g.page.evaluate(() => { const e = document.activeElement; return e ? { words: (e.textContent || '').trim().slice(0, 40), set: e.dataset ? e.dataset.set || null : null, value: e.value, checked: e.checked } : null; });
const state = () => g.page.evaluate(() => { const l = window.LEDGER.look({ motion: true }); return { quality: window.LEDGER.G.settings.quality, blur: window.LEDGER.G.settings.motionBlur, motion: l.motion, faults: (window.FAULTS || []).length }; });
async function openSettings() {
  await press('Escape'); await g.door.tick({ steps: 2 });
  let f = await focused(), n = 0;
  while (!(f && /^Settings$/i.test(f.words)) && n++ < 14) { await press('ArrowDown'); await g.door.tick({ steps: 1 }); f = await focused(); }
  await press('Enter'); await g.door.tick({ steps: 1 });
}
async function walkTo(set) { let f = await focused(), n = 0; while (!(f && f.set === set) && n++ < 80) { await press('ArrowDown'); await g.door.tick({ steps: 1 }); f = await focused(); } return f; }
async function backToPlay() { for (let i = 0; i < 5; i++) { const c = await g.door.control(); if (c && c.movesFrank) break; await press('Escape'); await g.door.tick({ steps: 2 }); } await g.door.tick({ steps: 10 }); }
const stand = PLACES.stands.find((s) => !/inside/.test(s.id));
const turned = (deg) => { const [ex, ey, ez] = stand.eye, [lx, ly, lz] = stand.look, a = (deg * Math.PI) / 180, dx = lx - ex, dy = ly - ey; return { ...stand, look: [ex + dx * Math.cos(a) - dy * Math.sin(a), ey + dx * Math.sin(a) + dy * Math.cos(a), lz] }; };
try {
  console.log('start', JSON.stringify(await state()));
  for (const q of ['low', 'medium']) {
    await openSettings();
    let f = await walkTo('quality'), how = 'keys';
    for (let n = 0; n < 4 && f && f.value !== q; n++) { await press(q === 'low' ? 'ArrowLeft' : 'ArrowRight'); await g.door.tick({ steps: 1 }); f = await focused(); }
    if (!f || f.value !== q) {
      how = 'change event';
      await g.page.evaluate((v) => { const e = document.querySelector('#book [data-set="quality"]'); e.value = v; e.dispatchEvent(new Event('change', { bubbles: true })); e.dispatchEvent(new Event('input', { bubbles: true })); }, q);
    }
    f = await walkTo('motionBlur');
    if (f && f.set === 'motionBlur' && !(await state()).blur) { await press('Space'); await g.door.tick({ steps: 1 }); }
    await backToPlay();
    await standAt(g, stand); await g.door.tick({ steps: 60 });
    const a = await shot(g.page, join(out, `preset-${q}-rest.png`));
    await standAt(g, turned(25)); await g.door.tick({ steps: 6 });
    const b = await shot(g.page, join(out, `preset-${q}-turned.png`));
    await g.page.evaluate(() => window.__ledgerReads.view(null)); await g.door.tick({ steps: 30 });
    const c = await shot(g.page, join(out, `preset-${q}-own.png`));
    console.log(q, how, JSON.stringify({ state: await state(), rest: a, turned: b, own: c }));
  }
  console.log('console', JSON.stringify(errs.slice(0, 5)));
} finally { await g.close(); }
