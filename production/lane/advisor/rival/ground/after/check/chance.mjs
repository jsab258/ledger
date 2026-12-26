// Evenings by chance: the ten kinds of player from check/players.mjs, each evening written down as the game would.
import { evening as plays, KIND_NAMES } from '../../check/players.mjs';
import { loadData } from '../../check/load.mjs';
import { begin, step } from '../../rules/evening.js';
import { begun, noted } from '../record.js';
export const D = loadData();
export { KIND_NAMES };
// The player's own loop feeds the rules many small inputs for one thing done; to have every one of them, the evening is
// played once to learn what he does, and once more, action by action, through the recorder.
import { inputsFor, drives } from '../../play/standin.js';
export function record(seed, actions, about) {
  const r = begin(D, seed);
  let S = r.state;
  const e = begun(S, r.out, D, about);
  const feed = (i) => {
    const x = step(S, i, D);
    noted(e, i, x.out, x.state, D);
    S = x.state;
  };
  for (const a of actions) {
    for (const i of inputsFor(a, S, D)) if (!(i.ifFree && (S.talk || S.over || S.trip || S.frank.at === 'station' || S.frank.at !== (i.at || 'way')))) feed(i);
    for (let guard = 0; S.trip && S.trip.going && !S.talk && guard < 4; guard++) for (const i of drives(S, D)) feed(i);
  }
  return e;
}
export function chance(kind, seed) {
  const r = plays(kind, seed, D);
  return record(seed, r.log.slice(1).map((l) => l.action), { name: kind + ' ' + seed });
}
