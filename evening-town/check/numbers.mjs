// The rules are one; the numbers are two tables: the town's (data/tune.json through src/game/tune/folk.js, the
// blueprint's words) and the one evening's own (evening/data/numbers.json, agreed 23 December 2026). This prints every
// number the two both have and set differently, and what only one of them has.   node evening-town/check/numbers.mjs
import { TUNE as TOWN } from '../../src/game/tune/folk.js';
import { loadData } from '../lib/evening.mjs';
const EVENING = (await loadData()).numbers, skip = new Set(['graveness', 'unknown', 'hash']);
const flat = (o, p = '') => Object.entries(o).flatMap(([k, v]) => (v && typeof v === 'object' ? flat(v, p + k + '.') : typeof v === 'number' ? [[p + k, v]] : []));
const a = new Map(flat(Object.fromEntries(Object.entries(TOWN).filter(([k]) => !skip.has(k))))), b = new Map(flat(EVENING));
let same = 0;
for (const [k, v] of a) if (b.has(k)) { if (b.get(k) === v) same++; else console.log(`${k.padEnd(34)} the town ${String(v).padEnd(8)} the evening ${b.get(k)}`); }
const only = [...a.keys()].filter((k) => !b.has(k));
console.log(`${same} numbers the same in both; those above differ; only the town has ${only.join(', ')}`);
