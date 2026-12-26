// Reads the evening's data as the picture would: plain files into one object. Used by every check and by the page's builder.
import { readFileSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
export const HOME = join(dirname(fileURLToPath(import.meta.url)), '..');
const json = (p) => JSON.parse(readFileSync(join(HOME, p), 'utf8'));
export const PEOPLE = ['sheila', 'ada', 'peart', 'pauline', 'rita', 'darren', 'ron', 'jason', 'haigh', 'danny', 'brenda'];
export function loadData() {
  const words = { lines: {}, sheets: {}, frank: json('data/words/frank.json').lines, phrases: json('data/words/phrases.json'), reading: Object.assign(json('data/words/reading.json'), { ear: json('data/words/ear.json') }), ledger: json('data/words/ledger.json'), claims: json('data/words/claims.json'), hands: json('data/words/hands.json'), live: json('data/words/live.json') };
  for (const who of PEOPLE) {
    const f = json('data/words/' + who + '.json');
    words.lines[who] = f.lines;
    words.sheets[who] = f.sheet;
  }
  const days = json('data/days.json'), facts = json('data/facts.json');
  words.frank = words.frank.concat(days.frank);
  Object.assign(words.ledger.lines, days.ledger);
  Object.assign(facts.kinds, days.kinds);
  return { numbers: json('data/numbers.json'), street: json('data/street.json'), people: json('data/people.json'), facts, words, days };
}
export const ruleFiles = () => readdirSync(join(HOME, 'rules')).filter((f) => f.endsWith('.js')).sort((a, b) => (a === 'scenes.js') - (b === 'scenes.js') || (a < b ? -1 : 1));
