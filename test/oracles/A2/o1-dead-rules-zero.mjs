// A2-O1 The static dead-rules check reads zero on the game's own source.
// Written by the verifier opening A2 (run hb-20261208-1443-verify). Read-only to the builder from "A2 tests red".
// Source: STAGE-1-PROMPT heading 5, A2 Finish: "the dead-rules check reads zero"; TECH-PLAN 2 layer 4 ("dead_rules.mjs
// already lists events emitted with no listener and saved fields never read ... the aim is zero ... the plumbing hour
// brings it to zero and the build keeps it there"); COVERAGE-1.csv TP-02.2 and TP-02.4 (built in A2);
// production/lane/DEAD-RULES-1345.md ("The aim is zero").
// Expected: node harness/dead_rules.mjs --src REPO/src --modules MODULES prints "DEAD RULES: 0" on its last line,
// every one of its six kinds 0, and it read the game's source (exit 0, a count line present). MODULES is
// LEDGER_NODE_MODULES or the ready-made start's node_modules (/home/claude/ready-start/node_modules).
// Red at the opening: 231 (30 + 109 + 25 + 56 + 2 + 9) on stage-1-build 04950c39, the green A1 build.
import { spawnSync } from 'node:child_process';
import { join } from 'node:path';
import { REPO, HARNESS, report } from '../A1/lib.mjs';
const SOURCE = 'STAGE-1-PROMPT 5 A2 Finish ("the dead-rules check reads zero"); TECH-PLAN 2 layer 4; TP-02.2; TP-02.4; DEAD-RULES-1345.md';
const modules = process.env.LEDGER_NODE_MODULES || '/home/claude/ready-start/node_modules';
const r = spawnSync('node', [join(HARNESS, 'dead_rules.mjs'), '--src', join(REPO, 'src'), '--modules', modules], { encoding: 'utf8', env: process.env, maxBuffer: 64 << 20 });
const out = (r.stdout || '').trim().split('\n');
const last = out[out.length - 1] || '';
const m = /^DEAD RULES: (\d+)(?: \(([\d +]+)\))?$/.exec(last);
const kinds = m && m[2] ? m[2].split('+').map((x) => Number(x.trim())) : null;
const pass = r.status === 0 && !!m && Number(m[1]) === 0 && (!kinds || kinds.every((k) => k === 0));
const listed = out.filter((l) => l.startsWith('- ')).slice(0, 12);
report('A2-O1 dead rules zero', SOURCE, pass, { exit: r.status, last, kinds, first: listed, stderr: (r.stderr || '').trim().split('\n').slice(-2).join(' | ').slice(0, 300) });
