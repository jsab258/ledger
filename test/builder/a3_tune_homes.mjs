// Builds: 9.6 TP-03.7 (A3: one owner per fact; numbers only in data files, each with its src).
// The tune tables of src/game/tune/ were the prototype's homes of the numbers data/tune.json now carries (its rows
// whose src reads "prototype game/tune/<file>.js:<path>"). Each such number in a table becomes num('<its row>'), so
// data/tune.json is its one home and the table a view on it; a number only the table holds stays there for now.
// Refuses a row whose value differs from the table's (none did at A3).
//   node test/builder/a3_tune_homes.mjs [--dry]
import fs from 'node:fs';
import path from 'node:path';
import url from 'node:url';
import { createRequire } from 'node:module';

const HERE = path.dirname(url.fileURLToPath(import.meta.url));
const REPO = path.resolve(HERE, '..', '..');
const MODS = process.env.LEDGER_NODE_MODULES || '/home/claude/ready-start/node_modules';
const acorn = createRequire(path.join(path.resolve(MODS), '..', 'package.json'))('acorn');
const dry = process.argv.includes('--dry');

const tune = JSON.parse(fs.readFileSync(path.join(REPO, 'data', 'tune.json'), 'utf8')).numbers;
const bySrc = new Map();
for (const n of tune) {
  const m = /prototype game\/tune\/([a-z0-9_]+)\.js:([A-Za-z0-9_. ]+)/.exec(n.src || '');
  if (m && typeof n.value === 'number') bySrc.set(m[1] + ':' + m[2].trim(), n);
}
const keyName = (k) => (k.type === 'Identifier' ? k.name : String(k.value));
let total = 0;
const dir = path.join(REPO, 'src', 'game', 'tune');
for (const f of fs.readdirSync(dir).sort()) {
  const p = path.join(dir, f);
  const sys = f.replace(/\.js$/, '');
  let src = fs.readFileSync(p, 'utf8');
  const ast = acorn.parse(src, { ecmaVersion: 'latest', sourceType: 'module' });
  const edits = [];
  for (const node of ast.body) {
    if (node.type !== 'ExportNamedDeclaration' || !node.declaration || node.declaration.type !== 'VariableDeclaration') continue;
    for (const d of node.declaration.declarations) {
      if (d.id.name !== 'TUNE' || !d.init || d.init.type !== 'ObjectExpression') continue;
      (function go(obj, pre) {
        for (const prop of obj.properties) {
          if (prop.type !== 'Property' || prop.computed) continue;
          const q = pre ? pre + '.' + keyName(prop.key) : keyName(prop.key);
          const v = prop.value;
          const neg = v.type === 'UnaryExpression' && v.operator === '-' && v.argument.type === 'Literal';
          const lit = v.type === 'Literal' && typeof v.value === 'number' ? v : neg && typeof v.argument.value === 'number' ? v : null;
          if (lit) {
            const value = neg ? -v.argument.value : v.value;
            const row = bySrc.get(sys + ':' + q);
            if (row) {
              if (row.value !== value) throw new Error(`${f} ${q}: the table holds ${value}, data/tune.json ${row.key} holds ${row.value}`);
              edits.push({ start: v.start, end: v.end, text: `num('${row.key}')` });
            }
          } else if (v.type === 'ObjectExpression') go(v, q);
        }
      })(d.init, '');
    }
  }
  if (!edits.length) continue;
  edits.sort((a, b) => b.start - a.start);
  for (const e of edits) src = src.slice(0, e.start) + e.text + src.slice(e.end);
  const firstCode = ast.body.find((n) => n.type !== 'ImportDeclaration');
  const at = firstCode ? firstCode.start : 0;
  // the import goes before the first statement, after the header comment
  const head = src.slice(0, at);
  src = head + "// A3: each number data/tune.json also carries is read from there, its one home (num); the rest stay here for now.\nimport { num } from '../data.js';\n" + src.slice(at);
  total += edits.length;
  console.log(`${f}: ${edits.length} numbers read from data/tune.json`);
  if (!dry) fs.writeFileSync(p, src);
}
console.log(`${total} numbers in all${dry ? ' (dry run, nothing written)' : ''}`);
