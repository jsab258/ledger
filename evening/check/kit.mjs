// A sealed kit for somebody who has never seen the evening: one program in a folder of their own, with the rules and the
// words packed inside, so that nothing but what a player sees can be read by accident.
//   node check/kit.mjs <folder> <mode> <where the log goes> [another evening folder to pack instead of this one]
// mode: type (in a talk he types, and marks every answer), free (types or chooses), ten (free, and stops after ten minutes
// of a player's time and asks five questions). Then, if wanted: how what Frank has is shown (book, none, look, lines), and a
// file with an evening to go on from ({ seed, S, offer, text }).
import { readFileSync, writeFileSync, mkdirSync, chmodSync, readdirSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { deflateRawSync } from 'node:zlib';
import { HOME } from './load.mjs';
const [folder, mode, log, root, know, saved] = process.argv.slice(2), from = resolve(root && root !== '-' ? root : HOME), json = (p) => JSON.parse(readFileSync(join(from, p), 'utf8'));
const { loadData } = await import(join(from, 'check/load.mjs')), rules = readdirSync(join(from, 'rules')).filter((f) => f.endsWith('.js')).sort((a, b) => (a === 'scenes.js') - (b === 'scenes.js') || (a < b ? -1 : 1)).map((f) => 'rules/' + f);
const plainly = (f) => readFileSync(f, 'utf8').replace(/^import [\s\S]*?from '[^']+';\n/gm, '').replace(/^export \{[^}]*\};\n/gm, '').replace(/^export (const|let|function|class) /gm, '$1 ');
const code = '\'use strict\';\nconst PLACES = ' + JSON.stringify(json('play/stage.json')) + ';\n' + rules.concat('play/standin.js', 'play/tell.js').map((f) => plainly(join(from, f))).join('\n') + '\n' + readFileSync(join(HOME, 'check/kit-inside.js'), 'utf8');
const packed = deflateRawSync(Buffer.from(JSON.stringify({ code, data: loadData() })), { level: 9 }).toString('base64');
mkdirSync(folder, { recursive: true });
const file = join(folder, 'evening');
writeFileSync(file, `#!/usr/bin/env node
const Z = require('node:zlib'), F = require('node:fs'), P = require('node:path');
const { code, data } = JSON.parse(Z.inflateRawSync(Buffer.from('${packed}', 'base64')));
new Function('DATA', 'NODE', code)(data, { Z, F, here: P.dirname(P.resolve(process.argv[1])), args: process.argv.slice(2), mode: '${mode}', know: '${know || 'book'}', from: ${saved ? readFileSync(saved, 'utf8') : 'null'}, log: '${resolve(log)}' });
`);
chmodSync(file, 0o755);
console.log(file);
