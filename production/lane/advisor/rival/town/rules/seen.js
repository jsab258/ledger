// What people know shows before a word is said, on one ladder: notice, watch, comment, avoid, refuse, confront. The step fits
// what that person holds; whoever holds nothing shows only how he stands to him. He can answer a look. Here too: who warns
// him off private ground, and the one camcorder that remembers what its owner pointed it at.
// Owns: shown, tapes, warned, manners.
import { DAY, dayOf, minOf, wday, light } from './time.js';
import { metres, outdoors, isOpen } from './map.js';
import { note, use, chance, plan, put } from './record.js';
import { where, alive, asleep, street } from './people.js';
import { like, scare, calm, refuses, tie, stands } from './bonds.js';
import * as M from './memory.js';
import * as Me from './me.js';
// how far it goes; who has been answered once on a step is not asked about again until it goes further
const LADDER = ['notice', 'watch', 'comment', 'avoid', 'refuse', 'confront'];
export const start = (W) => { W.shown = {}; W.tapes = []; W.warned = {}; W.manners = -1; };
export const first = (W) => { plan(W, W.now + 33, 'seen.look', { key: 'look' }); };
const near = (W, D, p, at) => { const w = where(W, D, p); return alive(W, p) && w.at && !w.kept && !w.side && !asleep(W, D, p) && (w.at === at || (outdoors(D, at) && outdoors(D, w.at) && metres(D, w.at, at) <= 25)); };
// what somebody has settled with him is settled: it is not held up to him again
const peace = (W, D, p, d) => Object.values(W.matters).some((q) => q.by === p && q.on === D.roles.me && !q.open && q.d.includes(d));
// has asked him to come, and the hour is still ahead
const waits = (W, p) => Object.values(W.dues).some((d) => !d.by && d.asks && (d.who === p || d.to === p) && d.at > W.now && d.at - W.now < DAY);
// the step a person shows, and what it is about; null when there is nothing to show
export function step(W, D, p) {
  const me = D.roles.me, t = D.people[p].temper, h = (W.holds[p] ?? []).filter((q) => { const x = W.deeds[q.d]; return x.by === me && q.how !== 'did' && !q.hush && q.who >= 2 && W.now - x.m < 21 * DAY && W.now - x.m > 90 && !peace(W, D, p, q.d) && !(W.face && (!W.mayRaise(W, D, p, q.d) || W.comesWith(W, D, p, q.d))) && !(W.weeks && x.on !== p && W.regard[p] >= 0 && W.friend?.told?.[p]?.includes(q.d)); }).sort((a, b) => W.deeds[b.d].sev * b.sure * b.who - W.deeds[a.d].sev * a.sure * a.who || (a.d < b.d ? -1 : 1))[0]; if (refuses(W, p)) return { step: 'refuse', d: h?.d }; if (!h) return null;
  const x = W.deeds[h.d], told = !['saw', 'felt'].includes(h.how), hurt = x.on === p || tie(D, p, x.on) >= 0.6; if (h.who === 2 || (told && h.sure < 0.5)) return { step: 'notice', d: h.d };
  if (!told && hurt && t.nerve >= 0.6 && W.regard[p] < 0.25) return { step: 'confront', d: h.d }; if (!hurt && (W.regard[p] >= 0.45 || W.crew?.men[p])) return { step: t.mouth >= 0.6 ? 'comment' : 'notice', d: h.d }; if ((W.fear[p] >= 0.3 || (t.nerve < 0.35 && x.sev >= 0.35)) && !(W.face && waits(W, p))) return { step: 'avoid', d: h.d }; if (t.mouth >= 0.6) return { step: 'comment', d: h.d }; return { step: told ? 'notice' : 'watch', d: h.d };
}
// how he is met by those who hold nothing against him, by what they think of him and by his name in the town
export function greeting(W, D, p) { const r = W.regard[p], f = W.fear[p], g = W.name?.rung ?? 1; if (!W.knows[p]) return null; if (f >= 0.4) return 'goes quiet'; if (r < 0.05) return 'looks through him'; if (r >= 0.55) return g >= 3 ? 'holds the door' : 'a good word'; if (r >= 0.3) return g >= 2 ? 'says his name' : 'a nod'; return null; }
// two who have only just had to do with one another do not begin again with a look
const justSpoke = (W, D, p) => { const me = D.roles.me; for (let i = W.log.length - 1; i >= 0 && W.log[i].m > W.now - 30; i--) { const e = W.log[i]; if ((e.v ?? 0) >= 1 && e.r !== 'seen.shows' && ((e.who === p && e.to === me) || (e.who === me && e.to === p))) return true; } return false; };
export const RUN = {
  'seen.look': (W, D) => {
    plan(W, W.now + 20, 'seen.look', { key: 'look' }); const w = W.me.where, at = w.at; if (!at || W.ask || w.act === 'asleep' || Me.held(W) || D.place[at].off) return; let k = 0;
    if (outdoors(D, at) && light(D, W.now, at) >= 0.65 && (W.law?.stage ?? 0) >= 1 && street(W, D, at) >= 5) use(W, 'seen.street');
    for (const p of D.ids) { if (k >= 2 || (W.shown[p] && W.now - W.shown[p].m < 20 * 60) || D.roles.officers.includes(p) || !near(W, D, p, at)) continue; const s = step(W, D, p), was = W.on ? W.shown[p]?.asked : null; if (!s) { const g = greeting(W, D, p); if (!g) continue; W.shown[p] = { m: W.now, step: g, d: null }; if (was) W.shown[p].asked = was; use(W, 'seen.greets'); if (chance(W, `greet|${p}|${dayOf(W.now)}`) < 0.3) { note(W, { r: 'seen.greets', k: 'greets', who: p, to: D.roles.me, at: where(W, D, p).at, n: { how: g, stands: stands(W, p) }, b: [W.close[p]?.at(-1)?.[2] ?? 'row:number:regard'], v: 0 }); k++; } continue; }
      W.shown[p] = { m: W.now, step: s.step, d: s.d ?? null }; if (was) W.shown[p].asked = was; k++; use(W, 'seen.' + s.step); const e = note(W, { r: 'seen.shows', k: 'shows', who: p, to: D.roles.me, at: where(W, D, p).at, n: { step: s.step, deed: s.d }, knows: s.d ? [s.d] : undefined, b: [W.deeds[s.d]?.e ?? W.shut[p]?.why], v: ['notice', 'watch'].includes(s.step) ? 0 : 1 });
      if (s.step === 'comment') { const h = M.has(W, p, s.d), q = D.ids.find((z) => z !== p && near(W, D, z, at) && !M.has(W, z, s.d) && !D.roles.officers.includes(z)); if (h && q) { M.learn(W, D, q, { d: s.d, how: 'told', from: p, at, sure: h.sure * 0.75, who: h.who, hop: h.hop + 1, e }); use(W, 'seen.overheard'); } }
      const m = W.mustBe(W); if (W.manners !== dayOf(W.now) && !W.ask && !(W.weeks && justSpoke(W, D, p)) && !W.me.steps.length && !W.me.plan && ['watch', 'comment', 'confront', 'avoid'].includes(s.step) && !(m && m.at - W.now < 60) && !(was && W.now - was.m < 10 * DAY && LADDER.indexOf(s.step) <= LADDER.indexOf(was.step))) { W.manners = dayOf(W.now); if (W.on) W.shown[p].asked = { m: W.now, step: s.step }; put(W, { kind: 'look', who: p, at, a: { ...s, e }, opts: [{ id: 'a nod', f: { warm: 0.01, tag: 'open' } }, { id: 'holds the look', f: { risk: 0.03, heat: 0.05, warm: -0.02, tag: 'bold' } }, { id: 'calls after them', f: { know: 1, mins: 5, risk: 0.02, tag: 'sly' } }, ...(s.step === 'confront' ? [{ id: 'a hand on the shoulder', f: { hurt: 0.05, heat: 0.15, warm: -0.05, tag: 'violent' } }] : []), { id: 'looks at his shoes', f: { risk: -0.01, tag: 'mild' } }] }); return; } }
  },
  // the owner of the camcorder plays his tape in the evening, and whoever sits with him sees it too
  'seen.plays': (W, D, a) => { const t = W.tapes.find((q) => q.d === a.d), p = D.world.camcorder.owner; if (!t || t.seen || !alive(W, p)) return; t.seen = W.now; const w = where(W, D, p), e = note(W, { r: 'seen.tape', k: 'plays.tape', who: p, at: w.at ?? null, n: { deed: a.d }, knows: [a.d], b: [a.e], v: 1 }); use(W, 'seen.tape'); for (const q of [p, ...D.ids.filter((z) => z !== p && w.at && where(W, D, z).at === w.at && !asleep(W, D, z)).slice(0, 2)]) M.learn(W, D, q, { d: a.d, how: 'saw', from: p, at: w.at ?? null, sure: 0.9, who: W.deeds[a.d].by === D.roles.me ? (W.knows[q] ? 4 : 3) : 4, e }); },
};
export const WIRE = {
  // did the camcorder run there, and was there light enough
  taped: (W, D, d, e) => { const x = W.deeds[d], c = D.world.camcorder, m = minOf(W.now); if (!outdoors(D, x.at) && !c.runs.some((r) => r.at.includes(x.at))) return; const r = c.runs.find((q) => q.days.includes(wday(W.now)) && m >= q.a && m <= q.b && q.at.some((z) => metres(D, z, x.at) <= 30)); if (!r || !alive(W, c.owner) || light(D, W.now, x.at) < 0.5 || chance(W, `tape|${d}`) > 0.6) return; W.tapes.push({ d, m: W.now, seen: null }); use(W, 'seen.camcorder'); plan(W, dayOf(W.now) * DAY + Math.max(c.plays_at, m + 60), 'seen.plays', { key: d, d, e }); },
  // private ground after hours: whoever lives by it warns, warns again, and then sends for somebody. Forbidden ground skips the first.
  warnsOff: (W, D, at) => { const p0 = D.place[at]; if (p0.access === 'public' || isOpen(D, at, W.now)) return 0; const l = D.ids.filter((p) => p !== D.roles.me && alive(W, p) && !asleep(W, D, p) && !where(W, D, p).kept && where(W, D, p).at && metres(D, where(W, D, p).at, at) <= 40 && (p === p0.owner || tie(D, p, p0.owner ?? '') > 0 || D.people[p].temper.law >= 0.6)); if (!l.length) return 0; const p = l[0], n = (W.warned[at] = (W.warned[at] ?? (D.world.forbidden.includes(at) ? 1 : 0)) + 1), e = note(W, { r: 'seen.trespass', k: 'warns.off', who: p, to: D.roles.me, at: where(W, D, p).at, n: { times: Math.min(3, n), place: at }, b: ['row:number:trespass'], v: 1 }); use(W, 'seen.trespass'); if (n >= 2) like(W, p, -0.04, e); return Math.min(3, n); },
};
// from whom he has it, when he is asked: he was there, somebody told him, or it is what they say
const whence = (W, D, p, d) => { const h = M.has(W, p, d); if (!h) return {}; return h.how === 'saw' ? { way: 'saw' } : h.from === D.roles.me ? { way: 'himself' } : D.people[h.from] && h.from !== p ? { way: 'from', of: h.from } : { way: 'street' }; };
export const ANSWER = { look: (W, D, ask, o, b) => { const p = ask.who, me = D.roles.me, a = ask.a, t = D.people[p].temper, base = { r: 'seen.manners', k: 'looks.back', who: me, to: p, at: ask.at, n: { how: o.id }, b: [a.e, b], v: 1 }; use(W, 'seen.manners');
  if (o.id === 'a nod') { const e = note(W, { ...base, v: 0 }); if (W.regard[p] >= 0.1) like(W, p, 0.012, e); return; }
  if (o.id === 'holds the look') { const e = note(W, base); scare(W, D, p, 0.14); like(W, p, -0.03, e); if (W.fear[p] >= 0.45 && a.d) { M.hush(W, p, a.d, e); note(W, { r: 'seen.manners', k: 'thinks.better', who: p, to: me, at: where(W, D, p).at, n: { deed: a.d }, b: [e], v: 1 }); } return; }
  if (o.id === 'looks at his shoes') { note(W, { ...base, k: 'backs.down' }); calm(W, p, 0.04); use(W, 'seen.backsdown'); return; }
  if (o.id === 'a hand on the shoulder') { const e = note(W, base); W.newDeed?.(W, D, { k: 'shove', by: me, on: p, at: ask.at, sev: 0.15, e, quiet: 0.2 }); scare(W, D, p, 0.12); like(W, p, -0.08, e); use(W, 'seen.shove'); return; }
  const e = note(W, base); Me.stay(W, 4, 'has a word'); use(W, 'seen.calls'); const says = a.d && t.nerve + (W.regard[p] > 0.3 ? 0.2 : 0) >= 0.5; note(W, { r: 'seen.manners', k: says ? 'says.it' : 'says.nothing', who: p, to: me, at: where(W, D, p).at, n: { deed: says ? a.d : undefined, ...(says && W.weeks ? whence(W, D, p, a.d) : {}) }, b: [e], v: 1 }); if (says) M.heardOf(W, a.d, p); else like(W, p, -0.01, e); } };
