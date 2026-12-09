// Builds: A6 (AX-07 standard 3, "power cut during save x 100: a good save always loads and equals one of the last
// two good states"): the builder's own check. A week is played and saved 100 times by Save and quit to the title.
// Each save is cut at a point drawn by the run's own seeded source: before the newest week's key is written,
// before the rotating autosave, before the index, or not at all; after the cut nothing more is written, as when a
// process dies between two writes (a browser's storage sets a key whole or not at all). The page is then loaded
// afresh (a new process reading the storage as it was left), the title must offer Continue, and Continue must
// load one of the last two good states: a state is good once a save of it has stood whole in the storage.
// --half is a harsher model than a browser gives: half the cuts leave the key half written.
// By keys through the door's press; the cut is made by an init script that stands in for the power cut.
//   node test/builder/a6_cut_100_check.mjs DIST [--seed N] [--saves N] [--half]
// Prints one JSON line a save and a last line { pass }. Exit 0 when every save holds. Not an oracle.
import { join } from 'node:path';
import { writeFileSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { openGame } from '../oracles/A1/lib.mjs';

const args = process.argv.slice(2);
const dist = args[0];
const argOf = (n, d) => (args.includes(n) ? Number(args[args.indexOf(n) + 1]) : d);
const seed = argOf('--seed', 1990),
  SAVES = argOf('--saves', 100),
  HALF = args.includes('--half');
const LOGS = mkdtempSync(join(tmpdir(), 'a6-cut100-'));
// the stand-in for the power cut: the plan for the next save is in the tab's session storage (it outlives a reload)
const cutter = join(LOGS, 'cutter.js');
writeFileSync(
  cutter,
  `(() => {
  const set = Storage.prototype.setItem, del = Storage.prototype.removeItem;
  let calls = 0, dead = false;
  const plan = () => { try { return JSON.parse(sessionStorage.getItem('a6.cut') || 'null'); } catch (e) { return null; } };
  Storage.prototype.setItem = function (k, v) {
    const p = plan();
    if (!p || this !== localStorage || !String(k).startsWith('ledger.save.')) return set.call(this, k, v);
    if (dead) throw new Error('nothing is written after the cut');
    calls++;
    if (calls === p.at) {
      dead = true;
      if (p.half) set.call(this, k, String(v).slice(0, Math.floor(String(v).length * p.share)));
      throw new Error('the write was cut');
    }
    return set.call(this, k, v);
  };
  Storage.prototype.removeItem = function (k) {
    if (plan() && dead && this === localStorage) throw new Error('nothing is removed after the cut');
    return del.call(this, k);
  };
})();`,
);
// the run's own seeded source (the same seed gives the same cuts)
let state = seed >>> 0 || 1;
const rnd = () => {
  state ^= state << 13;
  state >>>= 0;
  state ^= state >>> 17;
  state ^= state << 5;
  state >>>= 0;
  return state / 4294967296;
};
const g = await openGame(dist, { seed, log: join(LOGS, 'cut.jsonl'), extra: [cutter] });
const press = (k) => g.door.press({ device: 'keyboard', control: k, action: 'tap' });
const tick = (n) => g.door.tick({ steps: n });
const focused = () => g.page.evaluate(() => ((document.activeElement && document.activeElement !== document.body ? document.activeElement.innerText || document.activeElement.textContent : '') || '').replace(/\s+/g, ' ').trim());
const pageText = () => g.page.evaluate(() => (document.body.innerText || '').replace(/\s+/g, ' '));
const gameT = () => g.page.evaluate(() => window.LEDGER.G.t);
// the newest whole save in the browser's storage: the last good state (a save is whole when it reads as a week)
const newestWhole = () =>
  g.page.evaluate(() => {
    let best = null;
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (!/^ledger\.save\.v\d+($|\.auto\.\d+$|\.slot\.\d+$)/.test(k)) continue;
      try {
        const o = JSON.parse(localStorage.getItem(k));
        if (o && typeof o.t === 'number' && o.tom && (!best || (o.at || 0) > best.at)) best = { key: k, t: o.t, at: o.at || 0 };
      } catch (e) {
        /* cut short: not a save */
      }
    }
    return best;
  });
async function toControl(cap = 2400) {
  for (let n = 0; n <= cap; n++) {
    const c = await g.door.control();
    if (c && c.movesFrank) return n;
    await tick(1);
  }
  return null;
}
async function take(re, key = 'ArrowDown') {
  for (let n = 0; n < 40; n++) {
    if (re.test(await focused())) {
      await press('Enter');
      await tick(1);
      return true;
    }
    await press(key);
    await tick(1);
  }
  return false;
}
const WHERE = ['', 'the newest week', 'the autosave', 'the index', 'no cut'];
const rows = [];
let pass = true,
  why = '';
try {
  await press('Enter'); // New game
  await tick(1);
  await press('Escape'); // the opening shot
  if ((await toControl()) === null) throw new Error('no control after New game');
  const goodStates = []; // the game minute of every state that has stood whole in the storage, oldest first
  const noteGood = (t) => {
    if (t !== null && !goodStates.some((x) => Math.abs(x - t) < 0.5)) goodStates.push(t);
  };
  for (let i = 1; i <= SAVES; i++) {
    await tick(150); // a little more than a game minute, so two saves are never the same minute
    await press('Escape');
    await tick(2);
    const thisT = await gameT();
    const good = await newestWhole(); // the last good state before this save
    const lastGood = good ? good.t : null;
    noteGood(lastGood); // the game's own autosaves in play are good states too
    const at = 1 + Math.floor(rnd() * 4), // 1 to 3: the write cut; 4: a whole save
      half = rnd() < 0.5 && HALF,
      share = 0.1 + rnd() * 0.8;
    await g.page.evaluate((p) => sessionStorage.setItem('a6.cut', JSON.stringify(p)), { at, half, share });
    if (!(await take(/quit to the title/i))) throw new Error('save ' + i + ': no Quit to the title on the pause menu');
    await tick(3);
    // the process dies and a new one starts: the page is loaded afresh and reads the storage as it was left
    await g.page.evaluate(() => sessionStorage.removeItem('a6.cut'));
    await g.page.reload();
    await g.page.waitForFunction('window.LEDGER && window.LEDGER.door', null, { timeout: 120000 });
    await g.door.launch({ seed, clock: 'stepped', width: 1280, height: 720 });
    await tick(2);
    const offers = /continue/i.test(await pageText());
    const after = await newestWhole(); // what the cut left: this save is a good state if it stands whole in any key
    if (after && Math.abs(after.t - thisT) < 0.5) noteGood(thisT);
    const lastTwo = goodStates.slice(-2);
    let loaded = null,
      which = 'none';
    if (offers) {
      for (let n = 0; n < 6 && !/continue/i.test(await focused()); n++) await press('ArrowDown');
      await press('Enter');
      // the week comes back over a few steps: its minute is read at the first step of play
      for (let n = 0; n < 600; n++) {
        await tick(1);
        const f = await g.page.evaluate(() => ({ phase: window.LEDGER.G.story.phase, t: window.LEDGER.G.t }));
        if (f.phase === 'play') {
          loaded = f.t;
          break;
        }
      }
      // the loaded minute against the two good states (one step of the clock is 1/120 of a game minute)
      const near = (a) => a !== null && loaded !== null && Math.abs(loaded - a) < 0.5;
      which = near(thisT) ? 'this save' : near(lastGood) ? 'the last good save' : lastTwo.some(near) ? 'the good save before the last' : 'neither';
    }
    // AX-07: the week that loads is one of the last two good states
    const okNow = offers && lastTwo.some((t) => loaded !== null && Math.abs(loaded - t) < 0.5);
    // the first save cut before anything is written leaves no save at all: nothing to load is right then
    const noneYet = lastGood === null && at === 1 && !offers;
    const ok = okNow || noneYet;
    rows.push({ save: i, cut: WHERE[at], half: at < 4 ? half : null, loaded: which, ok });
    console.log(JSON.stringify(rows[rows.length - 1]));
    if (!ok) {
      pass = false;
      why = `save ${i}: cut at ${WHERE[at]}${half ? ' (half written)' : ''}; Continue offered ${offers}; loaded minute ${loaded}, this save ${thisT}, last good ${lastGood}${good ? ' in ' + good.key : ''}; the last two good states ${lastTwo.join(' and ')}`;
      break;
    }
    if (noneYet) {
      // no save yet: begin again from New game
      await press('Enter');
      await tick(1);
      await press('Escape');
      if ((await toControl()) === null) throw new Error('no control after the second New game');
      continue;
    }
    if ((await toControl()) === null) throw new Error('save ' + i + ': no control after Continue');
  }
} catch (e) {
  pass = false;
  why = String((e && e.stack) || e).slice(0, 500);
}
await g.close();
const by = {};
for (const r of rows) {
  const k = r.cut + (r.half ? ', half written' : r.half === false ? ', not written' : '');
  by[k] = by[k] || { saves: 0, loadedThis: 0, loadedLastGood: 0, loadedTheOneBefore: 0 };
  by[k].saves++;
  if (r.loaded === 'this save') by[k].loadedThis++;
  if (r.loaded === 'the last good save') by[k].loadedLastGood++;
  if (r.loaded === 'the good save before the last') by[k].loadedTheOneBefore++;
}
console.log(JSON.stringify({ pass: pass && rows.length === SAVES, saves: rows.length, of: SAVES, seed, halfWritten: HALF, by, why, pageErrors: g.errors.filter((e) => !/the write was cut|after the cut/.test(e)).slice(0, 3) }));
process.exit(pass && rows.length === SAVES ? 0 : 1);
