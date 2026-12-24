// What costs him something is never done on a guess, and what he plainly says is done: cases/costs.json, played.
//   node check/costs.mjs [show]
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { HOME, loadData } from './load.mjs';
import { reach, says } from './moment.mjs';
import { step } from '../rules/evening.js';
import { play } from '../play/standin.js';
const D = loadData(), show = process.argv[2] === 'show', { groups } = JSON.parse(readFileSync(join(HOME, 'cases/costs.json'), 'utf8'));
const FARE = ['leave', 'until 1065 pauline', 'fare.yes', 'rita.ride.leave', 'rank', 'until 1115 darren'], HOME_ = FARE.concat('leave', 'leave', 'bed');
const AT = {
  sheilafirst: ['sheila', []], ride: ['rita', ['leave', 'until 1065 pauline', 'fare.yes']], debt: ['darren', FARE], ada: ['ada', ['leave', 'adas', 'Knock', 'evening.yes']],
  ron: ['ron', FARE.concat('leave', 'say:I want to know how Mickey died', 'leave', 'until 1160', 'Ron')], haigh: ['haigh', FARE.concat('leave', 'leave', 'until 1360 haigh')],
  danny: ['danny', FARE.concat('leave', 'say:I want the whole of the Hook working for me by spring', 'leave', 'bed', 'until 2110 danny')], ritaday: ['rita', HOME_.concat('until 2150', 'ritas')],
  sheilaearly: ['sheila', HOME_.concat('until 2030', 'Sheila')]
};
const WATCHED = ['rentpaid', 'debtdone', 'suitpledged', 'suitgot', 'sold', 'redeemed', 'twentytaken', 'twentyrefused', 'broke', 'blow', 'wire', 'crash', 'ronlent', 'glasspaid', 'glasspart', 'glassowed', 'opened', 'owned', 'gaveword', 'lostcar', 'square'];
const stand = {}, marks = (S) => Object.fromEntries(WATCHED.map((k) => [k, !!S.did[k]]).concat([['pence', S.frank.pence], ['car', JSON.stringify(S.car || null)], ['watch', JSON.stringify(S.things.watch || null)]]));
// at the count he has it all in his pocket before she begins
const rich = (S) => { const D2 = D.numbers.money; S.frank.pence = D2.rent + D2.pound; return S; };
function at(name) {
  for (let seed = 7100; seed < 7160 && !stand[name]; seed++) try {
    const r = reach(D, seed, name === 'count' ? HOME_.concat('until 2470') : AT[name][1]);
    if (name === 'count') { let S = play(step, rich(r.S), { until: 2480 }, D).state; for (let i = 0; i < 9 && S.talk && S.talk.who !== 'sheila'; i++) S = play(step, S, { say: 'bye' }, D).state; if (S.talk && S.talk.who === 'sheila') stand[name] = S; } else if (r.S.talk && r.S.talk.who === AT[name][0]) stand[name] = r.S;
  } catch (x) { continue; }
  if (!stand[name]) throw new Error('no evening comes to ' + name);
  return JSON.parse(JSON.stringify(stand[name]));
}
let n = 0, asked = 0;
const bad = [];
for (const g of groups) for (const text of g.say) {
  const S = at(g.at);
  if (g.purse) S.frank.pence = g.purse;
  const was = marks(S);
  let r = says(D, S, text), back = r.asked;
  const first = r.answer.join(' / ');
  if (g.come && r.asked) r = says(D, r.state, 'yes');
  const is = marks(r.state), changed = Object.keys(is).filter((k) => is[k] !== was[k]);
  n += 1;
  if (back) asked += 1;
  if (g.come ? !r.state.did[g.come] : changed.length) bad.push(`${g.at}: "${text}" ${g.come ? 'should have come to ' + g.come : 'changed ' + changed} (${first})`);
  else if (show) console.log(`${g.at}: "${text}"${back ? ' (asked)' : ''} ${first}`);
}
console.log(`${n} said that cost something or only sound like it, ${asked} asked back first, ${bad.length} wrong` + bad.map((b) => '\n  ' + b).join(''));
if (bad.length) process.exitCode = 1;
