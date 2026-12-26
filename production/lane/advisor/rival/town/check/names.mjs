// No person and no place by name in a rule file, comments included. node check/names.mjs
// A person: his id, his name, his surname, or a first name that only means a person. A place: its id as a text or after D.place., or its full name.
import fs from 'node:fs'; import path from 'node:path'; import { HOME, loadTown } from '../load.mjs';
const D = loadTown(), dir = path.join(HOME, 'rules'), bad = [], words = new Map(), names = new Map(); let lines = 0;
const COMMON = new Set(['will', 'may', 'art', 'grace', 'dent', 'swales', 'bell', 'banks', 'cook', 'mason', 'carter', 'marsh', 'pool', 'post', 'page', 'field', 'case', 'long', 'day', 'rose', 'sky', 'pat', 'bob', 'ray', 'frank', 'dawn']);
for (const p of [...D.ids, D.roles.me]) { const o = D.people[p]; words.set(p, p); if (!o?.name) continue; names.set(o.name, p); const l = o.name.split(' '); for (const w of [l[0], l.at(-1)]) if (w.length > 2 && !COMMON.has(w.toLowerCase())) names.set(w, p); }
names.set('Frank', D.roles.me); names.set('Nowak', D.roles.me);
const places = new Set(Object.keys(D.place)), pn = new Map(Object.entries(D.place).filter(([, o]) => o.name && /^[A-Z]/.test(o.name) && o.name.length > 4).map(([k, o]) => [o.name, k]));
for (const f of fs.readdirSync(dir).filter((q) => q.endsWith('.js')).sort()) fs.readFileSync(path.join(dir, f), 'utf8').split('\n').forEach((t, i) => { lines++; const say = (w, why) => bad.push(`${f}:${i + 1} ${why}: ${w}`);
  for (const w of t.match(/[A-Za-z_][A-Za-z0-9_]*/g) ?? []) { if (words.has(w)) say(w, 'a person by id'); else if (names.has(w)) say(w, 'a person by name'); }
  for (const [n, k] of pn) if (t.includes(n)) say(n, 'a place by name (' + k + ')');
  for (const m of t.matchAll(/'([^'\\]*)'|"([^"\\]*)"/g)) { const s = m[1] ?? m[2]; if (places.has(s) && !/^\s*:/.test(t.slice(m.index + m[0].length))) { const after = t.slice(Math.max(0, m.index - 40), m.index); say(s, `a place's id as a text (…${after.slice(-24)})`); } }
  for (const m of t.matchAll(/D\.(?:place|people)\.([a-z_0-9]+)/g)) say(m[0], 'a row by its id'); });
console.log(bad.join('\n')); console.log(`${lines} lines of rules read against ${D.ids.length + 1} people and ${places.size} places: ${bad.length} found by name.`); process.exit(bad.length ? 1 : 0);
