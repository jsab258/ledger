// The dead-rules check (harness/dead_rules.mjs), clean and with one planted fault: a copy of the source tree
// with one event emitted that nobody listens for. The clean copy must read the same count as the tree itself;
// the planted copy one more, naming the event. Run: node harness/tests/dead_rules_test.mjs [--src DIR] [--modules DIR]
import { cpSync, mkdtempSync, readFileSync, writeFileSync, rmSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const args = process.argv.slice(2);
const argOf = (n) => (args.includes(n) ? args[args.indexOf(n) + 1] : null);
const SRC = argOf('--src') || join(here, '..', '..', 'tools/lane/prototype/project/src');
const MODS = argOf('--modules') || process.env.LEDGER_NODE_MODULES || '/home/claude/rs-nm/node_modules';
const tool = join(here, '..', 'dead_rules.mjs');
const count = (src) => JSON.parse(execFileSync('node', [tool, '--src', src, '--modules', MODS, '--json'], { encoding: 'utf8' }).split('\nDEAD RULES')[0]);

const tmp = mkdtempSync(join(tmpdir(), 'dead-rules-'));
try {
  const base = count(SRC);
  cpSync(SRC, join(tmp, 'clean'), { recursive: true });
  cpSync(SRC, join(tmp, 'planted'), { recursive: true });
  const clean = count(join(tmp, 'clean'));
  const f = join(tmp, 'planted', 'game', 'econ.js');
  const text = readFileSync(f, 'utf8');
  if (!/from '\.\/core\.js'/.test(text)) throw new Error('econ.js no longer imports core.js; pick another file to plant in');
  writeFileSync(f, text + "\nemit('planted.nobody_listens', {});\n");
  const planted = count(join(tmp, 'planted'));
  const caught = planted.out.unheard.some((o) => /planted\.nobody_listens/.test(o.id + o.why));
  const ok1 = clean.total === base.total, ok2 = planted.total === base.total + 1 && caught;
  console.log((ok1 ? 'ok   ' : 'FAIL ') + `clean copy reads ${clean.total} (the tree itself ${base.total})`);
  console.log((ok2 ? 'ok   ' : 'FAIL ') + `planted event with no listener: ${planted.total}, caught ${caught}`);
  process.exit(ok1 && ok2 ? 0 : 1);
} finally {
  rmSync(tmp, { recursive: true, force: true });
}
