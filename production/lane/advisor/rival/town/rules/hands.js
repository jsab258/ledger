// What comes after the last blow: a man lies there and he stands over him. Pockets, one more, the water, a hand up, or away.
// And the other way round: men who rob for a living turn out his pockets.
// Owns: hands.
import { DAY, minOf } from './time.js';
import { metres, outdoors } from './map.js';
import { note, use, chance, put } from './record.js';
import { where, alive } from './people.js';
import { move } from './purse.js';
import { like, scare, kin } from './bonds.js';
import * as M from './memory.js';
import * as Me from './me.js';
import * as B from './body.js';
import * as T from './things.js';
export const start = (W) => { W.hands = { water: 0, searched: [], robbed: 0 }; };
const QUAY = 30, quay = (D, at) => outdoors(D, at) && D.roles.water.some((w) => metres(D, w, at) <= QUAY);
// what a man carries fits what he is
const carriesOf = (W, D, p) => { const o = D.people[p], n = Math.round((300 + chance(W, `pocket|${p}|${Math.floor(W.now / DAY)}`) * 1700) / 50) * 50; return { pence: Math.min(n, Math.max(0, W.money['p:' + p] ?? 0)), thing: D.roles.officers.includes(p) ? 'a pocketbook' : o.kind === 'rival_man' ? 'a folded list' : o.kind === 'regular' && chance(W, `watch|${p}`) < 0.3 ? 'a wristwatch' : null }; };
export const WIRE = {
  // the fight is won and he is down
  down: (W, D, p, lvl, e, d) => { if (lvl < 2 || !alive(W, p) || p === D.roles.me || Me.held(W)) return; if (chance(W, `down|${d ?? p}|${Math.round(W.now)}`) < 0.35 && lvl < 3) return; Me.steps(W, [{ run: 'hands.over', a: { p, lvl, e, d, at: W.me.where.at } }]); },
  // he is down, and they are men who rob for a living: the paper money, and what he had in his hand
  robbedOf: (W, D, e, by) => { if (!by || D.roles.officers.includes(by)) return; const o = D.people[by]; if (!o || !(o.kind === 'rival_man' || D.n.muscle.includes(by))) return; const p = Math.floor(W.money.pocket / 500) * 500, q = W.money.dirty; if (p + q < 500) return; const x = move(W, { r: 'hands.robbed', k: 'turned.out', who: by, to: D.roles.me, at: where(W, D, by).at, n: { pence: p + q }, b: [e], v: 2 }, [['pocket', 'p:' + by, p], ['dirty', 'p:' + by, q]].filter((z) => z[2] > 0)); W.hands.robbed++; for (const t of T.held(W, D.roles.me).filter((z) => z.at === 'with him')) T.hand(W, t.id, by, x); use(W, 'hands.robbed'); },
};
export const RUN = { 'hands.over': (W, D, a) => { if (W.me.where.at !== a.at || Me.held(W) || !alive(W, a.p)) return; const c = carriesOf(W, D, a.p); put(W, { kind: 'down', who: a.p, at: a.at, a: { ...a, pence: c.pence, thing: c.thing }, opts: [{ id: 'leaves him there', f: { tag: 'plain' } }, { id: 'through his pockets', f: { gain: c.pence * 0.5, heat: 0.18, risk: 0.08, warm: -0.03, tag: 'deed' } }, ...(a.lvl < 3 && !D.roles.off_limits.includes(a.p) ? [{ id: 'once more', f: { heat: 0.35, hurt: 0, warm: -0.1, risk: 0.08, tag: 'cruel' } }] : []), ...(quay(D, a.at) ? [{ id: 'over the edge with him', f: { heat: 0.15, warm: -0.06, risk: 0.05, tag: 'bold' } }] : []), { id: 'a hand up', f: { warm: 0.06, mins: 3, tag: 'kind' } }] }); } };
export const ANSWER = { down: (W, D, ask, o, b) => { const a = ask.a, p = a.p, me = D.roles.me, base = { r: 'hands.after', k: 'over.him', who: me, to: p, at: a.at, n: { how: o.id, deed: a.d ?? undefined }, b: [a.e, b], v: 1 }; use(W, 'hands.over');
  if (o.id === 'leaves him there') return;
  if (o.id === 'a hand up') { const e = note(W, base); like(W, p, 0.1, e); if (a.d) M.markDeed(W, a.d, 'manner', (W.deeds[a.d]?.manner ?? 1) * 0.8); Me.stay(W, 3, 'gets him to his feet'); use(W, 'hands.handup'); return; }
  if (o.id === 'through his pockets') { const pays = a.pence > 0 ? [['p:' + p, 'dirty', a.pence]] : [], n = { ...base.n, pence: a.pence || undefined, thing: a.thing ?? undefined }, e = pays.length ? move(W, { ...base, k: 'empties.pockets', n, v: 2 }, pays) : note(W, { ...base, k: 'empties.pockets', n, v: 2 }); if (a.d) { M.markDeed(W, a.d, 'sev', Math.min(0.95, (W.deeds[a.d]?.sev ?? 0.4) + 0.12)); M.addTo(W, a.d, 'robbed', a.pence); } if (a.thing === 'a pocketbook') { W.readsBook?.(W, D, e); use(W, 'hands.pocketbook'); } if (a.thing === 'a folded list') { const k = W.firmOf?.(W, D, p); if (k) { W.readsList?.(W, D, k, e); use(W, 'hands.list'); } } if (a.thing === 'a wristwatch') T.add(W, { what: a.thing, worth: 1500, owner: p, d: a.d ?? null, by: me, at: 'with him' }); W.hands.searched.push([W.now, p, e]); like(W, p, -0.08, e); Me.stay(W, 1, 'kneels by him'); use(W, 'hands.search'); return; }
  if (o.id === 'over the edge with him') { const e = note(W, { ...base, k: 'puts.in.water', v: 2 }); W.hands.water++; scare(W, D, p, 0.25); like(W, p, -0.12, e); if (a.d) M.markDeed(W, a.d, 'wet', true); for (const q of D.ids) { const w = where(W, D, q); if (q !== p && w.at && alive(W, q) && outdoors(D, w.at) && metres(D, w.at, a.at) <= 60 && a.d) M.learn(W, D, q, { d: a.d, how: 'saw', from: q, at: w.at, sure: 0.8, who: W.knows[q] ? 4 : 3, e }); } note(W, { r: 'hands.water', k: 'climbs.out', who: p, at: where(W, D, p).at, n: { place: a.at }, b: [e], v: 1 }); use(W, 'hands.water'); return; }
  const e = note(W, { ...base, k: 'once.more', v: 2 }); use(W, 'hands.finish'); const lvl = Math.min(3, a.lvl + 1); W.harmed(W, D, p, lvl, e, null, a.d); if (a.d) { M.markDeed(W, a.d, 'sev', Math.min(0.97, (W.deeds[a.d]?.sev ?? 0.5) + 0.18)); M.markDeed(W, a.d, 'manner', 1.4); } scare(W, D, p, 0.35); for (const q of kin(D, p, 0.6)) like(W, q, -0.06, e); } };
export { minOf, B };
