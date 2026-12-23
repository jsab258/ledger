// A handful of moments of the evening, each reached by playing it from the start with a fixed seed, for the checks.
import { begin, step } from '../rules/evening.js';
import { play } from '../play/standin.js';
const TO_RANK = [{ choose: 'frank.sheila.evening.leave.1' }, { until: 1040 }, { until: 1066 }, { choose: 'frank.pauline.fare.yes.1' }, { choose: 'frank.rita.ride.leave.1' }, { go: 'rank' }, { choose: 'frank.darren.debt.news.1' }, { choose: 'frank.any.any.leave.1' }, { choose: 'frank.ron.want.want.hook.1' }, { choose: 'frank.ron.want.leave.1' }];
const BREAK = [{ go: 'ritas' }, { until: 1230 }, { hands: 'break', on: 'window', how: 'stone' }, { hands: 'take', on: 'watch', how: 'straight' }];
export const MOMENTS = {
  'five o\'clock': [],
  'after the rank': TO_RANK,
  'window broken, eyes on him': TO_RANK.concat(BREAK),
  'evening over, Ada rang': TO_RANK.concat(BREAK, [{ go: 'mickeys' }, { until: 1330 }]),
  'morning after, Ada saw': TO_RANK.concat(BREAK, [{ go: 'mickeys' }, { hands: 'hide', on: 'watch' }, { until: 1330 }, { choose: 'frank.haigh.knock.refuse.1' }, { choose: 'frank.haigh.knock.nothing.1' }, { hands: 'sleep' }, { until: 1990 }, { choose: 'frank.any.any.leave.1' }, { until: 2000 }]),
  'quiet morning': TO_RANK.concat([{ go: 'mickeys' }, { until: 1300 }, { hands: 'sleep' }, { until: 1985 }])
};
export const NAMES = Object.keys(MOMENTS);
const kept = {};
export function state(D, name) {
  if (kept[name]) return kept[name];
  if (!MOMENTS[name]) throw new Error('no such moment: ' + name);
  let S = begin(D, 5).state;
  for (const a of MOMENTS[name]) {
    do S = play(step, S, a, D).state;
    while (a.until && S.min < a.until && !S.talk && !S.over); // a wait is broken by whatever happens near him
  }
  kept[name] = S;
  return S;
}
