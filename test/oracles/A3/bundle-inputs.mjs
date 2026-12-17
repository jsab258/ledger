// The data files the game's own bundle reads: esbuild's metafile for src/main.js, built with the options build.mjs
// uses (write nothing). Prints one JSON line: {"inputs": [paths relative to the repository]}. Used by A3-O1.
import fs from 'node:fs';
import path from 'node:path';
import url from 'node:url';
import { createRequire } from 'node:module';
const HERE = path.dirname(url.fileURLToPath(import.meta.url));
const REPO = path.resolve(HERE, '..', '..', '..');
const ready = process.env.LEDGER_READY_START || '/home/claude/ready-start';
const mods = [process.env.LEDGER_NODE_MODULES, path.join(ready, 'node_modules')].filter((d) => d && fs.existsSync(path.join(d, 'esbuild')));
if (!mods.length) { console.log(JSON.stringify({ error: 'no node_modules with esbuild (the ready-made start)' })); process.exit(3); }
const { build } = createRequire(path.join(mods[0], '..', 'package.json'))('esbuild');
const town = { name: 'town', setup(b) {
  b.onResolve({ filter: /one-sim\.wasm$/ }, () => ({ path: 'one-sim.wasm', namespace: 'town' }));
  b.onLoad({ filter: /.*/, namespace: 'town' }, () => ({ contents: new Uint8Array(0), loader: 'binary' }));
} };
const r = await build({
  entryPoints: [path.join(REPO, 'src', 'main.js')], bundle: true, format: 'iife', write: false, metafile: true,
  outfile: path.join(REPO, '.a3-bundle-unused.js'), logLevel: 'silent', nodePaths: mods, loader: { '.txt': 'text', '.svg': 'text' },
  define: { __LEDGER_BUILD__: '"a3"', __LEDGER_NO_TOWN__: 'false' }, plugins: [town],
});
// esbuild keys an input by its path plus its import attributes (" with { type: 'json' }") when one file is imported
// with more than one; the file read is the path alone (verifier amendment, 17 Dec 2026, B3's check 4).
const bare = (p) => p.replace(/ with \{.*\}$/, '');
console.log(JSON.stringify({ inputs: [...new Set(Object.keys(r.metafile.inputs).map((p) => path.relative(REPO, path.resolve(REPO, bare(p)))))] }));
