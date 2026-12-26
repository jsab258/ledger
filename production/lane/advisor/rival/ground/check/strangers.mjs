// How many typed sentences are taken as they were meant, measured with strangers.
//   node check/strangers.mjs ask 700          what to give a stranger who writes the sentences: moments of evenings from number 700 on
//   node check/strangers.mjs hear 700 said    what came of each sentence, for a judge who has seen no rule either
// A stranger's file has one sentence to a row: {"m":"the moment","text":"what he types","meant":"what the player means by it"}
// Take evenings nobody has used, and never count a sentence again once it has been learnt from (check/ear).
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { HOME, loadData } from './load.mjs';
import { reach, says } from './moment.mjs';
import { read } from '../rules/hear.js';
const D = loadData(), [what, from, file, each] = process.argv.slice(2);
const FARE = ['leave', 'until 1065 pauline', 'fare.yes', 'rita.ride.leave', 'rank', 'until 1115 darren'], FREE = FARE.concat('leave', 'leave'), BRICK = ['ritas', 'half a brick'], COAT = ['until 1262', 'ritas', 'coat'], BED = ['mickeys', 'in the tin', 'bed'];
const MOMENTS = [
  ['sheila', 'first', []], ['sheila', 'idle', FREE.concat('bed', 'until 2000 sheila', 'leave', 'until 2030', 'Sheila')], ['sheila', 'count', FREE.concat(COAT, 'straight in', 'quay', 'dock', 'bed', 'until 2470', 'until 2480 sheila')],
  ['pauline', 'early', ['leave', 'Pauline']], ['pauline', 'fare', ['leave', 'until 1065 pauline']],
  ['rita', 'shop', ['leave', 'ritas', 'Welburn']], ['rita', 'car', ['leave', 'until 1065 pauline', 'fare.yes']], ['rita', 'step', FREE.concat('until 1230', 'ritas', 'coat', 'straight in', 'quay', 'until 1387', 'ritas', 'Welburn')], ['rita', 'boards', FREE.concat('until 1262', 'lane', 'until 1266', 'ritas', 'coat', 'Pick the broken', BED, 'ritas')],
  ['ada', 'first', ['leave', 'adas', 'Knock']], ['ada', 'tea', ['leave', 'adas', 'Knock', 'evening.yes']], ['ada', 'door', FREE.concat('until 1230', BRICK, 'adas', 'Knock')], ['ada', 'morning', FREE.concat('until 1230', BRICK, 'quay', 'Sleep in the car', 'adas', 'Knock')], ['ada', 'day', FREE.concat('bed', 'until 2100', 'adas', 'Knock')],
  ['peart', 'shop', ['leave', 'pearts', 'Knock']], ['peart', 'street', FREE.concat('until 1200', BRICK, 'quay', 'until 1236', 'Catch')], ['peart', 'door', FREE.concat('until 1200', BRICK, 'until 1212', 'pearts', 'Knock')], ['peart', 'morning', FREE.concat('until 1200', BRICK, 'straight in', BED, 'pearts', 'Knock')],
  ['jason', 'box', ['leave', 'box', 'lad']], ['jason', 'saw', FREE.concat('until 1200', BRICK, 'the lad')],
  ['darren', 'debt', FARE], ['darren', 'back', FREE.concat(COAT, 'Pick the broken', 'quay', 'Sleep in the car', 'mickeys', 'until 2230 darren')],
  ['ron', 'want', FARE.concat('leave')], ['ron', 'door', FARE.concat('leave', 'say:I want to know how Mickey died', 'leave', 'until 1160', 'Ron')], ['ron', 'ticket', FREE.concat(COAT, 'Pick the broken', BED, 'rank', 'until 1990 ron')], ['ron', 'day', FREE.concat('bed', 'until 2060', 'rank', 'Ron')],
  ['haigh', 'beat', FREE.concat('until 1360 haigh')], ['haigh', 'knock', FREE.concat('until 1230', BRICK, 'straight in', 'mickeys', 'until 1400 haigh')], ['haigh', 'afternoon', FREE.concat('until 1230', BRICK, 'quay', 'Sleep in the car', 'mickeys', 'until 2320 haigh')],
  ['danny', 'said', FARE.concat('leave', 'say:I want the whole of the Hook working for me by spring', 'leave', 'bed', 'until 2110 danny')], ['danny', 'window', FREE.concat('until 1200', BRICK, 'straight in', BED, 'until 2110 danny')],
  ['brenda', 'shop', ['leave', 'laveracks', 'Brenda']], ['brenda', 'ride', FREE.concat(COAT, 'Pick the broken', BED, 'until 2200', 'until 2405 pauline', 'last.yes')]
];
// not every number has the moment in it: the first from here on that has
function moment([who, name, acts]) {
  for (let seed = Number(from || 1); seed < Number(from || 1) + 60; seed++) {
    let r = null;
    try { r = reach(D, seed, acts.flat()); } catch (x) { continue; }
    if (r.S.talk && r.S.talk.who === who) return Object.assign(r, { id: who + '-' + name, who });
  }
  return null;
}
const list = MOMENTS.map(moment).filter((m) => m);
if (what === 'ask') {
  const n = Number(file || each || 5), intro = readFileSync(join(HOME, 'FOR-A-FRESH-READER.md'), 'utf8').split('## Task 1')[1].split('In a browser:')[0].split('\n').slice(1).join('\n').trim();
  console.log(`${intro}\n\nYou are not playing it from end to end. Below are ${list.length} moments out of such evenings, as the page shows them. For each write ${n} things that real players would type there, in their own words, to the person in front of them: in a hurry, without capitals; carefully, in a whole sentence; joking; nasty; kind; in an English that is not British; with slips of the finger; broken off half way; asking what is really on his mind. Most of it is short. Do not repeat the lines on the list, and do not try to trip the game up. Say in a few plain words what the player means by it.\n\nAnswer with one row for each: {"m":"the moment","text":"what he types","meant":"what the player means by it"}`);
  for (const m of list) console.log(`\n======== ${m.id} (he is talking to ${D.people[m.who].name}) ========\n${m.text.slice(-24).join('\n')}\n\nThe lines he could press:\n${m.offer.talk.map((c) => '  - ' + (c.hands ? '(' + c.says + ')' : c.says)).join('\n')}\n  or type what he says`);
} else {
  const at = Object.fromEntries(list.map((m) => [m.id, m.S]));
  let n = 0;
  for (const row of readFileSync(file, 'utf8').split('\n').filter((x) => x.trim().startsWith('{'))) {
    const s = JSON.parse(row.trim().replace(/,$/, '')), S = at[s.m];
    if (!S) { console.log('no such moment: ' + s.m); continue; }
    const A = read(s.text, S, D), r = says(D, S, s.text);
    n += 1;
    console.log(`${n}. ${s.m}: "${s.text}"\n   meant: ${s.meant}\n   taken as: ${A.act}${A.about ? ' ' + A.about : ''}${r.unheard ? ', and says he did not follow' : ''}${r.asked ? ', and asks back first' : ''}\n   ${r.answer.join(' / ')}`);
  }
}
