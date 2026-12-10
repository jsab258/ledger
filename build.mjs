// The game's own build (BLUEPRINT 9.13.3; TECH-PLAN 7): bundles src/main.js into DIST/ledger.js and copies the
// page and the art beside it. DIST (default dist/) is the folder the oracles are given.
//   node build.mjs [--out DIR] [--dev] [--ready-start DIR] [--scratch-no-town]
// The compiled town (one-sim.wasm) and the art come from the ready-made start (default /home/claude/ready-start,
// or LEDGER_READY_START), checked by tools/lane/build/ready_start.py; they are never copied into the repository.
// Without the ready-made start nothing is built (exit 3), unless --scratch-no-town is given: that writes a page
// with no real town in it, for the builder's own plumbing checks only. Such a page says so in FAULTS, so it can
// never pass as the game.
import { createRequire } from 'node:module';
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import url from 'node:url';

const HERE = path.dirname(url.fileURLToPath(import.meta.url));
const args = process.argv.slice(2);
const argOf = (n) => (args.includes(n) ? args[args.indexOf(n) + 1] : null);
const dev = args.includes('--dev');
const scratch = args.includes('--scratch-no-town');
const out = path.resolve(argOf('--out') || path.join(HERE, 'dist'));
const ready = path.resolve(argOf('--ready-start') || process.env.LEDGER_READY_START || '/home/claude/ready-start');
const wasm = path.join(ready, 'wasm', 'one-sim.wasm');
const art = path.join(ready, 'art');
const haveTown = fs.existsSync(wasm);
if (!haveTown && !scratch) {
  console.log(`NOTHING BUILT: no compiled town at ${wasm} (the ready-made start is missing). --scratch-no-town builds a page without it, for plumbing checks only.`);
  process.exit(3);
}
const mods = [process.env.LEDGER_NODE_MODULES, path.join(ready, 'node_modules'), path.join(HERE, 'node_modules')].filter((d) => d && fs.existsSync(path.join(d, 'esbuild')));
if (!mods.length) {
  console.log('NOTHING BUILT: no node_modules with esbuild (the ready-made start, LEDGER_NODE_MODULES, or npm ci here).');
  process.exit(3);
}
const { build } = createRequire(path.join(mods[0], '..', 'package.json'))('esbuild');
const TOKEN = '@@LEDGER-BUILD-ID@@';
// the town's compiled code travels inside ledger.js, read from the ready-made start where it lives
const town = {
  name: 'town',
  setup(b) {
    b.onResolve({ filter: /one-sim\.wasm$/ }, () => ({ path: wasm, namespace: 'town' }));
    b.onLoad({ filter: /.*/, namespace: 'town' }, () => ({ contents: haveTown ? fs.readFileSync(wasm) : new Uint8Array(0), loader: 'binary' }));
  },
};
fs.mkdirSync(out, { recursive: true });
const outfile = path.join(out, 'ledger.js');
await build({
  entryPoints: [path.join(HERE, 'src', 'main.js')],
  bundle: true,
  format: 'iife',
  minify: !dev,
  sourcemap: dev,
  outfile,
  logLevel: 'warning',
  nodePaths: mods,
  loader: { '.txt': 'text' },
  define: { __LEDGER_BUILD__: JSON.stringify(TOKEN), __LEDGER_NO_TOWN__: JSON.stringify(!haveTown) },
  plugins: [town],
});
// the build's id: the hash of the bundle as built, written into it afterwards
const text = fs.readFileSync(outfile, 'utf8');
const id = createHash('sha256').update(text).digest('hex').slice(0, 12);
fs.writeFileSync(outfile, text.split(TOKEN).join(id));
fs.copyFileSync(path.join(HERE, 'src', 'index.html'), path.join(out, 'index.html'));
const owed = [];
const ART = /^(people(_lo)?\.jpg|people\.txt|tx_(road|plaza|wood|plaster|stone)_[dn]\.jpg)$/;
if (fs.existsSync(art)) {
  for (const f of fs.readdirSync(art)) if (ART.test(f)) fs.copyFileSync(path.join(art, f), path.join(out, f));
} else owed.push('the art (13 picture and rig files) is not in this build: owed, never fetched');
// The world's lettering faces: the repository's own OFL files under production/fonts, copied beside the page as
// fonts/ (B-002, B-116). A sparse copy that lacks production/fonts reads the same files from the branch's git
// objects, so every copy builds the same page; a missing file is owed art, never fetched.
const FONT_FILES = [
  ['oswald/Oswald[wght].ttf', 'Oswald.ttf'],
  ['oswald/OFL.txt', 'OFL-Oswald.txt'],
  ['alfa-slab-one/AlfaSlabOne-Regular.ttf', 'AlfaSlabOne-Regular.ttf'],
  ['alfa-slab-one/OFL.txt', 'OFL-AlfaSlabOne.txt'],
  ['marcellus-sc/MarcellusSC-Regular.ttf', 'MarcellusSC-Regular.ttf'],
  ['marcellus-sc/OFL.txt', 'OFL-MarcellusSC.txt'],
  ['fraunces/Fraunces[SOFT,WONK,opsz,wght].ttf', 'Fraunces.ttf'],
  ['fraunces/OFL.txt', 'OFL-Fraunces.txt'],
  ['courier-prime/CourierPrime-Regular.ttf', 'CourierPrime-Regular.ttf'],
  ['courier-prime/CourierPrime-Bold.ttf', 'CourierPrime-Bold.ttf'],
  ['courier-prime/OFL.txt', 'OFL-CourierPrime.txt'],
];
fs.mkdirSync(path.join(out, 'fonts'), { recursive: true });
const fontBytes = (rel) => {
  const p = path.join(HERE, 'production', 'fonts', rel);
  if (fs.existsSync(p)) return fs.readFileSync(p);
  try {
    return execFileSync('git', ['-C', HERE, 'show', `HEAD:production/fonts/${rel}`], { maxBuffer: 64 << 20, encoding: 'buffer' });
  } catch (e) {
    return null;
  }
};
let fontMissing = 0;
for (const [rel, name] of FONT_FILES) {
  const b = fontBytes(rel);
  if (b) fs.writeFileSync(path.join(out, 'fonts', name), b);
  else fontMissing++;
}
if (fontMissing) owed.push(`the lettering faces (${fontMissing} file(s)) are not in this build: owed art, never fetched`);
const kb = (f) => (fs.statSync(f).size / 1024).toFixed(0) + ' KB';
console.log(`built ${outfile} ${kb(outfile)} build ${id}${haveTown ? '' : ' | NO REAL TOWN (scratch)'}${owed.length ? ' | ' + owed.join('; ') : ''}`);
