// Builds: A6 (a builder's probe for "S01's core saved mid-way, quit and Continued gives the same next ten minutes").
// Where the oracle (test/oracles/A6, O2) says only that the two world records differ, this names the saved fields
// that differ and when: the whole save text is read at the walk's end, in storage after Quit to the title, at
// control after Continue, and after a stretch of play, and the texts are compared field by field.
//   node test/builder/a6_continue_probe.mjs DIST [--seed N] [--route R|P|none] [--steps 600] [--runs U,V,C]
// Runs: U the walk then the stretch; V the walk, a save text read (no other change), the stretch; C the walk, Esc,
// Quit to the title, the page closed, a fresh page with the storage, Continue, the stretch.
// Exit 0 when every comparison is equal, 1 when any differs. A probe, never a driver: it reads the page's own save.
import { join } from 'node:path';
import { writeFileSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { openGame, REPO } from '../oracles/A1/lib.mjs';

const args = process.argv.slice(2);
const argOf = (n, d) => (args.includes(n) ? args[args.indexOf(n) + 1] : d);
const dist = args[0];
const seed = Number(argOf('--seed', '20261207'));
const routeArg = argOf('--route', 'R');
const STRETCH = Number(argOf('--steps', '600'));
const RUNS = argOf('--runs', 'U,V,C').split(',');
const LOGS = mkdtempSync(join(tmpdir(), 'a6-probe-'));
const WALK = join(REPO, 'test', 'drivers', 'S01', 'walk.mjs');
const STORE = 'ledger.save.v';

const press = (g, k) => g.door.press({ device: 'keyboard', control: k, action: 'tap' });
const text = (g) => g.page.evaluate(() => (document.body.innerText || '').replace(/\s+/g, ' '));
const focused = (g) =>
  g.page.evaluate(() => {
    const el = document.activeElement;
    return el && el !== document.body ? (el.innerText || el.textContent || '').replace(/\s+/g, ' ').trim() : '';
  });
const stored = (g) =>
  g.page.evaluate((pre) => {
    const r = {};
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (k.startsWith(pre)) r[k] = localStorage.getItem(k);
    }
    return r;
  }, STORE);
const saveText = (g) => g.page.evaluate(() => window.LEDGER.saveText());
const facts = (g) => g.page.evaluate(() => ({ t: window.LEDGER.G.t, played: window.LEDGER.G.played, phase: window.LEDGER.G.story.phase, paused: window.LEDGER.G.paused, modal: window.LEDGER.ui ? window.LEDGER.ui.modal : undefined }));
async function choose(g, re) {
  for (const key of ['ArrowDown', 'ArrowUp'])
    for (let n = 0; n < 16; n++) {
      if (re.test(await focused(g))) {
        await press(g, 'Enter');
        await g.door.tick({ steps: 1 });
        return true;
      }
      await press(g, key);
      await g.door.tick({ steps: 1 });
    }
  return false;
}
function initStore(entries) {
  const p = join(mkdtempSync(join(tmpdir(), 'a6-probe-store-')), 'store.js');
  writeFileSync(p, `try{if(!sessionStorage.getItem('a6.put')){const e=${JSON.stringify(entries)};for(const k in e)localStorage.setItem(k,e[k]);sessionStorage.setItem('a6.put','1');}}catch(e){}`);
  return p;
}
async function walked(tag) {
  const g = await openGame(dist, { seed, log: join(LOGS, `${tag}-${seed}.jsonl`) });
  const walk = (await import(WALK)).default;
  const { perturb, pickRoute, pickMark } = await import(join(REPO, 'harness', 'perturb.mjs'));
  const picked = routeArg === 'pick' ? pickRoute(['P', 'R'], seed) : routeArg === 'none' ? null : routeArg;
  const watched = {};
  let ticks = 0;
  for (const c of Object.keys(g.door)) if (typeof g.door[c] === 'function' && c !== 'logFrame') watched[c] = (a) => g.door[c](a);
  const tick0 = watched.tick;
  watched.tick = (a) => {
    ticks += (a && a.steps) || 0;
    return tick0(a);
  };
  const { door: routed, applied } = perturb(watched, { route: picked, mark: picked === 'R' ? pickMark(seed, 1300, 2000) : undefined, replay: 600 });
  await walk(Object.freeze({ ...routed }), { seed });
  return { g, ticks, applied: applied() };
}
// the first paths at which two parsed saves differ ('at' is the wall clock's stamp and is left out)
function diff(a, b, path = '', out = []) {
  if (out.length >= 24) return out;
  if (a === b) return out;
  if (a && b && typeof a === 'object' && typeof b === 'object') {
    const keys = new Set([...Object.keys(a), ...Object.keys(b)]);
    for (const k of keys) {
      if (path === '' && k === 'at') continue;
      diff(a[k], b[k], path ? path + '.' + k : k, out);
    }
    return out;
  }
  out.push(`${path}: ${JSON.stringify(a)?.slice(0, 60)} | ${JSON.stringify(b)?.slice(0, 60)}`);
  return out;
}
const R = {};
if (RUNS.includes('U')) {
  const { g, ticks, applied } = await walked('U');
  R.Uticks = ticks;
  R.Uapplied = applied.complete;
  R.Ufacts = await facts(g);
  await g.door.tick({ steps: STRETCH });
  R.U1 = JSON.parse(await saveText(g));
  R.Uerrors = g.errors.slice(0, 3);
  await g.close();
}
if (RUNS.includes('V')) {
  const { g, ticks } = await walked('V');
  R.Vticks = ticks;
  R.V0 = JSON.parse(await saveText(g));
  await g.door.tick({ steps: STRETCH });
  R.V1 = JSON.parse(await saveText(g));
  await g.close();
}
if (RUNS.includes('C')) {
  let { g, ticks } = await walked('C');
  R.Cticks = ticks;
  R.CfactsWalked = await facts(g);
  await press(g, 'Escape');
  await g.door.tick({ steps: 30 });
  R.CfactsPaused = await facts(g);
  R.Cquit = await choose(g, /quit to the title/i);
  let title = false;
  for (let n = 0; n < 120 && !title; n++) {
    await g.door.tick({ steps: 2 });
    const t = await text(g);
    title = /\bnew game\b/i.test(t) && /\bcontinue\b/i.test(t);
  }
  R.CfactsTitle = await facts(g);
  const kept = await stored(g);
  R.K = JSON.parse(kept[STORE + 5] || 'null');
  await g.close();
  g = await openGame(dist, { seed, log: join(LOGS, `C2-${seed}.jsonl`), extra: [initStore(kept)] });
  await g.door.tick({ steps: 30 });
  R.Ccont = await choose(g, /^\s*continue\b/i);
  R.CtoControl = null;
  for (let n = 0; n <= 2400; n++) {
    const c = await g.door.control();
    if (c && c.movesFrank) {
      R.CtoControl = n;
      break;
    }
    await g.door.tick({ steps: 1 });
  }
  R.C0 = JSON.parse(await saveText(g));
  await g.door.tick({ steps: STRETCH });
  R.C1 = JSON.parse(await saveText(g));
  R.Cerrors = g.errors.slice(0, 3);
  await g.close();
}
if (RUNS.includes('F')) {
  // F: as C, but the load and the stretch run with no turn of the page's own loop between them, so anything the
  // load leaves to finish later (the town opening) has not finished when the world steps: the race, forced.
  let { g } = await walked('F');
  await press(g, 'Escape');
  await g.door.tick({ steps: 30 });
  await choose(g, /quit to the title/i);
  for (let n = 0; n < 3; n++) await g.door.tick({ steps: 2 });
  const kept = await stored(g);
  await g.close();
  g = await openGame(dist, { seed, log: join(LOGS, `F2-${seed}.jsonl`), extra: [initStore(kept)] });
  await g.door.tick({ steps: 30 });
  await press(g, 'ArrowDown');
  await g.door.tick({ steps: 1 });
  R.Ffocus = await focused(g);
  await press(g, 'Enter');
  R.F = await g.page.evaluate(async (stretch) => {
    const L = window.LEDGER;
    let n = 0;
    const out = {};
    for (; n < 400; n++) {
      const c = L.door.control();
      if (c && c.movesFrank) break;
      L.step();
      for (let i = 0; i < 8; i++) await Promise.resolve(); // the load's own continuation runs; no task does
    }
    out.toControl = n;
    out.townOpenAtControl = L.game && L.game.town && L.game.town.open ? L.game.town.open() : null;
    for (let i = 0; i < stretch; i++) L.step();
    out.townOpenAfter = L.game && L.game.town && L.game.town.open ? L.game.town.open() : null;
    return out;
  }, STRETCH);
  await g.door.tick({ steps: 1 });
  R.F1 = JSON.parse(await saveText(g));
  await g.close();
}
const cmp = [];
const pair = (name, a, b) => {
  if (!a || !b) return;
  const d = diff(a, b);
  cmp.push({ name, equal: d.length === 0, first: d.slice(0, 12) });
};
pair('V0 walk end = K the save in storage after Quit to the title', R.V0, R.K);
pair('K the stored save = C0 at control after Continue', R.K, R.C0);
pair('U1 unbroken after the stretch = V1 (a save text read at the walk end changes nothing)', R.U1, R.V1);
pair('U1 unbroken after the stretch = C1 continued after the stretch', R.U1, R.C1);
if (R.U1 && R.F1) {
  // F1 is one step later than U1 (the step that lets the page settle); the people's places are compared by hand
  const far = [];
  for (const id of Object.keys(R.U1.people || {})) {
    const a = R.U1.people[id], b = (R.F1.people || {})[id];
    if (!b) continue;
    const d = Math.hypot(a.x - b.x, a.z - b.z);
    if (d > 0.05) far.push(`${id}: ${d.toFixed(3)} m (${a.x.toFixed(2)}, ${a.z.toFixed(2)}) | (${b.x.toFixed(2)}, ${b.z.toFixed(2)})`);
  }
  cmp.push({ name: 'F forced race: people more than 0.05 m from the unbroken run (one step apart)', equal: far.length === 0, first: far.slice(0, 12), F: R.F, focus: R.Ffocus });
}
const brief = { seed, route: routeArg, stretch: STRETCH, ticks: { U: R.Uticks, V: R.Vticks, C: R.Cticks }, applied: R.Uapplied, facts: { U: R.Ufacts, Cwalked: R.CfactsWalked, Cpaused: R.CfactsPaused, Ctitle: R.CfactsTitle }, quit: R.Cquit, cont: R.Ccont, toControl: R.CtoControl, t: { K: R.K && R.K.t, C0: R.C0 && R.C0.t, U1: R.U1 && R.U1.t, C1: R.C1 && R.C1.t, V0: R.V0 && R.V0.t }, errors: { U: R.Uerrors, C: R.Cerrors }, cmp };
console.log(JSON.stringify(brief, null, 1));
process.exit(cmp.length && cmp.every((c) => c.equal) ? 0 : 1);
