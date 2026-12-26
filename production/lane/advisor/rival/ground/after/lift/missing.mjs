// Which written lines rest on the window and cannot be said of another place, and which beats are left with none.
import { loadData } from '../../check/load.mjs';
import { rowAt, restsOnIt, namesAnother } from '../../rules/breakins.js';
const D = loadData(), O = D.facts.breakins.owners;
for (const place of Object.keys(D.facts.breakins.rows).filter((p) => !rowAt(D, p).usual)) {
  const owner = rowAt(D, place).owner, by = {}, empty = [], thin = []; let rest = 0, lost = 0, hers = 0;
  for (const who in D.words.lines) {
    const beats = {};
    for (const l of D.words.lines[who]) {
      if (!restsOnIt(D, l)) continue;
      rest += 1; const b = (beats[l.b] = beats[l.b] || [0, 0]); b[0] += 1;
      const own = who === 'rita' && O.includes(l.b.split('.')[0]);
      if (own) { hers += 1; b[1] += 1; } else if (namesAnother(D, place, l.t, who)) { lost += 1; b[1] += 1; }
    }
    for (const b in beats) if (beats[b][1]) { by[who] = by[who] || [0, 0]; by[who][0] += beats[b][1]; const other = D.words.lines[who].some((l) => l.b === b && !restsOnIt(D, l)); if (beats[b][0] === beats[b][1] && !other) empty.push(who + ' ' + b + ' (' + beats[b][0] + ')'); else thin.push(who + ' ' + b + ' ' + (beats[b][0] - beats[b][1]) + ' of ' + beats[b][0]); }
  }
  const mine = D.words.lines.rita.filter((l) => O.includes(l.b.split('.')[0])), kinds = [...new Set(mine.map((l) => l.b))];
  let fr = 0, frl = 0; const fl = []; for (const c of D.words.frank) if (c.t && restsOnIt(D, c)) { fr += 1; if ([].concat(c.t, c.s).every((t) => namesAnother(D, place, t, 'frank'))) { frl += 1; fl.push(c.id); } }
  console.log(`${place}: ${rest} written lines rest on the window; ${lost} name Rita, her shop, her or the watch and cannot be said; ${hers} more are what Rita says at her own glass, in ${kinds.length} beats, none of which ${owner} has.`);
  console.log(`  Frank: ${fr} of his choices rest on it, ${frl} name her or the watch: ${fl.join(', ')}`);
  console.log('  by speaker: ' + Object.entries(by).map(([w, n]) => w + ' ' + n[0]).join(', '));
  console.log('  beats left with no line at all (lines lost): ' + empty.filter((e) => !e.startsWith('rita boards') && !e.startsWith('rita step')).join(', '));
  console.log('  beats thinner than for Rita (lines left): ' + thin.join(', '));
  console.log('  Rita\'s own beats: ' + kinds.join(', '));
}
