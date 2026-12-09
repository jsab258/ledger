// Saving the week. To the viewer's Claude account when the page can (so it follows them between devices), and to this browser as well.
import { G, VERSION, setPaused, TALLY } from './state.js';
import { convertSave, CONVERTS_FROM } from './save_convert.js';
import { packPeople, unsavable } from './people_save.js';
import { hasClock, clockState, seedNow } from './game/time.js';
import { contentVersions } from './game/spine.js';
import { districtStates } from './game/mapwalk.js';
import TUNE from '../data/tune.json' with { type: 'json' };
import FARES from '../data/fares.json' with { type: 'json' };

const KEYS = [
  'v',
  't',
  'played',
  'weather',
  'tom',
  'car',
  'minds',
  'events',
  'sightIdx',
  'transfers',
  'nextE',
  'ledger',
  'log',
  'money',
  'debts',
  'story',
  'stats',
  'measures', // the Ledger screen test's measures (a save from before them has none)
  'x', // the whole game's state (game/core.js); a save from before the one-shot has none and gets a fresh one
];
const LS = 'ledger.save.v' + VERSION,
  LS_OLDER = CONVERTS_FROM.sort((a, b) => b - a).map((v) => 'ledger.save.v' + v), // an older save in this browser is found and brought forward
  CH = 150000;
const S = { db: null, uid: null, ready: false, busy: false, queued: null, last: 0 };
let CONTENT = null; // A6: the data files' versions, the same for the page's life (read once, then kept)
export async function initSave() {
  try {
    if (window.claude && window.claude.use) {
      const [db, user] = await Promise.all([window.claude.use('db'), window.claude.use('user')]);
      if (db && user) {
        const id = await user.id();
        if (id) {
          S.db = db;
          S.uid = id;
        }
      }
    }
  } catch (e) {
    /* no account storage here */
  }
  S.ready = true;
}
export function serialize() {
  if (G.hooks.beforeSave) G.hooks.beforeSave(); // the real town goes into the save as it stands now (game/town.js)
  const o = {};
  for (const k of KEYS) o[k] = G[k];
  o.minds = {};
  for (const id in G.minds) {
    const m = G.minds[id];
    const c = Object.assign({}, m);
    delete c.by;
    c.attn = 0;
    c.look = 0;
    o.minds[id] = c;
  }
  o.story = Object.assign({}, G.story, { fare: null, ellis: null, phase: 'play' });
  if (o.story.arrest && o.story.arrest.st)
    o.story.arrest = Object.assign({}, o.story.arrest, { st: undefined });
  // every person's place and walk, and the clock's place: a reload never rerolls (L5; version 5)
  // A field the text cannot carry is a fault said out loud (FAULTS), never a quiet difference after a load.
  const fault = (text) => G.hooks.fault && G.hooks.fault('save', text);
  try {
    o.people = packPeople([...G.named, ...G.crowd]);
    JSON.stringify(o.people); // a person's field that points back at a person cannot be written: found here
    const lost = unsavable(o.people);
    if (lost.length) fault('a number the save cannot carry: ' + lost.slice(0, 5).join(', '));
  } catch (e) {
    o.people = null; // the rest of the week is still saved; a load places people by their timetables
    fault('the people could not be saved: ' + String((e && e.message) || e).slice(0, 200));
  }
  o.clock = hasClock() ? clockState() : null;
  // A6 (8.11.3's depth audit; A6 Records): the content the save was made with, the districts present and their
  // state, and the run's one seed (R18). A save from before them has none, and every reader treats that as absent.
  o.content = CONTENT || (CONTENT = Object.assign(contentVersions(TUNE.version), {
    // the two data files the spine does not carry as text (they travel as JSON: data.js and tune/fares.js)
    'data/tune.json': TUNE.version,
    'data/fares.json': FARES.version,
  }));
  o.districts = districtStates();
  o.seed = hasClock() ? seedNow() : null;
  o.traffic = G.hooks.trafficState ? G.hooks.trafficState() : null; // the moving cars and their timers (drive.js)
  o.view = G.hooks.viewState ? G.hooks.viewState() : null; // where the camera looks and how his feet carry him (player.js handsState)
  o.timers = G.hooks.timersState ? G.hooks.timersState() : null; // the story's and the shell's own counters (scenes.js, main.js)
  o.tally = TALLY.days; // the gossip table's counts by day (state.js tally)
  o.at = Date.now();
  return JSON.stringify(o);
}
// Answers false when the save cannot be read, else what the load still has to put back once the people
// are made again: { people, clock, traffic, view, timers } (each null in a save converted from version 4;
// view and timers also null in a version 5 save made before they were held).
export function restore(json) {
  const o = convertSave(JSON.parse(json));
  if (!o) return false;
  for (const k of KEYS) if (o[k] !== undefined) G[k] = o[k];
  TALLY.days = Array.isArray(o.tally) ? o.tally : []; // the gossip table's counts; a save from before they were held starts them again
  if (o.x === undefined) G.x = null; // a save from before the whole game: its systems start fresh (gameLoaded)
  if (o.measures === undefined) G.measures = null; // an older save: the measures start from here
  G.ev = {};
  for (const E of G.events) G.ev[E.id] = E;
  G.tom.inCar = false;
  G.tom.armed = false;
  setPaused(false, 'a saved week was loaded');
  G.fast = 1;
  G.watch = [];
  return { people: o.people || null, clock: o.clock || null, traffic: o.traffic || null, view: o.view || null, timers: o.timers || null };
}
function local() {
  try {
    let s = localStorage.getItem(LS);
    for (const k of LS_OLDER) if (!s) s = localStorage.getItem(k);
    return s;
  } catch (e) {
    return null;
  }
}
const doc = (name) => S.db.doc('data/users/' + S.uid + '/' + name);
async function remote() {
  if (!S.db) return null;
  try {
    const m = await doc('ledger_meta').get();
    if (!m.exists) return null;
    const d = m.data();
    let s = '';
    for (let i = 0; i < d.n; i++) {
      const c = await doc('ledger_' + i).get();
      if (!c.exists) return null;
      s += c.data().s;
    }
    return s;
  } catch (e) {
    return null;
  }
}
// The newer of the two saves, by wall clock.
export async function findSave() {
  const a = local(),
    b = await remote();
  const at = (s) => {
    try {
      return JSON.parse(s).at || 0;
    } catch (e) {
      return -1;
    }
  };
  const best = a && b ? (at(b) > at(a) ? b : a) : a || b;
  if (!best) return null;
  try {
    const o = convertSave(JSON.parse(best));
    if (!o || !o.story || o.story.phase === 'title') return null;
    return { json: best, t: o.t, played: o.played, ended: o.story.ended };
  } catch (e) {
    return null;
  }
}
async function pushRemote(json) {
  if (!S.db) return;
  if (S.busy) {
    S.queued = json;
    return;
  }
  S.busy = true;
  try {
    const n = Math.ceil(json.length / CH);
    for (let i = 0; i < n; i++) await doc('ledger_' + i).set({ s: json.slice(i * CH, (i + 1) * CH) });
    await doc('ledger_meta').set({ n, at: Date.now(), t: G.t, played: G.played });
    S.last = Date.now();
  } catch (e) {
    /* keep the local copy */
  }
  S.busy = false;
  if (S.queued) {
    const q = S.queued;
    S.queued = null;
    pushRemote(q);
  }
}
export function saveNow(remoteToo = true) {
  if (G.story.phase !== 'play' && G.story.phase !== 'end') return false;
  const json = serialize();
  let ok = false;
  try {
    localStorage.setItem(LS, json);
    ok = true;
  } catch (e) {
    /* storage unavailable */
  }
  if (remoteToo && S.db) {
    pushRemote(json);
    ok = true;
  }
  return ok;
}
export const saveWhere = () => (S.db ? 'your Claude account and this browser' : 'this browser');
