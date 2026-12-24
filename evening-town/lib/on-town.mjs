// The evening, unchanged on disk, played on the town's rules: as each of its rule files is read, the leaf rules named
// here are taken out of it and the town's are put in their place (evening-town/rules.mjs). What is left of the evening is
// its scenes, its words and its memory of the night. When the two branches are joined for good, this file goes and the
// same functions are deleted from the evening instead.
import { registerHooks } from 'node:module';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { EVENING } from './evening.mjs';
export const TAKEN = {
  'base.js': ['roll', 'wobble'],
  'clock.js': ['daylight', 'quietStreet'],
  'senses.js': ['RUNGS', 'lightAt', 'caught', 'carries', 'hears', 'sureOf'],
  'minds.js': ['named'],
  'travel.js': ['passes', 'thinned'],
  'stage.js': ['retold'],
  'witness.js': ['wouldReport', 'yields', 'takesMoney', 'reached'],
  'constable.js': ['cause', 'officer', 'comes'],
  'suspect.js': ['suspects'],
  'money.js': ['counted', 'sources'],
};
const RULES = pathToFileURL(path.resolve(import.meta.dirname, '..', 'rules.mjs')).href;
// A declaration of the evening's rule files ends at the first line that closes it: "}" alone for a function written over
// several lines, else the end of its own line.
function endOf(text, i) {
  const line = text.indexOf('\n', i), first = text.slice(i, line);
  if (!first.endsWith('{')) return line + 1;
  const k = text.indexOf('\n}', line - 1);
  if (k < 0) throw new Error('a declaration without an end');
  return text.indexOf('\n', k + 1) + 1 || text.length;
}
export function onTown(text, names, file) {
  for (const n of names) {
    const m = new RegExp('^export (?:const|function) ' + n + '\\b', 'm').exec(text);
    if (!m) throw new Error(`the evening's ${file} has no ${n} any more: look at evening-town/lib/on-town.mjs`);
    text = text.slice(0, m.index) + text.slice(endOf(text, m.index));
  }
  return `import { ${names.join(', ')} } from '${RULES}';\nexport { ${names.join(', ')} };\n` + text;
}
const DIR = path.join(EVENING, 'rules') + path.sep;
registerHooks({
  load(url, context, next) {
    if (url.startsWith('file:')) {
      const p = fileURLToPath(url), f = path.basename(p);
      if (p.startsWith(DIR) && TAKEN[f]) return { format: 'module', shortCircuit: true, source: onTown(readFileSync(p, 'utf8'), TAKEN[f], f) };
    }
    return next(url, context);
  },
});
