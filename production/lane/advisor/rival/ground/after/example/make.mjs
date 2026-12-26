// Plays the six and writes them down: node example/make.mjs [first seed]
import { writeFileSync } from 'node:fs';
import { SIX } from './players.mjs';
const NAMES = { runs: 'Elif', pays: 'Jonas', decent: 'Priya', bully: 'Marek', nothing: 'Luca', types: 'Mirjam' }, SEEDS = { runs: 41, pays: 41, decent: 43, bully: 41, nothing: 45, types: 41 };
const list = [];
for (const k in SIX) {
  const e = SIX[k](Number(process.argv[2] || 0) + SEEDS[k], NAMES[k]);
  e.id = 'example-' + k;
  e.example = true;
  list.push(e);
  console.log(k.padEnd(8), e.name.padEnd(8), 'over', e.state.over, 'min', e.state.min, 'log', e.log.length, JSON.stringify(e).length);
}
writeFileSync(new URL('./evenings.json', import.meta.url), JSON.stringify(list));
