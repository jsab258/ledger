// The evening's four calls, answered by the town: begin, step, save, load (evening/door/door.json). The scenes, the words
// and the order of the night are the evening's own files; every leaf rule under them is the town's (lib/on-town.mjs).
import './lib/on-town.mjs';
import { ruleUrl } from './lib/evening.mjs';
import * as TOWN from './rules.mjs';
const E = await import(ruleUrl('evening')), BASE = await import(ruleUrl('base')), CLOCK = await import(ruleUrl('clock')), STAGE = await import(ruleUrl('stage')), HEAR = await import(ruleUrl('hear'));
export const open = async () => {};
export const begin = E.begin, step = E.step, save = E.save, load = E.load;
export const RULES = {
  'base.roll': TOWN.roll, 'base.wobble': TOWN.wobble, 'base.far': BASE.far, 'base.clamp': BASE.clamp,
  'clock.minutesIn': CLOCK.minutesIn, 'clock.secondsIn': CLOCK.secondsIn, 'clock.reading': CLOCK.reading, 'clock.daylight': TOWN.daylight, 'clock.quietStreet': TOWN.quietStreet,
  'senses.caught': TOWN.caught, 'senses.hears': TOWN.hears, 'senses.carries': TOWN.carries, 'senses.lightAt': TOWN.lightAt, 'senses.sureOf': TOWN.sureOf,
  'suspect.suspects': TOWN.suspects, 'travel.passes': TOWN.passes, 'travel.thinned': TOWN.thinned, 'minds.named': TOWN.named,
  'stage.fits': STAGE.fits, 'stage.retold': TOWN.retold, 'stage.clockWords': STAGE.clockWords, 'stage.sumWords': STAGE.sumWords,
  'witness.wouldReport': TOWN.wouldReport, 'witness.yields': TOWN.yields, 'witness.takesMoney': TOWN.takesMoney, 'witness.reached': TOWN.reached,
  'constable.cause': TOWN.cause, 'constable.officer': TOWN.officer, 'constable.comes': TOWN.comes,
  'money.counted': TOWN.counted, 'money.sources': TOWN.sources,
};
let base = null;
export const typed = (c, D) => {
  base ??= E.begin(D, 1).state;
  const S = JSON.parse(JSON.stringify(base));
  S.talk = { who: c.with, mode: c.mode, used: {}, n: 0, idle: 0 };
  S.min = c.min || 1240;
  return HEAR.read(c.text, S, D);
};
