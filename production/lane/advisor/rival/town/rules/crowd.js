// What a street does. Somebody is struck in it: whoever has no nerve goes home, whoever has a mouth and some nerve comes to look,
// and sees what is still to be seen. And a man who stands about in the dark without a reason is asked for one.
// Owns: eyed.
import { isDark } from './time.js';
import { metres, outdoors } from './map.js';
import { note, use, chance, plan } from './record.js';
import { where, alive, asleep, send, onward } from './people.js';
import { like, tie } from './bonds.js';
import * as M from './memory.js';
const officer = (D, p) => D.roles.officers.includes(p), short = (D, p) => (D.people[p].home && D.place[D.people[p].home] ? D.people[p].home : null);
const goes = (W, D, p, place, at, stay, why, latest) => onward(W, D, p, place, at, stay, why, latest) ?? send(W, D, p, place, at, stay, why, latest);
export const start = (W) => { W.eyed = {}; };
export const RUN = {
  // he is there and looks: at whoever lies there, and at whoever has not gone
  'crowd.looks': (W, D, a) => { const x = W.deeds[a.d], w = where(W, D, a.p), me = D.roles.me; if (!x || !alive(W, a.p) || w.kept || w.at !== a.at) return; const still = W.me.where.at === a.at && x.by === me; M.learn(W, D, a.p, { d: a.d, how: still ? 'saw' : 'heard', from: a.p, at: a.at, sure: still ? 0.7 : 0.45, who: still ? (W.knows[a.p] ? 4 : 3) : 0, e: a.e }); note(W, { r: 'crowd.gathers', k: 'comes.to.look', who: a.p, to: still ? me : null, at: a.at, n: { deed: a.d, still: still || undefined }, b: [a.e], v: still ? 2 : 1 }); use(W, 'crowd.gathers'); },
  // half an hour in the dark on ground that is not his, and nothing in his hands
  'crowd.stands': (W, D, a) => { const at = W.me.where.at, me = D.roles.me; if (!at || at !== a.at || !isDark(D, W.now) || (!a.outside && (D.place[at].access !== 'public' || !outdoors(D, at) || at === W.me.carAt))) return; const l = D.ids.filter((p) => p !== me && alive(W, p) && !officer(D, p) && !asleep(W, D, p) && !D.roles.firm.includes(p) && (W.regard[p] ?? 0) < D.n.loiter.friend && !where(W, D, p).kept && where(W, D, p).at && metres(D, where(W, D, p).at, at) <= D.n.loiter.metres && !(W.beside?.(W, D) ?? []).includes(p)).sort((p, q) => metres(D, where(W, D, p).at, at) - metres(D, where(W, D, q).at, at) || (p < q ? -1 : 1)); if (!l.length) return; const p = l[0], e = note(W, { r: 'crowd.stands', k: 'stands.about', who: p, to: me, at: where(W, D, p).at, n: { mins: a.mins, place: at }, b: [a.b, 'row:number:loiter'], v: 1 }); use(W, 'crowd.stands'); W.eyed[`${p}|${at}`] = { m: W.now, e }; like(W, p, -D.n.loiter.costs, e); },
};
export const WIRE = {
  scatters: (W, D, d, e, saw, armed) => { const x = W.deeds[d], at = x.at; if (!at || D.place[at].access === 'private') return; const me = D.roles.me, here = saw.filter((p) => p !== x.on && p !== x.by && p !== me && !officer(D, p) && !(W.beside?.(W, D) ?? []).includes(p) && !where(W, D, p).kept && where(W, D, p).at && metres(D, where(W, D, p).at, at) <= D.n.loiter.metres);
    const off = here.filter((p) => D.people[p].temper.nerve < (armed ? D.n.runs_off.armed : D.n.runs_off.bare) && short(D, p) && short(D, p) !== at).slice(0, 3).filter((p) => goes(W, D, p, short(D, p), W.now + 1, 8, 'gets away from it', 20) != null), some = x.crowd && outdoors(D, at) ? Math.max(1, Math.round(x.crowd * (armed ? 0.7 : 0.35))) : 0; if (!off.length && some) { note(W, { r: 'crowd.runs', k: 'street.empties', to: x.on, at, n: { some, all: x.crowd === some || undefined, deed: d }, b: [e], v: 1 }); use(W, 'crowd.runs'); } if (off.length) { note(W, { r: 'crowd.runs', k: 'run.off', to: x.on, at, n: { who: off, one: off.length === 1 || undefined, deed: d }, b: [e], v: 1 }); use(W, 'crowd.runs'); }
    if (!outdoors(D, at)) return; const near = D.ids.filter((p) => p !== me && p !== x.on && p !== x.by && !saw.includes(p) && !officer(D, p) && alive(W, p) && !asleep(W, D, p) && D.people[p].temper.mouth >= D.n.gathers.mouth && D.people[p].temper.nerve >= D.n.gathers.nerve && !where(W, D, p).kept && where(W, D, p).at && where(W, D, p).at !== at && metres(D, where(W, D, p).at, at) <= D.n.gathers.metres && chance(W, `looks|${p}|${d}`) < 0.7 + 0.3 * tie(D, p, x.on ?? '')).slice(0, 2);
    for (const p of near) { const arr = goes(W, D, p, at, W.now + 2, 12, 'to see what it was', 15); if (arr != null) plan(W, arr + 1, 'crowd.looks', { key: `${p}|${d}`, p, d, e, at }); } },
};
