// The rulings that bind the words, line by line: node check/words.mjs
// No drink, no gambling, no children, no dashes, no italics, no "not this but that", no line that explains a rule;
// no two people with the same line; nobody said too much at once; nothing of where Frank was before the boat.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { HOME, loadData, PEOPLE } from './load.mjs';
const D = loadData(), bad = [], all = [];
for (const w of PEOPLE) for (const l of D.words.lines[w]) all.push({ who: w, id: l.id, t: l.t, d: l.d || '' });
for (const f of D.words.frank) for (const t of [].concat(f.t || [], f.s || [])) all.push({ who: 'frank', id: f.id, t, d: '' });
for (const [k, t] of Object.entries(D.words.ledger.lines)) all.push({ who: 'ledger', id: 'ledger.' + k, t, d: '' });
for (const [k, t] of Object.entries(D.words.hands)) if (typeof t === 'string') all.push({ who: 'hands', id: 'hands.' + k, t, d: '' });
const LONG = D.words.frank.flatMap((f) => (f.hands ? [] : [].concat(f.t || []))).filter((t) => t.replace(/\{[^}]*\}/g, 'Mr Peart').split(/\s+/).length > 11); // it has to stand on a button, word for word
for (const t of LONG) bad.push('too long for a button: ' + t);
const G = JSON.parse(readFileSync(join(HOME, 'play/stage.json'), 'utf8'));
const walk = (o, path) => { if (typeof o === 'string') all.push({ who: 'stage', id: 'stage.' + path, t: o, d: '' }); else for (const k in o) if (k !== 'note') walk(o[k], path ? path + '.' + k : k); };
walk(G, '');
const BAN = {
  'a dash': /[\u2013\u2014]|\s--\s/,
  'italics or bold': /[*_]/,
  'curly quotes': /[\u2018\u2019\u201c\u201d]/,
  'drink': /\b(beer|ale|pint|pub|whisky|whiskey|rum|gin|wine|drunk|boozer?|brandy|sherry|lager|bar maid|barmaid|off-licence|hangover|sober)\b/i,
  'gambling': /\b(bet|bets|betting|bookie|bookies|gambl\w*|odds|pools|racecourse|casino|lottery|raffle|cards|dice)\b/i,
  'children': /\b(child|children|kid|kids|boy|boys|girl|girls|baby|babies|toddler|schoolboy|schoolgirl)\b/i,
  'not this but that': /\bnot (just|only|merely|simply)\b|\bnot (a|an|the|because|for|in|to) [^,.?!]{2,30}, but\b|\bisn't about [^,.?!]{2,30}[,.] it's\b|\bit's not [^,.?!]{2,40}, it's\b/i,
  'machine words': /\b(testament|tapestry|delve|pivotal|vibrant|crucial|nestled|underscore\w*|showcas\w*|unspoken|palpable|a mix of|couldn't help but|something shifted|let that sink|hung in the air|sent a shiver|knuckles white)\b/i,
  'a rule explained': /\b(regard|score|threshold|the rules?|percent|option|click|press the|player|saved? game|level up)\b/i,
  'his past': /\b(prison|leeds|the army|before the boat|before I came|where I was before)\b/i,
  'a hard slur': /\b(poof|paki|wog|chink|spastic|cripple|gyppo|tart|slag|whore)\b/i,
  'not 1990': /\b(mobile phone|internet|website|email|text message|laptop|cctv|euro|euros|online|google|dna test)\b/i
};
for (const l of all) for (const why in BAN) {
  const m = (l.t + ' ' + l.d).match(BAN[why]);
  if (m) bad.push(`${why}: ${l.id}: "${m[0]}" in: ${l.t.slice(0, 120)}`);
}
const plain = (t) => t.toLowerCase().replace(/[^a-z0-9 ]/g, '').trim(), seen = {};
for (const l of all) if (PEOPLE.includes(l.who)) {
  const k = plain(l.t), words = l.t.split(/\s+/).length;
  if (words > 5 && seen[k] && seen[k] !== l.who) bad.push(`two people with one line: ${l.id} and ${seen[k]}: ${l.t}`);
  seen[k] = l.who;
  if (words > D.numbers.talk.longestWords) bad.push(`${words} words at once: ${l.id}`);
  if (/\{(?!talesrc|bricksrc|last|glassgiven|glassleft|paidnow|how|yourhow|took|when|whenexact|calledwhat|want|wantsrc|winsrc|ownsrc|takensrc|crashsrc|blowsrc|blamesrc|hit|blowhow|blowon|of|ofgoing|offered|now|purse|short|over|words|message|told|slow|asked|threat|deal|Deal|broke)[a-z]*\}/.test(l.t)) bad.push('an unknown mark: ' + l.id);
}
for (const b of bad) console.log('  ' + b);
console.log(`${all.length} pieces of text read against the rulings: ${bad.length} to look at`);
process.exitCode = bad.length ? 1 : 0;
