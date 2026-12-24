// The door is one short list (door/door.json). This plays evenings of every kind and fails when the rules say anything
// that is not on it, or when something on it is never said.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { HOME, loadData } from './load.mjs';
import { evening, KIND_NAMES } from './players.mjs';
import { HARD, hard } from './hard.mjs';
import { begin, step } from '../rules/evening.js';
import { play } from '../play/standin.js';
const D = loadData(), door = JSON.parse(readFileSync(join(HOME, 'door/door.json'), 'utf8')), bad = {}, seen = {};
const fault = (w) => (bad[w] = (bad[w] || 0) + 1);
function heard(o) {
  const d = door.out[o.do];
  if (!d) { return void fault('says ' + o.do); }
  seen[o.do] = true;
  for (const k in o) if (k !== 'do' && !d.is.includes(k)) fault(o.do + ' carries ' + k);
  if (o.do === 'person') door.person.includes(o.what) ? (seen['p:' + o.what] = true) : fault('person: ' + o.what);
  if (o.do === 'sound') door.sounds.includes(o.what) ? (seen['s:' + o.what] = true) : fault('sound: ' + o.what);
  if (o.do === 'thing') (door.things[o.thing] || []).includes(o.is) ? (seen['t:' + o.thing + ' ' + o.is] = true) : fault('thing: ' + o.thing + ' ' + o.is);
}
for (const kind of KIND_NAMES) for (let i = 1; i <= Number(process.argv[2] || 60); i++) for (const l of evening(kind, 900 + i, D, { opening: i }).log) l.out.forEach(heard);
// and the evenings played on purpose for what nobody comes to by himself
// one round of the street says the same thing to everybody: it is played once and not once for each of them
// (a list of ways to one question makes no picture that the others do not: those are for hunt.mjs)
const played = new Set();
for (const id in HARD) if (!Array.isArray(HARD[id]) && !played.has(HARD[id])) {
  played.add(HARD[id]);
  for (const seed of [1, 2, 3]) hard(id, seed).out.forEach(heard);
}
// the half brick, out of Darren's jacket and over Rita's counter
for (let s = 1, got = {}; s <= 200 && !(got.frank && got.rita); s++) {
  let S = begin(D, s, { opening: s }).state;
  for (const l of evening(KIND_NAMES[s % KIND_NAMES.length], s, D, { opening: s }).log.slice(1)) {
    S = play(step, S, l.action, D).state;
    if (!S.talk || !['brick', 'late'].includes(S.talk.who === 'rita' && S.min < D.numbers.clock.dayAgain ? 'late' : S.talk.mode)) continue;
    const at = S.talk.mode === 'brick' ? S : Object.assign({}, S, { talk: Object.assign({}, S.talk, { mode: 'late' }) });
    for (const o of step(at, { say: S.talk.mode === 'brick' ? 'Give me the brick.' : 'Goodnight, Mrs Welburn.' }, D).out) {
      heard(o);
      if (o.do === 'thing' && o.thing === 'brick') got[o.is] = true;
    }
  }
}
// Ron at the wheel of car two, and Ron's ticket handed over: both are for whoever has listened to him first
for (let s = 1, got = {}; s <= 120 && !(got.lesson && got.ticket); s++) {
  let S = begin(D, s, { opening: s }).state;
  for (const l of evening(KIND_NAMES[s % KIND_NAMES.length], s, D, { opening: s }).log.slice(1)) {
    S = play(step, S, l.action, D).state;
    if (!S.talk || S.talk.who !== 'ron' || S.talk.mode !== 'idle' || S.min < D.numbers.clock.nine) continue;
    for (const words of ['What do you do all day?', 'Get in the other side, Ron. You drive.', 'Give me the ticket, Ron.']) {
      const r = step(S, { say: words }, D);
      for (const o of r.out) {
        heard(o);
        if (o.do === 'thing') got[o.thing] = true;
      }
    }
  }
}
// what he types that he does
{
  const r = step(begin(D, 1).state, { say: 'I nod.' }, D);
  r.out.forEach(heard);
  let S = r.state;
  for (let i = 0; i < 20 && S.talk; i++) S = step(S, { say: 'bye' }, D).state;
  for (let i = 0; i < 20 && !seen['p:lifts a hand to him']; i++) {
    const z = step(S, { say: 'I wave to Mrs Vane at her window.' }, D);
    z.out.forEach(heard);
    S = step(z.state, { until: S.min + i }, D).state;
    for (let k = 0; k < 20 && S.talk; k++) S = step(S, { say: 'bye' }, D).state;
  }
}
// a touch too slow to leave a mark
{
  let r = begin(D, 1);
  r = step(r.state, { crash: { hit: 'bins', mph: 1, at: 'box' } }, D);
  for (const o of r.out) if (o.do === 'sound') seen['s:' + o.what] = true;
}
const never = Object.keys(door.out).filter((k) => !seen[k] && k !== 'fault').concat(door.person.filter((w) => !seen['p:' + w]).map((w) => 'person ' + w), door.sounds.filter((w) => !seen['s:' + w]).map((w) => 'sound ' + w), Object.entries(door.things).flatMap(([t, l]) => l.filter((v) => !seen['t:' + t + ' ' + v]).map((v) => 'thing ' + t + ' ' + v)));
for (const k in bad) console.log('  NOT ON THE LIST: ' + k + ' (' + bad[k] + ')');
for (const n of never) console.log('  never said: ' + n);
console.log(`door: ${Object.keys(bad).length} not on the list, ${never.length} on the list and never said`);
process.exitCode = Object.keys(bad).length || never.length ? 1 : 0;
