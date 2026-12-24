// Lines that only typed words bring: an evening in which he goes to one of them and types. Used by hunt.mjs.
//   typed(who, seed, sentence, times): the evening up to that talk, and the sentence said there, once or more often
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { HOME, loadData } from './load.mjs';
import { reach } from './moment.mjs';
import { step } from '../rules/evening.js';
import { play } from '../play/standin.js';
import { read } from '../rules/hear.js';
import { made } from '../rules/sure.js';
const D = loadData(), FARE = ['leave', 'until 1065 pauline', 'fare.yes', 'rita.ride.leave', 'rank', 'until 1115 darren'], NIGHT = FARE.concat('leave', 'leave'), BED = NIGHT.concat('bed');
// where each of them can be talked to with nothing pressing, the first that serves is taken
export const WAYS = {
  sheila: [BED.concat('until 2030', 'Sheila'), []], pauline: [['leave', 'Pauline'], BED.concat('until 2040', 'Pauline')], rita: [['leave', 'ritas', 'Welburn'], BED.concat('until 2150', 'ritas')], ada: [['leave', 'adas', 'Knock', 'evening.yes'], ['leave', 'adas', 'Knock']],
  peart: [['leave', 'pearts', 'Knock']], jason: [['leave', 'box', 'lad']], darren: [FARE], ron: [FARE.concat('leave', 'say:I want to know how Mickey died', 'leave', 'until 1160', 'Ron')], haigh: [NIGHT.concat('until 1360 haigh')],
  danny: [NIGHT.concat('bed', 'until 2110 danny')], brenda: [['leave', 'laveracks', 'Brenda'], NIGHT.concat('bed', 'until 2200', 'until 2405 pauline', 'last.yes')]
};
const at = {};
export function stand(who, seed, way) {
  const k = who + seed + way;
  if (!(k in at)) try { const r = reach(D, seed, WAYS[who][way]); at[k] = r.S.talk && r.S.talk.who === who ? r.S : null; } catch (x) { at[k] = null; }
  return at[k];
}
export function typed(who, seed, way, sentence, times) {
  let S = stand(who, seed, way);
  if (!S) return null;
  for (let i = 0, tries = 0; i < times && tries < times * 3; tries++) {
    if (S.talk && S.talk.who === who) {
      S = play(step, S, { say: sentence }, D).state;
      i += 1;
    } else if (S.talk || S.over) break; // somebody else has him now
    else S = play(step, S, tries % 2 ? { hands: 'talk', on: who } : { wait: 8 }, D).state; // sent off, he comes back to it
  }
  return { S };
}
// sentences that people typed, by what they were taken for
let heap = null;
export function sentencesFor(who, beat) {
  if (!heap) heap = readdirSync(join(HOME, 'check/ear/strangers/learn')).flatMap((f) => readFileSync(join(HOME, 'check/ear/strangers/learn', f), 'utf8').split('\n').filter(Boolean).map((l) => JSON.parse(l)));
  const parts = beat.split('.'), kind = parts[0] === 'ask' || parts[0] === 'tail' ? parts[0] + ':' + parts[1] : parts[0], S = stand(who, 7300, 0) || stand(who, 7300, 1);
  return heap.filter((r) => (kind.startsWith('tail') ? r.kind.startsWith('tail') : r.kind === kind) && (kind.startsWith('tail') || r.who === who || heap.length)).sort((a, b) => (b.who === who) - (a.who === who)).filter((r) => { if (!S) return true; const A = made({ S, D, N: D.numbers, out: [] }, read(r.text, S, D), r.text); return A.act + (A.about ? ':' + A.about : '') === kind || A.act === kind; }).map((r) => r.text).slice(0, 12);
}
