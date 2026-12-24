// The sorted sentences (sorted-*.txt: a line in brackets says the kind, to whom, in which talk and how much it counts, and
// the sentences under it are of that kind) taken apart the way rules/ear.js takes them apart, one JSON line each, for
// train.py. node check/ear/parts.mjs > parts.jsonl
import { readFileSync, readdirSync } from 'node:fs';
import { loadData } from '../load.mjs';
import { plain } from '../../rules/hear.js';
import { partsHeard } from '../../rules/ear.js';
const D = loadData(), R = D.words.reading, E = { piece: 3 };
const briefly = (s) => R.brief.reduce((x, [a, b]) => x.split(' ' + a + ' ').join(b ? ' ' + b + ' ' : ' '), s);
const names = R.people.filter((p) => p.id !== 'frank' && p.id !== 'stranger').flatMap((p) => p.any.map((n) => ({ id: p.id, n }))).sort((a, b) => b.n.length - a.n.length);
const here = new URL('./', import.meta.url), lines = readdirSync(here).filter((f) => f.startsWith('sorted-')).sort().flatMap((f) => readFileSync(new URL(f, here), 'utf8').split('\n'));
let kind, who, mode, count;
for (const text of lines) {
  const head = text.match(/^\[(\S+) (\S+) (\S+) (\S+)\]$/);
  if (head) [, kind, who, mode, count] = head;
  if (head || !text) continue;
  let s = briefly(plain(text));
  const all = s.trim().split(' ');
  const about = kind.split(':')[1];
  // called by name: it is not about the name
  for (const { id, n } of names) if (id === who || (who === '-' && id !== about && (s.startsWith(' ' + n + ' ') || s.endsWith(' ' + n + ' ')))) s = s.split(' ' + n + ' ').join(' ');
  for (const n of R.titles) s = s.split(' ' + n + ' ').join(' ');
  if (!s.trim()) s = briefly(plain(text));
  console.log(JSON.stringify({ y: kind, who, mode, w: Number(count), f: partsHeard(s, text.includes('?'), E, who === '-' || mode === '-' ? null : { who, mode }), u: all }));
}
