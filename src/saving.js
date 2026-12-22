// Builds: 7.8 AX-07 8.11.3 TP-04 TP-06.5 R18 (the save: the newest week, three rotating autosaves, eight slots of
// the player's own, each written whole to a key of its own and only then named in the index; TP-06.5: a save over
// its size budget, data/tune.json tech.save_chars_max_week7, is a fault said out loud).
// Saving the week. To the viewer's Claude account when the page can (so it follows them between devices), and to this browser as well.
import { G, setPaused, TALLY } from './state.js';
import { convertSave, CONVERTS_FROM } from './save_convert.js';
import { packPeople, unsavable } from './people_save.js';
import { letGoOldFight } from './fight_save.js';
import { hasClock, clockState, seedNow } from './game/time.js';
import { contentVersions } from './game/spine.js';
import { districtStates } from './game/mapwalk.js';
import TUNE from '../data/tune.json' with { type: 'json' };
import FARES from '../data/fares.json' with { type: 'json' };
import UI_TEXT from '../data/ui-text.json' with { type: 'text' };
import { cabSnapshot } from './qr/cab.js';
import { yardSnapshot } from './takecar.js'; // B3: 1.2.10, the Driving yard's parked cars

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
// The browser's store keeps the name it was given at version 5: a save's own version is inside it, so when a version
// goes up the newest week, the autosaves and the player's slots stay where they are and are brought forward when read.
const LS = 'ledger.save.v5',
  LS_OLDER = CONVERTS_FROM.sort((a, b) => b - a).map((v) => 'ledger.save.v' + v).filter((k) => k !== LS), // the store of a version before it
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
  // B2: the cab is carried whole (the study Vehicle's own state beside G.car), so a restore mid-drive is the drive
  if (o.car && typeof o.car === 'object') o.car = Object.assign({}, o.car, { qr: cabSnapshot() });
  // B3 (1.2.10): in the Driving yard, the yard's parked cars and the one he sits in beside it (the study's state above
  // is that car's while he drives it); a lab is outside every save's story, so this rides with the cab as qr does
  const yard = yardSnapshot();
  if (yard && o.car && typeof o.car === 'object') o.car.yard = yard;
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
  o.fight = G.hooks.fightState ? G.hooks.fightState() : null; // B4: the fight, on or not (fight.js fightState); an optional field, B-256
  o.tally = TALLY.days; // the gossip table's counts by day (state.js tally)
  o.at = Date.now();
  return JSON.stringify(o);
}
// Answers false when the save cannot be read, else what the load still has to put back once the people
// are made again: { people, clock, traffic, view, timers, fight } (each null in a save converted from version 4;
// view, timers and fight also null in a version 5 save made before they were held).
// B4f (Finish 7; canon, 24 Nov: Tom is Frank Nowak, Tommy is Frankie): a week saved while the game still called him Tom
// holds that name in the Ledger's lines and what people call him; nobody else in the town has it, so it is read as Frank
const hisName = (json) => (/\bTom(my)?\b/.test(json) ? json.replace(/\bTommy\b/g, 'Frankie').replace(/\bTom\b/g, 'Frank') : json);
export function restore(json) {
  const o = convertSave(JSON.parse(hisName(json)));
  if (!o) return false;
  letGoOldFight(o); // B4: a save from before the fight was held in it lets go the people it left in one
  for (const k of KEYS) if (o[k] !== undefined) G[k] = o[k];
  TALLY.days = Array.isArray(o.tally) ? o.tally : []; // the gossip table's counts; a save from before they were held starts them again
  if (o.x === undefined) G.x = null; // a save from before the whole game: its systems start fresh (gameLoaded)
  if (o.measures === undefined) G.measures = null; // an older save: the measures start from here
  G.ev = {};
  for (const E of G.events) G.ev[E.id] = E;
  G.tom.inCar = false;
  setPaused(false, 'a saved week was loaded');
  G.fast = 1;
  G.watch = [];
  return { people: o.people || null, clock: o.clock || null, traffic: o.traffic || null, view: o.view || null, timers: o.timers || null, fight: o.fight || null };
}
// The newest week this browser holds that can be read. ledger.save.v5 (the store's name) is written at every save, so it is the
// newest; when it is missing or cannot be read (AX-07: never losing the only save) the newest readable autosave
// or slot stands in, and after those a save of an older version, which is brought forward.
function local() {
  const readable = (s) => {
    try {
      return !!(s && convertSave(JSON.parse(s)));
    } catch (e) {
      return false;
    }
  };
  try {
    const first = localStorage.getItem(LS);
    if (readable(first)) return first;
    let best = null,
      bestAt = -1;
    const keys = [];
    for (let n = 1; n <= AUTO_COUNT; n++) keys.push(LS + '.auto.' + n);
    for (let n = 1; n <= SLOT_COUNT; n++) keys.push(LS + '.slot.' + n);
    for (const k of keys) {
      const s = localStorage.getItem(k);
      if (!readable(s)) continue;
      const at = JSON.parse(s).at || 0;
      if (at > bestAt) {
        best = s;
        bestAt = at;
      }
    }
    if (best) return best;
    let s = first; // unreadable or absent: an older version's save, if there is one
    for (const k of LS_OLDER) if (!readable(s)) s = localStorage.getItem(k);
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
// TP-06.5, 8.11.3: the save's size budget (under 200,000 characters at week 7), read from the data row
const SAVE_CHARS_MAX = TUNE.numbers.find((n) => n.key === 'tech.save_chars_max_week7').value;
export function saveNow(remoteToo = true) {
  if (G.story.phase !== 'play' && G.story.phase !== 'end') return false;
  const json = serialize();
  if (json.length > SAVE_CHARS_MAX && G.hooks.fault) G.hooks.fault('save', `the save is ${json.length} characters, over its budget of ${SAVE_CHARS_MAX}`);
  let ok = false;
  try {
    localStorage.setItem(LS, json);
    ok = true;
  } catch (e) {
    /* storage unavailable */
  }
  rotate(json); // AX-07: the same week into the oldest of the three rotating autosaves
  if (remoteToo && S.db) {
    pushRemote(json);
    ok = true;
  }
  if (ok) SAVES.count++;
  if (ok && SAVES.heard) SAVES.heard(SAVES.count);
  return ok;
}

// ---------- AX-07, 6.4: three rotating autosaves and eight slots of the player's own ----------
// data/ui-text.json save_slots gives the counts and what a slot's line shows. Every save has a key of its own
// in the browser's storage: ledger.save.v5.auto.N and ledger.save.v5.slot.N, beside ledger.save.v5, which always
// holds the newest week (what Continue loads, and what earlier builds kept). The index (ledger.save.v5.index)
// names each key's save: when it was made, the game minute, the place, his rung in words and a small picture.
// The write rule ("written to a new file, swapped in once complete"): an autosave goes whole into the key of
// the OLDEST of the three, is read back, and only then does the index name it the newest, so a write cut short
// leaves the two newer autosaves and the index as they stood. A slot's save goes whole into a spare key first,
// is read back, and only then replaces the slot. The browser's storage sets a key whole or not at all.
const SLOT_WORDS = JSON.parse(UI_TEXT).save_slots;
export const SLOT_COUNT = SLOT_WORDS.manual_slots,
  AUTO_COUNT = SLOT_WORDS.autosave_slots;
const IDX = LS + '.index',
  SPARE = LS + '.new';
const autoKey = (n) => LS + '.auto.' + n,
  slotKey = (n) => LS + '.slot.' + n;
// heard: called after every good save with how many there have been on this page; facts: the shell's own reads
// for a slot's line (the place's name, his rung in words, the picture kept from the last drawn frame).
export const SAVES = { count: 0, heard: null, facts: null, lastFault: '' };
function readIndex() {
  try {
    const o = JSON.parse(localStorage.getItem(IDX));
    if (o && typeof o === 'object') return { auto: o.auto || {}, slot: o.slot || {}, next: Number.isInteger(o.next) ? o.next : 1, newest: o.newest || 0 };
  } catch (e) {
    /* no index yet, or one that cannot be read: the saves themselves are still found by their keys */
  }
  return { auto: {}, slot: {}, next: 1, newest: 0 };
}
function metaOf(json) {
  const f = SAVES.facts ? SAVES.facts() : {};
  return { at: Date.now(), t: G.t, place: f.place || '', rung: f.rung || '', pic: null, chars: json.length };
}
function rotate(json) {
  try {
    const ix = readIndex();
    const n = ix.next >= 1 && ix.next <= AUTO_COUNT ? ix.next : 1;
    localStorage.setItem(autoKey(n), json);
    if (localStorage.getItem(autoKey(n)) !== json) throw new Error('the autosave did not read back whole');
    ix.auto[n] = metaOf(json);
    ix.newest = n;
    ix.next = (n % AUTO_COUNT) + 1; // 1, 2, 3 then 1 again
    localStorage.setItem(IDX, JSON.stringify(ix));
    return true;
  } catch (e) {
    SAVES.lastFault = String((e && e.message) || e).slice(0, 200); // the newest week is still in its own key
    return false;
  }
}
// The player's own save into slot n (1 to SLOT_COUNT). True when it is in the slot, whole.
export function saveToSlot(n, pic = null) {
  if (!(n >= 1 && n <= SLOT_COUNT) || (G.story.phase !== 'play' && G.story.phase !== 'end')) return false;
  const json = serialize();
  try {
    localStorage.setItem(SPARE, json);
    if (localStorage.getItem(SPARE) !== json) throw new Error('the save did not read back whole');
    localStorage.setItem(slotKey(n), json);
    localStorage.removeItem(SPARE);
    const ix = readIndex();
    ix.slot[n] = Object.assign(metaOf(json), { pic: pic || null });
    localStorage.setItem(IDX, JSON.stringify(ix));
    localStorage.setItem(LS, json); // the newest week is this one now
    SAVES.count++;
    return true;
  } catch (e) {
    SAVES.lastFault = String((e && e.message) || e).slice(0, 200);
    return false;
  }
}
export function deleteSlot(n) {
  try {
    const ix = readIndex();
    delete ix.slot[n];
    localStorage.setItem(IDX, JSON.stringify(ix)); // the index first: a slot it does not name is empty
    localStorage.removeItem(slotKey(n));
    return true;
  } catch (e) {
    return false;
  }
}
// What the save and load screen lists: { autos: [{ n, newest, meta }], slots: [{ n, meta }] }; meta is null for
// an empty one, and has bad: true when the text in the key cannot be read as a save.
export function listSaves() {
  const ix = readIndex();
  const read = (key, meta) => {
    let text = null;
    try {
      text = localStorage.getItem(key);
    } catch (e) {
      /* storage unavailable */
    }
    if (!text) return null;
    let o = null;
    try {
      o = convertSave(JSON.parse(text));
    } catch (e) {
      o = null;
    }
    if (!o) return Object.assign({}, meta || {}, { bad: true });
    return Object.assign({ at: o.at || 0, t: o.t, place: '', rung: '', pic: null }, meta || {}, { t: o.t, ended: !!(o.story && o.story.ended) });
  };
  const autos = [],
    slots = [];
  for (let n = 1; n <= AUTO_COUNT; n++) autos.push({ n, newest: ix.newest === n, meta: read(autoKey(n), ix.auto[n]) });
  for (let n = 1; n <= SLOT_COUNT; n++) slots.push({ n, meta: read(slotKey(n), ix.slot[n]) });
  return { autos, slots };
}
// The text of one save, for the load: kind 'auto' or 'slot'. Null when there is none or it cannot be read.
export function savedText(kind, n) {
  try {
    const text = localStorage.getItem(kind === 'auto' ? autoKey(n) : slotKey(n));
    if (!text || !convertSave(JSON.parse(text))) return null;
    return text;
  } catch (e) {
    return null;
  }
}
export const saveWhere = () => (S.db ? 'your Claude account and this browser' : 'this browser');
