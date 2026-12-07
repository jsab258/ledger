#!/usr/bin/env node
// The determinism lint (BUILD-METHOD 4.12). In the simulation code (src/game/ and the town's bridge) it fails
// any Math.random, Date.now, performance.now, setTimeout, setInterval, requestAnimationFrame,
// crypto.getRandomValues or crypto.randomUUID, and any Date read with no argument (new Date(), Date()); the same
// through window., globalThis. or self., a computed name (Math['random']) or destructuring (const { random } =
// Math). Presentation (src/render/, ui.js, audio.js) may read frame time for drawing, so it is not read.
//   node harness/determinism_lint.mjs --root GAME [--modules DIR] [--json] [--max N]
//   node harness/determinism_lint.mjs --files F [F ...]        lint these files as simulation code
// GAME is the game's project root (the folder holding src/). Exit 0 clean (or at most --max); 1 a ban found;
// 3 nothing read (no simulation files found), so a lint that read nothing never reads as clean.
import fs from 'node:fs';
import path from 'node:path';
import url from 'node:url';
import { createRequire } from 'node:module';

const HERE = path.dirname(url.fileURLToPath(import.meta.url));
const args = process.argv.slice(2);
const argOf = (n) => (args.includes(n) ? args[args.indexOf(n) + 1] : null);
const MODS = argOf('--modules') || process.env.LEDGER_NODE_MODULES || path.join(HERE, '..', 'tools', 'lane', 'prototype', 'project', 'node_modules');
const acorn = createRequire(path.join(path.resolve(MODS), '..', 'package.json'))('acorn');

export const BANNED_MEMBERS = { Math: ['random'], Date: ['now'], performance: ['now'], crypto: ['getRandomValues', 'randomUUID'] };
export const BANNED_NAMES = ['setTimeout', 'setInterval', 'requestAnimationFrame'];
const GLOBALS = ['window', 'globalThis', 'self'];
export const SIM_DIRS = ['src/game'];
export const BRIDGE = /(^|\/)one-sim-bridge\.(m?js)$/;
export const PRESENTATION = [/^src\/render\//, /(^|\/)ui\.js$/, /(^|\/)audio\.js$/];

function propName(m) {
  if (!m.computed && m.property.type === 'Identifier') return m.property.name;
  if (m.computed && m.property.type === 'Literal' && typeof m.property.value === 'string') return m.property.value;
  return null;
}
// the object a member hangs off, with window./globalThis./self. taken away: 'Math', 'performance', ...
function baseName(o) {
  if (o.type === 'Identifier') return o.name;
  if (o.type === 'MemberExpression' && o.object.type === 'Identifier' && GLOBALS.includes(o.object.name)) return propName(o);
  return null;
}

export function lintSource(text, file = 'source') {
  const ast = acorn.parse(text, { ecmaVersion: 'latest', sourceType: 'module', locations: true, allowHashBang: true });
  const found = [];
  const hit = (n, what) => found.push({ file, line: n.loc.start.line, what });
  (function walk(n, parent, key) {
    if (!n || typeof n.type !== 'string') return;
    if (n.type === 'MemberExpression') {
      const b = baseName(n.object), p = propName(n);
      if (b && p && (BANNED_MEMBERS[b] || []).includes(p)) hit(n, b + '.' + p);
      if (n.object.type === 'Identifier' && GLOBALS.includes(n.object.name) && BANNED_NAMES.includes(p)) hit(n, n.object.name + '.' + p);
    }
    if (n.type === 'Identifier' && BANNED_NAMES.includes(n.name)) {
      const isKey = parent && ((parent.type === 'MemberExpression' && key === 'property' && !parent.computed) || (parent.type === 'Property' && key === 'key' && !parent.computed && !parent.shorthand));
      if (!isKey) hit(n, n.name);
    }
    if ((n.type === 'NewExpression' || n.type === 'CallExpression') && n.callee.type === 'Identifier' && n.callee.name === 'Date' && n.arguments.length === 0)
      hit(n, n.type === 'NewExpression' ? 'new Date()' : 'Date()');
    if (n.type === 'VariableDeclarator' && n.id.type === 'ObjectPattern' && n.init) {
      const b = baseName(n.init);
      for (const pr of n.id.properties) {
        const k = pr.type === 'Property' ? (pr.key.type === 'Identifier' ? pr.key.name : pr.key.value) : null;
        if (b && k && (BANNED_MEMBERS[b] || []).includes(k)) hit(pr, `{ ${k} } = ${b}`);
        if (b && GLOBALS.includes(b) && k && BANNED_NAMES.includes(k)) hit(pr, `{ ${k} } = ${b}`);
      }
    }
    for (const k of Object.keys(n)) {
      if (k === 'loc') continue;
      const v = n[k];
      if (Array.isArray(v)) v.forEach((c) => walk(c, n, k));
      else if (v && typeof v.type === 'string') walk(v, n, k);
    }
  })(ast, null, null);
  return found;
}

export function simFiles(root) {
  const out = [];
  const walkDir = (d) => {
    if (!fs.existsSync(d)) return;
    for (const f of fs.readdirSync(d).sort()) {
      const p = path.join(d, f);
      if (fs.statSync(p).isDirectory()) { if (f !== 'node_modules') walkDir(p); }
      else if (/\.m?js$/.test(f)) out.push(p);
    }
  };
  for (const d of SIM_DIRS) walkDir(path.join(root, d));
  // the town's bridge, wherever the game keeps it
  const walkAll = (d) => {
    if (!fs.existsSync(d)) return;
    for (const f of fs.readdirSync(d)) {
      const p = path.join(d, f);
      if (f === 'node_modules' || f === 'dist') continue;
      if (fs.statSync(p).isDirectory()) walkAll(p);
      else if (BRIDGE.test(f) && !out.includes(p)) out.push(p);
    }
  };
  walkAll(path.join(root, 'src'));
  return out.filter((p) => !PRESENTATION.some((re) => re.test(path.relative(root, p).replace(/\\/g, '/'))));
}

if (import.meta.url === url.pathToFileURL(process.argv[1]).href) {
  const root = argOf('--root');
  const files = args.includes('--files') ? args.slice(args.indexOf('--files') + 1).filter((a) => !a.startsWith('--')) : simFiles(path.resolve(root || '.'));
  if (!files.length) { console.log('DETERMINISM LINT: nothing read (no simulation files)'); process.exit(3); }
  const found = files.flatMap((f) => lintSource(fs.readFileSync(f, 'utf8'), root ? path.relative(root, f) : f));
  if (args.includes('--json')) console.log(JSON.stringify({ files: files.length, found }, null, 1));
  else for (const f of found) console.log(`${f.file}:${f.line}: ${f.what}`);
  console.log(`DETERMINISM LINT: ${found.length} in ${files.length} simulation files`);
  const max = argOf('--max');
  process.exit(found.length > (max !== null ? Number(max) : 0) ? 1 : 0);
}
