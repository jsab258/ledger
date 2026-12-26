// What a model would be told, for every person at every moment on the list: nothing left unfilled, everything he holds
// in it, not too long, and his own lines in it fit to be said then.
// node check/live.mjs [person] ["moment"] ["what Frank says"] prints one.
import { loadData, PEOPLE } from './load.mjs';
import { liveBrief } from '../rules/live.js';
import { gate, sheet } from '../rules/gate.js';
import * as at from './moments.mjs';
const D = loadData(), [, , who, when, words] = process.argv;
if (who) {
  const b = liveBrief(at.state(D, when || 'morning after, Ada saw'), D, who, words || 'What have you heard?');
  console.log(b.brief + '\n\n' + b.says);
} else {
  const bad = [], sizes = [];
  for (const m of at.NAMES) for (const w of PEOPLE) {
    const S = at.state(D, m), b = liveBrief(S, D, w, 'What have you heard?'), P = sheet(S, D, w);
    sizes.push(b.brief.split(/\s+/).length);
    if (/\{|undefined|null/.test(b.brief)) bad.push(`${w}, ${m}: something left unfilled`);
    for (const k of P.knows.concat(P.decided)) if (!b.brief.includes(k)) bad.push(`${w}, ${m}: not told ${k}`);
    if (P.never.split('.')[0] && !b.brief.includes(P.never)) bad.push(`${w}, ${m}: what he never does is missing`);
    for (const l of b.brief.split('other days')[1].split('\n\n')[0].split('\n- ').slice(1)) { const g = gate(S, D, w, l); if (!g.ok) bad.push(`${w}, ${m}: his own line would not pass: ${l} (${g.why})`); }
  }
  for (const b of bad.slice(0, 20)) console.log('  ' + b);
  console.log(`${sizes.length} briefs for live talk, ${Math.min(...sizes)} to ${Math.max(...sizes)} words: ${bad.length} wrong`);
  process.exitCode = bad.length ? 1 : 0;
}
