// The town as it stood before this work: a copy of that commit, made once in the temporary folder. A check that is asked
// for it (--before) calls this first, before anything opens the town.
import { existsSync, mkdirSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import os from 'node:os';
import path from 'node:path';
export const BASE = 'a83022f7a';
export function theOldTown() {
  if (process.env.TOWN_REPO) return;
  const root = path.resolve(import.meta.dirname, '..', '..'), at = path.join(os.tmpdir(), 'ledger-town-' + BASE);
  if (!existsSync(path.join(at, 'src', 'state.js'))) {
    mkdirSync(at, { recursive: true });
    execFileSync('tar', ['-x', '-C', at], { input: execFileSync('git', ['archive', BASE, 'src', 'data', 'harness'], { cwd: root, maxBuffer: 1 << 29 }) });
  }
  process.env.TOWN_REPO = at;
}
