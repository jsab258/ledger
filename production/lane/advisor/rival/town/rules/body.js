// One table for every harm, to people: bruised, hurt, laid up, dead; and the marks that stay to be read. He himself never dies.
// Owns: hurt.
import { DAY } from './time.js';
import { use, plan, chance } from './record.js';
import { keep } from './people.js';
export const start = (W) => { W.hurt = {}; };
// which part took it, for as long as the bruise lasts: a hand hits less, a knee runs less, an eye is remarked on
export const part = (W, p) => { const h = W.hurt[p]; return h?.part && h.partTill > W.now ? h.part : null; };
export const NAMES = ['', 'bruised', 'hurt', 'laid up', 'dead'];
export const state = (W, p) => { const h = W.hurt[p]; return h && h.until > W.now ? h.lvl : 0; };
export const marks = (W, p) => (W.hurt[p]?.marks ?? []).filter((k) => k.until > W.now).map((k) => k.kind);
// lvl 1: three days of bruises; 2: a night at home, a limp; 3: the infirmary for two weeks or a month; 4: dead
export function harm(W, D, p, lvl, e, bed = 14) { const h = (W.hurt[p] ??= { lvl: 0, until: 0, marks: [], times: [] }); const days = [0, 3, 6, bed, 9999][lvl]; h.lvl = Math.max(state(W, p), lvl); h.until = Math.max(h.until, W.now + days * DAY); h.times = h.times.filter((t) => W.now - t < 7 * DAY); h.times.push(W.now); h.by = e; h.marks.push({ kind: ['', 'bruises', 'a limp', 'a stick', ''][lvl], until: W.now + [0, 3, 6, 40, 0][lvl] * DAY }); use(W, 'body.harm'); use(W, 'body.lvl' + lvl); if (lvl < 4) { let z = chance(W, `part|${p}|${e}`), at = D.fight.part.at(-1)[0]; for (const [k, s] of D.fight.part) { if (z < s) { at = k; break; } z -= s; } h.part = at; h.partTill = W.now + [0, 3, 6, 20][lvl] * DAY; use(W, 'body.part.' + at.replace('the ', '')); } if (p === D.roles.me) use(W, 'body.marks'); if (h.marks.length > 6) h.marks.shift();
  W.downed?.(W, D, p, lvl, e); if (p !== D.roles.me) { if (lvl === 4) keep(W, D, p, D.roles.infirmary, 99999 * DAY, 'dead'); else if (lvl === 3) { keep(W, D, p, D.roles.infirmary, bed * DAY, 'in the infirmary'); plan(W, W.now + bed * DAY, 'body.out', { key: p, who: p, e }); } else if (lvl === 2) keep(W, D, p, D.people[p].home, 18 * 60, 'at home, hurt'); } return h; }
export const mend = (W, p) => { const h = W.hurt[p]; if (!h) return; h.until = Math.min(h.until, W.now + DAY); h.marks = h.marks.filter((k) => k.kind !== 'bruises' && k.kind !== 'a cut'); use(W, 'body.mend'); };
export const beatings = (W, p, days = 7) => (W.hurt[p]?.times ?? []).filter((t) => W.now - t < days * DAY).length;
