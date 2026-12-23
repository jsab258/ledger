// All the given files as one plain script: imports and exports taken off, one after another. The names are unique (pure.mjs checks).
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { HOME } from './load.mjs';
export function bundle(files) {
  return files.map((f) => '// ---- ' + f + '\n' + readFileSync(join(HOME, f), 'utf8')
    .replace(/^import [\s\S]*?from '[^']+';\n/gm, '')
    .replace(/^export \{[^}]*\};\n/gm, '')
    .replace(/^export (const|let|function|class) /gm, '$1 ')).join('\n');
}
