// The small words the page is made of: who people are, the hour, money. No rule and no number of the evening's is here.
export const PEOPLE = {
  sheila: { name: 'Sheila', full: 'Sheila Dunn', he: 'she', him: 'her', his: 'her' },
  ada: { name: 'Ada Vane', full: 'Ada Vane', he: 'she', him: 'her', his: 'her' },
  peart: { name: 'Mr Peart', full: 'Mr Peart', he: 'he', him: 'him', his: 'his' },
  pauline: { name: 'Pauline', full: 'Pauline Kitching', he: 'she', him: 'her', his: 'her' },
  rita: { name: 'Rita Welburn', full: 'Rita Welburn', he: 'she', him: 'her', his: 'her' },
  darren: { name: 'Darren Milner', full: 'Darren Milner', he: 'he', him: 'him', his: 'his' },
  ron: { name: 'Ron', full: 'Ron Kirby', he: 'he', him: 'him', his: 'his' },
  jason: { name: 'Danny\'s lad', full: 'Danny Cammack\'s lad', he: 'he', him: 'him', his: 'his' },
  haigh: { name: 'the constable', full: 'the constable', he: 'he', him: 'him', his: 'his' },
  danny: { name: 'Danny Cammack', full: 'Danny Cammack', he: 'he', him: 'him', his: 'his' },
  brenda: { name: 'Brenda Laverack', full: 'Brenda Laverack', he: 'she', him: 'her', his: 'her' }
};
export const EVERYBODY = Object.keys(PEOPLE);
export const cap = (t) => (t ? t.slice(0, 1).toUpperCase() + t.slice(1) : t);
export const name = (who) => (PEOPLE[who] ? PEOPLE[who].name : who === 'stranger' ? 'a man off the boats' : who === 'frank' ? 'Frank' : String(who));
export const Name = (who) => cap(name(who));
// Short, where the full name has just been said.
export const short = (who) => ({ ada: 'Ada', rita: 'Rita', darren: 'Darren', danny: 'Danny', brenda: 'Brenda', jason: 'the lad' }[who] || name(who));
export const he = (who) => (PEOPLE[who] ? PEOPLE[who].he : 'they');
export const him = (who) => (PEOPLE[who] ? PEOPLE[who].him : 'them');
export const his = (who) => (PEOPLE[who] ? PEOPLE[who].his : 'their');
export const names = (list, f) => {
  const l = list.map(f || name);
  return l.length < 2 ? l.join('') : l.slice(0, -1).join(', ') + ' and ' + l[l.length - 1];
};
const NUMBERS = ['no', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen', 'twenty'];
const TENS = { 2: 'twenty', 3: 'thirty', 4: 'forty', 5: 'fifty', 6: 'sixty' };
export const count = (n) => (n < NUMBERS.length ? NUMBERS[n] : n < 70 ? TENS[Math.floor(n / 10)] + (n % 10 ? '-' + NUMBERS[n % 10] : '') : String(n));

// ---------- the hour, as the clock over the door has it ----------
const DAY = 1440;
export const dayOf = (min) => (min < DAY ? 'Wed' : 'Thu');
export const clock = (min) => {
  const m = Math.floor(min) % DAY;
  return Math.floor(m / 60) + '.' + String(m % 60).padStart(2, '0');
};
export const stamp = (min) => dayOf(min) + ' ' + clock(min);
export const at = (min) => 'at ' + clock(min) + (min < DAY ? '' : ' on Thursday');
// ---------- money ----------
export const pounds = (pence) => (pence / 100).toFixed(2);
export function sum(pence) {
  if (pence < 100) return pence + ' pence';
  const l = Math.floor(pence / 100), p = pence % 100;
  return count(l) + (l === 1 ? ' pound' : ' pounds') + (p ? ' ' + p : '');
}
// ---------- what somebody said, cut to a length where a sentence or a word ends ----------
export function quoted(text, most) {
  const t = String(text || '').replace(/\s+/g, ' ').trim();
  if (t.length <= most) return t;
  let kept = '';
  for (const part of t.split(/(?<=[.?!])\s+/)) {
    if ((kept + ' ' + part).trim().length > most) break;
    kept = (kept + ' ' + part).trim();
  }
  if (kept) return kept;
  return t.slice(0, t.lastIndexOf(' ', most - 3)).replace(/[ ,;:.]+$/, '') + ' ...';
}

// ---------- where a thing was told ----------
const PLACES = {
  'the lock-ups': 'at the lock-ups', 'Peart\'s': 'in his shop', 'Mickey\'s': 'at Mickey\'s', 'Laverack\'s': 'at the fish shop', 'Peart\'s counter': 'at his counter', 'the caff': 'in the caff',
  'Laverack\'s step': 'on the fish shop step', 'Rita\'s door': 'at her boards', 'Rita\'s counter': 'at her counter', 'Laverack\'s wall': 'over the wall', 'over the wall': 'over the wall', 'the telephone': 'on the telephone',
  'the rank': 'on the rank', 'his door': 'at his door', 'her front room': 'in her front room', 'a note through her door': 'in a note through her door', 'their own door': 'on the doorstep', 'his mother\'s door': 'at his mother\'s door'
};
export const where = (w, teller, hearer) => {
  if (!w) return '';
  if (w === 'Peart\'s counter') return teller === 'peart' ? 'in his shop' : 'in Peart\'s shop';
  if (w === 'Laverack\'s step') return teller === 'brenda' || hearer === 'brenda' ? 'on the fish shop step' : 'by the fish shop';
  if (w === 'Peart\'s') return teller === 'peart' ? 'in his shop' : 'in Peart\'s shop';
  if (w === 'Rita\'s door') return 'by the boards';
  if (w === 'Rita\'s counter') return 'at Rita\'s counter';
  if (w === 'his door') return 'at ' + (hearer === 'peart' ? 'his own door' : 'his door');
  if (w === 'their own door') return 'at ' + his(hearer) + ' own door';
  return PLACES[w] || 'at ' + w;
};
