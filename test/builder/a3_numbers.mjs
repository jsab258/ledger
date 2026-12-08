// Builds: 9.6 TP-03.7 (A3: numbers only in data files, each with its src; the numbers lint clean).
// The builder's mover of numbers written in simulation code into data/tune.json, read back by num() (src/game/data.js)
// as constants at module load, so a missing row is a fault at start and the step pays nothing.
//   node test/builder/a3_numbers.mjs propose FILE... > MAP.json   one row per literal the lint counts, with a key named
//                                                                 from its place in the code (edit the keys if needed)
//   node test/builder/a3_numbers.mjs apply MAP.json               rewrites each file and adds the missing tune rows
// A row of the map: {file, line, raw, value, key, unit, note}. Rows with one key share one constant and one tune row
// (one owner per fact); a key data/tune.json already holds with the same value is reused, never written twice; a key
// it holds with another value is refused. New tune rows say where the number came from and are marked "builder's
// first value" (STAGE-1-PROMPT heading 3). LEDGER_NODE_MODULES names the ready-made start's node_modules (acorn).
import fs from 'node:fs';
import path from 'node:path';
import url from 'node:url';
import { createRequire } from 'node:module';

const HERE = path.dirname(url.fileURLToPath(import.meta.url));
const REPO = path.resolve(HERE, '..', '..');
const MODS = process.env.LEDGER_NODE_MODULES || '/home/claude/ready-start/node_modules';
const acorn = createRequire(path.join(path.resolve(MODS), '..', 'package.json'))('acorn');
const TRIVIAL = new Set(['0', '1', '2']);
const RUN = 'hb-20261208-2044-build';

const snake = (s) => String(s).replace(/([a-z0-9])([A-Z])/g, '$1_$2').replace(/[^A-Za-z0-9]+/g, '_').replace(/^_|_$/g, '').toLowerCase();
function nameOf(n) {
  if (!n) return null;
  if (n.type === 'Identifier') return n.name;
  if (n.type === 'MemberExpression') return n.computed ? nameOf(n.object) : n.property.name || n.property.value;
  if (n.type === 'CallExpression') return nameOf(n.callee);
  if (n.type === 'Literal' && typeof n.value === 'string') return n.value;
  return null;
}

function walk(src) {
  const ast = acorn.parse(src, { ecmaVersion: 'latest', sourceType: 'module', locations: true });
  const out = [];
  (function go(n, parents) {
    if (!n || typeof n.type !== 'string') return;
    if (n.type === 'Literal' && typeof n.value === 'number' && !TRIVIAL.has(n.raw)) out.push({ node: n, parents: parents.slice() });
    for (const k in n) {
      const v = n[k];
      if (Array.isArray(v)) v.forEach((x) => go(x, parents.concat([n])));
      else if (v && typeof v.type === 'string') go(v, parents.concat([n]));
    }
  })(ast, []);
  return { ast, out };
}

function guess(lit, parents) {
  let child = lit;
  for (let i = parents.length - 1; i >= 0; i--) {
    const p = parents[i];
    if (p.type === 'UnaryExpression') { child = p; continue; }
    if (p.type === 'AssignmentExpression' && p.right === child) return nameOf(p.left);
    if (p.type === 'VariableDeclarator' && p.init === child) return nameOf(p.id);
    if (p.type === 'Property' && p.value === child) return nameOf(p.key);
    if (p.type === 'AssignmentPattern' && p.right === child) return nameOf(p.left);
    if (p.type === 'BinaryExpression' || p.type === 'LogicalExpression') {
      const other = p.left === child ? p.right : p.left;
      const nm = nameOf(other);
      if (nm) return nm;
      child = p; continue;
    }
    if (p.type === 'CallExpression' || p.type === 'NewExpression') {
      const callee = nameOf(p.callee);
      const s = p.arguments.find((a) => a.type === 'Literal' && typeof a.value === 'string');
      return [callee, s && s.value.length < 24 ? s.value : null, 'arg', p.arguments.indexOf(child)].filter((x) => x !== null && x !== undefined).join('_');
    }
    if (p.type === 'MemberExpression' && p.property === child) return nameOf(p.object) + '_index';
    if (p.type === 'ConditionalExpression' || p.type === 'ArrayExpression' || p.type === 'TemplateLiteral') { child = p; continue; }
    if (p.type === 'SwitchCase') return 'case';
    child = p;
  }
  return 'n';
}

function propose(files) {
  const rows = [];
  for (const rel of files) {
    const src = fs.readFileSync(path.join(REPO, rel), 'utf8');
    const lines = src.split('\n');
    const sys = path.basename(rel, '.js');
    const group = 'code.' + (rel.includes('/pieces/') ? 'pieces.' : rel.startsWith('src/game/') ? '' : 'top.') + sys;
    for (const { node, parents } of walk(src).out) {
      const text = lines[node.loc.start.line - 1];
      let key;
      if (node.value === 1440) key = 'clock.game_minutes_per_day';
      else if (node.value === 60 && /1440|[Hh]our|gameMin|\* 60|\/ 60/.test(text)) key = 'clock.game_minutes_per_hour';
      else key = group + '.' + (snake(guess(node, parents)) || 'n');
      rows.push({ file: rel, line: node.loc.start.line, col: node.loc.start.column, raw: node.raw, value: node.value, key, unit: '', note: text.trim().slice(0, 140) });
    }
  }
  // the same key with two values in one file: each value its own key
  const byKey = new Map();
  for (const r of rows) {
    const k = r.key;
    if (!byKey.has(k)) byKey.set(k, new Set());
    byKey.get(k).add(r.value);
  }
  for (const r of rows) if (byKey.get(r.key).size > 1) r.key = r.key + '_' + String(r.raw).replace('.', 'p').replace('-', 'm');
  return rows;
}

function constName(key) {
  return 'N_' + key.replace(/^code\.(pieces\.|top\.)?[a-z0-9_]+\./, '').replace(/^clock\./, '').toUpperCase().replace(/[^A-Z0-9]+/g, '_');
}

function apply(mapPath) {
  const rows = JSON.parse(fs.readFileSync(mapPath, 'utf8'));
  const tunePath = path.join(REPO, 'data', 'tune.json');
  const tuneRaw = fs.readFileSync(tunePath, 'utf8');
  const tune = JSON.parse(tuneRaw);
  const have = new Map(tune.numbers.map((n) => [n.key, n]));
  const keys = new Map();
  for (const r of rows) {
    if (keys.has(r.key) && keys.get(r.key).value !== r.value) throw new Error('key ' + r.key + ' given two values');
    if (!keys.has(r.key)) keys.set(r.key, { value: r.value, rows: [] });
    keys.get(r.key).rows.push(r);
  }
  let added = 0;
  for (const [key, k] of keys) {
    if (have.has(key)) {
      if (have.get(key).value !== k.value) throw new Error('data/tune.json holds ' + key + ' as ' + have.get(key).value + ', not ' + k.value);
      continue;
    }
    const where = [...new Set(k.rows.map((r) => r.file + ' line ' + r.line))].join(', ');
    const row = { key, value: k.value, unit: k.rows[0].unit || '', group: key.split('.').slice(0, -1).join('.'),
      src: "carried from code at A3 (" + RUN + "): " + where + "; builder's first value",
      basis: 'code', chosen: false, status: 'working', note: k.rows[0].note };
    tune.numbers.push(row);
    have.set(key, row);
    added++;
  }
  const byFile = new Map();
  for (const r of rows) {
    if (!byFile.has(r.file)) byFile.set(r.file, []);
    byFile.get(r.file).push(r);
  }
  for (const [rel, rs] of byFile) {
    const p = path.join(REPO, rel);
    let src = fs.readFileSync(p, 'utf8');
    const { ast, out } = walk(src);
    const at = new Map(out.map(({ node, parents }) => [node.loc.start.line + ':' + node.loc.start.column, { node, parents }]));
    const edits = [];
    const used = new Map();
    for (const r of rs) {
      const hit = at.get(r.line + ':' + r.col);
      if (!hit || hit.node.raw !== r.raw) throw new Error(rel + ' line ' + r.line + ': no literal ' + r.raw + ' there');
      const name = constName(r.key);
      if (used.has(name) && used.get(name) !== r.key) throw new Error(rel + ': two keys make the name ' + name);
      used.set(name, r.key);
      const parent = hit.parents[hit.parents.length - 1];
      const asKey = parent && parent.type === 'Property' && parent.key === hit.node && !parent.computed;
      edits.push({ start: hit.node.start, end: hit.node.end, text: asKey ? '[' + name + ']' : name });
    }
    edits.sort((a, b) => b.start - a.start);
    for (const e of edits) src = src.slice(0, e.start) + e.text + src.slice(e.end);
    // the constants, after the last import; num imported from data.js if the file does not have it
    const imports = ast.body.filter((n) => n.type === 'ImportDeclaration');
    const dataRel = path.relative(path.dirname(p), path.join(REPO, 'src', 'game', 'data.js')).replace(/\\/g, '/');
    const dataSpec = dataRel.startsWith('.') ? dataRel : './' + dataRel;
    const hasNum = imports.some((n) => n.source.value === dataSpec && n.specifiers.some((s) => s.imported && s.imported.name === 'num'));
    const decl = [...used].sort().map(([name, key]) => `const ${name} = num('${key}');`);
    const block = (hasNum ? '' : `import { num } from '${dataSpec}';\n`) + '// numbers from data/tune.json (A3: numbers only in data files, each with its src)\n' + decl.join('\n') + '\n';
    // place after the last import as it now stands (offsets unchanged above the first edit, which follows the imports)
    const lastImport = imports.length ? imports[imports.length - 1] : null;
    let insertAt = lastImport ? lastImport.end : 0;
    if (lastImport) { while (src[insertAt] && src[insertAt] !== '\n') insertAt++; insertAt++; }
    else { const m = src.match(/^(\/\/[^\n]*\n)*/); insertAt = m ? m[0].length : 0; }
    src = src.slice(0, insertAt) + block + src.slice(insertAt);
    fs.writeFileSync(p, src);
  }
  fs.writeFileSync(tunePath, JSON.stringify(tune, null, 1) + '\n');
  console.log(`applied ${rows.length} numbers in ${byFile.size} files; ${added} new rows in data/tune.json`);
}

const [mode, ...rest] = process.argv.slice(2);
if (mode === 'propose') console.log(JSON.stringify(propose(rest), null, 1));
else if (mode === 'apply') apply(rest[0]);
else { console.log('use: propose FILE... | apply MAP.json'); process.exit(2); }
