// Builds: A6 (AX-07 "never losing the only save": the builder's own check that a save cut short leaves a good one).
// A week is played until the three rotating autosaves are written. Then the browser's storage is damaged as a cut
// write would damage it, in three ways, each on a fresh page: the newest week's key cut in half; that and the
// newest autosave cut in half; every key but the oldest autosave cut. Each time the title must offer Continue and
// Continue must load the newest save that is still whole. By keys alone through the door's press.
//   node test/builder/a6_cut_write_check.mjs DIST [--seed N]
import { join } from 'node:path';
import { writeFileSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { openGame } from '../oracles/A1/lib.mjs';

const args = process.argv.slice(2);
const dist = args[0];
const seed = Number(args.includes('--seed') ? args[args.indexOf('--seed') + 1] : 1990);
const LOGS = mkdtempSync(join(tmpdir(), 'a6-cut-'));
const store = (g) =>
  g.page.evaluate(() => {
    const r = {};
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (k.startsWith('ledger.save.v')) r[k] = localStorage.getItem(k);
    }
    return r;
  });
function initStore(entries) {
  const p = join(mkdtempSync(join(tmpdir(), 'a6-cut-store-')), 'store.js');
  writeFileSync(p, `try{if(!sessionStorage.getItem('a6.put')){const e=${JSON.stringify(entries)};for(const k in e)localStorage.setItem(k,e[k]);sessionStorage.setItem('a6.put','1');}}catch(e){}`);
  return p;
}
const out = [];
const check = (name, pass, detail) => {
  out.push({ name, pass: !!pass });
  console.log(JSON.stringify({ check: name, pass: !!pass, detail }));
};
// the week: New game, then play past three autosaves, walking a little between them so each save is another place
let g = await openGame(dist, { seed, log: join(LOGS, 'week.jsonl') });
await g.door.press({ device: 'keyboard', control: 'Enter', action: 'tap' });
await g.door.tick({ steps: 1 });
await g.door.press({ device: 'keyboard', control: 'Escape', action: 'tap' });
for (let n = 0; n < 2400; n++) {
  const c = await g.door.control();
  if (c && c.movesFrank) break;
  await g.door.tick({ steps: 1 });
}
for (let i = 0; i < 3; i++) {
  await g.door.press({ device: 'keyboard', control: 'KeyW', action: 'down' });
  await g.door.tick({ steps: 90 });
  await g.door.press({ device: 'keyboard', control: 'KeyW', action: 'up' });
  await g.door.tick({ steps: 4600 });
}
const kept = await store(g);
await g.close();
const ix = JSON.parse(kept['ledger.save.v5.index'] || '{}');
const autos = [1, 2, 3].map((n) => ({ n, text: kept['ledger.save.v5.auto.' + n] })).filter((a) => a.text).map((a) => ({ ...a, o: JSON.parse(a.text) })).sort((a, b) => b.o.t - a.o.t);
check('three autosaves stand, each at another game minute', autos.length === 3 && new Set(autos.map((a) => a.o.t)).size === 3 && ix.newest === autos[0].n, { minutes: autos.map((a) => a.o.t), newest: ix.newest });
const half = (s) => s.slice(0, Math.floor(s.length / 2));
async function continued(name, damaged, want) {
  const p = await openGame(dist, { seed, log: join(LOGS, name + '.jsonl'), extra: [initStore(damaged)] });
  try {
    await p.door.tick({ steps: 30 });
    await p.door.press({ device: 'keyboard', control: 'ArrowDown', action: 'tap' });
    await p.door.tick({ steps: 1 });
    const focus = await p.page.evaluate(() => (document.activeElement && document.activeElement.innerText) || '');
    await p.door.press({ device: 'keyboard', control: 'Enter', action: 'tap' });
    let got = null;
    for (let n = 0; n < 2400; n++) {
      const c = await p.door.control();
      if (c && c.movesFrank) {
        got = n;
        break;
      }
      await p.door.tick({ steps: 1 });
    }
    const at = await p.page.evaluate(() => ({ t: window.LEDGER.G.t, x: window.LEDGER.G.tom.x, z: window.LEDGER.G.tom.z, faults: (window.LEDGER.game.faults || []).length }));
    const d = Math.hypot(at.x - want.tom.x, at.z - want.tom.z);
    check(name, /continue/i.test(focus) && got !== null && d < 0.01 && Math.abs(at.t - want.t) < 1e-6 && at.faults === 0 && p.errors.length === 0, { focus, toControl: got, metresFromThatSave: +d.toFixed(3), minute: at.t, wanted: want.t, errors: p.errors.slice(0, 2) });
  } catch (e) {
    check(name, false, String(e).slice(0, 200));
  } finally {
    await p.close();
  }
}
if (autos.length === 3) {
  // 1. the newest week's own key cut in half: the newest autosave (the same week) stands in
  await continued('the newest key cut: Continue loads the newest autosave', { ...kept, 'ledger.save.v5': half(kept['ledger.save.v5']) }, autos[0].o);
  // 2. that and the newest autosave cut (a write cut while the index already named it): the one before it loads
  await continued('the newest key and the newest autosave cut: the one before loads', { ...kept, 'ledger.save.v5': half(kept['ledger.save.v5']), ['ledger.save.v5.auto.' + autos[0].n]: half(autos[0].text) }, autos[1].o);
  // 3. only the oldest autosave whole, and no index: it loads
  await continued('only the oldest autosave whole, the index lost: it loads', { 'ledger.save.v5': half(kept['ledger.save.v5']), ['ledger.save.v5.auto.' + autos[0].n]: half(autos[0].text), ['ledger.save.v5.auto.' + autos[1].n]: half(autos[1].text), ['ledger.save.v5.auto.' + autos[2].n]: autos[2].text }, autos[2].o);
}
const pass = out.every((o) => o.pass);
console.log(JSON.stringify({ pass, checks: out.length, failed: out.filter((o) => !o.pass).map((o) => o.name) }));
process.exit(pass ? 0 : 1);
