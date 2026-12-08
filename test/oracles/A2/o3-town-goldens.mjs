// A2-O3 The town's goldens unchanged: the town's files as at the opening, and the town still matching the C# rows.
// Written by the verifier opening A2 (run hb-20261208-1443-verify). Read-only to the builder from "A2 tests red".
// Source: STAGE-1-PROMPT heading 5, A2 Finish: "the town's goldens unchanged"; TECH-PLAN 2 layer 3 (the town is the
// wasm one-sim held to the C# goldens, reached only through the bridge); STAGE-1-PROMPT heading 2 (the town runs on
// one-sim from the ready-made start).
// Expected:
//   1. each file below is byte for byte as at the opening (stage-1-build 04950c39): the game's bridge and its cast
//      (src/game/sim/), the C# golden table (ue-probe/perception-golden/), the town's three data files
//      (production/specs/), the checks that read them (tools/lane/one-sim/wasm/checks.mjs, test_one_sim.mjs) and the
//      compiled town kept for the ready-made start (harness/ready-start/one-sim.wasm). Clearing dead rules never
//      reaches the town (its rules live in the C++ held to the goldens, not in src/game/'s JavaScript);
//   2. the town's own checks, run with the game's own bridge (src/game/sim/one-sim.mjs and one-sim-bridge.mjs copied
//      beside checks.mjs in a scratch folder) and the ready-made start's compiled town, through the front door
//      (--bridge-only: T2 to T12 against the C# Core's rows), end "one-sim tests: all passed" with exit 0.
// A regression guard: it already passes on the green A1 build at the opening (marked so in the README), since A2 must
// keep it, not make it.
import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync, mkdirSync, copyFileSync, existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { REPO, report, guarded } from '../A1/lib.mjs';
import { LOGS } from './common-logs.mjs';
const SOURCE = 'STAGE-1-PROMPT 5 A2 Finish ("the town\'s goldens unchanged"); TECH-PLAN 2 layer 3; STAGE-1-PROMPT 2 (one-sim from the ready-made start)';
const KEPT = [
  ['src/game/sim/hook-cast.txt', '158097d29c6fdf9f92100b714f8dcc43adf9906d3420f5daca71367f6e56fa6a'],
  ['src/game/sim/one-sim-bridge.mjs', '994b93d22757372b729d1c35c17be6a7981a94900fdf392697fc4ffcd7811edc'],
  ['src/game/sim/one-sim.mjs', '6185bad75bc393ea764d0370a5e12689b72f77b209f3fd52a13a0a56ae9a9f74'],
  ['ue-probe/perception-golden/part-01.txt', '395fcb6d981c4635756d77c106a39094647b474b7d53ee896c00b7e4d136d784'],
  ['ue-probe/perception-golden/part-02.txt', 'd91f13608e062708bd7aff2e2ce7e6961e0605ae16c8ba36acd27a1bd5d61128'],
  ['ue-probe/perception-golden/part-03.txt', 'a8e3af9617809844cdedeaab4eefd1ea9bfbbb607fbbc200cf74092fd23294fd'],
  ['ue-probe/perception-golden/part-04.txt', 'e212c0961e317f19add85ec53a428cfca9aac562518e038e8a1576242841c36f'],
  ['ue-probe/perception-golden/part-05.txt', '11b447e38c14bf52d0cea95d879bf34c665413a77a0f18975cd17d0ef83a81b7'],
  ['production/specs/hook-cast.json', '158097d29c6fdf9f92100b714f8dcc43adf9906d3420f5daca71367f6e56fa6a'],
  ['production/specs/quay-cast.json', '7325943af512ed9f4ea50fc7c70934907cc8e862bd2080a894b8f1ec426128c7'],
  ['production/specs/town-news.json', 'c7788693ab1f9901534cbee7a3c3201ccc7599a28a2334355ed160152a37bbac'],
  ['tools/lane/one-sim/wasm/checks.mjs', 'bfa1a06a336d57e46c6adcdd9f999e318940fd1ab2a5a4ba80bb6b789d837fe2'],
  ['tools/lane/one-sim/wasm/test_one_sim.mjs', '102cb33fdca92a88255284f09850327debcb52bcbcf346dc8465da3ba032b220'],
  ['harness/ready-start/one-sim.wasm', 'e25ce7e5529ccda35eafd70afcb2a3ef9aa0c7c3f8a09e733e5ed252cc794d9d'],
];
const READY = process.env.LEDGER_READY_START || '/home/claude/ready-start';
await guarded('A2-O3 town goldens unchanged', SOURCE, async () => {
  const changed = [];
  for (const [p, want] of KEPT) {
    const f = join(REPO, p);
    const got = existsSync(f) ? createHash('sha256').update(readFileSync(f)).digest('hex') : 'missing';
    if (got !== want) changed.push({ file: p, got: got.slice(0, 12) });
  }
  const goldenParts = readdirSync(join(REPO, 'ue-probe', 'perception-golden')).filter((f) => /^part-\d+\.txt$/.test(f)).sort();
  const extraParts = goldenParts.filter((f) => !KEPT.some(([p]) => p.endsWith('/' + f)));
  const dir = join(LOGS, 'town-checks');
  mkdirSync(dir, { recursive: true });
  for (const f of ['checks.mjs', 'test_one_sim.mjs']) copyFileSync(join(REPO, 'tools/lane/one-sim/wasm', f), join(dir, f));
  for (const f of ['one-sim.mjs', 'one-sim-bridge.mjs']) copyFileSync(join(REPO, 'src/game/sim', f), join(dir, f));
  writeFileSync(join(dir, 'table.txt'), goldenParts.map((f) => readFileSync(join(REPO, 'ue-probe', 'perception-golden', f), 'utf8')).join(''));
  const r = spawnSync('node', [join(dir, 'test_one_sim.mjs'), '--bridge-only', '--brain', join(READY, 'wasm', 'one-sim.wasm'), '--golden', join(dir, 'table.txt'), '--specs', join(REPO, 'production', 'specs')], { encoding: 'utf8', cwd: dir, maxBuffer: 64 << 20, timeout: 1800000 });
  const lines = (r.stdout || '').trim().split('\n');
  const verdict = lines.filter((l) => /^one-sim tests:/.test(l)).pop() || null;
  const fails = lines.filter((l) => /^(FAIL|fail)\b/.test(l)).slice(0, 6);
  const checksPass = r.status === 0 && verdict === 'one-sim tests: all passed';
  report('A2-O3 town goldens unchanged', SOURCE, changed.length === 0 && extraParts.length === 0 && checksPass, { changed, extraParts, exit: r.status, verdict, fails, oks: lines.filter((l) => /^ok\s/.test(l)).length });
});
