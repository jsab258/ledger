// What in the evening is written for one evening only: counted from the data and the rules' text.
import { loadData, HOME } from '../../check/load.mjs'; import { readFileSync, readdirSync } from 'node:fs';
const D = loadData(), L = D.words.lines; let n = 0, r = 0, day = 0, wed = 0, thu = 0, un = 0; const names = /\b(wednesday|thursday|friday|saturday|tomorrow|yesterday|last night)\b/i, by = {};
for (const w in L) for (const l of L[w]) { n++; if (l.r) r++; const c = (l.if || '').split(' '); if (names.test(l.t)) { day++; const m = l.t.match(names)[0].toLowerCase(); by[m] = (by[m] || 0) + 1; } if (c.includes('wed')) wed++; else if (c.includes('thu')) thu++; else un++; }
console.log('lines', n, 'may be said again', r, 'name a day', day, JSON.stringify(by), 'only evening', wed, 'only next day', thu, 'either', un);
console.log('his choices', D.words.frank.length, 'name a day', D.words.frank.filter((f) => names.test(f.s + ' ' + [].concat(f.t || '').join(' '))).length);
const src = readdirSync(HOME + '/rules').filter((f) => f !== 'days.js' && f !== 'push.js').map((f) => readFileSync(HOME + '/rules/' + f, 'utf8')).join('\n');
const u = (re) => [...new Set([...src.matchAll(re)].map((m) => m[1]))];
console.log('fixed hours in numbers.day', Object.keys(D.numbers.day).length, 'used in rules at', [...src.matchAll(/\b(?:C|N\.day)\.[a-zA-Z]+/g)].length, 'places; wed(X) asked at', [...src.matchAll(/\bwed\(X\)/g)].length, 'places; marks S.did', u(/S\.did\.([a-zA-Z]+)/g).length, 'marks on a person', u(/(?:P|person\(X, [^)]*\)|his|her)\.did\.([a-zA-Z]+)/g).length, 'meetings', D.people.meetings.length);
