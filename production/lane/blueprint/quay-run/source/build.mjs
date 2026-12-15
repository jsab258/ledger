// Builds the published page: bundles src/main.js (with three.js) into one inline script inside src/index.html.
//   node build.mjs          writes dist/index.html, minified
//   node build.mjs --dev    unminified with source maps
// If round3/published.json exists (written by test/publish.mjs), its numbers, the telemetry digest and the list
// of files stored beside the page are put into the page for the notes.
import { build } from 'esbuild';
import fs from 'fs';
const dev = process.argv.includes('--dev');
await build({ entryPoints: ['src/main.js'], bundle: true, format: 'iife', outfile: 'dist/app.js', minify: !dev, sourcemap: dev ? 'inline' : false, target: 'es2020', legalComments: 'none', logLevel: 'warning' });
const js = fs.readFileSync('dist/app.js', 'utf8');
// the page around the script: src/index.html with the licence note in place and one marker left for the script
const lic = fs.readFileSync('node_modules/three/LICENSE', 'utf8').replace(/--/g, '- -').trim();
const tpl = fs.readFileSync('src/index.html', 'utf8').replace('<!--__LICENSE__-->', () => '<!-- This page includes the three.js library (https://threejs.org), used under its licence:\n\n' + lic + '\n-->');
if (tpl.split('/*__APP__*/').length !== 2 || /\r/.test(tpl)) throw new Error('src/index.html must hold the script marker exactly once and no carriage returns');
let pub = 'null';
if (fs.existsSync('round3/published.json')) pub = fs.readFileSync('round3/published.json', 'utf8').trim();
const safe = (t) => t.replace(/<\/script/g, '<\\/script').replace(/<!--/g, '<\\!--');
// The page's own text travels inside the script, so the page can save a copy of itself as one file (the menu's
// "Save this page to play with a controller"). Every "<" in it is written as \u003C, so nothing in it can end
// the script early; the script reads it back as the same text.
const tplLit = JSON.stringify(tpl).replace(/</g, '\\u003C').replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029');
// let the static menu paint first, then build the town
const app = 'window.QR_PUBLISHED=' + safe(pub) + ';\nwindow.QR_TEMPLATE=' + tplLit + ';\nsetTimeout(function(){\n' + safe(js) + '\n},60);';
if (/\r/.test(app)) throw new Error('the script holds a carriage return: the saved copy would differ from the page');
const html = tpl.replace('/*__APP__*/', () => app);
fs.writeFileSync('dist/index.html', html);
// the files published beside the page, copied next to the build so a local server can serve them too
for (const d of ['round2', 'round3']) if (fs.existsSync(d)) fs.cpSync(d, 'dist/' + d, { recursive: true });
console.log('built', (html.length / 1024).toFixed(0) + ' KB', pub === 'null' ? '(no published run embedded)' : '(published run embedded)');
