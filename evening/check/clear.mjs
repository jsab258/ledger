// Can he tell afterwards what happened and why? Read from the Ledger alone, as he has it in his hand at the end: is there
// a line for something he did or said, and a later line that names a person and says what they made of it? It fails when
// an evening has none. node check/clear.mjs [each]
import { loadData } from './load.mjs';
import { evening, KIND_NAMES } from './players.mjs';
import { ledgerText } from '../play/tell.js';
const D = loadData(), each = Number(process.argv[2] || 50);
const NAMES = 'Ada Vane|Mr Peart|Peart|Rita|Rita Welburn|Danny Cammack|Darren|Darren Milner|the lad|The lad|Sheila|Brenda|Brenda Laverack|Ron|The constable|Somebody';
const later = new RegExp(`(${NAMES}).*(saw|knows|told|thinks|heard|rang|signed|came|would not get in|telephone|gave|worked it out|found|sold)|(from|told by|off) (${NAMES})|signed, with his name`);
const made = /^(Put|Took|Told|Shoved|Hit|Drove at|Pulled|Let|Struck|Gave|Sold|Paid|Offered|Sent|Threw|Stopped|Pledged|Left|Owned|Tea|Drove|Cut|Ron asked)/;
let bad = 0, all = 0;
const per = {};
for (const k of KIND_NAMES) for (let s = 1; s <= each; s++) {
  const L = ledgerText(evening(k, s, D).S, D);
  const at = L.findIndex((l) => made.test(l.text) && !/^Drove (Rita|Brenda)/.test(l.text)), n = L.filter((l, i) => i !== at && later.test(l.text)).length, who = new Set(L.filter((l) => later.test(l.text)).map((l) => (l.text.match(new RegExp(NAMES)) || [])[0]).filter(Boolean));
  all += 1;
  per[k] = per[k] || { deeds: 0, after: 0, people: 0 };
  per[k].deeds += at >= 0 ? 1 : 0; per[k].after += n; per[k].people += who.size;
  if (at < 0 || !n) { bad += 1; if (bad < 6) console.log(`  ${k} ${s}: ` + L.map((l) => l.text).join(' / ').slice(0, 900)); }
}
for (const k in per) console.log(`  ${k}: ${Math.round((per[k].deeds / each) * 100)} in 100 have a deed or a word of his in it; ${(per[k].after / each).toFixed(1)} lines on what others made of it, ${(per[k].people / each).toFixed(1)} people`);
console.log(`the Ledger tells it: ${all} evenings, ${bad} without a person and a consequence`);
process.exitCode = bad ? 1 : 0;
