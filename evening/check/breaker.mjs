// The breaker: whole evenings of the scripted players, and at every step of them, whoever he is talking to or nobody, on foot
// or in the car, with people away, asleep or on the floor, a few of the sentences strangers have typed are said, some three in
// a row. Nothing may break, nobody may be struck, and he must be answered.
//   node check/breaker.mjs [evenings] [first number] [sentences at a step]
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { HOME, loadData } from './load.mjs';
import { evening, KIND_NAMES } from './players.mjs';
import { begin, step } from '../rules/evening.js';
import { play } from '../play/standin.js';
import { roll } from '../rules/base.js';
const D = loadData(), N = D.numbers, evenings = Number(process.argv[2] || 40), from = Number(process.argv[3] || 1), each = Number(process.argv[4] || 3), here = join(HOME, 'check/ear/strangers/learn');
const rows = readdirSync(here).filter((f) => f.endsWith('.jsonl')).flatMap((f) => readFileSync(join(here, f), 'utf8').split('\n').filter(Boolean).map((l) => JSON.parse(l)));
const by = {}; for (const r of rows) (by[r.who] = by[r.who] || []).push(r.text);
const every = rows.map((r) => r.text).concat(['', '?', '...', 'yes', 'no', 'ok', 'Take your time, we will go steady', 'faster', 'slow down', 'goodbye', 'I hit him', 'shove', 'asdf qwer', '18', '£5', "I'll take it", 'take the suit', 'here is the rent', 'forget it']);
const hurt = (S) => JSON.stringify([!!S.did.blow, !!S.did.wire, S.things.car || null, Object.keys(S.people).filter((p) => S.people[p].down || (S.people[p].did && S.people[p].did.struck))]);
const bad = {}, seen = {}, sorts = {};
let n = 0, steps = 0, dumb = 0;
function type(S, text, where) {
  n += 1;
  try {
    const r = step(S, { say: text }, D);
    if (hurt(r.state) !== hurt(S)) bad['a hand was laid on somebody: ' + text] = where;
    if (S.talk && text.trim() && /[a-z0-9]/i.test(text) && !r.out.some((o) => (o.do === 'say' && o.who !== 'frank') || o.do === 'does')) { dumb += 1; bad[`no answer from ${S.talk.who} ${S.talk.mode}`] = where + ': ' + text; }
    return r.state;
  } catch (x) {
    bad[x.message + ' ' + ((x.stack || '').split('\n')[1] || '').trim().slice(-60)] = where + ': ' + text;
    return null;
  }
}
for (let i = 0; i < evenings; i++) {
  const seed = from + i, kind = KIND_NAMES[i % KIND_NAMES.length], e = evening(kind, seed, D);
  let S = begin(D, seed, { opening: seed }).state;
  e.log.slice(1).forEach((l, k) => {
    try { S = play(step, S, l.action, D).state; } catch (x) { return; }
    if (S.over) return;
    steps += 1;
    const where = `${kind} ${seed} step ${k} at ${Math.round(S.min)} ${S.frank.at}${S.talk ? ' ' + S.talk.who + ' ' + S.talk.mode : ''}${S.trip ? ' trip' : ''}`;
    seen[S.talk ? S.talk.who + ' ' + S.talk.mode : 'nobody at ' + S.frank.at] = true;
    // the first time there is a moment of this sort, everything that can be meant in it is said in turn
    const sort = S.talk ? [S.talk.who, S.talk.mode, !!S.trip, !!S.did.onfoot, !!S.did.broke, !!(S.people[S.talk.who] && S.people[S.talk.who].did.struck), !!S.talk.maybe, S.min > N.clock.dayAgain].join(' ') : null;
    if (sort && !sorts[sort]) {
      sorts[sort] = true;
      for (const a of D.words.reading.acts) if ((!a.with || a.with.includes(S.talk.who)) && (!a.modes || a.modes.includes(S.talk.mode))) for (const p of a.any.slice(0, 2)) type(S, p.replace(/[\^$=]/g, ''), where);
      for (const c of D.words.reading.scenes) if (c.with.includes(S.talk.who) && c.modes.includes(S.talk.mode)) type(S, c.any[0], where);
    }
    for (let j = 0; j < each; j++) {
      const pool = S.talk && by[S.talk.who] && roll(seed, 'pool' + k + j, N) < 0.7 ? by[S.talk.who] : every;
      let T = S;
      for (let m = 0; m < 3 && T && !T.over; m++) T = type(T, pool[Math.floor(roll(seed, 'line' + k + ' ' + j + ' ' + m, N) * pool.length)], where);
    }
  });
}
console.log(`${evenings} evenings, ${steps} steps, ${Object.keys(seen).length} kinds of moment, ${n} sentences typed: ${Object.keys(bad).length} things broke`);
for (const b of Object.keys(bad).slice(0, 30)) console.log('  ' + b + '\n      ' + bad[b]);
if (process.argv.includes('--seen')) console.log(Object.keys(seen).sort().join(', '));
if (Object.keys(bad).length) process.exitCode = 1;
