// Many weeks without a fault, and a save in the middle gives the same end.
//   node evening-town/check/long.mjs [starts] [weeks]      (default 6 starts of 8 weeks)
// Frank does something in the street two or three times a day, by a list drawn from the seed: a window, a blow, a
// threat, a door, a kindness. After each the town is looked over: every number in every head is a number inside its
// bounds, the compiled town has no fault and has refused nothing. Half way the week is saved; it is played to the end,
// then the save is opened and played to the same end, and the two ends must be the same save, letter for letter.
import { createHash } from 'node:crypto';
if (process.argv.includes('--before')) (await import('../lib/before.mjs')).theOldTown();
const { L, G, newTown, passTown, saveTown, loadTown } = await import('../lib/open.mjs');
const args = process.argv.slice(2).filter((a) => /^\d+$/.test(a)).map(Number), STARTS = args[0] || 6, WEEKS = args[1] || 8, quiet = process.argv.includes('--quiet'), before = process.argv.includes('--before');
const rng = (s) => () => ((s = (Math.imul(s ^ (s >>> 15), 1 | s) + 0x6d2b79f5) | 0), ((s ^ (s >>> 14)) >>> 0) / 4294967296);
const KINDS_ = ['window_in', 'strike', 'threat', 'shove', 'forced_door', 'greet', 'hard_look', 'called_out', 'kindness', 'nod'].filter((k) => L.KINDS[k]);
const LOUD = { window_in: 45, strike: 14, threat: 10, forced_door: 40, shove: 10 };
function plan(seed) {
  const r = rng(seed * 7919), out = [];
  for (let t = 400 + r() * 300; t < WEEKS * 7 * 1440; t += 240 + r() * 900) out.push({ t, kind: KINDS_[Math.floor(r() * KINDS_.length)], who: Math.floor(r() * 28), off: 2 + r() * 12, ang: r() * 6.28, coat: r() < 0.3, ask: r() });
  return out;
}
function one(p) {
  passTown(p.t - G.t);
  const P = G.named[p.who % G.named.length];
  if (P.space !== 'street' || P.gone || P.dead) Object.assign(G.tom, { space: 'street', x: 5.6, z: -29 });
  else Object.assign(G.tom, { space: 'street', x: P.x + Math.sin(p.ang) * p.off, z: P.z + Math.cos(p.ang) * p.off });
  G.tom.coat = p.coat; G.tom.inCar = false;
  const x = { noiseR: LOUD[p.kind] || 0 };
  if (p.kind === 'window_in') x.thing = 'a window';
  else if (p.off < 5 && P.space === 'street') x.target = P.id;
  L.act(p.kind, x);
  Object.assign(G.tom, { space: 'boarding', x: 7.2, z: -46.5, coat: false });
}
const bad = [];
function look(tag) {
  const say = (m) => bad.length < 40 && bad.push(tag + ': ' + m);
  for (const P of [...G.named, ...G.crowd]) {
    const m = P.mind;
    if (!(m.regard >= -1 && m.regard <= 1)) say(P.id + ' regard ' + m.regard);
    if (!(m.fam >= 0 && m.fam <= 1)) say(P.id + ' fam ' + m.fam);
    if (!(m.fear >= 0 && m.fear <= 1)) say(P.id + ' fear ' + m.fear);
    for (const r of m.mem) if (!(r.sure >= 0 && r.sure <= 1) || !(r.heat >= 0 && r.heat <= 1) || (!before && !(r.rung >= 0 && r.rung <= 5)) || !G.ev[r.e]) say(P.id + ' holds ' + JSON.stringify(r));
  }
  const f = G.x.town;
  if (L.FAULTS.length) say('a system failed: ' + L.FAULTS[0]);
  if (f.refused.length) say('the compiled town refused: ' + f.refused[0]);
  if (L.TOWN && L.SYSTEMS.town && L.SYSTEMS.town.hook && L.SYSTEMS.town.hook.fault()) say('the compiled town: ' + L.SYSTEMS.town.hook.fault());
}
let longest = 0;
const end = () => { const t = saveTown(), o = JSON.parse(t); longest = Math.max(longest, t.length); delete o.at; return o; };
const differ = (a, b, p = '') => {
  if (JSON.stringify(a) === JSON.stringify(b)) return [];
  if (typeof a === 'string' && typeof b === 'string' && a[0] === '{' && b[0] === '{') return differ(JSON.parse(a.replace(/:(-?)(NaN|Infinity)/g, ':null')), JSON.parse(b.replace(/:(-?)(NaN|Infinity)/g, ':null')), p + '#');
  if (typeof a !== 'object' || typeof b !== 'object' || !a || !b) return [`${p}: ${JSON.stringify(a)?.slice(0, 80)} / ${JSON.stringify(b)?.slice(0, 80)}`];
  return [...new Set([...Object.keys(a), ...Object.keys(b)])].flatMap((k) => differ(a[k], b[k], p + '/' + k)).slice(0, 8);
};
let same = 0, acts = 0, tells = 0;
for (let seed = 1; seed <= STARTS; seed++) {
  await newTown({ seed });
  const P = plan(seed), half = Math.floor(P.length / 2);
  let saved = null;
  const trail = [];
  P.forEach((p, i) => { if (i === half) saved = saveTown(); one(p); acts++; if (i >= half) trail.push(end()); look(`start ${seed}, day ${Math.floor(G.t / 1440)}, ${p.kind}`); });
  passTown(1440);
  const a = end();
  tells += G.transfers.length + (G.x.town.chains || []).length;
  await loadTown(saved);
  let parted = false;
  P.slice(half).forEach((p, i) => {
    one(p);
    const d = parted ? [] : differ(trail[i], end());
    if (d.length) { parted = true; bad.push(`start ${seed}: after the save it first differs ${i + 1} acts on, ${p.kind} on day ${Math.floor(p.t / 1440)}`); for (const x of d) bad.push('    ' + x); }
  });
  passTown(1440);
  const b = end(), d = differ(a, b);
  if (!d.length) same++;
  else { bad.push(`start ${seed}: the save in the middle gives another end`); for (const x of d) bad.push('    ' + x); }
  if (!quiet) console.log(`start ${seed}: ${P.length} acts over ${WEEKS} weeks, ${createHash('sha256').update(JSON.stringify(a)).digest('hex').slice(0, 12)} ${d.length ? 'NOT the same after the save' : 'the same after the save'}`);
}
for (const b of bad) console.log('  ' + b);
console.log(`${STARTS} starts of ${WEEKS} weeks, ${acts} acts, ${tells} tellings: ${bad.length ? 'FAULTS' : 'no fault'}; the save in the middle gives the same end in ${same} of ${STARTS}; the longest save ${longest} characters (the budget is 200,000)`);
if (bad.length) process.exitCode = 1;
