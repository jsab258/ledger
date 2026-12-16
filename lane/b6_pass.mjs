// Builder's pooled B6 oracle pass (slice 5): the same reads, plays and judges as test/oracles/B6/run.mjs,
// with independent plays run in a small pool (the software renderer is the cost). Not an oracle; it imports the
// oracle's own b6lib.mjs. Usage: node lane/b6_pass.mjs DIST OUT.json POOL [--seed N]
import { writeFileSync, readFileSync, existsSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
const args = process.argv.slice(2);
const dist = args[0], outFile = args[1], poolN = Number(args[2] || 4);
const seedArg = args.includes('--seed') ? Number(args[args.indexOf('--seed') + 1]) : null;
const { SEEDS, REPO, DRILLS, RUNS, playDrill, botRuns, ruleReads, soundRows, judgeWhole, judgeShares, judgeTownCode, judgeReach, judgeHeard, judgeCue, judgeScene } = await import('../test/oracles/B6/b6lib.mjs');
const seeds = seedArg ? [seedArg] : SEEDS;
const SOURCES = {
  O1: 'B6 Finish "both drills whole"; 6.11.5; 6.11.1; B6 Routes P R; FINISH-1 section 3',
  O2: 'B6 Finish; 6.11.5 Test B; 6.11.1; CS-12 Test B; SIM/results.json stealth_approach',
  O3: 'B6 Reads Perception.h; TOWN-PERCEPTION; 2.2.3; G12',
  O4: '1.4.3; 2.2.4; CS-12 Noise; G12',
  O5: '1.4.3 ER-SND-01; SND-07; 6.11.5; 5.5.1',
  O6: '1.4.2; B6 Finish From C5; AX-11',
  O7: 'B6 Finish (C5 grime, C6 wet rows); 6.11.1; 5.12.5; 5.12.1; C6-O1',
};
const out = [], records = { drills: [] };
const log = (...a) => console.log(new Date().toISOString().slice(11, 19), ...a);
const pool = async (tasks, n) => {
  const res = new Array(tasks.length); let i = 0;
  const worker = async () => { while (i < tasks.length) { const k = i++; const t0 = Date.now(); try { res[k] = await tasks[k](); } catch (e) { res[k] = { error: String(e && e.stack || e).slice(0, 500) }; } log('done', k, Math.round((Date.now() - t0) / 1000) + 's'); } };
  await Promise.all(Array.from({ length: Math.min(n, tasks.length) }, worker));
  return res;
};
const why = (r) => r && (r.why || r.startError || r.driverError || r.error || (r.pageErrors ? `page error: ${r.pageErrorFirst}` : null));
// Plays: keys, P and R for both drills, each seed (24 plays for both seeds).
const playTasks = [], playMeta = [];
const routesOnly = args.includes('--routes-only');
const ROUTES = args.includes('--keys-only') ? [null] : routesOnly ? ['P', 'R'] : [null, 'P', 'R'];
for (const seed of seeds) for (const d of DRILLS) for (const route of ROUTES) {
  playTasks.push(() => playDrill(dist, seed, d, route));
  playMeta.push({ seed, drill: d.file, route });
}
const ruleTasks = routesOnly ? [] : seeds.map((seed) => () => ruleReads(dist, seed));
const botTasks = routesOnly ? [] : seeds.map((seed) => () => botRuns(dist, seed, { runs: RUNS, again: true }));
const allTasks = [...playTasks, ...ruleTasks, ...botTasks];
log('tasks', allTasks.length, 'seeds', seeds.join(','), 'pool', poolN);
const allRes = await pool(allTasks, poolN);
const playRes = allRes.slice(0, playTasks.length);
const rules = allRes.slice(playTasks.length, playTasks.length + seeds.length);
const botRes = allRes.slice(playTasks.length + seeds.length);
playRes.forEach((r, k) => { records.drills.push({ ...(playMeta[k]), pass: judgeWhole(r), rec: r }); if (!judgeWhole(r)) log('PLAY FAIL', JSON.stringify({ ...playMeta[k], why: why(r), faults: r && r.faults, pageErrors: r && r.pageErrors, driverSteps: r && r.driverSteps })); });
const keyRun = (seed, drill) => playRes[playMeta.findIndex((m) => m.seed === seed && m.drill === drill && m.route === null)];
const ruleOf = (seed) => rules[seeds.indexOf(seed)] || null;
const emit = (id, pass, detail, extra = {}) => { const line = { oracle: `B6-${id}`, pass: !!pass, source: SOURCES[id], detail, ...extra }; out.push(line); log('VERDICT', id, pass ? 'PASS' : 'FAIL'); return line; };
{
  const all = playRes;
  emit('O1', all.every(judgeWhole), all.map((r, k) => ({ seed: playMeta[k].seed, drill: playMeta[k].drill, route: playMeta[k].route, pass: judgeWhole(r), why: why(r) })));
}
if (!routesOnly) {
{
  const v = [];
  for (const seed of seeds) { const r = botRes[seeds.indexOf(seed)]; v.push({ seed, ...judgeShares(r, ruleOf(seed)) }); }
  emit('O2', v.every((x) => x.pass), v);
}
{
  const dec = existsSync(join(REPO, 'build', 'DECISIONS.md')) ? readFileSync(join(REPO, 'build', 'DECISIONS.md'), 'utf8') : '';
  const v = rules.map((r) => ({ seed: r && r.seed, ...judgeTownCode(r, dec) }));
  emit('O3', v.every((x) => x.pass), v);
}
{
  const v = rules.map((r) => ({ seed: r && r.seed, ...judgeReach(r) }));
  emit('O4', v.every((x) => x.pass), v);
}
{
  const rows = soundRows();
  const v = seeds.map((seed) => { const r = keyRun(seed, 'noisyfloor'); return { seed, why: why(r), ...judgeHeard(r, rows, ruleOf(seed)) }; });
  emit('O5', v.every((x) => x.pass), v);
}
{
  const v = seeds.map((seed) => { const r = keyRun(seed, 'lightdark'); return { seed, why: why(r), ...judgeCue(r) }; });
  const judged = { pass: false, misses: ['judge owed: no fresh reviewer record (B6_AX11_VERDICTS)'] };
  emit('O6', v.every((x) => x.pass) && judged.pass, { machine: v, judged }, { machinePass: v.every((x) => x.pass) });
}
{
  const v = seeds.flatMap((seed) => DRILLS.map((d) => { const r = keyRun(seed, d.file); return { seed, drill: d.file, why: why(r), ...judgeScene(r) }; }));
  emit('O7', v.every((x) => x.pass), v);
}
}
records.rules = rules; records.bot = botRes;
if (outFile) { mkdirSync(join(outFile, '..'), { recursive: true }); writeFileSync(outFile, JSON.stringify({ when: new Date().toISOString(), dist, seeds, verdicts: out, records }, null, 1)); }
log('written', outFile || '(none)');
process.exit(0);
