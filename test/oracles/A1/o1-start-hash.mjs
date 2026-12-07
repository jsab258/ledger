// A1-O1 The start matches its hash.
// Source: STAGE-1-PROMPT heading 5, A1 Finish: "the start matches its hash"; blueprint 9.13.3: "The one-shot's
// first hour does plumbing before any story: check the ready-made start"; TP-09 "Plumbing hour before any story".
// Expected: tools/lane/build/ready_start.py check exits 0 (every file of the ready-made start matches
// harness/ready-start.json by size and SHA-256). Exit 1 (a difference) or 3 (nothing to check) fails.
import { spawnSync } from 'node:child_process';
import { join } from 'node:path';
import { REPO, report } from './lib.mjs';
const SOURCE = 'STAGE-1-PROMPT 5 A1 Finish: "the start matches its hash"; blueprint 9.13.3; TP-09';
const out = process.argv[2] ? ['--out', process.argv[2]] : [];
const r = spawnSync('python3', [join(REPO, 'tools', 'lane', 'build', 'ready_start.py'), 'check', ...out], { encoding: 'utf8' });
report('A1-O1 start hash', SOURCE, r.status === 0, `ready_start.py check exit ${r.status}: ${(r.stdout + r.stderr).trim().split('\n').slice(-3).join(' | ').slice(0, 400)}`);
