// A job is a row of saved states, offered by a person on a state of the town, never by the clock alone. Each step is open, met,
// met by another, or missed; a job never waits for something that can no longer happen. The words, hours and people of it run
// on the same rails as the story's cards (story.js); here stand only its states and the ways he took through it.
// Owns: jobs.
import { DAY, dayOf } from './time.js';
import { note, use, chance } from './record.js';
import { alive, where } from './people.js';
import * as Me from './me.js';
export const start = (W) => { W.jobs = { list: {}, last: -1e9, ways: {}, same: {} }; };
// offered, taken, declined, open, done, failed
export function mark(W, c, state, e, o = {}) { if (!c.job) return; const j = (W.jobs.list[c.id] ??= { job: c.job, m: W.now, state: null, steps: [], e }); if (j.state === 'done' || j.state === 'failed') return; j.state = state; j.e = e; if (o.step) j.steps.push(o.step); if (state === 'offered') W.jobs.last = W.now; if (state === 'open') W.jobs.same[c.k] = W.now; use(W, 'jobs.' + state); }
export function way(W, c, g, n) { if (!g || !c.job) return; W.jobs.ways[g] = (W.jobs.ways[g] ?? 0) + 1; use(W, 'jobs.way.' + g); const j = W.jobs.list[c.id]; if (j) j.steps.push(`${n ?? 0}:${g}`); }
// no more than one job on the go, none of the same kind within fifteen hours of the last, and one offer a day at most
export const free = (W, c) => !c.job || (!Object.values(W.jobs.list).some((j) => ['offered', 'taken'].includes(j.state)) && W.now - W.jobs.last > 22 * 60 && !(W.now - (W.jobs.same[c.k] ?? -1e9) < 15 * 60));
// a man goes in his place: he does it by his own nerve and tongue, for half of what it brings, and somebody else now knows
export function byMan(W, D, c, p, x) { const t = D.people[p].temper, at = where(W, D, p).at, ok = at === x.at && chance(W, `job|${c.id}|${p}`) < 0.3 + 0.35 * t.nerve + 0.2 * (1 - t.mouth), e = note(W, { r: 'jobs.byman', k: 'stood.in', who: p, to: null, at, n: { how: 'does it', ok, job: c.job, place: x.at }, settles: x.due, b: x.b, v: 2 }); use(W, 'jobs.byman'); mark(W, c, ok ? 'done' : 'failed', e, { step: 'by another' }); return [ok, e]; }
export { DAY, dayOf, alive, Me };
