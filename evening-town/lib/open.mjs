// The town without a page: its own modules in one bundle for Node, with the compiled town inside. Nothing of the
// town is changed here. FAKED, all of it page: document, window and localStorage are empty stand-ins, a written
// choice on the screen is answered by the caller, and Frank's hands and the picture are not run.
// (The way of doing it is from the join test of 23 December, T5-DO-THE-HALVES-JOIN.md.)
import { createRequire } from 'node:module';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { fileURLToPath, pathToFileURL } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
export const REPO = path.resolve(process.env.TOWN_REPO || path.join(HERE, '..', '..'));
const OUT = process.env.EVENING_TOWN_OUT || path.join(os.tmpdir(), 'ledger-evening-town');
const modsOf = () => {
  const c = [process.env.LEDGER_NODE_MODULES, '/home/claude/ready-start/node_modules', path.join(REPO, 'node_modules')].filter((d) => d && fs.existsSync(path.join(d, 'esbuild')));
  if (!c.length) throw new Error('NOTHING MEASURED: no node_modules with esbuild (LEDGER_NODE_MODULES)');
  return c[0];
};
export const WASM = process.env.TOWN_WASM || path.join(REPO, 'harness', 'ready-start', 'one-sim.wasm');

function newest(dir) {
  let t = 0;
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    t = Math.max(t, e.isDirectory() ? newest(p) : fs.statSync(p).mtimeMs);
  }
  return t;
}
async function bundle() {
  // the entry names the town by ../../src: for a town elsewhere it is written out with that town's own path
  let entry = path.join(HERE, REPO === path.resolve(HERE, '..', '..') ? 'entry.js' : 'entry-before.js');
  if (REPO !== path.resolve(HERE, '..', '..')) {
    fs.mkdirSync(OUT, { recursive: true });
    const there = path.join(OUT, 'entry-' + createHash('sha256').update(REPO).digest('hex').slice(0, 8) + '.js');
    fs.writeFileSync(there, fs.readFileSync(entry, 'utf8').split("'../../").join("'" + REPO + '/'));
    entry = there;
  }
  const stamp = createHash('sha256').update([REPO, WASM, entry, fs.statSync(new URL(import.meta.url)).mtimeMs, fs.statSync(WASM).mtimeMs, fs.statSync(entry).mtimeMs, newest(path.join(REPO, 'src')), newest(path.join(REPO, 'data')), newest(path.join(REPO, 'harness'))].join('|')).digest('hex').slice(0, 16);
  const file = path.join(OUT, 'town-' + stamp + '.mjs');
  if (fs.existsSync(file)) return file;
  fs.mkdirSync(OUT, { recursive: true });
  for (const f of fs.readdirSync(OUT)) if (/^town-/.test(f) && Date.now() - fs.statSync(path.join(OUT, f)).mtimeMs > 36e5) fs.rmSync(path.join(OUT, f));
  const mods = modsOf();
  const { build } = createRequire(path.join(mods, '..', 'package.json'))(path.join(mods, 'esbuild'));
  const town = {
    name: 'town',
    setup(b) {
      b.onResolve({ filter: /one-sim\.wasm$/ }, () => ({ path: WASM, namespace: 'town' }));
      b.onLoad({ filter: /.*/, namespace: 'town' }, () => ({ contents: fs.readFileSync(WASM), loader: 'binary' }));
    },
  };
  // the town's reader of typed words is private to talk.js: handed out here for the measuring only
  const reader = {
    name: 'reader',
    setup(b) {
      b.onLoad({ filter: /[\\/]src[\\/]talk\.js$/ }, (a) => {
        const text = fs.readFileSync(a.path, 'utf8');
        return { contents: text + (/export function localIntent/.test(text) || !/function localIntent/.test(text) ? '' : '\nexport { localIntent };\n'), loader: 'js' };
      });
    },
  };
  // the constable's own scene speaks to the page itself, not through the town's way out: a check that answers for the
  // screen (globalThis.TOWN_SCREEN = true) is asked instead
  const screen = {
    name: 'screen',
    setup(b) {
      b.onLoad({ filter: /[\\/]src[\\/]police\.js$/ }, (a) => {
        const names = ['sub', 'say', 'choose', 'scene', 'fade', 'tomName', 'bubble'];
        const text = fs.readFileSync(a.path, 'utf8').replace(/import \{([^}]*)\} from '\.\/ui\.js';/, () => `import * as UI_ from './ui.js'; import * as OUT_ from './game/out.js'; const { news, $ } = UI_; ${names.map((n) => `const ${n} = (...a) => (globalThis.TOWN_SCREEN ? OUT_ : UI_).${n}(...a);`).join(' ')}`).replace(/import \{ setInside \} from '\.\/render\/effects\.js';/, () => `import * as FX_ from './render/effects.js'; const setInside = (...a) => (globalThis.TOWN_SCREEN ? undefined : FX_.setInside(...a));`);
        return { contents: text, loader: 'js' };
      });
    },
  };
  const tmp = file + '.' + process.pid + '.tmp';
  await build({ entryPoints: [entry], bundle: true, format: 'esm', platform: 'node', target: 'node22', outfile: tmp, nodePaths: [mods], loader: { '.txt': 'text' }, define: { __LEDGER_BUILD__: '"evening-town"', __LEDGER_NO_TOWN__: 'false' }, plugins: [town, reader, screen], logLevel: 'error' });
  fs.renameSync(tmp, file);
  return file;
}

// ---------- the empty page ----------
const nothing = () => {
  const f = function () {};
  return new Proxy(f, {
    get: (t, k) => (k === Symbol.toPrimitive ? () => '' : k === 'length' ? 0 : k === Symbol.iterator ? function* () {} : k in t && typeof t[k] !== 'function' ? t[k] : (t['_' + String(k)] ??= nothing())),
    set: (t, k, v) => ((t['_' + String(k)] = v), true),
    apply: () => nothing(),
    construct: () => nothing(),
  });
};
const store = new Map();
globalThis.localStorage ??= { getItem: (k) => store.get(k) ?? null, setItem: (k, v) => void store.set(k, String(v)), removeItem: (k) => void store.delete(k) };
globalThis.window ??= globalThis;
globalThis.addEventListener ??= () => {};
globalThis.document ??= { getElementById: () => nothing(), querySelector: () => nothing(), querySelectorAll: () => [], createElement: () => nothing(), body: nothing(), documentElement: nothing(), addEventListener() {}, fonts: { load: async () => [] }, hidden: false, activeElement: null, pointerLockElement: null };
globalThis.location ??= { search: '', href: 'http://localhost/', hostname: 'localhost' };
globalThis.matchMedia ??= () => ({ matches: false, addEventListener() {} });
const say = console.error;
if (!process.env.TOWN_LOUD) console.error = (...a) => (String(a[0]).startsWith('GAME FAULT') ? undefined : say(...a));

export const L = await import(pathToFileURL(await bundle()).href);
export const { G } = L;
export const LOCAL_INTENT = L.TALKING.localIntent;
L.PICTURE.marker = { visible: false, position: { set() {} } }; // our fares rule moves a marker in the picture itself

/** A new week from a seed, in the order of main.js boot() and startNew(). */
export async function newTown({ seed = 1990 } = {}) {
  L.install(globalThis, seed, L.CLOCK_OPTIONS);
  L.R.f = () => L.chance('world').next();
  L.resetState();
  L.initEnv(() => G.tom.ang);
  L.gameLoaded();
  L.initPeople();
  L.initStory();
  L.newWeek();
  L.gameLoaded();
  await L.TOWN.townReady();
  L.setPaused(false, 'evening-town');
  G.story.phase = 'play';
  return L;
}
/** One step of 1/60 second in main.js logic()'s own order, without the parts of the page. */
export function stepTown(dt = L.STEP_SECONDS) {
  G.played += dt;
  L.simStep(dt);
  L.storyStep(dt);
  L.gameStep(dt);
}
/** Game minutes gone by with Frank out of the way, as a sleep or a night at the station. */
const SECONDS_A_MINUTE = L.SECS_PER_HOUR / 60;
export function passTown(minutes, hidden = true) {
  const end = G.t + minutes;
  while (G.t < end - 1e-9) {
    const t = G.t;
    L.advanceTo(Math.min(end, G.t + 5), hidden);
    G.played += (G.t - t) * SECONDS_A_MINUTE; // as if he had waited it out: what stands about for so many seconds goes home
    L.gameStep(0);
  }
}
export function saveTown() {
  G.hooks.timersState = () => ({ story: L.storyTimers() });
  return L.serialize();
}
/** A saved week opened again, in the order of main.js loadWeek(). */
export async function loadTown(text) {
  const o = JSON.parse(text);
  L.install(globalThis, o.seed ?? 1990, L.CLOCK_OPTIONS);
  L.R.f = () => L.chance('world').next();
  L.resetState();
  L.initEnv(() => G.tom.ang);
  const got = L.restore(text);
  if (!got) throw new Error('the save was refused');
  L.initPeople();
  L.unpackPeople(got.people, [...G.named, ...G.crowd]);
  L.gameLoaded();
  await L.TOWN.townReady();
  L.restoreClock(got.clock);
  if (got.timers && got.timers.story) L.restoreStoryTimers(got.timers.story);
  G.story.phase = 'play';
  return L;
}
