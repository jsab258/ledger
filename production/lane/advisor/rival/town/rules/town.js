// The loop. The town runs on its agenda; he runs on his steps. Whenever he is free, or something is put to him, the town
// stops and asks, and nothing moves until an answer comes. begin, next, answer: the same three for a player and for a robot.
// Owns: choices, tried, over, seed, off, without, eyes.
import * as R from './record.js';
import * as P from './people.js';
import * as Bonds from './bonds.js';
import * as Purse from './purse.js';
import * as Mem from './memory.js';
import * as Body from './body.js';
import * as Me from './me.js';
import * as Fares from './fares.js';
import * as Life from './life.js';
import { DAY, dayOf } from './time.js';
import { minutes, shutFor } from './map.js';
import { pack, unpack } from './pack.js';
import { EXTRA } from './groups.js';
import * as On from './on.js';
const MODS = [Mem, Fares, Life, ...EXTRA], RUN = {}, DO = {}, ANSWER = {}, OFFERS = [], DAILY = [];
// two groups that answer to the same word would silently undo each other: that is refused at the door
const join = (all, more, what) => { for (const k in more ?? {}) { if (all[k] && all[k] !== more[k]) throw new Error(`two rules for one ${what}: ${k}`); all[k] = more[k]; } };
for (const m of MODS) { join(RUN, m.RUN, 'run'); join(DO, m.DO, 'do'); join(ANSWER, m.ANSWER, 'answer'); OFFERS.push(...(m.OFFERS ?? [])); }
for (const m of [...MODS]) if (m.settleDay) DAILY.push(m.settleDay); DAILY.push(Purse.settleDay); const WAITS = MODS.map((m) => m.waits).filter(Boolean);
const END = 49 * DAY;
// what a life carries besides its state: a few ways in for rule files that must not know each other
const wire = (W, D) => { const q = Fares.question(D), def = (k, v) => Object.defineProperty(W, k, { value: v, enumerable: false, configurable: true, writable: true }); def('ask0', (w, a, e, p) => q(w, a, e, p, W)); def('nextWord', (w) => nextWord(w)); def('mustBe', (w) => mustBe(w)); def('etaTo', (w, place) => Me.eta(w, D, place)); def('anew', (w, p, from) => P.anew(w, D, p, from)); def('debtOf', (w, d) => Purse.owe(w, d)); const mine = new Set(); for (const m of EXTRA) for (const k in m.WIRE ?? {}) { if (mine.has(k)) throw new Error('two rules for one wire: ' + k); mine.add(k); def(k, m.WIRE[k]); } };
export function begin(D, seed, o = {}) {
  const W = { seed, off: o.off ?? [], without: o.without ?? null, over: false, choices: [], tried: {} }; On.set(W, o.on ?? D.on); const m0 = o.from ?? 9 * 60 + 10; R.start(W, m0); P.start(W, D); Bonds.start(W, D); Purse.start(W, D); Mem.start(W, D); Body.start(W, D); Me.start(W, D); Fares.start(W, D); for (const m of EXTRA) m.start?.(W, D); wire(W, D);
  R.plan(W, W.now + 20, 'memory.talk', { key: 'talk' }); R.plan(W, DAY - 1, 'town.day', { key: 'day' }); Purse.first(W, D); for (const m of EXTRA) m.first?.(W, D); if (['why', 'face', 'book'].some((k) => On.on(W, k))) W.eyes = 0; return W;
}
RUN['town.day'] = (W, D) => { for (const f of DAILY) f(W, D); Bonds.settle(W); if (W.now + DAY < END) R.plan(W, W.now + DAY, 'town.day', { key: 'day' }); };
// the next hour he has given his word for
const nextWord = (W) => { let m = END + 600; for (const id in W.dues) { const d = W.dues[id]; if (!d.asks || d.by || !W.me.keeps[id] || d.at < W.now) continue; const t = d.at - (d.place && W.me.where.at ? W.etaTo(W, d.place) : 0); if (t < m) m = t; } return m; };
// the same hour with its place: whoever plans something longer must be able to be there in time
const mustBe = (W) => { let b = null; for (const id in W.dues) { const d = W.dues[id]; if (d.asks && !d.by && W.me.keeps[id] && d.place && d.at >= W.now && (!b || d.at < b.at)) b = d; } return b; };
// whatever he is at, he breaks it off when the next step would make him late for an hour he gave his word for
function pressed(W, D, s) { if (s.run || !W.me.where.at) return null; const m = mustBe(W); if (!m || m.at - W.now > 10 * 60 || s.go === m.place) return null; const at = W.me.where.at, r = s.go ? Me.route(W, D, s.go, s.how) : { by: 'foot', mins: s.stay ?? 0 }, to = s.go ?? at; if (W.on && s.go && !s.how && r.by === 'foot') { const w = Me.eta(W, D, s.go); if (w < r.mins) { r.mins = w; r.by = 'car'; } } const back = to === m.place ? 0 : s.go ? (r.by === 'car' ? minutes(D, to, m.place, 'car') : Math.min(minutes(D, to, m.place), 16 + minutes(D, to, m.place, 'car'))) : Me.eta(W, D, m.place); return W.now + r.mins + back + 4 > m.at ? m : null; }
// he gave his word while he stood waiting for fares or for nothing: the wait ends in time for the hour (in the new town only)
const WAITING = /^(waits on the (rank|radio)|about the street|stands about)$/;
function makesRoom(W, D) { const w = W.me.where; if (!W.on || W.ask || W.me.until <= W.now + 1 || !w.at || !WAITING.test(w.act ?? '') || Me.held(W)) return; const m = mustBe(W); if (!m) return; const z = W.me.segs.at(-1), to = z.at ?? z.to, way = to === m.place ? 0 : minutes(D, to, m.place, W.me.nocar ? undefined : 'car'); if (W.me.until + way + 4 <= m.at) return; R.use(W, 'me.makesroom'); Me.until(W, m.at - Me.eta(W, D, m.place) - 6); }
// the kind of thing an answer is, whoever and wherever it is about: what he has tried of the town so far is counted by it
export const wayOf = (ask, o) => (ask.kind === 'free' ? `${o.do}:${o.a?.id ?? o.a?.row ?? o.a?.kit ?? ''}` : `${ask.kind}:${o.id.split(':')[0]}`);
// what he has tried of his own accord he does not try again the same half day; only the round of the day comes back at once
const ROUND = new Set(['fares.work', 'wheel.rank', 'heads.keep', 'life.wait', 'life.sleep', 'life.eat', 'things.fence']);
const tried = (W, id) => { const c = W.choices; for (let i = c.length - 1; i >= 0 && W.now - c[i][0] < 480; i--) if (c[i][1] === 'free' && c[i][2] === id) return true; return false; };
// what he could not finish before the next hour he gave his word for is not put to him (in the new town only)
function fits(W, D, o, m) { if (!m || ROUND.has(o.do)) return true; const a = o.a ?? {}, p = a.at ?? a.place ?? (D.people[a.p ?? a.q] ? P.where(W, D, a.p ?? a.q).at : null); if (!D.place[p]) return true; const back = p === m.place ? 0 : Math.min(minutes(D, p, m.place), (W.me.nocar ? 1e4 : 0) + minutes(D, p, m.place, 'car')); return W.now + Me.eta(W, D, p) + (W.weeks ? Math.ceil(back * 1.12) + 20 : back + 9) <= m.at; }
export function offers(W, D) { const l = [], m = W.on ? mustBe(W) : null; for (const f of OFFERS) for (const o of f(W, D)) if ((ROUND.has(o.do) || !tried(W, o.id)) && fits(W, D, o, m)) l.push(o); return W.shade?.(W, D, l) ?? l; }
const react = (W, D) => { for (const m of EXTRA) if (m.heard) for (const [p, d] of W.freshNow) m.heard(W, D, p, d); };
// some rules look at everything that has been written down, once and in its order; what they write themselves goes by them too
const SEES = EXTRA.map((m) => m.sees).filter(Boolean);
function settleFresh(W, D) { for (let n = 0; n < 9; n++) { let k = 0; while (W.fresh.length && k++ < 20) { Object.defineProperty(W, 'freshNow', { value: Mem.takeFresh(W), enumerable: false, configurable: true }); react(W, D); } if (W.eyes === undefined || W.eyes >= W.log.length) return; for (let g = 0; W.eyes < W.log.length && g < 500; g++) { const e = W.log[W.eyes++]; for (const f of SEES) f(W, D, e); } } }
// the town runs on by itself up to a minute while he is somewhere it cannot reach; what is held back is not acted on until later
export function alongside(W, D, until, later, kept) { shutFor(W.street2?.shut); for (let ev; (ev = R.nextEvent(W)) && ev.at <= until;) { R.takeEvent(W); R.setNow(W, Math.max(W.now, ev.at)); Me.arrive(W); RUN[ev.run](W, D, ev.a); const l = Mem.takeFresh(W); kept.push(...l.filter(later)); Mem.refresh(W, l.filter((x) => !later(x))); settleFresh(W, D); W.watch?.(W); } R.setNow(W, Math.max(W.now, until)); Me.arrive(W); }
// whoever expects him sees his lamps at the corner, and waits
const STAYS = new Set(['evening', 'ride', 'visit', 'job', 'the favour', 'court', 'questions', 'hearing']); // the bench takes another one first when he is on the stairs already
function waitsYet(W, ev) {
  const d = W.weeks && ev.a?.due ? W.dues[ev.a.due] : null; if (!d || d.by || !STAYS.has(d.what)) return false;
  if (d.late === undefined) { if (ev.at !== d.at || !d.asks || !d.place || W.me.keeps[d.id] === false || !Me.coming(W, d.place, 20)) return false; R.lateBy(W, d.id, W.me.where.arrive + 1); } else if (ev.at !== d.late) return false;
  R.plan(W, d.at, ev.run, ev.a); return true;
}
// run on until something is asked; null means the seven weeks are over
export function next(W, D) {
  shutFor(W.street2?.shut);
  for (let guard = 0; guard < 200000; guard++) {
    if (W.ask) { W.minds?.(W, D, W.ask); return W.ask; } if (W.over) return null; const ev = R.nextEvent(W), t = Math.min(ev ? ev.at : 1e12, W.me.until); if (t >= END) { R.setNow(W, END); W.over = true; for (const m of EXTRA) m.last?.(W, D); return null; }
    if (ev && ev.at <= W.me.until) { R.takeEvent(W); R.setNow(W, Math.max(W.now, ev.at)); Me.arrive(W); if (waitsYet(W, ev)) continue; const f = RUN[ev.run]; if (!f) throw new Error('no rule for ' + ev.run); f(W, D, ev.a); settleFresh(W, D); W.watch?.(W, ev); continue; }
    R.setNow(W, Math.max(W.now, W.me.until)); Me.arrive(W); const s = Me.nextStep(W);
    if (s) { const m = s.must ? null : pressed(W, D, s); if (m) { R.use(W, 'me.breaksoff'); if (W.on && (s.run || W.me.steps.some((q) => q.run))) R.note(W, { r: 'me.breaksoff', k: 'breaks.off', who: D.roles.me, to: m.who === D.roles.me ? m.to : m.who, at: W.me.where.at, n: { hour: m.at, place: m.place, ...(W.weeks && W.me.where.at === m.place ? { off: true } : {}) }, b: [m.from], v: 1 }); Me.clearSteps(W); Me.steps(W, [{ go: m.place, must: true }, { run: 'heads.hold', a: { at: m.at } }]); continue; } if (s.go) { const w = s.how || W.me.lift ? 0 : Me.fetch(W, D, s.go); if (w) { Me.stay(W, w, 'waits for the car'); Me.brought(W); Me.first(W, s); } else Me.go(W, D, s.go, s.how); } else if (s.stay != null) Me.stay(W, s.stay, s.why); else if (s.run) { RUN[s.run](W, D, s.a ?? {}); settleFresh(W, D); } continue; }
    if (W.me.plan) { RUN[W.me.plan.do](W, D); if (W.me.until > W.now || W.me.steps.length || W.ask) continue; if (W.me.plan) { const n = R.nextEvent(W); if (n && n.at <= W.now) continue; } }
    if (R.nextEvent(W)?.at <= W.now) continue;
    if (WAITS.some((f) => f(W, D))) continue;
    // somebody who keeps choosing what takes no time stands about for five minutes
    const c = W.choices, k = c.length; if (k > 9 && c[k - 9][0] === Math.round(W.now) && c[k - 9][1] === 'free') { Me.stay(W, 5, 'stands about'); continue; }
    Mem.faceAgain(W, D); settleFresh(W, D); if (Life.weary(W, D)) continue; R.put(W, { kind: 'free', at: W.me.where.at, opts: offers(W, D) });
  }
  throw new Error(`the loop turns without end at ${dayOf(W.now)} ${W.now}`);
}
export function answer(W, D, id) {
  shutFor(W.street2?.shut);
  const ask = W.ask, o = ask.opts.find((x) => x.id === id); if (!o) throw new Error(`no such answer: ${id} to ${ask.kind}`); R.put(W, null); let key = `choice:${Math.round(W.now)}.${ask.kind}.${id}`; W.choices.push([Math.round(W.now), ask.kind, id]); W.chose?.(W, D, ask, o, key);
  const t = wayOf(ask, o); W.tried[t] = (W.tried[t] ?? 0) + 1; if (ask.kind === 'free') { DO[o.do](W, D, o.a, key); } else { const f = ANSWER[ask.kind]; if (!f) throw new Error('nobody takes the answer to ' + ask.kind); f(W, D, ask, o, key); } settleFresh(W, D); makesRoom(W, D); return W;
}
export const save = (W) => pack(W);
export const load = (D, text) => { const W = unpack(text); wire(W, D); return W; };
export { nextWord, END, RUN };
