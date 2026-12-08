// A1 builder's helper (B-006; TP-09): a scratch page WITHOUT the real town, for plumbing checks only, in a session
// where node build.mjs --scratch-no-town cannot run because the repository's copy of the bundler has no program
// for the machine. It does what that build does and nothing more: the same entry, the same options, an empty
// town, and the mark that makes the page say in FAULTS that it is not the game, so it can never pass as the game
// (O6 fails on it, as it must). Nothing is fetched and nothing is written into the repository.
//   node test/builder/a1_scratch_page.mjs OUT_DIR BUNDLER_MODULES [LIBRARY_MODULES]
// OUT_DIR: a folder outside the repository. BUNDLER_MODULES: a node_modules folder whose bundler runs on this
// machine. LIBRARY_MODULES: where the drawing library is read from (unless told, the repository's own copy under
// tools/lane/prototype/project/node_modules). The art is owed, never fetched: an empty file stands in for each
// ground and wall picture and for the people file, only so that the oracles' page server, which stops at the
// first file it cannot find, keeps serving; the page then draws its simple figures on plain ground.
// Then, with a browser driver on NODE_PATH: node test/builder/a1_probe_spikes.mjs OUT_DIR LOGFILE 1990 600
import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
import url from 'node:url';

const HERE = path.resolve(path.dirname(url.fileURLToPath(import.meta.url)), '..', '..');
const [outArg, bundlerArg, libraryArg] = process.argv.slice(2);
if (!outArg || !bundlerArg) {
  console.log('usage: node test/builder/a1_scratch_page.mjs OUT_DIR BUNDLER_MODULES [LIBRARY_MODULES]');
  process.exit(2);
}
const out = path.resolve(outArg);
if (out === HERE || out.startsWith(HERE + path.sep)) {
  console.log('NOTHING BUILT: the scratch page goes outside the repository, not into ' + out);
  process.exit(2);
}
const bundler = path.resolve(bundlerArg);
const library = path.resolve(libraryArg || path.join(HERE, 'tools', 'lane', 'prototype', 'project', 'node_modules'));
if (!fs.existsSync(path.join(bundler, 'esbuild')) || !fs.existsSync(path.join(library, 'three'))) {
  console.log('NOTHING BUILT: no bundler in ' + bundler + ' or no drawing library in ' + library);
  process.exit(3);
}
const { build } = createRequire(path.join(bundler, '..', 'package.json'))('esbuild');
const town = {
  name: 'no town',
  setup(b) {
    b.onResolve({ filter: /one-sim\.wasm$/ }, () => ({ path: 'none', namespace: 'town' }));
    b.onLoad({ filter: /.*/, namespace: 'town' }, () => ({ contents: new Uint8Array(0), loader: 'binary' }));
  },
};
fs.mkdirSync(out, { recursive: true });
const outfile = path.join(out, 'ledger.js');
await build({
  entryPoints: [path.join(HERE, 'src', 'main.js')],
  bundle: true,
  format: 'iife',
  minify: true,
  outfile,
  logLevel: 'warning',
  nodePaths: [library],
  loader: { '.txt': 'text' },
  define: { __LEDGER_BUILD__: JSON.stringify('scratch-no-town'), __LEDGER_NO_TOWN__: 'true' },
  plugins: [town],
});
fs.copyFileSync(path.join(HERE, 'src', 'index.html'), path.join(out, 'index.html'));
const standIns = ['people.txt', 'people.jpg', 'people_lo.jpg'];
for (const ground of ['road', 'plaza', 'wood', 'plaster', 'stone']) standIns.push('tx_' + ground + '_d.jpg', 'tx_' + ground + '_n.jpg');
for (const f of standIns) if (!fs.existsSync(path.join(out, f))) fs.writeFileSync(path.join(out, f), '');
console.log(`scratch page written to ${out}: ${(fs.statSync(outfile).size / 1024).toFixed(0)} KB | NO REAL TOWN, not the game | ${standIns.length} empty files stand in for the art (owed, never fetched)`);
