// C5b-O7 C5's oracles and A1's frame budget still pass on C5b's build.
// Source: STAGE-1-PROMPT 5 C5b Finish "C5's oracles and A1's frame budget still passing"; A1 Finish ("over 6,000 ticks
// the logic step's 99.9th percentile is under 4 ms, the town step at most 2 ms a frame"); 8.11.2 (at most 5 steps a
// frame, the steps following real time); BUILD-METHOD 4.5 point 4 (the targeted regression).
// Expected: node test/oracles/C5/run.mjs DIST exits 0 (O1 to O8; its judged halves O6 and O8 take C5_VERDICTS and
// C5_AX11_VERDICTS as at C5's green, and a new look is judged afresh on the new build), and node test/oracles/A1/run.mjs
// DIST --only O2,O10 exits 0 (the tick budget over 6,000 ticks of play and real frames within the per-frame cap), each
// run as its own frozen runner with the environment passed through (A1-O2 is a timing: run C5b-O7 with no other
// browser on the machine, as BUILD-METHOD's one browser for any deciding run). The lines of both are kept in the record.
// 8.11.1's caps on draw calls and triangles and the frame rows on High with the wet mirror on stay C7's (C7 Finish).
import { spawnSync } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { distOf, guarded, report, REPO } from './c5blib.mjs';
const NAME = 'C5b-O7 C5\'s oracles and A1\'s frame budget still pass';
const SOURCE = 'STAGE-1-PROMPT 5 C5b Finish (C5\'s oracles and A1\'s frame budget still passing); A1 Finish; 8.11.2; BUILD-METHOD 4.5 point 4';
await guarded(NAME, SOURCE, async () => {
  const dist = distOf(process.argv);
  const misses = [], lines = {}, records = {}, tmp = mkdtempSync(join(tmpdir(), 'c5b-o7-'));
  const run = (label, args, out) => {
    const r = spawnSync('node', [...args, '--out', out], { encoding: 'utf8', env: process.env, maxBuffer: 64 << 20, timeout: 6 * 3600 * 1000 });
    lines[label] = (r.stdout || '').trim().split('\n').filter(Boolean).map((l) => l.slice(0, 600));
    if (existsSync(out)) { try { records[label] = JSON.parse(readFileSync(out, 'utf8')); } catch { records[label] = null; } }
    if (r.status !== 0) misses.push(`${label} exited ${r.status}: ${lines[label].filter((l) => /"pass":false|^FAIL/.test(l)).map((l) => l.slice(0, 240)).join(' | ') || (r.stderr || '').trim().slice(-300)}`);
  };
  run('C5', [join(REPO, 'test', 'oracles', 'C5', 'run.mjs'), dist], join(tmp, 'C5.json'));
  run('A1 O2,O10', [join(REPO, 'test', 'oracles', 'A1', 'run.mjs'), dist, '--only', 'O2,O10'], join(tmp, 'A1.json'));
  // A1's record with its details (the tick budget's percentiles), so a failure here can be read without a rerun
  const a1 = records['A1 O2,O10'];
  if (a1 && Array.isArray(a1.results)) lines['A1 detail'] = a1.results.map((x) => JSON.stringify({ id: x.id, pass: x.pass, detail: x.detail }).slice(0, 900));
  report(NAME, SOURCE, misses.length === 0, { misses: misses.slice(0, 20), lines });
});
