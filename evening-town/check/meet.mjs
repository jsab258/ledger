// People must meet before they tell. A window goes in at Rita's in fifty starts; every telling of it after that is held
// against where the two bodies really were at that minute, and at noon next day we count who has it.
//   node evening-town/check/meet.mjs [starts]            the town as it stands
//   node evening-town/check/meet.mjs [starts] --before   the town before this work (a copy of commit a83022f7a)
// Fails (exit 1) when anybody told anybody without being with them, or on the telephone to them.
import { existsSync, mkdirSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import os from 'node:os';
import path from 'node:path';
const args = process.argv.slice(2), before = args.includes('--before'), N = +(args.find((a) => /^\d+$/.test(a)) || 50), BASE = 'a83022f7a';
if (before) {
  const root = path.resolve(import.meta.dirname, '..', '..'), at = path.join(os.tmpdir(), 'ledger-town-' + BASE);
  if (!existsSync(path.join(at, 'src', 'state.js'))) {
    mkdirSync(at, { recursive: true });
    execFileSync('tar', ['-x', '-C', at], { input: execFileSync('git', ['archive', BASE, 'src', 'data', 'harness'], { cwd: root, maxBuffer: 1 << 29 }) });
  }
  process.env.TOWN_REPO = at;
}
const { L, G, newTown, passTown } = await import('../lib/open.mjs');
const CAST = { sheila: 'lena', ron: 'rocco', darren: 'sam', alison: 'noor', walsh: 'emil', ada: 'ada', june: 'june', rita: 'rita', hal: 'hal' }, PAGE = Object.fromEntries(Object.entries(CAST).map(([a, b]) => [b, a]));
const RANGE = 6, tot = { tellings: 0, apart: 0, phone: 0, bothBodies: 0, unknown: 0, saw: 0, named: 0, cast: 0, starts: 0, nobody: 0, hist: {} }, apart = [];
for (let seed = 1; seed <= N; seed++) {
  await newTown({ seed });
  // Wednesday evening, a different minute in each start, so different people are about
  const when = 2 * 1440 + 1110 + ((seed * 37) % 300), end = 3 * 1440 + 720, log = new Map();
  passTown(when - G.t);
  const note = () => { const r = Math.floor(G.t / 6) * 6; if (!log.has(r)) log.set(r, Object.fromEntries(G.named.map((P) => [P.id, { x: P.x, z: P.z, space: P.gone || P.dead ? '' : P.space }]))); };
  // the deed, by the town's own act, with Frank at the glass
  Object.assign(G.tom, { space: 'street', x: 5.6, z: -29, inCar: false });
  const E = L.act('window_in', { thing: "Rita's window", noiseR: L.EYES.fns.reach('brokenGlass', (G.t % 1440) / 60, false) });
  Object.assign(G.tom, { space: 'boarding', x: 7.2, z: -46.5 });
  // the same three witnesses' worth in every start when nobody happened to look: the lad's debtor Darren saw it
  if (!E.wit.some((id) => G.people[id] && !G.people[id].anon)) { tot.nobody++; const P = G.people.darren; L.witness(P, E, { c: 0.8, d: 6 }, L.tomTarget(), 'tom'); }
  const far = new Map(); // how far apart the two of a telling by the simple gossip stood at that very minute
  while (G.t < end - 1e-9) {
    note();
    const n0 = G.transfers.length;
    L.advanceTo(Math.min(end, G.t + 1), true);
    L.gameStep(0);
    for (const t of G.transfers.slice(n0)) { const A = G.people[t.a], B = G.people[t.b]; if (A && B) far.set(t, A.space === B.space && A.space !== 'home' && !A.gone && !B.gone && (A.space !== 'street' || Math.hypot(A.x - B.x, A.z - B.z) <= RANGE + 1.5)); }
  }
  note();
  const together = (a, b, t) => {
    const w = log.get(Math.floor(t / 6) * 6), A = w && w[a], B = w && w[b];
    if (!A || !B) return null;
    if (!A.space || !B.space || A.space === 'off' || B.space === 'off') return false;
    return A.space === B.space && A.space !== 'home' && (A.space !== 'street' || Math.hypot(A.x - B.x, A.z - B.z) <= RANGE + 1.5);
  };
  // tellings of the simple gossip, with their minute
  const told = G.transfers.filter((t) => t.e === E.id && G.people[t.b]).map((t) => ({ a: t.a, b: t.b, t: t.t, by: 'page', phone: !!t.phone, with: far.get(t) }));
  // tellings of the compiled town, out of the memories it saves: [day N hh:mm] ... I heard from X that ...
  const fact = 'window_in_e' + E.id, saved = L.X('town'), calls = new Set((saved.rang || []).map((r) => r.join('|')));
  G.hooks.beforeSave();
  const agents = JSON.parse(saved.saved.texts.agents.replace(/:(-?)(NaN|Infinity)/g, ':null'));
  const holders = new Set();
  for (const A of agents.agents || agents) for (const r of A.rumors || []) if (r.pred === fact) holders.add(A.id);
  for (const [id, md] of Object.entries(saved.saved.texts.memories)) {
    for (const line of md.split('\n')) {
      const m = /I heard from (\S+) that .*Rita's window/i.exec(line), at = /\[D(\d+) (\d+):(\d+)\]/.exec(line);
      if (!m) continue;
      told.push({ a: PAGE[m[1]] || m[1], b: PAGE[id] || id, t: at ? +at[1] * 1440 + +at[2] * 60 + +at[3] : null, by: 'town', line });
    }
  }
  for (const t of told) {
    tot.tellings++;
    const bodies = G.people[t.a] && G.people[t.b] && !G.people[t.a].anon && !G.people[t.b].anon;
    if (!bodies || t.t === null) { tot.unknown++; continue; }
    tot.bothBodies++;
    const phone = t.phone || [...calls].some((c) => c.includes(t.a) && c.includes(t.b) && Math.abs(+c.split('|').at(-1) - t.t) <= 6);
    if (phone) tot.phone++;
    else if (!(t.with ?? together(t.a, t.b, t.t))) { tot.apart++; if (apart.length < 400) apart.push(`start ${seed}: ${t.a} told ${t.b} at ${Math.floor((t.t % 1440) / 60)}:${String(Math.floor(t.t % 60)).padStart(2, '0')} (${t.by})`); }
  }
  const named = G.named.filter((P) => P.mind.by[E.id]).length;
  tot.starts++; tot.saw += E.wit.filter((id) => G.people[id] && !G.people[id].anon).length; tot.named += named; tot.cast += [...holders].filter((h) => !PAGE[h]).length;
  tot.hist[named] = (tot.hist[named] || 0) + 1;
}
const per = (n) => (n / tot.starts).toFixed(1);
console.log(`${tot.starts} starts, a window at Rita's on Wednesday evening (in ${tot.nobody} nobody by name was looking and Darren was put there).`);
console.log(`By noon on Thursday, for each start: ${per(tot.saw)} of the 28 by name saw it, ${per(tot.named)} have it (${Object.entries(tot.hist).map(([k, v]) => k + ' people: ' + v).join(', ')}); ${per(tot.cast)} more of the compiled town's 32 without a body.`);
console.log(`${tot.tellings} tellings; in ${tot.bothBodies} both have a body: ${tot.bothBodies - tot.apart - tot.phone} together, ${tot.phone} on the telephone, ${tot.apart} NOT together.`);
for (const a of apart.slice(0, args.includes('--show') ? 60 : 5)) console.log('  ' + a);
if (tot.apart) process.exitCode = 1;
