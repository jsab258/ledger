// Bundles src/main.js with esbuild and inlines it into src/index.html -> game.html.
import { build } from 'esbuild';
import { readFileSync, writeFileSync, statSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const minify = !process.argv.includes('--dev');

const result = await build({
  entryPoints: [join(here, 'src/main.js')],
  bundle: true,
  format: 'iife',
  target: 'es2020',
  minify,
  write: false,
  legalComments: 'none',
});
const js = result.outputFiles[0].text;
let html = readFileSync(join(here, 'src/index.html'), 'utf8');
html = html.replace('/*__APP__*/', () => js);
const out = join(here, 'game.html');
writeFileSync(out, html);
const kb = (statSync(out).size / 1024).toFixed(1);
console.log(`built game.html: ${kb} KB (js ${(js.length / 1024).toFixed(1)} KB)`);
