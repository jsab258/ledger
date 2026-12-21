// Runs B4's oracles (b4lib.mjs) on two seeds, one JSON line each (and RESULT.json when --out is given).
//   node test/oracles/B4/run.mjs DIST [--out RESULT.json] [--route P|R|pick] [--seed N] [--only O1,O4]
// --route sets the verifier's second route (4.5 point 3) on the scene drivers' start (harness/perturb.mjs, under
// the driver, untold; pick chooses P or R by each seed). Written by the session opening B4 ahead of the build
// (production/lane/openings/B4, 15 December 2026). Read-only to the builder.
import { writeFileSync } from 'node:fs';
import { distOf } from '../A1/lib.mjs';
import { SEEDS, BIND, STEP_S, ONE_STEPS, ONE_FINE, oneScript, runScene, playScript, approach, bindingsStillSo, soundRows,
  judgeSame, judgeBlows, judgeGuard, judgeFistBehind, judgeChoke, judgeLadder, judgeSound, why } from './b4lib.mjs';
const args = process.argv.slice(2);
const argOf = (n) => (args.includes(n) ? args[args.indexOf(n) + 1] : null);
const dist = distOf(process.argv);
const seeds = argOf('--seed') ? [Number(argOf('--seed'))] : SEEDS;
const only = argOf('--only') ? new Set(argOf('--only').split(',')) : null;
const want = (id) => !only || only.has(id);
const route = argOf('--route');
const routeFor = (seed) => (route === 'pick' ? (seed % 2 ? 'P' : 'R') : route || null);
const SOURCES = {
  O1: 'B4 Finish "one on one from one seed gives the same result twice"; 1.3.4 the chance rule ("no hidden roll overrules a correct play ... every such chance fixed to the save"); CS-00',
  O2: 'B4 Finish "the ladder, blocks ... work" (rung 5, the blow); 1.3.1 ("A blow starts within 0.1 s of the button. A jab lands in about 0.22 s (0.16 to 0.27) ... the committed heavy blow in 0.63 to 0.85 s ... and cannot be cancelled ... hit-stop ... jab 0.025 to 0.05, heavy 0.06 to 0.12"); CS-02 ("every action answers within 0.1 s"); CS-03; 5.2.2; verb:strike (data/verbs.json: left mouse taps a jab, middle mouse a heavy)',
  O3: 'B4 Finish "blocks ... work"; 1.3.2 ("Every incoming blow can be read 0.45 to 0.80 s before it lands ... Guard (a held key) makes a blocked fist do little ... A guard plus a direction tap slips a blow (about 0.3 s)"); CS-02 (guard, slip; every action answers within 0.1 s); CS-03; verb:guard (right mouse held; Space and a direction slips)',
  O4: 'B4 Finish "the takedown from behind work[s]"; CS-13 and its revision 1 ("An unaware man reached within 1 m from behind ... can be taken by any action; nothing is instant or certain ... a fist from behind floors, never puts out ... the choke ... time by build 6.5, 7.5 or 10 s ... Released at once he is out 10 to 60 s"); CS-08 (choke from behind); 1.3.7 (fists never kill alone); verb:grab (F; from a grab, F and a direction)',
  O5: 'B4 Finish "the ladder ... work[s]"; 1.3.4 ("The ladder has eight rungs: stare, square up, threaten, shove or grab, strike ... Each rung is an act with the seven slots"); CS-01 ("Each action is an act with the seven perceivable slots")',
  O6: 'B4 Finish "every blow, block, slip and fall heard by mix(); no music"; 5.5.6 ("A blow sounds four layers: whoosh from blow start, impact from contact, a pain cry after contact, and an enemy shout before his blow lands. The impact must come within 0.034 s of contact, the whoosh from 0.05 s before to 0.10 s after the start, the pain cry 0.05 to 0.30 s after contact, and the shout at least 0.40 s before. There is never combat music."); SND-19; CS-26; data/sounds.json group fight',
};
const out = [];
const records = {};
const emit = (id, pass, detail) => { const line = { oracle: `B4-${id}`, pass: !!pass, source: SOURCES[id], detail }; console.log(JSON.stringify(line)); out.push(line); };
const strip = (r) => r && ({ ...r, onsets: r.onsets.length, track: r.track.length, log: r.log ? r.log.length : null, deeds: r.deeds.length });

const bind = bindingsStillSo();
if (!bind.ok) { emit('O1', false, { why: 'data/verbs.json no longer binds strike, guard and grab as these oracles read them; the oracles must be re-read against the verb book', bind }); process.exit(1); }

// The one on one: run 1 and run 2 on each seed (O1), run 1 judged for O2, O3 and O6.
const oneRuns = {};
if (want('O1') || want('O2') || want('O3') || want('O6')) {
  for (const seed of seeds) {
    oneRuns[seed] = [await runScene(dist, seed, 'one', oneScript(), ONE_STEPS, { route: routeFor(seed), tag: '-1', fineUntil: ONE_FINE })];
    if (want('O1')) oneRuns[seed].push(await runScene(dist, seed, 'one', oneScript(), ONE_STEPS, { route: routeFor(seed), tag: '-2', readMix: false }));
  }
  records.one = Object.fromEntries(Object.entries(oneRuns).map(([s, rs]) => [s, rs.map(strip)]));
}
if (want('O1')) {
  const v = seeds.map((seed) => ({ seed, ...judgeSame(oneRuns[seed][0], oneRuns[seed][1]), why: why(oneRuns[seed][0]) }));
  emit('O1', v.every((x) => x.pass), v);
}
if (want('O2')) { const v = seeds.map((seed) => ({ seed, ...judgeBlows(oneRuns[seed][0]), why: why(oneRuns[seed][0]) })); emit('O2', v.every((x) => x.pass), v); }
if (want('O3')) { const v = seeds.map((seed) => ({ seed, ...judgeGuard(oneRuns[seed][0]), why: why(oneRuns[seed][0]) })); emit('O3', v.every((x) => x.pass), v); }

// The takedown from behind: a heavy from behind, and the driver's choke, each from a fresh launch.
const behind = [];
if (want('O4') || want('O6')) {
  for (const seed of seeds) {
    const fist = await runScene(dist, seed, 'behind', [], 0, { route: routeFor(seed), tag: '-fist', after: async (g, rec) => {
      if (!rec.opponent) return;
      await approach(g, rec, rec.opponent.id);
      await playScript(g, [{ ...BIND.heavy, action: 'tap', at: 0, what: 'heavy-behind' }], 300, rec);
    } });
    const choke = await runScene(dist, seed, 'behind', [], 0, { route: routeFor(seed), tag: '-choke', after: async (g, rec) => {
      if (!rec.opponent || !rec.mod || !rec.mod.CHOKE || !Array.isArray(rec.mod.CHOKE.start) || !Array.isArray(rec.mod.CHOKE.release)) { rec.why = 'the behind driver exports no CHOKE {start, release}'; return; }
      rec.chokeKeys = rec.mod.CHOKE;
      await approach(g, rec, rec.opponent.id);
      // the driver's presses at its own timing (each press's wait: logic steps after the one before); the choke's
      // start is its last start press, when the grab has become the choke
      let at = 0;
      const n0 = rec.mod.CHOKE.start.length;
      const start = rec.mod.CHOKE.start.map((p, i) => { at += Number.isInteger(p.wait) ? p.wait : 0; return { device: p.device, control: p.control, action: p.action, at, what: i === n0 - 1 ? 'choke' : 'choke-grab' }; });
      await playScript(g, start, at + 1, rec);
      // held until the record shows him out (at most 15 s), read step by step for its sounds, then let go at once;
      // then until he is up (70 s cap)
      let out = false;
      for (let n = 0; n < 15 * 60 && !out; n += 6) {
        await playScript(g, [], 6, rec, { every: 6 });
        const log = await g.page.evaluate(() => (window.LEDGER && window.LEDGER.F && Array.isArray(window.LEDGER.F.tele) ? window.LEDGER.F.tele.filter((e) => e.ev === 'ko').length : 0));
        out = log > 0;
      }
      // (amended 21 Dec 2026, flag B-246) the release and the first second after it are read step by step too, so
      // the knock-out's fall, at the window's very end, lies inside the part O6 reads (more than 0.5 s before its end);
      // the release keeps its step, so O4's timings are unchanged
      await playScript(g, rec.mod.CHOKE.release.map((p) => ({ ...p, at: 0, what: 'choke-release' })), 1, rec);
      await playScript(g, [], 70 * 60, rec, { every: 600, fineUntil: 60 });
    } });
    behind.push({ seed, fist, choke });
  }
  records.behind = behind.map((b) => ({ seed: b.seed, fist: strip(b.fist), choke: strip(b.choke) }));
}
if (want('O4')) {
  const v = behind.map((b) => ({ seed: b.seed, fist: { ...judgeFistBehind(b.fist), why: why(b.fist) }, choke: { ...judgeChoke(b.choke), why: why(b.choke) } }));
  emit('O4', v.every((x) => x.fist.pass && x.choke.pass), v);
}

// The ladder: the driver climbs from a calm man, by keys, through each rung's own act.
if (want('O5')) {
  const v = [];
  for (const seed of seeds) {
    const r = await runScene(dist, seed, 'ladder', [], 0, { route: routeFor(seed), after: async (g, rec) => {
      if (typeof rec.mod.default !== 'function') { rec.driverError = 'test/drivers/lab-fight/ladder.mjs has no default export'; return; }
      try { await rec.mod.default(rec.wdoor, { seed }); } catch (e) { rec.driverError = String(e && e.message || e).slice(0, 300); }
      await playScript(g, [], 30, rec, { readMix: false });
    } });
    v.push({ seed, ...judgeLadder(r), why: why(r) });
  }
  emit('O5', v.every((x) => x.pass), v);
}

if (want('O6')) {
  const rows = soundRows();
  const runs = seeds.flatMap((seed) => [oneRuns[seed] && oneRuns[seed][0], ...behind.filter((b) => b.seed === seed).flatMap((b) => [b.fist, b.choke])]).filter(Boolean);
  const v = judgeSound(runs, rows);
  emit('O6', v.pass, v.runs);
}
void STEP_S;
if (argOf('--out')) writeFileSync(argOf('--out'), JSON.stringify({ verdicts: out, records }, null, 1));
process.exit(out.length && out.every((o) => o.pass) ? 0 : 1);
