// One person lives once: everybody of the page whose file (data/people) names a cast id is that person of the compiled
// town, and nobody else is.   node evening-town/check/one-cast.mjs
import { readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
const { L, G, newTown, REPO } = await import('../lib/open.mjs');
await newTown({ seed: 1 });
const dir = path.join(REPO, 'data', 'people'), files = readdirSync(dir).map((f) => JSON.parse(readFileSync(path.join(dir, f), 'utf8')));
const cast = new Set(L.PEOPLE_OF_CAST()), bad = [];
for (const P of G.named) {
  const f = files.find((d) => d.name === P.def.name || d.called === P.def.name || (L.PROTOTYPE_TO_CAST[P.id] && d.cast_id === L.PROTOTYPE_TO_CAST[P.id])), id = f && f.cast_id && cast.has(f.cast_id) ? f.cast_id : undefined;
  if (L.PROTOTYPE_TO_CAST[P.id] !== id) bad.push(`${P.def.name}: the bridge says ${L.PROTOTYPE_TO_CAST[P.id]}, his file ${id}`);
  const surname = (n) => n.split(' ').at(-1);
  if (f && f.name && L.PROTOTYPE_TO_CAST[P.id] && P.def.name !== f.called && surname(P.def.name) !== surname(f.name)) bad.push(`${P.def.name} is joined to ${f.name}`);
}
for (const b of bad) console.log('  ' + b);
console.log(`${G.named.length} people of the page, ${Object.keys(L.PROTOTYPE_TO_CAST).length} of them also of the compiled town's ${cast.size}: ${bad.length} joined otherwise than their files say`);
process.exitCode = bad.length ? 1 : 0;
