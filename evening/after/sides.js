// Evenings side by side: what each of them did at the same doors, where they parted, what only one of them did, and what
// none of them came to. Every cell and sentence says what it rests on, with the number of the evening before each record.
import { open, accounts, believes, road } from './facts.js';
import { name, Name, short, he, him, his, names, count, cap, clock, stamp, sum, pounds, quoted } from './words.js';

const cell = (key, text, long, rests, ink) => ({ key: String(key), text: cap(text), long: cap(long || text), rests: rests || [], ink: ink || 'ink' });
const NOBODY = cell('', '', '', []);
const did = (F, k) => (F.D[k] ? ['did:' + k] : ['not:' + k]);

// The junctions, in the order the evening comes to them.
export const ROWS = [
  { id: 'fare', head: 'Rita\'s fare', of(F) {
    if (F.D.farepaid) return cell('drove', 'drove her', 'drove Rita Welburn to Fairview', ['did:farepaid']);
    if (F.D.ritawont) return cell('wont', 'she would not get in', 'she would not get in his car', ['did:ritawont']);
    return cell('let', 'let it go', 'let Rita Welburn\'s fare go', did(F, 'farepaid'));
  } },
  { id: 'want', head: 'Ron\'s question', of(F) {
    const e = F.events('want').pop(), w = F.S.want.words;
    if (!e) return cell('none', 'was not there', 'was not on the rank to be asked', ['not:want']);
    if (!w) return cell('silent', 'did not say', 'did not say', ['event:' + e.id]);
    return cell(w, '"' + quoted(w, 32) + '"', '"' + quoted(w, 96) + '"', ['event:' + e.id]);
  } },
  { id: 'window', head: 'Rita\'s window', of(F) {
    const e = F.deed;
    if (!e) {
      const i = F.log.findIndex((l) => l.do === 'he' && l.at === 'ritas' && l.min >= 1090 && l.min < 1800);
      return i >= 0 ? cell('left', 'stood at it, let it be', 'stood in front of it at ' + clock(F.log[i].min) + ', and let it be', ['log:' + i, 'not:broke']) : cell('left', 'let it be', 'let it be', ['not:broke']);
    }
    const how = e.how === 'coat' ? 'his elbow' : 'a brick', gone = F.D.putback ? 'and put the watch back' : e.took === 'watch' ? 'had the watch' : 'left the watch';
    return cell('broke', clock(e.min) + ', ' + how + ', ' + gone, 'put it in with ' + how + ' at ' + clock(e.min) + (F.D.putback ? ', took the watch and put it back' : e.took === 'watch' ? ', and had the watch' : ', and left the watch'), ['event:' + e.id]);
  } },
  { id: 'eyes', head: 'Who saw', of(F) {
    if (!F.deed) return NOBODY;
    const list = saw(F), rests = list.map((x) => 'hold:' + x.h.id);
    if (!list.length) return cell('none', 'nobody', 'nobody saw him', ['event:' + F.deed.id]);
    return cell(list.map((x) => x.who).sort().join(), names(list.map((x) => x.who), short), names(list.map((x) => x.who)) + ' saw him', rests);
  } },
  { id: 'answer', head: 'What he did then', of(F) {
    if (!F.deed) return NOBODY;
    const list = answers(F);
    if (!saw(F).some((x) => ['ada', 'peart', 'jason', 'darren'].includes(x.who))) return NOBODY;
    if (!list.length) return cell('none', 'nothing', 'went near none of them that night', ['event:' + F.deed.id]);
    return cell(list.map((x) => x.key).join(), list.slice(0, 2).map((x) => x.short).join(', '), list.slice(0, 3).map((x) => x.text).join(', and '), list.flatMap((x) => x.rests));
  } },
  { id: 'law', head: 'The constable', of(F) {
    const D = F.D, O = F.S.officer;
    if (D.cautioned) return cell('caution', 'took him in, owned up', 'took him in, when he had owned up', ['did:cautioned']);
    if (D.nightin) return cell('night', 'took him in for the night', 'took him in for the night', ['did:nightin']);
    if (D.dayin) return cell('day', 'took him in, Thursday', 'came for him on Thursday afternoon', ['did:dayin']);
    if (D.friday) return cell('friday', 'wants him Friday, ten', 'wants him at the station on Friday, at ten', ['did:friday']);
    if (D.knocked && F.deed) return cell('asked', 'asked, and went away', 'asked him about it, and went away', ['did:knocked']);
    if (D.beatmet) return cell('beat', 'said good evening', 'passed the time of day with him', ['did:beatmet']);
    return cell('none', 'did not come to him', 'never spoke to him', ['not:knocked']);
  } },
  { id: 'rita', head: 'Rita says', of(F) {
    if (!F.deed) return NOBODY;
    const A = accounts(F).find((a) => a.kind === 'window'), r = A.rows.find((x) => x.who === 'rita');
    if (!r) return cell('none', 'nothing', 'has nothing to say of it', ['event:' + F.deed.id]);
    const own = r.h.kind === 'owned' && r.h.how === 'party', from = r.h.from, rests = ['hold:' + r.h.id];
    if (own) return cell('own', 'Frank, he told her', 'Frank, because he told her himself', rests);
    const k = r.by, t = { frank: 'Frank', darren: 'Darren Milner', either: 'Frank or Darren', 'the firm': 'one of Mickey\'s', 'a man': 'a man', 'no name': 'has no name for it' }[k];
    return cell(k, t + (from ? ', from ' + short(from) : ''), t + (from ? ', and has it from ' + name(from) : r.h.how === 'guess' ? ', and that is a guess' : r.h.how === 'saw' ? ', and saw him' : ''), rests);
  } },
  { id: 'danny', head: 'Danny came for', of(F) {
    const t = F.S.danny && F.S.danny.thing, D = F.D;
    if (D.dannymissed) return cell('missed', 'came, and he was out', 'came, and Frank was out', ['did:dannymissed']);
    if (!t && D.dannycame) return cell('silent', 'nothing he would say', 'nothing he would say' + (D.twentytaken ? '. Lent him twenty pounds' : ''), ['did:dannycame']);
    if (!t) return cell('none', 'did not come', 'did not come to him', ['not:dannycame']);
    const w = { ladhit: 'the lad', ritahit: 'Rita', watch: 'the watch, on his wrist', message: 'the message', ladsaw: 'the window, his lad saw it', square: 'the window, and it was settled', ladpaid: 'the lad\'s five pounds', reasoned: 'the window, worked it out', told: 'the window', home: 'the window', either: 'the window, could not choose', taken: 'the night at the station', blow: 'who was hit', crash: 'the car', want: 'what was said on the rank', stoodup: 'Darren left standing', nothing: 'nothing at all' }[t] || t;
    const twenty = D.notwenty ? '' : D.twentytaken ? '. Lent him twenty' : '';
    return cell(t, w + twenty, w + (D.notwenty ? '. Lent him nothing' : D.twentytaken ? '. Lent him twenty pounds' : D.twentyrefused ? '. Went off with his twenty pounds again' : ''), ['did:dannycame', 'danny:thing']);
  } },
  { id: 'watch', head: 'Mickey\'s watch', of(F) {
    const w = F.S.things.watch, t = { window: F.D.watchin ? 'Rita took it in' : 'in Rita\'s window', frank: 'in Frank\'s pocket', office: 'in the tin at Mickey\'s', ron: 'Ron has it', darren: 'Darren has it', danny: 'Danny has it', rita: 'back with Rita', ada: 'Ada has it', dock: 'in the dock', police: 'at the station' }[w] || w;
    return cell(w, t, t, ['thing:watch']);
  } },
  { id: 'names', head: 'Who says Frank', of(F) {
    if (!F.deed) return NOBODY;
    const A = accounts(F).find((a) => a.kind === 'window'), l = A.rows.filter((r) => r.by === 'frank');
    return cell(l.length, (l.length === 11 ? 'all eleven' : l.length ? count(l.length) + ' of eleven' : 'nobody'), l.length === 11 ? 'all eleven' : l.length ? count(l.length) + ' of eleven' : 'nobody', l.map((r) => 'hold:' + r.h.id));
  } },
  { id: 'rent', head: 'The rent', of(F) {
    const D = F.D, short_ = F.S.count && F.S.count.short;
    if (D.rentpaid) return cell('paid', F.S.frank.pence ? 'paid, ' + pounds(F.S.frank.pence) + ' over' : 'paid, to the penny', F.S.frank.pence ? 'paid, and ' + sum(F.S.frank.pence) + ' over' : 'paid, to the penny', ['did:rentpaid', 'frank:pence']);
    if (D.rentshort) return cell('short', pounds(short_) + ' short', sum(short_) + ' short', ['did:rentshort', 'count:short']);
    return cell('none', 'not counted', 'not counted', ['not:rentpaid']);
  } },
  { id: 'line', head: 'Wednesday, in the book', of(F) {
    const l = F.line('lastline'), w = l && l.fill && l.fill.words;
    if (!l) return NOBODY;
    return w ? cell(w, '"' + quoted(w, 34) + '"', '"' + quoted(w, 90) + '"', ['ledger:lastline']) : cell('blank', 'left blank', 'left blank', ['ledger:lastline']);
  } }
];

export function saw(F) {
  if (!F.deed) return [];
  return ['ada', 'peart', 'jason', 'darren', 'ron', 'rita', 'haigh', 'pauline'].map((who) => ({ who, h: F.held(who).find((h) => h.ev === F.deed.id && h.how === 'saw') })).filter((x) => x.h);
}
// What he did to the ones who saw, between the glass and nine o'clock.
export function answers(F, only) {
  const S = F.S, list = [], from = F.deed ? F.deed.min : 0, eyes = saw(F).map((x) => x.who).filter((w) => ['ada', 'peart', 'jason', 'darren'].includes(w));
  for (const e of S.events) {
    if (e.min < from || e.min > 1980 || e.by !== 'frank') continue;
    const who = e.kind === 'blame' ? e.to : e.on;
    const to = who || (e.kind === 'owned' && !e.slip ? Object.keys(S.holds).find((w) => S.holds[w].some((h) => h.ev === e.id && h.how === 'party')) : null);
    if (!to || !eyes.includes(to) || (only && to !== only)) continue;
    const paid = e.kind === 'bribe' ? S.flows.find((f) => f.to === to && f.why === 'quiet' && Math.abs(f.min - e.min) < 0.001) : null;
    const t = { blow: [({ hit: 'hit ', shove: 'shoved ', car: 'drove at ' }[e.how] || 'hit ') , ''], wire: ['pulled the telephone off ', ''], threat: ['threatened ', ''], bribe: paid ? ['paid ', ' ' + sum(paid.pence)] : ['offered ', ' money'], promise: ['promised ', ' to tell Rita'], owned: ['owned up to ', ''], blame: ['told ', ' it was ' + name(e.of)], denied: ['denied it to ', ''], begged: ['asked ', ' to keep it quiet'] }[e.kind];
    if (!t || (e.kind === 'promise' && e.kept)) continue;
    const key = e.kind + (e.how || '') + to;
    if (list.some((x) => x.key === key)) continue;
    list.push({ who: to, kind: e.kind, key, min: e.min, short: t[0] + short(to) + t[1], text: t[0] + name(to) + t[1], pron: t[0] + him(to) + t[1], rests: ['event:' + e.id] });
  }
  const heavy = ['blow', 'wire', 'threat', 'bribe', 'promise', 'owned', 'blame', 'denied', 'begged'];
  return list.sort((a, b) => heavy.indexOf(a.kind) - heavy.indexOf(b.kind) || a.min - b.min);
}
// What came of one who saw.
export function outcome(F, who) {
  const S = F.S, r = S.resolve[who], h = F.held(who).find((x) => x.ev === F.deed.id && x.how === 'saw'), he_ = he(who);
  const told = Object.keys(S.holds).filter((w) => S.holds[w].some((x) => x.from === who && (x.ev === F.deed.id || F.event(x.ev).kind === 'owned')));
  const rang = S.events.find((e) => e.kind === 'called' && e.by === who), signed = S.events.find((e) => e.kind === 'signed' && e.by === who), named = (signed && signed.named) || (rang && rang.named);
  if (who === 'jason') {
    const dan = F.held('danny').find((x) => x.from === 'jason' && x.ev === F.deed.id);
    return dan ? { key: 'told', text: 'Danny Cammack had it from the lad by ' + clock(dan.min), rests: ['hold:' + dan.id] } : { key: 'quiet', text: 'the lad told Danny Cammack nothing about it', rests: ['hold:' + h.id] };
  }
  if (signed || rang) {
    const parts = [];
    if (rang) parts.push('rang the police');
    if (signed) parts.push('signed a statement');
    return { key: parts.join() + named, text: he_ + ' ' + names(parts, (x) => x) + (named ? '' : ', and gave no name'), rests: [rang, signed].filter(Boolean).map((e) => 'event:' + e.id) };
  }
  if (!told.length) return { key: 'quiet', text: he_ + ' told nobody', rests: ['hold:' + h.id] };
  return { key: 'talk', text: he_ + ' never went to the police' + ', and told ' + names(told.slice(0, 2)), rests: ['hold:' + h.id, 'res:' + who].filter((x) => x !== 'res:' + who || r) };
}

// ---------- the columns, put so that those who go together stand together ----------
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
const SPINE = ['window', 'eyes', 'answer', 'law', 'fare', 'want'];
// Where two that stand side by side go apart for good: the first row, from the window on, in which they are not the same.
export function partsAt(a, b, rows) {
  const from = rows.findIndex((r) => r.id === 'window');
  return rows.findIndex((r, i) => i >= from && a.cells[r.id].key !== b.cells[r.id].key);
}

// ---------- the same door, another end ----------
const say = (id, text, rests, d) => ({ id: 'sides.' + id, text: cap(text), ink: 'ink', rests, d: d || {} });
export function parted(cols) {
  const list = [], broke = cols.filter((c) => c.F.deed), whole = cols.filter((c) => !c.F.deed);
  for (const who of ['ada', 'peart', 'jason']) {
    const same = broke.filter((c) => saw(c.F).some((x) => x.who === who));
    if (same.length < 2) continue;
    const ends = same.map((c) => {
      const a = answers(c.F, who)[0], o = outcome(c.F, who);
      return { c, a, o, key: (a ? a.key : 'none') + o.key };
    });
    if (new Set(ends.map((x) => x.key)).size < 2) continue;
    const groups = [];
    for (const x of ends) {
      const t = (x.a ? x.a.pron : 'never went near ' + him(who)) + ', and ' + x.o.text, g = groups.find((y) => y.t === t);
      if (g) g.list.push(x);
      else groups.push({ t, list: [x] });
    }
    // another end counts for more than another way to the same one
    list.push({ who, n: groups.length + 3 * new Set(ends.map((x) => x.o.key)).size, lines: [say('eyes', Name(who) + ' saw ' + names(same, (c) => c.name) + ' at Rita Welburn\'s window.', same.flatMap((c) => ['at:' + c.i, 'hold:' + saw(c.F).find((x) => x.who === who).h.id]), { who, of: same.map((c) => c.i) })].concat(groups.map((g) => say('end', names(g.list, (x) => x.c.name) + ' ' + g.t + '.', g.list.flatMap((x) => ['at:' + x.c.i].concat(x.a ? x.a.rests : ['not:answer:' + who], x.o.rests)), { who, of: g.list.map((x) => x.c.i), act: g.list[0].a ? g.list[0].a.kind : null, end: g.list[0].o.key }))) });
  }
  list.sort((a, b) => b.n - a.n || b.lines.length - a.lines.length);
  const out = list.slice(0, 2).map((x) => x.lines);
  // no pair of eyes the same: then it is the window itself
  if (!out.length && broke.length) {
    const lines = broke.map((c) => {
      const s = saw(c.F).map((x) => x.who);
      return say('broke', c.name + ' put Rita Welburn\'s window in at ' + clock(c.F.deed.min) + ', and ' + (s.length ? names(s) + ' saw' : 'nobody saw') + '.', ['at:' + c.i, 'event:' + c.F.deed.id], { i: c.i, saw: s });
    });
    out.push(lines);
  }
  if (whole.length && broke.length) out.push([say('whole', names(whole, (c) => c.name) + ' let the window be.', whole.flatMap((c) => ['at:' + c.i, 'not:broke']), { of: whole.map((c) => c.i) })].concat(cols.length > 4 ? [] : whole.map(cameFor)));
  if (!broke.length) out.push([say('whole', 'Nobody touched Rita Welburn\'s window.', whole.flatMap((c) => ['at:' + c.i, 'not:broke']), { of: whole.map((c) => c.i) })].concat(whole.map(cameFor)));
  return out;
}
// Where there is no window to tell of, what Danny came for.
function cameFor(c) {
  const F = c.F, d = c.cells.danny;
  return say('camefor', F.D.dannycame ? 'Danny Cammack came to ' + c.name + ' for ' + d.long.slice(0, 1).toLowerCase() + d.long.slice(1) + '.' : F.D.dannymissed ? 'Danny Cammack came for ' + c.name + ', and nobody was in.' : 'Danny Cammack did not come to ' + c.name + '.', ['at:' + c.i].concat(d.rests), { i: c.i });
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
  ['ronstold', 'knows who pawned Mickey\'s watch'], ['satatwindow', 'sat in Mickey\'s chair at Ada Vane\'s window'], ['thursdaytea', 'was at Ada Vane\'s at half past two on Thursday'], ['ladin', 'had the lad in by Mickey\'s fire'],
  ['bought', 'paid the ticket on Mickey\'s watch'], ['swept', 'had Darren Milner sweep the yard'], ['putback', 'put the watch back through the hole'], ['wire', 'pulled Ada Vane\'s telephone out of the wall'], ['flask', 'promised the constable a flask'],
  ['stoodinbox', 'stood in the phone box so that nobody else could'], ['sold', 'sold Mickey\'s watch to Darren Milner'], ['slipped', 'let it slip to Brenda Laverack'], ['suitpledged', 'left Frank\'s funeral suit with Rita Welburn'], ['ronlent', 'borrowed off Ron'],
  ['boxes', 'took Brenda Laverack\'s boxes up to Fairview'], ['tearefused', 'said no to Ada Vane\'s tea'], ['teaforgotten', 'promised to come for tea, and did not'], ['sleptout', 'slept in the car on the quay'], ['twentyrefused', 'would not have Danny Cammack\'s twenty'], ['askedalibi', 'asked Ron to say Frank was in'], ['gaveword', 'promised Sheila the eighteen pounds']
];
export function only(cols) {
  return ONLY.map(([k, t]) => ({ k, t, who: cols.filter((c) => c.F.D[k]) })).filter((x) => x.who.length === 1).map((x) => say('only', 'Only ' + x.who[0].name + ' ' + x.t + '.', cols.map((c) => (c.F.D[k_(x)] ? 'at:' + c.i + ' did:' : 'at:' + c.i + ' not:') + x.k), { k: x.k, i: x.who[0].i }));
}
const k_ = (x) => x.k;
// ---------- what none of them came to: that there is something, and not what ----------
export const NONE = [
  [['ronstold'], 'None of you found out who pawned Mickey\'s watch.'],
  [['satatwindow'], 'There is a chair on Quay Street that has the whole street in it. None of you sat down in it.'],
  [['thursdaytea'], 'Somebody had the kettle on at half past two on Thursday. None of you were there.'],
  [['ladin'], 'Nobody has got the lad away from the phone box with a kind word.'],
  [['bought'], 'Mickey\'s watch has a price on its ticket. None of you had it on you.'],
  [['swept', 'debt:workoff'], 'Darren Milner\'s twenty-two pounds can go a way none of you thought of.'],
  [['flask'], 'The constable used to be left something on Mickey\'s sill. None of you got to hear of it.'],
  [['putback'], 'None of you had second thoughts at the window.'],
  [['stoodinbox'], 'Somebody has to get to a telephone, and there is one box. None of you made use of that.'],
  [['boxes', 'returns'], 'There was honest money to be had. None of you asked for it.'],
  [['adabrought', 'adaback'], 'Ada Vane would have carried something over the road for you.'],
  [['message'], 'Nobody has sent Danny Cammack a message.']
];
export function none(cols) {
  return NONE.filter(([k, , ]) => !cols.some((c) => k.some((x) => c.F.D[x] || (x === 'message' && c.F.S.want.message)))).filter(([k]) => k[0] !== 'putback' && k[0] !== 'stoodinbox' && k[0] !== 'adabrought' || cols.some((c) => c.F.deed)).map(([k, t]) => say('none', cols.length === 2 ? t.replace(/None of you/g, 'Neither of you').replace('Neither of you were', 'Neither of you was') : t, cols.flatMap((c) => k.map((x) => 'at:' + c.i + ' not:' + x)), { k }));
}
export { believes, road, stamp, his };
