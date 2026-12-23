// Gives every written line a lasting name (who, beat, number) that a recording or a save can hold on to. A line keeps
// its name for good; a new one gets the next number. Run after writing lines.
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { HOME, PEOPLE } from './load.mjs';
let made = 0;
for (const who of PEOPLE.concat('frank')) {
  const p = join(HOME, 'data/words', who + '.json');
  const text = readFileSync(p, 'utf8'), f = JSON.parse(text), used = {};
  const base = (l) => (who === 'frank' ? ['frank', l.w === '*' ? 'any' : l.w, l.m.split(' ')[0].replace('*', 'any'), l.a, l.o].filter(Boolean).join('.') : who + '.' + l.b);
  for (const l of f.lines) if (l.id) used[l.id] = true;
  f.lines.forEach((l, i) => {
    if (who === 'frank') l.n = i;
    if (l.id) return;
    let n = 1;
    while (used[base(l) + '.' + n]) n += 1;
    l.id = base(l) + '.' + n;
    used[l.id] = true;
    made += 1;
  });
  const order = (l) => Object.assign({ id: l.id }, l);
  const head = Object.assign({}, f);
  delete head.lines;
  const body = JSON.stringify(head, null, 1).replace(/\n\}$/, '');
  writeFileSync(p, body + ',\n "lines": [\n' + f.lines.map((l) => '  ' + JSON.stringify(order(l))).join(',\n') + '\n ]\n}\n');
}
console.log('named ' + made + ' new lines');
