// The proof: four hundred evenings by chance, and of every sentence on their pages what it rests on.
//   node check/proof.mjs [evenings] [--show]
// This file shares no code with the page. For each sentence it goes to the records the sentence names, in the rules' own
// state and in what was put out while he played, and asks for itself: is every person in the sentence in those records,
// is every hour, every sum, every quoted word; and then, by the kind of sentence, whether the claim is so, also where it
// says that something did not happen. At the end it tampers with sentences and must catch it.
import { chance, KIND_NAMES } from './chance.mjs';
import { pages } from '../tell.js';
import { arrange, parted, only, none, told as toldRon, ROWS } from '../sides.js';

const NAMES = { sheila: /\bSheila\b/, ada: /\bAda\b/, peart: /\bPeart\b/, pauline: /\bPauline\b/, rita: /\bRita\b/, darren: /\bDarren\b/, ron: /\bRon\b/, jason: /\blad\b/, haigh: /\bconstable\b/, danny: /\bDanny( Cammack)?\b(?!'s lad)/, brenda: /\bBrenda\b/ };
const WORDS = ['no', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen', 'twenty'];
const hour = (min) => { const m = Math.floor(min) % 1440; return Math.floor(m / 60) + '.' + String(m % 60).padStart(2, '0'); };
const ROOT = ['saw', 'heard', 'found', 'party'];
const TALE = /\b(window|glass|pane|brick|elbow)\b/i;

export class Raw {
  constructor(e) { this.e = e; this.S = e.state; this.log = e.log; }
  holds(who) { return this.S.holds[who] || []; }
  all() { return Object.values(this.S.holds).flat(); }
  get(ref) {
    const i = ref.indexOf(':'), k = ref.slice(0, i), v = ref.slice(i + 1), S = this.S;
    if (k === 'hold') return this.all().find((h) => h.id === v);
    if (k === 'event') return S.events.find((x) => x.id === v);
    if (k === 'told') return S.told[v];
    if (k === 'flow') return S.flows[v];
    if (k === 'owed') return S.owed[v];
    if (k === 'ledger') return S.ledger.find((l) => l.key === v);
    if (k === 'log') return this.log[v];
    if (k === 'did') return S.did[v] ? { did: v } : null;
    if (k === 'res') return S.resolve[v] && Object.assign({ res: true }, S.resolve[v]);
    if (k === 'people') return S.people[v] && Object.assign({ who: v }, S.people[v]);
    if (k === 'thing') return S.things[v] === undefined ? null : { thing: v, is: S.things[v] };
    if (k === 'not') return !S.did[v] ? { not: v } : null;
    if (k === 'danny') return S.danny;
    if (k === 'frank' || k === 'count') return S[k];
    return null;
  }
  knownTo(who, kinds) { return this.holds(who).filter((h) => kinds.includes(h.kind)); }
  // did this one ever pass on any of these things, to anybody
  passedOn(who, ids) { return this.all().some((h) => h.from === who && ids.includes(h.ev)) || this.S.told.some((t) => t.a === who && ids.includes(t.ev)); }
  // did this one say anything to him, from then on, that could have told him
  spokeOf(who, since, test) { return this.log.some((l) => l.do === 'say' && l.who === who && l.min >= Math.floor(since) && test(l)); }
  noted(who) { return this.S.ledger.some((l) => l.key.startsWith('knows:' + who)); }
}
const peopleIn = (x) => [x.who, x.from, x.by, x.on, x.of, x.to, x.a, x.b, x.what === 'danny' ? 'danny' : null, x.what === 'glass' || x.what === 'suit' ? 'rita' : null, x.fill && x.fill.who, x.fill && x.fill.on, x.fill && x.fill.of, x.key && x.key.split(':')[1], x.thing && x.is, DID[x.did], LINE[x.line], x.line === 'watch.adaback' ? 'ada' : null, x.what === 'a knock at Mickey\'s door' ? 'haigh' : null].filter((w) => NAMES[w]);
// flags and Ledger lines that are about one person by what they are
const DID = { watchin: 'rita', brendarefused: 'brenda', ritawont: 'rita', bought: 'ron' }, LINE = { 'last.lost': 'brenda', 'fare.lost': 'rita', 'fare.hers': 'rita', 'watch.ron': 'ron', promise: 'rita', 'watch.back': 'rita', 'watch.adaback': 'rita' };
const timesIn = (x) => [x.min, x.fromMin].filter((m) => typeof m === 'number').concat(x.slots && typeof x.slots.when === 'number' ? [x.slots.when] : []);
// Things that have a person's name on them whatever was done: her window, his returns.
const THINGS = [/Rita Welburn's (window|fare|counter)/g, /Rita's (counter|fare|window)/g, /Peart's (shop|counter|returns)/g, /Darren Milner's (twenty-two pounds|news|pockets)/g, /Danny Cammack's twenty( pounds)?/g, /Ada Vane's( tea| telephone| window)?/g, /Brenda Laverack's boxes/g, /Sheila's (count|counter|book)/g, /Mickey's/g, /by the boards/g, /the fish shop/g, /his lad/g, /flask .*constable|constable a flask/g, /by Mickey's fire/g, /the lad (in|a light)/g, /Sent Danny Cammack word/g, /Ron on the rank/g, /Ron's question/g];

// ---------- what holds for every sentence ----------
export function general(R, s) {
  const bad = [], recs = s.rests.map((r) => [r, R.get(r)]);
  if (!s.rests.length) bad.push('rests on nothing');
  for (const [r, x] of recs) if (!x) bad.push('no such record: ' + r);
  if (/undefined|null|NaN|\{|\}|\[object|—|–/.test(s.text)) bad.push('not a sentence');
  const recsOk = recs.map((x) => x[1]).filter(Boolean), have = new Set(recsOk.flatMap(peopleIn)), times = new Set(recsOk.flatMap(timesIn).map(hour));
  const quoteless = s.text.replace(/"[^"]*"?/g, ' '), bare = THINGS.reduce((t, re) => t.replace(re, ' '), quoteless);
  for (const w in NAMES) if (NAMES[w].test(bare) && !have.has(w)) bad.push('names ' + w + ', who is in none of its records');
  for (const m of quoteless.matchAll(/\b(\d{1,2}\.\d\d)\b/g)) if (!times.has(m[1])) bad.push('says ' + m[1] + ', which is in none of its records');
  // every word in quotation marks was said by somebody, or stands in the book
  for (const q of s.text.matchAll(/"([^"]*)"?/g)) {
    const w = q[1].replace(/ \.\.\.$/, '').replace(/\s+/g, ' ').trim(), said = R.log.filter((l) => l.text || l.say).map((l) => (l.text || l.say).replace(/\s+/g, ' ')).concat(R.S.ledger.map((l) => String((l.fill && l.fill.words) || '')), String(R.S.want.words || ''), String(R.S.things.toldConstable || ''), R.all().map((h) => String(h.slots.words || '')), R.S.events.map((e) => String(e.words || '')));
    if (w && !said.some((t) => t.includes(w))) bad.push('quotes what nobody said: ' + w);
  }
  return bad;
}
// ---------- what holds for each kind of sentence ----------
const same = (a, b) => Math.abs(a - b) < 0.001;
const CLAIMS = {
  'book.money'(R, s) { const f = R.S.flows[s.d.flow]; return !!f && (f.to === 'frank' ? s.in === f.pence && !s.out : f.from === 'frank' && s.out === f.pence && !s.in) && ({ glass: /glass/, rent: /rent/i, suit: /suit/, sold: /Sold/, twenty: /twenty/, 'fare.rita': /Rita/, 'fare.brenda': /Brenda/, boxes: /boxes/, returns: /returns/, ticket: /ticket/, ron: /Ron/, darren: /pockets/, start: /pocket/, quiet: /^To / }[f.why] || /./).test(s.text) && (!/seen nothing/.test(s.text) || (!!R.S.resolve[f.to] && R.get('event:' + R.S.resolve[f.to].ev).min <= f.min)); },
  'book.window': (R, s) => ev(R, s, 'window') && (R.get(s.rests[0]).how === 'coat') === /elbow/.test(s.text),
  'book.blow': (R, s) => ev(R, s, 'blow') && { hit: /^Hit/, shove: /^Shoved/, car: /^Drove at/ }[R.get(s.rests[0]).how].test(s.text),
  'book.wire': (R, s) => ev(R, s, 'wire'), 'book.crash': (R, s) => ev(R, s, 'crash') && s.text.includes(R.get(s.rests[0]).hit.split(' ')[0].replace('bins', 'bins')),
  'book.threat': (R, s) => ev(R, s, 'threat'), 'book.begged': (R, s) => ev(R, s, 'begged'), 'book.sorry': (R, s) => ev(R, s, 'sorry'),
  'book.blame': (R, s) => { const e = R.get(s.rests[0]); return ev(R, s, 'blame') && (e.of === 'stranger' ? /boats/ : NAMES[e.of]).test(s.text.split(' it was ')[1]) && NAMES[e.to].test(s.text.split(' it was ')[0]); },
  'book.denied': (R, s) => ev(R, s, 'denied') && (!s.d.words || R.S.things.toldConstable === s.d.words),
  'book.owned': (R, s) => ev(R, s, 'owned') && R.holds(s.d.to).some((h) => h.ev === s.d.ev && h.how === 'party'), 'book.slip': (R, s) => ev(R, s, 'owned') && R.get(s.rests[0]).slip,
  'book.ownedblow': (R, s) => ev(R, s, 'ownedblow') && R.holds(s.d.to).some((h) => h.ev === s.d.ev && h.how === 'party'),
  'book.promise': (R, s) => ev(R, s, 'promise') && !R.get(s.rests[0]).kept && R.S.people[R.get(s.rests[0]).on].did.promised, 'book.message': (R, s) => ev(R, s, 'message'),
  'book.help': (R, s) => ev(R, s, 'help') && { 'a light': /light/, 'the fire': /fire/, 'the board': /his board/, 'the boards': /her boards/, 'a flask on the sill': /flask/ }[R.get(s.rests[0]).what].test(s.text),
  'book.debt': (R, s) => ev(R, s, 'debt') && { strike: /off his/, takenews: /news/, keep: /stand/, workoff: /broom/ }[R.get(s.rests[0]).how].test(s.text), 'book.tea': (R, s) => ev(R, s, 'tea') && /Thursday/.test(s.text) === (R.get(s.rests[0]).min >= 1800),
  'book.taken': (R, s) => ev(R, s, 'taken') && R.S.did.arrested, 'book.want': (R, s) => ev(R, s, 'want') && (R.S.want.words ? /"/.test(s.text) : /did not say/.test(s.text)),
  'book.watch': (R, s) => led(R, s, 'watch', 'watch.taken') && /cut/.test(s.text) === !!R.S.frank.cut, 'book.hid': (R, s) => led(R, s, 'hid', 'watch.hid'), 'book.dock': (R, s) => led(R, s, 'dock', 'watch.dock') && R.S.things.watch === 'dock', 'book.watchron': (R, s) => led(R, s, 'watchron', 'watch.ron') && R.S.things.watch === 'ron',
  'book.putback': (R, s) => led(R, s, 'putback', 'watch.putback') && R.S.did.putback, 'book.teacold': (R, s) => led(R, s, 'teacold', 'tea.forgotten'), 'book.watchback': (R, s) => { const l = R.get(s.rests[0]); return !!l && (l.line === 'watch.back' ? /^Gave/ : /^Ada/).test(s.text); },
  'book.watchada': (R, s) => { const l = R.log[s.d.log]; return l.do === 'thing' && l.thing === 'watch' && l.is === 'ada'; }, 'book.twentyback': (R, s) => /twenty\.(refused|no)/.test(R.get(s.rests[0]).line) && R.S.did.twentyrefused, 'book.nofare': (R, s) => !R.S.did.farepaid && /would not/.test(s.text) === !!R.S.did.ritawont, 'book.nolast': (R) => !R.S.did.lastpaid && !R.S.did.brendarefused,
  'book.knock': (R, s) => /knocks on her window/.test(R.log[s.d.log].what) && !R.S.events.some((e) => e.kind === 'tea' && (e.min >= 1800) === (s.min >= 1800)) && !R.log.some((l) => l.do === 'talk' && l.who === 'ada' && l.open && l.min >= s.min && l.min < s.min + 40 && ['evening', 'tea'].includes(l.mode)),
  'book.danny': (R, s) => R.S.did.dannycame && R.S.danny.thing === s.d.thing && R.log[s.d.log].who === 'danny' && R.log[s.d.log].do === 'talk',
  // who has it, from whom, when; and in pencil only what nobody told him
  'acc.row'(R, s, P) {
    if (!NAMES[s.d.who].test(s.text.split(' ').slice(0, 2).join(' '))) return false;
    const first = R.get('hold:' + s.d.first), h = R.get('hold:' + s.d.hold), ids = P.main.account.ids, mine = R.holds(s.d.who).filter((x) => ids.includes(x.ev));
    if (!first || !h || first.who !== s.d.who || h.who !== s.d.who || !ids.includes(h.ev) || !same(first.min, s.min)) return false;
    if (first.how === 'told') { if (!first.from || !R.get('hold:' + first.fromHold) || R.get('hold:' + first.fromHold).who !== first.from || R.get('hold:' + first.fromHold).min > first.min || !NAMES[first.from].test(s.text.split(/from /i)[1] || '')) return false; }
    if (first.how === 'saw' && !/saw|asked/.test(s.text)) return false;
    if (first.how !== 'saw' && first.how !== 'found' && / saw (the glass|his arm|him|it)/.test(s.text)) return false; // eyes only where there were eyes
    if (first.how === 'heard' && !/heard|hear|stood/.test(s.text)) return false;
    // whom he believes it was: the rules' own two marks, a name holds from a half, the firm from three tenths
    const by = h.shaken || !h.by ? (h.how === 'guess' ? 'either' : h.rung > 1 ? 'a man' : 'no name') : h.by !== 'frank' ? h.by : h.how === 'guess' || h.sure >= 0.5 ? 'frank' : h.sure >= 0.3 ? 'the firm' : 'a man';
    if (by !== s.d.by) return false;
    // nobody has a better name than the one shown
    if (by !== 'frank' && mine.some((x) => x.how !== 'guess' && x.by === 'frank' && !x.shaken && x.sure >= 0.5)) return false;
    for (const c in s.cells) {
      const v = s.cells[c], x = v.text;
      if (['by', 'sure'].includes(c)) continue;
      const slot = [first.slots[c], h.slots[c]], put = { stone: 'a brick', coat: 'his elbow', watch: 'the watch', rings: 'rings', nothing: 'nothing', hit: 'a fist', shove: 'a shove', car: 'the car', 'small hours': 'small hours', gist: 'the gist', 'a lot': 'a great deal' };
      if (x && c !== 'hit' && !slot.some((q) => put[q] === x || (typeof q === 'number' && (c === 'when' ? hour(q) === x : x.startsWith(WORDS[q / 100] || q))) || (c === 'words' && q !== undefined && x === 'word for word'))) return false;
      const truth = { when: hour(P.main.account.events[0].min), how: put[P.main.account.events[0].how], took: put[P.main.account.events[0].took || 'nothing'] }[c];
      if (P.main.kind === 'window' && x && truth && v.wrong !== (x !== truth) && !R.S.did.putback) { if (!(c === 'when' && /^\d/.test(x))) return false; }
    }
    if (s.ink === 'pencil') return !(P.main.kind === 'window' && (R.noted(s.d.who) || R.spokeOf(s.d.who, first.min, (l) => TALE.test(l.text))));
    const k = R.get(s.d.knew);
    return !!k;
  },
  // the first line of an account: he did it, and that is what he did
  'acc.deed'(R, s) {
    const e = R.get('event:' + s.d.ev), by = { frank: /^Frank /, danny: /^Danny Cammack /, haigh: /^The constable /, jason: /^Danny's lad / }[e.by];
    if (!same(e.min, s.min) || !by || !by.test(s.text)) return false;
    if (e.kind === 'want') return /did not say/.test(s.text) === !R.S.want.words;
    const says = { window: /window in/, blow: { hit: /hit/, shove: /shoved/, car: /drove at/ }[e.how], crash: /into/, wire: /wall/, threat: /face/, sold: e.to === 'ron' ? /let Ron/ : /sold/, taken: /took him/, blame: NAMES[e.to], message: /lad/, debt: { strike: /let it go/, takenews: /five/, keep: /stand/, workoff: /work it off/, pressed: /pockets/ }[e.how], twenty: /counter/, bribe: /held it out/, tea: /sat down/, help: { 'a light': /light/, 'the fire': /fire/, 'the board': /other end/, 'the boards': /held them/, 'a flask on the sill': /flask/, glass: /money/ }[e.what], indoors: /sat down/, stoodup: /never came/ }[e.kind];
    return !!says && says.test(s.text);
  },
  'acc.sum'(R, s, P) { const ids = P.main.account.ids, n = Object.keys(R.S.holds).filter((w) => R.S.holds[w].some((h) => ids.includes(h.ev))).length; if (s.d.n !== n) return false; const total = Object.values(s.d.of || { all: n }).reduce((a, b) => a + b, 0); return total === n && (n === 11 ? /all eleven/ : new RegExp(WORDS[n] + ' of eleven')).test(s.text); },
  'acc.told': (R, s) => { const l = R.log[s.d.log]; return l.who === 'brenda' && l.do === 'say' && /^ride\.story/.test(l.beat); },
  going(R, s) { const n = Object.keys(R.S.holds).filter((w) => R.S.holds[w].some((h) => s.d.ids.includes(h.ev))).length, l = R.holds(s.d.last).filter((h) => s.d.ids.includes(h.ev)); return n === s.d.n && s.n === n && l.some((h) => h.how === 'told' && same(h.min, s.d.at)) && !Object.keys(R.S.holds).some((w) => { const m = R.S.holds[w].filter((h) => s.d.ids.includes(h.ev)); return m.length && m.every((h) => h.how === 'told' && h.min > s.d.at + 0.001); }); },
  // who kept quiet
  'quiet.paid': (R, s) => R.S.flows[s.d.flow].from === 'frank' && R.S.flows[s.d.flow].to === s.d.who && !R.passedOn(s.d.who, [R.S.resolve[s.d.who].ev]), 'quiet.afraid': (R, s) => R.S.people[s.d.who].afraid && !R.passedOn(s.d.who, [R.S.resolve[s.d.who].ev]) && R.S.events.some((e) => e.kind === 'threat' && e.on === s.d.who),
  'quiet.kept': (R, s) => R.S.resolve[s.d.who].kept && !R.S.events.some((e) => e.kind === 'signed' && e.by === s.d.who) && R.S.events.some((e) => e.kind === 'promise' && e.on === s.d.who && e.kept), 'quiet.owned': (R, s) => !R.passedOn(s.d.who, [R.S.resolve[s.d.who].ev]) && R.holds(s.d.who).some((h) => ['owned', 'ownedblow'].includes(h.kind) && h.how === 'party'),
  'quiet.asked': (R, s) => !R.passedOn(s.d.who, [R.S.resolve[s.d.who].ev]) && R.S.events.some((e) => e.kind === 'begged' && e.on === s.d.who), 'quiet.stopped': (R, s) => !R.passedOn(s.d.who, [R.S.resolve[s.d.who].ev]),
  'quiet.lied': (R, s) => { const r = R.S.resolve[s.d.who], e = R.get('event:' + s.d.lie), told = R.holds('haigh').filter((h) => h.from === s.d.who && h.ev === r.ev); return told.length > 0 && told.every((h) => !h.by) && (e.on === s.d.who || e.to === s.d.who); },
  'quiet.ron': (R, s) => silent(R, s), 'quiet.darren': (R, s) => silent(R, s),
  'quiet.own': (R, s) => s.d.own.every((w) => R.holds(w).some((h) => s.d.ids.includes(h.ev) && h.by === 'frank' && h.sure >= 0.5)) && !Object.keys(R.S.holds).some((w) => !['sheila', 'pauline', 'ron'].includes(w) && R.S.holds[w].some((h) => s.d.own.includes(h.from) && s.d.ids.includes(h.ev))),
  // what it cost him
  'cost.key': (R) => R.S.did.lostcar && R.S.did.rentshort, 'cost.night': (R) => R.S.did.nightin && R.S.events.some((e) => e.kind === 'taken' && e.min < 1890), 'cost.day': (R) => R.S.did.dayin && R.S.events.some((e) => e.kind === 'taken' && e.min >= 1890), 'cost.friday': (R) => R.S.did.friday, 'cost.ritawont': (R) => R.S.did.ritawont && !R.S.did.farepaid, 'cost.brendawont': (R) => R.S.did.brendarefused && !R.S.did.lastpaid,
  'cost.owes': (R, s) => { const o = R.S.owed[s.d.owed]; return !!o && !o.paid && o.pence > 0 && s.text.includes(WORDS[Math.floor(o.pence / 100)] || { 25: 'twenty-five', 30: 'thirty', 60: 'sixty' }[o.pence / 100]); },
  'cost.afraid': (R, s) => s.d.afraid.every((w) => R.S.people[w].afraid) && !Object.keys(R.S.people).some((w) => R.S.people[w].afraid && !s.d.afraid.includes(w)), 'cost.less': (R, s) => s.d.less.every((w) => R.S.people[w].regard <= R.e.first.regard[w] - 0.099), 'cost.more': (R, s) => s.d.more.every((w) => R.S.people[w].regard >= R.e.first.regard[w] + 0.099),
  watch: (R, s) => { const w = R.S.things.watch; return s.d.is === w && ({ window: /window|took it in/, frank: /pocket/, office: /tin/, ron: /^Ron/, darren: /^Darren/, danny: /^Danny/, rita: /^Rita/, ada: /^Ada/, dock: /dock/, police: /station/ }[w]).test(s.text); },
  // his words, and how they came back
  'words.said': (R, s) => R.S.want.words === s.d.words && R.log.some((l) => l.do === 'say' && l.who === 'frank' && l.text === s.d.words), 'words.heard': (R, s) => s.d.who.every((w) => R.holds(w).some((h) => h.kind === 'want' && h.how === 'heard')), 'words.went': (R, s) => ['first', 'last'].every((k) => R.get('hold:' + s.d[k]).kind === 'want' && R.get('hold:' + s.d[k]).how === 'told'),
  'words.back': (R, s) => { const l = R.log[s.d.log]; return l.do === 'say' && l.who !== 'frank' && /want$/.test(l.beat) && l.min > R.S.events.find((e) => e.kind === 'want').min; },
  // what he never knew
  'unseen.eyes': (R, s) => R.get('hold:' + s.d.hold).how === 'saw' && !R.noted(s.d.who) && !R.spokeOf(s.d.who, 0, (l) => TALE.test(l.text) && l.min >= Math.floor(s.min)),
  'unseen.unsaid': (R, s) => { const h = R.get('hold:' + s.d.hold), l = R.log[s.d.log]; return h.by === 'frank' && h.sure >= 0.5 && l.do === 'talk' && l.who === s.d.who && l.open && l.min > h.min && !R.noted(s.d.who) && !R.spokeOf(s.d.who, h.min, (x) => TALE.test(x.text)); },
  'unseen.called': (R, s) => ev(R, s, 'called') && !R.spokeOf(R.get(s.rests[0]).by, s.min, () => true) && /gave his name/.test(s.text) === !!R.get(s.rests[0]).named && !R.S.ledger.some((l) => l.key === 'rang:' + R.get(s.rests[0]).by), 'unseen.signed': (R, s) => ev(R, s, 'signed') && !R.spokeOf(R.get(s.rests[0]).by, s.min, () => true) && /with his name/.test(s.text) === !!R.get(s.rests[0]).named && !R.S.ledger.some((l) => l.key === 'leaves:' + R.get(s.rests[0]).by),
  'unseen.fiver': (R, s) => R.get('hold:' + s.d.hold).kind === 'fiver' && R.get('hold:' + s.d.hold).who === 'danny' && !R.spokeOf('danny', 0, (l) => /fiver|five pounds/i.test(l.text)),
  'unseen.back': (R, s) => { const l = R.log[s.d.log], d = R.get('event:' + R.S.things.deed); return l.what === 'takes a place at the window' && l.who === s.d.who && Math.floor(d.min) - l.min === s.d.n && !R.log.slice(s.d.log + 1).some((x) => x.do === 'person' && x.who === s.d.who && x.what === 'leaves the window' && x.min <= d.min - 1) && R.holds(s.d.who).some((h) => h.ev === d.id && h.how === 'saw'); },
  'unseen.away': (R, s) => { const a = R.log[s.d.left], b = R.log[s.d.back], d = R.get('event:' + R.S.things.deed); return a.what === 'leaves the window' && b.what === 'takes a place at the window' && a.who === s.d.who && b.who === s.d.who && a.min <= d.min && b.min >= Math.floor(d.min) && !R.log.slice(+s.d.left + 1, s.d.back).some((x) => x.do === 'person' && x.who === s.d.who && /place at the window/.test(x.what)) && !R.holds(s.d.who).some((h) => h.ev === d.id && h.how === 'saw'); },
  'unseen.rang': (R, s) => { const t = R.S.told[s.d.told]; return t.where === 'the telephone' && t.kind === 'window' && !R.spokeOf('danny', t.min, (l) => TALE.test(l.text)); },
  'unseen.blamed': (R, s) => { const t = R.S.told[s.d.told], e = R.get('event:' + t.ev); return e.kind === 'blame' && e.by === 'frank' && t.b === e.of && !R.spokeOf(t.b, t.min, (l) => /constable|police|my name|your name|haigh/i.test(l.text)); },
  'unseen.ears': (R, s) => { const h = R.get('hold:' + s.d.hold); return h.how === 'heard' && !R.log.some((l) => l.do === 'person' && l.who === s.d.who && /near enough/.test(l.what) && Math.abs(l.min - Math.floor(h.min)) <= 1); },
  'unseen.watch': (R, s) => R.log[s.d.log].thing === 'watch' && R.log[s.d.log].is === 'danny' && !R.S.did.watchseen, 'unseen.knock': (R, s) => /knock/.test(R.log[s.d.log].what) && !R.log.some((l) => l.do === 'say' && l.who === 'haigh' && /^(knock|glass)/.test(l.beat)),
  'unseen.wall': (R, s) => { const t = R.S.told[s.d.told]; return t.a === 'brenda' && t.b === 'sheila'; }, 'unseen.word': (R, s) => { const t = R.S.told[s.d.told]; return ['help', 'tea', 'indoors', 'sorry'].includes(t.kind) && NAMES[t.a].test(s.text.split(' told ')[0]) && NAMES[t.b].test(s.text.split(' told ')[1]); },
  'unseen.rounds': (R, s) => !R.S.did.broke && s.d.logs.every((i) => R.log[i].who === 'haigh' && /tries Mickey/.test(R.log[i].what)), 'unseen.home': (R, s) => R.S.things.window === 'whole' && /comes home/.test(R.log[s.d.log].what), 'unseen.lad': (R, s) => /rides off/.test(R.log[s.d.log].what) && R.log[s.d.log].who === 'jason'
};
const ev = (R, s, kind) => { const e = R.get('event:' + s.d.ev); return !!e && e.kind === kind && same(e.min, s.min); };
const led = (R, s, key, line) => { const l = R.get('ledger:' + key); return !!l && l.line === line && same(l.min, s.min); };
const silent = (R, s) => R.holds(s.d.who).some((h) => h.kind === 'window' && h.how === 'saw') && !R.passedOn(s.d.who, s.d.ids);
export function proves(R, s, P) {
  const bad = general(R, s), claim = CLAIMS[s.id];
  if (!claim) bad.push('nobody has said how this kind is proved: ' + s.id);
  else { let ok = false; try { ok = claim(R, s, P); } catch (e) { bad.push('the proof fell over: ' + e.message); } if (!ok) bad.push('not so'); }
  return bad;
}
export const everyLine = (P) => [...P.book, ...(P.main ? [P.main.deed, ...P.main.rows, ...P.main.foot, P.main.told] : []), ...P.going, ...P.quiet, ...P.cost, ...P.words.flat(), ...P.unseen, P.watch].filter(Boolean);

// ---------- the table: the same, with an evening before each record ----------
export function provesSide(Rs, s) {
  const bad = [], recs = [];
  let at = null;
  for (const r of s.rests) {
    const [head, tail] = r.startsWith('at:') ? r.split(' ') : [null, r];
    if (head) at = Rs[Number(head.slice(3))];
    if (!tail || tail.startsWith('at:') || tail.startsWith('not:answer')) continue;
    if (tail === 'not:want') { if (at.S.events.some((e) => e.kind === 'want')) bad.push('there was an answer to Ron'); continue; }
    const x = at && at.get(tail);
    if (!x && !(tail === 'did:message' || tail === 'not:message')) bad.push('no such record: ' + r);
    else recs.push(x);
  }
  if (/undefined|null|NaN|\{|\}|—|–/.test(s.text)) bad.push('not a sentence');
  const times = new Set(recs.filter(Boolean).flatMap(timesIn).map(hour));
  if (s.id !== 'sides.none') for (const m of s.text.replace(/"[^"]*"?/g, ' ').matchAll(/\b(\d{1,2}\.\d\d)\b/g)) if (!times.has(m[1])) bad.push('says ' + m[1] + ', which is in none of its records');
  if (s.id === 'sides.end') {
    for (const i of s.d.of) {
      const R = Rs[i], w = s.d.who, deed = R.S.things.deed, saw = R.holds(w).some((h) => h.ev === deed && h.how === 'saw');
      if (!saw) bad.push(w + ' did not see him in evening ' + i);
      const after = R.S.events.filter((e) => e.by === 'frank' && e.min >= R.get('event:' + deed).min && e.min <= 1980 && (e.on === w || e.to === w || (e.kind === 'owned' && R.holds(w).some((h) => h.ev === e.id && h.how === 'party'))) && ['blow', 'wire', 'threat', 'bribe', 'promise', 'owned', 'blame', 'denied', 'begged'].includes(e.kind) && !(e.kind === 'promise' && e.kept));
      if (/never went near/.test(s.text) ? after.length : !after.some((e) => e.kind === s.d.act)) bad.push('what he did to ' + w + ' is not so in evening ' + i);
      const rang = R.S.events.some((e) => e.kind === 'called' && e.by === w), signed = R.S.events.some((e) => e.kind === 'signed' && e.by === w);
      if (/rang the police/.test(s.text) !== rang || /signed/.test(s.text) !== signed) bad.push('what ' + w + ' did about it is not so in evening ' + i);
      if (/told nobody/.test(s.text) && R.passedOn(w, [deed])) bad.push(w + ' did tell somebody in evening ' + i);
      if (/nothing about it/.test(s.text) && R.holds('danny').some((h) => h.from === w && h.ev === deed)) bad.push('Danny had it from him in evening ' + i);
    }
  }
  if (s.id === 'sides.only' && Rs.filter((R) => R.S.did[s.d.k]).length !== 1) bad.push('not only one of them');
  if (s.id === 'sides.none' && Rs.some((R) => s.d.k.some((k) => R.S.did[k] || (k === 'message' && R.S.want.message)))) bad.push('one of them did');
  if (s.id === 'sides.whole' && s.d.of.some((i) => Rs[i].S.did.broke)) bad.push('one of them broke it');
  return bad;
}

// ---------- the four hundred ----------
if (process.argv[1] && process.argv[1].endsWith('proof.mjs')) {
  const many = Number(process.argv[2]) || 400, show = process.argv.includes('--show'), t0 = Date.now(), kinds = {}, faults = {}, kept = [], shown = {};
  let lines = 0, tampered = 0, caught = 0, most = 0;
  const missed = {};
  const fault = (e, s, why) => { const k = s.id + ': ' + why.join('; '); (faults[k] = faults[k] || []).push(e.name + ' | ' + s.text); };
  for (let i = 0; i < many; i++) {
    const kind = KIND_NAMES[i % KIND_NAMES.length], e = chance(kind, 9001 + i), R = new Raw(JSON.parse(JSON.stringify(e))), P = pages(JSON.parse(JSON.stringify(e)));
    kept.push(e);
    most = Math.max(most, JSON.stringify(e).length);
    // the money on the page is the money in his pocket
    const sum = P.book.reduce((n, l) => n + (l.in || 0) - (l.out || 0), 0);
    if (sum !== R.S.frank.pence) fault(e, { id: 'book', text: String(sum) }, ['the columns do not come to what is in his pocket: ' + R.S.frank.pence]);
    const all = everyLine(P), texts = all.map((s) => s.text);
    for (const s of all) {
      lines += 1;
      kinds[s.id] = (kinds[s.id] || 0) + 1;
      if (show && !shown[s.id]) { shown[s.id] = true; console.log(s.id.padEnd(16) + s.text + '\n' + ' '.repeat(16) + 'rests on ' + s.rests.slice(0, 4).join(', ') + (s.rests.length > 4 ? ' and ' + (s.rests.length - 4) + ' more' : '')); }
      const bad = proves(R, s, P);
      if (bad.length) fault(e, s, bad);
      else if (i % 4 === 0) for (const t of tamper(s)) { tampered += 1; if (proves(R, t, P).length) caught += 1; else missed[t.how + ' ' + s.id] = t.text; }
    }
    if (P.second) for (const s of [P.second.deed, ...P.second.rows, ...P.second.foot]) {
      lines += 1;
      const bad = proves(R, s, Object.assign({}, P, { main: P.second }));
      if (bad.length) fault(e, s, bad);
    }
    for (const t of new Set(texts)) if (t.length > 12 && texts.filter((x) => x === t).length > 1 && !/^Told|^Taken|^To |^Hit|^Shoved|^Threat|^Asked|^Took|^Said|^Drove/.test(t)) fault(e, { id: 'twice', text: t }, ['said twice']);
  }
  // tables of two to six of them
  let sides = 0, cells = 0;
  for (let i = 0; i + 6 <= kept.length; i += 2) {
    const n = 2 + ((i / 2) % 5), some = kept.slice(i, i + n), Rs = some.map((e) => new Raw(e)), cols = arrange(some);
    for (const c of cols) for (const r of ROWS) {
      const k = c.cells[r.id];
      cells += 1;
      const bad = k.text ? k.rests.filter((x) => !Rs[c.i].get(x) && x !== 'not:want').map((x) => 'no such record: ' + x) : [];
      if (k.text && !k.rests.length && !(r.id === 'names')) bad.push('rests on nothing');
      if (/undefined|null|NaN/.test(k.text + k.long)) bad.push('not a sentence');
      if (bad.length) fault({ name: some.map((e) => e.name).join(' + ') }, { id: 'cell.' + r.id, text: k.text }, bad);
    }
    for (const s of [...parted(cols).flat(), ...toldRon(cols), ...only(cols), ...none(cols)]) {
      sides += 1;
      const bad = provesSide(Rs, s);
      if (bad.length) fault({ name: some.map((e) => e.name).join(' + ') }, s, bad);
    }
  }
  for (const k in faults) console.log('NOT PROVED ' + faults[k].length + ' x ' + k + '\n     ' + faults[k].slice(0, 2).join('\n     '));
  if (show) console.log(Object.entries(kinds).sort((a, b) => b[1] - a[1]).map(([k, n]) => n + ' ' + k).join(', '));
  const bad = Object.values(faults).reduce((n, l) => n + l.length, 0);
  console.log(`${many} evenings, ${lines} sentences of ${Object.keys(kinds).length} kinds, ${bad} not proved. ${sides} sentences and ${cells} entries side by side. Tampered with ${tampered}, caught ${caught} (${(100 * caught / tampered).toFixed(1)} in 100). The longest evening is ${Math.round(most / 1024)} KB. ${Math.round((Date.now() - t0) / 1000)} s.`);
  if (show && Object.keys(missed).length) console.log('Not caught, one of each: ' + Object.entries(missed).slice(0, 20).map(([k, t]) => k + ': ' + t).join(' | '));
  process.exitCode = bad ? 1 : 0;
}
// A sentence with one thing in it turned: another hour, another name, another record.
function tamper(s) {
  const out = [], t = s.text, times = [...t.replace(/"[^"]*"?/g, (q) => ' '.repeat(q.length)).matchAll(/\b(\d{1,2})\.(\d\d)\b/g)];
  if (times.length) out.push(Object.assign({}, s, { how: 'hour', text: t.replace(times[0][0], times[0][1] + '.' + String((Number(times[0][2]) + 7) % 60).padStart(2, '0')) }));
  const who = ['Ada Vane', 'Mr Peart', 'Darren Milner', 'Brenda Laverack', 'Rita Welburn'].find((n) => t.includes(n + ' ') || t.endsWith(n + '.')), other = { 'Ada Vane': 'Pauline', 'Mr Peart': 'the constable', 'Darren Milner': 'Danny Cammack', 'Brenda Laverack': 'Sheila', 'Rita Welburn': 'Ron' }[who];
  if (who && !t.includes(other)) out.push(Object.assign({}, s, { how: 'name', text: t.replace(who, other) }));
  out.push(Object.assign({}, s, { how: 'record', rests: s.rests.map((r) => r + '9999') }));
  return out;
}
