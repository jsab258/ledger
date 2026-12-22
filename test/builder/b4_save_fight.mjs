// B4 builder's test (L5 8.11.3 TP-08.3 R23): the fight in the save, and a save from before it was held there (B-256).
//   node test/builder/b4_save_fight.mjs        exit 0 when every case holds
// Cases, each read as the load reads it (convertSave, then letGoOldFight): a save made before the fight was held comes
// through with the fight marked as not held and nothing else changed; one made in the middle of a fight lets go the
// people it held in it, and those put down by it get up; a version 4 save comes through both; a save that holds its
// fight passes through untouched; every pinned save is read (those under test/fixtures, A6's version 4 fixture and a
// real version 5 one made mid-fight, test/cases/B4); a fight packed, sent through the text and unpacked holds the loaded
// people and the street's own things, never the old ones, its numbers as they stood; a person no longer in the cast is
// answered as nobody.
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { SAVE_VERSION, convertSave } from '../../src/save_convert.js';
import { packFight, unpackFight, letGoOldFight } from '../../src/fight_save.js';
// as src/saving.js restore reads one
const readSave = (o) => { const c = convertSave(o); return c && letGoOldFight(c); };

const results = [];
const check = (what, ok, detail) => results.push({ what, ok: !!ok, detail });
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const copy = (o) => JSON.parse(JSON.stringify(o));
const HERE = dirname(fileURLToPath(import.meta.url));

// 1. a save from before, no fight on: only the version and the fight's mark change
const v5 = (people) => ({ v: 5, t: 1052.5, played: 312.25, tom: { x: 1, z: 2, hurt: 0.125 }, story: { phase: 'play', flags: {} }, events: [{ id: 1, kind: 'arrive' }], people, clock: { seed: 1990, tick: 7, draws: { world: 3 } }, traffic: null, x: {}, at: 1 });
{
  const calm = v5({ ron: { x: 6.2, z: 38.5, hold: true, moving: false, down: false, hurt: 0.1 }, terry: { x: 3, z: 4, down: true, downT: 1100, hurt: 1 } });
  const now = readSave(copy(calm));
  check('a save from before the fight was held is read as version ' + SAVE_VERSION + ' with the fight marked as not held', now && now.v === SAVE_VERSION && now.fight === null, now && [now.v, now.fight]);
  const rest = (o) => { const c = copy(o); delete c.v; delete c.fight; return c; };
  check('and nothing else in it changes, a man held by another system or down till his own time among it', now && same(rest(now), rest(calm)), null);
}
// 2. one made in the middle of a fight
{
  const mid = v5({
    dennis: { x: 1, z: 1, fight: { mode: 'windup' }, hold: true, hurt: 0.42, goalKey: 'yard|work' }, // in the blows
    lad0: { x: 2, z: 1, fight: null, hold: true, down: true, hurt: 1 }, // put down in it, his time to get up not yet set
    terry: { x: 3, z: 1, held: true, hold: true }, // in Frank's hold
    kevin: { x: 4, z: 1, down: true, upAt: 812.3, rising: 0 }, // floored from behind, up by the fight's own clock
    walsh: { x: 5, z: 1, down: true, dead: true }, // dead stays dead
  });
  const p = readSave(copy(mid)).people;
  check('a man in the blows goes free, his hurt as it stood', p.dennis.fight === null && p.dennis.hold === false && p.dennis.hurt === 0.42 && p.dennis.goalKey === '', p.dennis);
  check('a man put down in it gets up as the week goes on', p.lad0.down === true && p.lad0.downT === 1052.5, p.lad0);
  check("a man in Frank's hold goes free", p.terry.held === false && p.terry.hold === false, p.terry);
  check('a man floored from behind gets up: his time was on a clock the save did not hold', p.kevin.upAt === 0 && p.kevin.down === true, p.kevin);
  check('the dead stay dead', same(p.walsh, mid.people.walsh), p.walsh);
  check('a save whose people could not be saved is read', readSave(v5(null)).fight === null, null);
}
// 3. version 4; a save that holds its fight; versions with no converter
{
  const four = readSave({ v: 4, t: 990, story: { phase: 'play' } });
  check('a version 4 save comes through', four && four.v === SAVE_VERSION && four.people === null && four.fight === null, four);
  const held = Object.assign(v5({ ron: { x: 1, fight: { mode: 'guard' }, hold: true } }), { v: SAVE_VERSION, fight: { f: { on: true, T: { $who: 'ron' } } } });
  check('a save that holds its fight passes through untouched, its fight and the man in it', same(readSave(copy(held)), held), null);
  check('a version with no converter is refused', readSave({ v: 3 }) === null && readSave({ v: SAVE_VERSION + 1 }) === null, null);
}
// 4. every pinned save
{
  const found = [];
  const walk = (d) => { if (!existsSync(d)) return; for (const f of readdirSync(d)) { const p = join(d, f); if (statSync(p).isDirectory()) walk(p); else if (/\.json$/.test(f)) found.push(p); } };
  walk(join(HERE, '..', 'fixtures'));
  walk(join(HERE, '..', 'oracles', 'A6', 'fixtures'));
  walk(join(HERE, '..', 'cases', 'B4'));
  let saves = 0;
  const bad = [];
  for (const p of found) {
    let o = null;
    try { o = JSON.parse(readFileSync(p, 'utf8')); } catch { continue; }
    const week = o && typeof o.week === 'string' ? JSON.parse(o.week) : o; // a hand-over wraps the week's save
    if (!week || !Number.isInteger(week.v) || !week.story || !week.tom) continue; // not a save
    saves++;
    const c = readSave(week);
    if (!c || c.v !== SAVE_VERSION || c.fight === undefined) bad.push(p);
  }
  check('every pinned save is read as version ' + SAVE_VERSION + ' (' + saves + ' read)', saves > 0 && bad.length === 0, bad);
}
// 4b. a real version 5 save, made in the middle of the ring's one on one by build e9c8be78b093 (seed 1990)
{
  const was = JSON.parse(readFileSync(join(HERE, '..', 'cases', 'B4', 'save-v5-midfight.json'), 'utf8'));
  const inIt = Object.keys(was.people).filter((id) => was.people[id].fight);
  const now = readSave(copy(was));
  check('a real version 5 save made in the middle of a fight held a man in it, and he is let go', was.v === 5 && !('fight' in was) && same(inIt, ['terry']) && now.v === SAVE_VERSION && now.fight === null && now.people.terry.fight === null && now.people.terry.hold === false, [was.v, inIt, now.people.terry.fight, now.people.terry.hold]);
}
// 5. the fight itself, through the text
{
  const person = (id) => ({ id, def: { id, name: id, nerve: 0.5 }, mind: { mem: [], by: {} }, x: 0, z: 0 });
  const old = { terry: person('terry'), lad1: person('lad1'), rita: person('rita') };
  const bin = { t: 'dustbin', x: 27.8, z: 30.2, r: 0.35, hand: 'dustbin lid', broken: true };
  const streetOf = [bin, { t: 'dustbin', x: 27.8, z: -6, r: 0.35, hand: 'dustbin lid' }];
  const markOf = (v) => (streetOf.includes(v) ? [v.t, v.x, v.z] : undefined);
  const state = {
    f: { on: true, T: old.terry, rung: 5, foes: [{ P: old.terry, st: 'windup', t: 0.46, cd: 1.2, heavy: true, att: true }, { P: old.lad1, st: 'guard', t: 0.2, heldBy: 'ron' }], st: 'windup', t: 0.203333333333, stam: 0.89, struck: true, lastFoeStart: -Infinity, demand: { type: 'debt' }, watch: [old.rita], hold: null, wProp: bin, gone: undefined, tele: [{ t: 2.283333333333333, ev: 'hit_start', actor: 'player' }] },
    due: [{ id: 'pain_cry', at: 2.41 }], held: { P: old.terry, cand: null, since: 3.5 }, stance: 'guard',
  };
  const text = JSON.stringify(packFight(state, markOf));
  const now = { terry: person('terry'), lad1: person('lad1'), rita: person('rita') };
  const got = unpackFight(JSON.parse(text), (id) => now[id], ([t, x, z]) => streetOf.find((p) => p.t === t && p.x === x && p.z === z));
  check('the text holds no person whole, only who he is', !text.includes('"def"') && !text.includes('"mind"'), text.slice(0, 200));
  check('the man fronted up, both opponents, the onlooker and the man the prompt holds are the loaded people', got.f.T === now.terry && got.f.foes[0].P === now.terry && got.f.foes[1].P === now.lad1 && got.f.watch[0] === now.rita && got.held.P === now.terry, null);
  check("the thing in his hand is the street's own", got.f.wProp === bin, got.f.wProp);
  const plain = (s) => JSON.stringify(s, (k, v) => (v && v.def ? v.id : v === -Infinity ? '-Infinity' : v));
  check('every other part comes back as it stood, the number the text cannot carry too', plain(got) === plain(state) && got.f.lastFoeStart === -Infinity, plain(got));
  const gone = unpackFight(JSON.parse(text), (id) => (id === 'terry' ? undefined : now[id]), () => undefined);
  check('a person no longer in the cast is nobody, never a stand-in', gone.f.T === null && gone.f.foes[0].P === null && gone.f.foes[1].P === now.lad1 && gone.f.wProp === null, null);
}

let failed = 0;
for (const r of results) { if (!r.ok) failed++; console.log((r.ok ? 'PASS ' : 'FAIL ') + r.what + (r.ok || r.detail == null ? '' : ' :: ' + JSON.stringify(r.detail).slice(0, 400))); }
console.log(failed ? `${failed} of ${results.length} failed` : `all ${results.length} cases hold`);
process.exit(failed ? 1 : 0);
