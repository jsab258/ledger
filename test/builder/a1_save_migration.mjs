// A1 builder's test (L5 TP-08.3): the save's version 5, its converter from version 4, and the people save.
//   node test/builder/a1_save_migration.mjs        exit 0 when every case holds
// Cases: a version 4 save is brought forward to version 5 with nothing else changed; a version 5 save
// passes through untouched; a save of an unknown version is refused; every pinned save converts (none is
// pinned yet at A1: the case says how many it read); a person saved mid-walk comes back with every live
// field as it stood and without any field he did not have; a passer-by keeps who he is and what he
// remembers; a number the save's text cannot carry is named; a save made under another seed gets its tick
// back and fresh streams, and one made under this seed draws what it would have drawn.
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { install } from '../../harness/clock.mjs';
import { SAVE_VERSION, CONVERTS_FROM, convertSave } from '../../src/save_convert.js';
import { packPeople, unpackPeople, unsavable } from '../../src/people_save.js';
import { CLOCK_OPTIONS, chance, clock, clockState, restoreClock } from '../../src/game/time.js';

const results = [];
const check = (what, ok, detail) => results.push({ what, ok: !!ok, detail });
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);

// 1. version 4 to 5. The version 4 shape is the start's (src/saving.js KEYS before A1), written out here.
const v4 = () => ({
  v: 4, t: 1052.5, played: 312.25, weather: { kind: 'drizzle', rain: 0.4, mist: 0.1, wet: 0.6, next: 1300 },
  tom: { x: -5.4, z: 21, y: 0.12, ang: 0, space: 'street', v: 0, carry: 'suitcase', hurt: 0, items: {} },
  car: { x: 4.1, z: 37.4, ang: 0, v: 0, lights: false, keys: false, dmg: 0 },
  minds: { sheila: { fam: 0, regard: 0, fear: 0, mem: [{ e: 1, src: 'self', who: 'tom', sure: 1 }], attn: 0, look: 0 } },
  events: [{ id: 1, kind: 'arrive' }], sightIdx: {}, transfers: [], nextE: 2,
  ledger: { acts: [], notes: [], calls: {}, met: {} }, log: [], money: { clean: 2700, dirty: 0 },
  debts: { dennis: { owed: 1000, st: 'open' } }, story: { phase: 'play', flags: {}, ended: false }, stats: { talks: 0 },
  measures: null, x: { econ: { holders: {}, flows: [], old: 0 } }, at: 1796000000000,
});
{
  const before = v4();
  const after = convertSave(JSON.parse(JSON.stringify(before)));
  // C6 (version 6): the weather's record also gains its puddles and bright spell on the way (test/builder/c6_weather.mjs reads those)
  const rest = (o) => { const c = Object.assign({}, o); for (const k of ['v', 'people', 'clock', 'traffic']) delete c[k]; if (c.weather) { c.weather = Object.assign({}, c.weather); delete c.weather.puddles; delete c.weather.brightSpell; } return c; };
  check('a version 4 save becomes version ' + SAVE_VERSION + ' with people, clock and traffic marked as not held', after && after.v === SAVE_VERSION && after.people === null && after.clock === null && after.traffic === null, after && [after.v, after.people, after.clock, after.traffic]);
  check('the conversion changes nothing else in the save', after && same(rest(after), rest(before)), null);
  check('there is a converter for version 4', CONVERTS_FROM.includes(4), CONVERTS_FROM);
}
// 2. the current version passes through
{
  const now = Object.assign(v4(), { v: SAVE_VERSION, people: { ron: { x: 1, z: 2 } }, clock: { seed: 1990, tick: 5, draws: { world: 3 } }, traffic: { spawn: 1, bus: 2, list: [] } });
  const text = JSON.stringify(now);
  check('a version ' + SAVE_VERSION + ' save passes through untouched', same(convertSave(JSON.parse(text)), JSON.parse(text)), null);
}
// 3. unknown versions are refused
check('a save of a version with no converter is refused, never guessed at', convertSave({ v: 3 }) === null && convertSave({ v: SAVE_VERSION + 1 }) === null && convertSave({}) === null && convertSave(null) === null, null);
// 4. every pinned save converts. Saves are pinned by the verifier at a story's green; A1 proves no story.
{
  const fixtures = join(dirname(fileURLToPath(import.meta.url)), '..', 'fixtures');
  const found = [];
  const walk = (d) => { if (!existsSync(d)) return; for (const f of readdirSync(d)) { const p = join(d, f); if (statSync(p).isDirectory()) walk(p); else if (/\.json$/.test(f)) found.push(p); } };
  walk(fixtures);
  let saves = 0, bad = [];
  for (const p of found) {
    let o = null;
    try { o = JSON.parse(readFileSync(p, 'utf8')); } catch { continue; }
    const week = o && typeof o.week === 'string' ? JSON.parse(o.week) : o; // a hand-over wraps the week's save
    if (!week || !Number.isInteger(week.v) || !week.story || !week.tom) continue; // not a save
    saves++;
    const c = convertSave(week);
    if (!c || c.v !== SAVE_VERSION) bad.push(p);
  }
  check('every pinned save converts to version ' + SAVE_VERSION + ' (' + saves + ' pinned so far)', bad.length === 0, bad);
}
// 5. the people save: a named person mid-walk, and a passer-by
{
  const mind = { fam: 0.2, regard: 0.1, fear: 0, mem: [{ e: 7, sure: 0.6 }], by: {}, attn: 0.35, look: 0.8 };
  mind.by[7] = mind.mem[0];
  const ron = { id: 'ron', def: { id: 'ron', name: 'Ron', sched: [[0, 'home']] }, x: 6.2, z: 38.5, ang: 1.1, space: 'street', awake: true, gone: false, moving: true, state: 'idle', mind,
    route: { legs: [{ x: 7, z: 40 }, { warp: [1, 2], space: 'tangs' }, { x: 1.5, z: 2.5 }], g: { kind: 'room', room: 'tangs', x: 1.5, z: 2.5, ang: 0, door: [7, 40] }, act: 'eat' },
    goalKey: 'tangs:a|eat', anim: { drawn: true }, v: 1.3, dead: false, lane: -0.4, atWindow: false, winLit: false, place: 'Quay Street',
    trip: { personId: 'ron', goal: { kind: 'room' }, setOffGameMinute: 1100, fromX: 0, fromZ: 0, fromSpace: 'home', streetMetres: 31.5 }, override: { where: 'tangs:a', act: 'eat', until: 1200 }, pauseT: 0.4,
    win: { x: 1, z: 2, ang: 0, y: 4 } };
  const walkerMind = { fam: 0, regard: 0, fear: 0.3, mem: [{ e: 9, sure: 0.4 }], by: {}, attn: 0, look: 0 };
  walkerMind.by[9] = walkerMind.mem[0];
  const c3 = { id: 'c3', def: { id: 'c3', name: 'a passer-by', sex: 'f', nerve: 0.41, look: { h: 1.6, hair: ['bob', '#3a2a1a'] }, old: true }, x: -6.5, z: -52.6, ang: 3.14, space: 'street', awake: true, gone: false, moving: true, state: 'idle', mind: walkerMind,
    route: { legs: [{ x: -6.5, z: -54.2 }], g: { kind: 'street', x: -6.5, z: -88, ang: 2 }, act: 'idle' }, goalKey: '', anim: {}, v: 1.2, anon: true, walker: true, lane: 0.3, waitT: 0, waitFor: 4.5 };
  const text = JSON.stringify(packPeople([ron, c3])); // the save's text is all that crosses a reload
  // the load makes everyone afresh (other chance for the passer-by, everyone placed by timetable), then unpacks
  const ron2 = { id: 'ron', def: ron.def, x: 0, z: 0, ang: 0, space: 'home', awake: true, gone: false, moving: false, state: 'sleep', mind: { fam: 0.2, regard: 0.1, fear: 0, mem: [{ e: 7, sure: 0.6 }], by: {}, attn: 0, look: 0 }, route: null, goalKey: 'home|sleep', anim: {}, v: 0, dead: false, chat: { t: 3 }, win: { x: 1, z: 2, ang: 0, y: 4 } };
  const c32 = { id: 'c3', def: { id: 'c3', name: 'a passer-by', sex: 'm', nerve: 0.77, look: { h: 1.8 }, old: false }, x: 99, z: 99, ang: 0, space: 'off', awake: true, gone: true, moving: false, state: 'idle', mind: { fam: 0, regard: 0, fear: 0, mem: [], by: {}, attn: 0, look: 0 }, route: null, goalKey: '', anim: {}, v: 0, anon: true, walker: true, waitT: 9 };
  const n = unpackPeople(JSON.parse(text), [ron2, c32]);
  const live = (P) => { const c = Object.assign({}, P); for (const k of ['def', 'mind', 'anim', 'win']) delete c[k]; return c; };
  check('both people are put back', n === 2, n);
  check('a named person mid-walk comes back with every live field as it stood (place, facing, walk, legs, trip, override)', same(live(ron2), live(ron)), [Object.keys(live(ron2)).sort().join(','), Object.keys(live(ron)).sort().join(',')]);
  check('a field he did not have when saved is gone after the load', !('chat' in ron2), Object.keys(ron2));
  check('what the cast and the map give him is kept from the load, not the save', ron2.def === ron.def && ron2.win.y === 4 && same(ron2.anim, {}), null);
  check('a named mind keeps what it was attending to', ron2.mind.attn === 0.35 && ron2.mind.look === 0.8, [ron2.mind.attn, ron2.mind.look]);
  check('a passer-by keeps who he is (drawn by chance at the start) and where he walks', same(c32.def, c3.def) && same(live(c32), live(c3)), c32.def);
  check('a passer-by keeps what he remembers, with its index made again', c32.mind.mem.length === 1 && c32.mind.by[9] === c32.mind.mem[0] && c32.mind.fear === 0.3, c32.mind);
  check('a version 4 save (no people held) leaves everyone where the load placed them', unpackPeople(null, [ron2]) === 0 && ron2.x === 6.2, null);
  check('a number the text cannot carry is named', same(unsavable({ ron: { x: 1, waitT: Infinity, route: { legs: [{ x: NaN }] } } }), ['ron.waitT', 'ron.route.legs.0.x']), unsavable({ ron: { x: 1, waitT: Infinity, route: { legs: [{ x: NaN }] } } }));
}
// 5b. Frank's hands and eyes (the camera's turn, his stride) joined version 5 inside A1: a version 5 save made
// before them is read as it stands, and a save that holds them keeps them through the converter and the text
{
  const before = convertSave(JSON.parse(JSON.stringify({ v: SAVE_VERSION, t: 990, story: { phase: 'play' }, people: null, clock: null, traffic: null })));
  check('a version ' + SAVE_VERSION + ' save without the camera and stride is read as it stands (the load leaves him at rest)', !!before && before.v === SAVE_VERSION && before.view === undefined, before);
  const view = { yaw: 2.3, pitch: 0.3, dist: 5.4, idle: 1.25, yawV: 0, feel: { stride: 0.6, wx: 0.7, wz: -0.7, sp: 1.4, stuck: 0, early: { k: 'E', t: 0.2 } }, waitBroken: false };
  const after = convertSave(JSON.parse(JSON.stringify({ v: SAVE_VERSION, t: 990, story: { phase: 'play' }, view })));
  check('a save that holds the camera and stride keeps them through the text and the converter', !!after && same(after.view, view), after && after.view);
  const old = convertSave({ v: 4, t: 990, story: { phase: 'play' } });
  check('a version 4 save brought forward holds none (the load leaves him at rest)', !!old && old.v === SAVE_VERSION && !old.view, old);
  // the lines up on the page and who last said which line (B-025): held with the other counters, still version 5
  const words = { subs: [{ who: 'Rita', text: 'Morning.', cls: 'over', t: 2.5, secs: 3.5 }], said: [['Morning.', 'rita', 1.25]] };
  const withWords = convertSave(JSON.parse(JSON.stringify({ v: SAVE_VERSION, t: 990, story: { phase: 'play' }, timers: { slow: 0.5, auto: 12, unheld: 0, sceneEnded: null, words } })));
  check('a save that holds the lines on the page keeps them through the text and the converter', !!withWords && same(withWords.timers.words, words), withWords && withWords.timers);
  const noWords = convertSave(JSON.parse(JSON.stringify({ v: SAVE_VERSION, t: 990, story: { phase: 'play' }, timers: { slow: 0.5, auto: 12, unheld: 0, sceneEnded: null } })));
  check('a version ' + SAVE_VERSION + ' save made before the lines were held is read as it stands (the load clears the page of lines)', !!noWords && noWords.v === SAVE_VERSION && noWords.timers.words === undefined, noWords && noWords.timers);
}
// 6. the clock in the save: the seed travels with it
{
  install(globalThis, 1990, CLOCK_OPTIONS);
  const s = chance('world'); for (let i = 0; i < 41; i++) s.next();
  for (let i = 0; i < 500; i++) clock().step();
  const saved = JSON.parse(JSON.stringify(clockState()));
  const next = [s.next(), s.next()];
  install(globalThis, 1990, CLOCK_OPTIONS);
  const sameSeed = restoreClock(saved);
  const again = [chance('world').next(), chance('world').next()];
  check('the save names its seed, tick and draws', saved.seed === 1990 && saved.tick === 500 && saved.draws.world === 41, saved);
  check('under the same seed the stream draws what it would have drawn', sameSeed === true && same(next, again) && clock().tick === 500, [next, again]);
  install(globalThis, 7, CLOCK_OPTIONS);
  const first = createFirst(7);
  const otherSeed = restoreClock(saved);
  check('under another seed the tick comes back and every stream starts at its start', otherSeed === false && clock().tick === 500 && chance('world').next() === first, null);
  function createFirst(seed) { install(globalThis, seed, CLOCK_OPTIONS); const v = chance('world').next(); install(globalThis, seed, CLOCK_OPTIONS); return v; }
}

let failed = 0;
for (const r of results) { if (!r.ok) failed++; console.log((r.ok ? 'PASS ' : 'FAIL ') + r.what + (r.ok || r.detail == null ? '' : ' :: ' + JSON.stringify(r.detail).slice(0, 400))); }
console.log(failed ? `${failed} of ${results.length} failed` : `all ${results.length} cases hold`);
process.exit(failed ? 1 : 0);
