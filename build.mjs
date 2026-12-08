#!/usr/bin/env node
// The game's own build (the A1 oracles call it, then serve DIST). It assembles
// DIST from index.html, src/ and data/, stamps the git short sha as the build id,
// and refuses to ship a tree whose determinism lint or layer check fails.
//   node build.mjs --out DIST
import { execSync } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const args = process.argv.slice(2);
const argOf = (n) => (args.includes(n) ? args[args.indexOf(n) + 1] : null);
const out = resolve(argOf('--out') || join(here, 'dist'));

// 1. Guard: the simulation is deterministic and never calls upward (the oracles'
// own O5 and O8 run these too; failing here means failing there).
const lint = execSync(`node ${join(here, 'harness', 'determinism_lint.mjs')} --root ${here}`, {
  encoding: 'utf8',
  env: { ...process.env, LEDGER_NODE_MODULES: process.env.LEDGER_NODE_MODULES || '/home/claude/ready-start/node_modules' },
});
if (!lint.includes('DETERMINISM LINT: 0 in')) {
  console.error(lint);
  process.exit(1);
}

// 2. Assemble DIST.
rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'index.html'), readFileSync(join(here, 'index.html')));
for (const dir of ['src', 'data']) cpSync(join(here, dir), join(out, dir), { recursive: true });

// 3. Stamp the build id (a hex string, door-contract.schema.json).
let sha = '0000000';
try { sha = execSync('git rev-parse --short=7 HEAD', { cwd: here, encoding: 'utf8' }).trim(); } catch { /* not a git tree */ }
writeFileSync(join(out, 'src', 'buildid.mjs'), `// stamped by build.mjs\nexport const BUILD = '${sha}';\n`);

console.log(`built ${out} (build ${sha})`);
console.log('run: node test/oracles/A1/run.mjs ' + out + ' --ready-start /home/claude/ready-start');
