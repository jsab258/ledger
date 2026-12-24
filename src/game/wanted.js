// Builds: 2.6.3 2.6.4 (ER-POL-03: never taken twice for one deed; every deed on record brings its own coming).
// LEDGER, the whole game: WHAT HE IS WANTED FOR. One coming at a time (G.story.arrest: police.js walks it); what else is
// on record waits its turn (G.story.wanted) and is not lost when he is taken for something else first. Deeds on record
// for the same coming go in one, led by the gravest, and he is done with all of them after it. Plain state, no rule.
import { G } from '../state.js';
import { KINDS } from '../kinds.js';
import { RULES } from '../rules.js';
import { num } from './data.js';
const HOUR = num('clock.game_minutes_per_hour'),
  DAY = num('clock.game_minutes_per_day');
// what he is charged with, and what that costs in hours (2.6.4): the graver of two is the longer
export const offenceOf = (a, E) => (a.offence ? a.offence : E && KINDS[E.kind].damage ? 'damage' : E && ['pocket', 'searched_man'].includes(E.kind) ? 'theft' : E && E.kind === 'kill' ? 'killing' : E && E.kind === 'holdup' ? 'robbery' : E && (E.kind === 'weapon_used' || E.kind === 'knocked') ? 'wounding' : a.violent ? 'assault' : 'damage');
const crime = (a) => (a.e && G.ev[a.e] ? KINDS[G.ev[a.e].kind].crime : 0);
const hours = (a) => RULES.game.law.custodyGameHours[offenceOf(a, a.e && G.ev[a.e])];
export const graver = (a, b) => hours(a) - hours(b) || crime(a) - crime(b);
const doneWith = (e) => !!(e && G.x && G.x.law && G.x.law.takenFor[e]);
const deeds = (a) => [a.e, ...(a.also || [])].filter(Boolean);
const waiting = () => G.story.wanted || (G.story.wanted = []);
// He is wanted: a { e, violent, offence, due, by, owned, ran }. Before anybody has set out for him a second deed joins the
// first; afterwards, and while he is held, it waits.
export function wantedFor(a) {
  const st = G.story;
  if (doneWith(a.e)) return null;
  const same = [st.arrest, ...waiting()].find((q) => q && a.e && deeds(q).includes(a.e));
  if (same) {
    for (const id of a.by || []) if (!same.by.includes(id)) same.by.push(id);
    return same;
  }
  if (!st.arrest) return (st.arrest = a);
  if (st.arrest.st || a.offence || st.arrest.offence) return waiting().push(a), a;
  const lead = graver(a, st.arrest) > 0 ? a : st.arrest,
    other = lead === a ? st.arrest : a;
  return (st.arrest = Object.assign({}, lead, { due: Math.min(lead.due, other.due), violent: lead.violent || other.violent, by: [...new Set([...lead.by, ...other.by])], also: [...deeds(other), ...(lead.also || [])] }));
}
// Taken here and now (a constable's hand on him). What he was wanted for in the morning still stands, unless it is this;
// but if they had come for him already, that and this are one matter now, and it goes in under the graver.
export function takenNow(a) {
  const st = G.story,
    was = st.arrest;
  st.arrest = a;
  a.also = a.also || [];
  if (!was) return a;
  if (!was.st && !deeds(was).some((e) => deeds(a).includes(e))) return waiting().unshift(was), a;
  const all = [...new Set([...deeds(a), ...deeds(was)])];
  if (graver(was, a) > 0) Object.assign(a, { e: was.e, offence: was.offence, violent: was.violent, owned: false });
  a.also = all.filter((e) => e !== a.e);
  return a;
}
// He has shaken them off: what they came for is not forgotten, and they come again the next morning.
export function gotAway() {
  const st = G.story,
    a = st.arrest;
  a.due = (Math.floor(G.t / DAY) + 1) * DAY + RULES.police.comesNextDayAtHour * HOUR;
  waiting().push(a);
  return nextWanted();
}
// He is out, or has shaken them off: the next thing on record, no sooner than an hour from now; never one he has been in for.
export function nextWanted() {
  const list = waiting();
  while (list.length) {
    const a = list.shift(),
      open = deeds(a).filter((e) => !doneWith(e));
    if (a.e && !open.length) continue;
    return Object.assign(a, a.e ? { e: open[0], also: open.slice(1) } : {}, { st: undefined, tx: undefined, due: Math.max(a.due, G.t + HOUR) });
  }
  return null;
}
