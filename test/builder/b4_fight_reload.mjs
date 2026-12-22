// B4 builder's test on the page (L5: every change of state is saved; the same save and acts give the same world; a
// reload never rerolls): the fight across a save and a load, both ways.
//   node test/builder/b4_fight_reload.mjs DIST SEED        exit 0 when every case holds; about a minute
// Twins: from a save, the same steps and presses are played, the save is loaded, and they are played again: the fight's
// whole state, its record, Frank, the ring's man and the deeds must read the same after every step. In the one on one
// (saved with blows going both ways and the guard's button up), in the choke from behind, and with a man floored who has
// yet to get up; and with a thing knocked out of his hand on the ground, that he stoops for (CS-08). Then a save made with no fight on is loaded in the middle of one: no fight is on, nobody is in it, and
// F fronts up the loaded man. Then a save made in the middle of a fight is continued on a fresh page, as Continue does.
import { openGame } from '../oracles/A1/lib.mjs';
import * as one from '../drivers/lab-fight/one.mjs';
import * as behind from '../drivers/lab-fight/behind.mjs';
import * as armed from '../drivers/lab-fight/armed.mjs';
const [dist, seedS] = process.argv.slice(2);
const seed = Number(seedS);
const results = [];
const check = (what, ok, detail) => { results.push(!!ok); console.log((ok ? 'PASS ' : 'FAIL ') + what + (ok || detail == null ? '' : ' :: ' + JSON.stringify(detail).slice(0, 700))); };
const key = (control, action = 'tap') => ({ device: 'keyboard', control, action });
const mouse = (control, action = 'tap') => ({ device: 'mouse', control, action });
// the fight, Frank, the ring's man and the deeds as they stand, with who in the fight is one of the loaded people
const read = (g) => g.page.evaluate(() => {
  const L = window.LEDGER, G = L.G, F = L.F;
  const people = [...G.named, ...G.crowd];
  const man = people.find((P) => P.ring) || F.T;
  const strangers = [];
  const plain = (v, k) => {
    if (typeof v === 'number') return Number.isFinite(v) ? v : String(v);
    if (v === null || typeof v !== 'object') return v;
    if (v.def && 'mind' in v) { if (!people.includes(v)) strangers.push(k + ':' + v.id); return 'person ' + v.id; }
    if (Array.isArray(v)) return v.map((x) => plain(x, k));
    return Object.fromEntries(Object.keys(v).filter((q) => v[q] !== undefined).sort().map((q) => [q, plain(v[q], q)]));
  };
  const f = Object.fromEntries(Object.keys(F).filter((k) => k !== 'guardHeld' && F[k] !== undefined).sort().map((k) => [k, plain(F[k], k)]));
  const m = man ? Object.fromEntries(Object.keys(man).filter((k) => !['def', 'mind', 'anim', 'win', 'keeper'].includes(k) && man[k] !== undefined).sort().map((k) => [k, plain(man[k], k)])) : null;
  return { state: JSON.stringify({ f, m, fear: man && man.mind.fear, tom: plain(G.tom, 'tom'), deeds: Object.values(G.ev).map((e) => [e.id, e.kind]) }), on: F.on, rung: F.rung, st: F.st, T: F.T && F.T.id, foes: F.foes.length, hold: !!F.hold, down: !!(man && man.down), hurt: man ? man.hurt || 0 : null, manFight: !!(man && man.fight), manHold: !!(man && man.hold), manId: man && man.id, clock: F.clock, record: F.tele ? F.tele.length : null, strangers, faults: (L.game.faults || []).length };
});
async function play(g, script, total) {
  const seen = [];
  for (let n = 0; n < total; n++) {
    for (const p of script.filter((q) => q.at === n)) await g.door.press({ device: p.device, control: p.control, action: p.action });
    await g.door.tick({ steps: 1 });
    if (n % 5 === 4 || n === total - 1) seen.push(await read(g));
  }
  return seen;
}
async function twins(g, what, script, total) {
  const at = await read(g);
  const s = await g.door.save({ name: 'twin' });
  const a = await play(g, script, total);
  const r = await g.door.restore({ name: 'twin' });
  const back = await read(g);
  const b = await play(g, script, total);
  check(`${what}: the load puts the fight back as it stood at the save`, s.ok && r.ok && back.state === at.state, { at: at.state.slice(0, 600), back: back.state.slice(0, 600) });
  check(`${what}: everyone in it is one of the loaded people`, !back.strangers.length && b.every((x) => !x.strangers.length), [back.strangers, b.map((x) => x.strangers).flat().slice(0, 5)]);
  const first = a.findIndex((x, i) => x.state !== b[i].state);
  check(`${what}: the same ${total} steps after it go the same way`, first < 0, first >= 0 && { step: first * 5 + 5, a: a[first].state.slice(0, 500), b: b[first].state.slice(0, 500) });
  return { at, a, b };
}
let midFight = null;
// ---------- the one on one ----------
{
  const g = await openGame(dist, { seed, log: '/tmp/b4_fight_reload-one.jsonl' });
  try {
    await one.start(g.door, { seed });
    await g.door.save({ name: 'calm' }); // no fight on yet
    const calm = await read(g);
    await play(g, [{ ...mouse('MouseLeft'), at: 5 }, { ...mouse('MouseMiddle'), at: 45 }], 60);
    const t = await twins(g, 'in the blows', [{ ...mouse('MouseLeft'), at: 40 }, { ...mouse('MouseRight', 'down'), at: 60 }, { ...mouse('MouseRight', 'up'), at: 130 }, { ...mouse('MouseLeft'), at: 150 }, { ...mouse('MouseMiddle'), at: 190 }], 260);
    check('in the blows: it was a fight, with a blow landed on the way', t.at.on && t.at.foes === 1 && t.a[t.a.length - 1].hurt > t.at.hurt, [t.at.on, t.at.foes, t.at.hurt, t.a[t.a.length - 1].hurt]);
    // the other way: the calm save loaded in the middle of the fight
    const before = await read(g);
    await g.page.evaluate(() => { window.__text = window.LEDGER.saveText(); });
    midFight = await g.page.evaluate(() => window.__text);
    await g.door.restore({ name: 'calm' });
    const after = await read(g);
    check('a save made with no fight on, loaded in the middle of one: none is on and nobody is in it', before.on && !after.on && after.foes === 0 && !after.T && !after.manFight && after.state === calm.state, [before.on, after.on, after.foes, after.T, after.manFight, after.state === calm.state]);
    await play(g, [], 30);
    const quiet = await read(g);
    check('and none comes of it: thirty steps on, the man stands unhurt', !quiet.on && quiet.hurt === 0 && quiet.record === 0, [quiet.on, quiet.hurt, quiet.record]);
    await play(g, [{ ...key('KeyF'), at: 0 }], 2);
    const up = await read(g);
    check('and F fronts up the loaded man, never the old one', up.on && up.rung === 1 && !up.strangers.length, [up.on, up.rung, up.T, up.strangers]);
    check('no fault and no page error', up.faults === 0 && g.errors.length === 0, [up.faults, g.errors]);
  } finally { await g.close(); }
}
// ---------- from behind: the choke, and a man floored ----------
const walkUp = async (g) => {
  await g.door.press(key('KeyZ', 'down'));
  await g.door.press(key('KeyW', 'down'));
  for (let n = 0; n < 400; n++) {
    await g.door.tick({ steps: 1 });
    const d = await g.page.evaluate(() => { const G = window.LEDGER.G, m = G.named.find((P) => P.ring); return Math.hypot(m.x - G.tom.x, m.z - G.tom.z); });
    if (d <= 0.9) break;
  }
  await g.door.press(key('KeyW', 'up'));
  await g.door.press(key('KeyZ', 'up'));
};
{
  const g = await openGame(dist, { seed, log: '/tmp/b4_fight_reload-choke.jsonl' });
  try {
    await behind.start(g.door, { seed });
    await walkUp(g);
    let at = 0;
    const start = behind.CHOKE.start.map((p) => ({ ...p, at: (at += p.wait || 0) }));
    await play(g, start, at + 40);
    const t = await twins(g, 'in the choke', behind.CHOKE.release.map((p) => ({ ...p, at: 470 })), 480);
    const end = t.b[t.b.length - 1];
    check('in the choke: he was held and awake at the save, and out after it', t.at.hold && !t.at.down && end.down && !end.hold, [t.at.hold, t.at.down, end.down, end.hold]);
  } finally { await g.close(); }
}
{
  const g = await openGame(dist, { seed, log: '/tmp/b4_fight_reload-floored.jsonl' });
  try {
    await behind.start(g.door, { seed });
    await walkUp(g);
    await play(g, [{ ...mouse('MouseMiddle'), at: 0 }], 90);
    const t = await twins(g, 'with a man floored', [], 480);
    check('with a man floored: down at the save with no fight on, up again after it', t.at.down && !t.at.on && !t.b[t.b.length - 1].down, [t.at.down, t.at.on, t.b[t.b.length - 1].down]);
  } finally { await g.close(); }
}
// ---------- a thing on the ground between them ----------
{
  const g = await openGame(dist, { seed, log: '/tmp/b4_fight_reload-armed.jsonl' });
  try {
    await armed.start(g.door, { seed });
    let at = await read(g);
    for (let i = 0; i < 12 && !at.hold; i++) {
      await play(g, [{ ...mouse('MouseLeft'), at: 0 }], 16);
      for (let k = 0; k < 60; k++) { at = await read(g); if (at.st === 'idle') break; await g.door.tick({ steps: 1 }); }
      await play(g, [{ ...key('KeyF'), at: 0 }], 2);
      for (let k = 0; k < 30; k++) { at = await read(g); if (at.st !== 'reach') break; await g.door.tick({ steps: 1 }); }
    }
    await play(g, [{ ...key('KeyA', 'down'), at: 0 }, { ...key('KeyF'), at: 0 }, { ...key('KeyA', 'up'), at: 0 }], 5);
    const lies = await g.page.evaluate(() => window.LEDGER.F.dropped.length);
    const t = await twins(g, 'with a thing on the ground', [{ ...key('KeyF'), at: 0 }], 260);
    const has = await g.page.evaluate(() => { const L = window.LEDGER, P = L.G.named.find((x) => x.ring); return [P.weapon || null, L.F.dropped.length]; });
    check('with a thing on the ground: there at the save, in his hand again after it', lies === 1 && has[0] === 'wheel brace' && has[1] === 0, [lies, has, t.at.hold]);
  } finally { await g.close(); }
}
// ---------- the save made in the middle of the fight, on a fresh page ----------
{
  const g = await openGame(dist, { seed, log: '/tmp/b4_fight_reload-fresh.jsonl' });
  try {
    const ok = await g.page.evaluate((text) => window.LEDGER.restore(text), midFight);
    const at = await read(g);
    check('a save made in the middle of a fight, continued on a fresh page: the fight is on, with the loaded man', ok && at.on && at.foes === 1 && at.manFight && !at.strangers.length, [ok, at.on, at.foes, at.manFight, at.strangers]);
    const x = await play(g, [{ ...mouse('MouseLeft'), at: 20 }, { ...mouse('MouseMiddle'), at: 80 }, { ...mouse('MouseLeft'), at: 160 }], 240);
    const end = x[x.length - 1];
    check('and it goes on: the clock runs, a blow lands on him, no fault and no page error', end.clock > at.clock && end.hurt > at.hurt && end.faults === 0 && g.errors.length === 0, [at.clock, end.clock, at.hurt, end.hurt, end.faults, g.errors]);
  } finally { await g.close(); }
}
const failed = results.filter((r) => !r).length;
console.log(failed ? `${failed} of ${results.length} failed` : `all ${results.length} cases hold (seed ${seed})`);
process.exit(failed ? 1 : 0);
