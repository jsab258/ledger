// The sentences of the page. Every one is made here, from what facts.js found, and carries what it rests on:
//   { id, text, ink: 'ink' | 'pencil', min, rests: [records], d: what it claims, as plain data }
// ink: he saw it, did it, or was told. pencil: nobody told him. check/proof.mjs proves each of them by its id.
import { open, accounts, knewOf, atGlass, saw, passedOn } from './facts.js';
import { PEOPLE, name, Name, short, he, him, his, names, count, cap, clock, at, sum, quoted, where } from './words.js';

const say = (id, text, rests, o) => Object.assign({ id, text: cap(text.replace(/\s+/g, ' ').trim()), ink: 'ink', min: null, rests, d: {} }, o || {});
const HOW = { stone: 'a brick', coat: 'his elbow', hit: 'a fist', shove: 'a shove', car: 'the car' };
const TOOK = { watch: 'the watch', rings: 'rings', nothing: 'nothing' };
const HIT = { bins: 'a row of bins', van: 'a parked van', wall: 'a wall', gatepost: 'a gatepost', 'lamp post': 'a lamp post' };
const HANDS = { hit: 'hit', shove: 'shoved', car: 'drove at' };
const WIDE = ['window', 'blow', 'wire', 'crash'];

export function pages(evening) {
  const F = open(evening), all = accounts(F), main = all[0] || null, wide = !!main && WIDE.includes(main.kind);
  // where nothing was broken and nobody struck, two things that went round stand side by side
  const second = main && !wide ? all.slice(1).find((a) => a.people.length > 2 && !WIDE.includes(a.kind)) : null;
  const P = { F, name: evening.name || '', wide, book: book(F), eyes: eyes(F, main), main: main ? sheet(F, main) : null, second: second ? sheet(F, second) : null, words: words(F, all), unseen: unseen(F, all), left: left(F, all, main), last: last(F) };
  // somebody named once on a page is Ada after that, and not Ada Vane again
  for (const page of [P.book, P.eyes.flat(), P.main ? [...P.main.foot, P.main.told] : [], P.second ? P.second.foot : [], [...P.unseen, ...P.words], [...P.left, P.last]]) known(page.filter(Boolean));
  return P;
}
function known(list) {
  const met = {};
  for (const s of list) for (const w in PEOPLE) {
    const full = PEOPLE[w].name, less = short(w);
    if (full === less || w === 'jason') continue;
    s.text = s.text.replace(new RegExp('\\b' + full + '\\b(?=[^"]*(?:"[^"]*"[^"]*)*$)', 'g'), () => { const m = met[w]; met[w] = true; return m ? less : full; });
  }
}

// ---------- what he did, and the money ----------
const FLOW = {
  start: 'In his pocket', 'fare.rita': 'Drove Rita Welburn to her sister\'s', 'fare.brenda': 'Drove Brenda Laverack to Fairview', boxes: 'Took Brenda Laverack\'s boxes to Fairview', returns: 'Took Mr Peart\'s unsold papers to the van',
  ticket: 'Bought the watch back from Rita Welburn, for Ron', glass: 'Paid Rita Welburn for her glass', suit: 'Pawned his funeral suit with Rita Welburn', sold: 'Sold the watch to Darren Milner', twenty: 'Took a loan from Danny Cammack', darren: 'Went through Darren Milner\'s pockets', rent: 'Paid the rent'
};
// What Danny comes for, by the name the rules have for it.
export const DANNY = { ladhit: 'his lad', ritahit: 'Rita Welburn', watch: 'the watch', message: 'the message', ladsaw: 'the window', square: 'the window', ladpaid: 'five pounds', reasoned: 'the window', told: 'the window', home: 'the window', either: 'the window', taken: 'the police station', blow: 'who was hit', crash: 'the car', want: 'what was said to Ron', stoodup: 'being kept waiting', nothing: 'nothing at all' };
const ORDER = ['book.window', 'book.watch', 'book.blow', 'book.denied', 'book.owned', 'book.taken', 'book.money'];
export function book(F) {
  const S = F.S, D = F.D, list = [];
  const add = (id, min, text, weight, rests, o) => list.push(say('book.' + id, text, rests, Object.assign({ min, weight }, o || {})));
  S.flows.forEach((f, i) => {
    const in_ = f.to === 'frank', who = in_ ? f.from : f.to, r = S.resolve[who];
    const t = f.why === 'quiet' ? (r && F.event(r.ev) && F.event(r.ev).min <= f.min ? 'Paid ' + name(who) + ' to have seen nothing' : 'Gave ' + name(who) + ' money for nothing')
      : f.why === 'ron' ? (in_ ? 'Borrowed it off Ron' : 'Gave Ron his money back') : FLOW[f.why] || (in_ ? 'From ' : 'To ') + name(who);
    add('money', f.min, t, 100, ['flow:' + i].concat(f.why === 'ticket' ? ['did:bought'] : []), { in: in_ ? f.pence : 0, out: in_ ? 0 : f.pence, d: { flow: i } });
  });
  for (const e of S.events) {
    if (e.by !== 'frank') continue;
    const ev = ['event:' + e.id], d = { ev: e.id }, to = ['owned', 'ownedblow'].includes(e.kind) ? whoWasTold(F, e) : null, told = to ? ev.concat('hold:' + F.held(to).find((h) => h.ev === e.id).id) : ev;
    if (e.kind === 'window') add('window', e.min, 'Broke Rita Welburn\'s window with ' + (e.how === 'coat' ? 'his elbow, a coat over it' : 'half a brick'), 95, ev, { d });
    if (e.kind === 'blow') add('blow', e.min, (HANDS[e.how] || 'hit') + ' ' + name(e.on), 90, ev, { d });
    if (e.kind === 'wire') add('wire', e.min, 'Pulled Ada Vane\'s telephone out of the wall', 90, ev, { d });
    if (e.kind === 'crash') add('crash', e.min, 'Drove car two into ' + (HIT[e.hit] || 'a ' + e.hit), 80, ev, { d });
    if (e.kind === 'threat') {
      const h = F.held(e.on).find((x) => x.ev === e.id), own = h && h.slots.own && h.slots.words;
      add('threat', e.min, own ? 'Told ' + name(e.on) + ': "' + quoted(own, 70) + '"' : 'Threatened ' + name(e.on), 85, ev.concat(h ? ['hold:' + h.id] : []), { d: Object.assign({ words: own || null }, d) });
    }
    if (e.kind === 'blame') add('blame', e.min, 'Told ' + name(e.to) + ' it was ' + name(e.of), 84, ev, { d });
    if (e.kind === 'begged') add('begged', e.min, 'Asked ' + name(e.on) + ' to keep quiet', 60, ev, { d });
    if (e.kind === 'denied') {
      const said = e.on === 'haigh' && S.things.toldConstable;
      add('denied', e.min, said ? 'Told the constable: "' + quoted(said, 70) + '"' : 'Told ' + name(e.on) + ' it was not him', said ? 75 : 50, ev, { d: Object.assign({ words: said || null }, d) });
    }
    if (e.kind === 'owned' && !e.slip && to) add('owned', e.min, 'Told ' + name(to) + ' it was him', 82, told, { d: Object.assign({ to }, d) });
    if (e.kind === 'owned' && e.slip) add('slip', e.min, 'Put Brenda Laverack right about how it was done', 82, ev.concat(F.held('brenda').filter((h) => h.ev === e.id).map((h) => 'hold:' + h.id)), { d });
    if (e.kind === 'ownedblow' && to && to !== e.on) add('ownedblow', e.min, 'Told ' + name(to) + ' he had hit ' + name(e.on), 60, told, { d: Object.assign({ to }, d) });
    if (e.kind === 'sorry') add('sorry', e.min, 'Said sorry to ' + name(e.on), 78, ev, { d });
    if (e.kind === 'promise' && !e.kept) {
      const l = F.line('promise:' + e.on), on = l && l.line !== 'promise' ? l.fill.on : 'rita';
      add('promise', e.min, 'Promised ' + name(e.on) + ' he would tell ' + (on === e.on ? him(on) : name(on)), 70, ev.concat(l ? ['ledger:' + l.key] : []), { d: Object.assign({ on }, d) });
    }
    if (e.kind === 'message') add('message', e.min, 'Sent Danny Cammack word by the lad: "' + quoted(e.words, 60) + '"', 66, ev, { d });
    if (e.kind === 'help') {
      const t = { 'a light': 'Gave the lad a light', 'the fire': 'Had the lad in by Mickey\'s fire', 'the board': 'Helped Mr Peart in with his board', 'the boards': 'Gave Rita Welburn a hand with her boards', 'a flask on the sill': 'Promised the constable a flask' }[e.what];
      if (t) add('help', e.min, t, 55, ev, { d });
    }
    if (e.kind === 'debt') {
      const t = { strike: 'Let Darren Milner off the twenty-two pounds he owes', takenews: 'Took five pounds off what Darren Milner owes, for his news', keep: 'Gave Darren Milner till Friday for the twenty-two pounds he owes', workoff: 'Had Darren Milner work off two pounds with a broom' }[e.how];
      if (t) add('debt', e.min, t, 45, ev, { d });
    }
    if (e.kind === 'tea') add('tea', e.min, e.min < 1800 ? 'Had tea at Ada Vane\'s' : 'Had tea at Ada Vane\'s, as Mickey did on Thursdays', 58, ev, { d });
  }
  for (const e of F.events('taken')) add('taken', e.min, 'Taken to the police station', 92, ['event:' + e.id], { d: { ev: e.id } });
  // what the Ledger has with its hour, and no record of its own
  for (const [key, text, weight] of [['watch', 'Took his uncle Mickey\'s watch out of it' + (S.frank.cut ? ', and cut his hand' : ''), 94], ['hid', 'Hid the watch in the tin at Mickey\'s', 62], ['dock', 'Threw the watch in the dock', 76], ['watchron', 'Gave Ron the watch', 76], ['putback', 'Put the watch back through the hole', 76], ['teacold', 'Said he would come over to Ada Vane\'s for tea, and never went', 57]]) {
    const l = F.line(key);
    if (l) add(key, l.min, text, weight, ['ledger:' + key].concat(key === 'watch' && S.frank.cut ? ['ledger:cut'] : []), { d: { key } });
  }
  const back = F.line('watchback');
  if (back) add('watchback', back.min, back.line === 'watch.back' ? 'Gave Rita Welburn the watch back' : 'Ada Vane took the watch over to Rita Welburn', 76, ['ledger:watchback'], { d: { line: back.line } });
  const want = F.events('want').pop();
  if (want) add('want', want.min, S.want.words ? 'Ron asked what he wants. "' + quoted(S.want.words, 44) + '"' : 'Ron asked what he wants, and he did not say', 72, ['event:' + want.id], { d: { ev: want.id, words: S.want.words || null } });
  const twenty = F.line('twenty') || F.line('twentyno');
  if (twenty && ['twenty.refused', 'twenty.no'].includes(twenty.line)) add('twentyback', twenty.min, 'Would not take Danny Cammack\'s twenty pounds', 64, ['ledger:' + twenty.key], { d: { key: twenty.key } });
  if (!D.farepaid && F.line('farelost')) add('nofare', F.line('farelost').min, D.ritawont ? 'Rita Welburn would not get in his car' : 'Let Rita Welburn\'s fare go', 52, ['ledger:farelost'].concat(D.ritawont ? ['did:ritawont'] : []), { d: { key: 'farelost' } });
  if (!D.lastpaid && !D.brendarefused && F.line('lastlost')) add('nolast', F.line('lastlost').min, 'Let Brenda Laverack\'s fare go', 51, ['ledger:lastlost'], { d: { key: 'lastlost' } });
  F.log.forEach((l, i) => {
    if (l.do === 'thing' && l.thing === 'watch' && l.is === 'ada') add('watchada', l.min, 'Gave Ada Vane the watch', 70, ['log:' + i], { d: { log: i } });
    // a knock on the glass that was put out for him to see, and nothing came of it
    if (l.do !== 'person' || l.who !== 'ada' || l.what !== 'knocks on her window and points at her door' || (l.min >= 1800 ? D.thursdaytea : D.adaAsked || D.tea)) return;
    add('knock', l.min, list.some((x) => x.id === 'book.knock') ? 'Ada Vane knocked for him again. He did not go over' : 'Ada Vane knocked on her window for him. He did not go over', 49, ['log:' + i], { d: { log: i } });
  });
  if (D.dannycame && S.danny) {
    const i = F.log.findIndex((l) => l.do === 'talk' && l.who === 'danny' && l.open);
    if (i >= 0) add('danny', F.log[i].min, 'Danny Cammack came, about ' + DANNY[S.danny.thing], 53, ['log:' + i, 'danny:thing'].concat(S.danny.hold && F.hold('danny', S.danny.hold) ? ['hold:' + S.danny.hold, 'event:' + F.hold('danny', S.danny.hold).ev] : []), { d: { log: i, thing: S.danny.thing } });
  }
  list.sort((a, b) => a.min - b.min || ORDER.indexOf(a.id) - ORDER.indexOf(b.id));
  // the same thing said to the same one twice on a day stands once
  const seen = {};
  return list.filter((l) => l.id === 'book.money' || (!seen[l.text + (l.min < 1800)] && (seen[l.text + (l.min < 1800)] = true)));
}
const whoWasTold = (F, e) => Object.keys(F.S.holds).find((w) => F.S.holds[w].some((h) => h.ev === e.id && h.how === 'party')) || null;

// ---------- the ones who saw: what each saw, what he did about it, and what they did ----------
// What he did to somebody between the deed and nine o'clock.
export function answers(F, who, from) {
  const S = F.S, list = [];
  for (const e of S.events) {
    if (e.min < from || e.min > 1980 || e.by !== 'frank' || (e.kind === 'promise' && e.kept) || (e.kind === 'owned' && e.slip)) continue;
    if ((e.kind === 'blame' ? e.to : e.on || (['owned', 'ownedblow'].includes(e.kind) ? whoWasTold(F, e) : null)) !== who || (e.kind === 'blow' && F.deed && e.min < F.deed.min)) continue;
    const paid = e.kind === 'bribe' ? S.flows.findIndex((f) => f.to === who && f.why === 'quiet' && Math.abs(f.min - e.min) < 0.001) : -1, x = him(who), n = short(who);
    const t = { blow: [HANDS[e.how] + ' ' + x, HANDS[e.how] + ' ' + n], wire: ['pulled ' + his(who) + ' telephone out of the wall', 'pulled out ' + n + '\'s telephone'], threat: ['threatened ' + x, 'threatened ' + n], bribe: paid >= 0 ? ['paid ' + x + ' ' + sum(S.flows[paid].pence), 'paid ' + n + ' ' + sum(S.flows[paid].pence)] : ['offered ' + x + ' money', 'offered ' + n + ' money'], promise: ['promised ' + x + ' to tell Rita Welburn', 'promised ' + n + ' to own up'], owned: ['owned up to ' + x, 'owned up to ' + n], blame: ['told ' + x + ' it was ' + name(e.of), 'told ' + n + ' it was ' + short(e.of)], denied: ['told ' + x + ' it was not him', 'denied it to ' + n], begged: ['asked ' + x + ' to keep quiet', 'asked ' + n + ' to keep quiet'] }[e.kind];
    if (!t || list.some((y) => y.kind === e.kind)) continue;
    list.push({ who, kind: e.kind, min: e.min, text: t[0], short: t[1], rests: ['event:' + e.id].concat(paid >= 0 ? ['flow:' + paid] : []) });
  }
  const heavy = ['blow', 'wire', 'threat', 'bribe', 'promise', 'owned', 'blame', 'denied', 'begged'], got = list.sort((a, b) => heavy.indexOf(a.kind) - heavy.indexOf(b.kind) || a.min - b.min);
  return got.some((x) => x.kind === 'promise') ? got.filter((x) => x.kind !== 'owned') : got;
}
// Whether he was at that door at all, or stood and talked to them, before nine the next morning.
export const wentTo = (F, who, from) => F.log.some((l) => l.do === 'talk' && l.who === who && l.open && l.min >= Math.floor(from) && l.min <= 1980);
// What somebody who saw it did with it.
export function outcome(F, who, ev) {
  const S = F.S, r = S.resolve[who], ids = [ev.id].concat(ev.kind === 'window' ? F.events('owned').map((e) => e.id) : []), h = F.held(who).find((x) => x.ev === ev.id && x.how === 'saw'), X = cap(he(who));
  const rang = F.events('called', (e) => e.by === who && e.min >= ev.min)[0], signed = F.events('signed', (e) => e.by === who && e.min >= ev.min)[0];
  if (rang || signed) {
    const named = (signed || rang).named, morning = rang && rang.min >= 1800;
    return { key: 'police' + (rang ? 1 : 0) + (signed ? 1 : 0) + named, text: X + (rang ? ' rang the police' : '') + (rang && signed && !morning ? ', and on Thursday' : '') + (signed ? ' signed a statement' + (rang ? '' : ' on Thursday') : '') + (named ? '' : ', and gave no name') + '.', rests: [rang, signed].filter(Boolean).map((e) => 'event:' + e.id), min: (rang || signed).min, police: true };
  }
  if (who === 'jason' || who === 'darren') {
    const d = F.held('danny').find((x) => x.from === who && ids.includes(x.ev));
    if (d) return { key: 'danny', text: X + ' told Danny Cammack, ' + at(d.min) + '.', rests: ['hold:' + d.id], min: d.min };
  }
  if (!passedOn(F, who, ids)) {
    if (r && r.kept) return { key: 'quiet', text: X + ' told nobody, since he kept his word.', rests: ['hold:' + h.id, 'res:' + who], min: ev.min };
    if (S.people[who].afraid && F.events('threat', (e) => e.on === who).length) return { key: 'quiet', text: X + ' was afraid of him, and told nobody.', rests: ['hold:' + h.id, 'people:' + who], min: ev.min };
    return { key: 'quiet', text: X + ' told nobody.', rests: ['hold:' + h.id], min: ev.min };
  }
  const to = Object.keys(S.holds).find((w) => S.holds[w].some((x) => x.from === who && ids.includes(x.ev))), g = S.holds[to].find((x) => x.from === who && ids.includes(x.ev));
  return { key: 'talk', text: X + ' never went to the police, and told ' + name(to) + '.', rests: ['hold:' + g.id], min: g.min };
}
const FROM = { ada: 'from her window', peart: 'from his window', jason: 'from the phone box', ron: 'from Mickey\'s door' };
function eyes(F, main) {
  const list = [], ev = F.deed || (main && main.kind === 'blow' ? main.events[0] : null);
  if (!ev) return list;
  const S = F.S, ids = [ev.id].concat(ev.kind === 'window' ? F.events('owned').map((e) => e.id) : []), kinds = ev.kind === 'window' ? ['window', 'owned'] : ['blow'];
  for (const { who, h } of saw(F, ev)) {
    if (who === ev.on && ev.kind === 'blow') continue;
    const ink = knewOf(F, who, kinds, 0) ? 'ink' : 'pencil', N = Name(who), line = [say('eyes.saw', N + ' ' + watching(h, ev) + (FROM[who] && h.min < 1800 && ev.kind === 'window' ? ' ' + FROM[who] : '') + '.', ['hold:' + h.id, 'event:' + ev.id], { ink, min: h.min, d: { who, hold: h.id } })];
    if (['ada', 'peart', 'jason', 'darren'].includes(who) && ev.min < 1800) {
      const a = answers(F, who, ev.min);
      if (a.length) line.push(say('eyes.did', 'Frank ' + names(a.slice(0, 2).map((x) => x.text), (x) => x) + '.', a.slice(0, 2).flatMap((x) => x.rests), { min: a[0].min, d: { who, kinds: a.slice(0, 2).map((x) => x.kind), from: ev.min } }));
      else if (!wentTo(F, who, ev.min)) line.push(say('eyes.did', 'Frank never went near ' + him(who) + '.', ['event:' + ev.id, 'people:' + who], { min: ev.min, d: { who, kinds: [], from: ev.min } }));
    }
    if (who === 'ron') { if (!passedOn(F, 'ron', ids)) line.push(say('eyes.end', 'He is Mickey\'s man, and told nobody.', ['hold:' + h.id], { ink, d: { who, ids, key: 'quiet' } })); }
    else if (who !== 'haigh' && who !== 'rita') {
      const o = outcome(F, who, ev), told = !o.police ? ink === 'ink' : !!(F.line('rang:' + who) || (F.line('knows:' + who) || { line: '' }).line.endsWith('.rang') || F.says((l) => l.who === who && l.min >= Math.floor(o.min) && /\b(ring|rang|rung|police|station|sign|signed)\b/i.test(l.text)) >= 0);
      line.push(say('eyes.end', o.text, o.rests, { ink: told ? 'ink' : 'pencil', min: o.min, d: { who, ids, key: o.key } }));
    }
    list.push(line);
  }
  if (!list.length) list.push([say('eyes.nobody', 'Nobody saw him.', ['event:' + ev.id], { d: { ev: ev.id } })]);
  // Mickey's own: they have it, and none of it went out of that office
  if (F.deed) {
    const own = ['sheila', 'pauline'].filter((w) => F.held(w).some((h) => ids.includes(h.ev) && h.by === 'frank' && !h.shaken && h.sure >= F.by.name && h.how !== 'guess'));
    const out = own.some((w) => Object.keys(S.holds).some((x) => !['sheila', 'pauline', 'ron'].includes(x) && S.holds[x].some((h) => h.from === w && ids.includes(h.ev))));
    if (own.length && !out) list.push([say('eyes.own', cap(names(own)) + ' work'.concat(own.length > 1 ? '' : 's') + ' for Mickey\'s. ' + (own.length > 1 ? 'They' : 'She') + ' knew by the end, and it never left the office.', own.map((w) => 'hold:' + F.held(w).find((h) => ids.includes(h.ev) && h.by === 'frank' && !h.shaken && h.sure >= F.by.name).id), { ink: own.every((w) => knewOf(F, w, kinds, 0)) ? 'ink' : 'pencil', d: { own, ids } })]);
  }
  return list;
}
// What of it a pair of eyes had, and how good a look it was.
function watching(h, ev) {
  if (ev.kind !== 'window') return h.rung >= 5 || !h.rung ? 'saw him do it' : 'saw a man do it';
  const s = h.steps || [], broke = s.includes('broke'), reached = s.includes('reached');
  return 'saw ' + (h.rung >= 5 ? 'him' : 'a man') + ' ' + (broke && reached ? 'break it and reach in' : broke ? 'break it' : reached ? 'reach in' : 'walk away from it') + (h.rung === 4 ? ', and his face,' : h.rung === 3 ? ', and his jacket,' : h.rung < 3 ? ', far off,' : '');
}

// ---------- the account ----------
const TITLES = {
  window: () => 'Rita Welburn\'s window', blow: (a) => ({ hit: 'Hitting ', shove: 'Shoving ', car: 'Driving at ' }[a.events[0].how] || 'Hitting ') + name(a.on), wire: () => 'Ada Vane\'s telephone', crash: () => 'Car two', want: (a) => (a.truth.words === 'gist' ? 'Ron\'s question, and no answer' : 'What he told Ron he wants'),
  threat: (a) => 'Threatening ' + name(a.on), sold: () => 'Mickey\'s watch', taken: () => 'Off to the police station', blame: (a) => 'Saying it was ' + name(a.events[0].of), message: () => 'His message to Danny Cammack', debt: () => 'What Darren Milner owes him',
  twenty: () => 'Danny Cammack\'s twenty pounds', bribe: (a) => 'Offering ' + name(a.on) + ' money', tea: () => 'Tea at Ada Vane\'s', help: (a) => 'A hand for ' + name(a.on), indoors: () => 'The lad by Mickey\'s fire', stoodup: () => 'Darren Milner kept waiting'
};
const COLUMNS = { window: ['when', 'how', 'took', 'by', 'sure'], blow: ['how', 'by', 'sure'], wire: ['by', 'sure'], crash: ['hit', 'by', 'sure'] };
export const HEADS = { when: 'what hour', how: 'with what', took: 'what went', by: 'who did it', sure: 'how sure', hit: 'into what' };
const sureOf = (h) => (h.how === 'guess' ? 'a guess' : h.sure >= 0.9 ? 'certain' : h.sure >= 0.7 ? 'sure' : h.sure >= 0.5 ? 'fairly sure' : 'not sure');
const cell = (part, v) => (v === undefined || v === null ? '' : part === 'how' ? HOW[v] || String(v) : part === 'took' ? TOOK[v] || String(v) : part === 'hit' ? HIT[v] || 'a ' + v : String(v));
const BY = { frank: 'Frank', 'the firm': 'one of Mickey\'s', 'a man': 'a man', 'no name': 'no name', either: 'Frank or Darren' };
export function sheet(F, a) {
  const cols = COLUMNS[a.kind] || [], truth = {}, first = a.events[0];
  for (const c of cols) truth[c] = c === 'by' ? 'Frank' : c === 'when' ? clock(first.min) : c === 'took' && F.D.putback ? 'put back' : c === 'sure' || a.truth[c] === undefined ? '' : cell(c, a.truth[c]);
  const met = {}, rows = a.rows.map((r) => {
    const cells = {};
    for (const c of cols) {
      if (c === 'by') cells.by = { text: r.by === 'darren' ? 'Darren Milner' : BY[r.by] || name(r.by), wrong: r.by !== 'frank' && !BY[r.by], was: r.h.shaken ? 'Frank' : null };
      else if (c === 'sure') cells.sure = { text: r.by === 'no name' ? '' : sureOf(r.h) };
      else if (c === 'when') cells.when = { text: typeof r.slots.when === 'number' ? clock(r.slots.when) : r.slots.when ? 'small hours' : '', wrong: !!r.wrong.when };
      else cells[c] = { text: cell(c, r.slots[c]), wrong: r.wrong[c] !== undefined && !(c === 'took' && F.D.putback && r.slots[c] === 'watch') };
    }
    const detail_ = detail(F, a, r.who, r.h, r.via), n = met[r.who] ? cap(short(r.who)) : Name(r.who);
    met[r.who] = true;
    return Object.assign(say('acc.row', n + ' ' + detail_ + '.', r.rests, { min: r.min, ink: r.knew ? 'ink' : 'pencil', d: { who: r.who, hold: r.h.id, by: r.by, knew: r.knew, last: r.last } }), { who: r.who, hold: r.h.id, name: n, detail: detail_, cells, from: r.h.how === 'told' ? r.h.from : null, fromHold: r.h.how === 'told' ? r.h.fromHold : r.h.how === 'guess' ? (r.h.because.map((id) => F.hold(r.who, id)).find((x) => x && x.kind === a.kind) || {}).id : null });
  });
  const by = first.by === 'frank' ? 'Frank' : Name(first.by), silent = a.kind === 'want' && a.truth.words === 'gist';
  const did = silent ? 'was asked, and did not say' : { window: 'broke the window', blow: (HANDS[first.how] || 'hit') + ' ' + him(first.on), want: 'told him, on the rank', crash: 'drove it into ' + (HIT[first.hit] || 'a ' + first.hit), wire: 'pulled it out of the wall', threat: 'said it to ' + his(first.on) + ' face', sold: first.to === 'ron' ? 'let Ron have it' : 'sold it', taken: 'took him off', blame: 'told ' + name(first.to), message: 'gave it to the lad', debt: { strike: 'let it go', takenews: 'let five of it go', keep: 'gave him till Friday', workoff: 'said to work it off', pressed: 'went through his pockets' }[first.how], twenty: 'laid it on the counter', bribe: 'held it out', tea: 'sat down to it', help: { 'a light': 'gave him a light', 'the fire': 'had him in by the fire', 'the board': 'took the other end', 'the boards': 'held them up', 'a flask on the sill': 'promised a flask', glass: 'put money down' }[first.what], indoors: 'sat down by it', stoodup: 'never came' }[a.kind];
  const deed = Object.assign(say('acc.deed', by + ' ' + did + '.', ['event:' + first.id], { min: first.min, d: { ev: first.id, by: first.by } }), { name: by, detail: did });
  // how many, and what name they have
  const n = a.people.length, of = {}, foot = [], some = a.people.map((w) => a.final[w]), unknown = rows.some((r) => r.ink === 'pencil'), all_ = n === 11 ? 'all eleven' : count(n) + ' of the eleven';
  for (const x of some) of[x] = (of[x] || 0) + 1;
  const rests = a.rows.filter((r) => r.last).map((r) => 'hold:' + r.h.id), end = 'By a quarter past five on Thursday ' + all_ + ' knew';
  if (a.kind === 'window' || a.kind === 'blow') {
    const l = [['frank', 'had Frank\'s name'], ['the firm', 'had it down to somebody at Mickey\'s'], ['either', 'could not choose between Frank and Darren Milner'], ['darren', 'had it down to Darren Milner'], ['a man', 'only knew of a man'], ['no name', 'had no name for it']].filter((x) => of[x[0]]);
    foot.push(say('acc.sum', of.frank === n ? end + ', and ' + (n === 11 ? 'every one of them had' : 'all of them had') + ' Frank\'s name.' : end + '. ' + cap(names(l.map((x) => count(of[x[0]]) + ' ' + x[1]), (x) => x)) + '.', rests, { ink: unknown ? 'pencil' : 'ink', d: { n, of } }));
  } else foot.push(say('acc.sum', end + '.', rests, { ink: unknown ? 'pencil' : 'ink', d: { n } }));
  return { key: a.key, kind: a.kind, title: TITLES[a.kind](a), min: first.min, cols, truth, deed, rows, foot, told: asTold(F, a), account: a };
}
// How it got to this one: the words after the name.
function detail(F, a, who, h, v) {
  const ev = F.event(h.ev), self = he(who) === 'she' ? 'herself' : 'himself';
  if (h.how === 'told') {
    const from = 'from ' + short(h.from);
    return v.how === 'rang' ? from + ', on the telephone' : v.how === 'signed' ? from + ', signed for' : v.how === 'counter' ? from + ', at ' + (who === 'sheila' ? 'her' : 'the') + ' counter' : from + (v.where ? ', ' + where(v.where, h.from, who) : '');
  }
  if (h.how === 'guess') return h.by ? 'worked it out ' + self : 'could not make up ' + his(who) + ' mind';
  if (h.how === 'found') return who === 'rita' ? 'found it broken' : a.kind === 'crash' ? 'saw the dent' : 'saw the boards up';
  if (ev.kind === 'window') return h.how === 'heard' ? 'heard the glass' : watching(h, ev).replace(/,$/, '');
  if (ev.kind === 'owned') return h.how === 'party' ? 'from Frank ' + (ev.slip ? 'by a slip' : 'himself') : h.how === 'heard' ? 'heard Frank own up' : 'saw him go and own up';
  if (ev.kind === 'blow') return h.how === 'party' ? 'was ' + ({ hit: 'hit', shove: 'shoved', car: 'driven at' }[ev.how] || 'hit') : h.how === 'heard' ? 'heard it' : watching(h, ev);
  if (ev.kind === 'want') return h.how === 'party' ? 'had asked him' : 'was stood there';
  if (ev.kind === 'crash') return h.how === 'party' ? 'was in the car' : h.how === 'heard' ? 'heard the noise' : 'saw it happen';
  if (h.how === 'party') return { wire: 'was stood in the hall', threat: 'had it to ' + his(who) + ' face', sold: 'was given it', taken: 'took him', blame: 'had it from him', message: 'took it', debt: 'was told', twenty: who === 'danny' ? 'laid it down' : 'was at the counter', bribe: 'was offered it', tea: 'poured it', help: 'had it', indoors: 'was the one', stoodup: 'was the one' }[ev.kind] || 'was there';
  return h.how === 'heard' ? 'was near enough to hear' : ev.kind === 'taken' ? 'saw them go' : ev.kind === 'tea' ? 'saw him go in' : 'saw it';
}
// The tale as Brenda told it to him: hers has come furthest.
function asTold(F, a) {
  if (a.kind !== 'window') return null;
  const i = F.says((l) => l.who === 'brenda' && /^ride\.story\.(window|owned)$/.test(l.beat || '') && (l.marks || []).some((m) => ['took', 'how', 'yourhow', 'when'].includes(m)));
  if (i < 0) return null;
  const parts = F.log[i].text.split(/(?<=[.?!])\s+/), k = parts.findIndex((p) => /brick|elbow|rings|watch|nothing at all/i.test(p));
  if (k < 0) return null;
  const w = quoted(k > 0 && parts[k].length < 60 ? parts[k - 1] + ' ' + parts[k] : parts[k], 130);
  return say('acc.told', 'Brenda to Frank, ' + at(F.log[i].min) + ': "' + w + '"', ['log:' + i], { min: F.log[i].min, d: { log: i, words: w } });
}

// ---------- his own words, and how they came back ----------
export function words(F, all) {
  const S = F.S, want = all.find((a) => a.kind === 'want');
  if (!want || !S.want.words) return [];
  const e = want.events[0], heard = want.rows.filter((r) => r.h.how === 'heard'), list = [say('words.said', cap(at(e.min)) + ', on the rank: "' + quoted(S.want.words, 120) + '"', ['event:' + e.id], { min: e.min, d: { words: S.want.words, ev: e.id } })];
  const back = F.says((l) => ['danny', 'brenda', 'sheila', 'pauline'].includes(l.who) && /(^|\.)want$/.test(l.beat || '') && !/^want/.test(l.beat));
  if (heard.length) list.push(say('words.heard', cap(names(heard.map((r) => r.who))) + ' heard it.', heard.map((r) => 'hold:' + r.h.id), { ink: heard.every((r) => r.knew) ? 'ink' : 'pencil', d: { who: heard.map((r) => r.who) } }));
  // by what road it came to the one he had it back from; where nobody said it back, who had it first
  const r = want.rows.find((x) => x.h.how === 'told' && back >= 0 && x.who === F.log[back].who) || want.rows.find((x) => x.h.how === 'told');
  if (r) list.push(say('words.went', Name(r.h.from) + ' told ' + name(r.who) + (r.via && r.via.where ? ' ' + where(r.via.where, r.h.from, r.who) : '') + ', ' + at(r.min) + '.', ['hold:' + r.h.id, 'event:' + e.id].concat(r.via ? [r.via.rests] : []), { ink: r.knew ? 'ink' : 'pencil', min: r.min, d: { hold: r.h.id } }));
  if (back >= 0) list.push(say('words.back', Name(F.log[back].who) + ' to Frank, ' + at(F.log[back].min) + ': "' + quoted(F.log[back].text, 150) + '"', ['log:' + back], { min: F.log[back].min, d: { log: back } }));
  return list;
}

// ---------- what nobody told him ----------
export function unseen(F, all) {
  const S = F.S, list = [], add = (id, weight, text, rests, o) => list.push(say('unseen.' + id, text, rests, Object.assign({ ink: 'pencil', weight }, o || {})));
  if (!F.whole) return list;
  const deed = F.deed, win = all.find((a) => a.kind === 'window');
  if (deed) {
    // they had it, they stood and talked to him, and they did not say
    const mum = [];
    for (const r of win.rows) {
      if (!r.last || r.by !== 'frank' || r.h.how === 'guess' || knewOf(F, r.who, ['window', 'owned'], 0) || r.knew) continue;
      const i = F.log.findIndex((l) => l.do === 'talk' && l.open && l.who === r.who && l.min > r.h.min);
      if (i >= 0) mum.push({ r, i, min: F.log[i].min });
    }
    mum.sort((a, b) => a.min - b.min).splice(3);
    if (mum.length) add('unsaid', 98, cap(names(mum, (x) => name(x.r.who) + ' talked to him ' + at(x.min))) + '. ' + (mum.length === 1 ? cap(he(mum[0].r.who)) + ' knew by then that it was Frank, and did not say so.' : (mum.length === 2 ? 'Both' : 'All three') + ' knew by then that it was Frank, and ' + (mum.length === 2 ? 'neither' : 'none of them') + ' said so.'), mum.flatMap((x) => ['hold:' + x.r.h.id, 'log:' + x.i]), { min: mum[0].min, d: { of: mum.map((x) => ({ who: x.r.who, hold: x.r.h.id, log: x.i })) } });
    // Danny goes through the lad's pockets
    const five = F.held('danny').find((h) => h.kind === 'fiver');
    if (five && F.says((l) => l.who === 'danny' && /fiver|five pounds/i.test(l.text)) < 0) add('fiver', 82, 'Danny Cammack found the five pounds on his lad.', ['hold:' + five.id], { min: five.min, d: { hold: five.id } });
    // the windows over the road, and the minutes he had or did not have
    for (const who of ['ada', 'peart']) {
      const g = atGlass(F, who).filter((x) => x.min < 1800), when = Math.floor(deed.min), cut = logAt(F), before = g.filter((x) => x.min <= when && x.i < cut).pop(), after = g.find((x) => x.i > cut && x.min > when), seen = F.held(who).some((h) => h.ev === deed.id && h.how === 'saw');
      if (!before) continue;
      const gone = before.there ? g.filter((x) => !x.there && x.i < before.i).pop() : null;
      if (before.there && seen && gone && when - before.min <= 15) add('back', 90, Name(who) + ' had left ' + his(who) + ' window at ' + clock(gone.min) + ' and come back to it at ' + clock(before.min) + '. Frank broke the glass at ' + clock(when) + '.', ['log:' + gone.i, 'log:' + before.i, 'event:' + deed.id], { min: before.min, d: { who, left: gone.i, back: before.i } });
      if (!before.there && !seen && after && after.there && after.min - when <= 40) add('away', 88, Name(who) + ' left ' + his(who) + ' window at ' + clock(before.min) + ' and came back to it at ' + clock(after.min) + '. Frank broke the glass at ' + clock(when) + '.', ['log:' + before.i, 'log:' + after.i, 'event:' + deed.id], { min: before.min, d: { who, left: before.i, back: after.i } });
    }
    S.told.forEach((t, i) => { if (t.where === 'the telephone' && t.kind === 'window' && !knewOf(F, 'danny', ['window', 'owned'], t.min)) add('rang', 70, Name(t.a) + ' rang ' + name(t.b) + ' about it ' + at(t.min) + '.', ['told:' + i], { min: t.min, d: { told: i } }); });
  }
  // a name he gave, and who was gone to about it
  S.told.forEach((t, i) => {
    if (t.kind !== 'blame' || !['haigh', 'danny'].includes(t.a)) return;
    const of = F.event(t.ev).of;
    if (t.b !== of || knewOf(F, of, ['blame'], t.min) || F.says((l) => l.who === of && l.min >= Math.floor(t.min) && /constable|police|my name|your name|Haigh/i.test(l.text)) >= 0) return;
    add('blamed', 86, cap(at(t.min)) + ' ' + name(t.a) + ' went and asked ' + name(of) + ' about it, because Frank had given ' + his(of) + ' name.', ['told:' + i, 'event:' + t.ev], { min: t.min, d: { told: i } });
  });
  F.log.forEach((l, i) => { if (l.do === 'thing' && l.thing === 'watch' && l.is === 'danny' && !F.D.watchseen && !knewOf(F, 'danny', ['sold'], 0)) add('watch', 84, 'Darren Milner took the watch to Danny Cammack ' + at(l.min) + '.', ['log:' + i], { min: l.min, d: { log: i } }); });
  // the constable at a door with nobody behind it
  if (S.moments.includes('the constable knocked and Frank was not there') && F.says((l) => l.who === 'haigh' && /^(knock|glass)/.test(l.beat || '')) < 0) {
    const i = F.log.findIndex((l) => l.do === 'sound' && l.what === 'a knock at Mickey\'s door');
    if (i >= 0) add('knock', 80, 'The constable knocked at Mickey\'s ' + at(F.log[i].min) + ', and nobody came to the door.', ['log:' + i], { min: F.log[i].min, d: { log: i } });
  }
  // a good word he never heard of: the first telling of each, and one thing from one mouth to one ear at a time
  const good = {}, breath = {};
  S.told.forEach((t, i) => {
    if (!['help', 'tea', 'indoors', 'sorry'].includes(t.kind) || good[t.ev] || breath[t.a + t.b + t.min] || knewOf(F, t.b, [t.kind], t.min) || knewOf(F, t.a, [t.kind], t.min)) return;
    const e = F.event(t.ev), text = { help: { 'a light': 'had given him a light', 'the fire': 'had asked him in by the fire', 'the board': 'had helped with the board', 'the boards': 'had helped with her boards', 'a flask on the sill': 'had promised the constable a flask', glass: 'had paid something for the glass' }[e.what], tea: 'had been in for tea' + (t.a === 'ada' ? '' : ' at Ada Vane\'s'), indoors: null, sorry: 'had said sorry' + (e.on === t.a ? '' : ' to ' + (e.on === t.b ? him(t.b) : name(e.on))) }[t.kind];
    if (!text || (['a light', 'the fire'].includes(e.what) && t.a !== 'jason')) return;
    good[t.ev] = breath[t.a + t.b + t.min] = true;
    add('word', 40, cap(at(t.min)) + ' ' + name(t.a) + ' told ' + name(t.b) + ' that Frank ' + text + '.', ['told:' + i, 'event:' + t.ev], { min: t.min, d: { told: i } });
  });
  if (!deed) {
    const rounds = F.log.map((l, i) => ({ l, i })).filter((x) => x.l.do === 'person' && x.l.who === 'haigh' && x.l.what === 'walks past and tries Mickey\'s door' && x.l.min >= 1200 && x.l.min < 1800);
    if (rounds.length > 1) add('rounds', 50, 'The constable came past in the night and tried Mickey\'s door, at ' + names(rounds.map((x) => clock(x.l.min)), (x) => x) + '.', rounds.map((x) => 'log:' + x.i), { min: rounds[0].l.min, d: { logs: rounds.map((x) => x.i) } });
    const home = F.log.findIndex((l) => l.do === 'person' && l.who === 'rita' && l.what === 'comes home and a light goes on over her shop');
    if (home >= 0 && S.things.window === 'whole') add('home', 48, 'Rita Welburn came home at ' + clock(F.log[home].min) + ', and there was nothing wrong with her window.', ['log:' + home, 'thing:window'], { min: F.log[home].min, d: { log: home } });
    const lad = F.log.findIndex((l) => l.do === 'person' && l.who === 'jason' && l.what === 'rides off up the lane' && l.min < 1440);
    if (lad >= 0) add('lad', 46, 'Danny\'s lad stood at the phone box until ' + clock(F.log[lad].min) + ', and rode off.', ['log:' + lad], { min: F.log[lad].min, d: { log: lad } });
  }
  // one of a kind is enough of a kind, but for the windows and the good words
  const kinds = {};
  return list.sort((a, b) => b.weight - a.weight || a.min - b.min).filter((l, i, l_) => l_.findIndex((x) => x.text === l.text) === i).filter((l) => (kinds[l.id] = (kinds[l.id] || 0) + 1) <= (l.id === 'unseen.word' ? 3 : 2));
}
// where in the log the glass goes
const logAt = (F) => { const i = F.log.findIndex((l) => l.do === 'thing' && l.thing === 'ritaWindow' && l.is === 'broken'); return i < 0 ? F.log.length : i; };

// ---------- where it left him ----------
function left(F, all, main) {
  const S = F.S, D = F.D, list = [], add = (id, text, rests, o) => list.push(say('left.' + id, text, rests, o));
  const lack = S.count && S.count.short;
  if (D.rentpaid) add('paid', 'The rent is paid.', ['did:rentpaid']);
  if (D.rentshort) add('short', cap(sum(lack)) + ' short of the rent.' + (D.lostcar ? ' Sheila put the key of his car in the landlord\'s envelope for it.' : ''), ['did:rentshort', 'count:short'].concat(D.lostcar ? ['did:lostcar'] : []));
  S.owed.forEach((o, i) => {
    if (o.paid || !o.pence) return;
    const t = { danny: 'He owes Danny Cammack ' + sum(o.pence) + '.', glass: 'He owes Rita Welburn ' + sum(o.pence) + ' for her glass.', car: 'He owes the garage ' + sum(o.pence) + ' for the car.', ron: 'He owes Ron ' + sum(o.pence) + '.', suit: 'Rita Welburn keeps his funeral suit until he brings her ' + sum(o.pence) + '.' }[o.what] || 'He owes ' + name(o.to) + ' ' + sum(o.pence) + '.';
    add('owes', t, ['owed:' + i], { d: { owed: i } });
  });
  if (D.nightin) add('night', 'He slept at the police station.', ['did:nightin']);
  if (D.friday) add('friday', 'The police want him at the station on Friday at ten.', ['did:friday']);
  // what else is known of him, by how many
  const known_ = all.filter((a) => a !== main && ['blow', 'wire', 'threat'].includes(a.kind) && a.people.length > 2 && a.events[0].on !== 'haigh').slice(0, 3);
  for (const a of known_) add('known', cap(a.people.length === 11 ? 'all eleven' : count(a.people.length) + ' of the eleven') + ' know that he ' + ({ blow: (HANDS[a.events[0].how] || 'hit') + ' ' + name(a.on), wire: 'pulled out Ada Vane\'s telephone', threat: 'threatened ' + name(a.on) }[a.kind]) + '.', a.rows.filter((r) => r.last).map((r) => 'hold:' + r.h.id).concat(a.events.map((e) => 'event:' + e.id)), { ink: a.rows.every((r) => r.knew) ? 'ink' : 'pencil', d: { ids: a.ids, n: a.people.length } });
  if (D.brendarefused) add('brendawont', 'Brenda Laverack would not ride with him.', ['did:brendarefused']);
  const afraid = Object.keys(S.people).filter((w) => S.people[w].afraid);
  if (afraid.length) add('afraid', cap(names(afraid)) + (afraid.length > 1 ? ' are' : ' is') + ' afraid of him.', afraid.map((w) => 'people:' + w), { ink: 'pencil', d: { afraid } });
  // who likes him better or less than at five o'clock, and for what
  const was = F.first.regard;
  if (was) {
    const by = Object.keys(S.people).filter((w) => !afraid.includes(w)).map((w) => ({ w, by: S.people[w].regard - was[w], why: reason(F, w, S.people[w].regard > was[w]) })).filter((x) => x.why && Math.abs(x.by) >= 0.1 - 1e-9).sort((a, b) => Math.abs(b.by) - Math.abs(a.by));
    for (const x of by.slice(0, 3)) add('likes', Name(x.w) + ' likes him ' + (x.by > 0 ? 'better' : 'less') + ' for ' + x.why.text + '.', ['people:' + x.w].concat(x.why.rests), { ink: 'pencil', d: { who: x.w, better: x.by > 0, why: x.why.kind } });
  }
  const w = watch(F);
  if (w) list.push(w);
  return list;
}
// What moved somebody's regard most, one way or the other: only what the rules count for it.
function reason(F, w, better) {
  const S = F.S, ev = (kind, test) => F.events(kind, (e) => (e.on === w || e.to === w || (test && test(e))) && e.by === 'frank').pop(), got = (kind, text, e) => (e ? { kind, text, rests: ['event:' + e.id] } : null), f = (why) => S.flows.findIndex((x) => x.why === why), d = (k) => S.did[k];
  if (better) {
    const debt = w === 'darren' ? F.events('debt').pop() : null;
    return (w === 'ada' && got('tea', 'coming to tea', F.events('tea').pop())) || (w === 'peart' && f('returns') >= 0 && { kind: 'returns', text: 'taking the papers', rests: ['flow:' + f('returns')] }) || (w === 'brenda' && f('boxes') >= 0 && { kind: 'boxes', text: 'taking the boxes', rests: ['flow:' + f('boxes')] })
      || (debt && debt.how === 'strike' && got('debt', 'letting him off', debt)) || (debt && debt.how === 'takenews' && got('debt', 'the five pounds off', debt)) || (debt && debt.how === 'workoff' && got('debt', 'letting him work it off', debt)) || (debt && debt.how === 'keep' && got('debt', 'giving him till Friday', debt)) || (w === 'ron' && (d('watchtoron') && !d('bought') ? got('sold', 'giving him the watch', F.events('sold', (e) => e.to === 'ron').pop()) : d('bought') ? { kind: 'bought', text: 'buying the watch back', rests: ['did:bought'] } : null))
      || got('help', { 'a light': 'the light', 'the fire': 'the fire', 'the board': 'helping with the board', 'the boards': 'helping with the boards', 'a flask on the sill': 'the flask' }[(ev('help') || {}).what], ev('help')) || (w === 'rita' && got('owned', 'owning up', F.events('owned', (e) => whoWasTold(F, e) === 'rita').pop())) || got('sorry', 'saying sorry', ev('sorry'));
  }
  const blow = ev('blow');
  return got('blow', { hit: 'hitting ', shove: 'shoving ', car: 'driving at ' }[(blow || {}).how] + him(w), blow) || (w === 'ada' && got('wire', 'the telephone', F.events('wire').pop())) || got('threat', 'threatening ' + him(w), ev('threat')) || (w === 'darren' && F.D.darrensearched && { kind: 'searched', text: 'turning out his pockets', rests: ['did:darrensearched'] }) || got('insult', 'what he called ' + him(w), ev('insult')) || (S.people[w].did.caughtlie && got('lie', 'lying to ' + him(w), ev('denied') || ev('blame'))) || got('bribe', 'offering ' + him(w) + ' money', ev('bribe')) || (w === 'ada' && F.D.teaforgotten && { kind: 'teaforgotten', text: 'not coming to tea', rests: ['did:teaforgotten'] }) || (w === 'ada' && F.D.tearefused && { kind: 'tearefused', text: 'saying no to her tea', rests: ['did:tearefused'] }) || null;
}
export function watch(F) {
  const w = F.S.things.watch, D = F.D, i = F.log.findIndex((l) => l.do === 'thing' && l.thing === 'watch' && l.is === 'danny');
  const t = { window: D.watchin ? 'Rita Welburn took Mickey\'s watch in, off the broken glass.' : 'Mickey\'s watch is still in Rita Welburn\'s window.', frank: 'Mickey\'s watch is in his pocket.', office: 'Mickey\'s watch is in the tin at Mickey\'s.', ron: 'Ron has Mickey\'s watch.', darren: 'Darren Milner has Mickey\'s watch.', danny: 'Danny Cammack has Mickey\'s watch now. Darren took it to him.', rita: 'Rita Welburn has the watch back.', ada: 'Ada Vane has Mickey\'s watch.', dock: 'Mickey\'s watch is in the dock.', police: 'The police have Mickey\'s watch.' }[w];
  if (!t || (w === 'danny' && i < 0)) return null;
  return say('left.watch', t, ['thing:watch'].concat(w === 'window' && D.watchin ? ['did:watchin'] : [], w === 'danny' ? ['log:' + i, 'did:sold'] : []), { ink: (w === 'danny' && !D.watchseen && !knewOf(F, 'danny', ['sold'], 0)) || (w === 'police' && !D.watchtaken && !D.adabrought) ? 'pencil' : 'ink', d: { is: w } });
}
// The last line: what stands in Sheila's book for that Wednesday.
export function last(F) {
  const l = F.line('lastline'), w = l && l.fill && l.fill.words;
  return l ? say('last', 'Sheila asked what to write in the book for Wednesday. ' + (w ? '"' + quoted(w, 110) + '"' : 'He had her leave it blank.'), ['ledger:lastline'], { d: { words: w || null } }) : null;
}
