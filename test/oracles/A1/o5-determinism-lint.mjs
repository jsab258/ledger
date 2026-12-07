// A1-O5 The determinism lint is clean.
// Source: STAGE-1-PROMPT heading 5, A1 Finish: "the determinism lint clean"; STAGE-1-PROMPT heading 2 build rules
// (simulation code, src/game/ and the town's bridge: no Math.random, Date.now, performance.now, setTimeout,
// setInterval, requestAnimationFrame, crypto.getRandomValues, crypto.randomUUID, or Date read with no argument).
// Expected: node harness/determinism_lint.mjs --root REPO exits 0 (clean). Exit 1 (a ban found) or 3 (nothing
// read: no simulation files) fails. LEDGER_NODE_MODULES names the ready-made start's node_modules.
import { spawnSync } from 'node:child_process';
import { join } from 'node:path';
import { REPO, HARNESS, report } from './lib.mjs';
const SOURCE = 'STAGE-1-PROMPT 5 A1 Finish ("the determinism lint clean"); STAGE-1-PROMPT 2 build rules';
const r = spawnSync('node', [join(HARNESS, 'determinism_lint.mjs'), '--root', REPO], { encoding: 'utf8', env: process.env });
report('A1-O5 determinism lint', SOURCE, r.status === 0, `determinism_lint exit ${r.status}: ${(r.stdout + r.stderr).trim().split('\n').slice(-4).join(' | ').slice(0, 500)}`);
