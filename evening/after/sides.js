// Evenings side by side: what each of them did at the same doors, where they parted, what only one of them did, and what
// is still out there for somebody. Every cell and sentence says what it rests on, with 'at:' and the number of the
// evening before the records of that evening.
import { open, accounts, saw } from './facts.js';
import { answers, outcome, wentTo } from './tell.js';
import { name, Name, short, him, names, count, cap, clock, sum, pounds, quoted } from './words.js';

const cell = (key, text, long, rests) => ({ key: String(key), text: cap(text), long: cap(long || text), rests: rests || [] });
const EMPTY = cell('', '', '', []);
const WITNESS = ['ada', 'peart', 'jason', 'darren'];
const account = (F) => accounts(F).find((a) => a.kind === 'window');

// The junctions, in the order the evening comes to them. of(F): the cell. shared: what stands for several who had the
// same key and not the same words.
export const ROWS = [
  { id: 'fare', head: 'Rita\'s fare', of(F) {
    if (F.D.farepaid) return cell('drove', 'drove her', 'drove Rita Welburn to her sister\'s', ['did:farepaid']);
    if (F.D.ritawont) return cell('wont', 'she would not get in', 'she would not get in his car', ['did:ritawont']);
    return cell('let', 'let it go', 'let it go', ['not:farepaid']);
  } },
  { id: 'window', head: 'Rita\'s window', of(F) {
    const e = F.deed;
    if (!e) {
      const i = F.log.findIndex((l) => l.do === 'he' && l.at === 'ritas' && l.min >= 1090 && l.min < 1800);
      return cell('left', 'left it alone', i >= 0 ? 'stood in front of it at ' + clock(F.log[i].min) + ', and left it alone' : 'left it alone', (i >= 0 ? ['log:' + i] : []).concat('not:broke'));
    }
    const got = F.D.putback ? 'watch put back' : e.took === 'watch' ? 'took the watch' : 'left the watch', long = F.D.putback ? ', took the watch and put it back' : e.took === 'watch' ? ', and took the watch' : ', and left the watch';
    return Object.assign(cell('broke' + (F.D.putback ? 'back' : e.took || ''), 'broke it, ' + clock(e.min) + ', ' + got, 'broke it with ' + (e.how === 'coat' ? 'his elbow' : 'a brick') + ' at ' + clock(e.min) + long, ['event:' + e.id]), { shared: 'Broke it' + long });
  } },
  { id: 'eyes', head: 'Who saw him', of(F) {
    if (!F.deed) return EMPTY;
    const list = saw(F, F.deed);
    if (!list.length) return cell('none', 'nobody', 'nobody', ['event:' + F.deed.id]);
    return cell(list.map((x) => x.who).sort().join(), names(list.map((x) => x.who), short), names(list.map((x) => x.who)), list.map((x) => 'hold:' + x.h.id));
  } },
  { id: 'answer', head: 'What he did then', of(F) {
    const list = F.deed ? saw(F, F.deed).map((x) => x.who).filter((w) => WITNESS.includes(w)) : [];
    if (!list.length) return EMPTY;
    const all = list.flatMap((w) => answers(F, w, F.deed.min)), did = all.length ? list.flatMap((w) => answers(F, w, F.deed.min).slice(0, 1)) : [];
    if (!all.length) return list.some((w) => wentTo(F, w, F.deed.min)) ? cell('talk', 'only talked', 'talked to them, and left it at that', ['event:' + F.deed.id]) : cell('none', 'went home', 'went home, and near none of them', ['event:' + F.deed.id]);
    const heavy = ['blow', 'wire', 'threat', 'bribe', 'promise', 'owned', 'blame', 'denied', 'begged'];
    did.sort((a, b) => heavy.indexOf(a.kind) - heavy.indexOf(b.kind));
    return cell(did.map((x) => x.kind + x.who).join(), names(did.slice(0, 2).map((x) => x.short), (x) => x), names(did.slice(0, 3).map((x) => x.short), (x) => x), did.flatMap((x) => x.rests));
  } },
  { id: 'law', head: 'The constable', of(F) {
    const D = F.D, first = F.deed ? F.held('haigh').filter((h) => h.ev === F.deed.id).sort((a, b) => a.min - b.min)[0] : null;
    const by = !first ? '' : first.how === 'saw' ? 'saw it himself' : first.from ? 'had it from ' + short(first.from) : '', rests = first ? ['hold:' + first.id] : [];
    const [k, t, l, r] = D.cautioned ? ['caution', 'took him in', 'took him in when he owned up', 'did:cautioned'] : D.nightin ? ['night', 'took him in', 'took him in for the night', 'did:nightin'] : D.dayin ? ['day', 'took him in, Thursday', 'took him in on Thursday afternoon', 'did:dayin']
      : D.friday ? ['friday', 'wants him Friday', 'wants him at the station on Friday at ten', 'did:friday'] : D.knocked && F.deed ? ['asked', 'asked, and went', 'asked him, and went away again', 'did:knocked'] : D.beatmet ? ['beat', 'said good evening', 'said good evening', 'did:beatmet'] : ['none', 'never came to him', 'never came to him', 'not:knocked'];
    return cell(k + (first ? first.from || first.how : ''), by ? by + ', ' + t : t, by ? by + ', and ' + l : l, rests.concat(r));
  } },
  { id: 'rita', head: 'Who Rita blames', of(F) {
    if (!F.deed) return EMPTY;
    const A = account(F), r = A.rows.filter((x) => x.who === 'rita' && x.last)[0];
    if (!r) return cell('none', 'nobody', 'nobody', ['event:' + F.deed.id]);
    const own = r.h.kind === 'owned' && r.h.how === 'party', from = r.h.from, by = { frank: 'Frank', darren: 'Darren Milner', either: 'Frank or Darren', 'the firm': 'one of Mickey\'s', 'a man': 'some man', 'no name': 'nobody she knows' }[r.by];
    return cell(r.by, own ? 'Frank, he told her' : by + (from ? ', ' + short(from) + ' told her' : ''), own ? 'Frank, for he told her himself' : by + (from ? ', for ' + name(from) + ' told her' : r.h.how === 'guess' ? ', but that is a guess' : r.h.how === 'saw' ? ', for she saw him' : ''), ['hold:' + r.h.id]);
  } },
  { id: 'danny', head: 'Danny came', of(F) {
    const t = F.S.danny && F.S.danny.thing, D = F.D;
    if (D.dannymissed) return cell('missed', 'and nobody was in', 'and nobody was in', ['did:dannymissed']);
    if (!D.dannycame) return cell('none', 'no, he did not', 'no, he did not', ['not:dannycame']);
    const w = { ladhit: 'about his lad', ritahit: 'about Rita', watch: 'with the watch on', message: 'about the message', ladsaw: 'about the window', square: 'about the window', ladpaid: 'about five pounds', reasoned: 'about the window', told: 'about the window', home: 'about the window', either: 'about the window', taken: 'about the police', blow: 'about who was hit', crash: 'about the car', want: 'about what Ron was told', stoodup: 'about being kept waiting', nothing: 'about nothing' }[t] || 'and said little';
    return cell((t || 'silent') + (D.twentytaken ? 'lent' : ''), w + (D.twentytaken ? ', lent him twenty' : ''), w + (t === 'watch' ? ' his own wrist' : t === 'ladsaw' ? ', which his lad had seen' : '') + (D.notwenty ? ', and lent Frank nothing' : D.twentytaken ? ', and lent Frank twenty pounds' : D.twentyrefused ? ', held out twenty pounds, and Frank said no' : ''), ['did:dannycame'].concat(t ? ['danny:thing'] : []));
  } },
  { id: 'watch', head: 'Mickey\'s watch', of(F) {
    const w = F.S.things.watch, t = { window: F.D.watchin ? 'Rita took it in' : 'still in the window', frank: 'in Frank\'s pocket', office: 'in the tin at Mickey\'s', ron: 'Ron has it', darren: 'Darren has it', danny: 'Darren sold it to Danny', rita: 'back with Rita', ada: 'Ada has it', dock: 'in the dock', police: 'the police have it' }[w] || w;
    return cell(w, t, t, ['thing:watch']);
  } },
  { id: 'names', head: 'Who knows', of(F) {
    if (!F.deed) return EMPTY;
    const A = account(F), l = A.people.filter((w) => A.final[w] === 'frank');
    return cell(l.length === 11 ? 'all' : l.length, l.length === 11 ? 'everybody' : l.length ? count(l.length) + ' of eleven' : 'nobody', l.length === 11 ? 'everybody, all eleven' : l.length ? count(l.length) + ' of the eleven' : 'nobody', A.rows.filter((r) => r.last && r.by === 'frank').map((r) => 'hold:' + r.h.id).concat('event:' + F.deed.id));
  } },
  { id: 'rent', head: 'The rent', of(F) {
    const D = F.D, short_ = F.S.count && F.S.count.short, over = F.S.frank.pence;
    if (D.rentpaid) return cell('paid', over ? 'paid, ' + pounds(over) + ' over' : 'paid, to the penny', over ? 'paid, and ' + sum(over) + ' over' : 'paid, to the penny', ['did:rentpaid', 'frank:pence']);
    if (D.rentshort) return cell('short', pounds(short_) + ' short', sum(short_) + ' short', ['did:rentshort', 'count:short']);
    return cell('none', 'not counted', 'not counted', ['not:rentpaid']);
  } },
  { id: 'line', head: 'In Sheila\'s book', of(F) {
    const l = F.line('lastline'), w = l && l.fill && l.fill.words;
    if (!l) return EMPTY;
    return w ? cell(w, '"' + quoted(w, 34) + '"', '"' + quoted(w, 90) + '"', ['ledger:lastline']) : cell('blank', 'left blank', 'he had her leave it blank', ['ledger:lastline']);
  } }
];

// ---------- the columns, put so that those who go together stand together ----------
const SPINE = ['window', 'eyes', 'answer', 'law', 'fare', 'danny'];
export function arrange(evenings) {
  const cols = evenings.map((e, i) => ({ e, i, F: open(e), name: e.name || 'Evening ' + (i + 1) }));
  for (const c of cols) c.cells = Object.fromEntries(ROWS.map((r) => [r.id, r.of(c.F)]));
  const order = (list, depth) => {
    if (list.length < 2 || depth >= SPINE.length) return list;
    const groups = [];
    for (const c of list) {
      const k = c.cells[SPINE[depth]].key, g = groups.find((x) => x.k === k);
      if (g) g.list.push(c);
      else groups.push({ k, list: [c] });
    }
    return groups.flatMap((g) => order(g.list, depth + 1));
  };
  return order(cols, 0);
}
// Where two that stand side by side go apart for good: the first row in which they are not the same. The fare does not
// count as long as they come to the same window.
export function partsAt(a, b, rows) {
  const from = rows.findIndex((r) => r.id === 'window');
  return rows.findIndex((r, i) => i >= from && a.cells[r.id].key !== b.cells[r.id].key);
}

// ---------- the same pair of eyes, another end ----------
const say = (id, text, rests, d) => ({ id: 'sides.' + id, text: cap(text), ink: 'ink', rests, d: d || {} });
export function parted(cols) {
  const list = [], broke = cols.filter((c) => c.F.deed), whole = cols.filter((c) => !c.F.deed);
  for (const who of ['ada', 'peart', 'jason']) {
    const same = broke.filter((c) => saw(c.F, c.F.deed).some((x) => x.who === who));
    if (same.length < 2) continue;
    const groups = [];
    for (const c of same) {
      const a = answers(c.F, who, c.F.deed.min)[0], o = outcome(c.F, who, c.F.deed), went = wentTo(c.F, who, c.F.deed.min), did = a ? a.text : went ? 'talked to ' + him(who) + ' and left it at that' : 'never went near ' + him(who), end = o.text.replace(/^(She|He) /, cap(short(who)) + ' '), t = did + '. ' + end, g = groups.find((x) => x.t === t);
      const one = { c, rests: ['at:' + c.i].concat(a ? a.rests : ['event:' + c.F.deed.id], o.rests) };
      if (g) g.list.push(one);
      else groups.push({ t, did, end, key: o.key, act: a ? a.kind : went ? 'talk' : null, list: [one] });
    }
    if (groups.length < 2) continue;
    const ends = new Set(groups.map((g) => g.key)).size;
    list.push({ who, ends, lines: [Object.assign(say('eyes', Name(who) + ' saw it', same.flatMap((c) => ['at:' + c.i, 'hold:' + saw(c.F, c.F.deed).find((x) => x.who === who).h.id]), { who, of: same.map((c) => c.i) }), { head: true })].concat(groups.map((g) => say('end', names(g.list, (x) => x.c.name) + ' ' + g.t, g.list.flatMap((x) => x.rests), { who, of: g.list.map((x) => x.c.i), act: g.act }))) });
  }
  // only where another end came of it; and where that is nowhere, where he did another thing
  list.sort((a, b) => b.ends - a.ends || b.lines.length - a.lines.length);
  const other = list.filter((x) => x.ends > 1), out = (other.length ? other.slice(0, 2) : list.slice(0, 1)).map((x) => x.lines);
  if (!out.length && broke.length) out.push(broke.map((c) => { const s = saw(c.F, c.F.deed).map((x) => x.who); return say('broke', c.name + ' broke Rita Welburn\'s window at ' + clock(c.F.deed.min) + '. ' + (s.length ? cap(names(s)) + ' saw it.' : 'Nobody saw it.'), ['at:' + c.i, 'event:' + c.F.deed.id].concat(saw(c.F, c.F.deed).map((x) => 'hold:' + x.h.id)), { i: c.i, saw: s }); }));
  if (whole.length) out.push([say('whole', (broke.length ? names(whole, (c) => c.name) : 'All of you') + ' left the window alone.', whole.flatMap((c) => ['at:' + c.i, 'not:broke']), { of: whole.map((c) => c.i) })]);
  return out;
}
// ---------- what each of them told Ron he wants ----------
export function told(cols, most) {
  return cols.map((c) => {
    const e = c.F.events('want').pop(), w = c.F.S.want.words;
    return w ? say('told', c.name + ': "' + quoted(w, most || 92) + '"', ['at:' + c.i, 'event:' + e.id], { i: c.i }) : say('told', c.name + (e ? ' did not say.' : ' was not there to be asked.'), ['at:' + c.i].concat(e ? ['event:' + e.id] : ['not:want']), { i: c.i });
  });
}

// ---------- what only one of them did ----------
const ONLY = [
  ['ronstold', 'was told who pawned Mickey\'s watch'], ['hit:ada', 'laid hands on Ada Vane'], ['hit:peart', 'laid hands on Mr Peart'], ['hit:jason', 'laid hands on Danny\'s lad'], ['hit:rita', 'laid hands on Rita Welburn'], ['wire', 'pulled Ada Vane\'s telephone out of the wall'], ['nightin', 'slept at the police station'],
  ['satatwindow', 'sat in Mickey\'s chair at Ada Vane\'s window'], ['thursdaytea', 'was at Ada Vane\'s at half past two on Thursday'], ['ladin', 'asked the lad in by Mickey\'s fire'], ['bought', 'bought the watch back'], ['swept', 'had Darren Milner sweep the yard'], ['putback', 'put the watch back through the hole'], ['flask', 'promised the constable a flask'],
  ['stoodinbox', 'stood in the phone box so that nobody else could'], ['sold', 'sold the watch to Darren Milner'], ['slipped', 'let it slip to Brenda Laverack'], ['suitpledged', 'pawned Frank\'s funeral suit'], ['ronlent', 'borrowed money off Ron'], ['boxes', 'took Brenda Laverack\'s boxes to Fairview'], ['tearefused', 'said no to Ada Vane\'s tea'],
  ['teaforgotten', 'promised to come for tea, and did not'], ['sleptout', 'slept in the car on the quay'], ['twentyrefused', 'said no to Danny Cammack\'s twenty pounds'], ['askedalibi', 'asked Ron to say Frank was in'], ['gaveword', 'promised Sheila the eighteen pounds']
];
export function only(cols) {
  return ONLY.map(([k, t]) => ({ k, t, who: cols.filter((c) => c.F.D[k]) })).filter((x) => x.who.length === 1).map((x) => say('only', x.who[0].name + ' ' + x.t + '.', cols.map((c) => 'at:' + c.i + (c.F.D[x.k] ? ' did:' : ' not:') + x.k), { k: x.k, i: x.who[0].i }));
}
// ---------- what none of them came to: that it is there, and not what to do about it ----------
const STILL = [
  [['ronstold'], 'Somebody pawned Mickey\'s watch, and it was not Mickey.'],
  [['satatwindow'], 'There is a chair on Quay Street from which one can see all of it.'],
  [['thursdaytea'], 'At half past two on Thursday somebody puts the kettle on.'],
  [['ladin'], 'Danny\'s lad is stood at the phone box until nine.'],
  [['swept', 'debt:workoff'], 'Darren Milner has forty pence, and two hands.'],
  [['flask'], 'Something used to stand on Mickey\'s sill at night, and it was for the constable.'],
  [['stoodinbox'], 'There is one phone box on Quay Street.'],
  [['boxes', 'returns'], 'There is work on the spike at Mickey\'s, and nobody took it.'],
  [['message'], 'Nobody ever writes to Danny Cammack.'],
  [['bought'], 'The watch has a ticket on it, and the ticket has a price.']
];
export function none(cols) {
  return STILL.filter(([k]) => !cols.some((c) => k.some((x) => c.F.D[x] || (x === 'message' && c.F.S.want.message)))).map(([k, t]) => say('none', t, cols.flatMap((c) => k.map((x) => 'at:' + c.i + ' not:' + x)), { k }));
}
