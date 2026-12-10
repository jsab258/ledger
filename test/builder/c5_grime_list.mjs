// C5 builder's script for 5.12.5's S line (not an oracle): "a script lists any building piece or prop without vertex
// grime or a macro row (pass: none)". It reaches play as the oracles do (New game, the ferry shot ended, control)
// and asks the page for the list, look({ surfaces: true }).surfaces: the map town's surface meshes counted, and the
// names of those whose geometry carries no grime bake (aGrime) or whose material carries no macro row. Glass, water
// and light tubes are not pieces. Exit 0 when both lists are empty, 1 otherwise. elsewhere_not_baked counts, by the
// scene's top groups, the surfaces outside the map town that carry no bake (the old prototype town, cars, figures):
// told, not judged.
//   node test/builder/c5_grime_list.mjs DIST [--seed N]
import { resolve } from 'node:path';
import { openInPlay } from '../oracles/C5/c5lib.mjs';

const args = process.argv.slice(2);
if (!args[0]) {
  console.log('usage: node test/builder/c5_grime_list.mjs DIST [--seed N]');
  process.exit(2);
}
const seed = Number(args.includes('--seed') ? args[args.indexOf('--seed') + 1] : 1990);
const g = await openInPlay(resolve(args[0]), seed, 'c5-grime-list');
let s = null;
try {
  await g.door.tick({ steps: 120 });
  s = await g.page.evaluate(() => window.LEDGER.look({ surfaces: true }).surfaces);
} finally {
  await g.close();
}
const count = (list) => Object.entries(list.reduce((m, n) => ((m[n] = (m[n] || 0) + 1), m), {})).map(([n, c]) => (c > 1 ? `${n} x${c}` : n));
const ok = s && s.pieces > 0 && !s.without_grime.length && !s.without_macro_row.length;
console.log(JSON.stringify({ script: 'C5 5.12.5 grime list', pass: !!ok, pieces: s && s.pieces, without_grime: s ? count(s.without_grime) : null, without_macro_row: s ? count(s.without_macro_row) : null, elsewhere_not_baked: s ? s.elsewhere : null }));
process.exit(ok ? 0 : 1);
