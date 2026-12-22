// Our game's side of the join, in Node, without a page. Its own modules, bundled unchanged (ledger_entry.js), with the real compiled town (one-sim.wasm).
// FAKED here, all of it page: document, window and localStorage are empty stand-ins, so words for the screen go nowhere; a written choice the
// game puts on the screen (ui) is answered by `answers`; the player's hands (player.js) and the picture are not run: the join says where Frank is.
const nothing = () => { const f = function () {}; return new Proxy(f, { get: (t, k) => k === Symbol.toPrimitive ? () => '' : k === 'length' ? 0 : k === Symbol.iterator ? function* () {} : k in t && typeof t[k] !== 'function' ? t[k] : (t['_' + String(k)] ??= k === 'style' || k === 'dataset' || k === 'classList' ? nothing() : nothing()), set: (t, k, v) => { t['_' + String(k)] = v; return true; }, apply: () => nothing(), construct: () => nothing() }); };
const store = new Map(); globalThis.localStorage = { getItem: k => store.get(k) ?? null, setItem: (k, v) => void store.set(k, String(v)), removeItem: k => void store.delete(k) };
globalThis.window ??= globalThis; globalThis.addEventListener ??= () => {}; globalThis.document ??= { getElementById: () => nothing(), querySelector: () => nothing(), querySelectorAll: () => [], createElement: () => nothing(), body: nothing(), documentElement: nothing(), addEventListener() {}, fonts: { load: async () => [] }, hidden: false, activeElement: null, pointerLockElement: null }; globalThis.location ??= { search: '', href: 'http://localhost/', hostname: 'localhost' }; globalThis.matchMedia ??= () => ({ matches: false, addEventListener() {} });
export const L = await import('./ledger_side.bundle.mjs'); export const { G } = L;
// our fares rule moves a marker in the picture itself (fares.js -> render/sync.js setMarker): an empty marker stands in
L.PICTURE.marker = { visible: false, position: { set() {} } };
/** a new week from a seed, in the order of main.js boot() and startNew() */
export async function openLedger({ seed = 1990, day = null, hour = null } = {}) {
  L.install(globalThis, seed, L.CLOCK_OPTIONS); L.R.f = () => L.chance('world').next();
  L.resetState(); L.initEnv(() => G.tom.ang); L.gameLoaded(); L.initPeople(); L.initStory(); L.newWeek(); L.gameLoaded(); await L.townReady(); L.setPaused(false, 'join'); G.story.phase = 'play';
  return L;
}
/** one step of 1/60 s in main.js logic()'s own order, without the parts of the page */
export function ledgerStep(dt = L.STEP_SECONDS) { G.played += dt; L.simStep(dt); L.storyStep(dt); L.gameStep(dt); }
