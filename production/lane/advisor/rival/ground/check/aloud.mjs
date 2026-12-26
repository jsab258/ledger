// Everything one person can say, to be read aloud. node check/aloud.mjs ada
// Forty lines with the names taken off: node check/aloud.mjs --blind 40 [--who] [--from 7]
import { loadData, PEOPLE } from './load.mjs';
import { roll } from '../rules/base.js';
const D = loadData(), args = process.argv.slice(2);
const plain = (t) => t.replace(/\{(\w+)\}/g, (_, k) => ({ how: 'with a brick', yourhow: 'with your elbow', took: 'the watch', when: 'about nine', whenexact: 'ten to nine', calledwhat: 'the feller from Mickey\'s', want: 'the rent and nothing else', wantsrc: 'Darren', ownsrc: 'Mr Peart', ofgoing: 'Darren Milner', winsrc: 'Mr Peart', takensrc: 'Mr Peart', crashsrc: 'Darren', blowsrc: 'Mr Peart', blamesrc: 'Mr Nowak', talesrc: 'Darren', hit: 'lamp post', blowhow: 'hit', blowon: 'Mr Peart', of: 'Darren Milner', offered: 'five pounds', now: 'ten past nine', purse: 'four pounds', short: 'eight pounds', over: 'one pound', broke: 'five to nine', words: 'the rent, and that\'s all', message: 'I want a word', told: 'in the watch', blamed: 'Darren' })[k] || '(' + k + ')');
const n = args.includes('--blind') ? Number(args[args.indexOf('--blind') + 1]) : 0, from = args.includes('--from') ? Number(args[args.indexOf('--from') + 1]) : 1;
if (n) {
  const all = PEOPLE.flatMap((w) => D.words.lines[w].filter((l) => l.t.split(' ').length > 8).map((l) => ({ w, t: plain(l.t) })));
  for (let i = 0; i < n; i++) {
    const w = PEOPLE[Math.floor(roll(from, 'who' + i, D.numbers) * PEOPLE.length)], l = all.filter((x) => x.w === w && !x.had), x = l[Math.floor(roll(from, 'line' + i, D.numbers) * l.length)];
    x.had = true;
    console.log(`${i + 1}. ${args.includes('--who') ? x.w : x.t}`);
  }
} else for (const l of D.words.lines[args[0]]) console.log(plain(l.t) + (l.d ? '   [' + l.d + ']' : ''));
