#!/usr/bin/env node
// The numbers lint, moved into the harness in phase 0 (BUILD-METHOD 4.12: "the existing numbers lint
// (tools/numbers.mjs) moves here too"). Its counting is the prototype's tools/numbers.mjs "left" check: every
// numeric literal other than 0, 1 and 2 is a number written in code. The stage 1 rule is "numbers only in data
// files, each with its src" (STAGE-1-PROMPT section 2), so the simulation code is read (src/game/, the scope of
// the determinism lint, and every file the record names), except the rule and tune tables (src/rules.js,
// src/game/tune/, src/data/); presentation (src/render/, ui.js, audio.js) is not read. A file may hold only as many numbers as
// harness/numbers-kept.json allows it, by reason (u unit conversions, i indexes and arithmetic, t text and
// layout, g places on the map, c camera and controls, a looks), and a file it does not name holds none.
// The record is the prototype's numbers_kept.json, frozen here: the builder cannot raise it (4.4).
//   node harness/numbers.mjs --root GAME [--modules DIR] [--json] [--max N] [--show]
// Exit 0 when every file is within its record (or the total over is at most --max); 1 over; 3 nothing read.
import fs from 'node:fs';
import path from 'node:path';
import url from 'node:url';
import { createRequire } from 'node:module';

const HERE = path.dirname(url.fileURLToPath(import.meta.url));
const args = process.argv.slice(2);
const argOf = (n) => (args.includes(n) ? args[args.indexOf(n) + 1] : null);
const MODS = argOf('--modules') || process.env.LEDGER_NODE_MODULES || path.join(HERE, '..', 'tools', 'lane', 'prototype', 'project', 'node_modules');
const acorn = createRequire(path.join(path.resolve(MODS), '..', 'package.json'))('acorn');
const TRIVIAL = new Set(['0', '1', '2']);
const TABLES = [/^src\/rules\.js$/, /^src\/game\/tune\//, /^src\/data\//];

export function literals(src) {
  const ast = acorn.parse(src, { ecmaVersion: 'latest', sourceType: 'module', locations: true });
  const out = [];
  (function walk(n) {
    if (!n || typeof n.type !== 'string') return;
    if (n.type === 'Literal' && typeof n.value === 'number' && !TRIVIAL.has(n.raw)) out.push({ start: n.start, end: n.end, raw: n.raw, line: n.loc.start.line });
    for (const k in n) {
      const v = n[k];
      if (Array.isArray(v)) v.forEach(walk);
      else if (v && typeof v.type === 'string') walk(v);
    }
  })(ast);
  return out.sort((a, b) => a.start - b.start);
}

export function check(root, kept) {
  const files = [];
  const walkDir = (d) => {
    for (const f of fs.readdirSync(d).sort()) {
      const p = path.join(d, f);
      if (fs.statSync(p).isDirectory()) { if (f !== 'node_modules' && f !== 'sim') walkDir(p); }
      else if (/\.m?js$/.test(f)) files.push(path.relative(root, p).replace(/\\/g, '/'));
    }
  };
  if (fs.existsSync(path.join(root, 'src', 'game'))) walkDir(path.join(root, 'src', 'game'));
  for (const f of Object.keys(kept)) if (!files.includes(f) && fs.existsSync(path.join(root, f))) files.push(f);
  const rows = [];
  for (const f of files) {
    if (TABLES.some((re) => re.test(f))) continue;
    const n = literals(fs.readFileSync(path.join(root, f), 'utf8'));
    const allowed = Object.values(kept[f] || {}).reduce((a, b) => a + b, 0);
    rows.push({ file: f, numbers: n.length, allowed, over: Math.max(0, n.length - allowed), lines: n.slice(0, 50).map((l) => l.line) });
  }
  return rows;
}

if (import.meta.url === url.pathToFileURL(process.argv[1]).href) {
  const root = path.resolve(argOf('--root') || '.');
  const kept = JSON.parse(fs.readFileSync(argOf('--kept') || path.join(HERE, 'numbers-kept.json'), 'utf8'));
  const rows = check(root, kept);
  if (!rows.length) { console.log('NUMBERS LINT: nothing read'); process.exit(3); }
  const over = rows.filter((r) => r.over > 0);
  const total = over.reduce((a, r) => a + r.over, 0);
  if (args.includes('--json')) console.log(JSON.stringify({ files: rows.length, total, over }, null, 1));
  else for (const r of over) console.log(`FAIL ${r.file}: ${r.numbers} numbers, the record allows ${r.allowed}` + (args.includes('--show') ? ' (lines ' + r.lines.join(', ') + ')' : ''));
  console.log(`NUMBERS LINT: ${total} numbers over the record in ${over.length} of ${rows.length} files`);
  const max = argOf('--max');
  process.exit(total > (max !== null ? Number(max) : 0) ? 1 : 0);
}
