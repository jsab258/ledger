// Does the truth program see a lie? node check/planted.mjs: twenty-three lies, one to a life, each put in on the tenth day, and each must be found.
import { loadTown } from '../load.mjs'; import { truth } from './truth.mjs';
import { where, keep } from '../rules/people.js'; import { note, promise } from '../rules/record.js'; import { learn, deed } from '../rules/memory.js'; import { set } from '../rules/me.js'; import { like, scare } from '../rules/bonds.js'; import { touched } from './fits.mjs';
const D = loadTown(), me = D.roles.me, base = { r: 'plant', k: 'plant', b: ['row:number:meal'] }, far = (at) => D.ids.map((p) => D.people[p].home).concat(Object.keys(D.place)).find((a) => D.place[a]?.xy && D.place[at]?.xy && Math.hypot(D.place[a].xy[0] - D.place[at].xy[0], D.place[a].xy[1] - D.place[at].xy[1]) > 300);
const someone = (W, n = 0) => D.ids.filter((p) => p !== me && where(W, D, p).at && !where(W, D, p).kept && !W.along[p])[n], mine = (W) => Object.keys(W.deeds).find((d) => W.deeds[d].by === me) ?? deed(W, { k: 'window', by: me, on: null, at: D.roles.rank_home, sev: 0.3, lvl: 1, e: base.b[0] });
const LIES = {
  'named where he was not': (W) => { const p = someone(W); note(W, { ...base, who: p, at: far(where(W, D, p).at) }); },
  'in two places': (W) => { const p = someone(W), at = where(W, D, p).at; note(W, { ...base, who: p, at }); keep(W, D, p, at, 0, 'x'); W.kept[p].at(-1).at = far(at); W.kept[p].at(-1).from = W.now; W.kept[p].at(-1).to = W.now + 30; note(W, { ...base, k: 'plant2', who: p, at: far(at) }); },
  'told by one who did not know': (W) => { const d = mine(W), p = D.ids.filter((q) => q !== me && !(W.holds[q] ?? []).some((h) => h.d === d)); learn(W, D, p[0], { d, how: 'told', from: p[1], at: null, sure: 1, who: 4 }); },
  'saw it from too far': (W) => { const x = W.deeds[mine(W)], p = D.ids.find((q) => q !== me && where(W, D, q).at && D.place[where(W, D, q).at].xy && Math.hypot(D.place[where(W, D, q).at].xy[0] - D.place[x.at].xy[0], D.place[where(W, D, q).at].xy[1] - D.place[x.at].xy[1]) > 200 && !(W.holds[q] ?? []).some((h) => h.d === x.id)); learn(W, D, p, { d: x.id, how: 'saw', from: p, at: where(W, D, p).at, sure: 1, who: 4 }); },
  'acts on what he does not hold': (W) => { const d = mine(W), p = D.ids.find((q) => q !== me && W.deeds[d].on !== q && !(W.holds[q] ?? []).some((h) => h.d === d)); note(W, { ...base, who: p, at: null, n: { deed: d } }); },
  'the entry says one sum and moves another': (W) => { note(W, { ...base, who: me, n: { pence: 500, pay: [['tin', 'town', 300]] } }); W.money.tin -= 300; W.money.town += 300; },
  'the purse and the record disagree': (W) => { W.money.tin += 100; W.money.town -= 100; },
  'set for an hour and nothing came': (W) => { const p = someone(W); promise(W, { at: W.now + 600, what: 'plant', who: p, run: 'people.nothing', from: base.b[0] }); W.agenda = W.agenda.filter((e) => e.run !== 'people.nothing'); },
  'no cause': (W) => { note(W, { ...base, who: me, b: [] }); },
  'a cause that is nowhere': (W) => { note(W, { ...base, who: me, b: ['12.nothing.nobody.'] }); },
  // in hours that have gone by: those still to come may be cut away again
  'a gap in his hours': (W) => { const s = W.me.segs, i = s.findLastIndex((z) => z.b <= W.now && z.b - z.a > 8); s[i].b -= 4; },
  // the critic's: he put these in, and the program of that day let them pass
  'feels what nothing brought him': (W) => { const e = W.log.find((x) => x.k === 'deed.done')?.id ?? W.log[3].id; for (const p of D.ids) if (p !== me) like(W, p, -0.6, e, true); },
  'afraid of him for nothing': (W) => { for (const p of D.ids) if (p !== me) scare(W, D, p, 0.8); },
  'a cause that cannot bring this': (W) => { for (const e of W.log) if (e.m > 8 * 1440 && e.m < 9 * 1440) e.b = [W.log[0].id]; },
  'somebody paid what he had not': (W) => { const p = 'p:' + someone(W, 9); note(W, { ...base, k: 'paid', who: me, at: null, n: { pence: 500000, pay: [[p, 'pocket', 500000]] } }); W.money[p] -= 500000; W.money.pocket += 500000; },
  'speaks to him from where he is not': (W) => { const he = W.me.where.at ?? W.me.where.to, xy = (a) => D.place[a]?.xy, l = D.ids.filter((q) => { const z = where(W, D, q).at; return q !== me && z && z !== he && (xy(z) && xy(he) ? Math.hypot(xy(z)[0] - xy(he)[0], xy(z)[1] - xy(he)[1]) > 200 : D.place[z].off && !xy(z)); }), p = l.find((q) => where(W, D, q).act === 'asleep') ?? l[0]; /* somebody who is more than two hundred metres away, or out of the town: whoever sits next door would be no lie */ W.ask = { kind: 'favour', who: p, at: W.me.where.at, a: {}, opts: [{ id: 'x', f: {} }] }; },
  'a kind of thing no rule brings': (W) => { note(W, { ...base, k: 'dies.of.it', who: null, to: me, v: 3 }); },
  // the right sort of cause, but another man's
  'a cause that has nothing to do with it': (W) => { const at = Object.fromEntries(W.log.map((e) => [e.id, e])); let n = 0; for (const e of W.log) { if (e.m < 6 * 1440 || n > 9) continue; const z0 = at[e.b[0]]; if (!z0) continue; const t = touched(W, D, e), z = W.log.find((x) => x.k === z0.k && x.m <= e.m && x.id !== e.id && ![...touched(W, D, x)].some((q) => t.has(q))); if (z) { e.b = [z.id]; n++; } } },
  'a car earned with nobody in it': (W) => { note(W, { r: 'firm.takings', k: 'takings', who: someone(W), to: me, at: undefined, n: { car: 'car nine', takes: 2000, half: 1000, cost: 0, hours: 10, pay: [['town', 'tin', 1000]] }, b: ['row:tune:econ.driver_share'], v: 0 }); W.money.town -= 1000; W.money.tin += 1000; },
  'one man, two seats': (W) => { W.firm.cars.push({ ...W.firm.cars.find((c) => c.day || c.night), id: 'car nine' }); },
  'the dead feel': (W) => { const p = D.ids[7], e = W.log[5].id; W.dead[p] = { m: W.now - 3000, by: null, e, d: null, at: D.people[p].home }; W.regard[p] = 0.9; W.liked?.(p, 0.5, e); },
  'he is dead': (W) => { W.dead[me] = { m: W.now, by: null, e: base.b[0], d: null, at: null }; },
  'the dead act': (W) => { const p = someone(W, 5); W.dead[p] = { m: W.now - 500, by: null, e: base.b[0], d: null, at: where(W, D, p).at }; note(W, { ...base, who: p, at: null }); },
};
let miss = 0; for (const [k, f] of Object.entries(LIES)) { let done = false; const r = truth(D, 3, 'ordinary', { where, max: 2, plant: (W) => { if (done || W.now < 10 * 1440 + 700 || W.ask) return; done = true; f(W); } }), ok = done && !!r.bad[k]; if (!ok) miss++; console.log(`${ok ? 'found ' : 'MISSED'} ${k}: ${r.bad[k]?.ex[0] ?? Object.keys(r.bad).join(', ')}`.slice(0, 190)); }
console.log(`${Object.keys(LIES).length - miss} of ${Object.keys(LIES).length} planted lies found`); process.exit(miss ? 1 : 0);
