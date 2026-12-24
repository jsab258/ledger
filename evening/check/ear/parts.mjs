// The sorted sentences (sorted-*.txt: a line in brackets says the kind, to whom, in which talk and how much it counts, and
// the sentences under it are of that kind) taken apart the way rules/ear.js takes them apart, one JSON line each, for
// train.py. node check/ear/parts.mjs > parts.jsonl
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { loadData } from '../load.mjs';
import { plain } from '../../rules/hear.js';
import { partsHeard } from '../../rules/ear.js';
const D = loadData(), R = D.words.reading, E = { piece: 3 };
const briefly = (s) => R.brief.reduce((x, [a, b]) => x.split(' ' + a + ' ').join(b ? ' ' + b + ' ' : ' '), s);
const names = R.people.filter((p) => p.id !== 'frank' && p.id !== 'stranger').flatMap((p) => p.any.map((n) => ({ id: p.id, n }))).sort((a, b) => b.n.length - a.n.length);
const here = new URL('./', import.meta.url), lines = readdirSync(here).filter((f) => f.startsWith('sorted-')).sort().flatMap((f) => readFileSync(new URL(f, here), 'utf8').split('\n'));
let kind, who, mode, count;
// and what strangers typed in the middle of an evening, sorted by other strangers (strangers/learn; never strangers/hold)
const from = new URL('strangers/learn/', here), rows = existsSync(from) ? readdirSync(from).filter((f) => f.endsWith('.jsonl')).sort().flatMap((f) => readFileSync(new URL(f, from), 'utf8').split('\n').filter(Boolean).map((l) => JSON.parse(l))).filter((r) => !process.env.WITHOUT || !process.env.WITHOUT.split(',').includes(String(r.id % 5))) : [], W = Number(process.env.STRANGERS || 2.5), SAID = Number(process.env.SAID || 1.5);
const taught = rows.flatMap((r) => [[r.kind, 1]].concat((r.also || []).slice(0, 1).map((k) => [k, 0.35])).map(([k, share]) => ({ text: r.text, last: r.last, kind: k, who: r.who, mode: r.mode, count: (r.mode === '-' ? SAID : W) * share })));
for (const l of lines.concat(taught)) {
  const text = l.text === undefined ? l : l.text, head = l.text === undefined && text.match(/^\[(\S+) (\S+) (\S+) (\S+)\]$/);
  if (head) [, kind, who, mode, count] = head;
  else if (l.text !== undefined) ({ kind, who, mode, count } = l);
  if (head || !text) continue;
  if (kind.startsWith('tail')) kind = 'tail'; // which of them it is goes by the shape of it (rules/shape.js)
  if (kind.startsWith('blame')) kind = 'blame';
  let s = briefly(plain(text));
  const heard = l.last ? briefly(plain(l.last)) : null;
  const all = s.trim().split(' ');
  const about = kind.split(':')[1];
  // called by name: it is not about the name
  for (const { id, n } of names) if (id === who || (who === '-' && id !== about && (s.startsWith(' ' + n + ' ') || s.endsWith(' ' + n + ' ')))) s = s.split(' ' + n + ' ').join(' ');
  for (const n of R.titles) s = s.split(' ' + n + ' ').join(' ');
  if (!s.trim()) s = briefly(plain(text));
  console.log(JSON.stringify({ y: kind, who, mode, w: Number(count), f: partsHeard(s, text.includes('?'), E, who === '-' || mode === '-' ? null : { who, mode, heard }), u: all }));
}
