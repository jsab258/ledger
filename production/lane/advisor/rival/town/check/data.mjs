// Do the rows fit together? Every role, routine place, ride, happening and side story must point at something that stands.
import { loadTown } from '../load.mjs';
import * as P from '../rules/people.js';
import * as T from '../rules/time.js';
const D = loadTown(); let bad = 0; const say = (...a) => { bad++; console.log(...a); };
for (const p of Object.values(D.place)) if (!p.xy || p.xy[0] == null) say('no point:', p.id);
for (const id of D.ids) for (const w of D.day[id]) for (const r of w) if (!D.place[r.at]) say('routine place missing:', id, r.at);
for (const r of D.rides) if (!D.place[r.from] || !D.place[r.to]) say('ride place missing:', r.id, r.from, r.to);
for (const h of D.happen) if (!D.place[h.at]) say('happening place missing:', h.id, h.at);
for (const s of D.side) for (const a of s.at) if (!D.place[a]) say('side story place missing:', s.id, a);
for (const k in D.roles) if (k !== 'why') for (const v of [D.roles[k]].flat(2)) if (typeof v === 'string' && !D.people[v] && !D.place[v]) say('role points nowhere:', k, v);
console.log(`${D.ids.length} people, ${Object.keys(D.place).length} places, ${D.rides.length} rides, ${D.happen.length} happenings, ${D.side.length} side stories, ${D.jobs.length} jobs, ${D.cal.length} days`);
const W = { seed: 1, kept: {}, errands: {}, along: {}, uses: {}, met: {}, last: {}, kinds: {}, log: [], now: 0 }; let t = Date.now(), n = 0, way = 0;
for (let m = 0; m < 1440 * 7; m += 30) for (const p of D.ids) { n++; if (!P.where(W, D, p, m).at) way++; }
console.log(`${n} looks at where people are, ${way} of them on the way, ${Date.now() - t} ms`);
W.now = 1440 + 600; console.log('Tuesday 10:00 at the caff:', P.at(W, D, D.roles.caff).join(', ')); console.log('at the office:', P.at(W, D, D.roles.office).join(', '), '| weather', T.weather(D, 1, W.now), '| street', P.street(W, D, D.roles.rank_home));
process.exit(bad ? 1 : 0);
