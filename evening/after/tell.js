// The sentences of the page. Every one is made here, from what facts.js found, and carries what it rests on:
//   { id, text, ink: 'ink' | 'pencil' | 'red', min, rests: [records], d: what it claims, as plain data }
// ink: he saw it, did it, or was told. pencil: it went on without him. red: not as it was.
import { open, accounts, believes, knewOf, road, atGlass } from './facts.js';
import { name, Name, short, he, him, his, names, count, cap, clock, at, stamp, sum, quoted, where } from './words.js';

const say = (id, text, rests, o) => Object.assign({ id, text: cap(text.replace(/\s+/g, ' ').trim()), ink: 'ink', min: null, rests, d: {} }, o || {});
const HOW = { stone: 'a brick', coat: 'his elbow', hit: 'a fist', shove: 'a shove', car: 'the car' };
const TOOK = { watch: 'the watch', rings: 'rings', nothing: 'nothing' };
const HIT = { bins: 'a row of bins', van: 'a parked van', wall: 'a wall', gatepost: 'a gatepost', 'lamp post': 'a lamp post' };
const BLOW = { hit: 'Hit', shove: 'Shoved', car: 'Drove at' };

export function pages(evening) {
  const F = open(evening), all = accounts(F), main = all[0] || null, wide = !!main && ['window', 'blow', 'wire', 'crash'].includes(main.kind);
  // where nothing was broken and nobody struck, two things that went round stand side by side
  const second = main && !wide ? all.slice(1).find((a) => a.rows.length > 2 && !['window', 'blow', 'wire', 'crash'].includes(a.kind)) : null;
  return { F, name: evening.name || '', book: book(F), wide, main: main ? sheet(F, main) : null, second: second ? sheet(F, second) : null, going: going(F, all.filter((a) => a !== main && a !== second)), quiet: quiet(F, main), cost: cost(F), words: words(F, all), unseen: unseen(F, all), watch: watch(F) };
}

// ---------- what he did, and the money ----------
const FLOW = {
  start: () => 'In his pocket', 'fare.rita': () => 'Drove Rita Welburn to Fairview', 'fare.brenda': () => 'Drove Brenda Laverack to Fairview',
  boxes: () => 'Took Brenda Laverack\'s boxes up to Fairview', returns: () => 'Took Mr Peart\'s returns to the station van', ticket: () => 'Paid the ticket on Mickey\'s watch, and it went to Ron',
  glass: () => 'To Rita Welburn, for her glass', suit: () => 'Left the funeral suit with Rita Welburn', sold: () => 'Sold Mickey\'s watch to Darren Milner', twenty: () => 'Took Danny Cammack\'s twenty',
  darren: () => 'Had it out of Darren Milner\'s pockets', rent: () => 'The rent'
};
export function book(F) {
  const S = F.S, D = F.D, list = [];
  const add = (id, min, text, weight, rests, o) => list.push(say('book.' + id, text, rests, Object.assign({ min, weight }, o || {})));
  S.flows.forEach((f, i) => {
    const his_ = f.to === 'frank', who = his_ ? f.from : f.to, r = S.resolve[who];
    let t;
    if (f.why === 'quiet') t = 'To ' + name(who) + (r && F.event(r.ev) && F.event(r.ev).min <= f.min ? ', to have seen nothing' : ', for nothing');
    else if (f.why === 'ron') t = his_ ? 'Borrowed off Ron' : 'Gave it back to Ron';
    else t = FLOW[f.why] ? FLOW[f.why]() : (his_ ? 'From ' : 'To ') + name(who);
    add('money', f.min, t, 100, ['flow:' + i].concat(f.why === 'ticket' ? ['did:bought'] : []), { in: his_ ? f.pence : 0, out: his_ ? 0 : f.pence, d: { flow: i } });
  });
  for (const e of S.events) {
    if (e.by !== 'frank') continue;
    const ev = ['event:' + e.id], d = { ev: e.id };
    if (e.kind === 'window') add('window', e.min, 'Put Rita Welburn\'s window in with ' + (e.how === 'coat' ? 'his elbow, a coat over it' : 'half a brick'), 95, ev, { d });
    if (e.kind === 'blow') add('blow', e.min, (BLOW[e.how] || 'Hit') + ' ' + name(e.on), 90, ev, { d });
    if (e.kind === 'wire') add('wire', e.min, 'Pulled Ada Vane\'s telephone out of the wall', 90, ev, { d });
    if (e.kind === 'crash') add('crash', e.min, 'Put car two into ' + (HIT[e.hit] || 'a ' + e.hit), 80, ev, { d });
    if (e.kind === 'threat') {
      const h = F.held(e.on).find((x) => x.ev === e.id), own = h && h.slots.own && h.slots.words;
      add('threat', e.min, own ? 'To ' + name(e.on) + ': "' + quoted(own, 70) + '"' : 'Threatened ' + name(e.on), 85, ev.concat(h ? ['hold:' + h.id] : []), { d: Object.assign({ words: own || null }, d) });
    }
    if (e.kind === 'blame') add('blame', e.min, 'Told ' + name(e.to) + ' it was ' + name(e.of), 84, ev, { d });
    if (e.kind === 'begged') add('begged', e.min, 'Asked ' + name(e.on) + ' to keep it quiet', 60, ev, { d });
    if (e.kind === 'denied') {
      const said = e.on === 'haigh' && S.things.toldConstable;
      add('denied', e.min, said ? 'To the constable: "' + quoted(said, 70) + '"' : 'Told ' + name(e.on) + ' it was not him', said ? 75 : 50, ev, { d: Object.assign({ words: said || null }, d) });
    }
    if (e.kind === 'owned' && !e.slip) {
      const to = whoWasTold(F, e);
      if (to) add('owned', e.min, 'Told ' + name(to) + ' it was him', 82, ev.concat('hold:' + F.held(to).find((h) => h.ev === e.id).id), { d: Object.assign({ to }, d) });
    }
    if (e.kind === 'owned' && e.slip) add('slip', e.min, 'Put Brenda Laverack right about how it was done', 82, ev.concat(F.held('brenda').filter((h) => h.ev === e.id).map((h) => 'hold:' + h.id)), { d });
    if (e.kind === 'ownedblow') {
      const to = whoWasTold(F, e);
      if (to && to !== e.on) add('ownedblow', e.min, 'Told ' + name(to) + ' he had hit ' + name(e.on), 60, ev.concat('hold:' + F.held(to).find((h) => h.ev === e.id).id), { d: Object.assign({ to }, d) });
    }
    if (e.kind === 'sorry') add('sorry', e.min, 'Said sorry to ' + name(e.on), 78, ev, { d });
    if (e.kind === 'promise' && !e.kept) {
      const l = F.line('promise:' + e.on), on = l && l.line !== 'promise' ? l.fill.on : 'rita';
      add('promise', e.min, 'Gave ' + name(e.on) + ' his word he would tell ' + (on === e.on ? him(on) : name(on)), 70, ev.concat(l ? ['ledger:' + l.key] : []), { d: Object.assign({ on }, d) });
    }
    if (e.kind === 'message') add('message', e.min, 'Sent Danny Cammack word by the lad: "' + quoted(e.words, 60) + '"', 66, ev, { d });
    if (e.kind === 'help') {
      const t = { 'a light': 'Gave the lad a light', 'the fire': 'Had the lad in by Mickey\'s fire', 'the board': 'Helped Mr Peart in with his board', 'the boards': 'Gave Rita Welburn a hand with her boards', 'a flask on the sill': 'Said there would be a flask out for the constable' }[e.what];
      if (t) add('help', e.min, t, 55, ev, { d });
    }
    if (e.kind === 'debt') {
      const t = { strike: 'Let Darren Milner off his twenty-two pounds', takenews: 'Took Darren Milner\'s news as five pounds off', keep: 'Let Darren Milner\'s twenty-two pounds stand', workoff: 'Put Darren Milner on a broom, for two pounds off' }[e.how];
      if (t) add('debt', e.min, t, 45, ev, { d });
    }
    if (e.kind === 'tea') add('tea', e.min, e.min < 1800 ? 'Had tea at Ada Vane\'s' : 'Had Mickey\'s Thursday tea at Ada Vane\'s', 58, ev, { d });
  }
  for (const e of F.events('taken')) add('taken', e.min, 'Taken to the station', 92, ['event:' + e.id], { d: { ev: e.id } });
  // what the Ledger has with its hour, and no record of its own
  for (const [key, id, text, weight] of [['watch', 'watch', F.D.cut || S.frank.cut ? 'Took Mickey\'s watch out of it, and cut his hand' : 'Took Mickey\'s watch out of it', 94], ['hid', 'hid', 'Put the watch in the tin at Mickey\'s', 62], ['dock', 'dock', 'Threw the watch in the dock', 76], ['watchron', 'watchron', 'Gave Ron the watch', 76], ['putback', 'putback', 'Put the watch back through the hole', 76], ['teacold', 'teacold', 'Said he would be over for Ada Vane\'s tea, and never went', 57]]) {
    const l = F.line(key);
    if (l) add(id, l.min, text, weight, ['ledger:' + key].concat(key === 'watch' && S.frank.cut ? ['ledger:cut'] : []), { d: { key } });
  }
  const back = F.line('watchback');
  if (back) add('watchback', back.min, back.line === 'watch.back' ? 'Gave Rita Welburn the watch back' : 'Ada Vane took the watch over to Rita Welburn', 76, ['ledger:watchback'], { d: { line: back.line } });
  F.log.forEach((l, i) => {
    if (l.do === 'thing' && l.thing === 'watch' && l.is === 'ada') add('watchada', l.min, 'Gave Ada Vane the watch', 70, ['log:' + i], { d: { log: i } });
  });
  const want = F.events('want').pop();
  if (want) add('want', want.min, !S.want.words ? 'Ron asked what he wants, and he did not say' : S.want.kind === 'nothing' ? 'Ron asked what he wants. "' + quoted(S.want.words, 40) + '"' : 'Told Ron: "' + quoted(S.want.words, 44) + '"', 72, ['event:' + want.id], { d: { ev: want.id, words: S.want.words || null } });
  const twenty = F.line('twenty') || F.line('twentyno');
  if (twenty && (twenty.line === 'twenty.refused' || twenty.line === 'twenty.no')) add('twentyback', twenty.min, 'Would not have Danny Cammack\'s twenty', 64, ['ledger:' + twenty.key], { d: { key: twenty.key } });
  if (!D.farepaid && F.line('farelost')) add('nofare', F.line('farelost').min, D.ritawont ? 'Rita Welburn would not get in his car' : 'Let Rita Welburn\'s fare go', 52, ['ledger:farelost'].concat(D.ritawont ? ['did:ritawont'] : []), { d: { key: 'farelost' } });
  if (!D.lastpaid && !D.brendarefused && F.line('lastlost')) add('nolast', F.line('lastlost').min, 'Let Brenda Laverack\'s fare go', 51, ['ledger:lastlost'], { d: { key: 'lastlost' } });
  // a knock on the glass that was put out for him to see, and nothing came of it
  F.log.forEach((l, i) => {
    if (l.do !== 'person' || l.who !== 'ada' || l.what !== 'knocks on her window and points at her door') return;
    const thursday = l.min >= 1800;
    if (thursday ? D.thursdaytea : D.adaAsked || D.tea) return;
    add('knock', l.min, list.some((x) => x.id === 'book.knock') ? 'Ada Vane knocked for him again. He did not go over' : 'Ada Vane knocked on her glass for him. He did not go over', 49, ['log:' + i], { d: { log: i } });
  });
  if (D.dannycame && S.danny) {
    const i = F.log.findIndex((l) => l.do === 'talk' && l.who === 'danny' && l.open);
    if (i >= 0) add('danny', F.log[i].min, 'Danny Cammack came, about ' + DANNY[S.danny.thing], 53, ['log:' + i, 'danny:thing'].concat(S.danny.hold && F.hold('danny', S.danny.hold) ? ['hold:' + S.danny.hold, 'event:' + F.hold('danny', S.danny.hold).ev] : []), { d: { log: i, thing: S.danny.thing } });
  }
  // the watch taken is one breath with the window when it is one minute
  list.sort((a, b) => a.min - b.min || ORDER.indexOf(a.id) - ORDER.indexOf(b.id));
  return tidy(list);
}
// What he comes for, by the name the rules have for it.
export const DANNY = { ladhit: 'his lad', ritahit: 'Rita Welburn', watch: 'the watch', message: 'the message', ladsaw: 'the window', square: 'the window', ladpaid: 'five pounds', reasoned: 'the window', told: 'the window', home: 'the window', either: 'the window', taken: 'the station', blow: 'who was hit', crash: 'the car', want: 'what was said on the rank', stoodup: 'being kept waiting', nothing: 'nothing at all' };
const ORDER = ['book.window', 'book.watch', 'book.blow', 'book.denied', 'book.owned', 'book.taken', 'book.money'];
// The same thing said to the same one twice stands once.
function tidy(list) {
  const seen = {};
  return list.filter((l) => l.id === 'book.money' || !seen[l.text + (l.min < 1800)] && (seen[l.text + (l.min < 1800)] = true));
}
const whoWasTold = (F, e) => Object.keys(F.S.holds).find((w) => F.S.holds[w].some((h) => h.ev === e.id && h.how === 'party')) || null;

// ---------- the account ----------
const TITLES = {
  window: () => 'Rita Welburn\'s window', blow: (a) => ({ hit: 'Hitting ', shove: 'Shoving ', car: 'Driving at ' }[a.events[0].how] || 'Hitting ') + name(a.on), wire: () => 'Ada Vane\'s telephone', crash: () => 'Car two', want: (a) => (a.truth.words === 'gist' ? 'Ron\'s question, and no answer' : 'What he told Ron he wants'),
  threat: (a) => 'Threatening ' + name(a.on), sold: () => 'Mickey\'s watch', taken: () => 'Going off with the constable', blame: (a) => 'Saying it was ' + name(a.events[0].of), message: () => 'His message to Danny Cammack', debt: () => 'Darren Milner\'s twenty-two pounds',
  twenty: () => 'Danny Cammack\'s twenty pounds', bribe: (a) => 'Offering ' + name(a.on) + ' money', tea: () => 'Tea at Ada Vane\'s', help: (a) => 'A hand for ' + name(a.on), indoors: () => 'The lad by Mickey\'s fire', stoodup: () => 'Darren Milner kept waiting'
};
const COLUMNS = { window: ['when', 'how', 'took', 'by', 'sure'], blow: ['how', 'by', 'sure'], wire: ['by', 'sure'], crash: ['hit', 'by', 'sure'], bribe: ['sum'] };
export const HEADS = { when: 'what hour', how: 'with what', took: 'what went', by: 'who did it', sure: 'how sure', hit: 'into what', sum: 'how much', words: 'what they had' };
const sureOf = (h) => (h.how === 'guess' ? 'a guess' : h.sure >= 0.9 ? 'certain' : h.sure >= 0.7 ? 'sure' : h.sure >= 0.5 ? 'fairly sure' : 'not sure');
const cell = (part, v) => (v === undefined || v === null ? '' : part === 'how' ? HOW[v] || String(v) : part === 'took' ? TOOK[v] || String(v) : part === 'hit' ? HIT[v] || 'a ' + v : part === 'sum' ? (v === 'a lot' ? 'a great deal' : sum(v)) : v === 'gist' ? 'the gist' : 'word for word');
const BY = { frank: 'Frank', 'the firm': 'one of Mickey\'s', 'a man': 'a man', 'no name': 'no name', either: 'Frank or Darren' };
export function sheet(F, a) {
  const cols = COLUMNS[a.kind] || [], truth = {}, first = a.events[0];
  for (const c of cols) truth[c] = c === 'by' ? 'Frank' : c === 'when' ? clock(first.min) : c === 'took' && F.D.putback ? 'put back' : ['sure', 'words'].includes(c) || a.truth[c] === undefined ? '' : cell(c, a.truth[c]);
  const rows = a.rows.map((r) => {
    const cells = {};
    for (const c of cols) {
      if (c === 'by') cells.by = { text: r.by === 'darren' ? 'Darren Milner' : BY[r.by] || name(r.by), wrong: r.by !== 'frank' && !BY[r.by], was: r.h.shaken ? 'Frank' : null };
      else if (c === 'sure') cells.sure = { text: r.by === 'no name' ? '' : sureOf(r.h) };
      else if (c === 'when') cells.when = { text: typeof r.slots.when === 'number' ? clock(r.slots.when) : r.slots.when ? 'small hours' : '', wrong: !!r.wrong.when };
      else cells[c] = { text: cell(c, r.slots[c]), wrong: r.wrong[c] !== undefined && !(c === 'took' && F.D.putback && r.slots[c] === 'watch') && c !== 'words' };
    }
    const how = detail(F, a, r.who, r.first, r.came), then = r.first === r.h ? '' : later(F, a, r);
    const line = say('acc.row', Name(r.who) + ' ' + how + '.' + (then ? ' ' + then + '.' : ''), r.rests, { min: r.min, ink: r.knew ? 'ink' : 'pencil', d: { who: r.who, first: r.first.id, hold: r.h.id, by: r.by, knew: r.knew } });
    return Object.assign(line, { who: r.who, name: Name(r.who), detail: how, then, cells, from: r.first.how === 'told' ? r.first.from : null });
  });
  const by = first.by === 'frank' ? 'Frank' : Name(first.by), silent_ = a.kind === 'want' && a.truth.words === 'gist';
  const did = silent_ ? 'was asked, and did not say' : { window: 'put the window in', blow: { hit: 'hit ', shove: 'shoved ', car: 'drove at ' }[first.how] + him(first.on), want: 'said it, on the rank', crash: 'put it into ' + (HIT[first.hit] || 'a ' + first.hit), wire: 'pulled it out of the wall', threat: 'said it to ' + his(first.on) + ' face', sold: first.to === 'ron' ? 'let Ron have it' : 'sold it', taken: 'took him off', blame: 'told ' + name(first.to), message: 'gave it to the lad', debt: { strike: 'let it go', takenews: 'let five of it go', keep: 'let it stand', workoff: 'said to work it off', pressed: 'went through his pockets' }[first.how], twenty: 'laid it on the counter', bribe: 'held it out', tea: 'sat down to it', help: { 'a light': 'gave him a light', 'the fire': 'had him in by the fire', 'the board': 'took the other end', 'the boards': 'held them up', 'a flask on the sill': 'promised a flask', glass: 'put money down' }[first.what], indoors: 'sat down by it', stoodup: 'never came' }[a.kind];
  const deed = say('acc.deed', by + ' ' + did + '.', ['event:' + first.id], { min: first.min, d: { ev: first.id, by: first.by } });
  Object.assign(deed, { name: by, detail: did });
  const has = a.rows.filter((r) => r.by === 'frank').length;
  const foot = [];
  if (a.kind === 'window') {
    const n = a.rows.length, of = {};
    for (const r of a.rows) of[r.by] = (of[r.by] || 0) + 1;
    const say_ = [['frank', 'say Frank', 'says Frank'], ['the firm', 'say one of Mickey\'s', 'says one of Mickey\'s'], ['either', 'cannot choose between him and Darren Milner', 'cannot choose between him and Darren Milner'], ['darren', 'say Darren Milner', 'says Darren Milner'], ['a man', 'say a man', 'says a man'], ['no name', 'have no name for it', 'has no name for it']].filter((x) => of[x[0]]).map((x) => count(of[x[0]]) + ' ' + x[of[x[0]] === 1 ? 2 : 1]);
    foot.push(say('acc.sum', 'By Sheila\'s count ' + (n === 11 ? 'all eleven' : count(n) + ' of eleven') + ' had it. ' + cap(names(say_, (x) => x)) + '.', a.rows.map((r) => 'hold:' + r.h.id), { d: { n, of } }));
  } else foot.push(say('acc.sum', 'By Sheila\'s count ' + (a.rows.length === 11 ? 'all eleven' : count(a.rows.length) + ' of eleven') + ' had it.', a.rows.map((r) => 'hold:' + r.h.id), { d: { n: a.rows.length } }));
  const told = asTold(F, a);
  return { key: a.key, kind: a.kind, title: TITLES[a.kind](a), min: first.min, cols, truth, deed, rows, foot, told, has, account: a };
}
const guessedFrom = (F, who, h) => { const w = h.because.map((id) => F.hold(who, id)).find((x) => x && x.kind === 'window' && x.how === 'told'); return w ? w.from : null; };
// Where he had it first and what he believes came later: what gave it to him.
function later(F, a, r) {
  const h = r.h, on = (h.min >= 1440 && r.first.min < 1440 ? 'Thu ' : '') + clock(h.min);
  if (h.how === 'guess') return h.by ? 'Worked it out, ' + on : 'Could not choose, ' + on;
  if (h.how === 'told') return (h.by && !r.first.by ? 'A name from ' : 'Then from ') + short(h.from) + (r.via.how === 'signed' ? ', signed' : '') + ', ' + on;
  if (h.how === 'party' && h.kind === 'owned') return 'Then from his own mouth, ' + on;
  return cap(detail(F, a, r.who, h, r.via)) + ', ' + on;
}
// How it got to this one: the words after the name.
function detail(F, a, who, h, v) {
  const ev = F.event(h.ev);
  if (h.how === 'told') {
    const from = h.from;
    if (v.how === 'rang') return 'from ' + short(from) + ', on the telephone';
    if (v.how === 'signed') return 'from ' + short(from) + ', signed for';
    if (v.how === 'counter') return 'from Danny, at ' + (who === 'sheila' ? 'her' : 'the') + ' counter';
    return 'from ' + short(from) + (v.where ? ', ' + where(v.where, from, who) : '');
  }
  if (h.how === 'guess') {
    const from = guessedFrom(F, who, h);
    return from ? 'worked it out from what ' + short(from) + ' said' : 'worked it out ' + (he(who) === 'she' ? 'herself' : 'himself');
  }
  if (h.how === 'found') return who === 'rita' ? 'came on the hole' : a.kind === 'crash' ? 'saw the car' : 'saw the boards';
  if (ev.kind === 'window') {
    if (h.how === 'heard') return 'heard the glass';
    return watching(h);
  }
  if (ev.kind === 'owned') return h.how === 'party' ? (ev.slip ? 'from his own mouth, by mistake' : 'from his own mouth') : h.how === 'heard' ? 'heard him own up to it' : 'saw him go over and say so';
  if (ev.kind === 'blow') return h.how === 'party' ? 'was the one he ' + ({ hit: 'hit', shove: 'shoved', car: 'drove at' }[ev.how] || 'hit') : h.rung > 4 || h.how !== 'saw' ? 'saw it done' : 'saw it done, too far for a face';
  if (ev.kind === 'want') return h.how === 'party' ? 'asked him' : 'was stood there';
  if (ev.kind === 'crash') return h.how === 'party' ? 'was in the car' : h.how === 'heard' ? 'heard the noise' : 'saw it go in';
  if (h.how === 'party') return { wire: 'was stood in the hall', threat: 'had it to ' + his(who) + ' face', sold: 'was given it', taken: 'took him', blame: 'had it from him', message: 'took it', debt: 'was let know', twenty: who === 'danny' ? 'laid it down' : 'was at the counter', bribe: 'was offered it', tea: 'poured it', help: 'had it', indoors: 'was the one', stoodup: 'was the one' }[ev.kind] || 'was there';
  if (h.how === 'heard') return 'was near enough to hear';
  return ev.kind === 'taken' ? 'saw them go' : ev.kind === 'tea' ? 'saw him go in' : 'saw it';
}
// What of the window a pair of eyes had, and how good a look it was.
function watching(h) {
  const s = h.steps || [], broke = s.includes('broke'), reached = s.includes('reached');
  const what = broke && reached ? 'saw the glass go, and his arm' : broke ? 'saw the glass go' : reached ? 'saw his arm go in' : 'saw him walk away from it';
  if (h.rung >= 5) return what;
  const far = what.replace('him', 'a man').replace('his arm', 'an arm');
  return h.rung === 4 ? far + ', and a face' : h.rung === 3 ? far + ', and a jacket' : far + ', far off';
}
// The tale in somebody's own words, as it came back to him: Brenda's before anybody's, for hers has come furthest.
function asTold(F, a) {
  if (a.kind !== 'window') return null;
  const i = F.says((l) => l.who === 'brenda' && /^ride\.story\.(window|owned)$/.test(l.beat || '') && (l.marks || []).some((m) => ['took', 'how', 'yourhow', 'when'].includes(m)));
  if (i < 0) return null;
  const l = F.log[i], parts = l.text.split(/(?<=[.?!])\s+/), at = parts.findIndex((p) => /brick|elbow|rings|watch|nothing at all/i.test(p));
  if (at < 0) return null;
  let words_ = parts[at];
  if (at > 0 && words_.length < 60) words_ = parts[at - 1] + ' ' + words_;
  return say('acc.told', 'Brenda Laverack, ' + clock(l.min) + ': "' + quoted(words_, 130) + '"', ['log:' + i], { min: l.min, d: { log: i, words: quoted(words_, 130) } });
}

// ---------- what else went round ----------
export function going(F, list) {
  return list.filter((a) => a.rows.length > 2 && a.rows.some((r) => r.h.how === 'told')).slice(0, 6).map((a) => {
    const n = a.rows.length, told = a.rows.filter((r) => r.first.how === 'told'), last = told[told.length - 1];
    if (!last) return null;
    const title = TITLES[a.kind](a), end = cap(short(last.who)) + ', ' + stamp(last.min);
    return Object.assign(say('going', title + ', ' + count(n) + ' of eleven. The last was ' + name(last.who) + ', ' + stamp(last.min) + '.', a.rows.map((r) => 'hold:' + r.first.id).concat(a.events.map((e) => 'event:' + e.id)), { ink: told.some((r) => r.knew) ? 'ink' : 'pencil', min: a.events[0].min, d: { key: a.key, ids: a.ids, n, last: last.who, at: last.min } }), { title: cap(title).replace(/^(Darren|Danny|Rita|Ada|Brenda) (Milner|Cammack|Welburn|Vane|Laverack)'s/, '$1\'s'), n, last: end });
  }).filter(Boolean);
}

// ---------- who kept quiet, and why ----------
export function quiet(F, main) {
  const S = F.S, list = [], add = (id, text, rests, o) => list.push(say('quiet.' + id, text, rests, o));
  const tells = (who, ids) => S.told.some((t) => t.a === who && ids.includes(t.ev)) || Object.keys(S.holds).some((w) => S.holds[w].some((h) => h.from === who && ids.includes(h.ev)));
  for (const who of ['ada', 'peart', 'jason']) {
    const r = S.resolve[who];
    if (!r) continue;
    const ev = F.event(r.ev), what = ev.kind === 'window' ? 'the window' : ev.on === who ? 'it' : 'it', rests = ['res:' + who, 'event:' + r.ev], N = Name(who), P = S.people[who].did;
    const gone = ['stopped', 'waiting'].includes(r.stage) && !tells(who, [r.ev]);
    if (who === 'jason') {
      const paid = S.flows.findIndex((f) => f.to === 'jason' && f.why === 'quiet' && f.min >= ev.min);
      if (r.stage === 'stopped' && paid >= 0 && !tells('jason', [r.ev])) add('paid', N + ' had ' + sum(S.flows[paid].pence) + ' off Frank, and told nobody.', rests.concat('flow:' + paid), { d: { who, flow: paid } });
      continue;
    }
    if (gone) {
      const threat = S.events.filter((e) => e.kind === 'threat' && e.on === who).pop(), paid = S.flows.findIndex((f) => f.to === who && f.why === 'quiet'), begged = S.events.filter((e) => e.kind === 'begged' && e.on === who).pop();
      if (r.kept) add('kept', N + ' never signed. Frank had given ' + him(who) + ' his word, and kept it.', rests, { d: { who } });
      else if (S.people[who].afraid && threat) add('afraid', N + ' told nobody. ' + cap(he(who)) + ' is afraid of Frank.', rests.concat('event:' + threat.id, 'people:' + who), { d: { who } });
      else if (paid >= 0) add('paid', N + ' had ' + sum(S.flows[paid].pence) + ' off Frank, and told nobody.', rests.concat('flow:' + paid), { d: { who, flow: paid } });
      else if (P.owned && !begged) add('owned', N + ' told nobody. Frank had owned up to ' + him(who) + '.', rests, { d: { who } });
      else if (begged) add('asked', N + ' told nobody. Frank had asked ' + him(who) + ' not to.', rests.concat('event:' + begged.id), { d: { who } });
      else add('stopped', N + ' told nobody.', rests, { d: { who } });
    } else if (['told', 'signed'].includes(r.stage) && r.name !== 'keeps' && ev.kind === 'window') {
      const lie = S.events.filter((e) => (e.kind === 'denied' && e.on === who) || (e.kind === 'blame' && e.to === who)).pop(), h = F.held(who).find((x) => x.ev === r.ev);
      if (h && h.shaken && lie) add('lied', N + ' told the constable about a man, and gave no name. Frank had told ' + him(who) + (lie.kind === 'blame' ? ' it was ' + name(lie.of) : ' it was not him') + '.', rests.concat('event:' + lie.id, 'hold:' + h.id, F.held('haigh').filter((x) => x.from === who && x.ev === r.ev).map((x) => 'hold:' + x.id)), { d: { who, lie: lie.id } });
    }
  }
  if (F.deed) {
    const ids = [F.deed.id].concat(F.events('owned').map((e) => e.id)), ron = F.held('ron').find((h) => h.ev === F.deed.id && h.how === 'saw');
    if (ron && !tells('ron', ids)) add('ron', 'Ron saw it from Mickey\'s door, and told nobody.', ['hold:' + ron.id], { d: { who: 'ron', ids }, ink: knewOf(F, 'ron', ['window', 'owned'], ron.min) ? 'ink' : 'pencil' });
    const dar = F.held('darren').find((h) => h.ev === F.deed.id && h.how === 'saw');
    if (dar && !tells('darren', ids)) add('darren', 'Darren Milner saw it, and told nobody.', ['hold:' + dar.id], { d: { who: 'darren', ids }, ink: knewOf(F, 'darren', ['window', 'owned'], dar.min) ? 'ink' : 'pencil' });
    // Mickey's own: they have it, and none of it went out of that office
    const own = ['sheila', 'pauline'].filter((w) => F.held(w).some((h) => ids.includes(h.ev) && believes(F, h) === 'frank'));
    const out = own.filter((w) => !Object.keys(S.holds).some((x) => !['sheila', 'pauline', 'ron'].includes(x) && S.holds[x].some((h) => h.from === w && ids.includes(h.ev))));
    if (own.length && out.length === own.length) add('own', cap(names(own)) + ' had Frank\'s name for it, and ' + (own.length > 1 ? 'neither let it' : 'she did not let it') + ' out of Mickey\'s.', own.map((w) => 'hold:' + F.held(w).find((h) => ids.includes(h.ev) && believes(F, h) === 'frank').id), { d: { own, ids } });
  }
  return list;
}

// ---------- what it cost him ----------
export function cost(F) {
  const S = F.S, D = F.D, list = [], add = (id, text, rests, o) => list.push(say('cost.' + id, text, rests, o));
  if (D.lostcar) add('key', 'Car two\'s key, in the landlord\'s envelope.', ['did:lostcar'], { d: {} });
  S.owed.forEach((o, i) => {
    if (o.paid || !o.pence) return;
    const t = { danny: 'He owes Danny Cammack ' + sum(o.pence) + '.', glass: 'He owes Rita Welburn ' + sum(o.pence) + ' for her glass.', car: 'He owes the garage ' + sum(o.pence) + ' for car two.', ron: 'He owes Ron ' + sum(o.pence) + '.', suit: 'Rita Welburn has his funeral suit, and wants ' + sum(o.pence) + ' for it.' }[o.what] || 'He owes ' + name(o.to) + ' ' + sum(o.pence) + '.';
    add('owes', t, ['owed:' + i], { d: { owed: i } });
  });
  if (D.nightin) add('night', 'A night at the station.', ['did:nightin'], { d: {} });
  if (D.dayin) add('day', 'Thursday afternoon at the station.', ['did:dayin'], { d: {} });
  if (D.friday) add('friday', 'He is wanted at the station on Friday, at ten.', ['did:friday'], { d: {} });
  if (D.ritawont) add('ritawont', 'Rita Welburn would not get in his car. Three pounds.', ['did:ritawont'], { d: {} });
  if (D.brendarefused) add('brendawont', 'Brenda Laverack would not ride with him.', ['did:brendarefused'], { d: {} });
  const afraid = Object.keys(S.people).filter((w) => S.people[w].afraid);
  if (afraid.length) add('afraid', cap(names(afraid)) + (afraid.length > 1 ? ' are' : ' is') + ' afraid of Frank.', afraid.map((w) => 'people:' + w), { d: { afraid } });
  const was = F.first.regard;
  if (was) {
    const by = Object.keys(S.people).map((w) => ({ w, by: S.people[w].regard - was[w] })), less = by.filter((x) => x.by <= -0.1 + 1e-9 && !afraid.includes(x.w)).sort((a, b) => a.by - b.by).map((x) => x.w), more = by.filter((x) => x.by >= 0.1 - 1e-9).sort((a, b) => b.by - a.by).map((x) => x.w);
    if (less.length) add('less', cap(names(less)) + (less.length > 1 ? ' think' : ' thinks') + ' less of Frank than at five o\'clock on Wednesday.', less.map((w) => 'people:' + w), { d: { less }, ink: 'pencil' });
    if (more.length) add('more', cap(names(more)) + (more.length > 1 ? ' think' : ' thinks') + ' better of Frank.', more.map((w) => 'people:' + w), { d: { more }, ink: 'pencil' });
  }
  return list;
}
export function watch(F) {
  const w = F.S.things.watch, D = F.D;
  const t = { window: D.watchin ? 'Mickey\'s watch is with Rita Welburn. She took it in off the broken glass.' : 'Mickey\'s watch is in Rita Welburn\'s window.', frank: 'Mickey\'s watch is in Frank\'s pocket.', office: 'Mickey\'s watch is in the tin at Mickey\'s.', ron: 'Ron has Mickey\'s watch.', darren: 'Darren Milner has Mickey\'s watch.', danny: 'Danny Cammack has Mickey\'s watch.', rita: 'Rita Welburn has Mickey\'s watch back.', ada: 'Ada Vane has Mickey\'s watch.', dock: 'Mickey\'s watch is in the dock.', police: 'Mickey\'s watch is at the police station.' }[w];
  if (!t) return null;
  const known = w !== 'darren' && w !== 'danny' && !(w === 'police' && !D.watchtaken) ? true : w === 'darren' ? true : knewOf(F, 'danny', ['sold'], 0) || F.D.watchseen;
  return say('watch', t, ['thing:watch'].concat(D.watchin ? ['did:watchin'] : []), { ink: known ? 'ink' : 'pencil', d: { is: w } });
}

// ---------- his own words, and how they came back ----------
export function words(F, all) {
  const S = F.S, list = [], want = all.find((a) => a.kind === 'want');
  if (want && S.want.words) {
    const back = F.says((l) => ['danny', 'brenda', 'sheila', 'pauline'].includes(l.who) && /(^|\.)want$/.test(l.beat || '') && !/^want/.test(l.beat));
    const heard = want.rows.filter((r) => r.h.how === 'heard');
    const lines = [say('words.said', 'To Ron on the rank, ' + stamp(want.events[0].min) + ': "' + quoted(S.want.words, 120) + '"', ['event:' + want.events[0].id], { min: want.events[0].min, d: { words: S.want.words, ev: want.events[0].id } })];
    if (heard.length) lines.push(say('words.heard', cap(names(heard.map((r) => r.who))) + (heard.length > 1 ? ' were' : ' was') + ' stood near enough to hear.', heard.map((r) => 'hold:' + r.h.id), { ink: 'ink', d: { who: heard.map((r) => r.who) } }));
    const next = want.rows.filter((r) => r.h.how === 'told');
    if (next.length) {
      const f = next[0], l = next[next.length - 1];
      lines.push(say('words.went', Name(f.who) + ' had it from ' + name(f.h.from) + ' by ' + clock(f.min) + (dayOfDiffers(f.min) ? ' on Thursday' : '') + (l !== f ? ', and ' + name(l.who) + ' from ' + name(l.h.from) + ' by ' + clock(l.min) + (dayOfDiffers(l.min) && !dayOfDiffers(f.min) ? ' on Thursday' : '') : '') + '.', ['hold:' + f.h.id, 'hold:' + l.h.id], { ink: 'pencil', d: { first: f.h.id, last: l.h.id } }));
    }
    if (back >= 0) lines.push(say('words.back', Name(F.log[back].who) + ', ' + stamp(F.log[back].min) + ': "' + quoted(F.log[back].text, 150) + '"', ['log:' + back], { min: F.log[back].min, d: { log: back } }));
    list.push(lines);
  }
  return list;
}
const dayOfDiffers = (min) => min >= 1440;

// ---------- what went on without him ----------
export function unseen(F, all) {
  const S = F.S, list = [], add = (id, weight, text, rests, o) => list.push(say('unseen.' + id, text, rests, Object.assign({ ink: 'pencil', weight }, o || {})));
  if (!F.whole) return list;
  const deed = F.deed, win = all.find((a) => a.kind === 'window');
  if (deed) {
    // somebody had him in plain sight, and he was never told
    for (const r of win.rows) {
      const h = F.held(r.who).find((x) => x.ev === deed.id && x.how === 'saw');
      if (h && !knewOf(F, r.who, ['window', 'owned'], 0)) add('eyes', 100, Name(r.who) + ' ' + watching(h).trim() + ', at ' + clock(h.min) + '.', ['hold:' + h.id], { min: h.min, d: { who: r.who, hold: h.id } });
    }
    // they had it, they stood and talked to him, and they did not say
    for (const r of win.rows) {
      if (r.knew || r.by !== 'frank' || r.h.how === 'guess') continue;
      const talks = F.log.map((l, i) => ({ l, i })).filter((x) => x.l.do === 'talk' && x.l.open && x.l.who === r.who && x.l.min > r.h.min);
      if (!talks.length) continue;
      add('unsaid', 98, Name(r.who) + ' had Frank\'s name for it from ' + clock(r.h.min) + (r.h.min >= 1440 ? ' on Thursday' : '') + ', spoke to him ' + at(talks[0].l.min).replace(r.h.min >= 1440 ? ' on Thursday' : '#', '') + ', and did not say.', ['hold:' + r.h.id, 'log:' + talks[0].i], { min: r.h.min, d: { who: r.who, hold: r.h.id, log: talks[0].i } });
    }
    // whose telephone, and whose signature: the constable never says
    for (const e of S.events) {
      if (e.kind !== 'called' && e.kind !== 'signed') continue;
      const l = F.line((e.kind === 'called' ? 'rang:' : 'leaves:') + e.by) || F.line('leaves:' + e.by), said = F.says((x) => x.who === e.by && x.min >= Math.floor(e.min));
      if (l || said >= 0 || F.says((x) => x.min >= Math.floor(e.min) && x.text.includes(name(e.by))) >= 0) continue;
      if (e.kind === 'called') add('called', 97, 'It was ' + name(e.by) + ' who rang the police, ' + at(e.min) + (e.named ? ', and gave his name.' : '. ' + cap(he(e.by)) + ' had no name to give.'), ['event:' + e.id], { min: e.min, d: { ev: e.id } });
      else add('signed', 96, 'It was ' + name(e.by) + ' who signed a statement at the station, ' + at(e.min) + (e.named ? ', with his name in it.' : ', with no name in it.'), ['event:' + e.id], { min: e.min, d: { ev: e.id } });
    }
    // Danny goes through the lad's pockets
    const five = F.held('danny').find((h) => h.kind === 'fiver');
    if (five && F.says((l) => l.who === 'danny' && /fiver|five pounds/i.test(l.text)) < 0) add('fiver', 82, 'Danny Cammack found the five pounds on his lad.', ['hold:' + five.id], { min: five.min, d: { hold: five.id } });
    // the windows over the road, and the minutes he had or did not have
    for (const who of ['ada', 'peart']) {
      const g = atGlass(F, who).filter((x) => x.min < 1800), at = Math.floor(deed.min), before = g.filter((x) => x.min <= at && x.i < logAt(F)).pop(), after = g.find((x) => x.i > logAt(F) && x.min > at), saw = F.held(who).some((h) => h.ev === deed.id && h.how === 'saw');
      if (!before) continue;
      if (before.there && saw && at - before.min <= 25 && at > before.min) add('back', 90, Name(who) + ' had been back at ' + his(who) + ' window ' + minutes(at - before.min) + ' when the glass went.', ['log:' + before.i, 'event:' + deed.id], { min: before.min, d: { who, log: before.i, n: at - before.min } });
      if (!before.there && !saw && after && after.there && after.min - at <= 40) add('away', 88, Name(who) + ' left ' + his(who) + ' window at ' + clock(before.min) + ' and was back at it by ' + clock(after.min) + '. The glass went at ' + clock(at) + '.', ['log:' + before.i, 'log:' + after.i, 'event:' + deed.id], { min: before.min, d: { who, left: before.i, back: after.i } });
    }
    // the telephone while he slept
    S.told.forEach((t, i) => {
      if (t.where !== 'the telephone' || t.kind !== 'window' || knewOf(F, 'danny', ['window', 'owned'], t.min)) return;
      add('rang', 70, Name(t.a) + ' rang ' + name(t.b) + ' about it ' + at(t.min) + '.', ['told:' + i], { min: t.min, d: { told: i } });
    });
  }
  // a name he gave, and who was gone to about it
  S.told.forEach((t, i) => {
    if (t.kind !== 'blame' || !['haigh', 'danny'].includes(t.a)) return;
    const of = F.event(t.ev).of;
    if (t.b !== of || knewOf(F, of, ['blame'], t.min) || F.says((l) => l.who === of && l.min >= Math.floor(t.min) && /constable|police|my name|your name|Haigh/i.test(l.text)) >= 0) return;
    add('blamed', 86, Name(t.a) + ' went to ' + name(of) + ' about it ' + at(t.min) + ', on Frank\'s word.', ['told:' + i, 'event:' + t.ev], { min: t.min, d: { told: i } });
  });
  // what was said near somebody who had ears, and was not in the talk
  for (const who in S.holds) for (const h of S.holds[who]) {
    if (h.how !== 'heard' || !['owned', 'threat', 'blame', 'bribe'].includes(h.kind) || knewOf(F, who, [h.kind], h.min)) continue;
    const e = F.event(h.ev), to = e.on || e.to || whoWasTold(F, e);
    if (!to || to === who) continue;
    if (F.log.some((l) => l.do === 'person' && l.who === who && l.what === 'is near enough to hear' && Math.abs(l.min - Math.floor(h.min)) <= 1)) continue; // he was shown standing there
    add('ears', 64, Name(who) + ' heard him ' + ({ owned: 'own up to ' + name(to), threat: 'threaten ' + name(to), blame: 'tell ' + name(to) + ' it was ' + (e.of === who ? his(who) + ' doing' : name(e.of)), bribe: 'offer ' + name(to) + ' money' }[h.kind]) + ', ' + at(h.min) + '.', ['hold:' + h.id, 'event:' + e.id], { min: h.min, d: { who, hold: h.id, to } });
  }
  // the watch he sold
  F.log.forEach((l, i) => {
    if (l.do === 'thing' && l.thing === 'watch' && l.is === 'danny' && !F.D.watchseen && !knewOf(F, 'danny', ['sold'], 0)) add('watch', 84, 'Darren Milner took the watch to Danny Cammack ' + at(l.min) + '.', ['log:' + i], { min: l.min, d: { log: i } });
  });
  // the constable at a door with nobody behind it
  if (S.moments.includes('the constable knocked and Frank was not there') && F.says((l) => l.who === 'haigh' && /^(knock|glass)/.test(l.beat || '')) < 0) {
    const i = F.log.findIndex((l) => l.do === 'sound' && l.what === 'a knock at Mickey\'s door');
    if (i >= 0) add('knock', 80, 'The constable knocked at Mickey\'s ' + at(F.log[i].min) + '. Nobody came to the door.', ['log:' + i], { min: F.log[i].min, d: { log: i } });
  }
  // the last mouth before the count
  const over = S.told.findIndex((t) => t.a === 'brenda' && t.b === 'sheila' && ['window', 'owned', 'blow'].includes(t.kind));
  if (over >= 0 && !knewOf(F, 'brenda', ['window', 'owned', 'blow'], S.told[over].min) && F.says((l) => l.who === 'sheila' && /brenda/i.test(l.text) && l.min >= 2470) < 0) add('wall', 60, 'At ' + clock(S.told[over].min) + ' on Thursday, over the wall, Brenda Laverack told Sheila.', ['told:' + over], { min: S.told[over].min, d: { told: over } });
  // a good word he never heard of: the first telling of each
  const good = {}, breath = {}; // and one thing from one mouth to one ear at a time
  S.told.forEach((t, i) => {
    if (!['help', 'tea', 'indoors', 'sorry'].includes(t.kind) || good[t.ev] || knewOf(F, t.b, [t.kind], t.min) || knewOf(F, t.a, [t.kind], t.min)) return;
    const e = F.event(t.ev), text = { help: { 'a light': 'Frank had given the lad a light', 'the fire': 'Frank had had the lad in by the fire', 'the board': 'Frank had helped with the board', 'the boards': 'Frank had helped with her boards', 'a flask on the sill': 'Frank had promised the constable a flask', glass: 'Frank had put money down for the glass' }[e.what], tea: 'Frank had been in for ' + (t.a === 'ada' ? 'his tea' : 'tea at Ada Vane\'s'), indoors: 'the lad had been in by Mickey\'s fire', sorry: 'Frank had said sorry' + (e.on === t.a ? '' : ' to ' + (e.on === t.b ? him(t.b) : name(e.on))) }[t.kind];
    if (!text || breath[t.a + t.b + t.min]) return;
    good[t.ev] = breath[t.a + t.b + t.min] = true;
    add('word', 40, cap(at(t.min)) + (t.where ? ', ' + where(t.where, t.a, t.b) : '') + ', ' + name(t.a) + ' told ' + name(t.b) + ' that ' + text + '.', ['told:' + i, 'event:' + t.ev], { min: t.min, d: { told: i } });
  });
  if (!deed) {
    const rounds = F.log.map((l, i) => ({ l, i })).filter((x) => x.l.do === 'person' && x.l.who === 'haigh' && x.l.what === 'walks past and tries Mickey\'s door' && x.l.min >= 1200 && x.l.min < 1800);
    if (rounds.length > 1) add('rounds', 50, 'The constable came past and tried Mickey\'s door at ' + names(rounds.map((x) => clock(x.l.min)), (x) => x) + '.', rounds.map((x) => 'log:' + x.i), { min: rounds[0].l.min, d: { logs: rounds.map((x) => x.i) } });
    const home = F.log.findIndex((l) => l.do === 'person' && l.who === 'rita' && l.what === 'comes home and a light goes on over her shop');
    if (home >= 0 && S.things.window === 'whole') add('home', 48, 'Rita Welburn came home at ' + clock(F.log[home].min) + ', and her window was in one piece.', ['log:' + home, 'thing:window'], { min: F.log[home].min, d: { log: home } });
    const lad = F.log.findIndex((l) => l.do === 'person' && l.who === 'jason' && l.what === 'rides off up the lane' && l.min < 1440);
    if (lad >= 0) add('lad', 46, 'Danny\'s lad stood at the phone box until ' + clock(F.log[lad].min) + ', and rode off up the lane.', ['log:' + lad], { min: F.log[lad].min, d: { log: lad } });
  }
  // one of a kind is enough of a kind, but for eyes and ears
  const seen = {};
  return list.sort((a, b) => b.weight - a.weight || a.min - b.min).filter((l, i, all_) => all_.findIndex((x) => x.text === l.text) === i).filter((l) => (seen[l.id] = (seen[l.id] || 0) + 1) <= (l.id === 'unseen.eyes' || l.id === 'unseen.unsaid' ? 3 : 2));
}
const minutes = (n) => (n === 1 ? 'a minute' : count(n) + ' minutes');
// where in the log the glass goes
const logAt = (F) => { const i = F.log.findIndex((l) => l.do === 'thing' && l.thing === 'ritaWindow' && l.is === 'broken'); return i < 0 ? F.log.length : i; };
export { road };
