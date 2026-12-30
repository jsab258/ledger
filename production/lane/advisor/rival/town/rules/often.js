// The same small thing does not come a third time in a week by itself. Whoever would be the third to want money for keeping quiet, or to throw a stone,
// has heard that others were there before him: he waits a day or two, or finds another way. What goes on from the last time may always go on.
// Owns: nothing; it reads the record of the last seven days.
import { DAY } from './time.js';
import { use } from './record.js';
import { on } from './on.js';
const WEEK = 7 * DAY;
// what kind of matter it is for him, as he would say it
export const kindOf = (W, q) => (q.why === 'gain' ? 'money to keep quiet' : q.why === 'love' ? 'is it true' : `amends for ${W.deeds[q.d[0]]?.k}`);
// does one thing go back to another, by what it came from
function grew(W, from, goal) { const seen = new Set(); let l = [].concat(from ?? []).filter(Boolean); for (let i = 0; i < 14 && l.length; i++) { const next = []; for (const b of l) { if (b === goal) return true; if (seen.has(b)) continue; seen.add(b); const e = W.log[W.index[b]]; if (e) next.push(...(e.b ?? [])); } l = next; } return false; }
const byOthers = (W, D, k) => Object.values(W.deeds).filter((x) => x.k === k && x.by !== D.roles.me && x.sent !== D.roles.me && W.now - x.m < WEEK).sort((a, b) => a.m - b.m || (a.id < b.id ? -1 : 1));
export const WIRE = {
  // a matter with him: how many others of its kind have come in these seven days, or are on their way
  oftenAsked: (W, D, q) => { if (!on(W, 'repeats')) return false; const kind = kindOf(W, q), l = []; for (let i = W.log.length - 1; i >= 0 && W.now - W.log[i].m < WEEK; i--) { const e = W.log[i]; if ((e.k === 'hears' || e.k === 'word') && e.mt && W.matters[e.mt] && kindOf(W, W.matters[e.mt]) === kind) l.push(e.mt); } const others = new Set(l.filter((id) => id !== q.id)), too = others.size >= 2 || (others.size === 1 && l.includes(q.id) && l[0] !== q.id); if (!too) return false; use(W, 'often.asked'); return [...others].slice(0, 2).map((id) => W.log.findLast((e) => (e.k === 'hears' || e.k === 'word') && e.mt === id)?.id).filter(Boolean); },
  // a man who stands across from the rank: the third in a week would only meet the other two there
  oftenWatched: (W) => { if (!on(W, 'repeats') || W.log.filter((e) => e.k === 'watched' && W.now - e.m < WEEK).length < 2) return false; use(W, 'often.watched'); return true; },
  // a deed by somebody else
  oftenDone: (W, D, k, b) => { if (!on(W, 'repeats')) return false; const l = byOthers(W, D, k); if (l.length < 2) return false; const own = l.filter((x, i) => !i || !grew(W, W.log[W.index[x.e]]?.b, l[i - 1].e)); if (own.length < 2 || grew(W, b, l.at(-1).e)) return false; use(W, 'often.done'); return true; },
  // a question put to him: who it was
  oftenWho: (W) => { if (!on(W, 'repeats')) return false; const too = Object.values(W.asked.list).filter((r) => W.now - r.m < WEEK + 2 * DAY).length >= 2; if (too) use(W, 'often.who'); return too; },
};
