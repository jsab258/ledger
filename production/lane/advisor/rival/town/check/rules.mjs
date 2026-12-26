// RULES.csv: one row for each part of ../PARTS.csv. node check/rules.mjs [lot] after node lives.mjs. Reads check/parts.txt (part -> rules),
// finds each rule in the code, counts how often it was met in out/uses.json, and draws forty parts by lot.
import fs from 'node:fs'; import path from 'node:path'; import { createHash } from 'node:crypto';
import { HOME } from '../load.mjs';
const csv = (s) => (/[",\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s), read = (l) => { const o = []; let c = '', q = false; for (const ch of l) { if (ch === '"') q = !q; else if (ch === ',' && !q) { o.push(c); c = ''; } else c += ch; } o.push(c); return o; };
const parts = fs.readFileSync(path.join(HOME, '..', 'PARTS.csv'), 'utf8').trim().split('\n').slice(1).map(read), map = {}; for (const l of fs.readFileSync(path.join(HOME, 'check', 'parts.txt'), 'utf8').split('\n')) if (l && l[0] !== '#') map[l.slice(0, l.indexOf(' '))] = l.slice(l.indexOf(' ') + 1).trim();
const uses = JSON.parse(fs.readFileSync(path.join(HOME, 'out', 'uses.json'), 'utf8')), lives = JSON.parse(fs.readFileSync(path.join(HOME, 'out', 'lives.json'), 'utf8')), N = lives.length, O = lives.filter((l) => l.style === 'ordinary').length, keys = Object.keys(uses);
const src = {}; for (const f of fs.readdirSync(path.join(HOME, 'rules')).sort()) src['rules/' + f] = fs.readFileSync(path.join(HOME, 'rules', f), 'utf8').split('\n');
const spot = (rule) => { for (const q of [`'${rule}'`, ...(rule.includes('.') ? [`'${rule.slice(0, rule.lastIndexOf('.') + 1)}'`, `'${rule.split('.').slice(0, 2).join('.')}.'`, `'${rule.replace(/\d+$/, '')}'`, `'${rule.split('.')[0]}.'`] : [])]) for (const f in src) { const i = src[f].findIndex((l) => l.includes(q)); if (i >= 0) return `${f}:${i + 1}`; } return null; };
const rows = [], out = { met: 0, unordinary: [], never: [], honest: 0, check: 0, nowhere: [] };
for (const [id, name] of parts) {
  const r = map[id]; if (!r) { out.never.push(id); rows.push([id, name, '', '', 0, 0, 0, 'forgotten']); continue; }
  if (r.startsWith('- ')) { out.honest++; rows.push([id, name, 'no', '', 0, 0, 0, r.slice(2)]); continue; }
  if (r.startsWith("check:")) { const f = r === "check:lives" ? "lives.mjs" : `check/${r.slice(6)}.mjs`; out.check++; const there = fs.existsSync(path.join(HOME, f)); if (!there) out.nowhere.push(id + ':' + f); rows.push([id, name, 'by program', f, N, N, O, 'held over every one of the lives by that program']); continue; }
  const l = r.split(' ').flatMap((x) => (x.endsWith('*') ? keys.filter((k) => k.startsWith(x.slice(0, -1))) : [x])), main = l.find((k) => uses[k]?.ordinary) ?? l.find((k) => uses[k]) ?? l[0], at = main && spot(main); if (!at) out.nowhere.push(id + ':' + main);
  const n = l.reduce((s, k) => s + (uses[k]?.n ?? 0), 0), bits = Array.from({ length: N }, (_, i) => l.some((k) => uses[k]?.in[i] === '1')), li = bits.filter(Boolean).length, o = bits.slice(0, O).filter(Boolean).length; if (o) out.met++; else (li ? out.unordinary : out.never).push(`${id}:${r}`);
  rows.push([id, name, o ? 'yes' : li ? 'not by an ordinary Frank' : 'no', at ?? '', n, li, o, o ? `${main}, first in ${uses[main].ex}` : li ? `${main}: only Franks of another kind come to it` : `${r}: in the code, and nobody came to it`]);
}
fs.writeFileSync(path.join(HOME, 'RULES.csv'), 'part,what it is,met by an ordinary Frank,where in the code,times met,lives of ' + N + ',ordinary lives of ' + O + ',the rule and where to see it / why not\n' + rows.map((r) => r.map((x) => csv(String(x))).join(',')).join('\n') + '\n');
// the lot: forty rows, drawn by a number nobody chose (the hash of PARTS.csv itself, or the word given)
const seed = process.argv[2] ?? createHash('sha256').update(fs.readFileSync(path.join(HOME, '..', 'PARTS.csv'))).digest('hex'), lot = rows.map((r) => [createHash('sha256').update(seed + '|' + r[0]).digest('hex'), r]).sort((a, b) => (a[0] < b[0] ? -1 : 1)).slice(0, 40).map(([, r]) => r), good = lot.filter((r) => r[2] === 'yes').length, prog = lot.filter((r) => r[2] === 'by program').length;
console.log(`${rows.length} rows. An ordinary Frank meets ${out.met}; ${out.check} are held by program; ${out.honest} have no rule and say why; ${out.unordinary.length} only others meet; ${out.never.length} nobody met.`); if (out.unordinary.length) console.log('others only: ' + out.unordinary.join('  ')); if (out.never.length) console.log('nobody: ' + out.never.join('  ')); if (out.nowhere.length) console.log('not found in the code: ' + out.nowhere.join('  '));
console.log(`Forty by lot: ${good} really met by an ordinary Frank, ${prog} more held by program, ${40 - good - prog} not.\n  ` + lot.map((r) => `${r[0]} ${r[2] === 'yes' ? 'yes' : r[2] === 'by program' ? 'prog' : 'NO'}`).join(', '));
process.exit(rows.length === 418 && good + prog >= 32 ? 0 : 1);
