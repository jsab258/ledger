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
// 5.12.9 item 12 (C5-O5): the world's lettering faces (data/letters-and-print.json world_faces), each with its OFL
// text, into DIST/fonts from the repository's own production/fonts: the working tree where that folder is checked
// out, else the repository's objects already on this machine. Never the network (git is told not to fetch a
// missing object), so a face this copy does not hold is named as owed here and is a fault on the page (faces.js).
const faces = JSON.parse(fs.readFileSync(path.join(HERE, 'data', 'letters-and-print.json'), 'utf8')).world_faces || [];
const tracked = (rel) => {
  const p = path.join(HERE, rel);
  if (fs.existsSync(p)) return fs.readFileSync(p);
  try {
    return execFileSync('git', ['cat-file', 'blob', 'HEAD:' + rel], { cwd: HERE, env: { ...process.env, GIT_NO_LAZY_FETCH: '1' }, maxBuffer: 16 << 20, stdio: ['ignore', 'pipe', 'ignore'] });
  } catch {
    return null;
  }
};
for (const f of faces)
  for (const [from, to] of [[f.file, f.served], [f.licence_text, f.licence_served]]) {
    const bytes = from && to ? tracked(from) : null;
    if (!bytes) {
      owed.push(`the lettering face file ${from} is not in this copy: not shipped`);
      continue;
    }
    fs.mkdirSync(path.dirname(path.join(out, to)), { recursive: true });
    fs.writeFileSync(path.join(out, to), bytes);
  }
const kb = (f) => (fs.statSync(f).size / 1024).toFixed(0) + ' KB';
console.log(`built ${outfile} ${kb(outfile)} build ${id}${haveTown ? '' : ' | NO REAL TOWN (scratch)'}${owed.length ? ' | ' + owed.join('; ') : ''}`);
