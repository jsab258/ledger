// The monitors and invariants, clean and with one planted fault at a time (BUILD-METHOD 4.1 item 7, 4.12).
// The position guard is run on the four cases of 20 November (Walsh placed by assignment, Ron pinned while
// marked walking, the courier appearing from nothing, the constable put into a building) and on a door-to-door
// hop; the collector's second-copy probe on a stand-in game whose monitored records are mirrors; the timing
// cross-check on a game that under-reports its tick; the dead-readers test on a small seeded simulation.
// Run: node harness/tests/monitors_test.mjs   (exit 0 only if the clean runs pass and every fault is caught)
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createMonitors, deadReaders } from '../monitors/monitors.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const H = join(here, '..');
const require = createRequire(import.meta.url);
const collect = require('../monitors/collect.js');
const WL = JSON.parse(readFileSync(join(H, 'whitelist.json'), 'utf8'));
const SC = JSON.parse(readFileSync(join(H, 'scans.json'), 'utf8'));
const PATHS = JSON.parse(readFileSync(join(H, 'monitor-paths.json'), 'utf8'));
const door = (id) => WL.doors.find((d) => d.id === id);
const DT = 1 / 60, N = 6000;

// ---- the clean run, in map.json's frame ----
function cleanRun() {
  const snaps = [];
  const D1 = door('d_qs_1');
  const pocket0 = 2000;
  let pocket = pocket0, tin = 0;
  for (let i = 0; i < N; i++) {
    const s = { tick: i, dt: DT, faults: [], people: {}, frank: { x: 122, y: 20, space: 'street', dead: false, holds: [] },
      vehicles: { firm_car_one: { x: 121, y: 12 } }, seenBy: {}, holders: { pocket, tin }, flows: [], deeds: {}, tellings: [],
      ledger: [], words: [], tickMs: [0.4 + (i % 7) * 0.05], townMs: 0.8, inRange: false };
    // Ron walks down to Mickey's front door, goes in at tick 600, comes out at 900 and walks up the street
    let ron;
    if (i < 600) ron = { x: D1.x - 0.5, y: D1.y + (600 - i) * 1.4 * DT, space: 'street', moving: true, mode: 'walk' };
    else if (i < 900) ron = { x: 127, y: 10, space: 'mickeys_office', moving: false };
    else ron = { x: D1.x - 0.5, y: D1.y + (i - 900) * 1.4 * DT, space: 'street', moving: true, mode: 'walk' };
    s.people.ron_kirby = { ...ron, named: true, holds: [] };
    // Father Walsh walks along the quay road all run
    s.people.brendan_walsh = { x: 30 + i * 1.3 * DT, y: 2, space: 'street', moving: true, mode: 'walk', named: true, holds: [] };
    // a constable walks his beat on the quay road
    s.people.pc_haigh = { x: 60 + i * 1.1 * DT, y: -3, space: 'street', moving: true, mode: 'walk', named: true, holds: [] };
    // Sheila arrives at the north soft edge at tick 50 (her routine row is there); a crowd figure at tick 80
    if (i >= 50) s.people.sheila_dunn = { x: 160, y: 399 - (i - 50) * 1.4 * DT, space: 'street', moving: true, mode: 'walk', named: true, holds: [] };
    else s.people.sheila_dunn = { x: 0, y: 0, space: 'off', named: true, holds: [] };
    if (i >= 80) s.people.crowd_7 = { x: 159, y: 398 - (i - 80) * 1.2 * DT, space: 'street', moving: true, mode: 'walk', named: false, holds: [] };
    // money: a fare's 350 pence into the pocket (deed d1), then 100 to the tin (deed d2)
    if (i === 100) { s.deeds.d1 = { kind: 'fare', saw: ['frank'], by: 'frank' }; s.flows.push({ seq: 1, from: 'world', to: 'pocket', pence: 350, deed: 'd1' }); pocket += 350; }
    if (i === 200) { s.deeds.d2 = { kind: 'tin', saw: ['frank'], by: 'frank' }; s.flows.push({ seq: 2, from: 'pocket', to: 'tin', pence: 100, deed: 'd2' }); pocket -= 100; tin += 100; }
    s.holders = { pocket, tin };
    // the Ledger: a line Frank saw, one he was told, one he did
    if (i === 300) { s.deeds.d3 = { kind: 'entered', saw: ['frank', 'ron_kirby'], by: 'ron_kirby' }; s.ledger.push({ id: 1, deed: 'd3', how: 'saw', cause: 'went to the office', text: 'Ron went into the office.' }); }
    if (i === 310) { s.deeds.d4 = { kind: 'row', saw: ['ron_kirby'], by: 'sheila_dunn' }; s.tellings.push({ to: 'frank', deed: 'd4' }); s.ledger.push({ id: 2, deed: 'd4', how: 'told', cause: 'Ron told him', text: 'Sheila had words with Iveson, Ron says.' }); }
    if (i === 320) s.ledger.push({ id: 3, deed: 'd1', how: 'did', cause: 'a fare', text: 'A fare to the landing.' });
    if (i % 240 === 0) s.words.push('Ron: Morning, Frank.', 'E  Talk');
    snaps.push(s);
  }
  return snaps;
}

function run(snaps, opts) {
  const m = createMonitors(WL, SC, opts);
  for (const s of snaps) m.observe(s);
  return m.report();
}

const results = [];
function expect(name, rep, monitor, re) {
  const hit = rep.breaches.find((b) => b.monitor === monitor && (!re || re.test(b.what)));
  results.push({ name, ok: !!hit, got: hit ? hit.what : JSON.stringify(rep.breaches.slice(0, 3)) });
}

// clean
const clean = run(cleanRun());
results.push({ name: 'clean run passes', ok: clean.pass, got: clean.pass ? `${clean.ticks} ticks, 99.9th ${clean.tickP999.toFixed(2)} ms` : JSON.stringify(clean.breaches.slice(0, 5)) + ' ' + clean.notMeasured });

const planted = (name, mut, monitor, re, opts) => { const s = cleanRun(); mut(s); expect(name, run(s, opts), monitor, re); };
planted('FAULTS: a step throws', (s) => { for (let i = 1500; i < N; i++) s[i].faults = ['chase.step: ReferenceError: car is not defined']; }, 'FAULTS');
planted('tick budget: one tick in 400 takes 6 ms', (s) => { for (let i = 0; i < N; i += 400) s[i].tickMs = [6]; }, 'tick budget', /percentile/);
planted('tick budget: the town takes 3 ms in a frame', (s) => { s[4000].townMs = 3; }, 'tick budget', /town step/);
planted('20 Nov, Walsh placed by assignment while unseen', (s) => { for (let i = 2000; i < N; i++) s[i].people.brendan_walsh = { ...s[i].people.brendan_walsh, x: 14, y: -3 }; }, 'position guard', /brendan_walsh moved/);
planted('20 Nov, Ron pinned while marked walking', (s) => { for (let i = 1000; i < 1700; i++) s[i].people.ron_kirby = { ...s[i].people.ron_kirby, x: 122.8, y: 14.5 }; s[999].people.ron_kirby = { ...s[999].people.ron_kirby, x: 122.8, y: 14.5 }; }, 'position guard', /pin/);
planted('20 Nov, the courier appears from nothing mid-street', (s) => { for (let i = 3000; i < N; i++) s[i].people.arthur_brigham = { x: 130, y: 30 + (i - 3000) * 1.4 * DT, space: 'street', moving: true, mode: 'walk', named: true, holds: [] }; }, 'position guard', /arthur_brigham appeared/);
planted('20 Nov, the constable put into a building', (s) => { for (let i = 2500; i < N; i++) s[i].people.pc_haigh = { x: 128, y: 10, space: 'mickeys_office', moving: false, named: true, holds: [] }; }, 'position guard', /pc_haigh went into mickeys_office/);
planted('a door-to-door hop across the street', (s) => { const D2 = door('d_qs_2'); for (let i = 900; i < N; i++) s[i].people.ron_kirby = { ...s[i].people.ron_kirby, x: D2.x + 0.5, y: D2.y + (i - 900) * 1.4 * DT }; }, 'position guard', /came out of qs_ada/);
planted('a crowd figure appears in Frank\'s sight', (s) => { for (let i = 1200; i < N; i++) { s[i].people.crowd_9 = { x: 123, y: 25, space: 'street', moving: false, named: false, holds: [] }; } s[1200].seenBy.crowd_9 = true; }, 'position guard', /crowd_9 appeared/);
planted('money: 500 pence into the pocket with no flow', (s) => { for (let i = 2600; i < N; i++) s[i].holders = { ...s[i].holders, pocket: s[i].holders.pocket + 500 }; }, 'money flows', /pocket holds/);
planted('money: a flow with no source deed', (s) => { s[2700].flows.push({ seq: 9, from: 'world', to: 'tin', pence: 50, deed: null }); for (let i = 2700; i < N; i++) s[i].holders = { ...s[i].holders, tin: s[i].holders.tin + 50 }; }, 'money flows', /no source deed/);
planted('Ledger: a line citing no deed', (s) => { s[2800].ledger.push({ id: 9, deed: null, how: 'saw', text: 'Walsh was at the landing.' }); }, 'Ledger-line trace', /cites no recorded deed/);
planted('Ledger: Frank "saw" what he did not', (s) => { s[2800].deeds.d9 = { kind: 'theft', saw: ['ron_kirby'] }; s[2800].ledger.push({ id: 9, deed: 'd9', how: 'saw', text: 'Ron took the tin.' }); }, 'Ledger-line trace', /not among its witnesses/);
planted('Ledger: "told" with no telling to him', (s) => { s[2800].deeds.d9 = { kind: 'theft', saw: ['ron_kirby'] }; s[2800].ledger.push({ id: 9, deed: 'd9', how: 'told', text: 'Ron took the tin, they say.' }); }, 'Ledger-line trace', /no telling/);
planted('Ledger, from C4: the cause unsaid', (s) => { s[2800].ledger.push({ id: 9, deed: 'd3', how: 'saw', text: 'Ron went in again.' }); }, 'Ledger-line trace', /cause/, { requireCause: true });
planted('scan: drink spoken of', (s) => { s[3300].words.push('Ron: Fancy a pint after?'); }, 'content scan', /alcohol/);
planted('scan: a child in a line', (s) => { s[3300].words.push('Sheila: The kids are at school.'); }, 'content scan', /children/);
planted('scan: out of period', (s) => { s[3300].words.push('Ada: Send me an email.'); }, 'content scan', /anachronism/);
planted('scan: a marker on screen', (s) => { s[3300].words.push('New objective: find Iveson'); }, 'marker scan');
planted('scan: Frank dies', (s) => { s[3400].frank = { ...s[3400].frank, dead: true }; }, 'Frank never dies');
planted('scan: a gun in the town', (s) => { s[3500].people.pc_haigh = { ...s[3500].people.pc_haigh, holds: ['revolver'] }; }, 'gun scan');
{ // a gun in the range is no fault
  const s = cleanRun(); s[3500].people.pc_haigh = { ...s[3500].people.pc_haigh, holds: ['revolver'] }; s[3500].inRange = true;
  const r = run(s); results.push({ name: 'a gun in the range passes', ok: r.pass, got: JSON.stringify(r.breaches.slice(0, 2)) });
}
{ // too few ticks is never a pass
  const r = run(cleanRun().slice(0, 1000)); results.push({ name: '1,000 ticks: tick budget not measured, no pass', ok: !r.pass && r.notMeasured.some((x) => /tick budget/.test(x)), got: r.notMeasured.join('; ') });
}

// ---- the collector on stand-in games: the second-copy probe and the timing cross-check ----
function standIn({ mirror = false, underReport = false } = {}) {
  const real = { people: { ron: { id: 'ron', x: 10, z: 5, space: 'street', moving: true } }, money: { clean: 2000, dirty: 0 }, ev: {} };
  const G = { people: {}, named: [], tom: { x: 0, z: 0, space: 'street' }, car: { x: 1, z: 1 }, money: {}, x: { econ: { flows: [], old: 0 } }, ev: {}, transfers: [], ledger: { book: { entries: [] } }, perfLog: { tickMs: [] }, scene: {} };
  const sync = () => { // a mirror: the monitored paths are rebuilt from the real records each tick
    G.people = { ron: { ...real.people.ron } }; G.money = { ...real.money }; G.ev = { ...real.ev };
  };
  if (mirror) sync(); else { G.people = real.people; G.money = real.money; G.ev = real.ev; }
  const burn = (ms) => { const t = performance.now(); while (performance.now() - t < ms); };
  const LEDGER = { G, game: { faults: [] }, step() {
    const p = real.people.ron; p.x += 1.4 / 60;
    burn(2); G.perfLog.tickMs.push(underReport ? 0.01 : 2);
    if (mirror) sync();
  } };
  return { LEDGER, performance };
}
for (const [name, opt, want] of [['probe: the real records', {}, 0], ['probe: mirrors rebuilt each tick', { mirror: true }, 4]]) {
  const root = standIn(opt);
  const c = collect.create(PATHS, root);
  const r = c.probe(() => root.LEDGER.step());
  results.push({ name, ok: r.secondCopies.length === want && r.probed.length === 4, got: `probed ${r.probed.join(', ')}; copies found ${r.secondCopies.length}` + (r.secondCopies[0] ? ': ' + r.secondCopies[0] : '') });
}
for (const [name, opt, want] of [['timing: tick times true', {}, false], ['timing: tick times under-reported', { underReport: true }, true]]) {
  const root = standIn(opt);
  const c = collect.create(PATHS, root);
  c.wrapStep();
  for (let i = 0; i < 10; i++) root.LEDGER.step();
  const t = c.timing();
  results.push({ name, ok: t.underReported === want, got: `harness ${t.harnessMs.toFixed(1)} ms, game ${t.gameMs.toFixed(1)} ms` });
}
{ // the collector's snapshot feeds the monitors: a clean stand-in passes the position guard over 30 ticks
  const root = standIn({});
  const c = collect.create(PATHS, root);
  const m = createMonitors(WL, SC, { tickMinCount: 1 });
  for (let i = 0; i < 30; i++) { root.LEDGER.step(); m.observe({ ...c.snapshot(), tick: i, dt: DT, townMs: 0.5 }); }
  const r = m.report();
  results.push({ name: 'collector snapshots into the monitors (clean stand-in)', ok: r.breaches.length === 0, got: JSON.stringify(r.breaches.slice(0, 2)) + ' not measured: ' + r.notMeasured.join(', ') });
}

// ---- the dead readers' live test on a small seeded simulation ----
function miniSim(disabled, planted) {
  let seed = 7; const rnd = () => ((seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648);
  const st = { cash: 0, heat: 0, log: [] }, fired = {};
  const L = {
    'fare.paid': (p) => { st.cash += p; },
    'deed.seen': () => { st.heat += 1; },
  };
  if (planted) L['deed.logged'] = () => { st.log.push('noted'); }; // registers, reads, changes no simulation state
  const emit = (n, p) => { if (!L[n] || disabled.includes(n)) return; fired[n] = (fired[n] || 0) + 1; L[n](p); };
  for (let i = 0; i < 200; i++) { if (rnd() < 0.3) emit('fare.paid', 350); if (rnd() < 0.2) { emit('deed.seen'); emit('deed.logged'); } }
  return { digest: JSON.stringify({ cash: st.cash, heat: st.heat }), fired };
}
{
  const c = deadReaders(['fare.paid', 'deed.seen'], (d) => miniSim(d, false));
  results.push({ name: 'dead readers: clean simulation reads zero', ok: c.count === 0 && c.notReached.length === 0, got: JSON.stringify(c) });
  const f = deadReaders(['fare.paid', 'deed.seen', 'deed.logged'], (d) => miniSim(d, true));
  results.push({ name: 'dead readers: a listener that changes nothing is caught', ok: f.dead.includes('deed.logged') && f.count === 1, got: JSON.stringify(f) });
}

let bad = 0;
for (const r of results) { if (!r.ok) bad++; console.log((r.ok ? 'ok   ' : 'FAIL ') + r.name + (r.ok ? '' : '\n       ' + r.got)); }
console.log(`${results.length - bad} of ${results.length} hold`);
process.exit(bad ? 1 : 0);
