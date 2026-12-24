// New kinds of act for the system "sentword": the same fields as kinds.js (sev, val, crime, truth, mine and the flags).
import { TUNE as T } from '../tune/folk.js';
import { G } from '../../state.js';
const n = (id) => (G.people[id] ? G.people[id].def.name : 'somebody');
export const KINDS_ADD = {
  // his own words, given to one to take to another: told to that one and to nobody else on the way (2.4.1, a message left)
  message: { sev: T.message[0], val: T.message[1], crime: T.message[2], priv: 1, town: { tell: 'open' }, truth: (e) => `Tom sent word to ${n(e.to)} by ${n(e.by)}: ${e.words}`, mine: (e) => `Sent word to ${n(e.to)} by ${n(e.by)}` },
};
