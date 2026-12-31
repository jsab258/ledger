// The one left out answers. Whoever wanted an hour of him and did not get it does one of four things by the next evening: goes to somebody else, does it
// alone and badly, holds it against him, or lets him off. Which of them comes out of temper, of how badly it was needed, of how the two stand, and of
// whether he had given his word or had said no in time. He hears of it: from that one's own mouth, or from whoever was there.
// What the answers read like stands in data/left.json, and with each need in data/two.json.
// Owns: left.
import { DAY, dayOf, minOf } from './time.js';
import { metres } from './map.js';
import { note, use, chance, plan } from './record.js';
import { where, alive, asleep } from './people.js';
import { like, refuse, tie, refuses } from './bonds.js';
import { badName } from './fares.js';
import * as Me from './me.js';
import * as Th from './threads.js';
import { on } from './on.js';
import { inPlay } from './known.js';
const me0 = (D) => D.roles.me, T = (D, p) => D.people[p].temper;
export function start(W, D) { if (on(W, 'left')) W.left = { n: 0, list: {}, warm: {} }; }
const morning = (m) => { const x = minOf(m); return x < 445 ? m - x + 445 : x > 1395 ? m - x + DAY + 445 : m; };
// what the four weigh with this one: how badly it was needed, how it was said to him, and what he is like
function weighs(W, D, z) {
  const N = D.left.n, t = T(D, z.p), r = W.regard[z.p] ?? 0, c = (k) => N.luck * chance(W, `left|${z.id}|${k}`), can = z.hurt ? ['lets'] : z.can ?? ['else', 'alone', 'holds', 'lets'];
  const s = { else: 0.8 * z.need + 0.4 * (1 - t.nerve) + 0.3 * t.mouth, alone: 0.8 * z.need + 0.6 * t.nerve, holds: 0.5 + 0.9 * t.grudge + (z.how === 'said' ? 0.45 : z.how === 'back' ? 0.25 : z.how === 'held' ? -0.45 : 0) - 0.5 * r, lets: 0.1 + 0.7 * (1 - z.need) + 0.7 * Math.max(0, r) + (z.how === 'no' ? 0.25 : z.how === 'said' ? -0.2 : z.how === 'held' ? 0.35 : 0) - 0.5 * t.grudge };
  return can.map((k) => [s[k] + c(k), k]).sort((a, b) => b[0] - a[0] || (a[1] < b[1] ? -1 : 1));
}
// who would do it in his place: near by, awake at that hour, on terms with the one who asks, and nobody's enemy
const instead = (W, D, z) => { const was = z.f?.other; if (was && alive(W, was) && !where(W, D, was).kept) return was; const K = inPlay(W, D); return D.ids.filter((o) => o !== z.p && o !== z.q && o !== me0(D) && alive(W, o) && !where(W, D, o).kept && !D.roles.officers.includes(o) && ['regular', 'minor', 'firm', 'principal'].includes(D.people[o].kind) && !W.shut[z.p]?.[o]).map((o) => [1.2 * tie(D, z.p, o) - metres(D, D.people[o].home, D.people[z.p].home) / 900 + 0.4 * chance(W, `instead|${z.id}|${o}`) + (K ? 0.5 * (K[o] ?? 0) : 0), o]).sort((a, b) => b[0] - a[0] || (a[1] < b[1] ? -1 : 1))[0]?.[1] ?? null; };
// x: { p, e, hour, how: 'said' he had promised and did not come, 'back' he took his word back in time, 'none' he had not answered, 'no' he said so in time; th, row, kind, card }
function leftOut(W, D, x) {
  const L = W.left; if (!L || !D.people[x.p] || !alive(W, x.p) || D.roles.officers.includes(x.p) || ['rival_man', 'officer'].includes(D.people[x.p].kind)) return; const id = `left.${x.key ?? x.e}`; if (L.list[id]) return; if (W.weeks && Me.held(W) && ['said', 'none'].includes(x.how)) x = { ...x, how: 'held', hurt: W.me.where.act !== 'in custody' || undefined }; // who sits in a cell or lies hurt has not broken his word: most of them know where he was
  const t = x.th ? Th.get(W, x.th) : null, row = x.row ? Th.rowOf(D, x.row) : null, G = D.left.kinds[x.kind] ?? D.left.kinds.other, z = L.list[id] = { id, m: W.now, ...x, q: t?.q ?? null, f: t ? { ...t.f } : {}, need: row?.left?.need ?? D.left.cards[x.card]?.need ?? G.need, can: row?.left ? undefined : D.left.cards[x.card]?.can ?? G.can };
  L.n++; z.does = weighs(W, D, z)[0][1]; use(W, 'left.out'); const u = chance(W, `when|${id}`);
  // to somebody else, or alone: that is over when the evening is; a grudge or a kind word comes as soon as he has the mouth free for it
  const at = ['else', 'alone'].includes(z.does) ? Math.max(W.now + 10, x.hour + 70 + Math.round(80 * u)) : z.does === 'lets' ? W.now + 12 + Math.round(120 * u) : Math.max(W.now + 40, ['no', 'back'].includes(x.how) ? W.now + 90 + Math.round(400 * u) : W.now + 60 + Math.round(300 * u)); plan(W, z.does === 'lets' || z.does === 'holds' ? morning(at) : at, 'left.does', { key: id, id });
}
export const RUN = {
  'left.does': (W, D, a) => {
    const z = W.left.list[a.id], p = z.p, me = me0(D), t = z.th ? Th.get(W, z.th) : null, row = z.row ? Th.rowOf(D, z.row) : null, end = () => { if (t && !t.end) Th.goes(W, D, t, `end:${z.does === 'lets' ? 'he was let off' : 'did without him'}`); }; if (!alive(W, p)) { end(); return; }
    if (['holds', 'lets'].includes(z.does) && (asleep(W, D, p) || where(W, D, p).kept) && W.now - z.m < 0.7 * DAY) { plan(W, morning(W.now + 45), 'left.does', a); return; }
    const or = z.does === 'alone' && row?.left.alone.or && W.oftenDone?.(W, D, 'window', [z.e]) ? row.left.alone.or : null; // two windows have gone this week: it goes badly in another way
    const more = !!row?.later && !!W.two && (Number(z.f.again) || 1) < 3; // nobody asks for the same evening more than three times
    const other = z.does === 'else' ? instead(W, D, z) : z.f.other ?? null, how = z.does === 'holds' ? (z.kind === 'table' || W.firmOf?.(W, D, p) ? 'table' : tone(W, D, z)) : null, w = where(W, D, p), face = w.at && w.at === W.me.where.at && !Me.held(W) && W.me.where.act !== 'asleep', at = z.does === 'else' || z.does === 'alone' ? null : w.at, d = dayOf(W.now);
    const ears = how === 'about' ? D.ids.filter((k) => k !== p && alive(W, k) && !D.roles.officers.includes(k) && tie(D, p, k) >= 0.3).slice(0, 4) : [], b = [z.e], e = note(W, { c: ears.map((k) => 'p:' + k), r: `left.${z.does}`, k: `left.${z.does}`, who: p, to: ['holds', 'lets'].includes(z.does) ? (face ? me : undefined) : other ?? undefined, at, n: { row: z.row, th: z.th, card: z.card, what: z.kind, other: other ?? undefined, q: z.q ?? undefined, f: Object.keys(z.f).length ? z.f : undefined, how: how ?? undefined, broke: ['said', 'back'].includes(z.how) || undefined, held: (z.how === 'held' && !z.hurt) || undefined, told: ['no', 'back'].includes(z.how) || undefined, v: Math.floor(chance(W, `says|${z.id}`) * 3), later: (z.does === 'lets' && more) || undefined, or: or ? true : undefined }, b, v: 1 });
    z.done = W.now; z.end = e; use(W, `left.${z.does}`);
    if (row && ['else', 'alone'].includes(z.does)) { const x = t ?? { id: z.th, p, q: z.q, f: z.f, row: z.row, small: true }; if (other) Th.goesOn(x, null, { other }); Th.effects(W, D, x, null, (or ?? row.left[z.does]).do ?? [], e); }
    if (!row && z.does === 'else') like(W, p, -0.03, e, true); if (!row && z.does === 'alone') like(W, p, -0.06, e, true);
    if (z.does === 'holds') { like(W, p, z.how === 'said' ? -0.09 : -0.06, e, true); W.left.warm[p] = W.now; if (how === 'aloud') badName(W); for (const o of ears) plan(W, W.now + 1, 'hearsay.comes', { key: `${o}|${e}`, p: o, by: -0.025, fear: 0, e, t: 0 }); if (how === 'silent' && !refuses(W, p)) { refuse(W, p, W.now + 4 * DAY, e); use(W, 'left.shuts'); } }
    if (z.does === 'lets') { like(W, p, 0.03, e, true); if (more) W.two.again.push({ row: row.id, p, from: (d + 2) * DAY, to: (d + 9) * DAY, k: (Number(z.f.again) || 1) + 1 }); }
    end(); if (face && ['holds', 'lets'].includes(z.does)) { use(W, 'left.toface'); return; } const own = !['alone', 'else'].includes(z.does) || !other || chance(W, `tells|${z.id}`) < 0.6, says = own ? p : other; W.tellHim?.(W, D, e, says); use(W, own ? 'left.himself' : 'left.byother');
  },
};
// how a grudge shows: said aloud, told about, or in silence
const tone = (W, D, z) => { const t = T(D, z.p), own = D.roles.firm.includes(z.p) || D.roles.close.includes(z.p) || W.near?.p === z.p || !!W.crew?.men[z.p], c = (k) => 0.25 * chance(W, `tone|${z.id}|${k}`); return [[t.nerve + c('aloud'), 'aloud'], [t.mouth + c('about'), 'about'], ...(own ? [] : [[0.45 + 0.4 * t.grudge - 0.3 * t.mouth + c('silent'), 'silent']])].sort((a, b) => b[0] - a[0])[0][1]; };
export const WIRE = { leftOut };
